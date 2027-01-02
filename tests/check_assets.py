"""Offline checks. Run from any directory with Python 3.9+ and Node.js 20+."""
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import struct
import subprocess
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]


def local(path):
    file = (ROOT / unquote(urlsplit(path).path)).resolve()
    assert ROOT in file.parents and file.is_file(), f"Missing local file: {path}"
    return file


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.manifests = []
        self.policy = {}
        self.referrer = None

    def handle_starttag(self, tag, attrs):
        data = dict(attrs)
        assert not any(name.startswith("on") for name in data), f"Inline event on {tag}"
        if tag == "meta" and data.get("name") == "referrer":
            self.referrer = data["content"]
        if tag == "meta" and data.get("http-equiv", "").lower() == "content-security-policy":
            for directive in data["content"].split(";"):
                if directive.strip():
                    name, *values = directive.split()
                    assert name not in self.policy
                    self.policy[name] = values
        if data.get("id"):
            assert data["id"] not in self.ids, f"Duplicate id: {data['id']}"
            self.ids.add(data["id"])
        src = data.get("href" if tag == "link" else "src")
        if tag == "script":
            assert src, "Scripts must be local files"
        if not src or tag not in ("script", "img", "link"):
            return
        assert not urlsplit(src).scheme and not src.startswith("//"), "Remote asset"
        file = local(src)
        if data.get("rel") == "manifest":
            self.manifests.append(json.loads(file.read_text(encoding="utf-8-sig")))


def main():
    for html in ROOT.glob("*.html"):
        page = Page()
        page.feed(html.read_text(encoding="utf-8-sig"))
        page.close()
        if html.name == "index.html":
            assert page.referrer == "no-referrer"
            assert page.policy["script-src"] == ["'self'"]
            for name in ("default-src", "base-uri", "connect-src", "form-action"):
                assert page.policy[name] == ["'none'"]
            assert len(page.manifests) == 1
            manifest = page.manifests[0]
            assert local(manifest["start_url"]) == html
            sizes = set()
            for icon in manifest["icons"]:
                raw = local(icon["src"]).read_bytes()
                if icon["type"] == "image/png":
                    assert raw.startswith(b"\x89PNG\r\n\x1a\n")
                    width, height = struct.unpack(">II", raw[16:24])
                    assert icon["sizes"] == f"{width}x{height}"
                    sizes.add(width)
            assert {192, 512} <= sizes
            assert "lang=" in html.read_text() and page.ids
            check_page(page)
    for script in [*ROOT.rglob("*.js"), *ROOT.glob("tests/*.cjs")]:
        if not {"node_modules", ".git"}.intersection(script.relative_to(ROOT).parts):
            subprocess.run(["node", "--check", str(script)], check=True)
            if script.parent == ROOT:
                assert not re.search(r"<\w+[^>]*\son[a-z]+\s*=", script.read_text(), re.I), script
    print("Page, manifest, icons and JavaScript checks passed.")


def check_page(page):
    worker = (ROOT / "service-worker.js").read_text()
    for script in ROOT.glob("*.js"):
        if script.name != "service-worker.js":
            assert f"'{script.name}'" in worker, f"Missing offline asset: {script.name}"
    required = {"add-player-btn", "player-list", "player-name", "start-game-btn"}
    assert required <= page.ids, f"Missing controls: {required - page.ids}"


if __name__ == "__main__":
    main()
