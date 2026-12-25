// Ekstra soru bankası, Kod Çıktısı / Boşluk Doldurma Labı ve Sınav Sabahı Kopya Kağıdı Atlası
// Doğrudan hocanın sunum PDF'leri (IP2, OOP I, VT I) ve PyhtonGiris.zip baz alınarak genişletilmiştir.

window.STUDY_EXTRA = {
  // Her derse eklenen ekstra quiz soruları (+15'er = +60 soru -> toplam 106 çoktan seçmeli soru!)
  quizzes: {
    ip2: [
      { id: "ip2-q13", week: "H8", isFinal: true, q: "Route::resource('events', EventController::class) kaç adet standart rota üretir?", opts: ["4", "5", "7", "10"], ans: 2, exp: "Web resource rotası 7 rota üretir (index, create, store, show, edit, update, destroy). API için apiResource create/edit olmadığı için 5 rota üretir." },
      { id: "ip2-q14", week: "H8", isFinal: true, q: "'description' => 'nullable|string|max:500' kuralında kullanıcı açıklamayı boş bırakırsa ne olur?", opts: ["max:500 hatası verir", "string hatası verir", "Geçer; nullable boş değeri kabul edip diğer kuralları atlar", "500 hatası verir"], ans: 2, exp: "nullable alanı boş bırakıldığında sonraki string ve max kuralları işletilmez." },
      { id: "ip2-q15", week: "H8", isFinal: true, q: "'title' => 'required|string|max:100' ve 'capacity' => 'required|integer|max:100' kurallarında max:100 neyi ölçer?", opts: ["İkisinde de karakter sayısını", "İkisinde de sayısal değeri", "title'da karakter uzunluğunu, capacity'de sayısal üst sınırı", "İkisinde de bayt boyutunu"], ans: 2, exp: "Laravel integer kuralı varsa sayısal değeri, yoksa metin karakter uzunluğunu ölçer." },
      { id: "ip2-q16", week: "H8", isFinal: true, q: "Laravel'de doğrulama hatalarının Türkçe özel iletisinde anahtar hangi biçimde yazılır?", opts: ["kural.alan (ör. min.capacity)", "alan.kural (ör. capacity.min)", "alan_kural (ör. capacity_min)", "error.capacity"], ans: 1, exp: "Özel doğrulama iletilerinde anahtar alan.kural (örn. 'capacity.min' => '...') şeklinde yazılır." },
      { id: "ip2-q17", week: "H9", isFinal: true, q: "İçinde 12 kayıt bulunan events tablosuna NOT NULL ve varsayılan değersiz category_id ekleyen bir migration çalıştırılırsa ne olur?", opts: ["Eski satırlara otomatik 0 yazar", "Migration hata verip yarıda kalır (Cannot add a NOT NULL column with default value NULL)", "Eski satırları siler", "Sütunu nullable yapar"], ans: 1, exp: "Dolu tabloya varsayılansız NOT NULL sütun eklenemez; geliştirme ortamında seeder güncellenip migrate:fresh --seed yapılır." },
      { id: "ip2-q18", week: "H9", isFinal: true, q: "Event ve User arasındaki çoka-çok (belongsToMany) ilişkide katılımcı eklemek ve çıkarmak için hangi metotlar kullanılır?", opts: ["push() ve pop()", "attach() ve detach()", "link() ve unlink()", "add() ve remove()"], ans: 1, exp: "Ara tabloya (event_user) satır eklemek attach($userId), silmek detach($userId) ile yapılır." },
      { id: "ip2-q19", week: "H10", isFinal: true, q: "Laravel'de giriş yapmış bir kullanıcının /login sayfasına gitmesini engelleyen hazır middleware hangisidir?", opts: ["auth", "guest", "throttle", "verified"], ans: 1, exp: "auth misafiri /login'e, guest ise zaten giriş yapmış kullanıcıyı ana sayfaya (302) yönlendirir." },
      { id: "ip2-q20", week: "H10", isFinal: true, q: "Yeni etkinlik kaydederken user_id (sahip) nereden alınmalıdır?", opts: ["Formdaki <input type='hidden' name='user_id'> alanından", "URL sorgu parametresinden", "Sunucudaki oturumdan (Auth::id() / $request->user()->id)", "Tarayıcı localStorage'ından"], ans: 2, exp: "Formdaki gizli alan F12 ile değiştirilebilir; sahip bilgisi daima sunucudaki oturumdan alınır." },
      { id: "ip2-q21", week: "H11", isFinal: true, q: "API Resource ile tek kayıt döndürülürken loadCount('participants') çağrılmazsa JSON çıktısında participants_count ne olur?", opts: ["500 hatası verir", "0 döner", "Hata vermez, null döner", "Sorguyu kendisi çalıştırıp gerçek sayıyı yazar"], ans: 2, exp: "Sunum notu: loadCount yoksa hata çıkmaz, \"participants_count\": null görünür." },
      { id: "ip2-q22", week: "H11", isFinal: true, q: "Canlı (production) sunucuda .env içinde APP_DEBUG=false yapılmasının temel nedeni nedir?", opts: ["Uygulamayı hızlandırmak", "Hata yanıtlarında dosya yolları, kod ve yapılandırma ayrıntılarının dışarı sızmasını önlemek", "Log kaydını kapatmak", "JSON yanıtlarını kapatmak"], ans: 1, exp: "APP_DEBUG=false ayrıntılı hata izini kullanıcıdan gizler; geliştirici ayrıntıyı laravel.log dosyasından okur." },
      { id: "ip2-q23", week: "H11", isFinal: true, q: "API rotasında GET /api/events?q=olmayanbirsey isteği hiç kayıt bulamazsa hangi durum kodu ve veri döner?", opts: ["404 ve null", "500 ve error", "200 ve \"data\": []", "204 ve boş gövde"], ans: 2, exp: "Boş liste hata değildir; 200 OK ile boş data dizisi döner." },
      { id: "ip2-q24", week: "H12", isFinal: true, q: "JavaScript'te '20' + 5 ve Number('20') + 5 sonuçları sırasıyla nedir?", opts: ["25 ve 25", "'205' ve 25", "NaN ve 25", "'205' ve '205'"], ans: 1, exp: "+ işleci bir taraf metin ise birleştirme yapar ('205'). Aritmetik toplam için önce Number() çevrimi yapılır." },
      { id: "ip2-q25", week: "H12", isFinal: true, q: "JavaScript'te bir if { const msg = 'ok'; } bloğunun DIŞINDA console.log(msg) çağrılırsa ne olur?", opts: ["'ok' yazar", "undefined yazar", "ReferenceError: msg is not defined fırlatır", "null yazar"], ans: 2, exp: "PHP'den farklı olarak JS'de let ve const blok kapsamlıdır ({ } dışında yaşayamaz)." },
      { id: "ip2-q26", week: "H13", isFinal: true, q: "document.createElement('li') ile oluşturulan ve textContent atanan öğe ekranda neden görünmez?", opts: ["innerHTML kullanılmadığı için", "DOM ağacına append() ile eklenmediği için", "CSS sınıfı verilmediği için", "sayfa yenilenmediği için"], ans: 1, exp: "Oluşturulan DOM öğesi ağaca (list.append(row)) eklenmeden sayfada görünmez." },
      { id: "ip2-q27", week: "H14", isFinal: true, q: "fetch() çağrısında kullanıcıdan alınan arama metnini URL'ye güvenle eklemek için hangisi kullanılır?", opts: ["'?q=' + input.value", "new URLSearchParams({ q: input.value })", "JSON.stringify(input.value)", "btoa(input.value)"], ans: 1, exp: "URLSearchParams özel karakterleri (&, =, Türkçe harfler) güvenle kodlayarak adresin bozulmasını engeller." }
    ],
    oop1: [
      { id: "oop-q13", week: "H8", isFinal: true, q: "ArrayList<Urun> listesinde 4 eleman varken urunler.get(4) çağrılırsa ne olur?", opts: ["null döner", "Son elemanı döner", "IndexOutOfBoundsException fırlatır", "Derleme hatası verir"], ans: 2, exp: "İndisler 0..3 arasıdır; 4 geçersizdir ve çalışırken IndexOutOfBoundsException fırlatır." },
      { id: "oop-q14", week: "H8", isFinal: true, q: "Java'da sabit ve sınırlı seçenekler (ör. KART, HAVALE, NAKIT) için String yerine enum kullanmanın en büyük avantajı nedir?", opts: ["Daha az bellek harcar", "Geçersiz değerler daha derleme zamanında yakalanır", "Sadece for döngüsünde kullanılabilir", "Otomatik veritabanına kaydolur"], ans: 1, exp: "enum ile geçersiz bir seçenek yazıldığında program derlenmez; ayrıca == ve switch ile güvenle kullanılır." },
      { id: "oop-q15", week: "H9", isFinal: true, q: "Musteri ve Urun sınıflarının ikisinde de kod ve ad alanları vardır. Musteri extends Urun yapmak neden yanlıştır?", opts: ["Java iki sınıf arası kalıtımı desteklemez", "'Müşteri bir Üründür' (is-a) sınamasını geçmez; ortak alan tek başına kalıtım gerekçesi değildir", "kod alanı private olduğu için", "Sadece 3 alan ortak olunca kalıtım yapılır"], ans: 1, exp: "Kalıtım 'bir ...dır' sınamasıyla doğrulanır. Sadece benzer alanlar kalıtım sebebi değildir." },
      { id: "oop-q16", week: "H9", isFinal: true, q: "Farklı bir paketteki alt sınıf, üst sınıftaki protected bir örnek alana hangi referans üzerinden erişebilir?", opts: ["Üst sınıf türünden herhangi bir referansla", "Yalnızca kendi alt sınıf türünden (this veya kendi türü) referansla", "Hiçbir şekilde erişemez", "Sadece static metot içinden"], ans: 1, exp: "Sunum H9 kuralı: Başka paketteki alt sınıf, protected örnek üyeye yalnız kendi türünden referansla erişebilir; üst tür parametresiyle erişemez!" },
      { id: "oop-q17", week: "H10", isFinal: true, q: "Soyut (abstract) metot içeren bir sınıf için aşağıdakilerden hangisi ZORUNLUDUR?", opts: ["Sınıf da abstract bildirilir ve kendisinden new ile nesne oluşturulamaz", "Sınıf final olmalıdır", "Tüm alanları static olmalıdır", "Kurucusu olamaz"], ans: 0, exp: "Tek bir abstract metodu olan sınıf mutlaka abstract olmalıdır; new ile nesne üretilemez ama kurucusu olabilir!" },
      { id: "oop-q18", week: "H10", isFinal: true, q: "Kardeş iki sınıf olan FizikselUrun ve DijitalUrun arasında (DijitalUrun) fizikselNesne dönüşümü yazılırsa ne olur?", opts: ["Çalışırken ClassCastException verir", "Hiç derlenmez (derleme zamanı hatası)", "null döner", "Sadece ortak alanlar kopyalanır"], ans: 1, exp: "Üst-alt arası yanlış dönüşüm çalışırken ClassCastException verir; ama kardeş türler arası dönüşüm HİÇ DERLENMEZ." },
      { id: "oop-q19", week: "H11", isFinal: true, q: "Kasa sınıfının KartOdeme yerine Odeme arayüzüne bağımlı olması hangi prensibe örnektir?", opts: ["Arayüz türüyle programlama (Program to an interface) ve OCP", "Kalıtım zinciri", "Sihirli sayı", "Yordamsal programlama"], ans: 0, exp: "Kasa yalnız Odeme arayüzünü bilir; yeni bir ödeme türü (QrOdeme) eklendiğinde Kasa sınıfı hiç değişmez." },
      { id: "oop-q20", week: "H11", isFinal: true, q: "Bir arayüzün 'sözleşmesi' (contract) neleri kapsar?", opts: ["Yalnızca metot adını", "Metodun birimini (ör. kuruş), geçerli girdisini, dönüş değerinin anlamını ve ret durumunda yan etki olmamasını", "Yalnızca değişken isimlerini", "Dosya adını"], ans: 1, exp: "Sunum H11: Sözleşme uygulayanla kullanan arasındaki anlaşmadır (birim, geçerli girdi, dönüş anlamı, ret hiçbir şeyi değiştirmez)." },
      { id: "oop-q21", week: "H12", isFinal: true, q: "Files.newBufferedReader ile satır satır okuyan br.readLine() dosya sonuna gelince ne döndürür?", opts: ["Boş metin \"\"", "EOFException fırlatır", "null döndürür", "-1 döndürür"], ans: 2, exp: "BufferedReader.readLine() dosya bittiğinde null döndürür; döngü while ((satir = br.readLine()) != null) kurulur." },
      { id: "oop-q22", week: "H12", isFinal: true, q: "Bir iş kuralı ihlalinde (ör. yetersiz stok) boolean false döndürmek yerine özel denetlenen istisna fırlatmanın avantajı nedir?", opts: ["Daha hızlı çalışır", "Neden reddedildiğini taşır ve çağıranın sonucu sessizce göz ardı etmesini derleyici engeller", "try-catch yazmaya gerek kalmaz", "Bellek kullanmaz"], ans: 1, exp: "Sunum H12: false sessizce unutulabilir; denetlenen istisna hem sebebi taşır hem derleyici karşılanmasını zorlar." },
      { id: "oop-q23", week: "H13", isFinal: true, q: "n elemanlı bir listede iç içe iki döngüyle tüm çiftleri karşılaştırarak tekrar aramanın işlem sayısı formülü nedir?", opts: ["n", "2n", "n(n - 1) / 2", "log n"], ans: 2, exp: "Sunum H13: Doğrusal arama en kötü n, iç içe çift karşılaştırması n(n - 1) / 2 işlem yapar." },
      { id: "oop-q24", week: "H13", isFinal: true, q: "Dosyadan katalog yüklerken 'bütün ya da hiç' (all-or-nothing) yaklaşımı ne demektir?", opts: ["Hatalı satırı atlayıp kalanları yüklemek", "Tek bir bozuk satır bile varsa hiçbir ürünü eklemeyip tüm hataları satır satır bildirmek", "Dosya yoksa hata verip çökmek", "Sadece ilk satırı okumak"], ans: 1, exp: "Sunum H13: Bozuk dosyada kısmi yükleme tutarsızlık yaratır; ya hepsi temiz yüklenir ya hiçbiri." },
      { id: "oop-q25", week: "H13", isFinal: true, q: "Aynı Urun nesnesi hem bir ArrayList'te hem bir HashMap'te tutuluyor ve listeden stoğu azaltılırsa haritadaki nesneye ne olur?", opts: ["Haritadaki eski stokta kalır", "İkisi aynı nesne referansını gösterdiği için haritadaki de güncellenmiş görünür", "HashMap hata verir", "Nesne otomatik silinir"], ans: 1, exp: "Java'da koleksiyonlar nesnenin kopyasını değil referansını tutar; listedeki ve haritadaki aynı nesnedir." },
      { id: "oop-q26", week: "H14", isFinal: true, q: "Kod kokusu (code smell) için hangisi DOĞRUDUR?", opts: ["Programın çökmesine yol açan bir çalışma zamanı hatasıdır", "Derleme hatasıdır", "Doğru çalışan programda okumayı ve değiştirmeyi zorlaştıran tasarım belirtisidir", "Yalnızca yorum satırı eksikliğidir"], ans: 2, exp: "Kod kokusu bir hata değildir; program doğru sonuç verir ama bakım/değişiklik riskini işaret eder." },
      { id: "oop-q27", week: "H7", isFinal: false, q: "final HediyeCeki cek = new HediyeCeki(\"H-1\", 5000); tanımlandıktan sonra cek.harca(1000); çalışır mı?", opts: ["Hayır, final nesne hiç değişemez", "Evet, final sadece cek referansının başka nesneye yöneltilmesini yasaklar; nesneyi kapsülleme korur", "Derleme hatası verir", "Çalışırken UnsupportedOperationException verir"], ans: 1, exp: "Sunum H7: final değişkenin yeniden atanmasını engeller, nesnenin kendi iç durumunun metotla değişmesini değil." }
    ],
    vt1: [
      { id: "vt-q13", week: "H10", isFinal: true, q: "Zaten iade_tarihi = '2026-11-16' olan satıra aynı UPDATE tekrar çalıştırılırsa MySQL ne bildirir?", opts: ["ERROR 1062", "Rows matched: 1, Changed: 0 (hata değil)", "Rows matched: 0, Changed: 0", "Satırı siler"], ans: 1, exp: "Satır bulundu ama yeni değer eskisiyle aynı olduğu için Changed: 0 döner; bu bir hata değildir." },
      { id: "vt-q14", week: "H10", isFinal: true, q: "NOT NULL tanımlı 'ad' sütununa açıkça NULL yazmak ile INSERT sütun listesinden tamamen çıkarmak hangi iki farklı hatayı verir?", opts: ["İkisi de 1062", "1048 (cannot be null) ve 1364 (doesn't have a default value)", "1452 ve 1451", "1264 ve 1406"], ans: 1, exp: "Sunum H10: Açık NULL → ERROR 1048; listede hiç yoksa ve default yoksa → ERROR 1364." },
      { id: "vt-q15", week: "H10", isFinal: true, q: "TINYINT (en çok 127) bir sütuna 200 ve CHAR(5) bir sütuna 'U00007' yazılırsa MySQL sıkı kipte (strict mode) sırasıyla hangi hataları verir?", opts: ["1264 (aralık) ve 1406 (uzunluk)", "1054 ve 1146", "1064 ve 1052", "Sessizce kırpıp kaydeder"], ans: 0, exp: "Sıkı kipte veri kırpılmaz: aralık aşımı 1264, uzunluk aşımı 1406, tür uyuşmazlığı 1366, geçersiz tarih 1292." },
      { id: "vt-q16", week: "H10", isFinal: true, q: "VALUES (..., 2026-11-16) şeklinde tırnaksız tarih yazılırsa MySQL ne yapar?", opts: ["Tarih olarak kabul eder", "2026 - 11 - 16 = 1999 çıkarma işlemi yapıp ERROR 1292 verir", "NULL yazar", "ERROR 1064 verir"], ans: 1, exp: "Tarih ve metinler her zaman tek tırnakla ('2026-11-16') yazılır; tırnaksız çıkarma yapılır." },
      { id: "vt-q17", week: "H11", isFinal: true, q: "Bir tabloda CHECK (iade_tarihi >= odunc_tarihi) kısıtı çiğnendiğinde hangi hata kodu çıkar?", opts: ["ERROR 3819", "ERROR 1062", "ERROR 1452", "ERROR 1111"], ans: 0, exp: "ERROR 3819 (HY000): Check constraint '...' is violated." },
      { id: "vt-q18", week: "H12", isFinal: true, q: "FROM odunc o JOIN uye u ON ... yazıldıktan sonra SELECT odunc.odunc_id yazarsak ne olur?", opts: ["Sorunsuz çalışır", "ERROR 1054 (Unknown column 'odunc.odunc_id') — takma ad verilince tablo yalnız yeni adıyla anılır", "ERROR 1052", "Boş döner"], ans: 1, exp: "Tabloya alias (o) verildikten sonra sorgunun geri kalanında eski tablo adı kullanılamaz." },
      { id: "vt-q19", week: "H12", isFinal: true, q: "NATURAL JOIN ile USING (uye_id) birleştirmelerinin ortak özelliği nedir?", opts: ["ON koşulu zorunludur", "Ortak sütun sonuç tablosunda yalnızca bir kez görünür", "Eşi olmayan satırları korurlar", "Sadece tek tabloda çalışırlar"], ans: 1, exp: "İkisinde de ortak sütun sonuçta tekrarlanmaz, tek sütun olarak gelir." },
      { id: "vt-q20", week: "H12", isFinal: true, q: "Bir kitabın önceki kitabını (kitap.onceki_kitap_id → kitap.kitap_id) aynı tablodan bulmak için hangi birleştirme türü kullanılır?", opts: ["CROSS JOIN", "SELF JOIN (öz birleştirme)", "NATURAL JOIN", "UNION"], ans: 1, exp: "Aynı tablo iki farklı takma adla (kitap k1 LEFT JOIN kitap k2 ON k1.onceki_kitap_id = k2.kitap_id) kendine bağlanır." },
      { id: "vt-q21", week: "H13", isFinal: true, q: "8 kitabın 7'sinin sayfa sayısı dolu, 1'inin NULL ise AVG(sayfa_sayisi) toplamı kaça böler?", opts: ["8'e", "7'ye (NULL atlanır)", "NULL döner", "Hata verir"], ans: 1, exp: "Toplama fonksiyonları (COUNT(*) hariç) NULL değerleri yok sayar; AVG yalnız dolu 7 satıra böler." },
      { id: "vt-q22", week: "H13", isFinal: true, q: "COUNT (*) (parantezden önce boşluk) yazılırsa MySQL'de ne olur?", opts: ["Normal çalışır", "ERROR 1064 sözdizimi hatası verir; fonksiyon adı paranteze bitişik olmalıdır", "0 döner", "Sadece uyarı verir"], ans: 1, exp: "Sunum H13 Dikkat: Parantez toplama fonksiyonu adına bitişik yazılmalıdır: COUNT(*)." },
      { id: "vt-q23", week: "H14", isFinal: true, q: "WHERE kitap_id IN (SELECT kitap_id, kopya_no FROM kopya) sorgusu hangi hatayı verir?", opts: ["ERROR 1242", "ERROR 1241 (Operand should contain 1 column(s))", "ERROR 1140", "ERROR 1052"], ans: 1, exp: "Tek sütunla karşılaştırılan IN alt sorgusu 2 sütun döndürdüğü için ERROR 1241 fırlatır." },
      { id: "vt-q24", week: "H14", isFinal: true, q: "UNION ile UNION ALL arasındaki temel fark nedir?", opts: ["UNION yinelenen satırları eler, UNION ALL tüm satırları tekrarlarıyla tutar", "UNION ALL sıralama yapar", "UNION yalnız sayısal sütunlarda çalışır", "Fark yoktur"], ans: 0, exp: "UNION küme birleşimi gibi tekrarları kaldırır; UNION ALL kaldırmadan birleştirir." },
      { id: "vt-q25", week: "H14", isFinal: true, q: "Kullanıcıya verilen yetkileri görüntülemek için hangi SQL komutu kullanılır?", opts: ["SELECT GRANTS", "SHOW GRANTS FOR ...", "DESCRIBE USER", "LIST PRIVILEGES"], ans: 1, exp: "Yetki vermek GRANT, geri almak REVOKE, listelemek SHOW GRANTS FOR 'kullanici'@'localhost' ile yapılır." },
      { id: "vt-q26", week: "H7", isFinal: true, q: "Tek sütunlu tek aday anahtara sahip 1NF bir tablo hangi normal formu OTOMATİK olarak sağlar?", opts: ["Yalnızca 1NF", "2NF (kısmi bağımlılık olamaz) ama 3NF garantili değildir", "Otomatik 3NF", "Hiçbirini"], ans: 1, exp: "Tek sütunun parçası olmadığı için kısmi bağımlılık olamaz → 2NF garantilidir; ama geçişli bağımlılık olabilir → 3NF garanti değildir!" },
      { id: "vt-q27", week: "H8", isFinal: false, q: "WHERE eposta LIKE '____@%' (4 adet alt çizgi) kalıbı aşağıdakilerden hangisini bulur?", opts: ["zehra@example.com", "elif@example.com", "NULL olanları", "a@b.com"], ans: 1, exp: "_ tam 1 karakteri temsil eder; 4 alt çizgi + @ yalnız 4 harfli kullanıcı adlarını (elif@, isil@) yakalar." }
    ],
    py: [
      { id: "py-q11", week: "M1", isFinal: true, q: "AsalKontrol.py'de sayi % i == 0 bulunduğunda döngü içinde neden break kullanılır?", opts: ["Sayıyı 1 artırır", "Bölen bulunduğu an sayının asal olmadığı kesinleştiği için gereksiz kalan turları durdurur", "Sadece o turu atlar", "Fonksiyondan çıkar"], ans: 1, exp: "break en yakın döngüyü anında sonlandırır; continue ise yalnız o turu atlar." },
      { id: "py-q12", week: "M1", isFinal: true, q: "def selam(isim='Ziyaretçi'): print('Merhaba ' + isim) tanımlıysa selam() argümansız çağrılınca ne yazar?", opts: ["Hata verir", "Merhaba None", "Merhaba Ziyaretçi", "Merhaba "], ans: 2, exp: "Varsayılan parametre değeri ('Ziyaretçi') argüman verilmediğinde devreye girer." },
      { id: "py-q13", week: "M1", isFinal: true, q: "from kaynak import hesapla as hs satırı ne yapar?", opts: ["kaynak dosyasındaki tüm kodları siler", "kaynak.py içindeki hesapla fonksiyonunu hs takma adıyla içe aktarır", "hs dosyasından kaynak'ı çağırır", "Yeni bir sınıf oluşturur"], ans: 1, exp: "HesapMak.py: from dosyaAdi import fonkAdi as takmaAd şeklinde kullanılır." },
      { id: "py-q14", week: "M2", isFinal: true, q: "temelDosya.py'de print(f.read()) çağrıldıktan hemen sonra for l in f: print(l) çalıştırılırsa ne olur?", opts: ["Dosyayı ikinci kez yazar", "İmleç dosya sonuna geldiği için döngü hiçbir şey yazdırmaz", "Hata verir", "Sadece ilk satırı yazar"], ans: 1, exp: "f.read() tüm dosyayı okuyup dosya imlecini sona taşır; kapatıp yeniden açmadan veya seek(0) yapmadan sonraki okuma boş döner." },
      { id: "py-q15", week: "M2", isFinal: true, q: "Boş bir klasörü Python'da silmek için hangi os fonksiyonu kullanılır?", opts: ["os.remove('dizin')", "os.rmdir('dizin')", "os.delete('dizin')", "os.drop('dizin')"], ans: 1, exp: "dosyaSilme.py: dosya için os.remove(), klasör (dizin) için os.rmdir() kullanılır." },
      { id: "py-q16", week: "M3", isFinal: true, q: "tryExcept2.py'de bilinmeyen bir hatanın türünü yazdırmak için kullanılan ifade hangisidir?", opts: ["os.error()", "sys.exc_info()[0]", "except.type()", "error.name()"], ans: 1, exp: "tryExcept2.py: import sys ile sys.exc_info()[0] yakalanan istisnanın sınıf/tür bilgisini verir." },
      { id: "py-q17", week: "M4", isFinal: true, q: "vtBaglan.py'de sorgu = baglanti.execute('select * from customers') sonrası her satırın 2. sütununa nasıl erişilir?", opts: ["row(1)", "row[1]", "row.get(2)", "row['1']"], ans: 1, exp: "SQLite satırları demet (tuple) olarak döner; 0-tabanlı indeksle row[1] 2. sütundur." },
      { id: "py-q18", week: "M4", isFinal: true, q: "vtLikeKomut.py'deki WHERE city LIKE 'b%' sorgusu hangi şehirleri getirir?", opts: ["b ile bitenleri", "İçinde b geçenleri", "b harfiyle başlayanları", "Sadece 1 harfli olanları"], ans: 2, exp: "'b%' b ile başlayan metinleri eşler." },
      { id: "py-q19", week: "M4", isFinal: true, q: "vtJoin.py'de albums ve artists tablolarını birleştirmek için hangi SQL yan tümcesi kullanılmıştır?", opts: ["LEFT JOIN ... WHERE", "INNER JOIN ... ON artists.ArtistID = albums.ArtistID", "CROSS JOIN", "UNION"], ans: 1, exp: "vtJoin.py: from albums INNER JOIN artists ON artists.ArtistID=albums.ArtistID." },
      { id: "py-q20", week: "M5", isFinal: true, q: "np1.py'deki 2 satır 5 sütunlu sayilar dizisi için sayilar.size ve sayilar.ndim değerleri nedir?", opts: ["5 ve 2", "10 ve 2", "2 ve 5", "10 ve 5"], ans: 1, exp: "size toplam eleman sayısını (2×5=10), ndim boyut sayısını (2) verir." },
      { id: "py-q21", week: "M5", isFinal: true, q: "np2.py'de notlar = np.array([60, 75, 80]) iken notlar + 5 sonucu nedir?", opts: ["Hata verir", "[60, 75, 80, 5]", "[65, 80, 85]", "220"], ans: 2, exp: "NumPy dizilerinde + 5 işlemi vektörel olarak her elemana ayrı ayrı 5 ekler." },
      { id: "py-q22", week: "M5", isFinal: true, q: "np7.py'de standart sapma ve medyanı hesaplayan NumPy fonksiyonları hangileridir?", opts: ["np.sapma() ve np.orta()", "np.std() ve np.median()", "np.dev() ve np.mid()", "np.var() ve np.avg()"], ans: 1, exp: "np7.py: np.mean(), np.median(), np.std(), np.argmax(), np.argmin()." },
      { id: "py-q23", week: "M5", isFinal: true, q: "np4.py'de sayilar = np.array([12, 24, 36, 48, 60, 72, 84, 96]) için sayilar[3:6] hangisidir?", opts: ["[36, 48, 60]", "[48, 60, 72]", "[48, 60, 72, 84]", "[24, 36, 48]"], ans: 1, exp: "3. indis=48, 4. indis=60, 5. indis=72 (bitiş indisi 6 dahil değildir!)." },
      { id: "py-q24", week: "M5", isFinal: true, q: "b = np.arange(10) dizisinin b.shape değeri hangisidir?", opts: ["(10, 1)", "(1, 10)", "(10,)", "10"], ans: 2, exp: "numpyGiris.py: tek boyutlu 10 elemanlı dizinin shape çıktısı (10,) tuple'ıdır." },
      { id: "py-q25", week: "M1", isFinal: true, q: "Faktoriyel.py'de range(1, sayi + 1) neden sayi yerine sayi + 1 ile biter?", opts: ["0 faktöriyeli önlemek için", "Python'da range bitiş değerini dahil etmediği için", "Hızlandırmak için", "Negatif sayılar için"], ans: 1, exp: "range(1, 6) → 1, 2, 3, 4, 5 üretir; bitiş değeri dahil değildir." }
    ]
  },

  // Ekstra Hoca Tuzakları (+6'şar = +24 -> toplam 60 D/Y tuzağı!)
  traps: {
    ip2: [
      { id: "ip2-t11", week: "H1", isFinal: false, statement: "POST yöntemiyle gönderilen form verisi adres çubuğunda görünmediği için ağda gizlidir.", isTrue: false, reason: "Yanlış! HTTP üzerinden düz metin gider; veriyi gizleyen yöntem değil HTTPS şifrelemesidir." },
      { id: "ip2-t12", week: "H3", isFinal: false, statement: "PHP'de 'use Ders\\Atolye;' satırı Atolye sınıfının dosyasını otomatik olarak yükler.", isTrue: false, reason: "Yanlış! use yalnız o dosyada kısa ad tanımlar; dosyayı require / Composer autoload yükler." },
      { id: "ip2-t13", week: "H5", isFinal: false, statement: "Blade'de @section('contents') yazıp layout'ta @yield('content') beklersek Laravel 500 hatası verir.", isTrue: false, reason: "Yanlış! Hata vermez, 200 OK döner ama içerik alanı bomboş görünür." },
      { id: "ip2-t14", week: "H6", isFinal: false, statement: "Eloquent modelindeki $fillable dizisi veritabanı tablosunun sütunlarını tanımlar.", isTrue: false, reason: "Yanlış! Sütunları migration kurar; $fillable yalnızca toplu atama (create/update) izin listesidir." },
      { id: "ip2-t15", week: "H9", isFinal: true, statement: "N+1 sorgu problemi oluştuğunda Laravel çalışma zamanında bir istisna fırlatır.", isTrue: false, reason: "Yanlış! N+1 sessizce çalışır ve hata vermez; yalnızca sorgu sayacıyla tespit edilip with()/withCount() ile çözülür." },
      { id: "ip2-t16", week: "H13", isFinal: true, statement: "JavaScript ile title.textContent değiştirildiğinde sunucudaki Blade şablonu da güncellenir.", isTrue: false, reason: "Yanlış! Değişiklik yalnız o tarayıcının belleğindeki DOM ağacındadır; F5 ile eski başlık geri gelir." }
    ],
    oop1: [
      { id: "oop-t11", week: "H1", isFinal: false, statement: "Komut isteminde 'java -version' çalışıyorsa bilgisayarda kesinlikle JDK kuruludur.", isTrue: false, reason: "Yanlış! java komutu yalnız çalıştırmaya yarayan JRE'den de gelebilir; JDK için javac -version denetlenir." },
      { id: "oop-t12", week: "H4", isFinal: false, statement: "Hata ayıklayıcıda (Debugger) kesme noktasında durulduğunda vurgulanan satır çoktan çalışmıştır.", isTrue: false, reason: "Yanlış! Vurgulu satır HENÜZ çalışmamıştır; değişkenler o satırdan önceki durumu gösterir." },
      { id: "oop-t13", week: "H5", isFinal: false, statement: "Java'da diziler referansla aktarılır; bu yüzden metot çağıranın dizi değişkenini başka bir new diziye çevirebilir.", isTrue: false, reason: "Yanlış! Java her zaman değeri kopyalar (referansın kopyası geçer); a[0]=5 dışarıyı etkiler ama a=new int[4] etkilemez." },
      { id: "oop-t14", week: "H6", isFinal: false, statement: "Derleyici 'non-static variable cannot be referenced from a static context' hatası veriyorsa en doğru çözüm her alanı static yapmaktır.", isTrue: false, reason: "Yanlış! Örneğin stok alanını static yapmak tüm ürünlere ortak tek stok verir; her nesnenin kendi durumu örnek alanı kalmalıdır." },
      { id: "oop-t15", week: "H7", isFinal: false, statement: "Sınıf alanlarını private yapıp her biri için kuralsız bir get ve set metodu yazmak kapsüllemedir.", isTrue: false, reason: "Yanlış! Kuralsız setBakiye(-500) ile alanın public olması aynı kapıya çıkar; kapsülleme değişmez koşulu korumaktır." },
      { id: "oop-t16", week: "H3", isFinal: false, statement: "while (true) menü döngüsünün içindeki switch bloğunda yazılan break komutu while döngüsünü bitirir.", isTrue: false, reason: "Yanlış! switch içindeki break yalnız switch'i bitirir; döngü sürmeye devam eder." }
    ],
    vt1: [
      { id: "vt-t11", week: "H5", isFinal: false, statement: "Bugünkü tablo satırlarında hiç tekrar etmeyen bir sütun (ör. başlık veya e-posta) mutlaka aday anahtardır.", isTrue: false, reason: "Yanlış! Veri anahtarı kanıtlamaz, yalnız çürütebilir. Anahtarı iş kuralı belirler (üstelik boş kalabilen sütun aday anahtar olamaz)." },
      { id: "vt-t12", week: "H6", isFinal: false, statement: "1:N ilişkide yabancı anahtar (FK) 'bir' (1) tarafındaki tabloya konur.", isTrue: false, reason: "Yanlış! Yabancı anahtar daima 'çok' (N) tarafındaki tabloya konur (kitap tablosunda yayinevi_id)." },
      { id: "vt-t13", week: "H7", isFinal: true, statement: "1NF'e geçmek tablodaki veri tekrarını her zaman azaltır.", isTrue: false, reason: "Yanlış! 1NF yalnız çok değerli hücreyi atomik yapar; listeyi satırlara açmak satır tekrarını artırabilir." },
      { id: "vt-t14", week: "H7", isFinal: true, statement: "Tek sütunlu anahtara sahip her 1NF tablo otomatik olarak 3NF'tedir.", isTrue: false, reason: "Yanlış! Yalnız 2NF güvencededir; anahtar dışı sütunlar arasında geçişli bağımlılık varsa 3NF değildir." },
      { id: "vt-t15", week: "H12", isFinal: true, statement: "FROM yayinevi y LEFT JOIN kitap k yazdıktan sonra gelen bir INNER JOIN ne olursa olsun tüm yayınevlerini korur.", isTrue: false, reason: "Yanlış! Sonraki INNER JOIN k'nın NULL gelen bir sütununa bağlanırsa korunan satır eş bulamaz ve düşer." },
      { id: "vt-t16", week: "H14", isFinal: true, statement: "HAVING içinde tablodaki herhangi bir düz sütunu (ör. HAVING sayfa_sayisi > 250) serbestçe kullanabiliriz.", isTrue: false, reason: "Yanlış! HAVING içinde yalnız GROUP BY sütunları ve toplama fonksiyonları kullanılabilir; düz satır filtresi WHERE'dedir." }
    ],
    py: [
      { id: "py-t7", week: "M1", isFinal: true, statement: "Python'da range(1, 10) ifadesi 1'den 10'a kadar (10 dahil) sayıları üretir.", isTrue: false, reason: "Yanlış! Bitiş değeri dahil değildir; 1..9 arası 9 sayı üretir." },
      { id: "py-t8", week: "M2", isFinal: true, statement: "os.remove('yok.txt') dosya mevcut olmasa da hata vermeden sessizce geçer.", isTrue: false, reason: "Yanlış! FileNotFoundError fırlatır; bu yüzden önce os.path.exists() kontrol edilir." },
      { id: "py-t9", week: "M4", isFinal: true, statement: "sqlite3'te SELECT sorgusu çalıştırdıktan sonra veriyi okumak için baglanti.commit() çağırmak zorunludur.", isTrue: false, reason: "Yanlış! commit() yalnız veri değiştiren INSERT, UPDATE, DELETE komutları için gereklidir." },
      { id: "py-t10", week: "M5", isFinal: true, statement: "notlar = np.array([60, 75]) üzerinde notlar + 5 dizinin sonuna 5 sayısını yeni eleman olarak ekler.", isTrue: false, reason: "Yanlış! NumPy'da + 5 her elemana 5 ekler → [65, 80]." },
      { id: "py-t11", week: "M5", isFinal: true, statement: "2 boyutlu bir NumPy dizisinde sicaklik[0, :] ilk sütunu, sicaklik[:, 0] ise ilk satırı seçer.", isTrue: false, reason: "Yanlış, tam tersi! [satır, sütun] sırasıyla [0, :] ilk satırı, [:, 0] ilk sütunu seçer." },
      { id: "py-t12", week: "M1", isFinal: true, statement: "Python'da continue komutu içinde bulunduğu for döngüsünü tamamen sonlandırır.", isTrue: false, reason: "Yanlış! continue sadece o turu atlayıp sonraki tura geçer; döngüyü tamamen bitiren break'tir." }
    ]
  },

  // YENİ MOD: Kod Çıktısı & Boşluk Doldurma Labı (Her ders için 6 etkileşimli görev = 24 lab görevi!)
  codeLab: {
    ip2: [
      {
        id: "ip2-cl1", week: "H8", isFinal: true, type: "Boşluk Doldurma",
        prompt: "PUT güncelleme formunda CSRF ve yöntem sahteciliği için 2 Blade direktifini (arada boşlukla) yaz:",
        code: `<form method="POST" action="{{ route('events.update', $event) }}">\n  ____ ____('PUT')\n  <input name="title" value="{{ old('title', $event->title) }}">\n</form>`,
        placeholder: "ör: @csrf @method",
        answers: ["@csrf @method", "@csrf @method('put')", "@csrf @method(\"put\")"],
        hint: "Token direktifi @ ile başlar, HTTP yöntemi için @m... kullanılır.",
        explain: "@csrf güvenlik token'ını (yoksa 419), @method('PUT') ise POST isteğini PUT olarak yönlendirmeyi sağlar."
      },
      {
        id: "ip2-cl2", week: "H9", isFinal: true, type: "Boşluk Doldurma",
        prompt: "N+1 sorununu çözmek için 'category' ilişkisini önceden yükleyen Eloquent metodu nedir?",
        code: `$events = Event::____('category')->withCount('participants')->paginate(5);`,
        placeholder: "Tek kelime metot adı",
        answers: ["with", "with()"],
        hint: "Eager loading yapan 4 harfli statik metot.",
        explain: "Event::with('category') tüm kategorileri tek ek sorguda çekerek döngüdeki N+1 patlamasını önler."
      },
      {
        id: "ip2-cl3", week: "H10", isFinal: true, type: "Boşluk Doldurma",
        prompt: "Controller içinde EventPolicy'nin 'update' kuralını zorunlu kılan (izinsizse 403 atan) Gate metodunu yaz:",
        code: `public function update(Request $request, Event $event) {\n    Gate::____('update', $event);\n}`,
        placeholder: "Metot adı",
        answers: ["authorize", "authorize()"],
        hint: "Yetkilendirme (authorization) kelimesinin fiil hali.",
        explain: "Gate::authorize('update', $event) yetki yoksa 403 Forbidden fırlatır; @can tek başına güvenlik sağlamaz."
      },
      {
        id: "ip2-cl4", week: "H12", isFinal: true, type: "Çıktı Tahmini",
        prompt: "Aşağıdaki JavaScript kodunun konsol çıktısı nedir?",
        code: `const caps = [10, 20, 10];\nlet total = 0;\nfor (const v in caps) { total += v; }\nconsole.log(total);`,
        placeholder: "Konsola ne yazar?",
        answers: ["0012", "'0012'", "\"0012\""],
        hint: "Dikkat! for...of değil for...in kullanılmış — indisler string gelir!",
        explain: "for...in sıra numaralarını metin ('0','1','2') olarak verir: 0 + '0' + '1' + '2' = '0012'."
      },
      {
        id: "ip2-cl5", week: "H13", isFinal: true, type: "Boşluk Doldurma",
        prompt: "XSS açığı oluşturmamak için kullanıcı metnini öğeye hangi özellikle yazarız?",
        code: `const row = document.createElement('li');\nrow.____ = userInput;\nlist.append(row);`,
        placeholder: "DOM özelliği",
        answers: ["textcontent"],
        hint: "innerHTML değil, düz metin yazan camelCase özellik.",
        explain: "textContent HTML etiketlerini metin olarak basar; innerHTML <img src=x onerror=...> ile XSS çalıştırır."
      },
      {
        id: "ip2-cl6", week: "H14", isFinal: true, type: "Boşluk Doldurma",
        prompt: "fetch() 404/500 döndüğünde hatayı yakalamak için response nesnesinin hangi boolean özelliği kontrol edilir?",
        code: `const res = await fetch('/api/events');\nif (!res.____) throw new Error('HTTP ' + res.status);`,
        placeholder: "2 harfli özellik",
        answers: ["ok"],
        hint: "200–299 arası true olan 2 harfli özellik.",
        explain: "fetch 404'te hata fırlatmaz; res.ok false olur ve elle throw etmemiz gerekir."
      }
    ],
    oop1: [
      {
        id: "oop-cl1", week: "H8", isFinal: true, type: "Boşluk Doldurma",
        prompt: "Tam sayıları tutacak bir ArrayList tanımlarken köşeli parantez içine hangi tür yazılmalıdır?",
        code: `ArrayList<____> adetler = new ArrayList<>();`,
        placeholder: "Referans tür adı",
        answers: ["integer"],
        hint: "int ilkel türdür ve derlenmez; sarmalayıcı (wrapper) sınıfı yaz.",
        explain: "Java generikleri yalnız referans türü alır; int yerine Integer yazılmalıdır."
      },
      {
        id: "oop-cl2", week: "H9", isFinal: true, type: "Boşluk Doldurma",
        prompt: "Alt sınıf kurucusunun ilk satırında üst sınıf kurucusunu çağıran anahtar kelime nedir?",
        code: `public FizikselUrun(String kod, long fiyat, int gram) {\n    ____(kod, fiyat);\n    this.gram = gram;\n}`,
        placeholder: "Anahtar kelime",
        answers: ["super"],
        hint: "Üst sınıfı işaret eden 5 harfli anahtar kelime.",
        explain: "super(...) üst sınıfın kurucusunu çağırır ve kurucunun ilk deyimi olmak zorundadır."
      },
      {
        id: "oop-cl3", week: "H10", isFinal: true, type: "Çıktı Tahmini",
        prompt: "Urun.kargo() 30, DijitalUrun.kargo() 0 döndürüyor. Çıktı nedir?",
        code: `Urun u = new DijitalUrun("D-1", 9000);\nSystem.out.println(u.kargo());`,
        placeholder: "Sayısal çıktı",
        answers: ["0"],
        hint: "Dinamik bağlama: JVM çalışma zamanı türüne bakar!",
        explain: "Derleyici Urun'de kargo()'yu doğrular, çalışma anında JVM gerçek sınıf olan DijitalUrun.kargo()'yu çalıştırır → 0."
      },
      {
        id: "oop-cl4", week: "H11", isFinal: true, type: "Boşluk Doldurma",
        prompt: "Bir sınıfın Odeme arayüzünü uyguladığını bildirmek için hangi anahtar kelime yazılır?",
        code: `public class KartOdeme ____ Odeme {\n    @Override public boolean ode(long kurus) { return true; }\n}`,
        placeholder: "Anahtar kelime",
        answers: ["implements"],
        hint: "Sınıf için extends, arayüz için i... kullanılır.",
        explain: "Arayüzler implements ile uygulanır ve metotları mutlaka public yazılır."
      },
      {
        id: "oop-cl5", week: "H12", isFinal: true, type: "Çıktı Tahmini",
        prompt: "Aşağıdaki try/catch/finally bloğu ekrana bitişik hangi harfleri yazar?",
        code: `try {\n    System.out.print("1");\n    Integer.parseInt("abc");\n    System.out.print("2");\n} catch (NumberFormatException e) {\n    System.out.print("3");\n} finally {\n    System.out.print("4");\n}`,
        placeholder: "ör: 1234",
        answers: ["134"],
        hint: "parseInt('abc') hata fırlatınca 2 atlanır, catch ve finally çalışır.",
        explain: "1 yazılır → parseInt hata fırlatır (2 atlanır) → catch 3 yazar → finally 4 yazar → 134."
      },
      {
        id: "oop-cl6", week: "H13", isFinal: true, type: "Çıktı Tahmini",
        prompt: "Aşağıdaki HashMap + HashSet kodunun çıktısı nedir (arada boşlukla: sayı boolean)?",
        code: `Map<String, Integer> m = new HashMap<>();\nm.put("A", 5); m.put("A", 9);\nSet<String> s = new HashSet<>();\ns.add("K");\nSystem.out.println(m.get("A") + " " + s.add("K"));`,
        placeholder: "ör: 5 true",
        answers: ["9 false"],
        hint: "put üzerine yazar; Set'te var olan elemana add ne döner?",
        explain: "m.put('A', 9) eski 5'i ezer → 9. s.add('K') zaten kümede olduğu için false döndürür → 9 false."
      }
    ],
    vt1: [
      {
        id: "vt-cl1", week: "H10", isFinal: true, type: "Hata Kodu",
        prompt: "Olmayan bir kitap/kopyaya ödünç satırı eklemeye çalışınca (FK ihlali) MySQL hangi 4 haneli hata kodunu verir?",
        code: `INSERT INTO odunc (odunc_id, kitap_id, kopya_no, uye_id)\nVALUES (11, 999, 1, 6);`,
        placeholder: "4 haneli hata kodu",
        answers: ["1452", "error 1452"],
        hint: "1451 silmede, 145_ ekleme/güncellemede FK hatasıdır.",
        explain: "ERROR 1452 (23000): Cannot add or update a child row: a foreign key constraint fails."
      },
      {
        id: "vt-cl2", week: "H12", isFinal: true, type: "Boşluk Doldurma",
        prompt: "Kitabı olmayan yayınevlerini de 0 sayısıyla kaybetmemek için boşluğa hangi JOIN türü yazılır?",
        code: `SELECT y.yayinevi_adi, COUNT(k.kitap_id)\nFROM yayinevi y ____ JOIN kitap k ON k.yayinevi_id = y.yayinevi_id\nGROUP BY y.yayinevi_id, y.yayinevi_adi;`,
        placeholder: "JOIN türü",
        answers: ["left", "left outer"],
        hint: "Sol tablodaki (yayinevi) tüm satırları koruyan dış birleştirme.",
        explain: "LEFT JOIN soldaki tüm yayınevlerini korur; COUNT(k.kitap_id) ise NULL satırları 0 sayar."
      },
      {
        id: "vt-cl3", week: "H13", isFinal: true, type: "Boşluk Doldurma",
        prompt: "Gruplanmış yayınevlerinden en az 2 kitabı olanları süzmek için hangi SQL anahtar kelimesi yazılır?",
        code: `SELECT yayinevi_id, COUNT(*)\nFROM kitap\nGROUP BY yayinevi_id\n____ COUNT(*) >= 2;`,
        placeholder: "SQL anahtar kelimesi",
        answers: ["having"],
        hint: "WHERE gruplamadan önce, H... gruplamadan sonra çalışır.",
        explain: "Grup koşulu (COUNT(*) >= 2) HAVING içine yazılır; WHERE'e yazılırsa ERROR 1111 verir."
      },
      {
        id: "vt-cl4", week: "H14", isFinal: true, type: "Boşluk Doldurma",
        prompt: "İç sorguda NULL değerler varken güvenle 'olmayanları' bulmak için NOT IN yerine hangi yapı kullanılır?",
        code: `SELECT u.ad FROM uye u\nWHERE ____ (SELECT 1 FROM odunc o WHERE o.uye_id = u.uye_id);`,
        placeholder: "2 kelimelik SQL ifadesi",
        answers: ["not exists"],
        hint: "Var olup olmadığını sınayan NOT E... yapısı.",
        explain: "NOT IN listede NULL görünce boş sonuç döndürür; NOT EXISTS NULL'dan etkilenmez."
      },
      {
        id: "vt-cl5", week: "H9", isFinal: false, type: "Boşluk Doldurma",
        prompt: "İade edilmemiş (boş) ödünçleri bulmak için = NULL yerine hangi iki kelime yazılır?",
        code: `SELECT * FROM odunc WHERE iade_tarihi ____;`,
        placeholder: "2 kelime",
        answers: ["is null"],
        hint: "SQL'de boşluk kontrolü I_ N___ ile yapılır.",
        explain: "= NULL her satırda UNKNOWN döndürür ve sonuç boş çıkar; doğrusu IS NULL."
      },
      {
        id: "vt-cl6", week: "H14", isFinal: true, type: "Boşluk Doldurma",
        prompt: "Hem Eylül'de hem Ekim'de ödünç alan üyeleri iki SELECT sonucunun kesişimiyle bulmak için hangi küme işleci yazılır?",
        code: `SELECT uye_id FROM odunc WHERE MONTH(odunc_tarihi) = 9\n____\nSELECT uye_id FROM odunc WHERE MONTH(odunc_tarihi) = 10;`,
        placeholder: "Küme işleci",
        answers: ["intersect"],
        hint: "UNION birleşim, EXCEPT fark, I... kesişimdir.",
        explain: "INTERSECT iki sorgu sonucunda ortak olan satırları döndürür."
      },
      {
        id: "vt-cl7", week: "H7", isFinal: true, type: "Normalizasyon Analizi",
        prompt: "Aşağıdaki tablo en yüksek hangi normal formdadır? (Sadece '1NF', '2NF' veya '3NF' yaz!)",
        code: `-- odunc_ozet(odunc_no [PK], uye_no, uye_ad_soyad, odunc_tarihi)\n-- Bağımlılıklar:\n--   odunc_no → uye_no, uye_ad_soyad, odunc_tarihi\n--   uye_no   → uye_ad_soyad`,
        placeholder: "1NF / 2NF / 3NF",
        answers: ["2nf"],
        hint: "Tek sütunlu anahtar olduğu için otomatik 2NF'tir; ama odunc_no → uye_no → uye_ad_soyad geçişli bağımlılığı var!",
        explain: "Atomik hücreler (1NF) + tek sütunlu PK olduğu için kısmi bağımlılık yok (2NF); fakat anahtar dışı uye_no → uye_ad_soyad geçişli bağımlılığı 3NF'i bozar → En yüksek 2NF!"
      },
      {
        id: "vt-cl8", week: "H7", isFinal: true, type: "Kayıpsızlık Hesabı",
        prompt: "B-02 rafındaki 3 ödünç satırını ortak sütunu yalnız 'raf' olacak şekilde (odunc_no, uye_no, raf) ve (raf, isbn, baslik, kopya_no) olarak bölersek doğal birleştirmede kaç SAHTE satır doğar? (Sadece rakam yaz!)",
        code: `-- Özgün B-02 satırları: 3 satır (odunc 2, 5, 10)\n-- Parça A (raf='B-02'): 3 satır\n-- Parça B (raf='B-02'): 3 satır\n-- Doğal birleştirme = 3 × 3 = 9 satır → Sahte satır = ?`,
        placeholder: "Sadece sayı",
        answers: ["6"],
        hint: "Toplam 9 satır döner; bunların 3'ü özgün (gerçek), kalanı sahtedir!",
        explain: "Ortak 'raf' ne A'nın ne B'nin anahtarıdır: 3 × 3 = 9 satır döner, 9 − 3 = 6 sahte satır doğar!"
      }
    ],
    py: [
      {
        id: "py-cl1", week: "M1", isFinal: true, type: "Çıktı Tahmini",
        prompt: "Aşağıdaki kodun çıktısı nedir (sayıları tek satırda boşlukla yaz)?",
        code: `for i in range(1, 6):\n    if i == 3:\n        continue\n    print(i, end=" ")`,
        placeholder: "ör: 1 2 3 4 5",
        answers: ["1 2 4 5"],
        hint: "range(1,6) 1..5 üretir; continue yalnız 3'ü atlar.",
        explain: "i == 3 olduğunda continue o turu atlar, döngü devam eder → 1 2 4 5."
      },
      {
        id: "py-cl2", week: "M2", isFinal: true, type: "Boşluk Doldurma",
        prompt: "Mevcut içeriği silmeden ogrenciler.txt dosyasının sonuna ekleme yapmak için hangi mod harfi yazılır?",
        code: `f = open("ogrenciler.txt", "____")`,
        placeholder: "Tek harf",
        answers: ["a", "'a'", "\"a\""],
        hint: "append kelimesinin ilk harfi.",
        explain: "'a' (append) dosyayı silmeden sonuna ekler; 'w' ise sıfırdan üzerine yazar."
      },
      {
        id: "py-cl3", week: "M3", isFinal: true, type: "Boşluk Doldurma",
        prompt: "int('engin') dönüşümünde oluşan hatayı yakalayan Python istisna sınıfının adı nedir?",
        code: `try:\n    x = int("engin")\nexcept ____:\n    print("Sayı değil")`,
        placeholder: "İstisna adı",
        answers: ["valueerror"],
        hint: "Değer hatası: Value...",
        explain: "Sayıya çevrilemeyen metinlerde ValueError, sıfıra bölmede ZeroDivisionError oluşur."
      },
      {
        id: "py-cl4", week: "M4", isFinal: true, type: "Boşluk Doldurma",
        prompt: "SQLite'ta DELETE işleminin diske kalıcı yazılması için eksik metodu doldur:",
        code: `baglanti.execute("DELETE FROM customers WHERE city='Ankara'")\nbaglanti.____()\nbaglanti.close()`,
        placeholder: "Metot adı",
        answers: ["commit", "commit()"],
        hint: "Onaylamak: c...()",
        explain: "INSERT/UPDATE/DELETE sonrası baglanti.commit() çağrılmazsa değişiklik kaybolur."
      },
      {
        id: "py-cl5", week: "M5", isFinal: true, type: "Çıktı Tahmini",
        prompt: "Aşağıdaki NumPy kodunun çıktısı nedir (arada boşlukla: iki sayı)?",
        code: `import numpy as np\nnotlar = np.array([40, 80, 95, 50])\nprint(np.sum(notlar >= 50), np.argmax(notlar))`,
        placeholder: "ör: 2 1",
        answers: ["3 2"],
        hint: "50 ve üstü kaç not var? En büyük değer 95'in indisi kaç?",
        explain: "80, 95, 50 olmak üzere 3 başarılı not var; en büyük değer 95'in indisi 2 → 3 2."
      },
      {
        id: "py-cl6", week: "M5", isFinal: true, type: "Boşluk Doldurma",
        prompt: "7 satır 2 sütunlu sicaklik dizisinde yalnızca 2. sütunu (akşamları) seçen dilimi yaz:",
        code: `aksam = sicaklik[____]`,
        placeholder: "ör: 0, :",
        answers: [":, 1", ":,1"],
        hint: "Tüm satırlar (:), 1. indeksli sütun (1).",
        explain: "sicaklik[:, 1] tüm satırların 1. sütununu (akşam sıcaklıklarını) döndürür."
      }
    ]
  },

  // Ekstra Flashcard'lar (+6'şar = +24 -> toplam 62 Flashcard!)
  flashcards: {
    ip2: [
      { id: "ip2-f11", week: "H8", isFinal: true, front: "Oturumda (session) Laravel'in taşıdığı 4 gizli anahtar?", back: "_token (@csrf) · errors (@error) · _old_input (old()) · status (flash mesaj)." },
      { id: "ip2-f12", week: "H9", isFinal: true, front: "attach() aynı çiftte 2 kez çağrılırsa ne olur?", back: "Ara tabloda unique kısıtı varsa UniqueConstraintViolationException fırlatır." },
      { id: "ip2-f13", week: "H10", isFinal: true, front: "Çıkış (/logout) işlemindeki 3 kritik satır?", back: "Auth::logout(); · $request->session()->invalidate(); · $request->session()->regenerateToken();" },
      { id: "ip2-f14", week: "H11", isFinal: true, front: "api.php'de Route::name('api.') unutulursa ne olur?", back: "Hata vermez ama api.php önce yüklendiği için web'deki route('events.index') sessizce /api/events olur!" },
      { id: "ip2-f15", week: "H12", isFinal: true, front: "JS ile PHP arasındaki 3 fonksiyon farkı?", back: "1) Eksik argüman JS'de undefined (PHP'de hata) · 2) return yoksa JS undefined (PHP null) · 3) JS dış değişkeni görür (PHP görmez)." },
      { id: "ip2-f16", week: "H13", isFinal: true, front: "event.preventDefault() formda ne işe yarar?", back: "Form gönderildiğinde tarayıcının sayfayı yeniden yüklemesini durdurur; böylece JS/fetch ile yönetebiliriz." }
    ],
    oop1: [
      { id: "oop-f11", week: "H8", isFinal: true, front: "ArrayList<int> neden derlenmez?", back: "Generikler yalnız referans türü alır; sarmalayıcı sınıf olan ArrayList<Integer> yazılmalıdır." },
      { id: "oop-f12", week: "H9", isFinal: true, front: "Ezen metot (override) erişim belirleyicisi kuralı?", back: "Üst sınıftaki erişim düzeyini daraltamaz (ör. Object.toString() public olduğu için ezerken mutlaka public yazılır)." },
      { id: "oop-f13", week: "H10", isFinal: true, front: "Derleme zamanı türü vs Çalışma zamanı türü?", back: "Derleme türü = değişkenin bildirildiği tip (derleyici orada arar). Çalışma türü = new ile kurulan nesnenin sınıfı (JVM oradan çalıştırır)." },
      { id: "oop-f14", week: "H11", isFinal: true, front: "Soyut sınıf mı, Arayüz mü? Tek cümle kuralı!", back: "Soyut sınıf 'ne olduğunu' (ortak durum/alan + kurucu), Arayüz 'ne yapabildiğini' (ortak yetenek/sözleşme) söyler." },
      { id: "oop-f15", week: "H13", isFinal: true, front: "Bütün ya da hiç (all-or-nothing) dosya yükleme?", back: "Tek satır bile bozuksa hiçbir kayıt eklenmez; tüm hatalar satır numaralarıyla raporlanır." },
      { id: "oop-f16", week: "H14", isFinal: true, front: "DRY ölçütü nedir? Aynı sayı = aynı bilgi mi?", back: "Hayır! Ölçüt 'birlikte değişmek zorundalar mı?' sorusudur. 100000 kuruş ile 100000 gram farklı bilgilerdir." }
    ],
    vt1: [
      { id: "vt-f11", week: "H10", isFinal: true, front: "ERROR 1048 vs ERROR 1364 farkı?", back: "1048: NOT NULL sütuna açıkça NULL yazıldı. 1364: NOT NULL sütun INSERT'te hiç verilmedi ve default değeri yok." },
      { id: "vt-f12", week: "H10", isFinal: true, front: "ERROR 1406, 1264, 1366, 1292 anlamları?", back: "1406: uzunluk aşımı · 1264: sayı aralığı aşımı · 1366: yanlış tür ('yok' → INT) · 1292: geçersiz tarih." },
      { id: "vt-f13", week: "H11", isFinal: true, front: "Telefon numarası neden INT/BIGINT değil VARCHAR?", back: "INT 10-11 hanede taşar (1264); BIGINT ise baştaki '0' rakamını siler! Etiket metindir." },
      { id: "vt-f14", week: "H12", isFinal: true, front: "LEFT JOIN + WHERE vs LEFT JOIN + ON farkı?", back: "Sağ tablo koşulu WHERE'e yazılırsa NULL satırlar elenir ve LEFT JOIN bozulur; koşul ON'a yazılmalıdır." },
      { id: "vt-f15", week: "H13", isFinal: true, front: "NULL değerler AVG() ve COUNT(*) hesabını nasıl etkiler?", back: "COUNT(*) NULL'ı sayar; AVG/SUM/MIN/MAX/COUNT(sütun) NULL değerleri atlar (bölen azalır!)." },
      { id: "vt-f16", week: "H14", isFinal: true, front: "ERROR 1242 ve 1241 ne zaman çıkar?", back: "Skaler alt sorgu >1 satır döndürürse 1242; >1 sütun döndürürse 1241." }
    ],
    py: [
      { id: "py-f9", week: "M1", isFinal: true, front: "insert(1, x) vs append(x)?", back: "insert(1, x) 1. indekse araya ekler; append(x) listenin sonuna ekler." },
      { id: "py-f10", week: "M2", isFinal: true, front: "f.read() sonrası for l in f neden boş döner?", back: "read() imleci dosya sonuna taşıdığı için okunacak satır kalmaz." },
      { id: "py-f11", week: "M3", isFinal: true, front: "sys.exc_info()[0] ne döndürür?", back: "except bloğunda yakalanan mevcut hatanın sınıf/tür bilgisini döndürür." },
      { id: "py-f12", week: "M4", isFinal: true, front: "sqlite3'te sütunlara döngüde nasıl erişilir?", back: "for row in sorgu: sonrası 0-tabanlı indeksle row[0], row[1] şeklinde." },
      { id: "py-f13", week: "M5", isFinal: true, front: "sayilar[::-1] ve sayilar[-1] ne verir?", back: "[::-1] diziyi ters çevirir; [-1] son elemanı verir." },
      { id: "py-f14", week: "M5", isFinal: true, front: "np.sum(notlar >= 50) ne hesaplar?", back: "Koşulu sağlayan (True=1) elemanların adedini sayar." }
    ]
  },

  // YENİ MOD: Sınav Sabahı Hızlı Kopya Kağıdı / Hata & Karşılaştırma Atlası
  cheatSheets: {
    ip2: [
      {
        title: "HTTP Durum Kodları Atlası (Sınavda Garanti!)",
        rows: [
          ["200 OK", "Başarılı okuma / boş liste (Boş liste 404 değil 200'dür!)"],
          ["201 Created", "REST API'de POST ile yeni kaynak oluşturuldu"],
          ["204 No Content", "REST API'de DELETE sonrası gövdesiz başarı"],
          ["302 Found", "Yönlendirme (PRG, validate() hatasında forma dönüş, auth → /login)"],
          ["401 Unauthorized", "Kimliksiz API isteği (token yok/geçersiz)"],
          ["403 Forbidden", "Kimliği belli ama yetkisi yok (Policy / Gate::authorize reddi)"],
          ["404 Not Found", "Kayıt yok (findOrFail, Route Model Binding, kısıt uymadı)"],
          ["405 Method Not Allowed", "Yanlış HTTP yöntemi (ör. GET /logout veya @method eksik)"],
          ["419 Page Expired", "Web POST formunda @csrf eksik veya oturum token'ı eski"],
          ["422 Unprocessable Entity", "API doğrulama (validate) hatası — JSON 'errors' gövdesiyle"],
          ["500 Server Error", "Sunucu kodu hatası (Undefined variable, View not found vb.)"]
        ]
      },
      {
        title: "PHP vs JavaScript Hızlı Kıyas",
        rows: [
          ["Değişken", "PHP: $x = 3;  |  JS: const x = 3; / let x = 3; (blok kapsamlı!)"],
          ["Birleştirme", "PHP: 'A' . $b  |  JS: `A ${b}` (ters tırnak) — + metinle birleştirir!"],
          ["Eşitlik", "JS'de her zaman === ve !== (hesaptan önce Number())"],
          ["Eksik argüman", "PHP: Hata  |  JS: undefined (20 - undefined = NaN)"],
          ["return yoksa", "PHP: null  |  JS: undefined"],
          ["Döngü (dizi)", "JS: for (const x of arr)  (for...in STRING İNDİS verir!)"],
          ["XSS Koruması", "Blade: {{ $x }} (kaçırır)  |  DOM: textContent (innerHTML = XSS!)"]
        ]
      }
    ],
    oop1: [
      {
        title: "Soyut Sınıf (abstract) vs Arayüz (interface) Tablosu",
        rows: [
          ["Anahtar Kelime", "abstract class  ↔  interface"],
          ["Kullanım", "extends (tek sınıf)  ↔  implements (birden çok, virgülle)"],
          ["Birlikte Sıra", "Önce extends, sonra implements (class A extends B implements X, Y)"],
          ["Örnek Alanı", "Soyut sınıf: VAR  ↔  Arayüz: YOK (yalnız public static final sabit)"],
          ["Kurucu", "Soyut sınıf: VAR (super ile çağrılır)  ↔  Arayüz: YOK"],
          ["new ile Nesne", "İKİSİNDEN DE OLUŞTURULAMAZ (derleme hatası)"],
          ["Metot Belirleyici", "Arayüzde gövdesiz metot örtük public abstract'tır (public zorunlu!)"],
          ["Tasarım Anlamı", "Soyut sınıf: 'ne olduğu' (ortak durum)  ↔  Arayüz: 'ne yapabildiği'"]
        ]
      },
      {
        title: "Sık Çıkan Java İstisnaları & Hata Mesajları",
        rows: [
          ["ArrayIndexOutOfBoundsException", "Dizi sınır dışı (i <= length tuzağı)"],
          ["IndexOutOfBoundsException", "ArrayList geçersiz indis (get(4))"],
          ["NullPointerException", "null referans üzerinde metot/alan çağrısı"],
          ["ClassCastException", "Üst türden gerçekte uymayan alt türe cast (instanceof korur)"],
          ["NumberFormatException", "Integer.parseInt('7a90') — sayıya çevrilemez"],
          ["weaker access privileges", "Override/implements ederken public'i unutmak (toString / interface)"],
          ["call to super must be first", "Alt sınıf kurucusunda super(...) ilk satırda değil"]
        ]
      }
    ],
    vt1: [
      {
        title: "🔥 Normalizasyon Sınav Karar Ağacı (1NF → 2NF → 3NF + Kayıpsızlık)",
        rows: [
          ["1NF Koşulu", "Her hücre tek/atomik değer; tekrarlı sütun grubu (yazar1, yazar2) YOK. (Tekrarı azaltmaz!)"],
          ["2NF Koşulu", "1NF + Kısmi bağımlılık YOK (bileşik PK'nın yalnız bir parçasına bağlı sütun yok). Tek sütunlu PK ⇒ otomatik 2NF!"],
          ["3NF Koşulu", "2NF + Geçişli bağımlılık YOK (PK → Y → Z ve Y anahtar değilse Y→Z ayrı tabloya gider!)"],
          ["Ayrıştırma 3 Kuralı", "1) Bağımlılık uydurma  2) Her bölme bir bağımlılığa dayanır  3) Belirleyen yeni tabloda PK, eski tabloda FK olarak kalır!"],
          ["Kayıpsızlık Ölçütü", "Ortak sütun EN AZ BİR parçanın anahtarı olmalı; yoksa doğal birleştirmede sahte satır doğar (raf=B-02: 3→9, 6 sahte!)"],
          ["Veri vs İş Kuralı", "Veri bağımlılığı yalnız ÇÜRÜTÜR, asla KANITLAMAZ! X → Y tek yönlüdür; FK tekrarı artıklık DEĞİLDİR!"],
          ["3 Anomali", "Güncelleme (bir kopya eski kalır) · Ekleme (Mert kitapsız eklenemez) · Silme (son kitap gidince yazar da uçar)"]
        ]
      },
      {
        title: "SQL Tam Yürütme Sırası & Kritik Kural",
        rows: [
          ["1. FROM / JOIN", "Tablolar birleşir (ON unutulursa m×n Kartezyen çarpım!)"],
          ["2. WHERE", "Satırları süzer (COUNT/SUM YASAK → 1111; SELECT alias'ı YASAK → 1054)"],
          ["3. GROUP BY", "Satırları gruplar (SELECT'teki düz sütun burada olmalı → 1140)"],
          ["4. HAVING", "Grupları süzer (yalnız GROUP BY sütunu + toplama fonksiyonu)"],
          ["5. SELECT", "Sütunlar hesaplanır, takma adlar (AS) burada doğar"],
          ["6. ORDER BY", "Sonuç sıralanır (SELECT alias'ı burada kullanılabilir)"],
          ["7. LIMIT", "İlk n satırı alır (ORDER BY yoksa sıra belirsiz!)"]
        ]
      },
      {
        title: "MySQL Sınav Hata Kodları (Hepsi Tek Tabloda)",
        rows: [
          ["1052 (23000)", "Ambiguous column — JOIN'de ortak sütun nitelenmemiş (o.uye_id)"],
          ["1054 (42S22)", "Unknown column — yanlış sütun, WHERE'de alias veya alias sonrası eski ad"],
          ["1062 (23000)", "Duplicate entry — PRIMARY KEY veya UNIQUE tekrarı"],
          ["1064 (42000)", "Syntax error — yazım hatası veya COUNT (*) boşluğu"],
          ["1048 / 1364", "1048: NOT NULL'a açık NULL · 1364: sütun yok ve default yok"],
          ["1111 (HY000)", "WHERE içinde toplama fonksiyonu (COUNT/SUM) kullanımı"],
          ["1140 (42000)", "GROUP BY olmadan toplama ile düz sütun birlikte yazılmış"],
          ["1242 / 1241", "Skaler alt sorgu >1 satır (1242) veya >1 sütun (1241) döndürdü"],
          ["1406 / 1264 / 1366 / 1292", "1406 uzunluk · 1264 aralık · 1366 tür · 1292 tarih ('2026-02-30')"],
          ["1452 / 1451", "FK ihlali: 1452 ana yokken çocuk ekle · 1451 çocuk varken ana sil"],
          ["3819 / 1395", "3819: CHECK kısıtı ihlali · 1395: JOIN görünümünden DELETE yasak"]
        ]
      }
    ],
    py: [
      {
        title: "PyhtonGiris.zip — 38 Dosyanın Sınav Özeti",
        rows: [
          ["Liste Metotları", "insert(i,x) araya · append(x) sona · pop(i) indisle sil · remove(x) değerle sil"],
          ["Fonksiyon / Lambda", "def f(x='varsayılan'): · kare = lambda a: a*a · from kaynak import hesapla as hs"],
          ["Dosya & os", "open(ad,'r'|'w'|'a') · read()/readline() · close() · os.path.exists() · os.remove() · os.rmdir()"],
          ["Hata Yakalama", "try / except ValueError / except ZeroDivisionError / except / finally · sys.exc_info()[0]"],
          ["sqlite3", "connect('vt.db') · execute(sql) · INSERT/UPDATE/DELETE sonrası MUTLAKA commit() · close()"],
          ["NumPy Özellikler", "arange(15).reshape(3,5) · .ndim · .shape · .size · .dtype"],
          ["NumPy İşlem & İstatistik", "dizi + 5 (vektörel) · mean/median/std/max/min · argmax/argmin (İNDİS verir!)"],
          ["NumPy Dilim & Maske", "d[-1] son · d[:3] ilk 3 · d[::-1] ters · d[:, 0] 1. sütun · d[d >= 50] filtre · np.sum(d >= 50) adet"]
        ]
      }
    ]
  },

  // YENİ MOD: Kendin Dene — Klasik Sınav Kod Yazma Atölyesi (IP2, OOP I, VT I için — Python test olduğu için kapsam dışı!)
  // Sunumlardaki "Siz yapın" / ödev mantığına paralel ama birebir aynı olmayan özgün senaryolar + otomatik rubrik kontrolü
  tryIt: {
    ip2: [
      {
        id: "ip2-try1",
        week: "H8",
        isFinal: true,
        difficulty: "Sınav Tipi",
        points: "20 Puan",
        title: "Kurs Kayıt Controller::store (Doğrulama + PRG + Flash)",
        scenario: "Bir spor/yazılım akademisi uygulamasında yeni kurs ekleyen CourseController::store(Request $request) metodunu sıfırdan yaz.",
        context: "Model: Course ($fillable = ['name','quota','level'])\nRota adı: courses.index",
        requirements: [
          "name alanı zorunlu, string ve en fazla 80 karakter olsun.",
          "quota alanı zorunlu, integer ve en az 5 olsun.",
          "level alanı zorunlu ve yalnız 'baslangic' veya 'ileri' değerlerini kabul etsin (in:...).",
          "Doğrulanan veriyle Course::create(...) çağır; view döndürmeden courses.index rotasına 'status' flash mesajıyla yönlendir (PRG)."
        ],
        starter: "public function store(Request $request)\n{\n    // Kodunu buraya yaz...\n}",
        checks: [
          { label: "$request->validate([...]) doğrulaması", pattern: "\\$request->validate\\s*\\(" },
          { label: "name için required|string|max:80", pattern: "required.*string.*max:80|max:80.*required" },
          { label: "quota için integer ve min:5", pattern: "integer.*min:5|min:5.*integer" },
          { label: "level için in:baslangic,ileri kuralı", pattern: "in:baslangic,ileri|in:ileri,baslangic" },
          { label: "Course::create(...) ile kayıt", pattern: "Course::create\\s*\\(" },
          { label: "PRG: redirect()->route('courses.index')->with('status', ...)", pattern: "redirect\\s*\\(\\s*\\)\\s*->\\s*route\\s*\\(\\s*['\"]courses\\.index['\"]\\s*\\).*->with\\s*\\(" }
        ],
        hint: "$validated = $request->validate([...]); ile doğrula, Course::create($validated); çağır, return redirect()->route('courses.index')->with('status', 'Kurs eklendi.'); ile bitir.",
        solution: `public function store(Request $request)
{
    $validated = $request->validate([
        'name'  => 'required|string|max:80',
        'quota' => 'required|integer|min:5',
        'level' => 'required|in:baslangic,ileri',
    ]);

    Course::create($validated);

    return redirect()
        ->route('courses.index')
        ->with('status', 'Kurs eklendi.');
}`
      },
      {
        id: "ip2-try2",
        week: "H8",
        isFinal: true,
        difficulty: "Orta",
        points: "15 Puan",
        title: "Blade Güncelleme Formu (@csrf, @method, old, @error)",
        scenario: "Mevcut bir $course kaydının başlığını (title) güncelleyen Blade formunu güvenlik ve kullanıcı deneyimi eksiksiz olacak şekilde yaz.",
        context: "Güncelleme rotası: route('courses.update', $course)\nMevcut kayıt nesnesi: $course",
        requirements: [
          "HTML form method=\"POST\" ve action olarak route('courses.update', $course) kullansın.",
          "419 hatasını önlemek için @csrf ve 405 hatasını önlemek için @method('PUT') direktiflerini ekle.",
          "title input değerinde hatalı gönderim sonrası veri kaybolmaması için old('title', $course->title) kullan.",
          "Doğrulama hatasını göstermek için @error('title') ... {{ $message }} ... @enderror bloğunu yaz."
        ],
        starter: "<form method=\"POST\" action=\"\">\n  <!-- Direktifler, input ve hata bloğu -->\n</form>",
        checks: [
          { label: "action içinde route('courses.update', $course)", pattern: "route\\s*\\(\\s*['\"]courses\\.update['\"]\\s*,\\s*\\$course\\s*\\)" },
          { label: "@csrf güvenlik token direktifi", pattern: "@csrf" },
          { label: "@method('PUT') yöntem sahteciliği", pattern: "@method\\s*\\(\\s*['\"]PUT['\"]\\s*\\)" },
          { label: "old('title', $course->title) varsayılanı", pattern: "old\\s*\\(\\s*['\"]title['\"]\\s*,\\s*\\$course->title\\s*\\)" },
          { label: "@error('title') ... {{ $message }} ... @enderror", pattern: "@error\\s*\\(\\s*['\"]title['\"]\\s*\\)[\\s\\S]*\\$message[\\s\\S]*@enderror" }
        ],
        hint: "HTML formları sadece GET/POST bilir; PUT için @method('PUT') şarttır. Düzenleme formunda old() iki parametre alır: alan adı ve mevcut model değeri.",
        solution: `<form method="POST" action="{{ route('courses.update', $course) }}">
    @csrf
    @method('PUT')

    <input type="text" name="title" value="{{ old('title', $course->title) }}">

    @error('title')
        <p class="error">{{ $message }}</p>
    @enderror

    <button type="submit">Güncelle</button>
</form>`
      },
      {
        id: "ip2-try3",
        week: "H9",
        isFinal: true,
        difficulty: "Sınav Tipi",
        points: "20 Puan",
        title: "N+1 Sorunu Olmadan Eager Loading + Sayfalama",
        scenario: "Her Lesson (ders) bir instructor'a (belongsTo) ve çok sayıda students'a (belongsToMany) sahip. LessonController::index metodunda N+1 sorgu patlaması olmadan listelemeyi yaz.",
        context: "İlişkiler: Lesson->instructor, Lesson->students\nİstenen sayfa boyutu: 6 kayıt",
        requirements: [
          "Eğitmen bilgisini önceden yükle: with('instructor').",
          "Öğrenci sayısını tek sorguda çek: withCount('students').",
          "id sütununa göre sırala (orderBy('id')).",
          "6'şarlı sayfala (paginate(6)) ve arama/filtre parametrelerinin sayfa geçişinde kaybolmaması için withQueryString() ekle."
        ],
        starter: "$lessons = Lesson::\n    // Zincir sorguyu tamamla\n;",
        checks: [
          { label: "with('instructor') eager loading", pattern: "with\\s*\\(\\s*['\"]instructor['\"]\\s*\\)" },
          { label: "withCount('students') sayaç yükleme", pattern: "withCount\\s*\\(\\s*['\"]students['\"]\\s*\\)" },
          { label: "orderBy('id') sıralama", pattern: "orderBy\\s*\\(\\s*['\"]id['\"]" },
          { label: "paginate(6) sayfalama", pattern: "paginate\\s*\\(\\s*6\\s*\\)" },
          { label: "withQueryString() parametre koruması", pattern: "withQueryString\\s*\\(\\s*\\)" }
        ],
        hint: "Lesson::with('instructor')->withCount('students')->orderBy('id')->paginate(6)->withQueryString(); zincirini kur.",
        solution: `$lessons = Lesson::with('instructor')
    ->withCount('students')
    ->orderBy('id')
    ->paginate(6)
    ->withQueryString();

return view('lessons.index', compact('lessons'));`
      },
      {
        id: "ip2-try4",
        week: "H10",
        isFinal: true,
        difficulty: "Sınav Tipi",
        points: "20 Puan",
        title: "Yetki Kilidi (Gate::authorize) + Güvenli Çıkış (Logout)",
        scenario: "İki kritik güvenlik işlevini yaz: (1) Sadece notun sahibinin silebilmesi için NoteController::destroy, (2) Oturumu tamamen temizleyen güvenli logout metodu.",
        context: "Policy kuralı adı: 'delete'\nAuth::logout() ile oturum kapatma üçlüsünü unutma!",
        requirements: [
          "destroy içinde önce Gate::authorize('delete', $note) çağır (yetkisizse 403 fırlatsın).",
          "Ardından $note->delete() yap ve notes.index rotasına yönlendir.",
          "logout içinde sırasıyla Auth::logout(), $request->session()->invalidate() ve $request->session()->regenerateToken() çağır."
        ],
        starter: "public function destroy(Note $note)\n{\n    // 1) Yetki ve silme\n}\n\npublic function logout(Request $request)\n{\n    // 2) Güvenli çıkış üçlüsü\n}",
        checks: [
          { label: "Gate::authorize('delete', $note) 403 kilidi", pattern: "Gate::authorize\\s*\\(\\s*['\"]delete['\"]\\s*,\\s*\\$note\\s*\\)" },
          { label: "$note->delete() silme işlemi", pattern: "\\$note->delete\\s*\\(\\s*\\)" },
          { label: "Auth::logout() çıkışı", pattern: "Auth::logout\\s*\\(\\s*\\)" },
          { label: "session()->invalidate() oturum iptali", pattern: "session\\s*\\(\\s*\\)\\s*->\\s*invalidate\\s*\\(\\s*\\)" },
          { label: "session()->regenerateToken() yeni CSRF token", pattern: "session\\s*\\(\\s*\\)\\s*->\\s*regenerateToken\\s*\\(\\s*\\)" }
        ],
        hint: "@can sadece düğmeyi gizler; asıl kilit Controller'da Gate::authorize('delete', $note) satırıdır. Çıkışta 3 satır: logout, invalidate, regenerateToken.",
        solution: `public function destroy(Note $note)
{
    Gate::authorize('delete', $note);
    $note->delete();
    return redirect()->route('notes.index');
}

public function logout(Request $request)
{
    Auth::logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();
    return redirect('/');
}`
      },
      {
        id: "ip2-try5",
        week: "H11",
        isFinal: true,
        difficulty: "Orta",
        points: "15 Puan",
        title: "REST API Resource & 201 Created Yanıtı",
        scenario: "Bir film API'sinde POST /api/movies isteğini karşılayan MovieApiController::store(Request $request) metodunu yaz.",
        context: "Model: Movie, Resource: MovieResource\nKural: title (required|string|max:120), year (required|integer|min:1900)",
        requirements: [
          "$request->validate([...]) ile title ve year alanlarını doğrula (API'de başarısızsa otomatik 422 JSON döner).",
          "Movie::create($validated) ile yeni kaydı oluştur.",
          "new MovieResource($movie) nesnesini 201 Created HTTP durum koduyla döndür."
        ],
        starter: "public function store(Request $request)\n{\n    // Doğrula, kaydet, 201 JSON Resource döndür\n}",
        checks: [
          { label: "$request->validate(...) kuralı", pattern: "\\$request->validate\\s*\\(" },
          { label: "Movie::create(...) kaydı", pattern: "Movie::create\\s*\\(" },
          { label: "new MovieResource($movie) sarmalama", pattern: "new\\s+MovieResource\\s*\\(" },
          { label: "201 Created durum kodu", pattern: "setStatusCode\\s*\\(\\s*201\\s*\\)|,\\s*201\\s*\\)" }
        ],
        hint: "return (new MovieResource($movie))->response()->setStatusCode(201); veya response()->json(..., 201) şeklinde 201 döndürebilirsin.",
        solution: `public function store(Request $request)
{
    $validated = $request->validate([
        'title' => 'required|string|max:120',
        'year'  => 'required|integer|min:1900',
    ]);

    $movie = Movie::create($validated);

    return (new MovieResource($movie))
        ->response()
        ->setStatusCode(201);
}`
      },
      {
        id: "ip2-try6",
        week: "H13-14",
        isFinal: true,
        difficulty: "Zor",
        points: "20 Puan",
        title: "Güvenli JS fetch + URLSearchParams + XSS'siz DOM",
        scenario: "Kullanıcının arama metnini (query) '/api/courses' uç noktasına güvenle soran ve gelen sonuçları <ul id='courseList'> içine XSS açığı olmadan basan async fonksiyonu yaz.",
        context: "Yanıt JSON biçimi: { data: [ { id: 1, name: 'Laravel' }, ... ] }\ninnerHTML KESİNLİKLE YASAK!",
        requirements: [
          "new URLSearchParams({ q: query }) kullanarak URL oluştur.",
          "await fetch(...) sonrası if (!res.ok) throw new Error(...) kontrolü yap.",
          "for (const item of json.data) döngüsünde document.createElement('li') oluştur.",
          "item.name değerini textContent ile yazıp list.append(li) ile DOM'a ekle."
        ],
        starter: "async function loadCourses(query) {\n  const list = document.querySelector('#courseList');\n  // URLSearchParams, fetch, res.ok, createElement + textContent + append\n}",
        checks: [
          { label: "new URLSearchParams(...) kullanımı", pattern: "new\\s+URLSearchParams\\s*\\(" },
          { label: "await fetch(...) isteği", pattern: "await\\s+fetch\\s*\\(" },
          { label: "!res.ok hata kontrolü", pattern: "!\\s*\\w+\\.ok" },
          { label: "document.createElement('li')", pattern: "createElement\\s*\\(\\s*['\"]li['\"]\\s*\\)" },
          { label: "XSS'siz textContent ataması", pattern: "\\.textContent\\s*=" },
          { label: "DOM'a append(...) ile ekleme", pattern: "\\.append\\s*\\(" }
        ],
        hint: "fetch 404/500'de hata fırlatmaz, res.ok false olur! Kullanıcı/API metnini innerHTML yerine her zaman textContent ile yaz.",
        solution: `async function loadCourses(query) {
  const list = document.querySelector('#courseList');
  const params = new URLSearchParams({ q: query });
  const res = await fetch('/api/courses?' + params);

  if (!res.ok) {
    throw new Error('HTTP ' + res.status);
  }

  const json = await res.json();
  list.replaceChildren();

  for (const item of json.data) {
    const li = document.createElement('li');
    li.textContent = item.name;
    list.append(li);
  }
}`
      }
    ],

    oop1: [
      {
        id: "oop-try1",
        week: "H8",
        isFinal: true,
        difficulty: "Orta",
        points: "15 Puan",
        title: "Kapsüllü Bilet Sınıfı + enum (Değişmez Koşul Koruması)",
        scenario: "Bir sinema gişesi için BiletTuru enum'u (TAM, OGRENCI) ve kurucuda hatalı fiyatı reddeden kapsüllü Bilet sınıfını yaz.",
        context: "Kurallar: fiyatKurus > 0 olmalı, aksi halde IllegalArgumentException fırlatılmalı.\nAlanlar kesinlikle private olmalı!",
        requirements: [
          "enum BiletTuru { TAM, OGRENCI } tanımla.",
          "Bilet sınıfında private final String kod, private final BiletTuru tur, private long fiyatKurus alanlarını yaz.",
          "Kurucuda fiyatKurus <= 0 ise throw new IllegalArgumentException(...) fırlat.",
          "public long getFiyatKurus() okuma metodunu ekle."
        ],
        starter: "enum BiletTuru { /* ... */ }\n\npublic class Bilet {\n    // Alanlar, kurucu ve getter\n}",
        checks: [
          { label: "enum BiletTuru { TAM, OGRENCI }", pattern: "enum\\s+BiletTuru\\s*\\{[\\s\\S]*TAM[\\s\\S]*OGRENCI" },
          { label: "private alanlar (kapsülleme)", pattern: "private\\s+(final\\s+)?long\\s+fiyatKurus" },
          { label: "fiyat <= 0 için IllegalArgumentException", pattern: "IllegalArgumentException" },
          { label: "public long getFiyatKurus() getter", pattern: "public\\s+long\\s+getFiyatKurus\\s*\\(" }
        ],
        hint: "Alanları private yapıp kurucuda if (fiyatKurus <= 0) throw new IllegalArgumentException(\"Fiyat pozitif olmalı\"); denetimini koy.",
        solution: `enum BiletTuru { TAM, OGRENCI }

public class Bilet {
    private final String kod;
    private final BiletTuru tur;
    private long fiyatKurus;

    public Bilet(String kod, BiletTuru tur, long fiyatKurus) {
        if (fiyatKurus <= 0) {
            throw new IllegalArgumentException("Fiyat 0'dan büyük olmalı");
        }
        this.kod = kod;
        this.tur = tur;
        this.fiyatKurus = fiyatKurus;
    }

    public long getFiyatKurus() {
        return fiyatKurus;
    }
}`
      },
      {
        id: "oop-try2",
        week: "H9",
        isFinal: true,
        difficulty: "Sınav Tipi",
        points: "20 Puan",
        title: "Kalıtım (extends), super(...) ve @Override — EkspresKargo",
        scenario: "Kargo üst sınıfından türeyen EkspresKargo sınıfını yaz; aynı gün teslimat seçiliyse üst sınıfın hesapladığı ücrete 5000 kuruş eklesin.",
        context: "Üst sınıf hazır:\npublic class Kargo {\n    public Kargo(String takipNo, double kg) { ... }\n    public long ucretHesapla() { ... }\n}",
        requirements: [
          "public class EkspresKargo extends Kargo şeklinde kalıtım kur.",
          "private final boolean ayniGun alanını ekle.",
          "Kurucunun İLK SATIRINDA super(takipNo, kg); çağır.",
          "@Override anotasyonuyla public long ucretHesapla() metodunu ez ve super.ucretHesapla() üzerine ayniGun true ise 5000 ekle."
        ],
        starter: "public class EkspresKargo extends Kargo {\n    // Alan, kurucu ve @Override ucretHesapla\n}",
        checks: [
          { label: "extends Kargo kalıtımı", pattern: "class\\s+EkspresKargo\\s+extends\\s+Kargo" },
          { label: "Kurucuda super(takipNo, kg) çağrısı", pattern: "super\\s*\\(\\s*\\w+\\s*,\\s*\\w+\\s*\\)" },
          { label: "@Override anotasyonu", pattern: "@Override" },
          { label: "super.ucretHesapla() ile üst sınıf ücretini alma", pattern: "super\\.ucretHesapla\\s*\\(\\s*\\)" },
          { label: "5000 kuruş ekleme mantığı", pattern: "5000" }
        ],
        hint: "super(...) mutlaka kurucunun ilk satırıdır! Metot içinde üst sınıfın davranışını genişletmek için super.ucretHesapla() çağır.",
        solution: `public class EkspresKargo extends Kargo {
    private final boolean ayniGun;

    public EkspresKargo(String takipNo, double kg, boolean ayniGun) {
        super(takipNo, kg);
        this.ayniGun = ayniGun;
    }

    @Override
    public long ucretHesapla() {
        long temel = super.ucretHesapla();
        return ayniGun ? temel + 5000 : temel;
    }
}`
      },
      {
        id: "oop-try3",
        week: "H10",
        isFinal: true,
        difficulty: "Sınav Tipi",
        points: "20 Puan",
        title: "Soyut Sınıf (abstract) & Alt Sınıf Uygulaması — Bildirim",
        scenario: "Ortak 'alici' alanını ve kurucusunu tutan soyut Bildirim sınıfını ve ondan türeyen somut SmsBildirim sınıfını yaz.",
        context: "İpucu: Soyut sınıftan new yapılamaz ama alt sınıflar için kurucusu OLUR!",
        requirements: [
          "public abstract class Bildirim tanımla; protected final String alici alanı ve kurucusu olsun.",
          "Gövdesiz soyut metot: public abstract void gonder(String mesaj);",
          "class SmsBildirim extends Bildirim tanımla, kurucuda super(alici) çağır.",
          "@Override public void gonder(String mesaj) içinde ekrana alıcı ve mesajı yazdır."
        ],
        starter: "public abstract class Bildirim {\n    // Alan, kurucu, abstract metot\n}\n\nclass SmsBildirim extends Bildirim {\n    // Kurucu ve @Override gonder\n}",
        checks: [
          { label: "abstract class Bildirim bildirimi", pattern: "abstract\\s+class\\s+Bildirim" },
          { label: "abstract void gonder(String ...) soyut metodu", pattern: "abstract\\s+void\\s+gonder\\s*\\(\\s*String" },
          { label: "SmsBildirim extends Bildirim", pattern: "class\\s+SmsBildirim\\s+extends\\s+Bildirim" },
          { label: "super(alici) çağrısı", pattern: "super\\s*\\(" },
          { label: "@Override public void gonder(...)", pattern: "@Override[\\s\\S]*public\\s+void\\s+gonder" }
        ],
        hint: "Soyut metodun gövdesi ({}) yoktur, noktalı virgülle (;) biter. Somut alt sınıf tüm soyut metotları @Override ile uygulamak zorundadır.",
        solution: `public abstract class Bildirim {
    protected final String alici;

    public Bildirim(String alici) {
        this.alici = alici;
    }

    public abstract void gonder(String mesaj);
}

class SmsBildirim extends Bildirim {
    public SmsBildirim(String alici) {
        super(alici);
    }

    @Override
    public void gonder(String mesaj) {
        System.out.println("SMS -> " + alici + ": " + mesaj);
    }
}`
      },
      {
        id: "oop-try4",
        week: "H11",
        isFinal: true,
        difficulty: "Sınav Tipi",
        points: "20 Puan",
        title: "Arayüz (interface) Sözleşmesi & implements — İndirim Kuralı",
        scenario: "Kasa sınıfının somut indirim türlerine bağımlı olmaması için IndirimKurali arayüzünü ve bunu uygulayan YuzdeIndirim sınıfını yaz.",
        context: "Dikkat: Arayüz metotları örtük public abstract'tır; uygulayan sınıfta public yazılmazsa 'weaker access privileges' derleme hatası çıkar!",
        requirements: [
          "public interface IndirimKurali içinde long hesapla(long tutarKurus); metodunu bildir.",
          "public class YuzdeIndirim implements IndirimKurali tanımla ve kurucuda int oran al.",
          "@Override public long hesapla(long tutarKurus) içinde indirimli tutarı (tutarKurus - tutarKurus * oran / 100) döndür."
        ],
        starter: "public interface IndirimKurali {\n    // Sözleşme metodu\n}\n\npublic class YuzdeIndirim implements IndirimKurali {\n    // Alan, kurucu, public hesapla\n}",
        checks: [
          { label: "interface IndirimKurali tanımı", pattern: "interface\\s+IndirimKurali" },
          { label: "implements IndirimKurali bağlantısı", pattern: "class\\s+YuzdeIndirim\\s+implements\\s+IndirimKurali" },
          { label: "public long hesapla(long ...) — public unutulmamış!", pattern: "public\\s+long\\s+hesapla\\s*\\(\\s*long" },
          { label: "@Override ve yüzde hesabı (/ 100)", pattern: "100" }
        ],
        hint: "Arayüz metodunu uygularken mutlaka 'public' yaz; yoksa Java paket-özel erişim sanıp derleme hatası verir.",
        solution: `public interface IndirimKurali {
    long hesapla(long tutarKurus);
}

public class YuzdeIndirim implements IndirimKurali {
    private final int oran;

    public YuzdeIndirim(int oran) {
        this.oran = oran;
    }

    @Override
    public long hesapla(long tutarKurus) {
        return tutarKurus - (tutarKurus * oran / 100);
    }
}`
      },
      {
        id: "oop-try5",
        week: "H12",
        isFinal: true,
        difficulty: "Zor",
        points: "20 Puan",
        title: "Özel Denetlenen İstisna + try-with-resources Dosya Okuma",
        scenario: "(1) Exception sınıfından türeyen özel YetersizBakiyeException sınıfını yaz. (2) Verilen Path yolundaki metin dosyasını try-with-resources ile sızıntısız satır satır oku.",
        context: "import java.io.*; import java.nio.file.*;",
        requirements: [
          "class YetersizBakiyeException extends Exception tanımla ve super(mesaj) alan kurucu ekle.",
          "try (BufferedReader br = Files.newBufferedReader(yol)) kaynağını otomatik kapatacak şekilde aç.",
          "while ((satir = br.readLine()) != null) döngüsüyle satırları oku.",
          "catch (IOException e) bloğunda hatayı yakala."
        ],
        starter: "class YetersizBakiyeException extends Exception {\n    // Kurucu\n}\n\nvoid dosyaOku(Path yol) {\n    // try-with-resources + readLine + catch\n}",
        checks: [
          { label: "extends Exception (denetlenen istisna)", pattern: "class\\s+YetersizBakiyeException\\s+extends\\s+Exception" },
          { label: "super(mesaj) kurucu çağrısı", pattern: "super\\s*\\(" },
          { label: "try (BufferedReader ... = Files.newBufferedReader(...))", pattern: "try\\s*\\(\\s*BufferedReader[\\s\\S]*newBufferedReader" },
          { label: "br.readLine() != null döngüsü", pattern: "readLine\\s*\\(\\s*\\)\\s*\\)\\s*!=\\s*null" },
          { label: "catch (IOException ...) yakalama", pattern: "catch\\s*\\(\\s*IOException" }
        ],
        hint: "try (...) parantezinin içinde açılan BufferedReader, hata çıksa bile blok bitince otomatik kapanır (finally'de close() yazmana gerek kalmaz).",
        solution: `class YetersizBakiyeException extends Exception {
    public YetersizBakiyeException(String mesaj) {
        super(mesaj);
    }
}

void dosyaOku(Path yol) {
    try (BufferedReader br = Files.newBufferedReader(yol)) {
        String satir;
        while ((satir = br.readLine()) != null) {
            System.out.println(satir);
        }
    } catch (IOException e) {
        System.out.println("Dosya okunamadı: " + e.getMessage());
    }
}`
      },
      {
        id: "oop-try6",
        week: "H13",
        isFinal: true,
        difficulty: "Orta",
        points: "15 Puan",
        title: "HashMap ile O(1) Arama + HashSet ile Tekrar Engelleme",
        scenario: "Öğrenci numarasına göre hızlı arama yapan bir Map<String, String> haritası ve aynı ders kodunun iki kez eklenmesini tek satırda engelleyen Set<String> kümesi yaz.",
        context: "Hatırlatma: HashMap::get yoksa null döner; HashSet::add zaten varsa false döner!",
        requirements: [
          "Map<String, String> ogrenciler = new HashMap<>(); tanımla ve put(...) ile kayıt ekle.",
          "ogrenciler.get(\"202601\") sonucunu null kontrolüyle yazdır.",
          "Set<String> dersler = new HashSet<>(); tanımla.",
          "if (!dersler.add(\"BLG2107\")) kontrolüyle tekrar ekleme uyarısı yaz."
        ],
        starter: "// HashMap ve HashSet koleksiyonlarını kur ve kullan\n",
        checks: [
          { label: "Map<String, String> ... = new HashMap<>()", pattern: "new\\s+HashMap\\s*<.*>\\s*\\(\\s*\\)" },
          { label: "put(...) ve get(...) kullanımı", pattern: "\\.put\\s*\\([\\s\\S]*\\.get\\s*\\(" },
          { label: "Set<String> ... = new HashSet<>()", pattern: "new\\s+HashSet\\s*<.*>\\s*\\(\\s*\\)" },
          { label: "if (!...add(...)) tekrar yakalama", pattern: "!\\s*\\w+\\.add\\s*\\(" }
        ],
        hint: "Set.add(x) eleman ilk kez ekleniyorsa true, kümede zaten varsa false döndürür — ekstra contains() aramasına gerek kalmaz!",
        solution: `Map<String, String> ogrenciler = new HashMap<>();
ogrenciler.put("202601", "Ahmet");

String ad = ogrenciler.get("202601");
if (ad != null) {
    System.out.println("Bulundu: " + ad);
}

Set<String> dersler = new HashSet<>();
dersler.add("BLG2107");
if (!dersler.add("BLG2107")) {
    System.out.println("Bu ders zaten ekli!");
}`
      }
    ],

    vt1: [
      {
        id: "vt-try7",
        week: "H7 · 🔥 FİNAL",
        isFinal: true,
        difficulty: "Sınav Tipi (Klasik)",
        points: "25 Puan",
        title: "Sipariş Dökümünü 1NF → 2NF → 3NF'e Ayrıştır (Bileşik Anahtar)",
        scenario: "Aşağıdaki 1NF sipariş dökümü tablosunu verilen bağımlılıklara göre önce 2NF'e, sonra 3NF'e ayrıştır; her tablonun adını, sütunlarını, PK ve FK bilgilerini açıkça yaz!",
        context: "Tablo: siparis_dokumu(siparis_no, urun_kodu, siparis_tarihi, musteri_no, musteri_ad, urun_adi, kategori_kodu, kategori_adi, adet)\nAnahtar (PK): {siparis_no, urun_kodu}\nVerilen Bağımlılıklar:\n  • siparis_no → siparis_tarihi, musteri_no, musteri_ad\n  • musteri_no → musteri_ad\n  • urun_kodu  → urun_adi, kategori_kodu, kategori_adi\n  • kategori_kodu → kategori_adi\n  • {siparis_no, urun_kodu} → adet",
        requirements: [
          "Önce 2NF ihlallerini (kısmi bağımlılıklar: siparis_no ve urun_kodu) ayır; adet sütunu bileşik anahtarın tamamına bağlı olduğundan siparis_kalemi tablosunda kalsın.",
          "Sonra 3NF ihlallerini (geçişli bağımlılıklar: musteri_no → musteri_ad ve kategori_kodu → kategori_adi) kendi tablolarına ayır.",
          "Sonuçta tam 5 adet 3NF tablosu yaz: musteri, siparis, kategori, urun, siparis_kalemi (her birinde PK ve FK belirt!).",
          "En alta kayıpsızlık gerekçesini (ortak sütunların yeni tabloların anahtarı olduğunu) 1 cümle ekle."
        ],
        starter: "-- 3NF Sonuç Tabloları (PK ve FK belirterek yaz):\nmusteri(...)\nsiparis(...)\nkategori(...)\nurun(...)\nsiparis_kalemi(...)\n\n-- Kayıpsızlık gerekçesi:\n",
        checks: [
          { label: "musteri tablosu (musteri_no PK, musteri_ad)", pattern: "musteri\\s*\\([\\s\\S]*musteri_no[\\s\\S]*musteri_ad" },
          { label: "siparis tablosu (siparis_no PK, siparis_tarihi, musteri_no FK)", pattern: "siparis\\s*\\([\\s\\S]*siparis_no[\\s\\S]*musteri_no" },
          { label: "kategori tablosu (kategori_kodu PK, kategori_adi)", pattern: "kategori\\s*\\([\\s\\S]*kategori_kodu[\\s\\S]*kategori_adi" },
          { label: "urun tablosu (urun_kodu PK, urun_adi, kategori_kodu FK)", pattern: "urun\\s*\\([\\s\\S]*urun_kodu[\\s\\S]*kategori_kodu" },
          { label: "siparis_kalemi (siparis_no, urun_kodu, adet)", pattern: "siparis_kalemi\\s*\\([\\s\\S]*siparis_no[\\s\\S]*urun_kodu[\\s\\S]*adet" },
          { label: "PK ve FK işaretlemesi + kayıpsızlık vurgusu", pattern: "(PK[\\s\\S]*FK|FK[\\s\\S]*PK)" }
        ],
        hint: "Her belirleyen (sol taraf) yeni tablonun PK'sı olur, eski tabloda FK olarak kalır: musteri(musteri_no PK, musteri_ad), siparis(siparis_no PK, siparis_tarihi, musteri_no FK), kategori(kategori_kodu PK, kategori_adi), urun(urun_kodu PK, urun_adi, kategori_kodu FK), siparis_kalemi(siparis_no PK/FK, urun_kodu PK/FK, adet).",
        solution: `-- 2NF Adımı (Kısmi bağımlılıklar ayrılır):
--   siparis2(siparis_no PK, siparis_tarihi, musteri_no, musteri_ad)
--   urun2(urun_kodu PK, urun_adi, kategori_kodu, kategori_adi)
--   siparis_kalemi(siparis_no PK/FK, urun_kodu PK/FK, adet)

-- 3NF Adımı (Geçişli bağımlılıklar ayrılır — Sonuç 5 Tablo):
musteri(musteri_no PK, musteri_ad)
siparis(siparis_no PK, siparis_tarihi, musteri_no FK -> musteri)
kategori(kategori_kodu PK, kategori_adi)
urun(urun_kodu PK, urun_adi, kategori_kodu FK -> kategori)
siparis_kalemi(siparis_no PK/FK -> siparis, urun_kodu PK/FK -> urun, adet)

-- Kayıpsızlık: Her ayrıştırma adımında ortak sütunlar (siparis_no, urun_kodu, musteri_no, kategori_kodu)
-- ayrılan yeni tablonun birincil anahtarı (PK) olduğu için doğal birleştirmede 0 sahte satır doğar (kayıpsız).`
      },
      {
        id: "vt-try8",
        week: "H7 · 🔥 FİNAL",
        isFinal: true,
        difficulty: "Orta → Zor",
        points: "20 Puan",
        title: "Tek Anahtarlı Hastane Dökümü → 3NF (Geçişli Zincir & Kayıpsızlık)",
        scenario: "Tek sütunlu anahtarı olan aşağıdaki muayene dökümü neden otomatik 2NF'tir ama 3NF değildir? Tüm geçişli bağımlılıkları ayırarak 3NF tablolarını yaz.",
        context: "Tablo: muayene_dokumu(muayene_no, tarih, hasta_tc, hasta_ad, doktor_id, doktor_ad, bolum_kodu, bolum_adi)\nAnahtar (PK): muayene_no (tek sütun!)\nVerilen Bağımlılıklar:\n  • muayene_no → tarih, hasta_tc, doktor_id\n  • hasta_tc   → hasta_ad\n  • doktor_id  → doktor_ad, bolum_kodu\n  • bolum_kodu → bolum_adi",
        requirements: [
          "Tablonun tek sütunlu PK (muayene_no) yüzünden kısmi bağımlılık barındıramayacağını, dolayısıyla otomatik 2NF olduğunu belirt.",
          "3 adet geçişli bağımlılığı ayırarak tam 4 adet 3NF tablo yaz: hasta, bolum, doktor, muayene.",
          "bolum_kodu sütununun doktor tablosunda FK, bolum tablosunda PK olarak yer almasını sağla.",
          "muayene tablosunda yalnız muayene_no PK, tarih, hasta_tc FK ve doktor_id FK kalsın."
        ],
        starter: "-- Durum tespiti (2NF mi, 3NF mi?):\n\n-- 3NF Tabloları:\nhasta(...)\nbolum(...)\ndoktor(...)\nmuayene(...)\n",
        checks: [
          { label: "2NF tespiti (tek sütunlu anahtar / kısmi bağımlılık yok)", pattern: "(2NF|kısmi|tek)" },
          { label: "hasta(hasta_tc PK, hasta_ad)", pattern: "hasta\\s*\\([\\s\\S]*hasta_tc[\\s\\S]*hasta_ad" },
          { label: "bolum(bolum_kodu PK, bolum_adi)", pattern: "bolum\\s*\\([\\s\\S]*bolum_kodu[\\s\\S]*bolum_adi" },
          { label: "doktor(doktor_id PK, doktor_ad, bolum_kodu FK)", pattern: "doktor\\s*\\([\\s\\S]*doktor_id[\\s\\S]*doktor_ad[\\s\\S]*bolum_kodu" },
          { label: "muayene(muayene_no PK, tarih, hasta_tc FK, doktor_id FK)", pattern: "muayene\\s*\\([\\s\\S]*muayene_no[\\s\\S]*hasta_tc[\\s\\S]*doktor_id" }
        ],
        hint: "muayene_no tek sütun olduğundan 2NF'tir. Fakat muayene_no → hasta_tc → hasta_ad ve muayene_no → doktor_id → bolum_kodu → bolum_adi geçişli zincirleri 3NF'i bozar → 4 tablo: hasta, bolum, doktor, muayene!",
        solution: `-- Durum: Tek sütunlu anahtar (muayene_no) olduğu için kısmi bağımlılık olamaz → Tablo 2NF'tedir.
-- Ancak anahtar dışı belirleyenler (hasta_tc, doktor_id, bolum_kodu) geçişli bağımlılık oluşturduğundan 3NF DEĞİLDİR!

hasta(hasta_tc PK, hasta_ad)
bolum(bolum_kodu PK, bolum_adi)
doktor(doktor_id PK, doktor_ad, bolum_kodu FK -> bolum)
muayene(muayene_no PK, tarih, hasta_tc FK -> hasta, doktor_id FK -> doktor)`
      },
      {
        id: "vt-try1",
        week: "H11",
        isFinal: true,
        difficulty: "Sınav Tipi",
        points: "20 Puan",
        title: "Kısıtlı CREATE TABLE (PK, FK, CHECK, UNIQUE)",
        scenario: "Bir hastane randevu sistemi için veri bütünlüğünü şema düzeyinde koruyan 'randevu' tablosunu MySQL'de oluştur.",
        context: "Mevcut tablolar: doktor(doktor_id PK), hasta(hasta_id PK)",
        requirements: [
          "randevu_id INT PRIMARY KEY, hasta_id INT NOT NULL, doktor_id INT NOT NULL, randevu_tarihi DATE NOT NULL sütunlarını tanımla.",
          "ucret DECIMAL(8,2) için CHECK (ucret > 0) kısıtını ekle.",
          "FOREIGN KEY (doktor_id) REFERENCES doktor(doktor_id) yabancı anahtarını tanımla.",
          "Aynı doktorun aynı tarihte çift randevu almasını önlemek için UNIQUE (doktor_id, randevu_tarihi) ekle."
        ],
        starter: "CREATE TABLE randevu (\n  -- Sütunlar ve kısıtlar\n);",
        checks: [
          { label: "CREATE TABLE randevu", pattern: "CREATE\\s+TABLE\\s+randevu" },
          { label: "PRIMARY KEY tanımı", pattern: "PRIMARY\\s+KEY" },
          { label: "CHECK (ucret > 0) kısıtı", pattern: "CHECK\\s*\\(\\s*ucret\\s*>\\s*0\\s*\\)" },
          { label: "FOREIGN KEY (doktor_id) REFERENCES doktor(doktor_id)", pattern: "FOREIGN\\s+KEY\\s*\\(\\s*doktor_id\\s*\\)\\s*REFERENCES\\s+doktor\\s*\\(\\s*doktor_id\\s*\\)" },
          { label: "UNIQUE (doktor_id, randevu_tarihi)", pattern: "UNIQUE\\s*\\(\\s*doktor_id\\s*,\\s*randevu_tarihi\\s*\\)" }
        ],
        hint: "Kısıtları (PRIMARY KEY, CHECK, UNIQUE, FOREIGN KEY ... REFERENCES ...) parantez içinde virgülle ayırarak yaz.",
        solution: `CREATE TABLE randevu (
    randevu_id INT PRIMARY KEY,
    hasta_id INT NOT NULL,
    doktor_id INT NOT NULL,
    randevu_tarihi DATE NOT NULL,
    ucret DECIMAL(8,2) NOT NULL CHECK (ucret > 0),
    UNIQUE (doktor_id, randevu_tarihi),
    FOREIGN KEY (doktor_id) REFERENCES doktor(doktor_id)
);`
      },
      {
        id: "vt-try2",
        week: "H10",
        isFinal: true,
        difficulty: "Orta",
        points: "15 Puan",
        title: "Güvenli INSERT + WHERE Koşullu UPDATE",
        scenario: "Spor salonu 'uye' tablosuna telefon numarası baştaki 0 kaybolmadan yeni bir üye ekle, ardından yalnız 12 numaralı üyeyi pasif yap.",
        context: "Tablo: uye(uye_id INT, ad VARCHAR(60), telefon VARCHAR(15), kayit_tarihi DATE, aktif TINYINT)",
        requirements: [
          "INSERT INTO uye (uye_id, ad, telefon, kayit_tarihi, aktif) VALUES (...) ile 1 satır ekle.",
          "Telefonu ('05551234567') ve tarihi ('2026-12-21') MUTLAKA tek tırnakla yaz!",
          "UPDATE uye SET aktif = 0 WHERE uye_id = 12; sorgusunu WHERE koşulunu unutmadan yaz."
        ],
        starter: "-- 1) Yeni üye ekle\n\n-- 2) 12 numaralı üyeyi pasif yap\n",
        checks: [
          { label: "INSERT INTO uye ... VALUES (...)", pattern: "INSERT\\s+INTO\\s+uye[\\s\\S]*VALUES\\s*\\(" },
          { label: "Tek tırnaklı tarih ('YYYY-AA-GG')", pattern: "'\\d{4}-\\d{2}-\\d{2}'" },
          { label: "Tek tırnaklı telefon (başta 0 korunmuş)", pattern: "'0\\d{9,10}'" },
          { label: "UPDATE uye SET aktif = 0 WHERE uye_id = 12", pattern: "UPDATE\\s+uye\\s+SET\\s+aktif\\s*=\\s*0\\s+WHERE\\s+uye_id\\s*=\\s*12" }
        ],
        hint: "Tarih tırnaksız yazılırsa MySQL çıkarma işlemi (2026-12-21=1993) yapıp ERROR 1292 verir! UPDATE'te WHERE unutulursa tüm tablo güncellenir.",
        solution: `INSERT INTO uye (uye_id, ad, telefon, kayit_tarihi, aktif)
VALUES (15, 'Ali Kaya', '05551234567', '2026-12-21', 1);

UPDATE uye
SET aktif = 0
WHERE uye_id = 12;`
      },
      {
        id: "vt-try3",
        week: "H12",
        isFinal: true,
        difficulty: "Zor",
        points: "20 Puan",
        title: "LEFT JOIN + ON Tuzağı (0 Randevulu Doktorları Kaybetme!)",
        scenario: "Hiç tamamlanmış randevusu olmayan doktorları bile '0' olarak göstermek koşuluyla, her doktorun 'tamamlandi' durumundaki randevu sayısını getir.",
        context: "Tablolar: doktor(doktor_id, ad), randevu(randevu_id, doktor_id, durum)\nTUZAK: r.durum = 'tamamlandi' WHERE'e yazılırsa LEFT JOIN INNER JOIN'e dönüşür ve 0'lar silinir!",
        requirements: [
          "doktor d LEFT JOIN randevu r kur.",
          "r.durum = 'tamamlandi' filtresini WHERE'e DEĞİL, ON koşuluna AND ile ekle.",
          "COUNT(*) yerine COUNT(r.randevu_id) kullan (yoksa boş doktor 1 görünür!).",
          "GROUP BY d.doktor_id, d.ad ile grupla."
        ],
        starter: "SELECT d.ad, COUNT(r.randevu_id) AS randevu_sayisi\nFROM doktor d\n-- LEFT JOIN ... ON ... GROUP BY ...\n;",
        checks: [
          { label: "LEFT JOIN randevu r birleştirmesi", pattern: "LEFT\\s+(OUTER\\s+)?JOIN\\s+randevu" },
          { label: "ON içinde r.durum = 'tamamlandi' (WHERE değil!)", pattern: "ON[\\s\\S]*durum\\s*=\\s*'tamamlandi'" },
          { label: "WHERE içinde durum filtresi YOK", pattern: "^(?![\\s\\S]*WHERE[\\s\\S]*durum)[\\s\\S]*$" },
          { label: "COUNT(r.randevu_id) kullanımı (COUNT(*) değil)", pattern: "COUNT\\s*\\(\\s*r\\.randevu_id\\s*\\)" },
          { label: "GROUP BY d.doktor_id, d.ad", pattern: "GROUP\\s+BY\\s+d\\.doktor_id" }
        ],
        hint: "LEFT JOIN'de sağ tabloya ait koşul ON yan tümcesine yazılır; sayma işlemi de sağ tablonun bir sütunu üzerinden COUNT(r.randevu_id) ile yapılır.",
        solution: `SELECT d.ad, COUNT(r.randevu_id) AS tamamlanan_sayi
FROM doktor d
LEFT JOIN randevu r
  ON r.doktor_id = d.doktor_id
 AND r.durum = 'tamamlandi'
GROUP BY d.doktor_id, d.ad;`
      },
      {
        id: "vt-try4",
        week: "H13",
        isFinal: true,
        difficulty: "Sınav Tipi",
        points: "20 Puan",
        title: "WHERE + GROUP BY + HAVING + ORDER BY + LIMIT Tam Zincir",
        scenario: "2026 yılı içindeki siparişlerden, toplam harcaması 5000 TL'den büyük olan en çok harcayan ilk 3 müşteriyi listele.",
        context: "Tablo: siparis(siparis_id, musteri_id, tutar, siparis_tarihi)\nYürütme sırası: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT",
        requirements: [
          "WHERE ile 2026 yılı siparişlerini süz (siparis_tarihi >= '2026-01-01' veya YEAR(siparis_tarihi) = 2026).",
          "GROUP BY musteri_id ile müşteriye göre grupla.",
          "HAVING SUM(tutar) > 5000 ile yalnız 5000 üstünü al (WHERE'e SUM yazmak ERROR 1111 verir!).",
          "ORDER BY toplam DESC LIMIT 3 ile en yüksek 3 müşteriyi sırala."
        ],
        starter: "SELECT musteri_id, SUM(tutar) AS toplam\nFROM siparis\n-- WHERE, GROUP BY, HAVING, ORDER BY, LIMIT\n;",
        checks: [
          { label: "WHERE içinde 2026 yıl filtresi", pattern: "WHERE[\\s\\S]*2026" },
          { label: "GROUP BY musteri_id", pattern: "GROUP\\s+BY\\s+musteri_id" },
          { label: "HAVING SUM(tutar) > 5000", pattern: "HAVING[\\s\\S]*SUM\\s*\\(\\s*tutar\\s*\\)\\s*>\\s*5000" },
          { label: "ORDER BY ... DESC sıralama", pattern: "ORDER\\s+BY[\\s\\S]*DESC" },
          { label: "LIMIT 3 kısıtı", pattern: "LIMIT\\s+3" }
        ],
        hint: "Satır filtresi (2026 yılı) WHERE'e, grup toplam filtresi (SUM(tutar) > 5000) HAVING'e yazılır!",
        solution: `SELECT musteri_id, SUM(tutar) AS toplam
FROM siparis
WHERE siparis_tarihi >= '2026-01-01' AND siparis_tarihi < '2027-01-01'
GROUP BY musteri_id
HAVING SUM(tutar) > 5000
ORDER BY toplam DESC
LIMIT 3;`
      },
      {
        id: "vt-try5",
        week: "H14",
        isFinal: true,
        difficulty: "Sınav Tipi",
        points: "20 Puan",
        title: "NULL Güvenli 'Hiç Satılmayan Ürünler' (NOT EXISTS)",
        scenario: "satis tablosunda urun_id sütunu NULL olabiliyor. NOT IN tuzağına düşmeden hiç satılmamış ürünleri getiren ilişkili alt sorguyu yaz.",
        context: "Tablolar: urun(urun_id, ad, fiyat), satis(satis_id, urun_id, adet)",
        requirements: [
          "Dış sorguda urun u tablosundan u.urun_id, u.ad seç.",
          "WHERE NOT EXISTS (SELECT 1 FROM satis s WHERE s.urun_id = u.urun_id) kullan.",
          "NOT IN kullanma (içeride tek bir NULL varsa tüm sonuç boş çıkar!)."
        ],
        starter: "SELECT u.urun_id, u.ad\nFROM urun u\n-- WHERE NOT EXISTS (...)\n;",
        checks: [
          { label: "WHERE NOT EXISTS (...) yapısı", pattern: "WHERE\\s+NOT\\s+EXISTS\\s*\\(" },
          { label: "Alt sorguda satis tablosu", pattern: "FROM\\s+satis" },
          { label: "İlişkilendirme: s.urun_id = u.urun_id", pattern: "(s\\.urun_id\\s*=\\s*u\\.urun_id|u\\.urun_id\\s*=\\s*s\\.urun_id)" },
          { label: "NOT IN tuzağından kaçınılmış", pattern: "^(?![\\s\\S]*NOT\\s+IN)[\\s\\S]*$" }
        ],
        hint: "WHERE NOT EXISTS (SELECT 1 FROM satis s WHERE s.urun_id = u.urun_id); kalıbı NULL değerlerden hiç etkilenmez.",
        solution: `SELECT u.urun_id, u.ad
FROM urun u
WHERE NOT EXISTS (
    SELECT 1
    FROM satis s
    WHERE s.urun_id = u.urun_id
);`
      },
      {
        id: "vt-try6",
        week: "H14",
        isFinal: true,
        difficulty: "Orta",
        points: "15 Puan",
        title: "CREATE VIEW + En Az Yetki (GRANT SELECT)",
        scenario: "Rapor ekibine sadece aktif üyelerin kimlik ve adını gösteren bir görünüm oluştur ve 'raporcu'@'localhost' kullanıcısına yalnızca bu görünümde okuma yetkisi ver.",
        context: "Tablo: uye(uye_id, ad, eposta, aktif)\nKullanıcı: 'raporcu'@'localhost'",
        requirements: [
          "CREATE VIEW v_aktif_uyeler AS SELECT uye_id, ad FROM uye WHERE aktif = 1; oluştur.",
          "GRANT SELECT ON v_aktif_uyeler TO 'raporcu'@'localhost'; ile sadece okuma yetkisi tanımla."
        ],
        starter: "-- 1) Görünüm oluştur\n\n-- 2) Sadece SELECT yetkisi ver\n",
        checks: [
          { label: "CREATE VIEW v_aktif_uyeler AS", pattern: "CREATE\\s+(OR\\s+REPLACE\\s+)?VIEW\\s+v_aktif_uyeler\\s+AS" },
          { label: "WHERE aktif = 1 filtresi", pattern: "WHERE\\s+aktif\\s*=\\s*1" },
          { label: "GRANT SELECT ON ... TO 'raporcu'@'localhost'", pattern: "GRANT\\s+SELECT\\s+ON\\s+.*v_aktif_uyeler\\s+TO\\s+'raporcu'@'localhost'" }
        ],
        hint: "Görünüm veriyi kopyalamaz, kayıtlı sorgudur. Kullanıcıya tüm tabloyu açmak yerine görünüm üzerinden yalnız GRANT SELECT verilir.",
        solution: `CREATE VIEW v_aktif_uyeler AS
SELECT uye_id, ad
FROM uye
WHERE aktif = 1;

GRANT SELECT ON v_aktif_uyeler TO 'raporcu'@'localhost';`
      }
    ]
  }
};
