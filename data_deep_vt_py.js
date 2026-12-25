// Veri Tabanı I (VT I) ve Python Programlama için sıfırdan, adım adım, satır satır açıklamalı detaylı konu anlatımları

window.STUDY_DEEP_NOTES = Object.assign(window.STUDY_DEEP_NOTES || {}, {
  // =========================================================================
  // VERİ TABANI I (MYSQL 8.4) — 6 KONU
  // =========================================================================
  "vt-h10": {
    intro:
      "9. haftaya kadar veritabanındaki verileri sadece SELECT ile okuduk. 10. haftadan itibaren artık veritabanını DEĞİŞTİRİYORUZ: yeni satır ekliyoruz (INSERT), mevcut satırı güncelliyoruz (UPDATE) ve siliyoruz (DELETE). Değişiklikler kalıcıdır ve tek bir unutulan WHERE tüm tabloyu silebilir! Ayrıca MySQL'in sıkı kipte (strict mode) verdiği hata kodlarını tek tek tanıyoruz.",
    sections: [
      {
        title: "1. INSERT INTO: Sütun Listesi, Sıralama ve 'NULL' Tuzağı",
        text:
          "Yeni satır eklerken tablonun sütun sırasına güvenmek yerine sütun adlarını açıkça yazmak en güvenli yoldur: INSERT INTO uye (uye_id, ad, eposta) VALUES (7, 'Deniz', NULL);. Yabancı anahtar (FK) olan tablolarda ekleme sırası daima ÖNCE ANA TABLO (yayinevi/kitap), SONRA ÇOCUK TABLO (kopya/odunc) şeklindedir.",
        points: [
          "Sütun listesine hiç yazılmayan bir sütun varsayılan değeri varsa onu, yoksa NULL alır. Eğer o sütun NOT NULL ve varsayılan değersizse → ERROR 1364 (doesn't have a default value) çıkar!",
          "NOT NULL sütuna açıkça NULL yazarsan → ERROR 1048 (Column cannot be null) çıkar.",
          "Hocanın ünlü tuzağı: E-postaya tırnak içinde 'NULL' yazmak onu boş bırakmak DEĞİLDİR! Dört harfli metin olarak kaydedilir; WHERE eposta IS NULL onu bulamaz, WHERE eposta = 'NULL' bulur!",
          "Tarih tırnaksız (2026-11-16) yazılırsa MySQL çıkarma yapar (2026 - 11 - 16 = 1999) ve ERROR 1292 verir. Tarih ve metin HER ZAMAN tek tırnakla yazılır."
        ]
      },
      {
        title: "2. UPDATE ve DELETE: WHERE Unutulursa Felaket + Satır Sayacı",
        text:
          "UPDATE tablo SET s1 = d1, s2 = d2 WHERE kosul; ve DELETE FROM tablo WHERE kosul; komutlarında WHERE yazmazsan tablodaki BÜTÜN satırlar güncellenir veya silinir! Bu yüzden değiştirmeden önce aynı WHERE koşulunu SELECT ile test etmek altın kuraldır.",
        points: [
          "İki sütunu güncellerken araya AND değil VİRGÜL (,) konur! SET ad = 'Zehra' AND soyad = 'Öztürk' yazmak mantıksal karşılaştırma yapıp ad sütununa 0 yazar!",
          "Her UPDATE/DELETE sonrası dönen sayacı mutlaka oku: Yanlış ID yazarsan MySQL hata vermez, '0 rows affected' der! Zaten aynı değere sahip bir satırı tekrar UPDATE edersen 'Rows matched: 1, Changed: 0' döner (bu hata değildir)."
        ]
      },
      {
        title: "3. Sıkı Kipte (Strict Mode) MySQL Kısıt & Tür Hata Kodları",
        text:
          "MySQL sıkı kipte hatalı veriyi sessizce kırpıp kaydetmez; tam olarak neyin ihlal edildiğini 4 haneli hata koduyla bildirir:",
        points: [
          "1062: Duplicate entry — PRIMARY KEY veya UNIQUE tekrarı.",
          "1452: Çocuk eklerken/güncellerken olmayan ana kayda başvuru (FK ihlali).",
          "1451: Çocuğu (ödüncü/kopyası) bulunan ana kaydı silmeye çalışmak (FK ihlali).",
          "3819: CHECK kısıtı ihlali (örn. iade_tarihi < odunc_tarihi). Not: İade tarihi NULL ise karşılaştırma UNKNOWN olur ve CHECK satırı REDDETMEZ!",
          "Tür/boyut hataları: 1406 (uzunluk aşımı), 1264 (sayı aralığı aşımı, ör. TINYINT'e 200), 1366 (yanlış tür, ör. INT'e 'yok'), 1292 (geçersiz tarih '2026-02-30')."
        ]
      }
    ],
    codeWalkthrough: [
      "INSERT INTO uye (uye_id, ad, eposta) VALUES (7, 'Deniz', NULL); → Sütun listesiyle güvenli ekleme; gerçek boşluk için tırnaksız NULL.",
      "UPDATE kitap SET yayin_yili = 2025, sayfa_sayisi = 196 WHERE kitap_id = 9; → Çoklu sütun virgülle ayrılır, WHERE tek satırı hedefler.",
      "DELETE FROM odunc WHERE odunc_id = 11; → Önce SELECT * FROM odunc WHERE odunc_id = 11 ile kontrol edilip silinir."
    ],
    examAngles: [
      "Hata kodu eşleştirme (garanti!): 1048 vs 1364, 1452 vs 1451, 1062, 3819, 1406/1264/1366/1292.",
      "Tuzak soruları: 'NULL' metni, tırnaksız tarih (2026-11-16), UPDATE'te AND kullanımı ve 'Sunucu kabul ettiyse veri iş kurallarına tamamen uygundur' (Yanlış, genel kısıtları sunucu bilmez!).",
      "Klasik kod sorusu: Güvenli INSERT + UPDATE + DELETE yazma."
    ]
  },

  "vt-h11": {
    intro:
      "10. haftada var olan tabloların içindeki satırları değiştirdik. 11. haftada ise veritabanı mimarı oluyoruz: sıfırdan veritabanı ve tabloları (DDL: CREATE, ALTER, DROP) kuruyor, her sütun için doğru veri türünü seçiyor, kısıtları adlandırıyor ve bir ana kayıt silindiğinde çocuk satırlara ne olacağını (ON DELETE) belirliyoruz.",
    sections: [
      {
        title: "1. Doğru Veri Türü Seçimi (Ölçüden ve Anlamdan)",
        text:
          "Her rakam dizisi sayı değildir ve her ondalık sayı FLOAT olmamalıdır! Sınavda veri türü seçim gerekçesi çok sorulur:",
        points: [
          "Tam sayılar: En küçük yeten tür seçilir — TINYINT (127'ye kadar, ör. kopya_no), SMALLINT, INT, BIGINT.",
          "Telefon / ISBN / TC Kimlik: Üzerinde toplama-çıkarma yapılmayan etiketler METİNDİR (VARCHAR / CHAR)! Telefonu INT yaparsan 10-11 hanede taşar (1264), BIGINT yaparsan baştaki '0' rakamını siler!",
          "Para / Ceza / Fiyat: Asla FLOAT/DOUBLE değil, tam ondalık hassasiyetli DECIMAL(p, s) kullanılır (ör. DECIMAL(8,2) → en fazla 6 tam + 2 ondalık basamak).",
          "CHAR(n) sabit uzunluklu kodlar (U0001, ISBN-13), VARCHAR(n) değişken uzunluklu metinler (ad, başlık) içindir."
        ]
      },
      {
        title: "2. CREATE TABLE ve Kısıtların Sınırları",
        text:
          "Tablo kurulurken sütunlar, boşluk izni (NOT NULL), varsayılan değer (DEFAULT) ve adlı kısıtlar (CONSTRAINT fk_... / ck_... / uq_...) tanımlanır.",
        points: [
          "Tuzak 1: 'TINYINT, not 0–100 kuralını korur' YANLIŞTIR! TINYINT 120'yi de -5'i de tutar. Veri türü teknik sınırdır; iş kuralını CHECK (notu BETWEEN 0 AND 100) korur.",
          "Tuzak 2: 'CHECK boş (NULL) değeri reddeder' YANLIŞTIR! Koşul NULL ile UNKNOWN döner ve satır geçer; zorunluluk için mutlaka NOT NULL eklenir.",
          "Tuzak 3: PRIMARY KEY kısıtına CONSTRAINT pk_uye adı versen bile MySQL hata iletisinde onu her zaman 'PRIMARY' diye gösterir."
        ]
      },
      {
        title: "3. ON DELETE Kuralları (RESTRICT, CASCADE, SET NULL) ve ALTER/DROP",
        text:
          "Bir yabancı anahtar tanımlanırken ana satır silinirse çocuklara ne olacağı belirlenir:",
        points: [
          "ON DELETE RESTRICT (varsayılan): Çocuğu varken ana satırın silinmesini engeller (ERROR 1451).",
          "ON DELETE CASCADE: Ana satır silinince bağlı çocukları da otomatik siler. TUZAK: 'CASCADE seçiliyse silme her zaman başarılı olur' YANLIŞTIR! Zincirde bir alttaki tablo (ör. odunc → kopya) RESTRICT ise tüm işlem geri alınır!",
          "ON DELETE SET NULL: Ana satır silinince çocuk satır kalır ama FK sütunu NULL olur (FK sütunu NOT NULL ise bu kural kurulamaz!).",
          "DROP TABLE silme sırası eklemenin tam tersidir: Önce çocuk tablolar, sonra ana tablolar silinir."
        ]
      }
    ],
    codeWalkthrough: [
      "CREATE DATABASE kutuphane CHARACTER SET utf8mb4 COLLATE utf8mb4_turkish_ci; → Türkçe harf ve emoji destekli veritabanı.",
      "CONSTRAINT fk_kitap_yay FOREIGN KEY (yayinevi_id) REFERENCES yayinevi(yayinevi_id) ON DELETE RESTRICT → Adlı yabancı anahtar kısıtı.",
      "CONSTRAINT ck_sayfa CHECK (sayfa_sayisi > 0) → Pozitif sayfa kuralı (boş olmasını engellemek için ayrıca NOT NULL gerekir)."
    ],
    examAngles: [
      "Klasik kod sorusu: Verilen varlık/kurallara göre eksiksiz CREATE TABLE (doğru türler + PK + FK + UNIQUE + CHECK + ON DELETE) yazma.",
      "Tür seçimi soruları: Telefon neden VARCHAR? Para neden DECIMAL? TINYINT neden 0-100 kuralını korumaz?",
      "Tuzak: CASCADE zincirde engellenirse ne olur? (Komut bütünüyle geri alınır)."
    ]
  },

  "vt-h12": {
    intro:
      "Normalizasyonla verileri ayrı tablolara (kitap, yayinevi, yazar, kitap_yazar, odunc, uye) böldük. Şimdi rapor alırken bu parçaları tekrar birleştirip anlamlı sonuçlar üretme zamanı! 12. haftada tüm JOIN türlerini, ON unutulursa oluşan Kartezyen patlamayı ve LEFT JOIN'i bozan gizli tuzakları sıfırdan öğreniyoruz.",
    sections: [
      {
        title: "1. INNER JOIN, Takma Ad (Alias) ve İki Büyük Hata (1052 / 1054)",
        text:
          "JOIN iki tablodaki satırları ON koşuluna göre eşleştirir (tabloları kalıcı olarak değiştirmez!). INNER JOIN yalnızca iki tarafta da eşi olan satırları tutar; eşi olmayanları düşürür.",
        points: [
          "ON unutulursa (veya CROSS JOIN yazılırsa) MySQL hata vermez ama m × n satırlık Kartezyen çarpım üretir (8 kitap × 4 yayınevi = 32 anlamsız satır!).",
          "İki tabloda aynı adlı sütun (ör. uye_id) varsa nitelemeden yazmak ERROR 1052 (Column 'uye_id' in field list is ambiguous) verir → doğrusu o.uye_id.",
          "Tabloya takma ad (FROM odunc o) verdiğin anda o sorgunun geri kalanında eski adı (odunc.odunc_id) KULLANILAMAZ → ERROR 1054 (Unknown column)!"
        ]
      },
      {
        title: "2. Ara Tablolu (M:N) Birleştirme, SELF JOIN, NATURAL JOIN & USING",
        text:
          "Kitap ile yazar arasında doğrudan yabancı anahtar yoktur; yol mutlaka kitap → kitap_yazar → yazar şeklinde ara tablodan geçer (2 JOIN). İki sütunlu bileşik anahtarda (kopya: kitap_id, kopya_no) ON içinde İKİ sütun da eşitlenmelidir!",
        points: [
          "SELF JOIN (Öz Birleştirme): Aynı tablo kendine bağlanır (ör. bir kitabın önceki kitabı: kitap k1 LEFT JOIN kitap k2 ON k1.onceki_kitap_id = k2.kitap_id). Takma ad burada ZORUNLUDUR.",
          "NATURAL JOIN (tüm aynı adlı sütunlarda eşitlik) ve USING (uye_id) ortak sütunu sonuçta yalnızca BİR KEZ gösterir."
        ]
      },
      {
        title: "3. LEFT JOIN ve Onu Sessizce Bozan İki Büyük Tuzak!",
        text:
          "Kitabı hiç olmayan yayınevini ya da hiç ödünç almayan üyeyi rapordan kaybetmemek için LEFT JOIN kullanılır: sol tablodaki her satır korunur, sağda eşi yoksa sağ sütunlar NULL gelir.",
        points: [
          "TUZAK 1 (LEFT JOIN + WHERE): Sağ tabloya ait koşulu WHERE'e yazarsan (ör. WHERE k.yayin_yili > 2018), NULL gelen satırlar UNKNOWN alır ve elenir — LEFT JOIN gizlice INNER JOIN'e dönüşür! Sağ tablo koşulu mutlaka ON'a yazılır.",
          "TUZAK 2 (LEFT JOIN + sonraki INNER JOIN): FROM yayinevi y LEFT JOIN kitap k ... yazdıktan sonra k'nın NULL gelen bir sütununa normal INNER JOIN bağlarsan korunan yayınevi yine düşer! Zincirin devamı da LEFT JOIN olmalıdır."
        ]
      }
    ],
    codeWalkthrough: [
      "FROM yayinevi y LEFT JOIN kitap k ON k.yayinevi_id = y.yayinevi_id AND k.yayin_yili > 2018 → Kitabı olmayan veya 2018 sonrası kitabı olmayan yayınevini bile NULL ile korur.",
      "kitap k1 LEFT JOIN kitap k2 ON k1.onceki_kitap_id = k2.kitap_id → Aynı tabloyu iki farklı rol (kitap ve önceki kitap) olarak bağlar."
    ],
    examAngles: [
      "Klasik SQL sorusu: 3 tablolu ara tablolu JOIN veya 0 kayıtları kaybetmeyen LEFT JOIN + ON koşulu yazma.",
      "Hata bulma: Ambiguous column (1052), alias sonrası eski tablo adı (1054), bileşik FK'da tek sütun eşleme ve LEFT JOIN sonrası INNER JOIN tuzağı."
    ]
  },

  "vt-h13": {
    intro:
      "Şimdiye kadar her sorgu satır satır liste döndürdü. Yönetici 'Toplam kaç kitap var, yayınevi başına ortalama sayfa sayısı kaç ve en az 2 kitabı olan yayınevleri hangileri?' diye sorduğunda satırları tek özet değere indirmemiz gerekir. 13. haftada Toplama Fonksiyonları, GROUP BY, HAVING ve SQL'in kutsal yürütme sırasını öğreniyoruz.",
    sections: [
      {
        title: "1. Beş Toplama Fonksiyonu ve NULL Davranışı",
        text:
          "COUNT, SUM, AVG, MIN, MAX fonksiyonları birden çok satırı tek bir değere indirir. Dikkat: Parantez fonksiyon adına bitişik yazılmalıdır — COUNT (*) (boşluklu) ERROR 1064 sözdizimi hatası verir!",
        points: [
          "COUNT(*) tablodaki TÜM satırları (NULL dahil) sayar.",
          "COUNT(sütun), SUM, AVG, MIN, MAX ise NULL değerleri YOK SAYAR! 8 kitabın 1'inde sayfa sayısı NULL ise AVG(sayfa_sayisi) toplamı 8'e değil 7'ye böler!",
          "Farklı değerleri saymak için COUNT(DISTINCT yayinevi_id) kullanılır. Hiç eşleşen satır yoksa COUNT 0, diğerleri (SUM/AVG/MIN/MAX) NULL döner."
        ]
      },
      {
        title: "2. GROUP BY ve ERROR 1140 Kuralı",
        text:
          "GROUP BY satırları aynı değere sahip gruplara ayırır ve her grup için tek bir özet satır üretir. Altın Kural: SELECT listesinde yazılan her sütun YA GROUP BY içinde yer almalı YA DA bir toplama fonksiyonunun içinde olmalıdır!",
        points: [
          "SELECT baslik, COUNT(*) FROM kitap; sorgusu MySQL 8.4'te çalışmaz → ERROR 1140! Çünkü 8 satır tek satıra indiğinde hangi başlığın yazılacağı belirsizdir.",
          "LEFT JOIN + GROUP BY yaparken kitabı olmayan yayınevini 0 saymak için COUNT(*) DEĞİL, sağ tablonun sütunuyla COUNT(k.kitap_id) yazılır! (COUNT(*) NULL satırı bile 1 sayar!)"
        ]
      },
      {
        title: "3. WHERE vs HAVING ve SQL'in 7 Adımlı Yürütme Sırası",
        text:
          "SQL sorgusu yazıldığı sırada çalışmaz! Gerçek yürütme sırası: 1. FROM/JOIN → 2. WHERE → 3. GROUP BY → 4. HAVING → 5. SELECT → 6. ORDER BY → 7. LIMIT.",
        points: [
          "WHERE gruplamadan ÖNCE satırları süzer; o aşamada henüz grup olmadığı için WHERE COUNT(*) >= 2 yazmak ERROR 1111 (Invalid use of group function) verir!",
          "HAVING gruplamadan SONRA grupları süzer; içinde yalnız GROUP BY sütunları ve toplama fonksiyonları kullanılabilir (düz satır sütunu HAVING sayfa_sayisi > 250 yazılmaz!).",
          "SELECT takma adları (AS toplam) 5. adımda doğar: WHERE'de kullanılamaz (ERROR 1054), ama 6. adımdaki ORDER BY'da kullanılabilir!"
        ]
      }
    ],
    codeWalkthrough: [
      "SELECT y.yayinevi_adi, COUNT(k.kitap_id) AS kitap_sayisi → Sağ tablo sütunu sayıldığı için boş yayınevi 0 gelir.",
      "FROM yayinevi y LEFT JOIN kitap k ON k.yayinevi_id = y.yayinevi_id → Önce tüm yayınevlerini bağlar.",
      "GROUP BY y.yayinevi_id, y.yayinevi_adi → Yayınevine göre gruplar (ERROR 1140'ı önler).",
      "HAVING COUNT(k.kitap_id) >= 2 → Gruplardan yalnız en az 2 kitabı olanları bırakır."
    ],
    examAngles: [
      "Klasik SQL sorusu: WHERE + GROUP BY + HAVING + ORDER BY + LIMIT tam zincirli veya LEFT JOIN + COUNT(k.id) ile 0'lı gruplama sorgusu.",
      "Sayısal tuzak: 8 satırdan 1'i NULL iken COUNT(*), COUNT(sayfa) ve AVG(sayfa) kaç çıkar?",
      "Hata kodları: ERROR 1111 (WHERE'de aggregate), ERROR 1140 (GROUP BY'sız düz sütun), ERROR 1064 (COUNT (*) boşluğu)."
    ]
  },

  "vt-h14": {
    intro:
      "Son haftada tek bir SELECT'in yetmediği ileri sorgulara geçiyoruz: bir sorgunun sonucunu başka bir sorgunun içine koymak (Alt Sorgular), iki sorgunun sonuçlarını küme gibi birleştirmek/kesiştirmek (UNION, INTERSECT, EXCEPT), karmaşık sorguları sanal tablo gibi saklamak (VIEW) ve kullanıcılara sadece ihtiyacı kadar yetki vermek (GRANT/REVOKE).",
    sections: [
      {
        title: "1. Alt Sorgular (Subqueries) ve NOT IN vs NOT EXISTS Tuzağı",
        text:
          "Ortalamadan kalın kitapları bulmak için önce ortalamayı hesaplayan bir alt sorgu yazılır: WHERE sayfa_sayisi > (SELECT AVG(sayfa_sayisi) FROM kitap). Skaler alt sorgu tam 1 satır ve 1 sütun döndürmelidir:",
        points: [
          "Tek değer beklenen (=, >) alt sorgu 1'den fazla SATIR döndürürse → ERROR 1242!",
          "Tek sütun beklenen (IN) alt sorgu 1'den fazla SÜTUN döndürürse → ERROR 1241!",
          "Hocanın en sevdiği NULL tuzağı: Alt sorgunun döndürdüğü listede tek bir NULL bile varsa WHERE x NOT IN (SELECT ...) TÜM SATIRLARDA UNKNOWN olur ve sonuç BOMBOŞ döner! Çözüm her zaman NULL'dan etkilenmeyen ilişkili WHERE NOT EXISTS (SELECT 1 FROM ... WHERE ...) yapısıdır!"
        ]
      },
      {
        title: "2. Küme İşlemleri: UNION, UNION ALL, INTERSECT, EXCEPT",
        text:
          "İki ayrı SELECT sonucunu alt alta birleştirmek veya kıyaslamak için kullanılır (iki sorgunun sütun sayısı aynı olmalıdır):",
        points: [
          "UNION: İki sonucu birleştirir ve yinelenen satırları ELER. UNION ALL tekrarları elemeden hepsini tutar.",
          "INTERSECT (Kesişim): İki sorgunun ikisinde birden bulunan ortak satırları verir (ör. hem Eylül'de hem Ekim'de ödünç alan üyeler! Tek SELECT içinde WHERE ay=9 AND ay=10 boş döner çünkü bir satır aynı anda iki ayda olamaz!).",
          "EXCEPT (Fark): İlk sorguda olup ikincide olmayanları getirir."
        ]
      },
      {
        title: "3. Görünüm (CREATE VIEW) ve En Az Yetki (GRANT / REVOKE)",
        text:
          "CREATE VIEW v_acik_odunc AS SELECT ... komutu veriyi kopyalamaz; sadece sorgunun adını ve tanımını saklar. Her okunduğunda alttaki güncel tablolardan veri gelir.",
        points: [
          "Görünüm üzerinden UPDATE yapılırsa değişen şey görünüm değil, alttaki TABAN TABLODUR! Ancak birden çok tabloyu birleştiren (JOIN) bir görünümden DELETE yapmak yasaktır → ERROR 1395!",
          "Yetkilendirme (DCL): Kullanıcıya tüm veritabanını vermek yerine 'en az yetki' ilkesiyle yalnız bir görünümde okuma yetkisi verilir: GRANT SELECT ON kutuphane.v_acik_odunc TO 'raporcu'@'localhost'; · Geri alma: REVOKE · Kontrol: SHOW GRANTS FOR ..."
        ]
      }
    ],
    codeWalkthrough: [
      "WHERE NOT EXISTS (SELECT 1 FROM odunc o WHERE o.uye_id = u.uye_id) → NULL tuzaksız 'hiç ödünç almayan üyeler' sorgusu.",
      "CREATE VIEW v_acik AS SELECT ... → Veriyi kopyalamayan kayıtlı sorgu görünümü.",
      "GRANT SELECT ON db.v_acik TO 'raporcu'@'localhost'; → Sadece okuma yetkisi tanımlar."
    ],
    examAngles: [
      "Klasik SQL sorusu: NOT EXISTS ile ilişkili alt sorgu, INTERSECT ile kesişim sorgusu veya CREATE VIEW + GRANT SELECT yazma.",
      "Hata kodları: ERROR 1242 (>1 satır), ERROR 1241 (>1 sütun), ERROR 1395 (JOIN görünümünden DELETE).",
      "Tuzak: NOT IN neden NULL görünce boş döner? WHERE ay=9 AND ay=10 neden boş döner?"
    ]
  },

  "vt-h7-9": {
    intro:
      "Vize sonrası sorguların hepsi 7–9. haftalardaki 3 çekirdek temelin üstünde durur: Normalizasyon (1NF/2NF/3NF), Tarih/LIKE/CASE ifadeleri ve SQL'in Üç Değerli Mantığı (TRUE / FALSE / UNKNOWN).",
    sections: [
      {
        title: "1. Normalizasyon: 1NF, 2NF, 3NF ve Ayrıştırma",
        text:
          "Aynı olguyu birden çok yerde tutmak (artıklık) güncelleme, ekleme ve silme anomalilerine yol açar. (Not: Yabancı anahtar/başvuru sütununun tekrarı artıklık DEĞİLDİR!)",
        points: [
          "1NF: Her hücre atomik (tek, bölünmez) değer taşır; yazar1, yazar2 gibi tekrarlı sütun grubu yoktur. (Tuzak: 1NF satır tekrarını azaltmak zorunda değildir, sadece hücreyi düzeltir!)",
          "2NF: 1NF + kısmi bağımlılık yok (bileşik anahtarın yalnız bir parçasına bağlı sütun olmayacak). Tek sütunlu anahtara sahip 1NF tablo OTOMATİK 2NF'tedir — ama 3NF garantili DEĞİLDİR!",
          "3NF: 2NF + geçişli bağımlılık yok (anahtar dışı bir sütun başka bir anahtar dışı sütunu belirlemeyecek)."
        ]
      },
      {
        title: "2. LIKE Jokerleri, Tarih Fonksiyonları ve NULL Üç Değerli Mantığı",
        text:
          "Metin kalıbı ararken '=' değil LIKE kullanılır (% sıfır veya çok karakter, _ tam 1 karakter; ör. '____@%' yalnız 4 harfli kullanıcı adlarını yakalar).",
        points: [
          "Tarihe +14 eklenmez (20260920 + 14 = 20260934 bozuk sayı çıkar!); DATE_ADD(tarih, INTERVAL 14 DAY) ve DATEDIFF(b, a) kullanılır.",
          "NULL 'bilinmiyor' demektir: WHERE iade_tarihi = NULL her satırda UNKNOWN döndürür ve sonuç boş çıkar! Doğrusu IS NULL / IS NOT NULL.",
          "SELECT baslik yayin_yili FROM kitap; virgül unutulursa hata vermez — yayin_yili, baslik sütununun takma adı olur!"
        ]
      }
    ],
    codeWalkthrough: [
      "WHERE eposta LIKE '____@%' → Tam 4 karakter + @ ile başlayan e-postaları bulur.",
      "DATE_ADD(odunc_tarihi, INTERVAL 14 DAY) → Güvenli 14 gün sonrası hesabı."
    ],
    examAngles: [
      "Tuzaklar: Tek sütunlu anahtar 3NF garantisi mi? (Hayır, yalnız 2NF!), = NULL neden boş döner?, odunc_tarihi + 14 ne üretir?"
    ]
  },

  // =========================================================================
  // PYTHON PROGRAMLAMA (PyhtonGiris.zip — 38 DOSYA) — 5 MODÜL
  // =========================================================================
  "py-m1": {
    intro:
      "Python finali hocanın derste yazdığı PyhtonGiris.zip içindeki 38 gerçek dosyadan test (çoktan seçmeli) olarak gelecek. İlk modülde listeleri, döngülerdeki break/continue farkını, varsayılan parametreli fonksiyonları, tek satırlık lambda'yı, modül import biçimlerini ve class/self yapısını netleştiriyoruz.",
    sections: [
      {
        title: "1. Liste Metotları ve range() Sınır Kuralı",
        text:
          "Python listelerinde en sık karıştırılan iki ikili: ekleme (append vs insert) ve silme (remove vs pop).",
        points: [
          "liste.append(x) sona ekler; liste.insert(1, x) 1. indekse araya ekler.",
          "liste.remove('Ankara') DEĞERE göre siler; liste.pop(0) İNDİSE göre siler (argümansız pop() son elemanı atar).",
          "range(1, sayi + 1): Python'da bitiş değeri ASLA dahil değildir! range(1, 6) → 1, 2, 3, 4, 5 üretir.",
          "Döngü kontrolü: break döngüyü anında tamamen bitirir (AsalKontrol.py'de bölen bulununca); continue ise yalnız o turu atlayıp sonraki tura geçer."
        ]
      },
      {
        title: "2. Fonksiyonlar, Lambda, Modül Import ve Sınıf (class.py)",
        text:
          "Fonksiyonlarda varsayılan parametre (def selam(isim='Ziyaretçi'):) argüman verilmediğinde devreye girer. Tek satırlık isimsiz fonksiyonlar için lambda kullanılır: kare = lambda a: a * a.",
        points: [
          "Modül içe aktarma (HesapMak.py): from kaynak import hesapla as hs → kaynak.py dosyasındaki hesapla fonksiyonunu hs takma adıyla çağırır.",
          "Sınıf (class.py): __init__(self, ...) kurucu metottur; nesne oluşturulurken otomatik çalışır. Tüm sınıf metotlarının ilk parametresi self olmak zorundadır."
        ]
      }
    ],
    codeWalkthrough: [
      "def selam(isim='Ziyaretçi'): → Argümansız selam() çağrısında 'Ziyaretçi' kullanılır.",
      "from kaynak import hesapla as hs → Tek fonksiyonu takma adla içe aktarır.",
      "for i in range(2, sayi): if sayi % i == 0: ... break → İlk bölende döngüden çıkar."
    ],
    examAngles: [
      "Test soruları: insert vs append, pop vs remove, range(1, 10) kaç sayı üretir, break vs continue çıktısı, from ... import ... as ... söz dizimi."
    ]
  },

  "py-m2": {
    intro:
      "Bu modül dersteki temelDosya.py, dosyaOkuma.py, dosyaYazma.py ve dosyaSilme.py dosyalarını kapsar. Özellikle dosya açma kipleri ('r', 'w', 'a', 'x') ve dosya imlecinin (cursor) okuma sonrası sona gitmesi test sınavının en garanti sorularıdır.",
    sections: [
      {
        title: "1. Dosya Açma Kipleri: 'r', 'w', 'a', 'x'",
        text:
          "open('dosya.txt', kip) çağrısında tek bir harf dosyanın içindeki verinin korunup korunmayacağını belirler:",
        points: [
          "'r' (read): Yalnız okuma (varsayılan kip). Dosya yoksa hata verir.",
          "'w' (write): Üzerine yazma — dosya yoksa oluşturur, VARSA ESKİ İÇERİĞİN TAMAMINI SİLER!",
          "'a' (append): Sona ekleme — eski içeriği korur, dosyanın sonuna yeni veri ekler.",
          "'x' (create): Yeni dosya oluşturur; dosya zaten varsa hata fırlatır."
        ]
      },
      {
        title: "2. Okuma İmleci Tuzağı ve os Modülüyle Silme",
        text:
          "f.read() tüm dosyayı okuyup dosya imlecini EN SONA taşır. Hemen ardından for l in f: print(l) yazarsan imleç sonda olduğu için hiçbir şey yazdırmaz! İş bitince f.close() çağrılır.",
        points: [
          "Dosya silmeden önce os.path.exists('dosya.txt') ile varlığı denetlenir; dosya yoksa os.remove() FileNotFoundError fırlatır.",
          "Dosya silmek için os.remove('dosya.txt'), boş klasör (dizin) silmek için os.rmdir('klasor') kullanılır!"
        ]
      }
    ],
    codeWalkthrough: [
      "f = open('ogrenciler.txt', 'a') → Eski veriyi silmeden sona ekleme kipinde açar.",
      "f.read() vs f.readline() → read() tamamını, readline() tek satırı okur.",
      "if os.path.exists('a.txt'): os.remove('a.txt') → Güvenli dosya silme."
    ],
    examAngles: [
      "Test soruları: 'w' ile 'a' farkı, f.read() sonrası döngünün neden boş döndüğü, os.remove() vs os.rmdir() farkı."
    ]
  },

  "py-m3": {
    intro:
      "Dersteki tryExcept.py ve tryExcept2.py dosyaları hata yakalamayı işler. Programın beklenmeyen girdide çökmesini engellemek için try / except / finally blokları ve hata türünü gösteren sys.exc_info()[0] sınavda kesin çıkar.",
    sections: [
      {
        title: "1. Özel ve Genel except Blokları + finally",
        text:
          "Hata çıkma ihtimali olan kod try içine, hata çıkınca çalışacak kurtarma kodu except içine yazılır.",
        points: [
          "int('engin') sayıya çevrilemediği için ValueError; 10 / 0 ise ZeroDivisionError fırlatır.",
          "Önce özel except blokları (except ValueError:, except ZeroDivisionError:), en sona genel except: yazılır.",
          "finally: bloğu hata oluşsa da oluşmasa da HER ZAMAN çalışır (dosya veya bağlantı kapatmak için idealdir)."
        ]
      },
      {
        title: "2. sys.exc_info()[0] ile Bilinmeyen Hatanın Türünü Yazdırmak",
        text:
          "tryExcept2.py örneğinde import sys eklenip genel except: içinde sys.exc_info()[0] yazdırılmıştır — bu ifade o an yakalanan istisnanın sınıf/tür bilgisini döndürür."
      }
    ],
    codeWalkthrough: [
      "except (ValueError, ZeroDivisionError): → Birden çok hata türünü tek except bloğunda yakalama.",
      "sys.exc_info()[0] → Yakalanan istisnanın türünü verir.",
      "finally: → Her koşulda çalışan kapanış bloğu."
    ],
    examAngles: [
      "Test soruları: ValueError vs ZeroDivisionError, sys.exc_info()[0] ne döndürür, finally ne zaman çalışır?"
    ]
  },

  "py-m4": {
    intro:
      "PyhtonGiris.zip içindeki vtBaglan.py, vtEkleme.py, vtGuncelleme.py, vtSilme.py, vtLikeKomut.py ve vtJoin.py dosyaları Python'un yerleşik sqlite3 modülüyle Chinook veritabanı (customers, albums, artists) üzerinde CRUD ve sorgu işlemlerini gösterir.",
    sections: [
      {
        title: "1. Bağlantı, execute() ve Değişikliklerde commit() Zorunluluğu",
        text:
          "import sqlite3 sonrası baglanti = sqlite3.connect('chinook.db') ile veritabanına bağlanılır. SQL komutları baglanti.execute('...') ile çalıştırılır.",
        points: [
          "EN KRİTİK KURAL: SELECT okurken commit() gerekmez; ama INSERT, UPDATE veya DELETE çalıştırdıktan sonra baglanti.commit() çağırmazsan değişiklik diske KAYDOLMAZ!",
          "Döngüde satır okuma (for row in sorgu:): Her satır tuple (demet) olarak gelir; 1. sütun row[0], 2. sütun row[1] şeklinde 0-tabanlı indeksle okunur.",
          "İş bitince baglanti.close() ile bağlantı kapatılır."
        ]
      },
      {
        title: "2. Derste Kullanılan SQL Kalıpları (LIKE ve INNER JOIN)",
        text:
          "vtLikeKomut.py'de WHERE city LIKE 'b%' (b harfiyle başlayan şehirler), vtJoin.py'de ise FROM albums INNER JOIN artists ON artists.ArtistID = albums.ArtistID kalıbı kullanılmıştır."
      }
    ],
    codeWalkthrough: [
      "baglanti = sqlite3.connect('chinook.db') → SQLite dosyasına bağlanır.",
      "baglanti.execute(\"DELETE FROM customers WHERE city='Ankara'\") → Silme komutunu çalıştırır.",
      "baglanti.commit() → Değişikliği veritabanına kalıcı olarak onaylar!"
    ],
    examAngles: [
      "Test soruları: Hangi işlemlerde commit() şarttır?, row[1] kaçıncı sütundur?, LIKE 'b%' ne getirir?, INNER JOIN ... ON kalıbı."
    ]
  },

  "py-m5": {
    intro:
      "Son 8 dosya (numpyGiris.py ve np1.py – np7.py) tamamen NumPy kütüphanesi üzerinedir ve test sınavında en çok soru getiren kısımdır! Standart Python listeleri ile NumPy dizileri arasındaki vektörel farkı, 2B dilimlemeyi ve istatistik fonksiyonlarını net bilirsen buradan tam puan alırsın.",
    sections: [
      {
        title: "1. Dizi Oluşturma ve 4 Temel Özellik (ndim, shape, size, dtype)",
        text:
          "import numpy as np sonrası np.array([...]) veya np.arange(15).reshape(3, 5) ile diziler kurulur.",
        points: [
          "a.ndim → Boyut sayısı (1B için 1, 2B matris için 2).",
          "a.shape → (satır, sütun) demeti. Tek boyutlu np.arange(10) için shape (10,) döner!",
          "a.size → Toplam eleman sayısı (2 satır × 5 sütun = 10).",
          "a.dtype → Elemanların veri tipi (int64, float64 vb.)."
        ]
      },
      {
        title: "2. Vektörel İşlemler, Koşullu Filtreleme ve İstatistikler",
        text:
          "Python listesinde liste + 5 hata verir ama NumPy'da notlar + 5 her elemana ayrı ayrı 5 ekler! ([60, 75] + 5 → [65, 80]).",
        points: [
          "İstatistikler (np7.py): np.mean() (ortalama), np.median() (medyan), np.std() (standart sapma), np.max(), np.min().",
          "BÜYÜK TUZAK: np.max(notlar) en büyük DEĞERİ verir; np.argmax(notlar) ve np.argmin(notlar) ise o değerin İNDİSİNİ (sıra numarasını) döndürür!",
          "Maske / Filtre: notlar[notlar >= 50] koşula uyan elemanları yeni dizi olarak verir; np.sum(notlar >= 50) ise True=1 saydığı için koşula uyanların ADEDİNİ verir!"
        ]
      },
      {
        title: "3. 1B ve 2B Dilimleme (Slicing — [satır, sütun] Sırası!)",
        text:
          "1 boyutlu dizide d[-1] son elemanı, d[:3] ilk 3 elemanı, d[3:6] 3,4,5. indisleri (6 hariç!), d[::-1] dizinin TERSİNİ verir.",
        points: [
          "2 boyutlu matriste (np5.py — sicaklik) sıra DAİMA [satır, sütun]'dur!",
          "sicaklik[0, :] → 0. SATIRIN tamamı (ilk gün) · sicaklik[:, 0] → 0. SÜTUNUN tamamı (sabahlar) · sicaklik[:, 1] → 1. sütunun tamamı (akşamlar)."
        ]
      }
    ],
    codeWalkthrough: [
      "a = np.arange(15).reshape(3, 5) → 0..14 arası 15 sayıyı 3 satır 5 sütun matrise çevirir.",
      "np.sum(notlar >= 50) → 50 ve üstü notların kaç tane olduğunu sayar.",
      "np.argmax(notlar) → En yüksek notun değerini değil, bulunduğu İNDİSİ döndürür.",
      "sicaklik[:, 1] → Tüm satırların 1. indeksli (ikinci) sütununu seçer."
    ],
    examAngles: [
      "Çıktı/Test soruları: shape/ndim/size değerleri, notlar + 5 sonucu, sayilar[3:6] ve [::-1], argmax vs max farkı, 2B dizide [0, :] vs [:, 0]!"
    ]
  }
});
