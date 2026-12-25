// ÇOMÜ ÇTBMYO — Gerçek Çıkmış Sınav Soruları Paketi (2025–2026 Güz)
// 22 sınav kâğıdı fotoğrafından bu dönemki derslere ait olanlar ayıklanıp birebir çözümleriyle eklendi.

window.STUDY_CIKMIS = {
  // 1) Gerçek Çıkmış Sorular — Uygulama (Çözümlü + Paralel Görev)
  practices: {
    ip2: [
      {
        id: "ip2-cikmis-p1",
        week: "🏆 Çıkmış Final (29.12.2025)",
        isFinal: true,
        difficulty: "100 Puan · Murat Sarı",
        title: "29.12.2025 IP2 Finali Tam Çözüm (40p Laravel M:N + 60p JS Sayaç — Sıfır HTML!)",
        workedPrompt: "GERÇEK FİNAL KAĞIDI (29.12.2025 · Murat Sarı):\nSoru 1 (40p): Eğitim Yönetim Sisteminde bir öğrenci birden fazla derse kayıt olabilir, bir ders birden fazla öğrenci tarafından alınabilir. Silinen öğrenci/derslerin veritabanında tutarsızlığa yol açmaması için (a) Laravel migration dosyalarını (20p), (b) Student ve Course modellerindeki Eloquent ilişki metotlarını yazınız (20p).\nSoru 2 (60p): HTML hazır verilmiş (<h1 id='sayi'>0</h1>, #azalt, #arttir). Sadece JavaScript kodunu yaz: Arttır (+1), Azalt (-1), pozitifse yeşil, negatifse kırmızı, 0 ise siyah!",
        workedSteps: [
          "Soru 1a (Migration — 20p): M:N ilişkide ara tablo adı alfabetik tekil birleşimle 'course_student' olur! Tutarsızlığı önlemek için foreignId(...)->constrained()->onDelete('cascade') (veya cascadeOnDelete()) + çift kaydı önlemek için unique(['course_id', 'student_id']) yazılır.",
          "Soru 1b (Eloquent — 20p): İki modelde de belongsToMany kullanılır → Student::courses() ve Course::students().",
          "Soru 2 (JavaScript — 60p): HTML zaten hazır verilmiş! querySelector / getElementById ile #sayi, #arttir, #azalt seçilir; let deger = 0; tanımlanır; guncelle() fonksiyonu textContent = deger yapıp style.color'ı 'green' / 'red' / 'black' ayarlar; addEventListener('click', ...) bağlanır."
        ],
        workedCode: `// === SORU 1a: Migration (course_student pivot tablosu — 20 Puan) ===
Schema::create('course_student', function (Blueprint $table) {
    $table->id();
    $table->foreignId('course_id')->constrained()->onDelete('cascade');
    $table->foreignId('student_id')->constrained()->onDelete('cascade');
    $table->unique(['course_id', 'student_id']);
    $table->timestamps();
});

// === SORU 1b: Eloquent Modelleri (20 Puan) ===
// Student.php:
public function courses() { return $this->belongsToMany(Course::class); }
// Course.php:
public function students() { return $this->belongsToMany(Student::class); }

// === SORU 2: JavaScript Sayaç (60 Puan — HTML hazır!) ===
const sayiEl = document.getElementById('sayi');
const azaltBtn = document.getElementById('azalt');
const arttirBtn = document.getElementById('arttir');
let deger = 0;

function guncelle() {
    sayiEl.textContent = deger;
    if (deger > 0)      sayiEl.style.color = 'green';
    else if (deger < 0) sayiEl.style.color = 'red';
    else                sayiEl.style.color = 'black';
}
arttirBtn.addEventListener('click', () => { deger++; guncelle(); });
azaltBtn.addEventListener('click', () => { deger--; guncelle(); });`,
        unsolvedPrompt: "Şimdi kendini sına (Çıkmış Finalin ikizi!): Aynı sayaç sorusuna ek olarak bir de 'Sıfırla' (#sifirla) butonu eklense ve değer 10'u geçemesin (max 10) istense JS kodunda hangi 2 değişikliği yaparsın?",
        unsolvedSolution: "1) arttirBtn tıklamasında: if (deger < 10) { deger++; guncelle(); }\n2) sifirlaBtn.addEventListener('click', () => { deger = 0; guncelle(); });"
      }
    ],
    vt1: [
      {
        id: "vt-cikmis-p1",
        week: "🏆 Çıkmış Sınav (Murat Sarı)",
        isFinal: true,
        difficulty: "100 Puan · Gerçek Kâğıt",
        title: "07.11.2025 VT I Sınavı Tam Çözüm (30p 3NF Sipariş + 20p Hiç Sipariş Vermeyenler + 20p Alt Diller)",
        workedPrompt: "GERÇEK SINAV KAĞIDI (07.11.2025 · Murat Sarı):\n• Soru 2 (20p): SQL'in 4 alt dilini (DDL, DML, DQL, DCL) 1'er cümleyle açıklayıp 1'er doğru SQL komutu yaz.\n• Soru 3 (30p): Siparis(SiparisKodu [PK], UrunKodu [PK], SiparisTarihi, MusteriNo, MusteriAdSoyad, MusteriSehir, UrunAdi, UrunFiyati, Adet) 1NF tablosunu adım adım 2NF ve 3NF'e getir!\n• Soru 4 (20p): 3NF tablolarından henüz hiç sipariş vermemiş müşterileri listeleyen SQL sorgusunu yaz!",
        workedSteps: [
          "Soru 2 (Alt Diller — 20p): DDL (Şema tanımlar: CREATE TABLE ...), DML (Veriyi değiştirir: INSERT INTO ... / UPDATE / DELETE), DQL (Veriyi sorgular: SELECT * FROM Musteri;), DCL (Yetki yönetir: GRANT SELECT ON ... TO ...).",
          "Soru 3 — 2NF (Kısmi bağımlılık giderilir): Bileşik PK {SiparisKodu, UrunKodu}. SiparisTarihi/MusteriNo/MusteriAdSoyad/MusteriSehir yalnız SiparisKodu'na; UrunAdi/UrunFiyati yalnız UrunKodu'na bağlı! Ayrılır: Siparis2(SiparisKodu PK, SiparisTarihi, MusteriNo, MusteriAdSoyad, MusteriSehir), Urun(UrunKodu PK, UrunAdi, UrunFiyati), SiparisDetay(SiparisKodu PK/FK, UrunKodu PK/FK, Adet).",
          "Soru 3 — 3NF (Geçişli bağımlılık giderilir): Siparis2 içinde SiparisKodu → MusteriNo → MusteriAdSoyad, MusteriSehir geçişlidir! Musteri(MusteriNo PK, MusteriAdSoyad, MusteriSehir) ayrılır; Siparis(SiparisKodu PK, SiparisTarihi, MusteriNo FK) kalır. (Toplam 4 temiz 3NF tablo!)",
          "Soru 4 (Hiç sipariş vermeyen müşteriler — 20p): LEFT JOIN + WHERE s.SiparisKodu IS NULL (veya NULL güvenli NOT EXISTS!)."
        ],
        workedCode: `-- === SORU 3 (30 Puan): 3NF Sonuç Şeması (4 Tablo) ===
Musteri      (MusteriNo [PK], MusteriAdSoyad, MusteriSehir)
Siparis      (SiparisKodu [PK], SiparisTarihi, MusteriNo [FK -> Musteri])
Urun         (UrunKodu [PK], UrunAdi, UrunFiyati)
SiparisDetay (SiparisKodu [PK, FK -> Siparis], UrunKodu [PK, FK -> Urun], Adet)

-- === SORU 4 (20 Puan): Henüz hiç sipariş vermemiş müşteriler ===
SELECT m.MusteriNo, m.MusteriAdSoyad
FROM Musteri m
LEFT JOIN Siparis s ON s.MusteriNo = m.MusteriNo
WHERE s.SiparisKodu IS NULL;
-- (Alternatif NULL güvenli çözüm: WHERE NOT EXISTS (SELECT 1 FROM Siparis s WHERE s.MusteriNo = m.MusteriNo))`,
        unsolvedPrompt: "Şimdi diğer çıkmış Murat Sarı SQL sorularını çöz:\n1) (20p) Satis(id, personel_id, satis_tutari, tarih) tablosunda toplam satış tutarı 500.000 TL üzerinde olan personellerin ID'si ve toplam satışını getir.\n2) (20p) Personel(ad, soyad, maas) tablosunda maas >= 100000 ise 'Yüksek Segment', altındaysa 'Standart Segment' yazan Maas_Kategorisi sanal sütunuyla listele.",
        unsolvedSolution: "1) SELECT personel_id, SUM(satis_tutari) AS toplam_satis FROM Satis GROUP BY personel_id HAVING SUM(satis_tutari) > 500000;\n2) SELECT ad, soyad, maas, CASE WHEN maas >= 100000 THEN 'Yüksek Segment' ELSE 'Standart Segment' END AS Maas_Kategorisi FROM Personel;"
      }
    ]
  },

  // 2) Gerçek Çıkmış Sorular — Kendin Dene (Otomatik Rubrikli Klasik Kod Atölyesi)
  tryIt: {
    ip2: [
      {
        id: "ip2-cikmis-try1",
        week: "🏆 Çıkmış Final (29.12.2025)",
        isFinal: true,
        difficulty: "Gerçek Final · Soru 1",
        points: "40 Puan",
        title: "🏆 [29.12.2025 Finali] Eğitim Sistemi: M:N Migration (CASCADE) + belongsToMany",
        scenario: "Geçen yılın gerçek IP2 finalindeki 1. soru! Bir öğrenci birden fazla derse kayıt olabilir, bir ders birden fazla öğrenci tarafından alınabilir. Silinen öğrenci veya derslerin veritabanında tutarsızlığa yol açmaması için ara tablo migration'ını ve iki modeldeki Eloquent ilişki metotlarını yaz.",
        context: "Modeller: Student ve Course · Pivot tablo adı (Laravel standardı): course_student\nDikkat: Silmede tutarsızlık olmaması için ->onDelete('cascade') veya ->cascadeOnDelete() unutma!",
        requirements: [
          "Schema::create('course_student', ...) içinde course_id ve student_id foreignId alanlarını constrained() ile tanımla.",
          "İki yabancı anahtara da onDelete('cascade') (veya cascadeOnDelete()) ekle.",
          "Student modelinde courses() metodunu $this->belongsToMany(Course::class) döndürecek şekilde yaz.",
          "Course modelinde students() metodunu $this->belongsToMany(Student::class) döndürecek şekilde yaz."
        ],
        starter: "// 1) Pivot Migration (course_student — 20 Puan)\nSchema::create('course_student', function (Blueprint $table) {\n    $table->id();\n    // TODO: course_id ve student_id foreignId + cascade\n    $table->timestamps();\n});\n\n// 2) Student & Course Eloquent İlişkileri (20 Puan)\n// Student modeli:\npublic function courses() {\n    \n}\n\n// Course modeli:\npublic function students() {\n    \n}",
        checks: [
          { label: "Schema::create('course_student', ...) pivot tablosu", pattern: "Schema::create\\s*\\(\\s*['\"]course_student['\"]" },
          { label: "course_id ve student_id foreignId + constrained()", pattern: "foreignId\\s*\\(\\s*['\"]course_id['\"]\\s*\\)[\\s\\S]*foreignId\\s*\\(\\s*['\"]student_id['\"]\\s*\\)|foreignId\\s*\\(\\s*['\"]student_id['\"]\\s*\\)[\\s\\S]*foreignId\\s*\\(\\s*['\"]course_id['\"]\\s*\\)" },
          { label: "Silmede tutarsızlık koruması (onDelete('cascade') / cascadeOnDelete)", pattern: "onDelete\\s*\\(\\s*['\"]cascade['\"]\\s*\\)|cascadeOnDelete\\s*\\(\\s*\\)" },
          { label: "Student::courses() -> belongsToMany(Course::class)", pattern: "belongsToMany\\s*\\(\\s*Course::class\\s*\\)" },
          { label: "Course::students() -> belongsToMany(Student::class)", pattern: "belongsToMany\\s*\\(\\s*Student::class\\s*\\)" }
        ],
        hint: "$table->foreignId('course_id')->constrained()->onDelete('cascade'); ve iki modelde de return $this->belongsToMany(...::class);",
        solution: `Schema::create('course_student', function (Blueprint $table) {
    $table->id();
    $table->foreignId('course_id')->constrained()->onDelete('cascade');
    $table->foreignId('student_id')->constrained()->onDelete('cascade');
    $table->unique(['course_id', 'student_id']);
    $table->timestamps();
});

// Student.php
public function courses()
{
    return $this->belongsToMany(Course::class);
}

// Course.php
public function students()
{
    return $this->belongsToMany(Student::class);
}`
      },
      {
        id: "ip2-cikmis-try2",
        week: "🏆 Çıkmış Final (29.12.2025)",
        isFinal: true,
        difficulty: "Gerçek Final · Soru 2",
        points: "60 Puan!",
        title: "🏆 [29.12.2025 Finali] Sayaç Uygulaması — Sadece JavaScript (60 Puan!)",
        scenario: "Geçen yılın gerçek IP2 finalinde tek başına 60 PUAN olan soru! HTML hazır verilmiş: <h1 id='sayi'>0</h1>, <button id='azalt'>Azalt (-)</button>, <button id='arttir'>Arttır (+)</button>. Sadece <script> içine gelecek JavaScript kodunu yaz!",
        context: "İstenenler:\n1) 'Arttır' butonuna tıklanınca sayı 1 artmalı ve ekranda güncellenmeli.\n2) 'Azalt' butonuna tıklanınca sayı 1 azalmalı ve ekranda güncellenmeli.\n3) Sayı pozitifse yazı rengi yeşil (green), negatifse kırmızı (red), 0 ise siyah (black) olmalı!",
        requirements: [
          "#sayi, #azalt ve #arttir öğelerini getElementById veya querySelector ile seç.",
          "let ile sayaç değişkeni tanımla (const değil, değişecek!).",
          "addEventListener('click', ...) ile arttır (+1) ve azalt (-1) olaylarını bağla.",
          "Ekrana textContent ile yaz ve if / else if / else ile style.color'ı green / red / black yap."
        ],
        starter: "const sayiEl = document.getElementById('sayi');\nconst azaltBtn = document.getElementById('azalt');\nconst arttirBtn = document.getElementById('arttir');\nlet deger = 0;\n\n// TODO: guncelle() fonksiyonu + click olay dinleyicileri\n",
        checks: [
          { label: "DOM öğelerini seçme (getElementById / querySelector)", pattern: "(getElementById|querySelector)\\s*\\(\\s*['\"]#?sayi['\"]\\s*\\)" },
          { label: "addEventListener('click', ...) ile iki buton dinleyicisi", pattern: "addEventListener\\s*\\(\\s*['\"]click['\"][\\s\\S]*addEventListener\\s*\\(\\s*['\"]click['\"]" },
          { label: "Sayıyı arttırma/azaltma (++/-- veya += 1 / -= 1)", pattern: "(\\+\\+|\\+=\\s*1)[\\s\\S]*(--|-=\\s*1)|(--|-=\\s*1)[\\s\\S]*(\\+\\+|\\+=\\s*1)" },
          { label: "Metni textContent (veya innerText) ile güncelleme", pattern: "\\.(textContent|innerText)\\s*=" },
          { label: "Koşullu renk değişimi (green, red, black)", pattern: "style\\.color[\\s\\S]*(green|red|black)" }
        ],
        hint: "function guncelle() { sayiEl.textContent = deger; if (deger > 0) sayiEl.style.color = 'green'; else if (deger < 0) sayiEl.style.color = 'red'; else sayiEl.style.color = 'black'; }",
        solution: `const sayiEl = document.getElementById('sayi');
const azaltBtn = document.getElementById('azalt');
const arttirBtn = document.getElementById('arttir');
let deger = 0;

function guncelle() {
    sayiEl.textContent = deger;
    if (deger > 0) {
        sayiEl.style.color = 'green';
    } else if (deger < 0) {
        sayiEl.style.color = 'red';
    } else {
        sayiEl.style.color = 'black';
    }
}

arttirBtn.addEventListener('click', () => {
    deger++;
    guncelle();
});

azaltBtn.addEventListener('click', () => {
    deger--;
    guncelle();
});`
      }
    ],

    vt1: [
      {
        id: "vt-cikmis-try1",
        week: "🏆 Çıkmış Sınav (07.11.2025)",
        isFinal: true,
        difficulty: "Gerçek Sınav · 30+20p",
        title: "🏆 [Murat Sarı Çıkmış] 1NF Sipariş Tablosu → 3NF + Hiç Sipariş Vermeyenler",
        scenario: "Murat Hoca'nın 07.11.2025 sınavında toplam 50 PUAN değerindeki 3. ve 4. soruları! Verilen 1NF sipariş tablosunu 3NF'e getirip hemen ardından hiç sipariş vermemiş müşterileri listeleyen SQL'i yaz.",
        context: "Tablo (1NF): Siparisler(SiparisKodu [PK], UrunKodu [PK], SiparisTarihi, MusteriNo, MusteriAdSoyad, MusteriSehir, UrunAdi, UrunFiyati, Adet)\nVeri: S1001 | U15 | 10.10.2023 | M50 | Ali Veli | İstanbul | Laptop | 25000 | 1",
        requirements: [
          "3NF sonucunda tam 4 tablo oluştur: Musteri(MusteriNo PK, MusteriAdSoyad, MusteriSehir), Siparis(SiparisKodu PK, SiparisTarihi, MusteriNo FK), Urun(UrunKodu PK, UrunAdi, UrunFiyati), SiparisDetay(SiparisKodu PK/FK, UrunKodu PK/FK, Adet).",
          "Ardından hiç sipariş vermemiş müşterileri getiren SQL sorgusunu LEFT JOIN ... IS NULL veya NOT EXISTS ile yaz!"
        ],
        starter: "-- 1) 3NF Sonuç Tabloları (30 Puan):\nMusteri(...)\nSiparis(...)\nUrun(...)\nSiparisDetay(...)\n\n-- 2) Hiç sipariş vermemiş müşteriler SQL (20 Puan):\nSELECT ...\n",
        checks: [
          { label: "Musteri(MusteriNo PK, MusteriAdSoyad, MusteriSehir)", pattern: "Musteri\\s*\\([\\s\\S]*MusteriNo[\\s\\S]*MusteriAdSoyad[\\s\\S]*MusteriSehir" },
          { label: "Siparis(SiparisKodu PK, SiparisTarihi, MusteriNo FK)", pattern: "Siparis\\s*\\([\\s\\S]*SiparisKodu[\\s\\S]*MusteriNo" },
          { label: "Urun(UrunKodu PK, UrunAdi, UrunFiyati)", pattern: "Urun\\s*\\([\\s\\S]*UrunKodu[\\s\\S]*UrunAdi[\\s\\S]*UrunFiyati" },
          { label: "SiparisDetay(SiparisKodu, UrunKodu, Adet)", pattern: "SiparisDetay\\s*\\([\\s\\S]*SiparisKodu[\\s\\S]*UrunKodu[\\s\\S]*Adet" },
          { label: "Hiç sipariş vermeyenler: LEFT JOIN ... IS NULL veya NOT EXISTS", pattern: "(LEFT\\s+JOIN[\\s\\S]*IS\\s+NULL|NOT\\s+EXISTS\\s*\\()" }
        ],
        hint: "2NF'te Urun ve Siparis2 ayrılır; 3NF'te MusteriNo → MusteriAdSoyad, MusteriSehir geçişli bağımlılığı Musteri tablosuna gider. SQL'de LEFT JOIN Siparis s ON s.MusteriNo = m.MusteriNo WHERE s.SiparisKodu IS NULL.",
        solution: `-- 1) 3NF Tabloları (30 Puan):
Musteri(MusteriNo PK, MusteriAdSoyad, MusteriSehir)
Siparis(SiparisKodu PK, SiparisTarihi, MusteriNo FK -> Musteri)
Urun(UrunKodu PK, UrunAdi, UrunFiyati)
SiparisDetay(SiparisKodu PK/FK -> Siparis, UrunKodu PK/FK -> Urun, Adet)

-- 2) Hiç sipariş vermemiş müşteriler (20 Puan):
SELECT m.MusteriNo, m.MusteriAdSoyad
FROM Musteri m
LEFT JOIN Siparis s ON s.MusteriNo = m.MusteriNo
WHERE s.SiparisKodu IS NULL;`
      },
      {
        id: "vt-cikmis-try2",
        week: "🏆 Çıkmış Final (Murat Sarı)",
        isFinal: true,
        difficulty: "Gerçek Final · 20+20p",
        title: "🏆 [Murat Sarı Çıkmış] HAVING > 500000 + CASE WHEN Maaş Segmenti",
        scenario: "Murat Hoca'nın gerçek final kâğıdındaki 2. ve 3. SQL soruları (toplam 40 Puan)! İkisini tek seferde hatasız yaz.",
        context: "Tablolar: Personel(id, ad, soyad, maas, departman_id), Satis(id, personel_id, satis_tutari, tarih)",
        requirements: [
          "Sorgu 1 (20p): Toplam satış tutarı 500.000 TL'nin üzerinde olan personellerin personel_id ve toplam satış tutarını GROUP BY + HAVING SUM(satis_tutari) > 500000 ile listele.",
          "Sorgu 2 (20p): Personel tablosundan ad, soyad, maas ve 'Maas_Kategorisi' sanal sütununu getir (maas >= 100000 ise 'Yüksek Segment', altındaysa 'Standart Segment')."
        ],
        starter: "-- Sorgu 1: Toplam satışı 500.000 TL üstü personeller (20 Puan)\n\n-- Sorgu 2: CASE WHEN ile Maas_Kategorisi (20 Puan)\n",
        checks: [
          { label: "GROUP BY personel_id + HAVING SUM(satis_tutari) > 500000", pattern: "GROUP\\s+BY\\s+personel_id[\\s\\S]*HAVING\\s+SUM\\s*\\(\\s*satis_tutari\\s*\\)\\s*>\\s*500000" },
          { label: "CASE WHEN maas >= 100000 THEN 'Yüksek Segment'", pattern: "CASE\\s+WHEN\\s+maas\\s*>=\\s*100000\\s+THEN" },
          { label: "ELSE 'Standart Segment' END AS Maas_Kategorisi", pattern: "ELSE[\\s\\S]*END\\s+AS\\s+Maas_Kategorisi" }
        ],
        hint: "Grup toplamı koşulu WHERE'e değil HAVING'e yazılır! CASE ifadesi END AS Maas_Kategorisi ile biter.",
        solution: `-- Sorgu 1 (20 Puan):
SELECT personel_id, SUM(satis_tutari) AS toplam_satis
FROM Satis
GROUP BY personel_id
HAVING SUM(satis_tutari) > 500000;

-- Sorgu 2 (20 Puan):
SELECT ad, soyad, maas,
       CASE
           WHEN maas >= 100000 THEN 'Yüksek Segment'
           ELSE 'Standart Segment'
       END AS Maas_Kategorisi
FROM Personel;`
      }
    ],

    oop1: [
      {
        id: "oop-cikmis-try1",
        week: "🏆 Çıkmış Tarzı (Murat Sarı)",
        isFinal: true,
        difficulty: "Gerçek Sınav Kalıbı",
        points: "30 Puan",
        title: "🏆 [Çıkmış Kalıp] Interface Uygulama + Polimorfik List Döngüsü + Exception Fırlatma",
        scenario: "Murat Hoca'nın Java sınav kâğıtlarındaki birebir kod yazma kalıbı! (1) Verilen Observer arayüzünü implements eden Display sınıfını, (2) List<Observer> içindeki tüm gözlemcilere bildirim atan notifyObservers metodunu, (3) Sıfıra bölmede IllegalArgumentException fırlatan divide metodunu yaz.",
        context: "Verilen arayüz:\npublic interface Observer { void update(int value); }\nListe: private List<Observer> observers = new ArrayList<>();",
        requirements: [
          "public class Display implements Observer yaz ve @Override public void update(int value) içinde değeri ekrana yazdır.",
          "notifyObservers(int value) içinde for (Observer o : observers) { o.update(value); } döngüsünü yaz.",
          "divide(int a, int b) içinde if (b == 0) throw new IllegalArgumentException(\"sıfıra bölme\"); ardından return a / b; yaz."
        ],
        starter: "// 1) Display sınıfı (implements Observer)\n\n// 2) notifyObservers(int value) metodu\npublic void notifyObservers(int value) {\n    \n}\n\n// 3) divide(int a, int b) metodu (b == 0 -> IllegalArgumentException)\npublic int divide(int a, int b) {\n    \n}",
        checks: [
          { label: "class Display implements Observer", pattern: "class\\s+Display\\s+implements\\s+Observer" },
          { label: "public void update(int value) (public unutulmamış!)", pattern: "public\\s+void\\s+update\\s*\\(\\s*int\\s+\\w+\\s*\\)" },
          { label: "for (Observer ... : observers) ...update(value)", pattern: "for\\s*\\(\\s*Observer\\s+\\w+\\s*:\\s*observers\\s*\\)[\\s\\S]*\\.update\\s*\\(\\s*value\\s*\\)" },
          { label: "if (b == 0) throw new IllegalArgumentException(...)", pattern: "if\\s*\\(\\s*b\\s*==\\s*0\\s*\\)[\\s\\S]*throw\\s+new\\s+IllegalArgumentException\\s*\\(" },
          { label: "return a / b;", pattern: "return\\s+a\\s*/\\s*b\\s*;" }
        ],
        hint: "Arayüz metodu mutlaka public yazılır! Döngü for (Observer o : observers) { o.update(value); }. İstisna fırlatma: throw new IllegalArgumentException(\"sıfıra bölme\");",
        solution: `public class Display implements Observer {
    @Override
    public void update(int value) {
        System.out.println("Güncel değer: " + value);
    }
}

public void notifyObservers(int value) {
    for (Observer o : observers) {
        o.update(value);
    }
}

public int divide(int a, int b) {
    if (b == 0) {
        throw new IllegalArgumentException("sıfıra bölme");
    }
    return a / b;
}`
      }
    ]
  },

  // 3) Gerçek Çıkmış Çoktan Seçmeli Sorular (Tam 20 Soruluk 06.01.2026 Python Finali + OOP I Java soruları!)
  quizzes: {
    py: [
      { id: "py-cf1", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S1] bilgi = \"Ahmet Güler 36 Çanakkale\" metnini boşluklara göre ayırıp liste yapan komut hangisidir?", opts: ["bilgi.strip()", "bilgi.divide()", "bilgi.split()", "bilgi.index()"], ans: 2, exp: "06.01.2026 Python Finali S1: split() metni boşluklara göre bölüp liste döndürür." },
      { id: "py-cf2", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S2] \"Select city, count(*) from customers group by city having count(*)>1\" SQL komutunun görevi nedir?", opts: ["Sadece bir müşterisi olan şehirleri listeler.", "Birden fazla müşterisi olan şehirleri ve müşteri sayılarını gruplayarak verir.", "Şehir isimlerini alfabetik sıralayarak sayılarını verir.", "Birden çok aynı şehir kaydı olmayanları verir."], ans: 1, exp: "06.01.2026 Python Finali S2: GROUP BY city + HAVING count(*) > 1, birden fazla müşterisi olan şehirleri ve sayılarını getirir." },
      { id: "py-cf3", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S3] print(\"x = \" + str(x)) satırında str(x) kullanılmasının temel sebebi nedir?", opts: ["Sayıyı daha hızlı yazdırmak.", "Metin ile sayısal bir değeri aynı satırda birleştirebilmek.", "Sayının bellekteki yerini değiştirmek.", "Sayıyı tam sayıya yuvarlamak."], ans: 1, exp: "06.01.2026 Python Finali S3: Python'da string + int TypeError verir; str(x) ile metne çevrilir." },
      { id: "py-cf4", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S4] İki tabloyu (örneğin album ve artist) ortak bir alan (ArtistID) üzerinden birleştirerek veri çekmek için hangi SQL komutu kullanılır?", opts: ["GROUP BY", "INNER JOIN", "CONNECTION", "LIKE"], ans: 1, exp: "06.01.2026 Python Finali S4: Ortak anahtar üzerinden birleştirme INNER JOIN ile yapılır." },
      { id: "py-cf5", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S5] Bir sınıfın özelliklerini başka bir sınıfa aktarmasına ne denir?", opts: ["Encapsulation", "Polymorphism", "Inheritance (Miras)", "Abstraction"], ans: 2, exp: "06.01.2026 Python Finali S5: Inheritance (Kalıtım / Miras)." },
      { id: "py-cf6", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S6] Python'da bir fonksiyon tanımlamak için hangi anahtar kelime kullanılır?", opts: ["func", "def", "lambda", "function"], ans: 1, exp: "06.01.2026 Python Finali S6: Fonksiyonlar def anahtar kelimesiyle tanımlanır." },
      { id: "py-cf7", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S7] open(\"dosya.txt\", \"a\") ifadesi ne yapar?", opts: ["Dosyayı okur", "Dosyayı ekleme modunda açar", "Dosyayı sıfırdan yazar", "Dosyayı siler"], ans: 1, exp: "06.01.2026 Python Finali S7: 'a' (append) dosyayı içeriğini silmeden ekleme modunda açar." },
      { id: "py-cf8", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S8] Python'da bir metnin uzunluğunu bulan fonksiyon hangisidir?", opts: ["length()", "size()", "len()", "count()"], ans: 2, exp: "06.01.2026 Python Finali S8: len(metin) metnin veya listenin eleman sayısını döndürür." },
      { id: "py-cf9", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S9] Python'da sınıf tanımlarken hangi anahtar kelime kullanılır?", opts: ["class", "define", "struct", "object"], ans: 0, exp: "06.01.2026 Python Finali S9: Sınıflar class ile tanımlanır." },
      { id: "py-cf10", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S10] Hangi ifade bir modülün projeye dahil edilmesini sağlar?", opts: ["import", "include", "add", "using"], ans: 0, exp: "06.01.2026 Python Finali S10: Modüller import ile projeye eklenir." },
      { id: "py-cf11", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S11] Listeden son elemanı kaldırmak için hangi metot kullanılır?", opts: ["delete()", "remove()", "discard()", "pop()"], ans: 3, exp: "06.01.2026 Python Finali S11: pop() parametresiz çağrıldığında listenin son elemanını çıkarır." },
      { id: "py-cf12", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S12] Python'da açık bir dosyayı kapatmak için hangi komut kullanılır?", opts: ["f.stop()", "f.close()", "f.end()", "f.exit()"], ans: 1, exp: "06.01.2026 Python Finali S12: f.close()." },
      { id: "py-cf13", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S13] numbers = [1, 2, 3, 4] için for n in numbers: if n % 2 == 0: print(n, end=\" \") çıktısı nedir?", opts: ["1 3", "2 4", "1 2 3 4", "0 2 4"], ans: 1, exp: "06.01.2026 Python Finali S13: Listede 2'ye tam bölünen çift sayılar 2 ve 4'tür → 2 4." },
      { id: "py-cf14", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S14] Projeye dahil edilen kütüphanenin adı hangi ifade ile değiştirilir (takma ad)?", opts: ["rename", "as", "rn", "in"], ans: 1, exp: "06.01.2026 Python Finali S14: import numpy as np → as anahtar kelimesi." },
      { id: "py-cf15", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S15] Dictionary (Sözlük) yapısında veriler hangi biçimde tutulur?", opts: ["(Value, Key)", "[Index: Value]", "\"Key\" : \"Value\"", "{Value1, Value2}"], ans: 2, exp: "06.01.2026 Python Finali S15: Sözlükler anahtar-değer (\"Key\" : \"Value\") çiftleri halinde tutulur." },
      { id: "py-cf16", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S16] for i in range(2, 6): print(i, end=\" \") çıktısı nedir?", opts: ["1 2 3 4 5 6", "2 3 4 5", "2 3 4 5 6", "1 2 3 4 5"], ans: 1, exp: "06.01.2026 Python Finali S16: range(2, 6) başlangıç 2 dahil, bitiş 6 hariç → 2 3 4 5." },
      { id: "py-cf17", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S17] a = [1, 2, 3]; b = a[:]; b.append(4); print(a) kodunun çıktısı nedir?", opts: ["[1, 2, 3]", "[1, 2, 3, 4]", "[4, 1, 2, 3]", "Liste Okuma Hatası"], ans: 0, exp: "06.01.2026 Python Finali S17 (Tuzak!): b = a[:] listenin BAĞIMSIZ bir kopyasını oluşturur; b.append(4) a'yı değiştirmez → [1, 2, 3]!" },
      { id: "py-cf18", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S18] Hangi ifade bir sözlüğü (dictionary) oluşturur?", opts: ["{1, 2, 3}", "[1: \"a\", 2: \"b\"]", "{\"a\": 1, \"b\": 2}", "(1, 2, 3)"], ans: 2, exp: "06.01.2026 Python Finali S18: Süslü parantez içinde anahtar: değer çiftleri → {\"a\": 1, \"b\": 2}." },
      { id: "py-cf19", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S19] Python'da dosya silme gibi işletim sistemi işlemleri için hangi kütüphane dahil edilmelidir?", opts: ["files", "dir", "os", "fileDel"], ans: 2, exp: "06.01.2026 Python Finali S19: import os → os.remove(...), os.rmdir(...)." },
      { id: "py-cf20", week: "🏆 Çıkmış Final (2026)", isFinal: true, fromClass: true, q: "[Çıkmış Final S20] Liste elemanlarını alfabetik (artan) olarak sıralayan komut hangisidir?", opts: ["sort()", "reverse()", "order()", "arrange()"], ans: 0, exp: "06.01.2026 Python Finali S20: liste.sort()." }
    ],
    oop1: [
      { id: "oop-ck1", week: "🏆 Çıkmış Java", isFinal: true, fromClass: true, q: "[Çıkmış Soru] Java'da hangi erişim belirleyici (access modifier) aynı paket ve alt sınıflardan erişime izin verir?", opts: ["public", "private", "protected", "default"], ans: 2, exp: "Çıkmış Java Sınavı S17: protected aynı paketteki tüm sınıflardan ve başka paketteki alt sınıflardan erişime izin verir." },
      { id: "oop-ck2", week: "🏆 Çıkmış Java", isFinal: true, fromClass: true, q: "[Çıkmış Soru] Java'da değişken isimlendirme kurallarından hangisi YANLIŞTIR?", opts: ["Değişken isimleri harf (veya _/$) ile başlayabilir", "Değişkenler büyük-küçük harfe duyarlıdır (case sensitive)", "Değişken isimleri '$' (dolar) karakteri içeremez", "Değişken isimleri rakam ve '_' (alt çizgi) içerebilir"], ans: 2, exp: "Çıkmış Java Sınavı S16: Java'da değişken isimleri '$' karakteri İÇEREBİLİR; dolayısıyla 'içeremez' ifadesi yanlıştır!" },
      { id: "oop-ck3", week: "🏆 Çıkmış Java", isFinal: true, fromClass: true, q: "[Çıkmış Soru] Queue<Integer> q = new LinkedList<>(); q.add(5); q.add(10); q.add(15); q.poll(); q.add(20); System.out.println(q); çıktısı nedir?", opts: ["[15, 20]", "[10, 15, 20]", "[10, 20]", "[5, 10, 15]"], ans: 1, exp: "Çıkmış Java Sınavı S15: Kuyruk FIFO (ilk giren ilk çıkar) çalışır; poll() baştaki 5'i çıkarır, sonra 20 eklenir → [10, 15, 20]." },
      { id: "oop-ck4", week: "🏆 Çıkmış Java", isFinal: true, fromClass: true, q: "[Çıkmış Soru] Liskov Substitution Principle (LSP) ifadesi ile ilgili aşağıdakilerden hangisi DOĞRUDUR?", opts: ["Türeyen sınıflar, türedikleri sınıfın yerine kullanılabilmelidir", "Türeyen sınıflar sadece kendi metotlarını kullanmalıdır", "Türeyen sınıflar kendi başına çalışabilmelidir", "Ana sınıf türeyen sınıfların yerine geçebilmelidir"], ans: 0, exp: "Çıkmış Java Sınavı S18: LSP gereği alt sınıf nesnesi, üst sınıfın beklendiği her yerde programı bozmadan kullanılabilmelidir." }
    ]
  }
};
