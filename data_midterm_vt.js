// Veri Tabanı I (Hafta 1–9) — Tüm Vize Öncesi Haftalar (Detaylı Konu Anlatımı + Test + Tuzak + Kart)
// Doğrudan Öğr. Gör. Murat Sarı'nın 1–9. hafta sunum özetleri ve tuzakları baz alınarak hazırlanmıştır.

window.STUDY_MIDTERM = window.STUDY_MIDTERM || { notes: {}, deepNotes: {}, quizzes: {}, traps: {}, flashcards: {} };

window.STUDY_MIDTERM.notes.vt1 = [
  {
    id: "vt-h1", week: "Hafta 1", isFinal: false,
    title: "Veri Tabanı Kavramları, Dosya Yaklaşımı, VTYS ve Üç Şema Mimarisi",
    bullets: [
      "Dosya yaklaşımında her birim aynı bilgiyi kendi listesinde tutar → bir kopya güncellenip diğeri unutulursa tutarsızlık (inconsistency) doğar.",
      "Ölçü dosya/liste sayısı değil, aynı bilginin kaç kez yazıldığıdır! U0003 gibi yalnız başvuru kodu tekrarı tutarsızlık sayılmaz.",
      "VTYS (ör. MySQL) veritabanının kendisi değil, veriyi yöneten yazılımdır; tanım sistem kataloğunda saklanır.",
      "Şema = yapının tanımı (değişmeyen kalıp); Örnek (instance) = o anki veriler. Bugünkü verideki düzen kural değildir!",
      "Üç şema mimarisi: Dış (kullanıcı görünümleri) · Kavramsal (tüm mantıksal yapı) · İç (disk depolama). Fiziksel ve mantıksal veri bağımsızlığı sağlar."
    ],
    trap: "Hocanın Vurgusu: 'MySQL bir veri tabanıdır' ve 'Bütün bilgiyi tek büyük listede toplarsak tutarsızlık biter' iddialarının İKİSİ DE YANLIŞTIR! MySQL bir VTYS'dir; tek listede de Elif'in adresi 4 kez tekrar ediyorsa tutarsızlık sürer.",
    code: `-- Şema = Tablo tanımı (yapı)
-- Örnek = Tablodaki bugünkü satırlar (veri)
-- VTYS = MySQL 8.4 (veriyi yöneten sistem)`
  },
  {
    id: "vt-h2", week: "Hafta 2", isFinal: false,
    title: "ER Modeli I (Chen Notasyonu: Varlık, Nitelik, İlişki ve Kardinalite)",
    bullets: [
      "Varlık türü dikdörtgen ve tekil adla çizilir (KİTAP, ÜYE). Karar 3 soruyla verilir: Ayırt edilir mi? Kendi bilgisi var mı? Tutulmak isteniyor mu?",
      "Nitelik (elips) türleri: Anahtar (altı çizili) · Bileşik (parçalara ayrılır) · Çok değerli (çift elips) · Türetilmiş (kesikli elips, ör. yaş / son_teslim).",
      "İlişki türü eşkenar dörtgendir; aynı çift en fazla bir kez yer alır. Özyinelemeli ilişkide (kitap → önceki kitap) rol yazmak zorunludur.",
      "Bir nitelik hangi uç sabitlenince tek değere iniyorsa onundur; hiçbir tek uç yetmiyorsa ilişkinindir (örn. ödünç tarihi).",
      "Kardinalite oranı (1:1, 1:N, M:N) Chen'de karşı tarafa; katılım (tek=kısmi/0, çift=tam/1) ve (min, max) kendi tarafına yazılır."
    ],
    trap: "Hocanın Vurgusu: 'Alan metnindeki her isim bir varlık türüdür' ve 'Bugün her kitabın başlığı farklı, öyleyse başlık anahtardır' YANLIŞTIR! Ödünç iki varlığın bağıdır; anahtarı veri değil iş kuralı belirler.",
    code: `[ÜYE] ===(0,N)=== <ÖDÜNÇ_ALIR> ===(0,1)=== [KOPYA]
  • Dikdörtgen: Varlık   • Elips: Nitelik
  • Eşkenar Dörtgen: İlişki   • Kesikli Elips: Türetilmiş`
  },
  {
    id: "vt-h3", week: "Hafta 3", isFinal: false,
    title: "ER Modeli II: Zayıf Varlık, Üçlü İlişki ve Kaz Ayağı Gösterimi",
    bullets: [
      "Zayıf varlık (çift dikdörtgen, ör. KOPYA) kendi başına benzersiz kimliğe sahip değildir: tam kimlik = sahibin anahtarı (kitap_id) + kısmi anahtar (kopya_no, kesikli alt çizgi).",
      "Sadece başka varlığa bağlı olmak (tam katılım) zayıflık DEĞİLDİR! Ölçüt kimliktir: KİTAP yayınevine bağlıdır ama kendi ISBN'i olduğu için güçlüdür.",
      "Üçlü ilişki 3 tarafı aynı olguda birleştirir; onu üç ikili ilişkiye bölmek aynı bilgiyi taşımaz (bağlantı tuzağı — connection trap!).",
      "Aynı çift tekrar edebiliyorsa (bir üye aynı kopyayı farklı tarihlerde tekrar alabilir) o olgu artık ilişki değil kendi kimliği olan bir VARLIKTIR (ÖDÜNÇ).",
      "Kaz ayağı (Crow's Foot): Kutu + çizgi; uçta iki simge (içte en çok, dışta en az). Chen'de X'in yanındaki (min, max) çifti, kaz ayağında Y'nin yanına geçer!"
    ],
    trap: "Hocanın Vurgusu: 'Başka bir varlığa bağlı olmak zorunda olan her varlık zayıftır' ve 'Üç ikili ilişki, üçlü ilişkiyle aynı bilgiyi taşır' iddialarının İKİSİ DE YANLIŞTIR!",
    code: `[KİTAP] ||─────────|< [KOPYA]   (Tanımlayıcı: düz çizgi)
• Kaz ayağı uçları: || (1,1)  ·  o| (0,1)  ·  |< (1,N)  ·  o< (0,N)`
  },
  {
    id: "vt-h4", week: "Hafta 4", isFinal: false,
    title: "EER Modeli: Üst Tür, Alt Tür, Kalıtım, Ayrıklık ve Tamlık",
    bullets: [
      "Alt tür, üst türün kendine özgü niteliği veya ilişkisi olan alt kümesidir (YAYIN → KİTAP, DERGİ). Alt tür örneği üst türün DE örneğidir (8 kitap + 10 yayın = 18 değil, 10 varlık!).",
      "Kalıtım: Üst türün nitelikleri, anahtarı (yayin_no) ve ortak ilişkileri alt türe yeniden çizilmez! Eski anahtar (isbn) benzersiz nitelik olarak kalır.",
      "Genelleme aşağıdan yukarı (ortakları birleştirme), özelleşme yukarıdan aşağı (alt kümelere ayırma) tasarımıdır.",
      "İki bağımsız kısıt: Ayrıklık — d (disjoint: en çok 1 alt tür) vs o (overlapping: birden çok alt tür); Tamlık — çift çizgi (total: mutlaka bir alt türde) vs tek çizgi (partial: yalnız üst türde kalabilir).",
      "Silinen üst tür örneği alt türlerden de silinir."
    ],
    trap: "Hocanın Vurgusu: '8 kitap ve 10 yayın varsa toplam 18 varlık vardır' ve 'Her türüdür cümlesi (GECİKMİŞ_ÜYE) alt tür ister' YANLIŞTIR! Gecikmiş olmak geçici bir durumdur, kalıcı alt tür değildir.",
    code: `         [YAYIN] (yayin_no PK)
            ║  (çift çizgi = tamlık / total)
           (d) (d = ayrık / disjoint)
          /   \\
      [KİTAP] [DERGİ]`
  },
  {
    id: "vt-h5", week: "Hafta 5", isFinal: false,
    title: "İlişkisel Model, Anahtar Türleri, Yabancı Anahtar ve Bütünlük",
    bullets: [
      "İlişkisel modelde Tablo = İlişki, Satır = Demet (tuple), Sütun = Nitelik. Satır ve sütun sırasının önemi yoktur, her hücre tek değer taşır.",
      "NULL bir değer değildir, 0 veya '' değildir ve iki NULL birbirine EŞİT değildir! Bu yüzden boş hücre satırı tanıyamaz.",
      "Anahtar hiyerarşisi: Süper anahtar (satırı tekil tanır) → Aday anahtar (minimal süper anahtar) → Birincil anahtar (PK, seçilen) + Alternatif anahtarlar (UQ).",
      "Yabancı anahtar (FK) başka (veya aynı) tablonun PK'sını gösterir; FK değerleri tekrar edebilir ve kural izin verirse NULL olabilir.",
      "4 temel kısıt: Değer alanı (domain) · Varlık bütünlüğü (PK NULL olamaz) · Anahtar/Tekillik · Başvuru bütünlüğü (FK ekleme ve silmede). 'Bir kopya aynı anda en çok 1 açık ödünçte' gibi kurallar Genel Kısıttır."
    ],
    trap: "Hocanın Vurgusu: 'Sayfa sayısı bilinmiyorsa 0 yazılır' (0 yanlış bilgidir, NULL yazılır!), 'İki NULL aynıdır' ve 'Bugünkü veride tekrar etmeyen sütun anahtardır' iddiaları YANLIŞTIR!",
    code: `-- Süper anahtar: {kitap_id, baslik}  (fazlalık var)
-- Aday anahtarlar: {kitap_id}, {isbn} (minimal!)
-- Birincil (PK): kitap_id  |  Alternatif (UQ): isbn`
  },
  {
    id: "vt-h6", week: "Hafta 6", isFinal: false,
    title: "ER / EER'den Tablolara Dönüşüm (Adım 1–8D) ve Veri Sözlüğü",
    bullets: [
      "Adım 1 (Güçlü varlık): Kendi tablosu olur; bileşik niteliğin parçaları sütun olur, türetilmiş nitelik (son_teslim) SAKLANMAZ!",
      "Adım 2 (Zayıf varlık): Kendi tablosu olur; PK = sahibin PK'sı + kısmi anahtar. Tanımlayıcı ilişki (BULUNUR) ayrı tablo ALMAZ!",
      "Adım 3–4–5 (İlişkiler): 1:1 → FK + UNIQUE · 1:N → FK DAİMA 'çok' (N) tarafa konur · M:N → Ayrı ara tablo (PK = iki FK'nın birleşimi).",
      "Adım 6–7: Çok değerli nitelik (uye_telefon) kendi tablosunu alır; 3'lü (n-li) ilişki kendi ilişki tablosunu alır.",
      "Adım 8 (Özelleşme 8A–8D): 8A ayrı üst+alt tablolar (ayrıklık/tamlığı kendiliğinden KORUMAZ ve alt tablo kendi yapay ID'sini ALMAZ, üstün PK'sını alır!). Veri sözlüğü tasarım belgesidir, VTYS kataloğu değildir."
    ],
    trap: "Hocanın Vurgusu: '1:N ilişkide FK 1 tarafına konur', 'Türetilmiş nitelik tabloda sütun olur' ve '8A ayrıklığı ve tamlığı kendiliğinden korur' iddialarının HEPSİ YANLIŞTIR!",
    code: `-- 1:N (Yayınevi 1 — N Kitap): FK çok tarafta → kitap.yayinevi_id
-- M:N (Kitap M — N Yazar): Ara tablo → kitap_yazar(kitap_id, yazar_id)
-- Çok değerli: uye_telefon(uye_id, telefon)`
  },
  {
    id: "vt-h7", week: "Hafta 7 · 🔥 FİNAL ÇEKİRDEĞİ", isFinal: true,
    title: "Normalizasyon (1NF → 2NF → 3NF), Anomaliler ve Kayıpsız Ayrıştırma",
    bullets: [
      "🔥 VİZEDEN SONRA İŞLENDİ · BÜYÜK PUANLI FİNAL SORUSU! Artıklık (redundancy) aynı olgunun birden çok yerde tutulmasıdır; başvuru/yabancı anahtar (U0001, isbn, yazar_no) tekrarı artıklık DEĞİLDİR!",
      "Tek tabloda birden çok olgu → 3 Anomali: Güncelleme (bir kopya değişip diğerleri eski kalır), Ekleme (Mert kitap almadan yazılamaz — PK boş kalamaz), Silme (son ödünç/kitap silinince üye/yazar bilgisi komple uçar). Anomali hatalı girişten değil tablo yapısından doğar!",
      "İşlevsel Bağımlılık (X → Y): X'i aynı her iki satırın Y'si de aynıdır. Kaynağı İŞ KURALIDIR — veri yalnız çürütebilir, asla kanıtlayamaz! Tek yönlüdür (uye_no → uye_ad_soyad doğru diye tersi doğru değildir!).",
      "1NF: Her hücre atomik (virgüllü liste yok) ve tekrarlı sütun grubu (yazar1, yazar2) yok. 1NF satır tekrarını AZALTMAZ (hatta satırlar açılınca artırır!).",
      "2NF: 1NF + kısmi bağımlılık yok (anahtar dışı sütun, bileşik anahtarın yalnız bir parçasına bağlı olamaz). Tek aday anahtarı tek sütun olan 1NF tablo otomatik 2NF'tir ama 3NF GARANTİLEMEZ!",
      "3NF: 2NF + geçişli bağımlılık yok (PK → Y → Z, Y anahtar değilse Y ve Z ayrılır!). Ayrıştırmada her belirleyen için yeni tablo kurulur; belirleyen hem yeni tablonun PK'sı olur hem eski tabloda FK olarak kalır.",
      "Kayıpsız Ayrıştırma (Lossless): İki parçanın ortak sütunları EN AZ BİR parçanın anahtarı olmalıdır! Değilse (ör. raf = B-02 üzerinden bölmek) doğal birleştirmede sahte satırlar doğar (3 satır → 9 satır, 6 sahte!). Denormalizasyon okuma hızı için 3NF'i bilerek bozmaktır (anomaliler geri gelir)."
    ],
    trap: "Hocanın 6 Klasik D/Y Tuzağı (HEPSİ YANLIŞ!): (1) 'Tekrar eden her değer artıklıktır' · (2) 'Anomali yanlış veri girince olur' · (3) '10 satırda çelişki yoksa bağımlılık vardır' · (4) '1NF tekrarı azaltır' · (5) 'Tek sütunlu anahtar 3NF sağlar' · (6) 'Hiçbir hücre kaybolmadıysa ayrıştırma kayıpsızdır'!",
    code: `-- Örnek 1: kitap_yazar_dokumu · Anahtar: {isbn, yazar_no}
-- 2NF (Kısmi): isbn → baslik, yayin_yili, yayinevi_adi, sehir  |  yazar_no → yazar_ad_soyad
-- 3NF (Geçişli): isbn → yayinevi_adi → sehir  ⇒  yayinevi3(yayinevi_adi PK, sehir)
-- Sonuç 3NF: kitap3(isbn PK, baslik, yayin_yili, yayinevi_adi FK)
--            yayinevi3(yayinevi_adi PK, sehir)
--            yazar3(yazar_no PK, yazar_ad_soyad)
--            kitap_yazar3(isbn FK, yazar_no FK)  [PK: {isbn, yazar_no}]`
  },
  {
    id: "vt-h8", week: "Hafta 8", isFinal: false,
    title: "SQL'e Giriş, İlk Sorgular (SELECT, WHERE, BETWEEN, IN, LIKE, ORDER BY)",
    bullets: [
      "SQL bildirimseldir (nasıl değil, ne istediğimizi yazarız). USE veritabanını seçer; DESCRIBE yapıyı, SHOW CREATE TABLE tüm kısıtları gösterir.",
      "SELECT sütunları seçer, AS başlığı değiştirir (tabloyu değiştirmez!). İki sütun arasında virgül unutulursa hata çıkmaz — ikinci ad birincinin takma adı olur!",
      "Sayılar tırnaksız, metin ve tarih tek tırnakla yazılır. WHERE'de AND, OR'dan önce bağlanır (parantez kullan!).",
      "BETWEEN iki ucu da DAHİL eder · IN liste eşleşmesidir · LIKE kalıp arar (% sıfır/çok karakter, _ tam 1 karakter; '=' ile joker çalışmaz!).",
      "ORDER BY yoksa satır sırası garanti değildir; NULL artan (ASC) sıralamada BAŞTA gelir. Yürütme: FROM → WHERE → SELECT → ORDER BY (takma ad WHERE'de yok, ORDER BY'da var!)."
    ],
    trap: "Hocanın Vurgusu: 'SELECT baslik yayin_yili FROM kitap; virgül unutulunca hata verir' ve 'WHERE baslik = \"Kuzey%\" Kuzey ile başlayanları bulur' YANLIŞTIR!",
    code: `SELECT baslik, sayfa_sayisi
FROM kitap
WHERE yayin_yili BETWEEN 2018 AND 2025
  AND baslik LIKE 'Kuzey%'
ORDER BY sayfa_sayisi DESC;`
  },
  {
    id: "vt-h9", week: "Hafta 9", isFinal: false,
    title: "İfadeler, Tarih/Metin/CASE, Üç Değerli Mantık (NULL), LIMIT ve Collation",
    bullets: [
      "Hesaplanan sütunlar veritabanında saklanmaz: / ondalıklı bölme, DIV tam sayı bölme, % kalan, ROUND yuvarlama.",
      "Tarihe +14 eklenmez (20260920 + 14 = 20260934 bozuk sayı çıkar!); DATE_ADD(tarih, INTERVAL 14 DAY), DATEDIFF(b, a) ve YEAR() kullanılır.",
      "CASE WHEN ... THEN ... ELSE ... END koşul sırasına göre ilk eşleşen dalı döndürür (sıra ters yazılmaz!).",
      "Üç Değerli Mantık (TRUE / FALSE / UNKNOWN): = NULL ve <> NULL her satırda UNKNOWN döndürür ve sonuç boş çıkar! Doğrusu IS NULL / IS NOT NULL.",
      "LIMIT n ilk n satırı alır (ORDER BY yoksa belirsiz!); karakter kümesi (utf8mb4) bayt kodlamasını, karşılaştırma kuralı (collation) eşitlik ve sıralama düzenini belirler."
    ],
    trap: "Hocanın Vurgusu: 'odunc_tarihi + 14 son teslim gününü verir' (hata vermez, yanlış sayı üretir!) ve 'WHERE iade_tarihi = NULL açık ödünçleri getirir' (boş döner!) YANLIŞTIR!",
    code: `SELECT odunc_id,
       DATE_ADD(odunc_tarihi, INTERVAL 14 DAY) AS son_gun,
       CASE WHEN iade_tarihi IS NULL THEN 'Açık' ELSE 'Kapalı' END AS durum
FROM odunc
ORDER BY odunc_tarihi DESC
LIMIT 5;`
  }
];

Object.assign(window.STUDY_MIDTERM.deepNotes, {
  "vt-h1": {
    intro: "Veritabanı dersine SQL yazarak değil, 'Neden dosyalarda Excel/Word listeleri tutmak yerine VTYS kullanıyoruz?' sorusuyla başlıyoruz.",
    sections: [
      { title: "1. Dosya Yaklaşımı, Tutarsızlık ve VTYS", text: "Üyelik listesi ile ödünç defteri ayrı tutulunca Işıl'ın e-postası birinde güncellenip diğerinde unutulur → tutarsızlık (inconsistency)! Sorun dosya sayısı değil, aynı bilginin birden çok yerde kopyalanmasıdır. MySQL bir veri tabanı değil, veriyi yöneten yazılımdır (VTYS)." },
      { title: "2. Şema vs Örnek ve Üç Şema Mimarisi", text: "Şema veritabanının değişmeyen yapısı, Örnek (instance) ise bugünkü satırlardır. Üç şema mimarisi (Dış – Kavramsal – İç) sayesinde diskteki depolama değiştiğinde uygulamalar bozulmaz (fiziksel veri bağımsızlığı), kavramsal şema genişlediğinde dış görünümler korunur (mantıksal veri bağımsızlığı)." }
    ],
    codeWalkthrough: ["Şema = tablo/sütun/kısıt tanımı · Örnek = o anki kayıtlar · Katalog = şemanın VTYS'deki kaydı."],
    examAngles: ["MySQL veri tabanı mıdır VTYS midir?", "Tek listede toplamak tutarsızlığı bitirir mi? (Hayır!)", "Fiziksel vs mantıksal veri bağımsızlığı."]
  },
  "vt-h2": {
    intro: "Kod yazmadan önce gerçeği kâğıt üzerinde modelleriz: ER (Varlık–İlişki) diyagramı ile hangi nesnelerin, hangi bilgilerin ve hangi kuralların tutulacağını çizeriz.",
    sections: [
      { title: "1. Varlık Türü ve 4 Nitelik Tipi (Chen)", text: "Her isim varlık değildir; ayırt edilebilen, kendi bilgileri olan ve sistemin takip etmek istediği kavramlar dikdörtgenle çizilir (ÜYE, KİTAP). Nitelikler elipstir: Anahtar altı çizili, Bileşik alt parçalara ayrılan, Çok değerli çift elips (telefonlar), Türetilmiş ise hesaplanabildiği için kesikli elips (yaş, son_teslim)." },
      { title: "2. İlişki, Özyineleme ve Kardinalite/Katılım", text: "İlişki eşkenar dörtgendir. Özyinelemeli ilişkide (kitap → önceki kitap) roller yazılmak zorundadır. Chen gösteriminde oran (1:N) karşı uca, katılım (çift çizgi=tam, tek=kısmi) ve (min,max) ise kendi ucuna yazılır." }
    ],
    codeWalkthrough: ["[ÜYE] — <ÖDÜNÇ_ALIR> — [KOPYA] → Hangi nitelik tek uçta belirlenemiyorsa ilişkinin niteliğidir."],
    examAngles: ["Chen şekillerini tanıma (çift elips, kesikli elips, çift çizgi).", "Ödünç bir varlık mı ilişki mi? Anahtarı veri mi belirler kural mı?"]
  },
  "vt-h3": {
    intro: "Bazı varlıkların kendi başına kimliği yoktur (bir kitabın 1., 2. kopyası); bazı olgular ise 3 tarafı aynı anda bağlar. 3. haftada ER modelini tamamlıyor ve modern Kaz Ayağı (Crow's Foot) notasyonuna çevirmeyi öğreniyoruz.",
    sections: [
      { title: "1. Zayıf Varlık ve Üçlü İlişki", text: "KOPYA tek başına '1. kopya' diye tanınamaz; hangi kitabın 1. kopyası olduğuyla (kitap_id + kopya_no) tanınır. Zayıflık ölçütü 'bağlı olmak' değil, KİMLİĞİN sahibinden gelmesidir! Üçlü ilişki 3 ikili ilişkiye bölünürse hangi ikilinin hangi üçüncüyle eşleştiği kaybolur (bağlantı tuzağı)." },
      { title: "2. Kaz Ayağı (Crow's Foot) Çeviri Kuralı", text: "Kaz ayağında her çizgi ucunda iki işaret vardır: içteki en çok (| veya <), dıştaki en az (o veya |). Chen'den çevirirken en çok aynı uçtan, en az karşı uçtan okunur — kısaca Chen'de X'in yanındaki (min, max) çifti kaz ayağında Y'nin yanına geçer!" }
    ],
    codeWalkthrough: ["|| = (1,1) · o| = (0,1) · |< = (1,N) · o< = (0,N) · Tanımlayıcı ilişki düz çizgi, diğerleri kesikli çizgi."],
    examAngles: ["Zayıf varlık ölçütü (bağlılık değil kimlik!).", "Chen ↔ Kaz ayağı çevirisi ve bağlantı tuzağı."]
  },
  "vt-h4": {
    intro: "Kütüphanede hem kitaplar hem dergiler vardır; ikisi de birer YAYIN'dır ve ortak bilgilere (yayin_no, baslik) sahiptir ama kitabın ISBN'i, derginin ISSN/sayı numarası vardır. 4. haftada EER (Gelişmiş ER) ile kalıtımı modelliyoruz.",
    sections: [
      { title: "1. Üst Tür / Alt Tür ve Kalıtım", text: "Alt tür örneği aynı zamanda üst türün örneğidir (8 kitap + 10 yayın = 10 varlık!). Üst türün anahtarı (yayin_no) ve ortak ilişkileri alt türe tekrar çizilmez; alt tür bunları miras alır." },
      { title: "2. Ayrıklık (d / o) ve Tamlık (Çift / Tek Çizgi)", text: "İki bağımsız sorudur: (1) Bir üst tür örneği aynı anda birden çok alt türde olabilir mi? Hayırsa d (ayrık), evetse o (örtüşen). (2) Her üst tür örneği mutlaka bir alt türde olmak zorunda mı? Evetse çift çizgi (tamlık/total), hayırsa tek çizgi (kısmi/partial)." }
    ],
    codeWalkthrough: ["(d) + çift çizgi = Her yayın tam olarak 1 alt türdedir (ya kitap ya dergi, ikisi birden olamaz, açıkta kalamaz)."],
    examAngles: ["8 kitap + 10 yayın = kaç varlık? (10!)", "d/o ile tam/kısmi (çift/tek çizgi) kombinasyonları.", "GECİKMİŞ_ÜYE neden alt tür değildir?"]
  },
  "vt-h5": {
    intro: "Kâğıttaki ER çiziminden bilgisayarın anladığı tablolar dünyasına (İlişkisel Model) geçiyoruz: anahtar aileleri, NULL gerçeği ve 4 bütünlük kısıtı.",
    sections: [
      { title: "1. NULL Gerçeği ve Anahtar Hiyerarşisi", text: "NULL 'değer yok / bilinmiyor' demektir — asla 0 ya da boş metin değildir ve iki NULL birbirine eşit kabul edilmez. Satırı benzersiz tanıyan her küme Süper Anahtar, fazlalığı atılmış en küçük küme Aday Anahtar, bunlardan seçilen Birincil Anahtar (PK), kalanlar Alternatif Anahtar (UQ)'tır." },
      { title: "2. Yabancı Anahtar (FK) ve 4 Bütünlük Kısıtı", text: "FK başka tablonun PK'sına işaret eder (değerleri tekrar edebilir!). Varlık bütünlüğü PK'nın NULL olmasını yasaklar; Başvuru bütünlüğü olmayan ana kayda eklemeyi ve çocuğu olan ana kaydı silmeyi engeller." }
    ],
    codeWalkthrough: ["Süper Anahtar ⊃ Aday Anahtar → Birincil (PK) + Alternatif (UQ)."],
    examAngles: ["NULL neden 0 değildir, iki NULL eşit midir?", "Aday anahtar vs Süper anahtar ve 'bugünkü veride tekrar etmeyen anahtardır' tuzağı."]
  },
  "vt-h6": {
    intro: "Bu hafta en sistematik konudur: 2–4. haftalarda çizdiğimiz ER/EER diyagramını 8 sabit adımda hatasız tablolara dönüştürmeyi öğreniyoruz.",
    sections: [
      { title: "1. Varlık ve İlişkilerin Dönüşümü (Adım 1–7)", text: "Güçlü varlık → kendi tablosu (türetilmiş nitelik saklanmaz!). Zayıf varlık → kendi tablosu + sahibin PK'sı (tanımlayıcı ilişki ayrı tablo almaz). 1:1 → FK + UNIQUE; 1:N → FK DAİMA N (çok) tarafa; M:N → ara tablo; çok değerli nitelik → ayrı tablo; n-li ilişki → ilişki tablosu." },
      { title: "2. Özelleşme Dönüşümü (8A–8D) ve Veri Sözlüğü", text: "8A (üst + her alt tür ayrı tablo) en genelidir ama ayrıklık/tamlığı otomatik korumaz ve alt tablo üstün PK'sını kullanır (kendi yapay ID'sini almaz). Veri sözlüğü sütun anlamlarını, kısıtları ve genel kuralları belgeleyen tasarım dokümanıdır." }
    ],
    codeWalkthrough: ["1:N → FK çok tarafta · M:N → Ara tablo · 1:1 → FK + UNIQUE."],
    examAngles: ["Adım adım ER → Tablo dönüşümü.", "Türetilmiş nitelik ve 8A ayrıklık/tamlık tuzakları."]
  },
  "vt-h7": {
    intro: "🔥 SINAVIN EN YÜKSEK PUANLI FİNAL KONUSU! Murat Hoca Normalizasyonu vizelerden sonra işledi ve finalde kesin, ağır puanlı soru geleceğini vurguladı. Bu rehberde slaytların 4 bölümünü (7.1 Artıklık & Anomaliler → 7.2 İşlevsel Bağımlılık → 7.3 Adım Adım 1NF/2NF/3NF → 7.4 Kayıpsız Ayrıştırma & Lab 7 reçetesi) sıfırdan, kâğıt üzerinde tam puan alacak şekilde adım adım çözüyoruz.",
    sections: [
      {
        title: "1. Artıklık (Redundancy) ve 3 Anomali (Slayt 7.1)",
        text: "Artıklık, aynı tekil olgunun ('U0001'in adı Elif Arslan' veya 'Çınar Yayınları Ankara'da') tabloda birden çok satırda tekrar tekrar yazılmasıdır. DİKKAT: Her tekrar artıklık DEĞİLDİR! U0001, isbn veya yazar_no gibi başvuru (anahtar) sütunlarının tekrar etmesi tabloları bağlamak içindir, artıklık sayılmaz. Tek tabloda birden çok olgu birleşince 3 anomali doğar (bunlar yanlış veri girişinden değil, tablo tasarımından kaynaklanır!): (1) Güncelleme anomalisi — Kuzey Ormanı'nın 1. kopyası A-01'den A-05 rafına taşındığında 3 satırdan yalnız biri güncellenirse tablo kendisiyle çelişir; (2) Ekleme anomalisi — yeni üye Mert Koç hiç kitap almadığı için PK olan odunc_no boş kalamaz, Mert eklenemez (veya kitapsız Şafak Basım Bursa eklenemez); (3) Silme anomalisi — 'Işığın Peşinde' (satır 3) ayıklanıp silinince yazar Selin Işık ve yayınevi Ilgaz Kitap (İstanbul) bilgisi de tamamen yok olur!"
      },
      {
        title: "2. İşlevsel Bağımlılık (X → Y) ve 'Veri Yalnız Çürütür' İlkesi (Slayt 7.2)",
        text: "X → Y ('X, Y'yi belirler'): X sütun(lar)ında aynı değeri taşıyan her iki satır, Y sütununda da mutlaka aynı değeri taşır (X: belirleyen / determinant, Y: bağımlı / dependent). 3 ALTIN KURAL: (1) Kaynağı iş kuralıdır, bugünkü örnek satırlar değildir! (2) Veri bir iddiayı ÇÜRÜTEBİLİR (X aynı, Y farklı tek bir satır çifti yeter: raf=A-01'de iki farklı isbn var ⇒ raf → isbn ÇÜRÜDÜ; kopya_no=1'de iki farklı raf var ⇒ kopya_no → raf ÇÜRÜDÜ), ama asla KANITLAYAMAZ! Örnek: 10 satırda her başlığın yanında aynı ISBN olsa bile 'iki ayrı kitap aynı başlığı taşıyabilir' iş kuralı yüzünden baslik → isbn BAĞIMLILIK DEĞİLDİR! (3) Tek yönlüdür: uye_no → uye_ad_soyad doğru diye uye_ad_soyad → uye_no doğru olmaz (adaşı olabilir!)."
      },
      {
        title: "3. Adım Adım 1NF → 2NF → 3NF Ayrıştırma (Slayt 7.3 — İki Tam Örnek!)",
        text: "1NF (Birinci Normal Form): Her hücre tek ve bölünmez (atomik) değer taşır; virgüllü liste ('Can İnce (4), İpek Aydın (1)') veya yazar1, yazar2 gibi tekrarlanan sütun grubu yoktur. Tuzak: 1NF satırları çoğaltarak hücreyi düzeltir, veri tekrarını AZALTMAZ! 2NF (İkinci Normal Form): 1NF'tedir + KISMİ BAĞIMLILIK yoktur (anahtar dışı bir sütun, bileşik anahtarın yalnız bir parçasına bağlı olamaz). Örnek — kitap_yazar_dokumu · Anahtar {isbn, yazar_no}: baslik, yayin_yili, yayinevi_adi, sehir yalnız isbn'e; yazar_ad_soyad yalnız yazar_no'ya bağlıdır (ikisi de kısmi!). 2NF 3 Adım Kuralı: (1) Her kısmi belirleyen için yeni tablo kur → kitap2(isbn PK, baslik, yayin_yili, yayinevi_adi, sehir) ve yazar2(yazar_no PK, yazar_ad_soyad), (2) Belirleyen eski tabloda da kalır ve yeni tabloya başvurur, (3) Eski tabloda yalnız anahtar + tamamına bağlı sütunlar kalır → kitap_yazar2(isbn FK, yazar_no FK). ALTIN KURAL: Tek aday anahtarı tek sütun olan 1NF tablo kendiliğinden 2NF'tir! 3NF (Üçüncü Normal Form): 2NF'tedir + GEÇİŞLİ BAĞIMLILIK yoktur (Anahtar → Y → Z ve Y anahtar/parçası değilse ihlaldir!). kitap2'de isbn → yayinevi_adi → sehir geçişlidir → yayinevi3(yayinevi_adi PK, sehir) ayrılır, kitap3(isbn PK, baslik, yayin_yili, yayinevi_adi FK) kalır. Aynı mantıkla odunc_dokumu (tek PK: odunc_no ⇒ otomatik 2NF, ama 3NF DEĞİL!) şu 3 belirleyene bölünür: uye3(uye_no PK, uye_ad_soyad), kitap3(isbn PK, baslik), kopya3(isbn PK, kopya_no PK, raf) ve odunc3(odunc_no PK, uye_no FK, isbn FK, kopya_no FK, odunc_tarihi, iade_tarihi)."
      },
      {
        title: "4. Kayıpsız Ayrıştırma (Lossless), 'raf = B-02' Kanıtı ve Denormalizasyon (Slayt 7.4)",
        text: "Ayrıştırma (decomposition) sütunları parçalara böler (her parçada yinelenen satır tek kez yazılır); Doğal birleştirme (natural join) aynı adlı sütunlarda eşit değerli satırları birleştirir. KAYIPSIZLIK ÖLÇÜTÜ (2 parça): İki parçanın ortak sütunları, parçalardan EN AZ BİRİNİN anahtarıysa (o parçanın tüm sütunlarını belirliyorsa) ayrıştırma kayıpsızdır — birleştirmede sıfır sahte satır çıkar! Slayt Simülatörü (raf = B-02'deki 3 ödünç satırı): Ortak sütun {isbn, kopya_no} olursa B'nin anahtarıdır → 3 satır geri gelir (0 sahte!). Ama tabloyu ortak sütunu yalnız raf olacak şekilde (odunc_no, uye_no, raf) ve (raf, isbn, baslik, kopya_no) diye bölersen raf ne A'nın ne B'nin anahtarıdır → 3 × 3 = 9 satır döner ve 6'sı SAHTE satırdır! Yani 'hiçbir hücre kaybolmadı' demek kayıpsızlık değildir! Denormalizasyon: Okuma/rapor hızını artırmak için 3NF tabloları bilerek yeniden birleştirmektir; bedeli anomalilerin geri dönmesi ve kopya tutarlılığının yazılımcının sırtına binmesidir."
      },
      {
        title: "5. Sınavda Kâğıt Üzerinde Tam Puan Çözüm Reçetesi (Lab 7 — 3 Altın Kural)",
        text: "Murat Hoca'nın Lab 7'de koyduğu 3 sınav kuralı: (1) Bağımlılıklar soruda verilir, asla kendi kafandan bağımlılık uydurma! (2) Yaptığın her tablo bölme işlemi mutlaka verilen bir işlevsel bağımlılığa dayanmalıdır. (3) Bölerken belirleyen (sol taraf) YENİ tabloda PK olur, ESKİ tabloda da FK olarak kalır (böylece her adım otomatik kayıpsız olur!). Kâğıda yazım sırası: ① Anomalileri somut satır örneğiyle yaz → ② 1NF: Çok değerli/virgüllü sütunu ayır → ③ 2NF: Bileşik anahtar varsa kısmi bağımlılıkları ayrı tablolara çek (tek sütunlu PK ise 'tek sütunlu anahtar olduğu için kısmi bağımlılık yok, doğrudan 2NF'tir' diye mutlaka gerekçeni yaz!) → ④ 3NF: Anahtar dışı → anahtar dışı geçişli bağımlılıkları ayrı tablolara çek → ⑤ Kayıpsızlık: Her adımda ortak sütunun hangi parçanın anahtarı olduğunu tek satırda belirt!"
      }
    ],
    codeWalkthrough: [
      "Adım 1 (1NF): Çok değerli 'yazarlar' hücresi satırlara açılır → anahtar {isbn, yazar_no} olur.",
      "Adım 2 (2NF): Kısmi belirleyenler (isbn ve yazar_no) ayrı tablolara çekilir → kitap2, yazar2, kitap_yazar2.",
      "Adım 3 (3NF): kitap2 içindeki geçişli bağımlılık (isbn → yayinevi_adi → sehir) ayrılır → kitap3, yayinevi3.",
      "Adım 4 (Kayıpsızlık): Her bölmede ortak sütun yeni parçanın PK'sıdır (isbn, yazar_no, yayinevi_adi) → 0 sahte satır!"
    ],
    examAngles: [
      "Tek büyük döküm tablosu verilip 'Hangi normal formdadır? 3NF'e kadar adım adım ayrıştır, PK/FK belirt' (En yüksek puanlı klasik soru!).",
      "Verilen 3-4 bağımlılık iddiasını tablo satırları + iş kuralıyla sınama ('veri çürütür, kanıtlamaz!').",
      "İki parçaya bölünmüş tablonun kayıpsız mı kayıplı mı olduğunu kanıtlama ve doğal birleştirmede doğacak sahte satır sayısını bulma (raf = B-02 örneği).",
      "6 klasik D/Y tuzağı: '1NF tekrarı azaltır', 'Tek sütunlu anahtar 3NF garantisi', 'Anomali yanlış veri girişidir', 'Hücre kaybolmadıysa kayıpsızdır'."
    ]
  },
  "vt-h8": {
    intro: "Artık MySQL sunucusunun karşısındayız! 8. haftada temel SELECT, WHERE filtreleme, jokerli LIKE araması ve ORDER BY sıralamasının tüm kritik kurallarını öğreniyoruz.",
    sections: [
      { title: "1. SELECT, Takma Ad (AS) ve Virgül Tuzağı", text: "SELECT sütunları seçer, AS sonucu etiketler. Eğer iki sütun arasına virgül koymayı unutursan (SELECT baslik yayin_yili) MySQL hata vermez — ikinci kelimeyi birincinin takma adı sanır ve tek sütun döndürür!" },
      { title: "2. WHERE, BETWEEN, IN, LIKE ve ORDER BY", text: "Metin ve tarih daima tek tırnakla yazılır. BETWEEN iki ucu dahil eder; LIKE'da % sıfır veya çok karakter, _ tam 1 karakterdir ('=' ile joker çalışmaz!). ORDER BY yoksa sıra garanti değildir; NULL ASC sıralamada en başta gelir. Yürütme sırası: FROM → WHERE → SELECT → ORDER BY." }
    ],
    codeWalkthrough: [
      "WHERE yayin_yili BETWEEN 2018 AND 2025 → 2018 ve 2025 dahil.",
      "AND baslik LIKE 'Kuzey%' → Kuzey ile başlayan başlıklar."
    ],
    examAngles: ["Virgül unutulması tuzağı ve WHERE baslik = 'Kuzey%' tuzağı.", "Takma ad neden WHERE'de hata (1054) verir ama ORDER BY'da çalışır?"]
  },
  "vt-h9": {
    intro: "9. haftada sorgulara hesap gücü katıyoruz: tarih fonksiyonları, CASE koşulları, LIMIT ve SQL'in en çok puan kırdıran konusu olan NULL Üç Değerli Mantığı.",
    sections: [
      { title: "1. İfadeler, Tarih Fonksiyonları ve CASE", text: "Hesaplanan ifadeler (2026 - yayin_yili) tabloda saklanmaz. Tarihe asla +14 yazılmaz (sayıya çevirip 20260934 üretir!); DATE_ADD(tarih, INTERVAL 14 DAY) ve DATEDIFF(b, a) kullanılır. CASE WHEN sırayla ilk doğru dalı seçer." },
      { title: "2. Üç Değerli Mantık (NULL), LIMIT ve Collation", text: "SQL'de her karşılaştırma TRUE, FALSE veya UNKNOWN döner. NULL ile yapılan = veya <> karşılaştırmaları daima UNKNOWN verir ve WHERE yalnız TRUE satırları alır — bu yüzden WHERE iade_tarihi = NULL boş döner, doğrusu IS NULL'dur! LIMIT n ilk n satırı alır (en büyük/en küçük için mutlaka ORDER BY gerekir)." }
    ],
    codeWalkthrough: [
      "DATE_ADD(odunc_tarihi, INTERVAL 14 DAY) → Takvime uygun güvenli 14 gün ekleme.",
      "CASE WHEN iade_tarihi IS NULL THEN 'Açık' ELSE 'Kapalı' END → Koşullu etiketleme."
    ],
    examAngles: ["odunc_tarihi + 14 neden bozuk sonuç verir?", "= NULL vs IS NULL (Üç Değerli Mantık).", "LIMIT'te ORDER BY olmazsa ne olur?"]
  }
});

window.STUDY_MIDTERM.quizzes.vt1 = [
  { id: "vt-mq1", week: "H1", isFinal: false, q: "Aşağıdakilerden hangisi Üç Şema Mimarisi'nin katmanlarını doğru sıralar?", opts: ["Fiziksel, Mantıksal, SQL", "Dış, Kavramsal, İç", "Tablo, Satır, Sütun", "İstemci, Sunucu, Katalog"], ans: 1, exp: "Üç şema mimarisi Dış (kullanıcı görünümleri), Kavramsal (mantıksal bütün) ve İç (fiziksel depolama) katmanlarından oluşur." },
  { id: "vt-mq2", week: "H2", isFinal: false, q: "Chen ER diyagramında kesikli elips ve çift elips sırasıyla hangi nitelik türlerini gösterir?", opts: ["Anahtar ve bileşik", "Türetilmiş ve çok değerli", "Boş kalabilen ve yabancı", "Zayıf ve güçlü"], ans: 1, exp: "Kesikli elips türetilmiş (hesaplanan), çift elips çok değerli (ör. birden çok telefon) niteliği gösterir." },
  { id: "vt-mq3", week: "H3", isFinal: false, q: "Bir varlığın 'zayıf varlık' olmasının gerçek ölçütü nedir?", opts: ["Başka bir varlığa tam katılımla bağlı olması", "Kendi başına benzersiz kimliğinin olmaması; kimliğini sahibinin anahtarı + kısmi anahtarla kurması", "Satır sayısının az olması", "Hiç niteliğinin olmaması"], ans: 1, exp: "Ölçüt bağlılık değil kimliktir! KİTAP yayınevine bağlıdır ama kendi anahtarı olduğu için güçlüdür; KOPYA zayıftır." },
  { id: "vt-mq4", week: "H4", isFinal: false, q: "YAYIN üst türünün alt türü olan KİTAP için '8 kitap ve 10 yayın var' dendiğinde kütüphanede toplam kaç varlık vardır?", opts: ["18", "10 (her kitap zaten bir yayındır)", "8", "2"], ans: 1, exp: "Alt türün her örneği üst türün de örneğidir; 8 kitap zaten 10 yayının içindedir, ikinci kez sayılmaz." },
  { id: "vt-mq5", week: "H5", isFinal: false, q: "Süper anahtar ile aday anahtar arasındaki fark nedir?", opts: ["Aday anahtar NULL olabilir", "Aday anahtar, içinden hiçbir sütun atılamayan minimal (en küçük) süper anahtardır", "Süper anahtar sadece tek sütunludur", "Fark yoktur"], ans: 1, exp: "Süper anahtarda gereksiz ekstra sütun olabilir; fazlalıklar atılınca kalan minimal küme aday anahtardır." },
  { id: "vt-mq6", week: "H6", isFinal: false, q: "ER'den tablolara dönüşümde 1:1, 1:N ve M:N ilişkiler sırasıyla nasıl dönüştürülür?", opts: ["Üçü de ara tablo olur", "1:1 → FK+UQ · 1:N → FK çok tarafta · M:N → Ara tablo", "1:N → FK bir tarafta · M:N → FK", "1:1 → Ara tablo · 1:N → UQ"], ans: 1, exp: "Adım 3-4-5: 1:1 (FK + UNIQUE), 1:N (FK çok tarafta), M:N (ayrı ara tablo)." },
  { id: "vt-mq7", week: "H7", isFinal: true, q: "Bir tablo iki parçaya ayrıştırıldığında birleştirmede sahte satır çıkmaması (kayıpsız ayrıştırma) için şart nedir?", opts: ["Hiçbir hücrenin silinmemesi yeterlidir", "İki parçanın ortak sütununun en az bir parçada anahtar olması", "Sütun sayısının eşit olması", "1NF olması"], ans: 1, exp: "Ortak sütun en az bir parçanın anahtarı değilse doğal birleştirmede gerçekte olmayan sahte satırlar doğar." },
  { id: "vt-mq8", week: "H8", isFinal: false, q: "SELECT baslik yayin_yili FROM kitap; (arada virgül unutulmuş) çalıştırılırsa MySQL ne yapar?", opts: ["ERROR 1064 verir", "Hata vermez; yayin_yili'ni baslik sütununun takma adı yaparak tek sütun döndürür", "Boş döner", "İki sütunu birleştirir"], ans: 1, exp: "AS sözcüğü isteğe bağlı olduğu için MySQL yayin_yili'ni baslik sütununun başlığı (takma adı) sayar!" },
  { id: "vt-mq9", week: "H9", isFinal: false, q: "MySQL'de odunc_tarihi ('2026-09-20') üzerine 14 gün eklemek için doğru ifade hangisidir?", opts: ["odunc_tarihi + 14", "DATE_ADD(odunc_tarihi, INTERVAL 14 DAY)", "odunc_tarihi + '14'", "ADD_DAYS(odunc_tarihi, 14)"], ans: 1, exp: "odunc_tarihi + 14 tarihi sayıya çevirip 20260934 üretir; doğrusu DATE_ADD(tarih, INTERVAL 14 DAY)." }
];

window.STUDY_MIDTERM.traps.vt1 = [
  { id: "vt-mt1", week: "H1", isFinal: false, statement: "MySQL bir veri tabanıdır.", isTrue: false, reason: "Yanlış! MySQL veritabanının kendisi değil, onu yöneten Veri Tabanı Yönetim Sistemi (VTYS) yazılımıdır." },
  { id: "vt-mt2", week: "H3", isFinal: false, statement: "Üç ikili ilişki, üçlü bir ilişkiyle her zaman aynı bilgiyi taşır.", isTrue: false, reason: "Yanlış! Bağlantı tuzağı (connection trap) nedeniyle hangi üçlünün bir arada gerçekleştiği bilgisi kaybolur." },
  { id: "vt-mt3", week: "H4", isFinal: false, statement: "8 kitap ve 10 yayın varsa kütüphanede toplam 18 varlık vardır.", isTrue: false, reason: "Yanlış! Her kitap aynı zamanda bir yayındır; toplam 10 varlık vardır, kitaplar iki kez sayılmaz." },
  { id: "vt-mt4", week: "H5", isFinal: false, statement: "İki üyenin de e-postası NULL ise e-postaları birbirine eşittir.", isTrue: false, reason: "Yanlış! NULL değer değildir; iki NULL aynı kabul edilmez ve satırı tanıyamaz." },
  { id: "vt-mt5", week: "H6", isFinal: false, statement: "Türetilmiş nitelik (son_teslim) modelde yer aldığı için tabloda da ayrı bir sütun olarak saklanır.", isTrue: false, reason: "Yanlış! Türetilmiş nitelik saklanmaz, gerektiğinde hesaplanır (kural değişirse saklanan kopya eskir)." },
  { id: "vt-mt6", week: "H6", isFinal: false, statement: "EER dönüşümünde 8A yaklaşımı ayrıklığı ve tamlığı kendiliğinden korur.", isTrue: false, reason: "Yanlış! Aynı kimlik iki alt tabloya da veya hiçbirine de yazılabilir; ikisi genel kısıt olarak belgelenir." },
  { id: "vt-mt7", week: "H8", isFinal: false, statement: "SELECT baslik yayin_yili FROM kitap; virgül unutulduğu için ERROR 1064 verir.", isTrue: false, reason: "Yanlış! Hata vermez; yayin_yili, baslik sütununun takma adı olur ve sonuç tek sütun gelir." },
  { id: "vt-mt8", week: "H9", isFinal: false, statement: "MySQL'de odunc_tarihi + 14 ifadesi 14 gün sonraki tarihi doğru hesaplar.", isTrue: false, reason: "Yanlış! Tarihi sayıya çevirip 20260920 + 14 = 20260934 üretir; doğrusu DATE_ADD(..., INTERVAL 14 DAY)." }
];

window.STUDY_MIDTERM.flashcards.vt1 = [
  { id: "vt-mf1", week: "H1", isFinal: false, front: "Şema (Schema) ile Örnek (Instance) arasındaki fark?", back: "Şema tablo/sütun/kısıt tanımıdır (kalıp); Örnek ise tabloda o an bulunan gerçek satırlardır." },
  { id: "vt-mf2", week: "H3", isFinal: false, front: "Zayıf varlığın tam kimliği nasıl oluşur?", back: "Sahibinin birincil anahtarı + kendi kısmi anahtarı (örn. kopya: kitap_id + kopya_no)." },
  { id: "vt-mf3", week: "H4", isFinal: false, front: "EER'de (d) vs (o) ve Çift Çizgi vs Tek Çizgi ne demektir?", back: "d = ayrık (en çok 1 alt tür), o = örtüşen (birden çok); çift çizgi = tamlık (mutlaka alt türde), tek çizgi = kısmi." },
  { id: "vt-mf4", week: "H6", isFinal: false, front: "ER dönüşümünde 1:1, 1:N, M:N ilişkileri nereye gider?", back: "1:1 → FK + UNIQUE · 1:N → FK çok (N) tarafa · M:N → Ayrı ara tablo." },
  { id: "vt-mf5", week: "H7", isFinal: true, front: "1NF, 2NF, 3NF tek cümle özeti?", back: "1NF: atomik hücre · 2NF: kısmi bağımlılık yok · 3NF: geçişli bağımlılık yok." },
  { id: "vt-mf6", week: "H8", isFinal: false, front: "SELECT'te iki sütun arası virgül unutulursa ne olur?", back: "Hata vermez! İkinci ad, birinci sütunun takma adı (alias) olur ve tek sütun döner." },
  { id: "vt-mf7", week: "H9", isFinal: false, front: "SQL'de tarih ekleme ve iki tarih arası gün farkı fonksiyonları?", back: "DATE_ADD(tarih, INTERVAL 14 DAY) ve DATEDIFF(bitis, baslangic)." },
  { id: "vt-mf8", week: "H9", isFinal: false, front: "ORDER BY ASC sıralamasında NULL değerler nereye gider?", back: "MySQL'de artan (ASC) sıralamada NULL değerler EN BAŞA gelir!" }
];
