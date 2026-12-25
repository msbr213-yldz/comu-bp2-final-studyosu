/* ============================================================================
   BLG-2101 · VERİ TABANI I (MYSQL 8 & 1NF→2NF→3NF NORMALİZASYON)
   Sanal Deney Laboratuvarı — 10 Sınav Odaklı Deney (Murat Sarı 2026 Müfredatı)
   ============================================================================ */

window.VT_LAB_SEED_DB = {
  bolum: {
    columns: ["bolum_id", "bolum_adi"],
    pk: ["bolum_id"],
    rows: [
      { bolum_id: 1, bolum_adi: "Bilgisayar Programcılığı" },
      { bolum_id: 2, bolum_adi: "Elektronik Teknolojisi" },
      { bolum_id: 3, bolum_adi: "Bilişim Güvenliği" }
    ]
  },
  ders: {
    columns: ["ders_kodu", "ders_adi", "akts", "bolum_id"],
    pk: ["ders_kodu"],
    rows: [
      { ders_kodu: "BLG-2101", ders_adi: "Veri Tabanı I", akts: 4, bolum_id: 1 },
      { ders_kodu: "BLG-2105", ders_adi: "İnternet Programcılığı II", akts: 5, bolum_id: 1 },
      { ders_kodu: "BLG-2107", ders_adi: "Nesne Tabanlı Programlama I", akts: 6, bolum_id: 1 },
      { ders_kodu: "BLG-2109", ders_adi: "Gömülü Sistemler", akts: 3, bolum_id: 2 },
      { ders_kodu: "BLG-21019", ders_adi: "Python Programlama", akts: 2, bolum_id: 1 }
    ]
  },
  ogrenci: {
    columns: ["ogrenci_id", "ad_soyad", "eposta", "bolum_id"],
    pk: ["ogrenci_id"],
    rows: [
      { ogrenci_id: 101, ad_soyad: "Ahmet Yılmaz", eposta: "ahmet@comu.edu.tr", bolum_id: 1 },
      { ogrenci_id: 102, ad_soyad: "Elif Arslan", eposta: null, bolum_id: 1 },
      { ogrenci_id: 103, ad_soyad: "Mert Koç", eposta: "mert@comu.edu.tr", bolum_id: 2 },
      { ogrenci_id: 104, ad_soyad: "Zeynep Demir", eposta: null, bolum_id: 1 },
      { ogrenci_id: 105, ad_soyad: "Can Kaya", eposta: "can@comu.edu.tr", bolum_id: 3 }
    ]
  },
  kayit: {
    columns: ["kayit_id", "ogrenci_id", "ders_kodu", "basari_notu"],
    pk: ["kayit_id"],
    rows: [
      { kayit_id: 1, ogrenci_id: 101, ders_kodu: "BLG-2101", basari_notu: 82 },
      { kayit_id: 2, ogrenci_id: 101, ders_kodu: "BLG-2107", basari_notu: 75 },
      { kayit_id: 3, ogrenci_id: 102, ders_kodu: "BLG-2101", basari_notu: 90 },
      { kayit_id: 4, ogrenci_id: 103, ders_kodu: "BLG-2109", basari_notu: 45 },
      { kayit_id: 5, ogrenci_id: 104, ders_kodu: "BLG-2105", basari_notu: 68 }
    ]
  },
  personel: {
    columns: ["personel_id", "ad_soyad", "bolum", "maas"],
    pk: ["personel_id"],
    rows: [
      { personel_id: 1, ad_soyad: "Selin Aydın", bolum: "Yazılım", maas: 125000 },
      { personel_id: 2, ad_soyad: "Burak Öz", bolum: "Yazılım", maas: 92000 },
      { personel_id: 3, ad_soyad: "Derya Şahin", bolum: "Satış", maas: 105000 },
      { personel_id: 4, ad_soyad: "Emre Çelik", bolum: "Satış", maas: 58000 },
      { personel_id: 5, ad_soyad: "Kaan Aksoy", bolum: "Yazılım", maas: 72000 }
    ]
  },
  satis: {
    columns: ["satis_id", "personel_id", "satis_tutari", "durum"],
    pk: ["satis_id"],
    rows: [
      { satis_id: 1, personel_id: 1, satis_tutari: 320000, durum: "tamamlandi" },
      { satis_id: 2, personel_id: 1, satis_tutari: 280000, durum: "tamamlandi" },
      { satis_id: 3, personel_id: 3, satis_tutari: 540000, durum: "tamamlandi" },
      { satis_id: 4, personel_id: 2, satis_tutari: 410000, durum: "tamamlandi" },
      { satis_id: 5, personel_id: 2, satis_tutari: 200000, durum: "iptal" },
      { satis_id: 6, personel_id: 4, satis_tutari: 190000, durum: "tamamlandi" }
    ]
  },
  musteri: {
    columns: ["musteri_id", "ad_soyad", "sehir"],
    pk: ["musteri_id"],
    rows: [
      { musteri_id: 1, ad_soyad: "Ali Veli", sehir: "Çanakkale" },
      { musteri_id: 2, ad_soyad: "Ayşe Yılmaz", sehir: "Bursa" },
      { musteri_id: 3, ad_soyad: "Mehmet Demir", sehir: "İzmir" },
      { musteri_id: 4, ad_soyad: "Fatma Kaya", sehir: "Bursa" },
      { musteri_id: 5, ad_soyad: "Ozan Yıldız", sehir: "İstanbul" }
    ]
  },
  siparis: {
    columns: ["siparis_id", "musteri_id", "tutar", "durum"],
    pk: ["siparis_id"],
    rows: [
      { siparis_id: 501, musteri_id: 1, tutar: 4200, durum: "tamamlandi" },
      { siparis_id: 502, musteri_id: 1, tutar: 2800, durum: "tamamlandi" },
      { siparis_id: 503, musteri_id: 2, tutar: 6500, durum: "tamamlandi" },
      { siparis_id: 504, musteri_id: 3, tutar: 1500, durum: "iptal" }
    ]
  },
  urun: {
    columns: ["urun_id", "ad", "kategori", "fiyat", "stok"],
    pk: ["urun_id"],
    rows: [
      { urun_id: 1, ad: "Klavye", kategori: "Elektronik", fiyat: 1200, stok: 10 },
      { urun_id: 2, ad: "Fare", kategori: "Elektronik", fiyat: 500, stok: 0 },
      { urun_id: 3, ad: "Defter", kategori: "Kırtasiye", fiyat: 100, stok: 25 }
    ]
  }
};

window.VT_LAB_EXPERIMENTS = [
  {
    id: "vt-exp-01",
    num: 1,
    fileName: "deney01_ddl_tablo.sql",
    title: "DDL: Veritabanı & Tablo Kurma (DECIMAL vs FLOAT)",
    shortTitle: "DDL & DECIMAL Tablo",
    weekTag: "H11 · DDL",
    examWeight: "Defter Vurgusu",
    isFinalCore: true,
    tablesHint: ["(Yeni tablo oluşturacaksın: urun_yeni, siparis_yeni)"],
    goal: "04.12.2026 ders notundaki utf8mb4 veritabanı kalıbını ve para için DECIMAL(10,2) kullanan, PK ve NOT NULL kısıtlı tabloyu oluştur.",
    steps: [
      "CREATE DATABASE kutuphane_kendi CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci; ve USE kutuphane_kendi; yaz.",
      "CREATE TABLE kitap_fiyat (...) ile kitap_id INT PRIMARY KEY, baslik VARCHAR(120) NOT NULL, fiyat DECIMAL(10,2) NOT NULL sütunlarını tanımla.",
      "Sağdaki Şema Görünümünde PK anahtarını ve DECIMAL türünü doğrula."
    ],
    trap: "Hoca Tuzağı (04.12.2026 Ders Notu): Yeni MySQL sürümlerinde para ve kesin ondalık değerlerde ASLA FLOAT kullanma (yuvarlama hatası yapar); mutlaka DECIMAL(10,2) kullan! Sabit uzunluklu kodlarda CHAR(n), değişken metinlerde VARCHAR(n) kullanılır.",
    starterCode: `-- Deney 1: CREATE DATABASE (utf8mb4) ve CREATE TABLE (DECIMAL)
-- 1) CREATE DATABASE kutuphane_kendi CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci;
-- 2) USE kutuphane_kendi;
-- 3) CREATE TABLE kitap_fiyat (kitap_id PK, baslik VARCHAR NOT NULL, fiyat DECIMAL(10,2) NOT NULL)

`,
    basicCode: `CREATE DATABASE kutuphane_kendi CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci;
USE kutuphane_kendi;

CREATE TABLE kitap_fiyat (
  kitap_id INT PRIMARY KEY,
  baslik VARCHAR(120) NOT NULL,
  fiyat DECIMAL(10,2) NOT NULL
);`,
    fullSolution: `CREATE DATABASE kutuphane_kendi CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci;
USE kutuphane_kendi;

CREATE TABLE kitap_fiyat (
  kitap_id INT PRIMARY KEY,
  raf_kodu CHAR(4) NOT NULL,
  baslik VARCHAR(120) NOT NULL,
  fiyat DECIMAL(10,2) NOT NULL,
  stok INT DEFAULT 0 CHECK (stok >= 0)
);

CREATE TABLE kitap_satis (
  satis_id INT PRIMARY KEY,
  kitap_id INT NOT NULL,
  adet INT NOT NULL CHECK (adet > 0),
  FOREIGN KEY (kitap_id) REFERENCES kitap_fiyat(kitap_id)
);`,
    hint: "Sabit uzunluklu kod için raf_kodu CHAR(4), yabancı anahtar için FOREIGN KEY (kitap_id) REFERENCES kitap_fiyat(kitap_id) yaz.",
    basicChecks: [
      { label: "CREATE DATABASE ... utf8mb4 ve USE komutu yazılmalı", test: (code) => /CREATE\s+DATABASE\s+\w+[\s\S]*utf8mb4/i.test(code) && /USE\s+\w+/i.test(code) },
      { label: "kitap_fiyat tablosu PRIMARY KEY ve NOT NULL ile kurulmalı", test: (code, res) => Boolean(res.createdTables.kitap_fiyat) && res.createdTables.kitap_fiyat.pk.includes("kitap_id") },
      { label: "fiyat sütunu FLOAT yerine DECIMAL(...) olmalı", test: (code, res) => Boolean(res.createdTables.kitap_fiyat) && /DECIMAL/i.test(res.createdTables.kitap_fiyat.colTypes.fiyat || "") }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: Sabit Kod (CHAR) + CHECK (stok >= 0)",
        desc: "kitap_fiyat tablosuna raf_kodu CHAR(4) ve stok INT DEFAULT 0 CHECK (stok >= 0) kısıtlarını ekle.",
        test: (code, res) => /CHAR\s*\(\s*\d+\s*\)/i.test(code) && /CHECK\s*\([^)]*>=\s*0/i.test(code) && Boolean(res.createdTables.kitap_fiyat)
      },
      {
        id: "e2",
        title: "Ek Görev 2: FOREIGN KEY ile 2. Tablo (kitap_satis)",
        desc: "kitap_satis tablosunu FOREIGN KEY (kitap_id) REFERENCES kitap_fiyat(kitap_id) ile bağla.",
        test: (code, res) => Boolean(res.createdTables.kitap_satis) && res.createdTables.kitap_satis.fks.some((f) => f.refTable === "kitap_fiyat")
      }
    ]
  },

  {
    id: "vt-exp-02",
    num: 2,
    fileName: "deney02_dml_veri.sql",
    title: "DML: INSERT, Güvenli UPDATE ve DELETE",
    shortTitle: "DML (Insert/Update)",
    weekTag: "H10 · DML",
    examWeight: "Temel SQL",
    isFinalCore: false,
    tablesHint: ["urun (urun_id, ad, kategori, fiyat, stok)"],
    goal: "27.11.2026 ders notundaki DML (Veri Değiştirme) komutlarını canlı urun tablosunda uygula: tek/çoklu INSERT ekle, koşullu UPDATE ile zam yap, stoğu biteni DELETE ile temizle.",
    steps: [
      "INSERT INTO urun (urun_id, ad, kategori, fiyat, stok) VALUES (...) ile 2 yeni ürün (ör. 4 Monitör, 5 Kalem) ekle.",
      "SELECT * FROM urun; ile tabloya eklenen yeni satırları sağda canlı gör."
    ],
    trap: "Hoca Tuzağı (DML): UPDATE veya DELETE yazarken WHERE koşulunu unutursan tablodaki TÜM satırlar geri dönülmez şekilde güncellenir veya silinir!",
    starterCode: `-- Deney 2: DML (INSERT, UPDATE, DELETE)
-- Hazir tablo: urun (urun_id, ad, kategori, fiyat, stok)
-- 1) INSERT INTO urun ile en az 2 yeni urun ekle
-- 2) SELECT * FROM urun; ile sonucu gor

`,
    basicCode: `INSERT INTO urun (urun_id, ad, kategori, fiyat, stok)
VALUES
  (4, 'Monitör', 'Elektronik', 4500, 6),
  (5, 'Kalem', 'Kırtasiye', 40, 50);

SELECT * FROM urun;`,
    fullSolution: `INSERT INTO urun (urun_id, ad, kategori, fiyat, stok)
VALUES
  (4, 'Monitör', 'Elektronik', 4500, 6),
  (5, 'Kalem', 'Kırtasiye', 40, 50);

UPDATE urun
SET fiyat = fiyat * 1.10
WHERE kategori = 'Elektronik';

DELETE FROM urun
WHERE stok = 0;

SELECT * FROM urun ORDER BY urun_id;`,
    hint: "UPDATE urun SET fiyat = fiyat * 1.10 WHERE kategori = 'Elektronik'; ve DELETE FROM urun WHERE stok = 0; yazıp en sonda SELECT * FROM urun; ile kontrol et.",
    basicChecks: [
      { label: "INSERT INTO urun ile en az 2 yeni satır eklenmeli", test: (code, res) => /INSERT\s+INTO\s+urun/i.test(code) && res.stats.inserted >= 2 },
      { label: "SELECT * FROM urun sonucunda en az 4 satır dönmeli", test: (code, res) => Boolean(res.lastResult) && res.lastResult.rows.length >= 4 }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: Sadece Elektronik Kategorisine %10 Zam (UPDATE)",
        desc: "UPDATE urun SET fiyat = fiyat * 1.10 WHERE kategori = 'Elektronik'; ile Klavye fiyatını 1320 yap (Defter 100 kalsın!).",
        test: (code, res) => /UPDATE\s+urun/i.test(code) && /WHERE/i.test(code) && res.db.urun.rows.some((r) => r.ad === "Klavye" && Math.round(r.fiyat) === 1320) && res.db.urun.rows.some((r) => r.ad === "Defter" && Number(r.fiyat) === 100)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Stoğu 0 Olan Ürünleri Sil (DELETE ... WHERE)",
        desc: "DELETE FROM urun WHERE stok = 0; ile stoğu biten Fare kaydını sil.",
        test: (code, res) => /DELETE\s+FROM\s+urun/i.test(code) && !res.db.urun.rows.some((r) => r.stok === 0) && res.stats.deleted >= 1
      }
    ]
  },

  {
    id: "vt-exp-03",
    num: 3,
    fileName: "deney03_yurutme_sirasi.sql",
    title: "Mantıksal Yürütme Sırası, LIKE & IS NULL",
    shortTitle: "Yürütme Sırası & NULL",
    weekTag: "H6–H8 · Sorgu",
    examWeight: "Klasik Tuzak",
    isFinalCore: true,
    tablesHint: ["ders (ders_kodu, ders_adi, akts, bolum_id)", "ogrenci (ogrenci_id, ad_soyad, eposta, bolum_id)"],
    goal: "Defterdeki 'WHERE en_az_saat >= 125 neden hata verir?' örneğini doğru yazarak Mantıksal Yürütme Sırasını (FROM → WHERE → SELECT → ORDER BY) canlı izle.",
    steps: [
      "ders tablosundan ders_kodu, ders_adi ve akts * 25 AS en_az_saat sütunlarını seç.",
      "WHERE akts * 25 >= 125 (takma ad DEĞİL, gerçek ifade!) koşulunu yaz.",
      "ORDER BY en_az_saat DESC ile sırala (ORDER BY, SELECT'ten sonra çalıştığı için takma adı tanır!)."
    ],
    trap: "Hoca Tuzağı (Hafta 6 Ders Notu): Mantıksal yürütme sırası 1.FROM → 2.WHERE → 3.SELECT → 4.ORDER BY şeklindedir. WHERE çalışırken en_az_saat takma adı henüz oluşmadığı için HATA verir! Ayrıca NULL kontrolünde = NULL değil IS NULL kullanılır.",
    starterCode: `-- Deney 3: Mantiksal Yurutme Sirasi (FROM -> WHERE -> SELECT -> ORDER BY)
-- Hazir tablo: ders (ders_kodu, ders_adi, akts, bolum_id)
-- 1) ders_kodu, ders_adi, akts * 25 AS en_az_saat sec
-- 2) WHERE icinde en_az_saat YERINE akts * 25 >= 125 yaz
-- 3) ORDER BY en_az_saat DESC ile sirala

`,
    basicCode: `SELECT ders_kodu, ders_adi, akts * 25 AS en_az_saat
FROM ders
WHERE akts * 25 >= 125
ORDER BY en_az_saat DESC;`,
    fullSolution: `SELECT ders_kodu, ders_adi, akts * 25 AS en_az_saat
FROM ders
WHERE akts * 25 >= 125
  AND ders_adi LIKE '%Program%'
ORDER BY en_az_saat DESC;

SELECT ogrenci_id, ad_soyad
FROM ogrenci
WHERE eposta IS NULL;`,
    hint: "LIKE '%Program%' içinde 'Program' geçen dersleri bulur. İkinci sorguda ogrenci tablosundan WHERE eposta IS NULL ile e-postası boş 2 öğrenciyi getir.",
    basicChecks: [
      { label: "akts * 25 AS en_az_saat hesaplanmış sütunu yazılmalı", test: (code) => /akts\s*\*\s*25\s+AS\s+en_az_saat/i.test(code) },
      { label: "WHERE içinde takma ad yerine akts * 25 >= 125 kullanılmalı", test: (code) => /WHERE[\s\S]*akts\s*\*\s*25\s*>=\s*125/i.test(code) },
      { label: "İlk sorgu BLG-2107 (150) ve BLG-2105 (125) satırlarını azalan döndürmeli", test: (code, res) => {
        const q0 = res.results[0];
        return Boolean(q0) && q0.rows.length === 2 && q0.rows[0].ders_kodu === "BLG-2107" && Number(q0.rows[0].en_az_saat) === 150;
      }}
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: LIKE '%Program%' Kalıp Filtresi",
        desc: "İlk sorgunun WHERE kısmına AND ders_adi LIKE '%Program%' koşulunu ekle.",
        test: (code, res) => /LIKE\s+'%Program%'/i.test(code) && Boolean(res.results[0]) && res.results[0].rows.length === 2
      },
      {
        id: "e2",
        title: "Ek Görev 2: IS NULL ile E-postası Boş Öğrenciler",
        desc: "İkinci sorgu olarak ogrenci tablosundan eposta IS NULL olan 2 öğrenciyi (Elif Arslan, Zeynep Demir) listele.",
        test: (code, res) => /eposta\s+IS\s+NULL/i.test(code) && res.results.some((r) => r.rows.length === 2 && r.rows.some((x) => x.ad_soyad === "Elif Arslan"))
      }
    ]
  },

  {
    id: "vt-exp-04",
    num: 4,
    fileName: "deney04_case_when.sql",
    title: "⭐ Final Provası (20p): CASE WHEN Maaş Segmentasyonu",
    shortTitle: "🏆 CASE WHEN (20p)",
    weekTag: "H9 · Final 20p",
    examWeight: "FİNAL PROVASI",
    isFinalCore: true,
    tablesHint: ["personel (personel_id, ad_soyad, bolum, maas)"],
    goal: "Murat Sarı'nın kapsamlı 20 puanlık final provası sorusunu canlı personel tablosunda kodla: maaşı 100.000 ve üzeri olanlara 'Yüksek Segment', diğerlerine 'Standart Segment' etiketi ver.",
    steps: [
      "personel tablosundan ad_soyad ve maas sütunlarını seç.",
      "CASE WHEN maas >= 100000 THEN 'Yüksek Segment' ELSE 'Standart Segment' END AS Maas_Kategorisi ifadesini yaz.",
      "ORDER BY maas DESC ile büyükten küçüğe sırala."
    ],
    trap: "Hoca Tuzağı (Hafta 7 Ders Notu): CASE dalları yukarıdan aşağı sınanır ve ilk doğru dal seçilir. Hiçbir dal tutmazsa ve ELSE yazılmamışsa hata vermez ama sonuç NULL döner! END AS ... kapatmasını asla unutma.",
    starterCode: `-- Deney 4: Final Provasi Soru 3 (20 Puan) — CASE WHEN
-- Hazir tablo: personel (personel_id, ad_soyad, bolum, maas)
-- maas >= 100000 -> 'Yüksek Segment', degilse 'Standart Segment'
-- Takma ad: Maas_Kategorisi

`,
    basicCode: `SELECT ad_soyad,
       maas,
       CASE
         WHEN maas >= 100000 THEN 'Yüksek Segment'
         ELSE 'Standart Segment'
       END AS Maas_Kategorisi
FROM personel
ORDER BY maas DESC;`,
    fullSolution: `SELECT ad_soyad,
       bolum,
       maas,
       CASE
         WHEN maas >= 100000 THEN 'Yüksek Segment'
         WHEN maas >= 70000 THEN 'Orta Segment'
         ELSE 'Standart Segment'
       END AS Maas_Kategorisi
FROM personel
WHERE bolum = 'Yazılım'
ORDER BY maas DESC;`,
    hint: "3 kademeli CASE için ikinci dal olarak WHEN maas >= 70000 THEN 'Orta Segment' ekle; yalnız Yazılım bölümü için WHERE bolum = 'Yazılım' yaz.",
    basicChecks: [
      { label: "CASE WHEN maas >= 100000 ... END AS Maas_Kategorisi yazılmalı", test: (code) => /CASE[\s\S]*WHEN\s+maas\s*>=\s*100000[\s\S]*END\s+AS\s+Maas_Kategorisi/i.test(code) },
      { label: "Selin Aydın (125000) için 'Yüksek Segment' çıkmalı", test: (code, res) => Boolean(res.lastResult) && res.lastResult.rows.some((r) => r.ad_soyad === "Selin Aydın" && r.Maas_Kategorisi === "Yüksek Segment") }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: 3 Kademeli Segment (Orta Segment >= 70000)",
        desc: "CASE içine WHEN maas >= 70000 THEN 'Orta Segment' dalını ekle (Burak Öz ve Kaan Aksoy Orta Segment olsun).",
        test: (code, res) => /Orta Segment/.test(code) && Boolean(res.lastResult) && res.lastResult.rows.some((r) => r.ad_soyad === "Burak Öz" && r.Maas_Kategorisi === "Orta Segment")
      },
      {
        id: "e2",
        title: "Ek Görev 2: Yazılım Bölümü Filtresi (WHERE)",
        desc: "WHERE bolum = 'Yazılım' ekleyerek yalnızca 3 yazılım personelini segmentle.",
        test: (code, res) => /WHERE[\s\S]*bolum\s*=\s*'Yazılım'/i.test(code) && Boolean(res.lastResult) && res.lastResult.rows.length === 3
      }
    ]
  },

  {
    id: "vt-exp-05",
    num: 5,
    fileName: "deney05_group_having.sql",
    title: "📘 Bonus (2. Dönem): GROUP BY & HAVING SUM > 500.000",
    shortTitle: "📘 GROUP BY (2. Dönem)",
    weekTag: "2. Dönem · Bonus",
    examWeight: "BU FİNALDE MUAF",
    isFinalCore: false,
    tablesHint: ["satis (satis_id, personel_id, satis_tutari, durum)"],
    goal: "Murat Sarı'nın kapsamlı 20 puanlık final provası sorusunu çöz: satışları personel_id'ye göre grupla ve toplam satış tutarı 500.000'den büyük personelleri getir.",
    steps: [
      "satis tablosundan personel_id ve SUM(satis_tutari) AS toplam_satis seç.",
      "GROUP BY personel_id ile satırları personele göre grupla.",
      "HAVING SUM(satis_tutari) > 500000 koşuluyla grupları süz ve ORDER BY toplam_satis DESC ile sırala."
    ],
    trap: "Hoca Tuzağı (Final Provası): SUM/COUNT/AVG gibi toplulaştırma fonksiyonları ASLA WHERE içinde yazılmaz! WHERE gruplamadan ÖNCE tekil satırları (örn. durum = 'tamamlandi'), HAVING ise gruplamadan SONRA grupları (SUM > 500000) süzer.",
    starterCode: `-- Deney 5: Final Provasi Soru 2 (20 Puan) — GROUP BY & HAVING
-- Hazir tablo: satis (satis_id, personel_id, satis_tutari, durum)
-- Toplam satis tutari 500000'den buyuk personelleri bul

`,
    basicCode: `SELECT personel_id, SUM(satis_tutari) AS toplam_satis
FROM satis
GROUP BY personel_id
HAVING SUM(satis_tutari) > 500000
ORDER BY toplam_satis DESC;`,
    fullSolution: `SELECT personel_id,
       COUNT(*) AS islem_sayisi,
       SUM(satis_tutari) AS toplam_satis
FROM satis
WHERE durum = 'tamamlandi'
GROUP BY personel_id
HAVING SUM(satis_tutari) > 500000
   AND COUNT(*) >= 2
ORDER BY toplam_satis DESC;`,
    hint: "Önce WHERE durum = 'tamamlandi' ile iptal edilmiş satışı ele (böylece personel 2'nin toplamı 410000'e düşüp elenir!), sonra HAVING içine AND COUNT(*) >= 2 ekle.",
    basicChecks: [
      { label: "GROUP BY personel_id ve SUM(satis_tutari) yazılmalı", test: (code) => /GROUP\s+BY\s+personel_id/i.test(code) && /SUM\s*\(\s*satis_tutari\s*\)/i.test(code) },
      { label: "HAVING SUM(satis_tutari) > 500000 kullanılmalı", test: (code) => /HAVING[\s\S]*SUM\s*\(\s*satis_tutari\s*\)\s*>\s*500000/i.test(code) },
      { label: "Personel 1 (600000) sonuçta yer almalı", test: (code, res) => Boolean(res.lastResult) && res.lastResult.rows.some((r) => r.personel_id === 1 && Number(r.toplam_satis) === 600000) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: WHERE durum = 'tamamlandi' ile İptalleri Ele",
        desc: "GROUP BY öncesine WHERE durum = 'tamamlandi' ekle — iptal edilen 200.000 TL düşünce Personel 2 elenmeli!",
        test: (code, res) => /WHERE[\s\S]*durum\s*=\s*'tamamlandi'/i.test(code) && Boolean(res.lastResult) && !res.lastResult.rows.some((r) => r.personel_id === 2)
      },
      {
        id: "e2",
        title: "Ek Görev 2: COUNT(*) AS islem_sayisi & HAVING COUNT(*) >= 2",
        desc: "İşlem sayısını da seç ve en az 2 tamamlanmış satışı olanı getir (yalnız Personel 1 kalır!).",
        test: (code, res) => /COUNT\s*\(\s*\*\s*\)/i.test(code) && /HAVING[\s\S]*COUNT\s*\(\s*\*\s*\)\s*>=\s*2/i.test(code) && Boolean(res.lastResult) && res.lastResult.rows.length === 1 && res.lastResult.rows[0].personel_id === 1
      }
    ]
  },

  {
    id: "vt-exp-06",
    num: 6,
    fileName: "deney06_inner_join.sql",
    title: "Çoklu Tablo INNER JOIN (Üniversite Bilgi Sistemi)",
    shortTitle: "INNER JOIN (Çoklu)",
    weekTag: "H10 · JOIN",
    examWeight: "Çok Yüksek",
    isFinalCore: true,
    tablesHint: ["ogrenci (ogrenci_id, ad_soyad, bolum_id)", "bolum (bolum_id, bolum_adi)", "kayit (ogrenci_id, ders_kodu, basari_notu)", "ders (ders_kodu, ders_adi)"],
    goal: "18.12.2026 ders notundaki Birleştirme (JOIN) konusuyla üniversite tablolarını eşleştir: öğrencilerin bölüm adlarını, aldıkları dersleri ve bölüm bazlı öğrenci sayılarını çıkar.",
    steps: [
      "ogrenci o INNER JOIN bolum b ON o.bolum_id = b.bolum_id yaz.",
      "o.ad_soyad ve b.bolum_adi sütunlarını ORDER BY o.ogrenci_id ile listele."
    ],
    trap: "Hoca Tuzağı (JOIN): ON eşleştirme koşulunu unutursan Kartezyen Çarpım (N × M satır) oluşur! Ayrıca iki tabloda da bolum_id olduğu için belirsizliği önlemek adına o.bolum_id = b.bolum_id şeklinde tablo takma adı kullan.",
    starterCode: `-- Deney 6: INNER JOIN ile Coklu Tablo Birlestirme
-- Hazir tablolar: ogrenci, bolum, kayit, ders
-- 1) ogrenci o INNER JOIN bolum b ON o.bolum_id = b.bolum_id

`,
    basicCode: `SELECT o.ad_soyad, b.bolum_adi
FROM ogrenci o
INNER JOIN bolum b ON o.bolum_id = b.bolum_id
ORDER BY o.ogrenci_id;`,
    fullSolution: `SELECT o.ad_soyad, d.ders_adi, k.basari_notu
FROM ogrenci o
INNER JOIN kayit k ON o.ogrenci_id = k.ogrenci_id
INNER JOIN ders d ON k.ders_kodu = d.ders_kodu
WHERE k.basari_notu >= 60
ORDER BY k.basari_notu DESC;

SELECT b.bolum_adi, COUNT(o.ogrenci_id) AS ogrenci_sayisi
FROM bolum b
INNER JOIN ogrenci o ON b.bolum_id = o.bolum_id
GROUP BY b.bolum_adi
ORDER BY ogrenci_sayisi DESC;`,
    hint: "3 tabloyu zincirleme birleştirmek için arka arkaya iki INNER JOIN yaz: ogrenci → kayit → ders. Sonra ayrı bir SELECT ile bölüm başına öğrenci sayısını GROUP BY b.bolum_adi ile hesapla.",
    basicChecks: [
      { label: "INNER JOIN ... ON eşleştirmesi kullanılmalı", test: (code) => /INNER\s+JOIN[\s\S]*\bON\b/i.test(code) },
      { label: "Birleşmiş sonuç satırları doğru dönmeli", test: (code, res) => Boolean(res.results[0]) && res.results[0].rows.length >= 4 }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: 3'lü JOIN (Öğrenci + Kayıt + Ders, Not >= 60)",
        desc: "ogrenci → kayit → ders zinciriyle başarı notu >= 60 olan 4 kaydı (en yüksek Elif Arslan 90) getir.",
        test: (code, res) => (code.match(/JOIN/gi) || []).length >= 2 && res.results.some((r) => r.rows.length === 4 && r.rows[0].ad_soyad === "Elif Arslan" && Number(r.rows[0].basari_notu) === 90)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Bölüm Bazlı Öğrenci Sayısı (JOIN + GROUP BY)",
        desc: "bolum + ogrenci birleştirip GROUP BY b.bolum_adi ile Bilgisayar Programcılığı = 3 sonucunu çıkar.",
        test: (code, res) => /GROUP\s+BY\s+b\.bolum_adi/i.test(code) && res.results.some((r) => r.rows.some((x) => x.bolum_adi === "Bilgisayar Programcılığı" && Number(x.ogrenci_sayisi) === 3))
      }
    ]
  },

  {
    id: "vt-exp-07",
    num: 7,
    fileName: "deney07_left_join_sifir.sql",
    title: "⭐ Final (20p): LEFT JOIN — Hiç Sipariş Vermeyenler!",
    shortTitle: "🏆 LEFT JOIN (0 Sipariş)",
    weekTag: "H10 · ★ Final 20p",
    examWeight: "SINAVDA ÇOK SIK!",
    isFinalCore: true,
    tablesHint: ["musteri (musteri_id, ad_soyad, sehir)", "siparis (siparis_id, musteri_id, tutar, durum)"],
    goal: "Murat Sarı'nın 20 puanlık klasik LEFT JOIN sorusunu ve VT2 0-siparişli müşteri raporunu canlı çalıştır: LEFT JOIN ... WHERE s.siparis_id IS NULL + COUNT(s.siparis_id)!",
    steps: [
      "musteri m LEFT JOIN siparis s ON m.musteri_id = s.musteri_id yaz.",
      "WHERE s.siparis_id IS NULL ile hiç siparişi olmayan 2 müşteriyi (Fatma Kaya, Ozan Yıldız) yakala."
    ],
    trap: "Hoca Tuzağı (Final Provası 20p): (1) INNER JOIN kullanırsan siparişi olmayan müşteriler baştan düşer! (2) Tüm müşterilerin sipariş sayısını sayarken COUNT(*) yazarsan 0 siparişli müşteriye bile '1' yazar — doğrusu COUNT(s.siparis_id) yazmaktır (NULL'ları saymaz, 0 verir)!",
    starterCode: `-- Deney 7: Final Provasi (20 Puan) — Hic Siparis Vermeyen Musteriler
-- Hazir tablolar: musteri (musteri_id, ad_soyad, sehir), siparis (siparis_id, musteri_id, tutar, durum)
-- 1) LEFT JOIN + WHERE s.siparis_id IS NULL ile hic siparisi olmayanlari listele

`,
    basicCode: `SELECT m.musteri_id, m.ad_soyad
FROM musteri m
LEFT JOIN siparis s ON m.musteri_id = s.musteri_id
WHERE s.siparis_id IS NULL;`,
    fullSolution: `SELECT m.musteri_id, m.ad_soyad
FROM musteri m
LEFT JOIN siparis s ON m.musteri_id = s.musteri_id
WHERE s.siparis_id IS NULL;

SELECT m.ad_soyad, COUNT(s.siparis_id) AS siparis_sayisi
FROM musteri m
LEFT JOIN siparis s ON m.musteri_id = s.musteri_id
GROUP BY m.ad_soyad
ORDER BY siparis_sayisi DESC;

SELECT m.musteri_id, m.ad_soyad
FROM musteri m
WHERE NOT EXISTS (
  SELECT 1 FROM siparis s WHERE s.musteri_id = m.musteri_id
);`,
    hint: "2. sorguda COUNT(*) yerine COUNT(s.siparis_id) yaz ki Fatma Kaya ve Ozan Yıldız 0 çıksın! 3. sorguda WHERE NOT EXISTS (SELECT 1 FROM siparis s WHERE s.musteri_id = m.musteri_id) kullan.",
    basicChecks: [
      { label: "LEFT JOIN ve WHERE ... IS NULL kullanılmalı", test: (code) => /LEFT\s+JOIN/i.test(code) && /IS\s+NULL/i.test(code) },
      { label: "Hiç siparişi olmayan 2 müşteri (Fatma Kaya, Ozan Yıldız) dönmeli", test: (code, res) => res.results.some((r) => r.rows.length === 2 && r.rows.some((x) => x.ad_soyad === "Fatma Kaya") && r.rows.some((x) => x.ad_soyad === "Ozan Yıldız")) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: 0 Siparişlileri Kaybetmeyen COUNT(s.siparis_id)",
        desc: "Tüm 5 müşteriyi sipariş sayısıyla listele; Ali Veli = 2, Fatma Kaya = 0, Ozan Yıldız = 0 olmalı (COUNT(*) tuzağına düşme!).",
        test: (code, res) => /COUNT\s*\(\s*s\.siparis_id\s*\)/i.test(code) && res.results.some((r) => r.rows.length === 5 && r.rows.some((x) => x.ad_soyad === "Fatma Kaya" && Number(x.siparis_sayisi) === 0))
      },
      {
        id: "e2",
        title: "Ek Görev 2: Alternatif Yol — NOT EXISTS Alt Sorgusu",
        desc: "Aynı 2 müşteriyi WHERE NOT EXISTS (SELECT 1 FROM siparis s WHERE s.musteri_id = m.musteri_id) ile de bul.",
        test: (code, res) => /NOT\s+EXISTS/i.test(code) && res.results.filter((r) => r.rows.length === 2 && r.rows.some((x) => x.ad_soyad === "Ozan Yıldız")).length >= 2
      }
    ]
  },

  {
    id: "vt-exp-08",
    num: 8,
    fileName: "deney08_alt_sorgu.sql",
    title: "Alt Sorgular (AVG, IN) & Tamamlanan Sipariş Raporu",
    shortTitle: "Alt Sorgular (AVG/IN)",
    weekTag: "H10 · Subquery",
    examWeight: "Yüksek",
    isFinalCore: true,
    tablesHint: ["personel (ad_soyad, maas)", "musteri (musteri_id, ad_soyad)", "siparis (musteri_id, tutar, durum)"],
    goal: "Sorgu içinde sorgu (Subquery) ile şirket ortalaması üstündeki maaşları, tamamlanmış siparişi olan müşterileri ve yüksek cirolu müşteri raporunu yaz.",
    steps: [
      "personel tablosundan maaşı şirket ortalamasından büyük olanları seç: WHERE maas > (SELECT AVG(maas) FROM personel).",
      "Sonucu ORDER BY maas DESC ile sırala (ortalama = 90.400; 3 personel gelmeli!)."
    ],
    trap: "Hoca Tuzağı: WHERE maas > AVG(maas) YANLIŞTIR (WHERE içinde toplulaştırma olmaz); mutlaka parantez içinde alt sorgu olarak WHERE maas > (SELECT AVG(maas) FROM personel) yazmalısın!",
    starterCode: `-- Deney 8: Alt Sorgular (AVG, IN) ve Ciro Raporu
-- 1) Sirket ortalamasindan yuksek maas alan personelleri listele

`,
    basicCode: `SELECT ad_soyad, maas
FROM personel
WHERE maas > (SELECT AVG(maas) FROM personel)
ORDER BY maas DESC;`,
    fullSolution: `SELECT ad_soyad, maas
FROM personel
WHERE maas > (SELECT AVG(maas) FROM personel)
ORDER BY maas DESC;

SELECT musteri_id, ad_soyad
FROM musteri
WHERE musteri_id IN (
  SELECT musteri_id FROM siparis WHERE durum = 'tamamlandi'
);

SELECT m.ad_soyad, SUM(s.tutar) AS toplam_tutar
FROM musteri m
INNER JOIN siparis s ON m.musteri_id = s.musteri_id
WHERE s.durum = 'tamamlandi'
GROUP BY m.ad_soyad
HAVING SUM(s.tutar) >= 5000
ORDER BY toplam_tutar DESC;`,
    hint: "2. sorguda IN (SELECT musteri_id FROM siparis WHERE durum = 'tamamlandi') kullan. 3. sorguda JOIN + WHERE durum='tamamlandi' + GROUP BY + HAVING SUM(s.tutar) >= 5000 yaz.",
    basicChecks: [
      { label: "Alt sorgu (SELECT AVG(maas) FROM personel) kullanılmalı", test: (code) => /WHERE[\s\S]*maas\s*>\s*\(\s*SELECT\s+AVG\s*\(\s*maas\s*\)\s+FROM\s+personel\s*\)/i.test(code) },
      { label: "Ortalama (90.400) üstü 3 personel dönmeli (Selin, Derya, Burak)", test: (code, res) => Boolean(res.results[0]) && res.results[0].rows.length === 3 && res.results[0].rows[0].ad_soyad === "Selin Aydın" }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: IN Alt Sorgusu (Tamamlanmış Siparişi Olanlar)",
        desc: "WHERE musteri_id IN (SELECT musteri_id FROM siparis WHERE durum = 'tamamlandi') ile Ali Veli ve Ayşe Yılmaz'ı getir.",
        test: (code, res) => /\bIN\s*\(\s*SELECT\s+musteri_id/i.test(code) && res.results.some((r) => r.rows.length === 2 && r.rows.some((x) => x.ad_soyad === "Ali Veli") && r.rows.some((x) => x.ad_soyad === "Ayşe Yılmaz"))
      },
      {
        id: "e2",
        title: "Ek Görev 2: Müşteri Bazlı Ciro >= 5000 Raporu (Final Provası)",
        desc: "Tamamlanmış siparişleri müşteri bazında topla; Ali Veli (7000) ve Ayşe Yılmaz (6500) azalan sıralı gelsin.",
        test: (code, res) => /HAVING[\s\S]*SUM\s*\(\s*s\.tutar\s*\)\s*>=\s*5000/i.test(code) && res.results.some((r) => r.rows.length === 2 && Number(r.rows[0].toplam_tutar) === 7000)
      }
    ]
  },

  {
    id: "vt-exp-09",
    num: 9,
    fileName: "deney09_norm_1nf_2nf.sql",
    title: "★ Normalizasyon I: 1NF → 2NF (Kısmi Bağımlılık Temizliği)",
    shortTitle: "★ Normalizasyon 2NF",
    weekTag: "H7 · ★ FİNAL GARANTİ",
    examWeight: "15–30 Puan!",
    isFinalCore: true,
    tablesHint: ["Bölünecek tablo: kitap_yazar_dokumu(isbn, yazar_no, baslik, yayin_yili, yazar_adi) — PK = {isbn, yazar_no}"],
    goal: "Slayt 7.3'teki kitap_yazar_dokumu tablosundaki kısmi bağımlılıkları (isbn → baslik, yayin_yili ve yazar_no → yazar_adi) 3 tablolu kayıpsız 2NF şemasına dönüştür.",
    steps: [
      "kitap tablosunu kur: isbn VARCHAR(20) PRIMARY KEY, baslik VARCHAR(120), yayin_yili INT.",
      "yazar tablosunu kur: yazar_no INT PRIMARY KEY, yazar_adi VARCHAR(100).",
      "kitap_yazar ara tablosunu kur: PRIMARY KEY (isbn, yazar_no) + iki FOREIGN KEY (belirleyenler hem yeni PK hem eski tabloda FK!)."
    ],
    trap: "Hoca Tuzağı (Lab 7 Altın Kural): Bileşik anahtar {isbn, yazar_no} varken 'baslik' yalnız isbn'e bağlıysa bu KISMİ BAĞIMLILIKTIR (2NF ihlali). Ayrıştırırken belirleyen sütun (isbn) yeni tabloda PK olur VE ara tabloda FK olarak kalır ki birleşim KAYIPSIZ olsun!",
    starterCode: `-- Deney 9: 1NF -> 2NF (Kismi Bagimlilik Temizligi)
-- Sorunlu tablo: kitap_yazar_dokumu(isbn, yazar_no, baslik, yayin_yili, yazar_adi)
-- Bagimliliklar: isbn -> baslik, yayin_yili  |  yazar_no -> yazar_adi
-- 3 tabloyu CREATE TABLE ile olustur: kitap, yazar, kitap_yazar

`,
    basicCode: `CREATE TABLE kitap (
  isbn VARCHAR(20) PRIMARY KEY,
  baslik VARCHAR(120),
  yayin_yili INT
);

CREATE TABLE yazar (
  yazar_no INT PRIMARY KEY,
  yazar_adi VARCHAR(100)
);

CREATE TABLE kitap_yazar (
  isbn VARCHAR(20),
  yazar_no INT,
  PRIMARY KEY (isbn, yazar_no),
  FOREIGN KEY (isbn) REFERENCES kitap(isbn),
  FOREIGN KEY (yazar_no) REFERENCES yazar(yazar_no)
);`,
    fullSolution: `CREATE TABLE kitap (
  isbn VARCHAR(20) PRIMARY KEY,
  baslik VARCHAR(120) NOT NULL,
  yayin_yili INT NOT NULL
);

CREATE TABLE yazar (
  yazar_no INT PRIMARY KEY,
  yazar_adi VARCHAR(100) NOT NULL
);

CREATE TABLE kitap_yazar (
  isbn VARCHAR(20) NOT NULL,
  yazar_no INT NOT NULL,
  PRIMARY KEY (isbn, yazar_no),
  FOREIGN KEY (isbn) REFERENCES kitap(isbn) ON DELETE CASCADE,
  FOREIGN KEY (yazar_no) REFERENCES yazar(yazar_no) ON DELETE CASCADE
);`,
    hint: "Ara tablo kitap_yazar içinde PRIMARY KEY (isbn, yazar_no) bileşik anahtarını ve her iki sütuna REFERENCES ... ON DELETE CASCADE yabancı anahtarını tanımla.",
    basicChecks: [
      { label: "kitap (PK: isbn) ve yazar (PK: yazar_no) ayrı tablolar olarak kurulmalı", test: (code, res) => Boolean(res.createdTables.kitap) && res.createdTables.kitap.pk.includes("isbn") && Boolean(res.createdTables.yazar) && res.createdTables.yazar.pk.includes("yazar_no") },
      { label: "kitap_yazar ara tablosu bileşik PRIMARY KEY (isbn, yazar_no) içermeli", test: (code, res) => Boolean(res.createdTables.kitap_yazar) && res.createdTables.kitap_yazar.pk.includes("isbn") && res.createdTables.kitap_yazar.pk.includes("yazar_no") },
      { label: "kitap_yazar hem kitap hem yazar tablosuna FOREIGN KEY ile bağlanmalı (Kayıpsız!)", test: (code, res) => Boolean(res.createdTables.kitap_yazar) && res.createdTables.kitap_yazar.fks.some((f) => f.refTable === "kitap") && res.createdTables.kitap_yazar.fks.some((f) => f.refTable === "yazar") }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: NOT NULL Kısıtlarını Ekle",
        desc: "kitap (baslik, yayin_yili) ve yazar (yazar_adi) sütunlarına NOT NULL zorunluluğu getir.",
        test: (code, res) => (code.match(/NOT\s+NULL/gi) || []).length >= 3 && Boolean(res.createdTables.kitap)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Ara Tabloda ON DELETE CASCADE",
        desc: "kitap_yazar yabancı anahtarlarına ON DELETE CASCADE ekle.",
        test: (code, res) => (code.match(/ON\s+DELETE\s+CASCADE/gi) || []).length >= 2 && Boolean(res.createdTables.kitap_yazar)
      }
    ]
  },

  {
    id: "vt-exp-10",
    num: 10,
    fileName: "deney10_final_3nf.sql",
    title: "⭐ Final 30p Final: Sipariş Tablosunu Kayıpsız 3NF'ye Bölme",
    shortTitle: "⭐ Final 3NF (30p)",
    weekTag: "⭐ Final 30p",
    examWeight: "30 PUAN GARANTİ!",
    isFinalCore: true,
    tablesHint: ["Tek Tablo: SiparisDetay(SiparisKodu, UrunKodu, Tarih, MusteriNo, MusteriAdi, MusteriSehir, UrunAdi, BirimFiyat, Adet)"],
    goal: "Murat Sarı'nın 30 puanlık kapsamlı normalizasyon senaryosunu tam 4 tablolu 3NF şemasına böl: kısmi bağımlılıkları (2NF) ve MusteriNo → MusteriAdi, MusteriSehir geçişli bağımlılığını (3NF) ortadan kaldır!",
    steps: [
      "Musteri3 (musteri_no PK, musteri_adi, musteri_sehir) tablosunu ayır — 3NF geçişli bağımlılık temizliği!",
      "Urun3 (urun_kodu PK, urun_adi, birim_fiyat DECIMAL(10,2)) tablosunu ayır — 2NF kısmi bağımlılık temizliği!",
      "Siparis3 (siparis_kodu PK, tarih, musteri_no FK → Musteri3) ve SiparisKalem3 (siparis_kodu FK, urun_kodu FK, adet, PRIMARY KEY(siparis_kodu, urun_kodu)) tablolarını kur."
    ],
    trap: "Hoca Tuzağı (30p Sınav Kuralı): Siparis3 içinde musteri_no'yu bırakıp musteri_adi ve musteri_sehir'i ayırmazsan tablo 2NF'te kalır ama 3NF OLMAZ (çünkü siparis_kodu → musteri_no → musteri_sehir geçişli bağımlılıktır!).",
    starterCode: `-- Deney 10: Final Provasi: 30 Puan 3NF Normalizasyon (1NF -> 2NF -> 3NF)
-- Bagimliliklar:
--   musteri_no -> musteri_adi, musteri_sehir  (Gecisli -> 3NF!)
--   urun_kodu  -> urun_adi, birim_fiyat       (Kismi   -> 2NF!)
--   siparis_kodu -> tarih, musteri_no         (Kismi   -> 2NF!)
--   (siparis_kodu, urun_kodu) -> adet
-- 4 tabloyu CREATE TABLE ile kur: Musteri3, Urun3, Siparis3, SiparisKalem3

`,
    basicCode: `CREATE TABLE Musteri3 (
  musteri_no INT PRIMARY KEY,
  musteri_adi VARCHAR(100) NOT NULL,
  musteri_sehir VARCHAR(60) NOT NULL
);

CREATE TABLE Urun3 (
  urun_kodu VARCHAR(20) PRIMARY KEY,
  urun_adi VARCHAR(100) NOT NULL,
  birim_fiyat DECIMAL(10,2) NOT NULL
);

CREATE TABLE Siparis3 (
  siparis_kodu INT PRIMARY KEY,
  tarih VARCHAR(20) NOT NULL,
  musteri_no INT NOT NULL,
  FOREIGN KEY (musteri_no) REFERENCES Musteri3(musteri_no)
);

CREATE TABLE SiparisKalem3 (
  siparis_kodu INT NOT NULL,
  urun_kodu VARCHAR(20) NOT NULL,
  adet INT NOT NULL,
  PRIMARY KEY (siparis_kodu, urun_kodu),
  FOREIGN KEY (siparis_kodu) REFERENCES Siparis3(siparis_kodu),
  FOREIGN KEY (urun_kodu) REFERENCES Urun3(urun_kodu)
);`,
    fullSolution: `CREATE TABLE Musteri3 (
  musteri_no INT PRIMARY KEY,
  musteri_adi VARCHAR(100) NOT NULL,
  musteri_sehir VARCHAR(60) NOT NULL
);

CREATE TABLE Urun3 (
  urun_kodu VARCHAR(20) PRIMARY KEY,
  urun_adi VARCHAR(100) NOT NULL,
  birim_fiyat DECIMAL(10,2) NOT NULL
);

CREATE TABLE Siparis3 (
  siparis_kodu INT PRIMARY KEY,
  tarih VARCHAR(20) NOT NULL,
  musteri_no INT NOT NULL,
  FOREIGN KEY (musteri_no) REFERENCES Musteri3(musteri_no)
);

CREATE TABLE SiparisKalem3 (
  siparis_kodu INT NOT NULL,
  urun_kodu VARCHAR(20) NOT NULL,
  adet INT NOT NULL CHECK (adet > 0),
  PRIMARY KEY (siparis_kodu, urun_kodu),
  FOREIGN KEY (siparis_kodu) REFERENCES Siparis3(siparis_kodu),
  FOREIGN KEY (urun_kodu) REFERENCES Urun3(urun_kodu)
);

INSERT INTO Musteri3 VALUES (1, 'Ali Veli', 'Çanakkale');
INSERT INTO Urun3 VALUES ('U-101', 'Klavye', 1200.00), ('U-102', 'Fare', 450.00);
INSERT INTO Siparis3 VALUES (1001, '2026-12-25', 1);
INSERT INTO SiparisKalem3 VALUES (1001, 'U-101', 2), (1001, 'U-102', 1);

SELECT s.siparis_kodu, m.musteri_adi, u.urun_adi, k.adet, k.adet * u.birim_fiyat AS satir_tutar
FROM SiparisKalem3 k
INNER JOIN Siparis3 s ON k.siparis_kodu = s.siparis_kodu
INNER JOIN Musteri3 m ON s.musteri_no = m.musteri_no
INNER JOIN Urun3 u ON k.urun_kodu = u.urun_kodu
ORDER BY satir_tutar DESC;`,
    hint: "Ek Görev 2 için 4 tabloya örnek 1 sipariş + 2 kalem INSERT et ve 4'lü INNER JOIN ile 'k.adet * u.birim_fiyat AS satir_tutar' raporunu çek (kayıpsız birleşim kanıtı!).",
    basicChecks: [
      { label: "Musteri3 (3NF) ve Urun3 (2NF) ayrı tablolar olarak kurulmalı", test: (code, res) => Boolean(res.createdTables.Musteri3) && res.createdTables.Musteri3.pk.includes("musteri_no") && Boolean(res.createdTables.Urun3) && res.createdTables.Urun3.pk.includes("urun_kodu") },
      { label: "Siparis3 tablosu musteri_no ile Musteri3'e FK bağlanmalı", test: (code, res) => Boolean(res.createdTables.Siparis3) && res.createdTables.Siparis3.fks.some((f) => f.refTable === "Musteri3") },
      { label: "SiparisKalem3 bileşik PK (siparis_kodu, urun_kodu) + 2 FK içermeli", test: (code, res) => Boolean(res.createdTables.SiparisKalem3) && res.createdTables.SiparisKalem3.pk.includes("siparis_kodu") && res.createdTables.SiparisKalem3.pk.includes("urun_kodu") && res.createdTables.SiparisKalem3.fks.length >= 2 }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: DECIMAL(10,2) Fiyat & CHECK (adet > 0)",
        desc: "Urun3.birim_fiyat için DECIMAL(10,2) ve SiparisKalem3.adet için CHECK (adet > 0) kısıtını uygula.",
        test: (code, res) => /DECIMAL\s*\(\s*10\s*,\s*2\s*\)/i.test(code) && /CHECK\s*\(\s*adet\s*>\s*0\s*\)/i.test(code)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Kayıpsız Birleşim Kanıtı (INSERT + 4'lü JOIN Fatura)",
        desc: "4 tabloya örnek veri ekleyip 4'lü INNER JOIN ile Klavye (2 × 1200 = 2400) ve Fare (450) fatura satırlarını kayıpsız geri getir!",
        test: (code, res) => Boolean(res.lastResult) && res.lastResult.rows.length >= 2 && res.lastResult.rows.some((r) => Number(r.satir_tutar) === 2400)
      }
    ]
  }
];
