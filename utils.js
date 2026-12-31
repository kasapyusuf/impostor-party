const wordDatabase = {
    "Hayvanlar": [
        { w: "kedi", h: ["Miyav", "Tüy", "Fare Avcısı", "Dört Ayaklı", "Süt", "Nankör", "Bıyık", "Pati", "9 Canlı", "Kum Kabı", "Tırmalama"] },
        { w: "köpek", h: ["Hav hav", "Sadık", "Kemik", "Bekçi", "Tasmalı", "Kulübe", "Kuyruk Sallama", "Pati Ver", "En İyi Dost", "Mama"] },
        { w: "aslan", h: ["Ormanların Kralı", "Yele", "Kükreme", "Afrika", "Vahşi", "Belgesel", "Yırtıcı", "Kedi", "Savan", "Pençe"] },
        { w: "fil", h: ["Hortum", "Büyük Kulak", "Afrika", "Fıstık", "Sirke", "Dev", "Fildişi", "Hafıza", "Ağır", "Gri"] },
        { w: "zürafa", h: ["Uzun Boyun", "Benekli", "Afrika", "Yaprak", "Yüksek", "Sarı", "Uzun Dil", "Ağaç", "Savan", "Otçul"] },
        { w: "balık", h: ["Su", "Yüzgeç", "Pul", "Olta", "Deniz", "Akvaryum", "Solungaç", "Yem", "Okyanus", "Sessiz"] },
        { w: "yılan", h: ["Sürünür", "Zehirli", "Çatal Dil", "Tıssss", "Deri Değiştirme", "Kobra", "Sessiz", "Uzun", "Isırık", "Soğuk Kanlı"] },
        { w: "kuş", h: ["Kanat", "Gaga", "Uçmak", "Kafes", "Yem", "Ötmek", "Tüy", "Yuva", "Gökyüzü", "Yumurta"] },
        { w: "maymun", h: ["Muz", "Ağaç", "Taklit", "Kuyruk", "Orman", "Zeki", "Sallanmak", "İnsan", "Goril", "Şempanze"] },
        { w: "tavşan", h: ["Havuç", "Uzun Kulak", "Zıplar", "Hızlı", "Pamuk", "Diş", "Beyaz", "Kemirgen", "Yuva", "Sihirbaz"] },
        { w: "ayı", h: ["Bal", "Kış Uykusu", "Post", "Orman", "Pençe", "Boz", "Kutup", "Güçlü", "Büyük", "Kükreme"] },
        { w: "penguen", h: ["Kutup", "Smokin", "Uçamaz", "Buzullara", "Yürüyüş", "Soğuk", "Güney Kutbu", "Yumurta", "Yüzücü", "Balık Yer"] },
        { w: "kanguru", h: ["Avustralya", "Kese", "Zıplar", "Yavru", "Boksör", "Kuyruk", "Otçul", "Sıcak", "Memeli", "Büyük Ayak"] },
        { w: "arı", h: ["Bal", "Petek", "İğne", "Vızzz", "Sarı Siyah", "Kovan", "Kraliçe", "Polen", "Çiçek", "Çalışkan"] },
        { w: "örümcek", h: ["Ağ", "8 Bacak", "Böcek", "Köşe", "Tırmanır", "Korkunç", "Zehirli", "Avcı", "Siyah", "Dul"] }
    ],
    "Meyve ve Sebzeler": [
        { w: "elma", h: ["Kırmızı", "Amasya", "Kütür Kütür", "Isırmak", "Pamuk Prenses", "Yeşil", "Kabuk", "Meyve Suyu", "Kurtlu", "Ağaç"] },
        { w: "muz", h: ["Sarı", "Maymun", "Kabuk", "Eğri", "Tropikal", "Potasyum", "Yumuşak", "Anamur", "Meyve", "Salkım"] },
        { w: "karpuz", h: ["Yaz", "Kırmızı İç", "Çekirdek", "Kabuklu", "Diyarbakır", "Sulu", "Ağır", "Dilim", "Yeşil Dış", "Soğuk"] },
        { w: "limon", h: ["Ekşi", "Sarı", "C Vitamini", "Salata", "Çay", "Narenciye", "Sulu", "Kış Çayı", "Kabuk", "Tuz"] },
        { w: "çilek", h: ["Kırmızı", "Reçel", "Küçük", "Yaz", "Tatlı", "Benekli", "Koku", "Yaprak", "Pasta", "Tarla"] },
        { w: "domates", h: ["Kırmızı", "Salça", "Menemen", "Sebze", "Yaz", "Sulu", "Sera", "Çorba", "Sos", "Kahvaltı"] },
        { w: "patates", h: ["Kızartma", "Cips", "Nişasta", "Sarı", "Yeraltı", "Püre", "Haşlama", "Kumpir", "Köfte", "Soymak"] },
        { w: "soğan", h: ["Göz Yaşartır", "Kat Kat", "Yemek Harcı", "Koku", "Beyaz/Mor", "Acı", "Cücük", "Halka", "Sarımsak", "Kavurma"] },
        { w: "havuç", h: ["Turuncu", "Tavşan", "Göz", "Rende", "Kütür Kütür", "Sebze", "Salata", "Kek", "Toprak Altı", "Uzun"] },
        { w: "üzüm", h: ["Salkım", "Şarap", "Sirke", "Yaprak", "Bağ", "Yeşil/Mor", "Çekirdekli", "Kuru", "Pekmez", "Taneli"] },
        { w: "biber", h: ["Acı", "Dolma", "Yeşil/Kırmızı", "Sebze", "Kızartma", "Jalapeno", "Pul", "Tohum", "Turşu", "Sivri"] },
        { w: "patlıcan", h: ["Mor", "Karnıyarık", "Musakka", "Közleme", "Sebze", "Kemer", "Acı Suyu", "Reçel", "Salata", "Kebap"] }
    ],
    "Eşya ve Nesneler": [
        { w: "masa", h: ["Yemek", "Sandalye", "Çalışma", "Dört Ayak", "Ahşap", "Örtü", "Ofis", "Yuvarlak", "Mobilya", "Yüzey"] },
        { w: "telefon", h: ["Alo", "Arama", "Mesaj", "Ekran", "Şarj", "Akıllı", "Kamera", "Uygulama", "İletişim", "Cep"] },
        { w: "kalem", h: ["Yazı", "Kağıt", "Silgi", "Mürekkep", "Uçlu", "İmza", "Kurşun", "Tükenmez", "Defter", "Çizim"] },
        { w: "bilgisayar", h: ["İnternet", "Klavye", "Mouse", "Ekran", "Oyun", "Ofis", "Dizüstü", "Kodlama", "Teknoloji", "İşlemci"] },
        { w: "yatak", h: ["Uyku", "Yastık", "Yorgan", "Rahat", "Gece", "Oda", "Başlık", "Çarşaf", "Bazalar", "Rüya"] },
        { w: "ayna", h: ["Yansıma", "Kendin", "Cam", "Duvar", "Bakmak", "Sır", "Kırılmak", "Makyaj", "Boy", "Görüntü"] },
        { w: "saat", h: ["Zaman", "Tik Tak", "Duvar", "Kol", "Alarm", "Dakika", "Akreple Yelkovan", "Saniye", "Pil", "Geç Kalmak"] },
        { w: "çanta", h: ["Taşıma", "Sırt", "Okul", "Kadın", "İçine Koymak", "Fermuar", "Deri", "Valiz", "Omuz", "Cüzdan"] },
        { w: "bıçak", h: ["Keskin", "Mutfak", "Kesmek", "Tehlikeli", "Metal", "Sap", "Şef", "Doğramak", "Paslanmaz", "Ekmek"] },
        { w: "sabun", h: ["Temizlik", "Köpük", "Yıkama", "Eller", "Banyo", "Koku", "Kalıp", "Sıvı", "Kaygan", "Su"] }
    ],
    "Meslekler": [
        { w: "doktor", h: ["Hastane", "Beyaz Önlük", "Muayene", "İlaç", "Stetoskop", "Tıp", "Ameliyat", "Nöbet", "Uzman", "Sağlık"] },
        { w: "öğretmen", h: ["Okul", "Öğrenci", "Ders", "Tahta", "Sınıf", "Ödev", "Müdür", "Teneffüs", "Not", "Sınav"] },
        { w: "polis", h: ["Karakol", "Suçlu", "Silah", "Üniformalı", "155", "Güvenlik", "Siren", "Devriye", "Kelepçe", "Trafik"] },
        { w: "aşçı", h: ["Yemek", "Mutfak", "Restoran", "Şapka", "Lezzet", "Tarif", "Bıçak", "Ocak", "Gurme", "Menü"] },
        { w: "itfaiyeci", h: ["Yangın", "Su", "Hortum", "Kırmızı Kamyon", "Kurtarma", "Siren", "Kask", "Alev", "110", "Merdiven"] },
        { w: "pilot", h: ["Uçak", "Havalimanı", "Gökyüzü", "Kaptan", "Üniforma", "Yolculuk", "Kokpit", "Hostes", "Uçuş", "İniş"] },
        { w: "berber", h: ["Saç", "Makas", "Tıraş", "Ayna", "Erkek", "Sakal", "Jilet", "Fön", "Koltuk", "Ense"] },
        { w: "avukat", h: ["Mahkeme", "Dava", "Hakim", "Cübbe", "Savunma", "Kanun", "Büro", "Müvekkil", "Adalet", "Suç"] },
        { w: "futbolcu", h: ["Top", "Saha", "Gol", "Krampon", "Forma", "Maç", "Kaleci", "Hakem", "Penaltı", "Taraftar"] }
    ],
    "Ülkeler ve Şehirler": [
        { w: "Türkiye", h: ["Vatan", "Bayrak", "Ankara", "Kebap", "Boğaz", "Kırmızı Beyaz", "Atatürk", "Avrasya", "Çay", "Misafirperver"] },
        { w: "İstanbul", h: ["Boğaz", "34", "Fatih Sultan Mehmet", "Kız Kulesi", "Trafik", "Metropol", "Galata", "Asya/Avrupa", "Vapur", "Martı"] },
        { w: "Ankara", h: ["Başkent", "Anıtkabir", "06", "Meclis", "İç Anadolu", "Memur", "Soğuk", "Gri Şehir", "Kızılay", "Atakule"] },
        { w: "İzmir", h: ["Ege", "Boyoz", "Saat Kulesi", "Kordon", "35", "Sahil", "Kumru", "Gevrek", "Palmiye", "Fuar"] },
        { w: "Amerika", h: ["Dolar", "New York", "Hollywood", "Özgürlük Heykeli", "Hamburger", "Eyalet", "NBA", "Beyaz Saray", "İngilizce", "Süper Güç"] },
        { w: "Fransa", h: ["Paris", "Eyfel Kulesi", "Şarap", "Kruvasan", "Avrupa", "Moda", "Sanat", "Peynir", "Romantik", "Ressam"] },
        { w: "İtalya", h: ["Pizza", "Makarna", "Roma", "Venedik", "Çizme", "Kolezyum", "Dondurma", "Motosiklet", "Akdeniz", "Moda"] },
        { w: "Çin", h: ["Pirinç", "Ejderha", "Çin Seddi", "Kalabalık", "Uzak Doğu", "Çubuk", "Panda", "Üretim", "Kırmızı", "Çay"] },
        { w: "Japonya", h: ["Sushi", "Tokyo", "Teknoloji", "Anime", "Adalar", "Samuray", "Kimono", "Deprem", "Kiraz Çiçeği", "Saygı"] },
        { w: "Almanya", h: ["Berlin", "Araba", "Disiplin", "Gurbetçi", "Bira", "Çikolata", "Mühendislik", "Ren", "Avrupa", "Futbol"] },
        { w: "Mısır", h: ["Piramit", "Firavun", "Nil", "Çöl", "Afrika", "Deve", "Mumya", "Sfenks", "Sıcak", "Tarih"] },
        { w: "Rusya", h: ["Soğuk", "Moskova", "Votka", "Matruşka", "Geniş", "Kremlin", "Kızıl Meydan", "Kar", "Ayı", "Sibirya"] }
    ],
    "Türk Ünlüleri": [
        { w: "Tarkan", h: ["Megastar", "Şarkıcı", "Kuzu Kuzu", "Dans", "Pop", "İzmir", "Şımarık", "Dudu", "Konser", "Yol Arkadaşım"] },
        { w: "Cem Yılmaz", h: ["Komedyen", "GORA", "Stand-up", "Kel", "Siyah Tişört", "AROG", "Hokkabaz", "Erşan Kuneri", "Karakomik", "Doritos"] },
        { w: "Acun Ilıcalı", h: ["Survivor", "TV8", "Yarışma", "Dominik", "Siyah Tişört", "Yapımcı", "O Ses Türkiye", "Yetenek Sizsiniz", "Hull City", "Şeyma"] },
        { w: "Müslüm Gürses", h: ["Baba", "Arabesk", "Jilet", "Beyaz Takım", "Paramparça", "Bıyık", "Sigara", "Adana", "Film", "Nilüfer"] },
        { w: "Kemal Sunal", h: ["İnek Şaban", "Hababam Sınıfı", "Gülüş", "Komedi", "Tosun Paşa", "Efsane", "Çöpçüler Kralı", "Süt Kardeşler", "Dişler", "Yeşilçam"] },
        { w: "Sezen Aksu", h: ["Minik Serçe", "Besteci", "İzmir", "Pop", "Duygusal", "Kraliçe", "Vazgeçtim", "Firuze", "Sarı Odalar", "Onno Tunç"] },
        { w: "Nusret", h: ["Tuzlama", "Et", "Restoran", "Gözlük", "Saltbae", "Dünya Çapında", "Biftek", "Altın Kaplama", "Instagram", "Show"] },
        { w: "Barış Manço", h: ["Adam Olacak Çocuk", "Uzun Saç", "Yüzük", "Gülpembe", "Domates Biber", "Moda", "7'den 77'ye", "Sürmeli", "Arkadaşım Eşek", "Kol Düğmeleri"] }
    ],
    "Türk Dizileri": [
        { w: "Kurtlar Vadisi", h: ["Polat Alemdar", "Mafya", "Derin Devlet", "Memati", "Cendere", "Perşembe", "Abdülhey", "Elif", "Konsey", "Çakır"] },
        { w: "Aşk-ı Memnu", h: ["Bihter", "Behlül", "Yalı", "Hıyanet", "Aptalın Biri", "Matmazel", "Firdevs", "Adnan", "Piyano", "İntihar"] },
        { w: "Avrupa Yakası", h: ["Burhan Altıntop", "Nişantaşı", "Komedi", "Dergi", "Sütçüoğlu", "Gülse Birsel", "Gaffur", "Şahika", "Aslı", "Volkan"] },
        { w: "Ezel", h: ["Ramiz Dayı", "İhanet", "Eyşan", "Kerpeten Ali", "Kumar", "İntikam", "Ömer", "Cengiz", "Kardeş", "Mesele"] },
        { w: "Arka Sokaklar", h: ["Rıza Baba", "Polis", "Telsiz", "Bitmeyen Dizi", "Kanal D", "Ekip", "Mesut", "Hüsnü Çoban", "Devriye", "İstanbul"] },
        { w: "Muhteşem Yüzyıl", h: ["Süleyman", "Hürrem", "Osmanlı", "Saray", "Harem", "Entrika", "Pargalı", "Valide Sultan", "Halit Ergenç", "Taç"] },
        { w: "Kızılcık Şerbeti", h: ["Fatih", "Doğa", "Alev", "Nursema", "Kızılcık", "Pinko", "Abdullah Bey", "Pembe", "Evlilik", "Çatışma"] }
    ],
    "Türk Mutfağı": [
        { w: "Lahmacun", h: ["Limon", "Maydanoz", "Kıymalı", "İnce Hamur", "Türk Pizzası", "Ayran", "Taş Fırın", "Acılı", "Dürüm", "Gevrek"] },
        { w: "Döner", h: ["Et/Tavuk", "Dürüm", "Ayran", "Dikey", "Bıçak", "Sokak Lezzeti", "İskender", "Pilav Üstü", "Soğanlı", "Kağıt"] },
        { w: "Mantı", h: ["Yoğurt", "Sarımsak", "Kayseri", "Küçük Hamur", "Kaşık", "Salça", "Nane", "Sumak", "Bohça", "Anne Eli"] },
        { w: "Kebap", h: ["Adana", "Urfa", "Şiş", "Mangal", "Et", "Köz", "Biber", "Lavaş", "Restoran", "Kuyruk Yağı"] },
        { w: "Baklava", h: ["Tatlı", "Şerbet", "Fıstık", "Ceviz", "Gaziantep", "Kat Kat", "Bayram", "Yufka", "Çıtır", "Kaymak"] },
        { w: "Ayran", h: ["Yoğurt", "Su", "Tuz", "İçecek", "Milli", "Köpüklü", "Yayık", "Soğuk", "Naneli", "Şişe"] },
        { w: "Çay", h: ["İnce Belli", "Rize", "Sıcak", "Kahvaltı", "Demli", "Kırmızı", "Şeker", "Kaşık", "Sohbet", "Termos"] },
        { w: "Simit", h: ["Susam", "Çıtır", "Halka", "Sokak", "Kahvaltı", "Martı", "Peynir", "Fırın", "Sıcak", "Ucuz"] }
    ],
    "Teknoloji ve Gaming": [
        { w: "Mouse", h: ["Tıkla", "Fare", "İmleç", "Bilgisayar", "Scroll", "Kablosuz", "Optik", "Sağ Tık", "Sol Tık", "Pad"] },
        { w: "Klavye", h: ["Tuş", "Yazı", "Q/F", "Space", "Enter", "Mekanik", "Yazılım", "Kısayol", "RGB", "Numlock"] },
        { w: "Kulaklık", h: ["Ses", "Müzik", "Kafa", "Mikrofon", "Duymak", "Kablo", "Bluetooth", "Gürültü", "Bas", "Oyuncu"] },
        { w: "GTA", h: ["Araba Çalma", "Oyun", "Rockstar", "Polis", "Görev", "Açık Dünya", "Silah", "Harita", "Los Santos", "Çete"] },
        { w: "Minecraft", h: ["Blok", "Kare", "İnşaat", "Creeper", "Kazma", "Hayatta Kalma", "Elmas", "Steve", "Zombi", "Portal"] },
        { w: "PlayStation", h: ["Konsol", "Sony", "Kol", "Oyun", "Televizyon", "FIFA", "DualSense", "Exclusives", "God of War", "Disk"] }
    ]
};

function getRandomWord() {
    const categories = Object.keys(wordDatabase);
    const randomCategory = categories[Math.floor(Math.random() * categories.length)];
    const categoryItems = wordDatabase[randomCategory];
    const randomItem = categoryItems[Math.floor(Math.random() * categoryItems.length)];

    return {
        category: randomCategory,
        word: randomItem.w
    };
}

function getRelatedWord(category, currentWord) {
    if (!wordDatabase || !wordDatabase[category]) return null;

    const categoryItems = wordDatabase[category];
    const item = categoryItems.find(i => i.w === currentWord);

    if (!item || !item.h || item.h.length === 0) return null;

    // Return a random hint from the list
    return item.h[Math.floor(Math.random() * item.h.length)];
}
