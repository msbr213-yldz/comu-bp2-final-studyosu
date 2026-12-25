// IP2 (Hafta 1–7) ve OOP I (Hafta 1–7) — Tüm Vize Öncesi Haftalar (Detaylı Konu Anlatımı + Test + Tuzak + Kart)
// Doğrudan Öğr. Gör. Murat Sarı'nın 1–7. hafta sunum özetleri ve tuzakları baz alınarak hazırlanmıştır.

window.STUDY_MIDTERM = window.STUDY_MIDTERM || { notes: {}, deepNotes: {}, quizzes: {}, traps: {}, flashcards: {} };

window.STUDY_MIDTERM.notes.ip2 = [
  {
    id: "ip2-h1", week: "Hafta 1", isFinal: false,
    title: "Web, URL, HTTP İstek/Yanıt, Durum Kodları, Çerez ve Oturum",
    bullets: [
      "İstemci (tarayıcı) istek atar, sunucu yanıtlar; PHP sunucuda çalışır ve tarayıcıya yalnız çıktıyı (HTML/JSON) gönderir.",
      "URL parçaları: şema (https) · sunucu adı · port · yol (/events) · sorgu dizgisi (?q=web — programın girdisi).",
      "GET okur (veri adreste), POST değiştirir (veri gövdede). POST veriyi ağda GİZLEMEZ — gizleyen HTTPS'tir!",
      "Durum kodları: 200 OK · 302 Yönlendirme (PRG) · 403 Yetkisiz · 404 Bulunamadı · 405 Yanlış Yöntem · 500 Sunucu Hatası.",
      "Çerez (cookie) tarayıcıda saklanır (kullanıcı değiştirebilir); oturum (session) verisi sunucudadır, tarayıcıda yalnız oturum kimliği (ID) durur."
    ],
    trap: "Hocanın Vurgusu: 'POST ile gönderilen veri gizlidir' YANLIŞTIR! Adres çubuğunda görünmez ama HTTP üzerinden düz metin gider; veriyi şifreleyen yöntem değil HTTPS'tir.",
    code: `GET /events?q=laravel HTTP/1.1
Host: localhost:8000

HTTP/1.1 200 OK
Content-Type: text/html; charset=UTF-8`
  },
  {
    id: "ip2-h2", week: "Hafta 2", isFinal: false,
    title: "PHP'de Sınıf, Nesne, __construct, $this ve Kapsülleme (private)",
    bullets: [
      "Sınıf kalıptır, nesne new ile üretilen gerçek örnektir. $kopya = $web; yeni nesne OLUŞTURMAZ, aynı nesneyi gösterir.",
      "Özellik nesnenin bildiği, metot nesnenin yaptığıdır; ikisine de -> ile erişilir ($web->ad; -> sonrası $ YAZILMAZ!).",
      "__construct(...) kurucu metodu new sırasında kendiliğinden çalışır; $this çağrıda -> işaretinin solundaki nesnedir.",
      "Kapsülleme: Özellikler private, dışarının kullanacağı kurallı metotlar public yapılır.",
      "private güvenlik duvarı değildir (print_r değeri gösterir); kuralın yanlışlıkla atlanmasını önler."
    ],
    trap: "Hocanın Vurgusu: '$web->$ad' yazımı 'Undefined variable $ad' uyarısı verir — -> işaretinden sonra $ yazılmaz! Ayrıca '$kopya = $web' ikinci nesne üretmez.",
    code: `class Etkinlik {
    private int $kayitli = 0;
    public function __construct(private string $ad, private int $kapasite) {}
    public function kaydet(): bool {
        if ($this->kayitli >= $this->kapasite) return false;
        $this->kayitli++;
        return true;
    }
}`
  },
  {
    id: "ip2-h3", week: "Hafta 3", isFinal: false,
    title: "Kalıtım (extends), static, Ad Alanı (use) ve Composer Autoload",
    bullets: [
      "extends: alt sınıf üst sınıfı devralır, yalnız farkını yazar; üst sınıf metoduna parent:: ile ulaşılır.",
      "Erişim: private yalnız sınıf · protected sınıf ve alt sınıfları · public herkes.",
      "static sınıfa aittir, tek kopyadır: içeriden self::, dışarıdan SinifAdi:: kullanılır.",
      "Ad alanı (namespace) isim çakışmasını önler. use Ders\\Atolye; dosyayı YÜKLEMEZ, sadece o dosyada kısa ad tanımlar!",
      "Composer PSR-4 autoload (Ders\\ → src/) ile programda tek require yeter; composer.json + composer.lock teslim edilir, vendor/ teslim EDİLMEZ (composer install geri kurar)."
    ],
    trap: "Hocanın Vurgusu: 'vendor/ klasörünü silersem paketleri baştan seçmem gerekir' YANLIŞTIR! composer install, composer.lock dosyasındaki aynı sürümleri geri kurar.",
    code: `namespace Ders;
use Ders\\Atolye;

require __DIR__ . '/vendor/autoload.php';
$a = new Atolye('Laravel', 30);`
  },
  {
    id: "ip2-h4", week: "Hafta 4", isFinal: false,
    title: "Laravel'e Giriş, MVC, .env, Artisan ve Rotalar",
    bullets: [
      "Framework ortak işleri (yönlendirme, güvenlik, ORM) üstlenir ve bizim kodumuzu çağırır. MVC'de küçük değişiklik çoğunlukla tek katmana dokunur.",
      "Tarayıcıya yalnız public/ klasörü açıktır. .env gizli ayarları tutar ve paylaşılmaz; PHP kodu .env'yi doğrudan değil config() üzerinden okur.",
      "Hata okuma sırası: durum kodu → ileti → dosya ve satır; tam ayrıntı storage/logs/laravel.log içindedir.",
      "Rota = HTTP yöntemi + yol → kod. Parametreler: {id} zorunlu, {id?} isteğe bağlı. whereNumber('id') biçime bakar; kaydın varlığını kod (abort(404)) denetler.",
      "Rotalara ->name('events.show') verilir; bağlantılar route('events.show', $id) ile üretilir (adres değişse bile linkler kırılmaz)."
    ],
    trap: "Hocanın Vurgusu: Rota kısıtı (whereNumber) sadece biçime bakar; 99999 numaralı kaydın veritabanında olup olmadığını bilmez — onu controller/binding denetler.",
    code: `Route::prefix('events')->name('events.')->group(function () {
    Route::get('/', [EventController::class, 'index'])->name('index');
    Route::get('/{id}', [EventController::class, 'show'])
        ->whereNumber('id')->name('show');
});`
  },
  {
    id: "ip2-h5", week: "Hafta 5", isFinal: false,
    title: "Controller, Request, Blade, Layout ve XSS Çıktı Kaçışı",
    bullets: [
      "Controller isteği karşılar ([PageController::class, 'about']) ve veriyi hazırlayıp view'e verir; view kendi kendine sorgu çekmez.",
      "Rota parametresi kaydı seçer (/events/5), sorgu dizgisi (?q=web) seçenektir: $request->query('q', '').",
      "Blade direktifleri: @if, @foreach, @forelse ... @empty (boş liste hata değildir!).",
      "Layout şablonunda @yield('content'), alt sayfada @extends('layouts.app') ve @section('content') kullanılır.",
      "Güvenlik: Kullanıcıdan gelen her metin {{ $x }} ile kaçırılarak yazılır; {!! $x !!} ham HTML basar ve XSS açığı doğurur!"
    ],
    trap: "Hocanın Vurgusu: @section('contents') yazıp layout'ta @yield('content') beklersen Laravel HATA VERMEZ (200 OK ama içerik bomboş)! Ama @extends('layouts.ap') yanlışsa 500 View not found verir.",
    code: `@extends('layouts.app')
@section('content')
    <h1>{{ $event->title }}</h1>
    @forelse($events as $e)
        <li>{{ $e->title }}</li>
    @empty
        <p>Kayıt bulunamadı.</p>
    @endforelse
@endsection`
  },
  {
    id: "ip2-h6", week: "Hafta 6", isFinal: false,
    title: "Veritabanı Bağlantısı, Migration, Eloquent Model ve $fillable",
    bullets: [
      "Veri artık PHP dizilerinden çıkıp veritabanına (SQLite / MySQL) taşınır; bağlantı .env ile ayarlanır.",
      "Migration veritabanı şemasının kod halidir: php artisan migrate tabloları kurar, migrate:rollback geri alır.",
      "Eloquent modeli bir tabloyu temsil eder (Event → events tablosu). Tinker'da Event::create([...]), Event::all(), $e->save(), $e->delete() ile CRUD yapılır.",
      "$fillable toplu atama (create/update) izin listesidir; hiç yoksa MassAssignmentException çıkar.",
      "$fillable'da olmayan bir alan create([...]) dizisinde gönderilirse hata vermez, sessizce atılır (null kalır)!"
    ],
    trap: "Hocanın Vurgusu: '$fillable tablonun sütunlarını tanımlar' YANLIŞTIR! Sütunları migration kurar; $fillable yalnız toplu atama güvenlik listesidir. Modeli değiştirince Tinker'ı kapatıp yeniden aç!",
    code: `class Event extends Model {
    protected $fillable = ['title', 'description', 'capacity'];
}
// Tinker:
// Event::create(['title' => 'Laravel 101', 'capacity' => 40]);`
  },
  {
    id: "ip2-h7", week: "Hafta 7", isFinal: false,
    title: "Eloquent Sorguları, Seeder, Sayfalama ve Route Model Binding",
    bullets: [
      "Sorgu zinciri bir tariftir: where() süzer, orderBy() sıralar; sorguyu veritabanında çalıştıran son komutlar get(), first(), count(), paginate()'tir.",
      "Event::find($id) kayıt yoksa null, Event::findOrFail($id) ise doğrudan 404 yanıtı üretir.",
      "Seeder örnek veriyi kodla yükler; geliştirme ortamında temiz başlangıç için php artisan migrate:fresh --seed kullanılır.",
      "Sayfalama: paginate(5), Blade'de $events->links() ve filtre koruması için ->withQueryString(). count($events) yalnız O SAYFADAKİ satırı, $events->total() TÜM kayıt sayısını verir!",
      "Route Model Binding: Rotadaki {event} parametresi ile controller imzasındaki (Event $event) ad ve tür tutarsa Laravel kaydı otomatik bulur (yoksa 404)."
    ],
    trap: "Hocanın Vurgusu: 'count($events) toplam etkinlik sayısını verir' YANLIŞTIR! 3. sayfada 2 kayıt varsa count($events)=2 döner; toplam kayıt sayısı $events->total()'dır.",
    code: `public function show(Event $event) {
    // Route Model Binding: kayıt yoksa Laravel otomatik 404 döndürür!
    return view('events.show', compact('event'));
}`
  }
];

window.STUDY_MIDTERM.notes.oop1 = [
  {
    id: "oop-h1", week: "Hafta 1", isFinal: false,
    title: "Java'ya Giriş, JDK/JRE/JVM, İlkel Veri Türleri ve Aritmetik",
    bullets: [
      "Her kod bir sınıfın içindedir, dosya adı sınıf adıyla aynıdır (Baslik.java); program main metodundan başlar.",
      "javac Baslik.java kaynak kodu bayt koduna (.class) derler; java Baslik JVM üzerinde çalıştırır. Kaydetmek derlemek değildir!",
      "JDK (geliştirici: javac + JRE) > JRE (çalıştırıcı: JVM + kütüphane) > JVM (bayt kod motoru).",
      "İlkel türler: int, long, double, boolean, char. Para kuruş olarak tam sayı (int/long) tutulur (ondalık kayması olmaz).",
      "Öncelik: * / % önce, soldan sağa. Tam sayı bölmesinde kesir atılır (7 / 2 = 3); önce çarpıp sonra böl! + bir taraf metinse soldan sağa birleştirir."
    ],
    trap: "Hocanın Vurgusu: 'java -version çalışıyorsa JDK kuruludur' YANLIŞTIR! java yalnız çalıştırmaya yarayan JRE'den de gelebilir; JDK için javac -version denetlenir.",
    code: `public class Fis {
    public static void main(String[] args) {
        int fiyat = 12550; // 125,50 TL kuruş cinsinden
        System.out.println("Toplam: " + (fiyat * 2) + " kuruş");
    }
}`
  },
  {
    id: "oop-h2", week: "Hafta 2", isFinal: false,
    title: "Scanner Girdisi, Tür Dönüşümü, Taşma, String ve printf",
    bullets: [
      "Scanner'da nextInt() sayıyı okur ama Enter (satır sonu) karakterini tamponda bırakır! Ardından nextLine() çağrılacaksa önce boş bir girdi.nextLine(); temizliği şarttır.",
      "Genişletme (int → long → double) otomatiktir; daraltma ((int) 9.8 → 9) açık cast ister ve kesri atar.",
      "Tam sayı taşması sessizdir! long t = 100000 * 100000; sağ taraf int çarpıldığı için TAŞAR — en az bir yan 100000L (long) olmalıdır!",
      "String indisleri 0'dan başlar: charAt(i), substring(bas, bit) (bitiş dahil DEĞİL!), indexOf(...) (yoksa -1). Metin eşitliği her zaman .equals() ile ölçülür!",
      "printf biçimleme: %d (tam sayı), %s (metin), %n (yeni satır), %02d (2 haneli sıfırlı: 05 kuruş)."
    ],
    trap: "Hocanın Vurgusu: long tutar = adet * fiyat; iki int çarpılıp taşarsa sol taraf long olsa bile sonuç bozuk çıkar! Bir yan mutlaka long (100000L) olmalıdır.",
    code: `int adet = girdi.nextInt();
girdi.nextLine(); // Satır sonu temizliği!
String ad = girdi.nextLine();
System.out.printf("%s: %d,%02d TL%n", ad, kurus / 100, kurus % 100);`
  },
  {
    id: "oop-h3", week: "Hafta 3", isFinal: false,
    title: "Karar Yapıları (if/switch), Kısa Devre, Döngüler, break ve continue",
    bullets: [
      "Karşılaştırma boolean döndürür (== eşitlik, = atama). if / else if zincirinde ilk true dal çalışır, koşul sırası önemlidir.",
      "Kısa devre (&& ve ||): Koruyan koşul DAİMA sola yazılır — ör. if (s != null && s.length() > 0).",
      "Modern switch ok biçiminde (case 1 -> ...) düşme (fall-through) yoktur; eski (case 1: ... break;) biçiminde break unutulursa alttaki dala düşer.",
      "Döngüler: while (başta sınar), do-while (sonda sınar, en az 1 tur), for (tur sayısı belliyse). İç içe döngü m × n çalışır.",
      "break en yakın döngüyü VEYA switch'i bitirir! continue ise turun geri kalanını atlayıp sonraki tura geçer."
    ],
    trap: "Hocanın Vurgusu: while (true) menü döngüsünün içindeki switch'te yazılan break yalnız switch'i bitirir, döngüyü BİTİRMEZ! Çıkış için switch'ten önce if (secim == 0) break; yazılır.",
    code: `while (true) {
    int secim = girdi.nextInt();
    if (secim == 0) break; // Döngüyü burası bitirir!
    switch (secim) {
        case 1 -> System.out.println("Stok gösterildi");
        default -> System.out.println("Geçersiz");
    }
}`
  },
  {
    id: "oop-h4", week: "Hafta 4", isFinal: false,
    title: "Diziler, Gelişmiş for, Referans Paylaşımı ve Hata Ayıklayıcı",
    bullets: [
      "Dizi aynı türden sabit boyutlu koleksiyondur; indis 0 .. length-1 arasıdır. Sınır aşımı ArrayIndexOutOfBoundsException fırlatır.",
      "Gelişmiş for (for (int x : dizi)) her turda elemanın KOPYASINI verir — x = 0 yazmak diziyi DEĞİŞTİRMEZ! Yazmak için sayaçlı for (dizi[i] = 0) şarttır.",
      "Paralel dizilerde aynı indis aynı ürüne aittir; dizi.length kapasiteyi, urunSayisi gerçek doluluğu gösterir.",
      "int[] b = a; diziyi kopyalamaz, referansı paylaşır (b[0] = 9 yapınca a[0] da 9 olur).",
      "Debugger: Kesme noktasında durulduğunda vurgulanan satır HENÜZ ÇALIŞMAMIŞTIR; Step Over o satırı işletir."
    ],
    trap: "Hocanın Vurgusu: 'for (int stok : stoklar) { stok = 0; } bütün stokları sıfırlar' ve 'Kesme noktasında vurgulu satır çalışmıştır' iddialarının İKİSİ DE YANLIŞTIR!",
    code: `int[] stoklar = {12, 5, 3, 50};
for (int i = 0; i < stoklar.length; i++) {
    stoklar[i] = 0; // Diziyi gerçekten değiştiren sayaçlı for
}`
  },
  {
    id: "oop-h5", week: "Hafta 5", isFinal: false,
    title: "Metotlar, Aşırı Yükleme, Yığın/Öbek Bellek Modeli ve Değerle Aktarım",
    bullets: [
      "Metot adıyla çağrılan iş bloğudur; veri parametreyle girer, return ile çıkar (void değer döndürmez). Yerel değişken yalnız kendi bloğunda yaşar.",
      "Aşırı yükleme (Overloading): Aynı sınıfta aynı adla FARKLI parametre listesi (imza = ad + parametre türleri; dönüş türü imzaya dahil değil!). Seçim derlemede yapılır.",
      "Bellek modeli: Her metot çağrısı Yığın'da (Stack) yeni bir çerçeve açar; diziler ve nesneler Öbek'te (Heap) yaşar.",
      "Java HER ZAMAN DEĞERLE AKTARIR (pass-by-value)! Dizi parametresinde referansın kopyası gider: a[0] = 5 çağıranı etkiler, ama a = new int[4] çağıranı ETKİLEMEZ!",
      "null hiçbir nesneyi göstermeyen referanstır; üzerinde uzunluk/metot çağırmak NullPointerException fırlatır."
    ],
    trap: "Hocanın Vurgusu: 'Java'da diziler referansla aktarılır, metot çağıranın değişkenini başka bir new diziye çevirebilir' YANLIŞTIR! Sadece ortak dizinin elemanları değişebilir.",
    code: `static void dene(int[] a) {
    a[0] = 99;        // Çağıran görür (aynı Heap dizisi)
    a = new int[4];   // Çağıran GÖRMEZ (yerel referans değişti)
}`
  },
  {
    id: "oop-h6", week: "Hafta 6", isFinal: false,
    title: "Sınıf, Nesne, new, Kimlik (== vs equals), Kurucu ve static",
    bullets: [
      "Nesnenin 3 özelliği vardır: Durum (alanlar), Davranış (metotlar) ve Kimlik (Heap adresi). Aynı alan değerli iki new nesnesi iki ayrı nesnedir.",
      "== kimliği (aynı nesne mi?), equals() içeriği sınar. new Urun[4] yalnızca 4 adet null kutusu açar, HİÇ Urun nesnesi oluşturmaz!",
      "Kurucu (constructor): Adı sınıfla birebir aynıdır, dönüş türü (void bile!) yoktur. Kendi kurucunu yazdığın an Java'nın parametresiz varsayılan kurucusu SİLİNİR.",
      "this noktanın solundaki mevcut nesneyi gösterir (this.kod = kod; alan ile parametreyi ayırır).",
      "static üye nesneye değil SINIFA aittir ve tektir; static metodun this'i olmadığı için örnek alanına nesnesiz erişemez."
    ],
    trap: "Hocanın Vurgusu: 'non-static variable cannot be referenced from a static context' hatasını görünce her alanı static yapmak YANLIŞTIR! Yardımcı hesap (tl) static olabilir ama ürün stoğu asla static olmaz.",
    code: `public class Urun {
    static int uretilenSayi = 0; // Sınıfa ait tek sayaç
    String kod;                  // Her nesneye özel alan
    public Urun(String kod) { this.kod = kod; uretilenSayi++; }
}`
  },
  {
    id: "oop-h7", week: "Hafta 7", isFinal: false,
    title: "Paketler, Erişim Belirleyiciler, Kapsülleme ve Kurucu Zinciri",
    bullets: [
      "Paket klasöre karşılık gelir (package magaza.odeme; dosyanın ilk deyimidir). import kısaltmadır, erişim izni vermez! Paketli derleme: javac -d out -sourcepath src ... && java -cp out tam.Ad",
      "4 erişim düzeyi: private (sınıf) · belirleyicisiz (aynı paket) · protected (paket + alt sınıf kendi türünden) · public (her yer).",
      "Kapsülleme = alanları private yapıp her alana kuralsız get/set yazmak DEĞİLDİR! Değişmez koşulu (invariant: bakiye 0..500000) kurucuda ve her metotta korumaktır.",
      "final alan kurucuda tam 1 kez atanır; final referans başka nesneye yöneltilemez ama iç durumu metotla değişebilir. static final = adlandırılmış sabit.",
      "Kurucu zinciri: this(...) kurucunun ilk satırında aynı sınıfın başka kurucusunu çağırarak kuralı tek yerde toplar."
    ],
    trap: "Hocanın Vurgusu: 'private + kuralsız setBakiye() = kapsülleme' ve 'final nesnenin içi hiç değişmez' iddialarının İKİSİ DE YANLIŞTIR!",
    code: `package magaza.odeme;
public class HediyeCeki {
    private final String kod;
    private long bakiyeKurus;
    public HediyeCeki(String kod, long bakiye) {
        if (bakiye <= 0) throw new IllegalArgumentException();
        this.kod = kod; this.bakiyeKurus = bakiye;
    }
}`
  }
];

Object.assign(window.STUDY_MIDTERM.deepNotes, {
  "ip2-h1": {
    intro: "Tarayıcıya bir adres yazıp Enter'a bastığında veya bir formu gönderdiğinde milisaniyeler içinde ekran değişir. 1. haftada bu perdenin arkasındaki temel mimariyi (İstemci–Sunucu, URL, HTTP, Durum Kodları, Çerez ve Oturum) en temelden kuruyoruz.",
    sections: [
      { title: "1. İstemci–Sunucu Modeli ve URL Parçaları", text: "Tarayıcı (istemci) istek gönderir, web sunucusu PHP kodunu kendi tarafında çalıştırıp sonucu HTML olarak geri yollar. Kullanıcı tarayıcıda PHP kodunu asla görmez. Bir URL 5 parçadan oluşur: şema (https), sunucu adı (ornek.com), port (:8000), yol (/events) ve sorgu dizgisi (?q=web&page=2)." },
      { title: "2. GET vs POST ve HTTP Durum Kodları", text: "GET yalnız veri okur ve parametreleri URL'de taşır. POST ise sunucuda veri oluşturur/değiştirir ve veriyi istek gövdesinde taşır. Dikkat: POST veriyi ağda şifrelemez; şifreleyen HTTPS'tir! Sunucu her yanıtta ne olduğunu 3 haneli durum koduyla söyler: 200 (Tamam), 302 (Yönlendirme — PRG), 403 (Yetkisiz), 404 (Yok), 405 (Yanlış yöntem), 500 (Sunucu hatası)." },
      { title: "3. Çerez (Cookie) vs Oturum (Session)", text: "HTTP durumsuzdur (her isteği unutur). Kullanıcıyı hatırlamak için iki araç vardır: Çerez doğrudan tarayıcıda durur ve kullanıcı F12 ile değiştirebilir (sepet/yetki tutulmaz!). Oturum verisi ise sunucuda güvende durur; tarayıcıda yalnızca oturum kimliği (session ID) taşınır." }
    ],
    codeWalkthrough: [
      "GET /events?q=laravel HTTP/1.1 → Yöntem (GET) + Yol (/events) + Sorgu (?q=laravel).",
      "HTTP/1.1 200 OK → Sunucu isteği başarıyla karşıladığını başlıkta bildirir."
    ],
    examAngles: ["GET ile POST arasındaki farklar ve 'POST ağda gizlidir' tuzağı.", "Çerez ile Oturum arasındaki güvenlik farkı.", "200, 302, 403, 404, 405, 500 kod eşleştirmesi."]
  },
  "ip2-h2": {
    intro: "Veriyi dağınık dizilerde tuttuğunda kuralları her dosyada tekrar tekrar kontrol etmek zorunda kalırsın. 2. haftada PHP 8.3 ile bilgisini ve kuralını tek çatı altında taşıyan sınıfları, kurucuyu ve kapsüllemeyi öğreniyoruz.",
    sections: [
      { title: "1. Sınıf, Nesne ve Referans Kuralı", text: "Sınıf kalıp, new ile kurulan nesne gerçek örnektir. $kopya = $web; yazdığında new olmadığı için ikinci bir nesne OLUŞMAZ; iki değişken aynı nesneyi gösterir. Özellik ve metoda -> ile erişilir ($web->ad; ok sonrası $ yazılmaz!)." },
      { title: "2. Kurucu (__construct), $this ve Kapsülleme", text: "__construct(...) new anında otomatik çalışır ve ilk geçerli durumu kurar. $this, metodun çağrıldığı sol taraftaki nesneyi gösterir. Özellikleri private, kurallı metotları public yapmak kapsüllemedir; dışarıdaki kodun kontenjan kuralını atlayıp doğrudan $web->kayitli = 999 yazmasını engeller." }
    ],
    codeWalkthrough: [
      "public function __construct(private string $ad, private int $kapasite) {} → PHP 8 kurucu özellik yükseltmesi (constructor promotion).",
      "if ($this->kayitli >= $this->kapasite) return false; → Kural metodun içinde korunur."
    ],
    examAngles: ["$web->$ad ve $web = Etkinlik() (new unutulması) yazım hataları.", "$kopya = $web; ikinci nesne üretir mi? (Hayır!)", "private veriyi gizleyip güvenlik sağlar mı? (Hayır, kuralın atlanmasını önler)."]
  },
  "ip2-h3": {
    intro: "Proje büyüyüp onlarca sınıf olunca hem aynı kodları tekrar yazmamak (kalıtım) hem sınıf isimlerinin çakışmaması (ad alanı) hem de her dosyanın başına 20 tane require yazmamak (Composer autoload) gerekir.",
    sections: [
      { title: "1. Kalıtım (extends, parent::) ve static", text: "Alt sınıf extends ile üst sınıfı devralır; üst sınıf metoduna parent:: ile ulaşır. private yalnız kendi sınıfında, protected sınıf ve alt sınıflarında, public her yerde görünür. static üyeler nesneye değil sınıfa aittir (self:: / SinifAdi::)." },
      { title: "2. Ad Alanı (namespace / use) ve Composer", text: "namespace Ders; sınıfın tam adını Ders\\Atolye yapar. use Ders\\Atolye; yalnız kısa ad tanımlar, dosyayı YÜKLEMEZ! Dosyaları otomatik yükleyen Composer PSR-4 autoload mekanizmasıdır (programda tek require 'vendor/autoload.php' yeter). composer.json (istek) ve composer.lock (tam sürümler) teslim edilir; vendor/ edilmez çünkü composer install onu birebir geri kurar." }
    ],
    codeWalkthrough: [
      "require __DIR__ . '/vendor/autoload.php'; → Tüm sınıfları PSR-4 haritasına göre otomatik yükler.",
      "use Ders\\Atolye; → Sadece bu dosyada kısa ad (Atolye) tanımlaması yapar."
    ],
    examAngles: ["use satırı dosyayı yükler mi? (Hayır!)", "composer.json, composer.lock ve vendor/ arasındaki görev farkı.", "self:: vs $this-> ve protected erişim sınırları."]
  },
  "ip2-h4": {
    intro: "Her projede yönlendirme, oturum, veritabanı ve güvenlik altyapısını sıfırdan yazmak yerine 4. haftada Laravel çatısına (framework) geçiyoruz.",
    sections: [
      { title: "1. Framework, MVC ve Dizin Güvenliği", text: "Kütüphaneyi sen çağırırsın; Framework ise iskeleti kurar ve senin kodunu çağırır. MVC (Model–View–Controller) sorumlulukları ayırır. Sunucuda tarayıcıya yalnız public/ klasörü açıktır; .env dosyası asla paylaşılmaz ve kod içinden doğrudan env() yerine config() ile okunur." },
      { title: "2. Rotalar, Parametreler ve Adlandırma", text: "Rota HTTP yöntemi + adres yolunu bir fonksiyona/controller'a bağlar. {id} zorunlu, {id?} isteğe bağlı parametredir. whereNumber('id') yalnız biçimi denetler; o kaydın varlığını kod denetler (abort(404)). Rotalara ->name('events.show') verip HTML'de route('events.show', $id) kullanmak URL değiştiğinde linklerin kırılmasını önler." }
    ],
    codeWalkthrough: [
      "Route::prefix('events')->name('events.')->group(...) → Ortak URL öneki ve rota adı öneki tanımlar.",
      "->whereNumber('id') → /events/abc gibi sayı olmayan istekleri daha rotada 404 ile eler."
    ],
    examAngles: ["public/ ve .env güvenlik kuralı, hata ayıklamada laravel.log.", "Rota kısıtı ile abort(404) farkı.", "route() helper'ı neden sabit '/events/5' yazmaktan iyidir?"]
  },
  "ip2-h5": {
    intro: "Bütün kodları web.php rota dosyasına doldurmak kısa sürede karmaşaya yol açar. 5. haftada iş mantığını Controller'a, HTML şablonlarını ise Blade View katmanına ayırıyoruz.",
    sections: [
      { title: "1. Controller, Request ve Sorgu Parametresi", text: "Rota isteği [EventController::class, 'index'] aksiyonuna devreder. Rota parametresi hangi kayda baktığımızı (/events/5), sorgu parametresi ise filtre/arama seçeneğini ($request->query('q', '')) taşır. View yalnız Controller'ın compact()/with() ile verdiği veriyi bilir." },
      { title: "2. Blade, Layout Kalıtımı ve XSS Kalkanı", text: "Ortak üst menü ve alt bilgi layouts/app.blade.php içinde @yield('content') ile tutulur; alt sayfalar @extends('layouts.app') ve @section('content') ile doldurur. DİKKAT: @section('contents') yazım hatasında Laravel hata vermez, 200 OK ile boş sayfa basar! Kullanıcı metni her zaman {{ $x }} ile yazılır; {!! $x !!} ham HTML basıp XSS açığı yaratır." }
    ],
    codeWalkthrough: [
      "@forelse($events as $e) ... @empty ... @endforelse → Hem döngüyü hem boş liste mesajını tek blokta çözer.",
      "{{ $event->title }} → HTML etiketlerini (&lt;script&gt;) kaçırarak XSS'i önler."
    ],
    examAngles: ["@section adı yanlışsa (200 boş sayfa) vs @extends dosya adı yanlışsa (500 View not found) farkı.", "{{ }} ile {!! !!} farkı ve XSS."]
  },
  "ip2-h6": {
    intro: "6. haftada sabit PHP dizilerini bırakıp gerçek veritabanına geçiyoruz: tabloları kodla (Migration) kuruyor ve her tabloyu bir PHP sınıfıyla (Eloquent Model) yönetiyoruz.",
    sections: [
      { title: "1. Migration ve Eloquent Model", text: "Migration veritabanı şemasının sürüm kontrolüdür (php artisan migrate). Eloquent Model ise veritabanı tablosunu nesne olarak temsil eder: Event modeli otomatik events tablosuna bağlanır." },
      { title: "2. Toplu Atama ($fillable) ve Tinker CRUD", text: "Event::create([...]) ile tek satırda kayıt eklemek için modelde protected $fillable = [...] tanımlanmalıdır. $fillable hiç yoksa MassAssignmentException çıkar; dizide olup $fillable'da olmayan bir alan ise sessizce atılır (hata vermez, null kalır!)." }
    ],
    codeWalkthrough: [
      "protected $fillable = ['title', 'description', 'capacity']; → Toplu atamaya izin verilen alan listesi (tablo sütunu tanımlamaz!).",
      "php artisan migrate → Bekleyen tüm migration dosyalarını veritabanına uygular."
    ],
    examAngles: ["'$fillable tablo sütunlarını tanımlar' tuzağı.", "$fillable hiç yoksa (MassAssignmentException) vs tek alan eksikse (sessizce atılır) farkı."]
  },
  "ip2-h7": {
    intro: "Vize öncesi son haftada gerçek sayfalar artık veritabanından canlı okuyor: Eloquent sorgu zincirleri, Seeder ile test verisi, Sayfalama (Pagination) ve Route Model Binding.",
    sections: [
      { title: "1. Eloquent Sorgu Zinciri, find vs findOrFail ve Seeder", text: "Event::where('category', 'web')->orderBy('id') henüz sorguyu çalıştırmaz, sadece tarifi kurar; sonuna get(), first(), count() veya paginate() eklenince SQL çalışır. find($id) bulamazsa null, findOrFail($id) ise otomatik 404 döndürür. Seeder test verisi ekler; en temiz sıfırlama komutu php artisan migrate:fresh --seed'dir." },
      { title: "2. Sayfalama (total vs count) ve Route Model Binding", text: "paginate(5) veriyi sayfalara böler; Blade'de $events->links() sayfa numaralarını çizer, withQueryString() arama parametresini korur. TUZAK: count($events) sadece o sayfadaki satır sayısını verir; toplam kayıt sayısı $events->total()'dır! Route Model Binding'de {event} ile (Event $event) eşleşince Laravel kaydı otomatik çeker, yoksa 404 verir." }
    ],
    codeWalkthrough: [
      "public function show(Event $event) → Manuel findOrFail($id) yazmadan kaydı otomatik çözer.",
      "$events->total() vs count($events) → Tüm sonuç sayısı vs mevcut sayfadaki satır sayısı."
    ],
    examAngles: ["404'ün 3 kaynağı: rota kısıtı, findOrFail/Binding kayıt yok, manuel abort(404).", "count($events) vs $events->total() tuzağı."]
  },

  "oop-h1": {
    intro: "Java yolculuğunun başlangıcı: ilk programın derlenip JVM üzerinde nasıl çalıştığı, JDK/JRE/JVM üçlüsü, ilkel veri türleri ve aritmetik işleç tuzakları.",
    sections: [
      { title: "1. Derleme–Çalıştırma Akışı ve JDK / JRE / JVM", text: "Java kodu .java dosyasına yazılır; javac bunu platformdan bağımsız bayt koduna (.class) çevirir, java komutu ise JVM üzerinde çalıştırır. Sadece dosya kaydetmek derlemek değildir! Program yazmak için javac içeren JDK gerekir; JRE yalnız çalıştırır. (java -version çalışması JDK olduğunu kanıtlamaz, javac -version gerekir.)" },
      { title: "2. İlkel Türler ve Aritmetik İşleç Tuzakları", text: "Para hesabında ondalık kayması (0.1 + 0.2) olmaması için tutarlar kuruş cinsinden int/long tutulur. Tam sayı bölmesinde kesir atılır (7 / 2 = 3); bu yüzden yüzde veya oran hesabında önce çarpıp sonra bölmek gerekir! + işleci bir taraf String olunca soldan sağa metin birleştirmeye döner." }
    ],
    codeWalkthrough: [
      "javac Fis.java && java Fis → Önce derler (dosya adı), sonra çalıştırır (sınıf adı).",
      "int fiyat = 12550; → 125,50 TL'yi kuruş olarak tam hassasiyetle saklar."
    ],
    examAngles: ["JDK / JRE / JVM farkı ve java -version tuzağı.", "Tam sayı bölmesi ve 'Sonuç: ' + 3 + 4 ('Sonuç: 34') vs ('Sonuç: ' + (3 + 4)) çıktısı."]
  },
  "oop-h2": {
    intro: "Sabit sayılarla çalışan programı kullanıcıdan klavye girdisi alan, taşmaya dikkat eden, String işleyen ve printf ile düzenli fiş basan hale getiriyoruz.",
    sections: [
      { title: "1. Scanner ve nextInt() → nextLine() Tuzağı", text: "girdi.nextInt() yalnız sayıyı okur, kullanıcının bastığı Enter'ı (\\n) tamponda bırakır. Hemen arkasından girdi.nextLine() çağırırsan o kalan boş Enter'ı okur ve metni atlar! Çözüm: araya bir tane boş girdi.nextLine(); koymaktır." },
      { title: "2. Tür Dönüşümü, Sessiz Taşma, String ve printf", text: "İşlemin türü sol taraftaki değişkene göre değil, sağdaki işlenenlere göre belirlenir — iki int çarpılırken int sınırını (~2.14 milyar) aşarsa sessizce taşar (negatif sayı çıkar)! Önlemek için en az bir yan 100000L (long) yazılır. String karşılaştırması asla == ile değil .equals() ile yapılır; substring(a, b) bitiş indisini dahil etmez." }
    ],
    codeWalkthrough: [
      "girdi.nextLine(); → nextInt() sonrası tamponda kalan satır sonunu temizler.",
      "System.out.printf(\"%d,%02d TL%n\", kurus / 100, kurus % 100); → 5 kuruşu '05' şeklinde iki haneli basar."
    ],
    examAngles: ["nextInt() sonrası nextLine() neden boş okur?", "int * int taşması ve long L öneki.", "String == vs equals(), substring(1, 4) ve indexOf() (-1)."]
  },
  "oop-h3": {
    intro: "Programın koşullara göre karar vermesi (if/switch) ve işlemleri tekrarlaması (while/do-while/for) bu haftanın konusu — özellikle kısa devre ve switch içindeki break tuzağı sınav klasiğidir.",
    sections: [
      { title: "1. Karar Yapıları, Kısa Devre (&& / ||) ve switch", text: "if / else if zincirinde ilk doğru olan dal çalışır, kalanlar atlanır. && işleci soldaki yanlışsa sağdakini HİÇ ÇALIŞTIRMAZ (kısa devre) — bu yüzden sıfıra bölme veya null kontrolü daima SOLA yazılır (adet > 0 && toplam / adet > 10). Java 21 ok switch'inde (case 1 -> ...) alt dala düşme yoktur." },
      { title: "2. Döngüler, break ve continue", text: "Tur sayısı belliyse for, koşula bağlıysa while, en az 1 kez çalışacaksa do-while seçilir. İç içe döngüde içteki break YALNIZ iç döngüyü bitirir; while içindeki switch'te yazılan break ise YALNIZ switch'i bitirir (döngüyü bitirmez!)." }
    ],
    codeWalkthrough: [
      "if (secim == 0) break; → while(true) menü döngüsünden çıkmak için break switch'ten önce yazılır.",
      "case 1 -> ... → Modern ok switch'te fall-through (aşağı düşme) olmaz."
    ],
    examAngles: ["switch içindeki break while döngüsünü bitirir mi? (Hayır!)", "İç içe döngüde break ve continue ile kaç tur döndüğü.", "Kısa devrede koruyan koşulun sol/sağ sırası."]
  },
  "oop-h4": {
    intro: "Onlarca ürünün fiyatını ve stoğunu ayrı değişkenlerle tutamayız. 4. haftada diziler, gelişmiş for tuzağı, referans paylaşımı ve IntelliJ Hata Ayıklayıcı (Debugger) mantığını öğreniyoruz.",
    sections: [
      { title: "1. Dizi, Sınır Hatası ve Gelişmiş for Tuzağı", text: "Dizi indisleri 0'dan length - 1'e kadardır; i <= dizi.length yazmak ArrayIndexOutOfBoundsException fırlatır. Gelişmiş for (for (int s : stoklar)) okumak için harikadır ama s elemanın KOPYASIDIR — s = 0 yapmak diziyi asla değiştirmez! Ayrıca int[] b = a; yeni dizi üretmez, iki değişken aynı diziyi paylaşır." },
      { title: "2. Hata Ayıklayıcı (Debugger) Disiplini", text: "Kesme noktası (breakpoint) konup Debug ile çalıştırıldığında program o satıra gelince DURUR — yani vurgulanan satır HENÜZ ÇALIŞMAMIŞTIR! Değişkenler o satırdan bir önceki hali gösterir; Step Over (F8) satırı çalıştırır." }
    ],
    codeWalkthrough: [
      "for (int i = 0; i < stoklar.length; i++) stoklar[i] = 0; → Dizinin gerçek elemanlarını günceller.",
      "int[] b = a; → Kopya değil referans paylaşımı (iki değişken, tek dizi)."
    ],
    examAngles: ["Gelişmiş for içinde atama neden diziyi değiştirmez?", "Debugger'da vurgulanan satır çalışmış mıdır? (Hayır!)", "Paralel dizilerde kapasite (length) vs doluluk (urunSayisi)."]
  },
  "oop-h5": {
    intro: "Tekrarlanan işleri metotlara bölmeyi, aynı isimle farklı parametreli metot yazmayı (aşırı yükleme) ve Java'nın Stack/Heap bellek modelini öğreniyoruz.",
    sections: [
      { title: "1. Metotlar, Kapsam ve Aşırı Yükleme (Overloading)", text: "Her metot tek bir iş yapar; yerel değişkenler yalnız kendi bloğunda yaşar. Aynı sınıfta aynı adla ama FARKLI parametre türleri/sayısıyla birden çok metot yazmaya Aşırı Yükleme denir (dönüş türü tek başına fark sayılmaz!). Hangi metodun çağrılacağı derleme zamanında belirlenir." },
      { title: "2. Yığın (Stack), Öbek (Heap) ve Değerle Aktarım", text: "Her metot çağrısı Stack'te bir çerçeve (frame) açar; diziler ise Heap'te yaşar. Java'da TÜM parametreler (diziler dahil!) DEĞERLE aktarılır (referansın kopyası gider): metot içinden a[0] = 99 ortak diziyi değiştirir, ama a = new int[4] yalnız yerel referansı değiştirir — çağıran hiç etkilenmez!" }
    ],
    codeWalkthrough: [
      "a[0] = 99; → Referans kopyası aynı Heap dizisini gösterdiği için çağıran değişikliği görür.",
      "a = new int[4]; → Metodun yerel kopyasını yeni diziye yöneltir; çağıranın dizisi eskisi gibi kalır."
    ],
    examAngles: ["Değerle aktarım çıktı tahmini: int, a[0]=..., a=new int[...].", "Aşırı yükleme (Overloading) ile Ezme (Overriding) farkı."]
  },
  "oop-h6": {
    intro: "Paralel dizilerle ürün yönetmek (kodlar[i], adlar[i], stoklar[i]) kırılgandır. 6. haftada nesne tabanlı programlamanın kalbine giriyoruz: Sınıf, Nesne, Kurucu, this ve static.",
    sections: [
      { title: "1. Sınıf, Nesne, Kimlik ve new Urun[4] Tuzağı", text: "Sınıf kalıp, new ile Heap'te kurulan nesne gerçek varlıktır. Aynı kod ve ada sahip iki new Urun(...) nesnesi farklı kimliktedir (u1 == u2 → false!). new Urun[4] yazdığında bellekte 4 boş referans kutusu açılır ama HİÇ Urun nesnesi oluşturulmaz (hepsi null'dur)." },
      { title: "2. Kurucu, this ve static Bağlam", text: "Kurucu sınıf adıyla aynıdır ve dönüş türü yoktur; bir kurucu yazıldığında Java'nın parametresiz varsayılan kurucusu kaybolur. static üye sınıfa aittir ve tektir (ör. toplam üretilen nesne sayacı); static metodun this'i olmadığı için örnek alanına doğrudan erişemez." }
    ],
    codeWalkthrough: [
      "static int uretilenSayi = 0; → Tüm Urun nesnelerinin paylaştığı tek sınıf sayacı.",
      "this.kod = kod; → Sol taraf nesnenin alanı, sağ taraf kurucu parametresi."
    ],
    examAngles: ["new Urun[4] kaç ürün nesnesi oluşturur? (0!)", "non-static variable from static context hatasında doğru vs yanlış çözüm.", "Kurucu yazılınca varsayılan kurucuya ne olur? (Silinir)."]
  },
  "oop-h7": {
    intro: "Tek dosyalık alıştırmalardan gerçek çok paketli projelere geçiş: kim hangi alana dokunabilir, kapsülleme gerçekten nedir ve final neyi korur?",
    sections: [
      { title: "1. Paketler, import ve 4 Erişim Düzeyi", text: "Paket klasör yapısına karşılık gelir ve package satırı dosyanın ilk deyimidir. import yalnız tam adı kısaltır, gizli bir üyeye erişim izni vermez! 4 düzey: private (yalnız sınıf) · paket erişimi (aynı paket) · protected (paket + alt sınıf kendi türü) · public (her yer). Kural: her üyeye en dar gereken düzey!" },
      { title: "2. Gerçek Kapsülleme, final ve Kurucu Zinciri (this(...))", text: "Kapsülleme alanları private yapıp her alana kuralsız setter koymak DEĞİLDİR! Nesnenin değişmez koşulunu (ör. bakiye >= 0, kod boş değil) kurucuda ve her metotta korumaktır. final değişken yeniden atanamaz ama gösterdiği nesnenin içi kurallı metotla değişebilir. this(...) ile bir kurucu başka kurucuyu çağırarak doğrulamayı tek yerde toplar." }
    ],
    codeWalkthrough: [
      "if (bakiye <= 0) throw new IllegalArgumentException(); → Önce denetle, sonra ata (geçersiz nesne hiç doğmaz!).",
      "private final String kod; → Kurucuda tam bir kez atanır, sonra değiştirilemez."
    ],
    examAngles: ["Paketli projede javac -d out -sourcepath src ve java -cp out tam.Ad komutları.", "Kapsülleme tuzağı ve final nesne referansı tuzağı."]
  }
});

window.STUDY_MIDTERM.quizzes.ip2 = [
  { id: "ip2-mq1", week: "H1", isFinal: false, q: "Kullanıcı oturumunda (session) gerçek veriler nerede saklanır, tarayıcıda ne tutulur?", opts: ["Hepsi tarayıcıda çerezde", "Veri sunucuda, tarayıcıda yalnız oturum kimliği (ID)", "Veri URL adresinde", "Veri HTML içinde gizli"], ans: 1, exp: "Oturum verisi sunucudadır; tarayıcıda sadece o oturumu tanıtan kimlik (session ID) çerez olarak tutulur." },
  { id: "ip2-mq2", week: "H2", isFinal: false, q: "PHP'de $web = new Etkinlik(); ardından $kopya = $web; yazılırsa bellekte kaç Etkinlik nesnesi vardır?", opts: ["2", "1 (iki değişken aynı nesneyi gösterir)", "0", "Hata verir"], ans: 1, exp: "Nesneyi yalnız new oluşturur; $kopya = $web; aynı nesneye ikinci bir referans verir." },
  { id: "ip2-mq3", week: "H3", isFinal: false, q: "Composer kullanılan bir Laravel projesinde hangi iki dosya teslim edilir, hangi klasör teslim EDİLMEZ?", opts: ["vendor/ teslim edilir, composer.lock edilmez", "composer.json ve composer.lock teslim edilir, vendor/ edilmez", "Sadece vendor/ teslim edilir", "Hiçbiri teslim edilmez"], ans: 1, exp: "composer.json ve composer.lock teslim edilir; vendor/ teslim edilmez çünkü composer install onu geri kurar." },
  { id: "ip2-mq4", week: "H4", isFinal: false, q: "Laravel'de tarayıcıya doğrudan açık olan tek klasör hangisidir?", opts: ["app/", "routes/", "public/", "resources/"], ans: 2, exp: "Güvenlik için web kök dizini yalnız public/ klasörüdür; .env ve kaynak kodlar dışarıdan doğrudan okunamaz." },
  { id: "ip2-mq5", week: "H5", isFinal: false, q: "Blade şablonunda @extends('layouts.ap') (dosya adı yanlış) yazıldığında ne olur?", opts: ["200 OK boş sayfa döner", "500 · View [layouts.ap] not found hatası verir", "404 döner", "Otomatik layouts.app'i açar"], ans: 1, exp: "@section adı yanlışsa 200 boş sayfa döner; ama @extends dosya adı yanlışsa 500 View not found hatası çıkar!" },
  { id: "ip2-mq6", week: "H6", isFinal: false, q: "Event modelinde $fillable = ['title'] tanımlıyken Event::create(['title' => 'A', 'description' => 'B']) çalıştırılırsa ne olur?", opts: ["MassAssignmentException fırlatır", "Kayıt oluşur ama description sessizce atılır (null kalır)", "İkisi de kaydedilir", "500 hatası verir"], ans: 1, exp: "$fillable hiç yoksa MassAssignmentException çıkar; ama $fillable varken listede olmayan alan sessizce atılır!" },
  { id: "ip2-mq7", week: "H7", isFinal: false, q: "Toplam 12 etkinlik paginate(5) ile 3. sayfada (/events?page=3) gösterilirken count($events) ve $events->total() sırasıyla kaç döner?", opts: ["12 ve 12", "2 ve 12", "5 ve 12", "3 ve 12"], ans: 1, exp: "3. sayfada 2 satır kaldığı için count($events)=2, tüm kayıtların toplamı olan $events->total() ise 12 döner." }
];

window.STUDY_MIDTERM.quizzes.oop1 = [
  { id: "oop-mq1", week: "H1", isFinal: false, q: "Java'da 'Toplam: ' + 3 + 4 ifadesinin çıktısı nedir?", opts: ["Toplam: 7", "Toplam: 34", "Derleme hatası", "34"], ans: 1, exp: "+ soldan sağa çalışır: 'Toplam: ' + 3 → 'Toplam: 3', sonra + 4 → 'Toplam: 34' olur." },
  { id: "oop-mq2", week: "H2", isFinal: false, q: "Scanner ile girdi.nextInt() okuduktan hemen sonra girdi.nextLine() çağırıldığında neden boş metin okunur?", opts: ["nextLine() bozuktur", "nextInt() satır sonu (Enter) karakterini tamponda bıraktığı için", "nextInt() metin okumayı kapatır", "Buffer dolduğu için"], ans: 1, exp: "nextInt() sayıyı alır ama Enter'ı bırakır; sonraki nextLine() o kalan satır sonunu okur. Araya bir boş nextLine() konur." },
  { id: "oop-mq3", week: "H3", isFinal: false, q: "if (adet > 0 && toplam / adet > 50) koşulunda adet == 0 ise neden ArithmeticException oluşmaz?", opts: ["Java 0'a bölmeye izin verir", "&& kısa devre yaptığı için sol taraf false olunca sağ taraf hiç çalıştırılmaz", "derleyici bölmeyi atlar", "sonuç 0 olur"], ans: 1, exp: "Kısa devre (short-circuit): && sol tarafı false ise sağ tarafı çalıştırmaz; koruyan koşul daima sola yazılır." },
  { id: "oop-mq4", week: "H4", isFinal: false, q: "int[] stoklar = {10, 20}; for (int s : stoklar) { s = 0; } sonrasında stoklar[0] kaçtır?", opts: ["0", "10 (gelişmiş for elemanın kopyasını verir, dizi değişmez)", "null", "Derleme hatası"], ans: 1, exp: "Gelişmiş for'daki değişken elemanın kopyasıdır; diziyi değiştirmek için sayaçlı for (stoklar[i] = 0) gerekir." },
  { id: "oop-mq5", week: "H5", isFinal: false, q: "Bir metot parametresi int[] a üzerinde (1) a[0] = 5; (2) a = new int[3]; yaparsa çağıran hangisini görür?", opts: ["İkisini de görür", "Yalnız (1) a[0] = 5 değişikliğini görür, yeni diziyi görmez", "Yalnız (2)'yi görür", "Hiçbirini görmez"], ans: 1, exp: "Java değeri (referansın kopyasını) aktarır: ortak Heap dizisinin elemanı değişir, ama yerel referansa yeni dizi atamak çağıranı etkilemez." },
  { id: "oop-mq6", week: "H6", isFinal: false, q: "Urun[] raf = new Urun[4]; satırı bellekte kaç tane Urun nesnesi oluşturur?", opts: ["4", "1", "0 (sadece 4 adet null referans kutusu içeren dizi oluşur)", "5"], ans: 2, exp: "new Urun[4] yalnızca dizi nesnesini oluşturur; 4 eleman da null'dur, tek bir Urun bile oluşturulmamıştır." },
  { id: "oop-mq7", week: "H7", isFinal: false, q: "Paketli bir Java projesinde package magaza.odeme; satırı dosyanın neresinde olmak zorundadır?", opts: ["Herhangi bir yerde", "import'lardan sonra", "Sınıfın içinde", "Yorumlar hariç dosyanın en ilk deyimi olarak"], ans: 3, exp: "package bildirimi her zaman dosyanın ilk deyimidir (import'lardan önce)." }
];

window.STUDY_MIDTERM.traps.ip2 = [
  { id: "ip2-mt1", week: "H2", isFinal: false, statement: "PHP'de $kopya = $web; satırı bellekte ikinci bir bağımsız nesne oluşturur.", isTrue: false, reason: "Yanlış! new olmadan yeni nesne oluşmaz; iki değişken aynı nesneyi gösterir." },
  { id: "ip2-mt2", week: "H2", isFinal: false, statement: "PHP'de private anahtar kelimesi veriyi gizleyerek güvenlik sağlar.", isTrue: false, reason: "Yanlış! print_r($web) değeri gösterir; private güvenlik değil, kuralın dışarıdan yanlışlıkla atlanmasını önleyen kapsüllemedir." },
  { id: "ip2-mt3", week: "H3", isFinal: false, statement: "vendor/ klasörünü silersem tüm paketleri tek tek baştan seçip kurmam gerekir.", isTrue: false, reason: "Yanlış! composer install, composer.lock içindeki birebir aynı sürümleri otomatik geri kurar." },
  { id: "ip2-mt4", week: "H5", isFinal: false, statement: "Blade'de {{ $name }} etiketleri yazı olarak gösteriyor; bunu düzeltmek için {!! $name !!} kullanmalıyız.", isTrue: false, reason: "Yanlış! {{ }} bilerek kaçırır (XSS koruması); kullanıcı metnini {!! !!} ile basmak XSS güvenlik açığı oluşturur." },
  { id: "ip2-mt5", week: "H7", isFinal: false, statement: "Sayfalanmış $events üzerinde count($events) bulunan toplam kayıt sayısını verir.", isTrue: false, reason: "Yanlış! count($events) yalnız o sayfadaki satırları sayar; toplam sayı $events->total()'dır." }
];

window.STUDY_MIDTERM.traps.oop1 = [
  { id: "oop-mt1", week: "H3", isFinal: false, statement: "İç içe iki for döngüsünde iç döngüdeki break komutu iki döngüyü birden sonlandırır.", isTrue: false, reason: "Yanlış! break yalnız en yakın (iç) döngüyü bitirir; dış döngü bir sonraki turdan devam eder." },
  { id: "oop-mt2", week: "H4", isFinal: false, statement: "for (int stok : stoklar) { stok = 0; } döngüsü dizideki tüm stokları sıfırlar.", isTrue: false, reason: "Yanlış! Gelişmiş for elemanın kopyasını verir; diziyi değiştirmek için sayaçlı for (stoklar[i] = 0) gerekir." },
  { id: "oop-mt3", week: "H6", isFinal: false, statement: "Urun[] liste = new Urun[4]; satırı 4 adet boş Urun nesnesi oluşturur.", isTrue: false, reason: "Yanlış! Yalnız 4 adet null referans barındıran dizi nesnesi oluşur; hiç Urun nesnesi yaratılmaz." },
  { id: "oop-mt4", week: "H2", isFinal: false, statement: "long sonuc = 100000 * 100000; sol taraf long olduğu için taşma olmaz.", isTrue: false, reason: "Yanlış! Sağdaki iki sayı int olduğu için çarpma int olarak taşar; en az biri 100000L yazılmalıdır." },
  { id: "oop-mt5", week: "H7", isFinal: false, statement: "import magaza.odeme.*; komutu alt paketlerdeki (magaza.odeme.kart) sınıfları da içe aktarır.", isTrue: false, reason: "Yanlış! Yıldız (*) yalnız o paketin doğrudan içindeki sınıfları getirir, alt paketleri getirmez." }
];

window.STUDY_MIDTERM.flashcards.ip2 = [
  { id: "ip2-mf1", week: "H1", isFinal: false, front: "Çerez (Cookie) ile Oturum (Session) arasındaki temel fark?", back: "Çerez tarayıcıdadır (kullanıcı değiştirebilir); oturum verisi sunucudadır, tarayıcıda yalnız oturum ID'si durur." },
  { id: "ip2-mf2", week: "H3", isFinal: false, front: "composer.json, composer.lock ve vendor/ hangileri teslim edilir?", back: "composer.json ve composer.lock teslim edilir; vendor/ teslim EDİLMEZ (composer install geri kurar)." },
  { id: "ip2-mf3", week: "H5", isFinal: false, front: "@section('contents') hatası vs @extends('layouts.ap') hatası?", back: "@section adı yanlışsa 200 OK boş sayfa döner; @extends dosyası yanlışsa 500 View not found hatası çıkar." },
  { id: "ip2-mf4", week: "H7", isFinal: false, front: "Sayfalamada count($events) ile $events->total() farkı?", back: "count($events) yalnız o sayfadaki kayıt adedini, $events->total() ise tüm sayfalardaki toplam kayıt sayısını verir." },
  { id: "ip2-mf5", week: "H7", isFinal: false, front: "Laravel'de 404 Not Found'un 3 temel kaynağı?", back: "1) Rota biçim kısıtı (whereNumber), 2) findOrFail / Route Model Binding kayıt bulamaması, 3) Manuel abort(404)." }
];

window.STUDY_MIDTERM.flashcards.oop1 = [
  { id: "oop-mf1", week: "H1", isFinal: false, front: "JDK, JRE ve JVM arasındaki fark?", back: "JVM bayt kodunu çalıştırır; JRE = JVM + kütüphane (çalıştırana); JDK = JRE + javac derleyici (yazana)." },
  { id: "oop-mf2", week: "H2", isFinal: false, front: "nextInt() sonrası nextLine() neden atlar, nasıl çözülür?", back: "nextInt() satır sonu (Enter) karakterini tamponda bırakır; araya bir tane boş girdi.nextLine(); yazılır." },
  { id: "oop-mf3", week: "H4", isFinal: false, front: "Debugger kesme noktasında durduğunda vurgulanan satır çalışmış mıdır?", back: "Hayır! Henüz çalışmamıştır; Variables paneli o satırdan önceki durumu gösterir." },
  { id: "oop-mf4", week: "H5", isFinal: false, front: "Aşırı yükleme (Overloading) imzası nelerden oluşur?", back: "Metot adı + parametre türleri/sırası (dönüş türü imzaya dahil değildir!). Seçim derleme zamanında yapılır." },
  { id: "oop-mf5", week: "H6", isFinal: false, front: "Sınıfa kendi kurucumuzu yazınca varsayılan kurucuya ne olur?", back: "Java'nın otomatik sağladığı parametresiz varsayılan kurucu artık üretilmez (silinir)." }
];
