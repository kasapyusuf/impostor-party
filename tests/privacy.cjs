// Optional UI regression test. Requires Playwright and local Chromium/WebKit.
const assert = require('node:assert/strict');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const { chromium, webkit } = require('playwright');
const url = pathToFileURL(path.resolve(__dirname, '../index.html')).href;

async function check(driver) {
    const browser = await driver.launch();
    try {
        const page = await browser.newPage({
            viewport: {width: 390, height: 844}, reducedMotion: 'reduce', offline: true
        });
        page.setDefaultTimeout(5000);
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        page.on('request', req => {
            if (/^https?:/.test(req.url())) errors.push('Unexpected remote resource');
        });
        page.on('console', msg => {
            if (/content security policy|violates.*directive/i.test(msg.text())) errors.push(msg.text());
        });
        await page.goto(url);
        assert.deepEqual(errors, []);
        const name = '<b>Deneme</b>';
        const click = selector => page.locator(selector).first().click();
        const text = selector => page.locator(selector).first().textContent();
        for (const label of [name, 'Kuzey', 'Güney', 'Batı']) {
            await page.fill('#player-name', label);
            await click('#add-player-btn');
        }
        assert.equal(await text('.player-name'), '1. ' + name);
        assert.equal(await page.locator('.player-name b').count(), 0);
        await click('.reorder[title="Aşağı Taşı"]');
        assert.equal(await text('.player-name'), '1. Kuzey');
        await click('.delete');
        assert.equal(await text('.player-name'), '1. ' + name);
        await click('#start-game-btn');
        for (const event of ['blur', 'pagehide']) {
            await click('#role-card');
            assert.ok(await text('#secret-word'));
            await page.evaluate(type => window.dispatchEvent(new Event(type)), event);
            assert.equal(await text('#secret-word'), '');
            assert.equal(await page.locator('#role-card').getAttribute('aria-expanded'), 'false');
            assert.ok(await page.isHidden('#next-player-btn'));
        }
        await click('#role-card');
        await click('#next-player-btn');
        await page.waitForFunction(() => document.querySelector('#current-player-name').textContent.includes('Güney'));
        assert.equal(await text('#secret-word'), '');
        await page.reload();
        assert.equal(await page.locator('.player-name').count(), 0);
        assert.equal(await page.evaluate(value => {
            try {
                return [localStorage, sessionStorage].some(store => JSON.stringify(store).includes(value));
            } catch { return false; } // File origins may disable browser storage.
        }, name), false);
        assert.deepEqual(errors, []);
        console.log(driver.name(), 'offline privacy checks passed');
    } finally {
        await browser.close();
    }
}

(async () => {
    for (const driver of [chromium, webkit]) await check(driver);
})().catch(error => { console.error(error); process.exitCode = 1; });
