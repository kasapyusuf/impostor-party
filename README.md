<img src="logo-192.png" alt="" width="72">

# Kasabın Imposter

3–15 kişinin tek cihazı sırayla kullanarak oynadığı Türkçe bir kelime oyunu. Oyuncular gizli kelimeyi söylemeden ipuçları verir. Amaç, kelimeyi bilmeyen oyuncuları bulmak.

[English instructions](#english)

## Hızlı başlangıç

Proje klasöründe Python 3 ile yerel bir sunucu başlatın. Paket kurulumu veya derleme gerekmez.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Tarayıcıda [oyunu açın](http://127.0.0.1:8000/).

1. Her oyuncu için farklı bir takma ad girip **+** veya **Enter** tuşuna basın. Sırayı oklarla değiştirin.
2. Gizli oyuncu sayısını seçip **Oyunu Başlat** düğmesine dokunun. Üst sınır 3–4 kişide bir, 5–9 kişide iki, 10–15 kişide üçtür.
3. Sıranız gelince karta dokunun veya kart odaktayken **Enter** ya da **Boşluk** tuşuna basın. Kartı okuduktan sonra **Sıradaki Oyuncuya Geç** düğmesine dokunup cihazı devredin.
4. Ekranda adı çıkan kişi konuşmaya başlar. Tahminlerinizi aranızda tartışın. **Imposteri Gör** düğmesi 10 saniye sonra açılır. **Yeni Oyun** aynı grupla yeni bir tur başlatır.

**İpucu Modu** yerleşik kelimelerle çalışır. Virgülle ayırarak eklediğiniz özel kelimeler yerleşik listeyle birlikte kullanılır. İsteğe bağlı **Ceza Çarkı** için kendi görevlerinizi yazabilirsiniz.

## Gizlilik ve sınırlar

Oyuncu adları ve roller sayfa yenilendiğinde silinir. Tarayıcı özel listeleri, çark tercihini ve ses ayarını `localStorage` içinde tutar. Paylaşılan cihazda listeleri temizlemek için içeriklerini silip kaydedin. Sekme arka plana geçtiğinde açık kart gizlenir. Oyun sunucusu veya çevrimiçi oda yoktur. Yazı tipleri için harici bir sunucuya bağlanılmaz.

## Testler

Oyuncu adlarını, rol dağıtımını, kart devrini ve bozuk kayıtları Node.js 18 veya üzeriyle sınamak için `node --test tests/rules.test.js` komutunu çalıştırın.

**Çevrimdışı kontroller.** Kaynakları denetlemek için Python 3.9+ ve Node.js 20+ ile `python3 tests/check_assets.py` çalıştırın. Playwright, Chromium ve WebKit kuruluysa `node tests/privacy.cjs` ile telefon boyutunda ekranlarda gizlilik ve oyuncu geçişlerini de sınayabilirsiniz.

## English

A Turkish-language word game for 3–15 people sharing one device. Give clues without saying the secret word, then decide who might be bluffing.

Run the Python 3 command above from the project folder and [open the game](http://127.0.0.1:8000/). No build or package installation is required.

1. Add distinct nicknames with **+** or **Enter**. Use the arrows to reorder players.
2. Choose up to one impostor for 3–4 players, two for 5–9 or three for 10–15. Select **Oyunu Başlat** to start.
3. Tap the card privately or focus it and press **Enter** or **Space**. Select **Sıradaki Oyuncuya Geç** before passing the device.
4. The game picks the first speaker. Discuss your guesses aloud. **Imposteri Gör** unlocks after 10 seconds and reveals the impostors. **Yeni Oyun** starts another round with the same group.

Hints are available for built-in words. Custom words supplement the built-in list. Add comma-separated words or tasks for the optional challenge wheel.

**Privacy and limits.** Reloading clears names and roles. Custom lists, the wheel preference and sound settings persist in `localStorage`. On a shared device, empty and save each list to clear it. Switching tabs hides a revealed card. The game runs on one device. All fonts come from the device.

Run `node --test tests/rules.test.js` with Node.js 18 or later to check names, role assignments, handoffs and damaged settings.

**Offline checks.** Run `python3 tests/check_assets.py` with Python 3.9+ and Node.js 20+. If Playwright, Chromium and WebKit are installed, `node tests/privacy.cjs` also checks turn privacy and handoffs at a phone-sized viewport.
