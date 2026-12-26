// ÇOMÜ BP 2. Sınıf — Kritik Final Tekrar Kampı Soru Bankası (+151 Yeni Soru)
// Tüm derslerin en yüksek puanlı deney ve sınav odaklarına yönelik ek pratik havuzu.
// VT I için GROUP BY / HAVING 2. döneme ertelendiğinden bilinçli olarak hariç tutulmuştur.

window.STUDY_CRITICAL_DRILL = {
  // =========================================================================
  // 1) ÇOKTAN SEÇMELİ KRİTİK TESTLER (+93 SORU)
  // =========================================================================
  quizzes: {
    gomulu: [
      {
        id: "cd-gom-q1", week: "Deney 7", isFinal: true, isCritical: true,
        q: "Arduino Uno'da analogRead(A0) fonksiyonunun döndürebileceği değer aralığı hangisidir?",
        opts: ["0 – 255", "0 – 1023", "0 – 5", "1 – 180"],
        ans: 1,
        exp: "Arduino Uno 10-bit ADC kullanır: 2^10 = 1024 seviye → 0 ile 1023 arası tam sayı döner."
      },
      {
        id: "cd-gom-q2", week: "Deney 7", isFinal: true, isCritical: true,
        q: "Arduino Uno'da analogWrite(pin, deger) PWM çıkışı için 'deger' aralığı nedir?",
        opts: ["0 – 1023", "0 – 180", "0 – 255", "-255 – 255"],
        ans: 2,
        exp: "PWM çıkışı 8-bit çözünürlüklüdür; görev döngüsü 0 (%0) ile 255 (%100) arasındadır."
      },
      {
        id: "cd-gom-q3", week: "Deney 7", isFinal: true, isCritical: true,
        q: "Aşağıdaki Arduino Uno pinlerinden hangileri donanımsal PWM (~) çıkışını destekler?",
        opts: ["0, 1, 2, 4, 7, 8", "3, 5, 6, 9, 10, 11", "A0, A1, A2, A3, A4, A5", "2, 4, 6, 8, 10, 12"],
        ans: 1,
        exp: "Arduino Uno'da ~ işaretli PWM pinleri 3, 5, 6, 9, 10 ve 11'dir."
      },
      {
        id: "cd-gom-q4", week: "Deney 7", isFinal: true, isCritical: true,
        q: "Potansiyometreden okunan 512 değeri map(val, 0, 1023, 0, 255) ile dönüştürüldüğünde yaklaşık kaç olur?",
        opts: ["64", "127", "180", "255"],
        ans: 1,
        exp: "512 / 1023 ≈ 0.5 olduğundan 0–255 aralığında yaklaşık 127 (tam yarı parlaklık) elde edilir."
      },
      {
        id: "cd-gom-q5", week: "Deney 8", isFinal: true, isCritical: true,
        q: "Standart bir servo motoru 9. pine bağlamak için setup() içinde hangi satır yazılır?",
        opts: ["pinMode(9, SERVO);", "myservo.attach(9);", "Servo.begin(9);", "myservo.write(9);"],
        ans: 1,
        exp: "Servo.h kütüphanesinde pin bağlantısı servoNesnesi.attach(pin) metoduyla yapılır."
      },
      {
        id: "cd-gom-q6", week: "Deney 8", isFinal: true, isCritical: true,
        q: "Potansiyometre değerini servo açısına çevirmek için doğru map() çağrısı hangisidir?",
        opts: ["map(val, 0, 255, 0, 180);", "map(val, 0, 180, 0, 1023);", "map(val, 0, 1023, 0, 180);", "map(val, 0, 1023, 0, 360);"],
        ans: 2,
        exp: "ADC girişi 0–1023, standart servo açı aralığı ise 0–180 derecedir."
      },
      {
        id: "cd-gom-q7", week: "Deney 8", isFinal: true, isCritical: true,
        q: "Servo motor kodunun en üstünde hangi kütüphane eklenmelidir?",
        opts: ["#include <Servo.h>", "#include <Motor.h>", "#define Servo.h", "import Servo;"],
        ans: 0,
        exp: "Arduino'da C++ kütüphaneleri #include <Servo.h> (noktalı virgülsüz) ile dahil edilir."
      },
      {
        id: "cd-gom-q8", week: "Deney 9", isFinal: true, isCritical: true,
        q: "DHT11 sensöründen santigrat sıcaklık ve yüzde nem okumak için hangi metot çifti kullanılır?",
        opts: ["dht.getTemp() / dht.getHum()", "dht.readTemperature() / dht.readHumidity()", "analogRead(DHT) / digitalRead(DHT)", "dht.temperature() / dht.humidity()"],
        ans: 1,
        exp: "Adafruit DHT kütüphanesinde sıcaklık readTemperature(), nem ise readHumidity() ile okunur."
      },
      {
        id: "cd-gom-q9", week: "Deney 9", isFinal: true, isCritical: true,
        q: "DHT11 sensöründen okuma başarısız olduğunda bunu yakalamak için hangi kontrol kullanılır?",
        opts: ["if (t == -1)", "if (isnan(t) || isnan(h))", "if (t.isNull())", "if (dht.fail())"],
        ans: 1,
        exp: "Başarısız DHT okuması NaN (Not a Number) döndürür; isnan() ile kontrol edilir."
      },
      {
        id: "cd-gom-q10", week: "Deney 9", isFinal: true, isCritical: true,
        q: "DHT11 kütüphanesini setup() içinde başlatan komut hangisidir?",
        opts: ["dht.start();", "dht.attach(2);", "dht.begin();", "DHT.init();"],
        ans: 2,
        exp: "Sensör haberleşmesi setup() içinde dht.begin(); çağrısıyla başlatılır."
      },
      {
        id: "cd-gom-q11", week: "Deney 10", isFinal: true, isCritical: true,
        q: "HC-SR04 ultrasonik sensöründe ses dalgası göndermek için trigPin sırası hangisidir?",
        opts: [
          "HIGH 2µs → LOW 10µs → HIGH",
          "LOW 2µs → HIGH 10µs → LOW",
          "HIGH 10ms → LOW 10ms",
          "analogWrite(trigPin, 128)"
        ],
        ans: 1,
        exp: "Önce LOW (2 µs) temizleme, ardından 10 µs HIGH tetik darbesi ve tekrar LOW yapılır."
      },
      {
        id: "cd-gom-q12", week: "Deney 10", isFinal: true, isCritical: true,
        q: "HC-SR04'te pulseIn(echoPin, HIGH) 1164 mikrosaniye döndürdüyse mesafe yaklaşık kaç cm'dir?",
        opts: ["10 cm", "20 cm", "40 cm", "68 cm"],
        ans: 1,
        exp: "mesafe = sure / 58.2 (veya sure * 0.034 / 2) → 1164 / 58.2 ≈ 20 cm."
      },
      {
        id: "cd-gom-q13", week: "Deney 10", isFinal: true, isCritical: true,
        q: "HC-SR04 mesafe formülünde neden 2'ye bölünür?",
        opts: [
          "Sensör 2 kez ölçüm aldığı için",
          "Ses dalgası engele gidip geri döndüğü için (gidiş + dönüş = 2 × mesafe)",
          "Sıcaklık düzeltmesi için",
          "Arduino 16 MHz çalıştığı için"
        ],
        ans: 1,
        exp: "pulseIn() gidiş + dönüş toplam süresini ölçer; tek yön mesafe için 2'ye bölünür."
      },
      {
        id: "cd-gom-q14", week: "Deney 10", isFinal: true, isCritical: true,
        q: "HC-SR04 sensöründe trigPin ve echoPin'in pinMode yönleri nasıl olmalıdır?",
        opts: [
          "trigPin: INPUT, echoPin: OUTPUT",
          "İkisi de OUTPUT",
          "trigPin: OUTPUT, echoPin: INPUT",
          "İkisi de INPUT"
        ],
        ans: 2,
        exp: "trigPin tetik darbesi üretir (OUTPUT); echoPin dönen sinyali okur (INPUT)."
      },
      {
        id: "cd-gom-q15", week: "Deney 11", isFinal: true, isCritical: true,
        q: "Araç Park Sensörü kodunda mesafe() fonksiyonu bir cm değeri döndürecekse başlığı nasıl yazılır?",
        opts: ["void mesafe()", "int mesafe()", "setup mesafe()", "return mesafe()"],
        ans: 1,
        exp: "Değer döndüren özel fonksiyonlarda void yerine dönüş türü (int veya float) yazılır."
      },
      {
        id: "cd-gom-q16", week: "Deney 11", isFinal: true, isCritical: true,
        q: "Park sensöründe engel yaklaştıkça duduk() bip aralığı nasıl değişmelidir?",
        opts: [
          "Aralık uzar (daha seyrek öter)",
          "Aralık kısalır (daha sık öter, çok yakında sürekli)",
          "Frekans her zaman 0 Hz olur",
          "tone() yerine delay(5000) kullanılır"
        ],
        ans: 1,
        exp: "Mesafe küçüldükçe bekleme süresi (delay) azalır ve uyarı sesi hızlanır."
      },
      {
        id: "cd-gom-q17", week: "Deney 12", isFinal: true, isCritical: true,
        q: "16×2 karakter LCD ekranı başlatmak için setup() içinde hangi komut kullanılır?",
        opts: ["lcd.start(2, 16);", "lcd.begin(16, 2);", "lcd.init(16, 2);", "Serial.begin(16, 2);"],
        ans: 1,
        exp: "LiquidCrystal kütüphanesinde sütun sayısı önce gelir: lcd.begin(16, 2);"
      },
      {
        id: "cd-gom-q18", week: "Deney 12", isFinal: true, isCritical: true,
        q: "16×2 LCD'de 2. satırın en başına (sol alt köşe) yazı yazmak için hangisi çağrılır?",
        opts: ["lcd.setCursor(1, 0);", "lcd.setCursor(0, 1);", "lcd.setCursor(2, 1);", "lcd.setCursor(1, 2);"],
        ans: 1,
        exp: "İndisler 0'dan başlar ve sıra (sutun, satir) şeklindedir: 0. sütun, 1. satır → (0, 1)."
      },
      {
        id: "cd-gom-q19", week: "Deney 12", isFinal: true, isCritical: true,
        q: "Seri Monitör'den gelen yeni bir metin/karakter olup olmadığını kontrol eden ifade hangisidir?",
        opts: ["Serial.ready()", "Serial.available() > 0", "Serial.read() == true", "Serial.listen()"],
        ans: 1,
        exp: "Serial.available() tamponda okunmayı bekleyen byte sayısını döndürür; > 0 ise veri vardır."
      },
      {
        id: "cd-gom-q20", week: "Deney 12", isFinal: true, isCritical: true,
        q: "16×2 LCD'de '123' yazdıktan sonra üzerine '9' yazıldığında '923' görünmesini önlemek için ne yapılır?",
        opts: ["lcd.reset();", "lcd.clear();", "noTone(lcd);", "lcd.stop();"],
        ans: 1,
        exp: "lcd.clear(); önceki karakterleri silip imleci (0, 0) noktasına alır."
      },
      {
        id: "cd-gom-q21", week: "Deney 3", isFinal: true, isCritical: true,
        q: "'#define Do 131;' şeklinde noktalı virgül konulursa ne olur?",
        opts: [
          "Daha net ses çıkar",
          "Derleyici ön işlemci yerine ';' koyduğu için sözdizimi hatası oluşur",
          "Frekans 2 katına çıkar",
          "Hiçbir sorun olmaz"
        ],
        ans: 1,
        exp: "#define bir metin değiştirme direktifidir; sonuna ';' konmaz."
      },
      {
        id: "cd-gom-q22", week: "Deney 4", isFinal: true, isCritical: true,
        q: "Adafruit_NeoPixel'de renk ayarlandıktan sonra LED'in fiziksel olarak yanması için hangi metot şarttır?",
        opts: ["pixels.begin();", "pixels.update();", "pixels.show();", "pixels.write();"],
        ans: 2,
        exp: "setPixelColor yalnız belleği günceller; veriyi LED'e aktaran komut pixels.show();'dur."
      },
      {
        id: "cd-gom-q23", week: "Deney 5", isFinal: true, isCritical: true,
        q: "INPUT_PULLUP ile bağlanmış bir butona basıldığında digitalRead(pin) hangi değeri döndürür?",
        opts: ["HIGH (1)", "LOW (0)", "512", "1023"],
        ans: 1,
        exp: "INPUT_PULLUP aktif-LOW mantığıyla çalışır: serbestken HIGH, basıldığında LOW okunur."
      },
      {
        id: "cd-gom-q24", week: "Deney 3", isFinal: true, isCritical: true,
        q: "tone(10, 440, 500); komutundan sonra delay(500); yazılmasının sebebi nedir?",
        opts: [
          "tone() sesi yükseltir",
          "tone() asenkron çalışıp kodu bekletmez; sonraki nota anında üzerine binmesin diye delay eklenir",
          "Arduino 440 Hz çalamaz",
          "Pin yönünü sıfırlamak için"
        ],
        ans: 1,
        exp: "tone() zamanlayıcıyla arka planda çalar ve sonraki satıra hemen geçer."
      }
    ],

    oop1: [
      {
        id: "cd-oop-q1", week: "H10 · Polymorphism", isFinal: true, isCritical: true,
        q: "Urun u = new FizikselUrun(...); satırında derleyici ve JVM sırasıyla hangi türlere bakar?",
        opts: [
          "İkisi de FizikselUrun",
          "Derleyici Urun (derleme türü), JVM FizikselUrun (çalışma türü)",
          "Derleyici FizikselUrun, JVM Urun",
          "İkisi de Object"
        ],
        ans: 1,
        exp: "Erişilebilir metotları derleyici static (Urun) türünden, çalışacak @Override gövdesini JVM runtime (FizikselUrun) türünden seçer."
      },
      {
        id: "cd-oop-q2", week: "H10 · Polymorphism", isFinal: true, isCritical: true,
        q: "Bir alt sınıf nesnesinin üst sınıf referansına atanmasına (Urun u = new DijitalUrun();) ne denir?",
        opts: ["Downcasting", "Upcasting", "Overloading", "Encapsulation"],
        ans: 1,
        exp: "Upcasting güvenlidir ve derleyici tarafından otomatik (parantezsiz) yapılır."
      },
      {
        id: "cd-oop-q3", week: "H10 · Polymorphism", isFinal: true, isCritical: true,
        q: "Urun u = new DijitalUrun(); ardından FizikselUrun f = (FizikselUrun) u; satırı neye sebep olur?",
        opts: [
          "Derleme hatası",
          "Çalışma zamanında ClassCastException",
          "Sessizce null döner",
          "Sorunsuz çalışır"
        ],
        ans: 1,
        exp: "Derleyici üst→alt dönüşüme izin verir ama JVM gerçek nesnenin DijitalUrun olduğunu görüp ClassCastException fırlatır."
      },
      {
        id: "cd-oop-q4", week: "H10 · Polymorphism", isFinal: true, isCritical: true,
        q: "Güvenli downcasting yapmadan önce nesnenin gerçek türünü hangi operatörle kontrol ederiz?",
        opts: ["typeof", "instanceof", "isClass", "equals"],
        ans: 1,
        exp: "if (u instanceof FizikselUrun f) kontrolü ClassCastException hatasını önler."
      },
      {
        id: "cd-oop-q5", week: "H11 · Abstract", isFinal: true, isCritical: true,
        q: "Aşağıdakilerden hangisi abstract class için DOĞRU, interface için YANLIŞTIR?",
        opts: [
          "new ile doğrudan nesnesi üretilemez",
          "Alt sınıfların ortak alanlarını (field) ve kurucusunu (constructor) taşıyabilir",
          "Çok biçimli referans tipi olarak kullanılabilir",
          "Gövdesiz (soyut) metot tanımlayabilir"
        ],
        ans: 1,
        exp: "Soyut sınıf ortak durum (alan) ve kurucu taşır; arayüz ise sözleşme tanımlar ve ortak örnek alanı taşımaz."
      },
      {
        id: "cd-oop-q6", week: "H11 · Interface", isFinal: true, isCritical: true,
        q: "Java'da bir sınıf aynı anda kaç sınıfı extends edebilir ve kaç interface'i implements edebilir?",
        opts: [
          "Çoklu extends, 1 implements",
          "1 extends, çoklu implements",
          "1 extends, 1 implements",
          "Çoklu extends, çoklu implements"
        ],
        ans: 1,
        exp: "Java sınıflarda tekli kalıtım (1 extends), arayüzlerde çoklu uygulama (çoklu implements) destekler."
      },
      {
        id: "cd-oop-q7", week: "H11 · Interface", isFinal: true, isCritical: true,
        q: "Bir interface içindeki soyut metodu sınıfında uygularken hangi erişim belirleyiciyi yazmazsan derlenmez?",
        opts: ["private", "protected", "public", "static"],
        ans: 2,
        exp: "Arayüz metotları varsayılan olarak public'tir; uygulayan sınıf daha dar görünürlük (package/protected) veremez."
      },
      {
        id: "cd-oop-q8", week: "H12 · Overload", isFinal: true, isCritical: true,
        q: "Method Overloading (aşırı yükleme) için aşağıdakilerden hangisi ZORUNLUDUR?",
        opts: [
          "Dönüş türünün farklı olması",
          "Aynı metot adıyla parametre sayısı veya türlerinin farklı olması",
          "Farklı sınıfta yazılması ve @Override eklenmesi",
          "Metodun static olması"
        ],
        ans: 1,
        exp: "Overloading imzaya (parametre listesi) göre ayrılır; yalnız dönüş türünü değiştirmek derleme hatasıdır."
      },
      {
        id: "cd-oop-q9", week: "H12 · Overload", isFinal: true, isCritical: true,
        q: "Overloading ile Overriding arasındaki temel zaman farkı hangisidir?",
        opts: [
          "Overloading derleme zamanında, Overriding çalışma zamanında çözülür",
          "İkisi de yalnız çalışma zamanında çözülür",
          "Overriding derleme zamanında, Overloading çalışma zamanında çözülür",
          "İkisi aynı kavramdır"
        ],
        ans: 0,
        exp: "Overloading statik (derleme zamanı), Overriding dinamik bağlama (çalışma zamanı) ile çözülür."
      },
      {
        id: "cd-oop-q10", week: "H13 · Exceptions", isFinal: true, isCritical: true,
        q: "throw new ile throws arasındaki doğru fark hangisidir?",
        opts: [
          "throw new metot imzasında, throws metot içinde kullanılır",
          "throw new metot gövdesinde tek bir istisna nesnesi fırlatır; throws metot imzasında olası istisnayı bildirir",
          "İkisi de yalnız catch bloğunda yazılır",
          "throws yalnız unchecked hatalarda zorunludur"
        ],
        ans: 1,
        exp: "throw new aksiyondur (nesne üretip fırlatır); throws ise imzadaki uyarı/bildirimdir."
      },
      {
        id: "cd-oop-q11", week: "H13 · Exceptions", isFinal: true, isCritical: true,
        q: "Metot içinde 'if (miktar <= 0) throw new IllegalArgumentException(\"Geçersiz\");' yazılırsa ne olur?",
        opts: [
          "Ekrana yazıp çalışmaya devam eder",
          "İstisna nesnesi oluşturulup çağırana fırlatılır ve o metot akışı kesilir",
          "Program her zaman derlenmez",
          "try-catch olmasa da hiçbir şey olmaz"
        ],
        ans: 1,
        exp: "throw new ifadesi metodu o noktada keser ve istisnayı çağrı yığınında yukarı iletir."
      },
      {
        id: "cd-oop-q12", week: "H13 · Exceptions", isFinal: true, isCritical: true,
        q: "public void dosyaOku(String yol) throws IOException imzasındaki 'throws' ne anlama gelir?",
        opts: [
          "Metot hemen IOException fırlatır",
          "Metot içinde IOException oluşabilir; bu metodu çağıran try-catch veya throws ile ele almalıdır",
          "IOException hatasını otomatik yok sayar",
          "Yalnızca çalışma zamanında çalışan bir yorum satırıdır"
        ],
        ans: 1,
        exp: "Checked istisnalarda throws imzası çağırana sorumluluk devreder."
      },
      {
        id: "cd-oop-q13", week: "H8 · Kalıtım", isFinal: true, isCritical: true,
        q: "Alt sınıf kurucusu (constructor) içinde üst sınıfın kurucusunu çağırmak için hangi anahtar sözcük kullanılır?",
        opts: ["this(...)", "super(...)", "parent(...)", "base(...)"],
        ans: 1,
        exp: "super(...) üst sınıf kurucusunu çağırır ve alt sınıf kurucusunun ilk satırında olmalıdır."
      },
      {
        id: "cd-oop-q14", week: "H10 · Polymorphism", isFinal: true, isCritical: true,
        q: "Dinamik bağlama (dynamic binding) hangi metotlarda ÇALIŞMAZ?",
        opts: [
          "public instance metotlarında",
          "@Override edilmiş metotlarda",
          "static ve private metotlarda",
          "abstract sınıftaki soyut metotlarda"
        ],
        ans: 2,
        exp: "static ve private metotlar ezilemediği (override) için derleme zamanında statik bağlanır."
      },
      {
        id: "cd-oop-q15", week: "H11 · Interface", isFinal: true, isCritical: true,
        q: "UML sınıf diyagramında extends (kalıtım/abstract) ve implements (interface) okları nasıl çizilir?",
        opts: [
          "İkisi de kesik çizgi",
          "extends düz çizgi, implements kesik çizgi",
          "extends kesik çizgi, implements düz çizgi",
          "İkisi de çift çizgi"
        ],
        ans: 1,
        exp: "Sınıf kalıtımı düz çizgi + boş üçgen, arayüz uygulaması kesik çizgi + boş üçgen ile gösterilir."
      },
      {
        id: "cd-oop-q16", week: "H10 · Polymorphism", isFinal: true, isCritical: true,
        q: "List<Odeme> liste = new ArrayList<>(); ifadesinde List'in rolü nedir?",
        opts: [
          "Somut sınıf",
          "Arayüz (interface) — esnek programlama için üst tür olarak kullanılır",
          "Soyut sınıf",
          "Enum"
        ],
        ans: 1,
        exp: "List bir arayüzdür; new List<>() yazılamaz ama ArrayList/LinkedList nesnelerini referans edebilir."
      },
      {
        id: "cd-oop-q17", week: "H8 · String", isFinal: true, isCritical: true,
        q: "Kullanıcıdan Scanner ile alınan String cevap ile \"evet\" metnini doğru karşılaştıran ifade hangisidir?",
        opts: ["cevap == \"evet\"", "cevap = \"evet\"", "cevap.equals(\"evet\")", "cevap.compare(\"evet\")"],
        ans: 2,
        exp: "== nesne referansını (bellek adresini), equals() ise metin içeriğini karşılaştırır."
      },
      {
        id: "cd-oop-q18", week: "H11 · Abstract", isFinal: true, isCritical: true,
        q: "Bir sınıf abstract bir sınıftan türeyip üstteki tüm soyut metotları uygulamazsa ne olur?",
        opts: [
          "Varsayılan boş gövde atanır",
          "Alt sınıf da abstract ilan edilmedikçe derleme hatası verir",
          "Yalnızca çalışma zamanında hata verir",
          "Hiçbir sorun olmaz"
        ],
        ans: 1,
        exp: "Somut (abstract olmayan) alt sınıf, kalıtılan tüm soyut metotlara gövde yazmak zorundadır."
      }
    ],

    vt1: [
      {
        id: "cd-vt-q1", week: "H2 · Chen ER", isFinal: true, isCritical: true,
        q: "Chen ER notasyonunda zayıf varlık (weak entity) ve tanımlayıcı ilişki nasıl gösterilir?",
        opts: [
          "Kesik çizgili kutu ve yuvarlak",
          "Çift çerçeveli dikdörtgen ve çift çerçeveli baklava",
          "Koyu renkli dikdörtgen ve üçgen",
          "Çift çizgili elips"
        ],
        ans: 1,
        exp: "Zayıf varlık çift dikdörtgen, tanımlayıcı ilişki çift baklava, kısmi anahtar kesik alt çizgiyle gösterilir."
      },
      {
        id: "cd-vt-q2", week: "H4 · Chen ER", isFinal: true, isCritical: true,
        q: "Chen ER kalıtımında daire içindeki 'd' ve 'o' harfleri neyi ifade eder?",
        opts: [
          "d: doğrusal, o: opsiyonel",
          "d: ayrık (disjoint — en çok 1 alt tür), o: örtüşen (overlapping — birden çok alt tür)",
          "d: dış anahtar, o: ortak anahtar",
          "d: dinamik, o: otomatik"
        ],
        ans: 1,
        exp: "Ayrılık kısıtında 'd' (tek alt tür) ve 'o' (birden fazla alt türde aynı anda bulunabilir) kullanılır."
      },
      {
        id: "cd-vt-q3", week: "H4 · Chen ER", isFinal: true, isCritical: true,
        q: "Üst tür ile özelleşme dairesi arasındaki çift çizgi hangi kısıtı belirtir?",
        opts: ["Kısmi katılım", "Tam katılım (üst türdeki her örnek en az bir alt türdedir)", "Çoka-çok ilişki", "Zayıf anahtar"],
        ans: 1,
        exp: "Çift çizgi tamlık (total specialization), tek çizgi kısmi (partial) katılımı gösterir."
      },
      {
        id: "cd-vt-q4", week: "H7 · Normalizasyon", isFinal: true, isCritical: true,
        q: "2NF ihlaline yol açan 'kısmi bağımlılık' hangi durumda ortaya çıkabilir?",
        opts: [
          "Her zaman tek sütunlu PK'da",
          "Yalnız bileşik (en az 2 sütunlu) birincil anahtar (PK) varsa",
          "Tabloda yabancı anahtar varsa",
          "Satır sayısı 100'ü geçerse"
        ],
        ans: 1,
        exp: "Tek sütunlu PK'nın parçası olamayacağından kısmi bağımlılık yalnız bileşik PK'lı tablolarda oluşur."
      },
      {
        id: "cd-vt-q5", week: "H7 · Normalizasyon", isFinal: true, isCritical: true,
        q: "Siparis(SiparisID [PK], MusteriID, MusteriAd, MusteriSehir) tablosunda hangi normal form ihlal edilmiştir?",
        opts: ["1NF", "2NF", "3NF (geçişli bağımlılık: SiparisID → MusteriID → MusteriAd)", "BCNF değil, hepsi temiz"],
        ans: 2,
        exp: "MusteriAd ve MusteriSehir, PK'ya değil anahtar olmayan MusteriID'ye bağlıdır → 3NF ihlali!"
      },
      {
        id: "cd-vt-q6", week: "H7 · Normalizasyon", isFinal: true, isCritical: true,
        q: "Bir hücrede '0532-111, 0555-222' gibi virgülle ayrılmış çoklu değer bulunması hangi kuralı bozar?",
        opts: ["1NF (atomik değer kuralı)", "2NF", "3NF", "Referans bütünlüğü"],
        ans: 0,
        exp: "1NF her hücrede tek ve bölünemez (atomik) değer bulunmasını şart koşar."
      },
      {
        id: "cd-vt-q7", week: "H10 · JOIN", isFinal: true, isCritical: true,
        q: "Musteri (3 satır: Ali, Veli, Ayşe) ve Siparis (Ali'nin 2 siparişi, Veli'nin 1 siparişi, Ayşe'nin 0) tablolarında LEFT JOIN kaç satır döndürür?",
        opts: ["2", "3", "4", "6"],
        ans: 2,
        exp: "Ali (2) + Veli (1) + Ayşe (NULL ile 1 satır) = toplam 4 satır!"
      },
      {
        id: "cd-vt-q8", week: "H10 · JOIN", isFinal: true, isCritical: true,
        q: "Aynı Musteri ve Siparis tablolarında INNER JOIN kaç satır döndürür?",
        opts: ["2", "3", "4", "1"],
        ans: 1,
        exp: "INNER JOIN yalnız eşleşen satırları getirir: Ali (2) + Veli (1) = 3 satır (Ayşe elenir)."
      },
      {
        id: "cd-vt-q9", week: "H10 · JOIN", isFinal: true, isCritical: true,
        q: "Hiç siparişi olmayan müşterileri LEFT JOIN ile bulmak için WHERE şartı nasıl yazılır?",
        opts: [
          "WHERE s.siparis_id = NULL",
          "WHERE s.siparis_id IS NULL",
          "WHERE s.siparis_id = 0",
          "WHERE s.siparis_id != ''"
        ],
        ans: 1,
        exp: "SQL'de NULL ile '=' karşılaştırması UNKNOWN döner; daima IS NULL kullanılır."
      },
      {
        id: "cd-vt-q10", week: "H6 · Yürütme Sırası", isFinal: true, isCritical: true,
        q: "SELECT ad, maas * 12 AS yillik FROM personel WHERE yillik > 300000; sorgusu neden hata verir?",
        opts: [
          "Çarpma yapılamaz",
          "Mantıksal yürütme sırasında WHERE, SELECT'ten önce çalıştığı için 'yillik' takma adı henüz yoktur",
          "AS anahtar sözcüğü yanlıştır",
          "ORDER BY eksik olduğu için"
        ],
        ans: 1,
        exp: "Sıra: FROM → WHERE → SELECT → ORDER BY. WHERE içinde ifade açıkça (maas * 12 > 300000) yazılmalıdır."
      },
      {
        id: "cd-vt-q11", week: "H10 · Alt Sorgu", isFinal: true, isCritical: true,
        q: "NOT IN (...) alt sorgusunun döndürdüğü listede tek bir NULL değer bile varsa sonuç ne olur?",
        opts: [
          "NULL yok sayılır",
          "Dış sorgu 0 satır döndürür (bu yüzden NULL güvenli NOT EXISTS / LEFT JOIN tercih edilir)",
          "Söz dizimi hatası verir",
          "Tüm satırlar döner"
        ],
        ans: 1,
        exp: "x != NULL karşılaştırması UNKNOWN olduğundan NOT IN tüm satırları eler."
      },
      {
        id: "cd-vt-q12", week: "H7 · CASE WHEN", isFinal: true, isCritical: true,
        q: "CASE WHEN ifadesinde hiçbir WHEN koşulu tutmaz ve ELSE de yazılmamışsa ne döner?",
        opts: ["0", "'' (boş metin)", "NULL", "Hata"],
        ans: 2,
        exp: "ELSE belirtilmediğinde eşleşmeyen satırlar için sonuç NULL olur."
      },
      {
        id: "cd-vt-q13", week: "H8 · DDL", isFinal: true, isCritical: true,
        q: "Para/tutar/fiyat gibi kesin ondalıklı değerler için MySQL'de hangi veri türü seçilmelidir?",
        opts: ["FLOAT", "DOUBLE", "DECIMAL(10, 2)", "VARCHAR(10)"],
        ans: 2,
        exp: "FLOAT/DOUBLE yaklaşık (kayan noktalı) değer saklar; finansal veride kesinlik için DECIMAL kullanılır."
      },
      {
        id: "cd-vt-q14", week: "H8 · DDL", isFinal: true, isCritical: true,
        q: "Bir ebeveyn satır silindiğinde ona bağlı çocuk satırların da otomatik silinmesini sağlayan kısıt hangisidir?",
        opts: ["ON DELETE SET NULL", "ON DELETE CASCADE", "ON UPDATE RESTRICT", "CHECK DELETE"],
        ans: 1,
        exp: "ON DELETE CASCADE ebeveyn kayıt silindiğinde ilişkili alt kayıtları da temizler."
      },
      {
        id: "cd-vt-q15", week: "H1 · Alt Diller", isFinal: true, isCritical: true,
        q: "Aşağıdaki komut → SQL alt dili eşleştirmelerinden hangisi DOĞRUDUR?",
        opts: [
          "CREATE TABLE → DML",
          "INSERT INTO → DDL",
          "GRANT SELECT → DCL",
          "UPDATE → DQL"
        ],
        ans: 2,
        exp: "DDL: CREATE/ALTER/DROP, DML: INSERT/UPDATE/DELETE, DQL: SELECT, DCL: GRANT/REVOKE."
      },
      {
        id: "cd-vt-q16", week: "H5 · İlişkisel Model", isFinal: true, isCritical: true,
        q: "Bir tablonun sütun sayısına ve o anki satır sayısına sırasıyla ne ad verilir?",
        opts: ["Kardinalite ve Derece", "Derece ve Kardinalite", "Domain ve Şema", "Anahtar ve Demet"],
        ans: 1,
        exp: "Sütun sayısı = derece (şemaya ait), satır sayısı = kardinalite (örneğe ait)."
      },
      {
        id: "cd-vt-q17", week: "H10 · JOIN", isFinal: true, isCritical: true,
        q: "SELECT o.ad, b.ad FROM ogrenci o LEFT JOIN bolum b ON o.bolum_id = b.id WHERE b.sehir = 'Bursa'; sorgusu aslında nasıl davranır?",
        opts: [
          "Bölümü olmayanları NULL ile tutar",
          "WHERE koşulu NULL satırları elediği için etkili olarak INNER JOIN gibi davranır",
          "CROSS JOIN olur",
          "Hata verir"
        ],
        ans: 1,
        exp: "WHERE b.sehir = 'Bursa', NULL değerini elediği için LEFT JOIN avantajını yok eder."
      },
      {
        id: "cd-vt-q18", week: "H3 · Kaz Ayağı", isFinal: true, isCritical: true,
        q: "Kaz ayağı (Crow's Foot) notasyonunda 'en çok 3 ders alabilir' kısıtı nasıl gösterilir?",
        opts: [
          "3 çizgi üst üste çizilerek",
          "İşaretle gösterilemez; diyagramın yanına metin notu olarak yazılır",
          "Çift daire ile",
          "Kesik kaz ayağı ile"
        ],
        ans: 1,
        exp: "Kaz ayağı yalnız 0, 1 ve çok değerlerini ifade eder; özel üst sınırlar notla belirtilir."
      }
    ],

    ip2: [
      {
        id: "cd-ip2-q1", week: "H8 · Artisan", isFinal: true, isCritical: true,
        q: "Sıfırdan yeni bir Laravel projesi oluşturan terminal komutu hangisidir?",
        opts: [
          "php artisan new proje",
          "composer create-project laravel/laravel proje",
          "npm install laravel proje",
          "laravel init proje"
        ],
        ans: 1,
        exp: "Laravel projeleri Composer ile composer create-project laravel/laravel <ad> komutuyla kurulur."
      },
      {
        id: "cd-ip2-q2", week: "H8 · Artisan", isFinal: true, isCritical: true,
        q: "Tek komutla Book modeli, migration dosyası ve resource controller oluşturmak için hangisi yazılır?",
        opts: [
          "php artisan make:model Book -mcr",
          "php artisan create:book --all",
          "php artisan migrate Book -c",
          "composer make:model Book"
        ],
        ans: 0,
        exp: "-m migration, -c controller, -r resource metotlarını aynı anda üretir."
      },
      {
        id: "cd-ip2-q3", week: "H8 · Blade", isFinal: true, isCritical: true,
        q: "Ana Blade şablonunda (layouts/app.blade.php) alt sayfaların dolduracağı boş alan nasıl tanımlanır?",
        opts: ["@extends('content')", "@yield('content')", "@section('content')", "@include('content')"],
        ans: 1,
        exp: "Ana layout @yield('isim') ile yer tutucu bırakır; alt sayfa @extends + @section ile doldurur."
      },
      {
        id: "cd-ip2-q4", week: "H8 · Blade", isFinal: true, isCritical: true,
        q: "Alt Blade sayfasında 'layouts/app.blade.php' şablonunu miras almak için ilk satıra ne yazılır?",
        opts: ["@yield('layouts.app')", "@extends('layouts.app')", "@parent('layouts.app')", "@use('layouts.app')"],
        ans: 1,
        exp: "Klasör ayrımı nokta ile yapılır: @extends('layouts.app')."
      },
      {
        id: "cd-ip2-q5", week: "H9 · Eloquent", isFinal: true, isCritical: true,
        q: "Kullanıcı (User) tablosunun 1 adet Profil (Profile) kaydına sahip olduğu ilişkide User modeline ne yazılır?",
        opts: ["$this->hasOne(Profile::class)", "$this->belongsTo(Profile::class)", "$this->hasMany(Profile::class)", "$this->belongsToMany(Profile::class)"],
        ans: 0,
        exp: "Foreign key Profile tablosundaysa User→hasOne, Profile→belongsTo kullanılır."
      },
      {
        id: "cd-ip2-q6", week: "H9 · Eloquent", isFinal: true, isCritical: true,
        q: "belongsTo() ilişkisi her zaman hangi modele yazılır?",
        opts: [
          "Çoğunluk tarafındaki (1 tarafı) modele",
          "Yabancı anahtarı (foreign key) kendi tablosunda tutan modele",
          "Her zaman User modeline",
          "Sadece pivot tablo modeline"
        ],
        ans: 1,
        exp: "Foreign key hangi tablodaysa (ör. chapters.webtoon_id) belongsTo o modelde tanımlanır."
      },
      {
        id: "cd-ip2-q7", week: "H9 · Eloquent", isFinal: true, isCritical: true,
        q: "Student ve Course arasındaki M:N ilişkide Laravel'in varsayılan pivot tablo adı hangisidir?",
        opts: ["student_course", "students_courses", "course_student", "enrollment"],
        ans: 2,
        exp: "Pivot tablo adı tekil ve alfabetik sırayla birleştirilir: course_student."
      },
      {
        id: "cd-ip2-q8", week: "H8 · Validation", isFinal: true, isCritical: true,
        q: "Kayıt formunda email alanının zorunlu ve users tablosunda benzersiz olmasını sağlayan kural hangisidir?",
        opts: [
          "'email' => 'must|distinct:users'",
          "'email' => 'required|unique:users,email'",
          "'email' => 'not_null|primary:users'",
          "'email' => 'only|unique'"
        ],
        ans: 1,
        exp: "Laravel validation'da required zorunluluğu, unique:tablo,sutun benzersizliği denetler."
      },
      {
        id: "cd-ip2-q9", week: "H8 · Form & CSRF", isFinal: true, isCritical: true,
        q: "Laravel'de bir POST formundan @csrf direktifi unutulursa hangi HTTP durum kodu döner?",
        opts: ["404 Not Found", "403 Forbidden", "419 Page Expired", "500 Internal Server Error"],
        ans: 2,
        exp: "CSRF token doğrulaması başarısız olduğunda Laravel 419 Page Expired döndürür."
      },
      {
        id: "cd-ip2-q10", week: "H8 · Form & CSRF", isFinal: true, isCritical: true,
        q: "HTML formları sadece GET/POST destekler; Laravel'de DELETE isteği göndermek için forma ne eklenir?",
        opts: ["@delete", "@method('DELETE')", "<form method=\"DELETE\">", "@route('delete')"],
        ans: 1,
        exp: "method=\"POST\" içine @csrf ve @method('DELETE') eklenir."
      },
      {
        id: "cd-ip2-q11", week: "H14 · JSON API", isFinal: true, isCritical: true,
        q: "Laravel controller metodundan dizi/modeli JSON olarak döndüren doğru ifade hangisidir?",
        opts: ["return toJson($data);", "return response()->json($data);", "return view()->json($data);", "echo json($data);"],
        ans: 1,
        exp: "response()->json($data, 200) doğru Content-Type: application/json başlığıyla yanıt üretir."
      },
      {
        id: "cd-ip2-q12", week: "H13 · JS DOM", isFinal: true, isCritical: true,
        q: "document.querySelector('#skor') ile document.querySelector('.skor') arasındaki fark nedir?",
        opts: [
          "İkisi de aynı şeyi seçer",
          "'#' id özniteliğini (tekil), '.' class özniteliğini seçer",
          "'#' class seçer, '.' id seçer",
          "'.' yalnızca input elemanlarını seçer"
        ],
        ans: 1,
        exp: "CSS seçici kuralları geçerlidir: # → id, . → class."
      },
      {
        id: "cd-ip2-q13", week: "H13 · JS DOM", isFinal: true, isCritical: true,
        q: "fetch('/api/dersler') çağrısında yanıt gövdesini JS nesnesine çeviren satır hangisidir?",
        opts: ["const veri = res.parse();", "const veri = await res.json();", "const veri = JSON.from(res);", "const veri = res.body();"],
        ans: 1,
        exp: "fetch() yanıtının JSON olarak çözümlenmesi asenkrondur → await res.json()."
      },
      {
        id: "cd-ip2-q14", week: "H14 · Eklenti", isFinal: true, isCritical: true,
        q: "Bir Chrome / tarayıcı eklentisinin kimliğini, izinlerini ve dosyalarını tanımlayan zorunlu dosya hangisidir?",
        opts: ["extension.xml", "manifest.json", "config.php", "plugin.html"],
        ans: 1,
        exp: "Tarayıcı eklentileri Manifest V3 standardındaki manifest.json dosyası olmadan yüklenemez."
      },
      {
        id: "cd-ip2-q15", week: "H14 · Eklenti", isFinal: true, isCritical: true,
        q: "Tarayıcı eklentisinde açık web sayfasının DOM'una doğrudan erişip değişiklik yapan bileşen hangisidir?",
        opts: ["Popup", "Service Worker", "Content Script", "manifest.json"],
        ans: 2,
        exp: "Content Script ziyaret edilen sayfanın DOM'unda çalışır; popup ve service worker doğrudan sayfa DOM'unu görmez."
      },
      {
        id: "cd-ip2-q16", week: "H14 · Eklenti", isFinal: true, isCritical: true,
        q: "Manifest V3 tarayıcı eklentisinde arka plan olaylarını yöneten alan hangisidir?",
        opts: ["background.scripts", "background.service_worker", "worker.daemon", "popup.background"],
        ans: 1,
        exp: "Manifest V3'te kalıcı background page yerine background.service_worker kullanılır."
      },
      {
        id: "cd-ip2-q17", week: "H10 · N+1", isFinal: true, isCritical: true,
        q: "Eager loading ile N+1 sorgu problemini çözen Eloquent sorgusu hangisidir?",
        opts: ["Book::all()", "Book::with('author')->get()", "Book::lazy('author')->get()", "Book::loop('author')"],
        ans: 1,
        exp: "with('author') ilişkileri tek ekstra sorguda önceden yükler (101 sorgu yerine 2 sorgu)."
      },
      {
        id: "cd-ip2-q18", week: "H13 · JS DOM", isFinal: true, isCritical: true,
        q: "Sayfada class='kart' olan TÜM elemanları seçmek için hangi metot kullanılır?",
        opts: ["document.querySelector('.kart')", "document.getElementById('kart')", "document.querySelectorAll('.kart')", "document.getElement('.kart')"],
        ans: 2,
        exp: "querySelector yalnızca ilk eşleşeni, querySelectorAll ise tüm eşleşen elemanları (NodeList) döndürür."
      }
    ],

    py: [
      {
        id: "cd-py-q1", week: "H8 · String & Dilimleme", isFinal: true, isCritical: true,
        q: "metin = 'PYTHON' iken print(metin[::-1]) çıktısı nedir?",
        opts: ["PYTHON", "NOHTYP", "PYT", "Hata"],
        ans: 1,
        exp: "Negatif adım (-1) diziyi sondan başa ters çevirir: NOHTYP."
      },
      {
        id: "cd-py-q2", week: "H8 · Liste & Tuple", isFinal: true, isCritical: true,
        q: "Liste ([]) ile demet/tuple (()) arasındaki temel fark nedir?",
        opts: [
          "Tuple değiştirilebilir, liste değiştirilemez",
          "Liste değiştirilebilir (mutable), tuple değiştirilemez (immutable)",
          "Tuple yalnız sayı tutar",
          "Hiç fark yoktur"
        ],
        ans: 1,
        exp: "Tuple oluşturulduktan sonra elemanları eklenemez, silinemez veya güncellenemez."
      },
      {
        id: "cd-py-q3", week: "H9 · Sözlük", isFinal: true, isCritical: true,
        q: "d = {'a': 1} sözlüğünde olmayan bir anahtara KeyError almadan erişmek için hangisi kullanılır?",
        opts: ["d['b']", "d.get('b', 0)", "d.find('b')", "d.fetch('b')"],
        ans: 1,
        exp: "d.get(anahtar, varsayilan) anahtar yoksa hata fırlatmak yerine varsayılanı (None veya 0) döndürür."
      },
      {
        id: "cd-py-q4", week: "H9 · Küme", isFinal: true, isCritical: true,
        q: "len(set([1, 2, 2, 3, 3, 3])) ifadesinin çıktısı kaçtır?",
        opts: ["6", "3", "2", "Hata"],
        ans: 1,
        exp: "set benzersiz elemanlar tutar → {1, 2, 3} → uzunluğu 3."
      },
      {
        id: "cd-py-q5", week: "H10 · Döngü", isFinal: true, isCritical: true,
        q: "list(range(1, 10, 2)) çıktısı hangisidir?",
        opts: ["[1, 3, 5, 7, 9]", "[1, 3, 5, 7, 9, 10]", "[2, 4, 6, 8]", "[0, 2, 4, 6, 8]"],
        ans: 0,
        exp: "range(bas, bit, adim) bitiş değerini (10) dahil etmez."
      },
      {
        id: "cd-py-q6", week: "H11 · Fonksiyon", isFinal: true, isCritical: true,
        q: "def topla(a, b): print(a + b) fonksiyonunda x = topla(2, 3) çalıştırılırsa x'in değeri nedir?",
        opts: ["5", "0", "None", "'5'"],
        ans: 2,
        exp: "return ifadesi olmayan fonksiyonlar otomatik olarak None döndürür."
      },
      {
        id: "cd-py-q7", week: "H11 · Fonksiyon", isFinal: true, isCritical: true,
        q: "def f(*args): tanımında args değişkeninin tipi nedir?",
        opts: ["list", "dict", "tuple", "set"],
        ans: 2,
        exp: "*args konumsal argümanları tuple olarak, **kwargs anahtarlı argümanları dict olarak toplar."
      },
      {
        id: "cd-py-q8", week: "H10 · Döngü", isFinal: true, isCritical: true,
        q: "Python'da for ... else yapısındaki else bloğu ne zaman çalışır?",
        opts: [
          "Her zaman döngüden sonra",
          "Döngü break ile kırılmadan doğal olarak tamamlandığında",
          "Yalnız hata çıktığında",
          "Yalnız continue çalıştığında"
        ],
        ans: 1,
        exp: "break çalışırsa else atlanır; break olmadan biterse else çalışır."
      },
      {
        id: "cd-py-q9", week: "H9 · Referans", isFinal: true, isCritical: true,
        q: "a = [1, 2]; b = a; b.append(3); print(a) çıktısı nedir?",
        opts: ["[1, 2]", "[1, 2, 3]", "[3]", "Hata"],
        ans: 1,
        exp: "b = a yeni kopya üretmez, aynı listeyi işaret eder. Bağımsız kopya için b = a.copy() gerekir."
      },
      {
        id: "cd-py-q10", week: "H8 · String", isFinal: true, isCritical: true,
        q: "'-'.join('ali veli'.split()) ifadesinin çıktısı nedir?",
        opts: ["'ali-veli'", "'a-l-i-v-e-l-i'", "['ali', 'veli']", "'ali veli-'"],
        ans: 0,
        exp: "split() boşluklardan ['ali', 'veli'] üretir; '-'.join(...) bunları 'ali-veli' diye birleştirir."
      },
      {
        id: "cd-py-q11", week: "H12 · İstisna", isFinal: true, isCritical: true,
        q: "try / except / finally yapısında finally bloğu ne zaman çalışır?",
        opts: [
          "Yalnız hata varsa",
          "Yalnız hata yoksa",
          "Hata olsa da olmasa da her zaman çalışır",
          "Yalnız return yoksa"
        ],
        ans: 2,
        exp: "finally dosya/bağlantı kapatma gibi her durumda çalışması gereken temizlik içindir."
      },
      {
        id: "cd-py-q12", week: "H11 · Comprehension", isFinal: true, isCritical: true,
        q: "[x*x for x in range(4) if x % 2 == 0] ifadesinin sonucu nedir?",
        opts: ["[0, 4]", "[0, 1, 4, 9]", "[4, 16]", "[2, 4]"],
        ans: 0,
        exp: "range(4) içindeki çiftler 0 ve 2'dir; kareleri [0, 4]."
      },
      {
        id: "cd-py-q13", week: "H13 · Dosya", isFinal: true, isCritical: true,
        q: "with open('veri.txt', 'r', encoding='utf-8') as f: kullanmanın en büyük avantajı nedir?",
        opts: [
          "Dosyayı otomatik şifreler",
          "Blok bitince (hata çıksa bile) dosyayı otomatik kapatır",
          "Yalnızca binary dosya okur",
          "Dosyayı RAM'de tutmaz"
        ],
        ans: 1,
        exp: "with (context manager) f.close() işlemini garanti eder."
      },
      {
        id: "cd-py-q14", week: "H8 · String", isFinal: true, isCritical: true,
        q: "sayilar = [10, 20, 30, 40, 50]; print(sayilar[1:4]) çıktısı nedir?",
        opts: ["[10, 20, 30]", "[20, 30, 40]", "[20, 30, 40, 50]", "[10, 20, 30, 40]"],
        ans: 1,
        exp: "Başlangıç indisi (1) dahil, bitiş indisi (4) hariçtir → [20, 30, 40]."
      },
      {
        id: "cd-py-q15", week: "H11 · Parametre", isFinal: true, isCritical: true,
        q: "bool([]) ve bool('0') ifadelerinin sonucu sırasıyla nedir?",
        opts: ["False, False", "False, True", "True, True", "True, False"],
        ans: 1,
        exp: "Boş liste falsy (False); boş olmayan '0' string'i truthy (True) değerdedir."
      },
      {
        id: "cd-py-np-q1", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "np.array([10, 20, 30]) * 2 ile Python listesi [10, 20, 30] * 2 sonuçları sırasıyla nedir?",
        opts: [
          "[10, 20, 30, 10, 20, 30] ve [20, 40, 60]",
          "[20 40 60] ve [10, 20, 30, 10, 20, 30]",
          "İkisi de [20, 40, 60]",
          "İkisi de hata verir"
        ],
        ans: 1,
        exp: "NumPy çarpımı vektöreldir (eleman bazlı); Python listesinde * 2 listeyi 2 kez tekrarlar."
      },
      {
        id: "cd-py-np-q2", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "np.array([1, 2]) + np.array([3, 4]) ile [1, 2] + [3, 4] farkı hangisidir?",
        opts: [
          "NumPy: [4 6] · Liste: [1, 2, 3, 4]",
          "NumPy: [1 2 3 4] · Liste: [4, 6]",
          "İkisi de [4, 6]",
          "NumPy hata verir"
        ],
        ans: 0,
        exp: "NumPy dizileri karşılıklı elemanları toplar; Python listelerinde + birleştirme (concat) yapar."
      },
      {
        id: "cd-py-np-q3", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "np.arange(12).reshape(3, 5) satırı çalıştırıldığında ne olur?",
        opts: [
          "Eksik yerleri 0 ile doldurur",
          "3×5 = 15 ≠ 12 olduğu için ValueError hatası verir",
          "İlk 2 sütunu siler",
          "3×4 matris oluşturur"
        ],
        ans: 1,
        exp: "reshape(satır, sütun) çarpımı dizinin toplam eleman sayısına (size) birebir eşit olmalıdır."
      },
      {
        id: "cd-py-np-q4", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "a = np.array([[1, 2, 3], [4, 5, 6]]) için (a.ndim, a.shape, a.size) üçlüsü nedir?",
        opts: [
          "(2, (2, 3), 6)",
          "(2, (3, 2), 6)",
          "(1, (6,), 6)",
          "(3, (2, 3), 5)"
        ],
        ans: 0,
        exp: "2 boyut (ndim=2), 2 satır 3 sütun (shape=(2, 3)), toplam 6 eleman (size=6)."
      },
      {
        id: "cd-py-np-q5", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "np.zeros((2, 3)) dizisinin varsayılan veri tipi (dtype) ve şekli nedir?",
        opts: [
          "int64 ve (3, 2)",
          "float64 ve (2, 3)",
          "bool ve (2, 3)",
          "str ve (6,)"
        ],
        ans: 1,
        exp: "np.zeros ve np.ones varsayılan olarak float64 türünde (0. ve 1.) elemanlar üretir."
      },
      {
        id: "cd-py-np-q6", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "np.linspace(0, 10, 5) çıktısı hangisidir?",
        opts: [
          "[0. 2. 4. 6. 8.]",
          "[0. 2.5 5. 7.5 10.]",
          "[0 5 10]",
          "[0 2 4 6 8 10]"
        ],
        ans: 1,
        exp: "linspace(bas, bit, adet) bitiş değerini (10) DAHİL eder ve eşit aralıklı 5 sayı üretir."
      },
      {
        id: "cd-py-np-q7", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "7 gün × 2 ölçüm (sabah, akşam) tutan sicaklik (7, 2) matrisinde tüm sabah sıcaklıkları nasıl seçilir?",
        opts: [
          "sicaklik[0, :]",
          "sicaklik[:, 0]",
          "sicaklik[1, :]",
          "sicaklik[:0]"
        ],
        ans: 1,
        exp: "2B dizide [satır, sütun] sırası geçerlidir: [:, 0] tüm satırların 0. sütununu (sabahlar) seçer."
      },
      {
        id: "cd-py-np-q8", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "sicaklik[2, 1] ifadesi matristeki hangi elemanı döndürür?",
        opts: [
          "2. satır, 1. sütun",
          "3. satır, 2. sütun (indisler 0'dan başlar)",
          "1. satır, 2. sütun",
          "Son satır, ilk sütun"
        ],
        ans: 1,
        exp: "0-tabanlı indekslemede satır indisi 2 → 3. satır, sütun indisi 1 → 2. sütundur."
      },
      {
        id: "cd-py-np-q9", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "notlar = np.array([40, 55, 80, 30, 95]) iken notlar[notlar >= 50] sonucu nedir?",
        opts: [
          "[False, True, True, False, True]",
          "[55 80 95]",
          "3",
          "230"
        ],
        ans: 1,
        exp: "Boolean maske köşeli parantez içinde verildiğinde koşulu sağlayan elemanların yeni dizisini döndürür."
      },
      {
        id: "cd-py-np-q10", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "notlar = np.array([40, 55, 80, 30, 95]) için np.sum(notlar >= 50) neden 3 döndürür?",
        opts: [
          "İlk 3 notu topladığı için",
          "True=1, False=0 sayıldığı için koşulu sağlayan elemanların ADEDİNİ verir",
          "Ortalamayı aşağı yuvarladığı için",
          "Hatalı kullanımdır"
        ],
        ans: 1,
        exp: "50+ olanların toplamını istemek için np.sum(notlar[notlar >= 50]) yazılmalıdır."
      },
      {
        id: "cd-py-np-q11", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "NumPy'da 50 ile 80 arasındaki notları filtrelemek için hangi boolean bağlaç kullanılır?",
        opts: [
          "notlar[(notlar >= 50) and (notlar <= 80)]",
          "notlar[(notlar >= 50) & (notlar <= 80)]",
          "notlar[50 <= notlar <= 80]",
          "notlar[(notlar >= 50) && (notlar <= 80)]"
        ],
        ans: 1,
        exp: "NumPy dizilerinde eleman bazlı mantıksal operatörler '&' (ve) ile '|' (veya)'dır; parantez şarttır."
      },
      {
        id: "cd-py-np-q12", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "s = np.array([22, 19, 31, 27]) dizisinde np.argmin(s) ve np.argmax(s) çıktıları sırasıyla nedir?",
        opts: [
          "19 ve 31",
          "1 ve 2 (indis değerleri)",
          "0 ve 3",
          "2 ve 3"
        ],
        ans: 1,
        exp: "argmin/argmax en küçük ve en büyük elemanın değerini değil İNDİSİNİ döndürür (19→indis 1, 31→indis 2)."
      },
      {
        id: "cd-py-np-q13", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "d = np.array([10, 20, 90]) için np.mean(d) ve np.median(d) değerleri sırasıyla nedir?",
        opts: [
          "20.0 ve 40.0",
          "40.0 ve 20.0",
          "30.0 ve 20.0",
          "40.0 ve 30.0"
        ],
        ans: 1,
        exp: "Ortalama (mean) = (10+20+90)/3 = 40.0; sıralı ortanca değer (median) = 20.0."
      },
      {
        id: "cd-py-np-q14", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "np.std(np.array([5, 5, 5, 5])) sonucu kaçtır?",
        opts: ["5.0", "2.5", "0.0", "1.0"],
        ans: 2,
        exp: "Tüm elemanlar eşit olduğunda ortalamadan sapma yoktur → standart sapma 0.0."
      },
      {
        id: "cd-py-np-q15", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "m = np.array([[1, 2], [3, 4]]) için np.sum(m, axis=0) ve np.sum(m, axis=1) sonuçları nedir?",
        opts: [
          "axis=0 → [3 7] · axis=1 → [4 6]",
          "axis=0 → [4 6] (sütun toplamı) · axis=1 → [3 7] (satır toplamı)",
          "İkisi de 10",
          "axis=0 → [1 3] · axis=1 → [2 4]"
        ],
        ans: 1,
        exp: "axis=0 satırlar boyunca (her sütunu toplar → [1+3, 2+4]), axis=1 sütunlar boyunca (her satırı toplar → [1+2, 3+4])."
      },
      {
        id: "cd-py-np-q16", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "d = np.array([10, 20, 30, 40, 50]) için d[::2] sonucu hangisidir?",
        opts: ["[10 30 50]", "[20 40]", "[10 20]", "[50 30 10]"],
        ans: 0,
        exp: "Adım 2 olduğunda 0, 2 ve 4. indisli elemanlar seçilir: [10 30 50]."
      },
      {
        id: "cd-py-np-q17", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "d = np.array([1, 2, 3.5]) tanımlandığında d.dtype ne olur?",
        opts: ["int64", "float64 (tüm elemanlar ortak tipe çevrilir)", "object", "Hata verir"],
        ans: 1,
        exp: "NumPy dizisi homojendir (tek tip); bir tane float varsa tüm tam sayılar da float64'e yükseltilir."
      },
      {
        id: "cd-py-np-q18", week: "Modül 5 · NumPy", isFinal: true, isCritical: true,
        q: "np.arange(5, 15, 3) dizisi hangi elemanları içerir?",
        opts: [
          "[5 8 11 14]",
          "[5 8 11 14 15]",
          "[5 6 7 8 9 10 11 12 13 14]",
          "[3 6 9 12]"
        ],
        ans: 0,
        exp: "5'ten başlar, 3'er artar ve bitiş değeri (15) dahil değildir → [5 8 11 14]."
      }
    ]
  },

  // =========================================================================
  // 2) DOĞRU / YANLIŞ KRİTİK TUZAKLAR (+30 SORU)
  // =========================================================================
  traps: {
    gomulu: [
      { id: "cd-gom-t1", week: "Deney 12", isFinal: true, isCritical: true, statement: "lcd.setCursor(1, 0) komutu imleci 2. satırın 1. sütununa taşır.", isTrue: false, reason: "Yanlış! İlk parametre sütun, ikinci parametre satırdır: (1, 0) → 1. satırın 2. sütunu!" },
      { id: "cd-gom-t2", week: "Deney 7", isFinal: true, isCritical: true, statement: "Arduino Uno'da analogWrite(A0, 128) komutu geçerli bir PWM çıkışı üretir.", isTrue: false, reason: "Yanlış! A0 analog GİRİŞ (ADC) pinidir, PWM çıkış pini değildir (PWM: 3, 5, 6, 9, 10, 11)." },
      { id: "cd-gom-t3", week: "Deney 10", isFinal: true, isCritical: true, statement: "pulseIn(echoPin, HIGH) fonksiyonunun döndürdüğü süre mikrosaniye (µs) cinsindendir.", isTrue: true, reason: "Doğru! 1 saniye = 1.000.000 mikrosaniyedir." },
      { id: "cd-gom-t4", week: "Deney 1", isFinal: true, isCritical: true, statement: "delay(5); komutu Arduino'yu 5 saniye bekletir.", isTrue: false, reason: "Yanlış! delay() milisaniye alır; 5 saniye için delay(5000); yazılmalıdır." },
      { id: "cd-gom-t5", week: "Deney 2", isFinal: true, isCritical: true, statement: "C++/Arduino'da if (durum = HIGH) ifadesi karşılaştırma değil atama yapar.", isTrue: true, reason: "Doğru! Karşılaştırma için çift eşittir (==) kullanılmalıdır." },
      { id: "cd-gom-t6", week: "Deney 8", isFinal: true, isCritical: true, statement: "Standart Servo.write(255) komutu motoru 255 dereceye döndürür.", isTrue: false, reason: "Yanlış! Standart servo açısı 0–180 derece aralığındadır." },
      { id: "cd-gom-t7", week: "Deney 4", isFinal: true, isCritical: true, statement: "NeoPixel'de pixels.setPixelColor(...) yazıp pixels.show() unutulursa LED'ler yanmaz.", isTrue: true, reason: "Doğru! show() çağrılmadan RAM tamponu fiziksel LED'lere gönderilmez." },
      { id: "cd-gom-t8", week: "Deney 3", isFinal: true, isCritical: true, statement: "#define Do 131; satırında noktalı virgül kullanımı zorunludur.", isTrue: false, reason: "Yanlış! #define sonuna noktalı virgül konulursa derleme hatası çıkar." },
      { id: "cd-gom-t9", week: "Deney 2", isFinal: true, isCritical: true, statement: "Serial.println() çıktısını Seri Monitör'de görebilmek için setup() içinde Serial.begin(9600); gereklidir.", isTrue: true, reason: "Doğru! Baud hızı başlatılmadan seri haberleşme çalışmaz." },
      { id: "cd-gom-t10", week: "Deney 9", isFinal: true, isCritical: true, statement: "DHT11 sensörü her 1 milisaniyede bir güvenilir ölçüm verir.", isTrue: false, reason: "Yanlış! DHT11 yavaştır; okumalar arası en az 1–2 saniye (delay(2000)) bırakılmalıdır." }
    ],

    oop1: [
      { id: "cd-oop-t1", week: "H11 · Abstract", isFinal: true, isCritical: true, statement: "abstract bir sınıftan doğrudan 'new Hayvan()' ile nesne üretilebilir.", isTrue: false, reason: "Yanlış! Soyut sınıftan new ile nesne üretilemez, yalnız referans tipi olabilir." },
      { id: "cd-oop-t2", week: "H12 · Overload", isFinal: true, isCritical: true, statement: "Yalnızca dönüş türü farklı olan iki aynı adlı metot (int f(int) ve double f(int)) geçerli Method Overloading sayılır.", isTrue: false, reason: "Yanlış! Java metot imzasında dönüş türünü saymaz; derleme hatası verir." },
      { id: "cd-oop-t3", week: "H13 · Exceptions", isFinal: true, isCritical: true, statement: "'throws' metot gövdesinin içinde bir istisna nesnesi fırlatmak için kullanılır.", isTrue: false, reason: "Yanlış! Metot içinde fırlatmak için 'throw new', metot imzasında bildirmek için 'throws' kullanılır." },
      { id: "cd-oop-t4", week: "H10 · Polymorphism", isFinal: true, isCritical: true, statement: "Urun u = new FizikselUrun(); iken yalnızca FizikselUrun'de olan agirlik() metodu u.agirlik() diye doğrudan çağrılabilir.", isTrue: false, reason: "Yanlış! Derleyici u'nun derleme türüne (Urun) bakar; önce instanceof + downcasting gerekir." },
      { id: "cd-oop-t5", week: "H11 · Interface", isFinal: true, isCritical: true, statement: "Bir sınıf interface metodunu implement ederken public yazmayı unutursa varsayılan (package-private) olarak derlenir.", isTrue: false, reason: "Yanlış! Arayüz metotları public'tir; public yazılmazsa derleme hatası oluşur." },
      { id: "cd-oop-t6", week: "H8 · String", isFinal: true, isCritical: true, statement: "İki farklı String nesnesinin içeriği aynıysa '==' her zaman true döndürür.", isTrue: false, reason: "Yanlış! '==' bellek adresini karşılaştırır; içerik için equals() kullanılmalıdır." },
      { id: "cd-oop-t7", week: "H10 · Polymorphism", isFinal: true, isCritical: true, statement: "Birbirinin alt/üst türü olmayan iki kardeş sınıf arasında cast işlemi derleyici tarafından reddedilir.", isTrue: true, reason: "Doğru! İlgisiz türler arası dönüşüm çalışma zamanına bile kalmaz, derleme hatası verir." },
      { id: "cd-oop-t8", week: "H10 · Polymorphism", isFinal: true, isCritical: true, statement: "static metotlar dinamik bağlama (dynamic binding) ile çalışma zamanında seçilir.", isTrue: false, reason: "Yanlış! static metotlar sınıfa aittir ve derleme zamanında statik bağlanır." }
    ],

    vt1: [
      { id: "cd-vt-t1", week: "H6 · Yürütme Sırası", isFinal: true, isCritical: true, statement: "SELECT içinde AS ile verilen takma ad (alias) aynı sorgunun WHERE bloğunda kullanılabilir.", isTrue: false, reason: "Yanlış! WHERE, SELECT'ten önce yürütülür; alias henüz oluşmamıştır." },
      { id: "cd-vt-t2", week: "H6 · NULL", isFinal: true, isCritical: true, statement: "SQL'de NULL olan satırları bulmak için WHERE telefon = NULL yazılır.", isTrue: false, reason: "Yanlış! Daima WHERE telefon IS NULL (veya IS NOT NULL) kullanılmalıdır." },
      { id: "cd-vt-t3", week: "H10 · JOIN", isFinal: true, isCritical: true, statement: "LEFT JOIN sorgusunda sağ tablonun sütununu WHERE içinde eşitlikle filtrelemek sol tablodaki eşleşmeyen satırları da eler.", isTrue: true, reason: "Doğru! Bu durum LEFT JOIN'i fiilen INNER JOIN'e çevirir." },
      { id: "cd-vt-t4", week: "H8 · DDL", isFinal: true, isCritical: true, statement: "FLOAT veri türü para/bakiye tutmak için DECIMAL'den daha kesin sonuç verir.", isTrue: false, reason: "Yanlış! FLOAT yuvarlama hatası üretir; parasal verilerde DECIMAL kullanılır." },
      { id: "cd-vt-t5", week: "H10 · Alt Sorgu", isFinal: true, isCritical: true, statement: "NOT IN alt sorgusunun içinde bir tane bile NULL varsa dış sorgu yine de tüm eşleşmeyen satırları döndürür.", isTrue: false, reason: "Yanlış! Tek bir NULL bile tüm NOT IN karşılaştırmasını UNKNOWN yapar ve 0 satır döner." },
      { id: "cd-vt-t6", week: "H7 · Normalizasyon", isFinal: true, isCritical: true, statement: "1NF'deki ve tek sütunlu birincil anahtara (PK) sahip her tablo otomatik olarak 2NF'dedir.", isTrue: true, reason: "Doğru! Tek sütunlu PK'ya kısmi bağımlılık matematiksel olarak mümkün değildir." }
    ],

    ip2: [
      { id: "cd-ip2-t1", week: "H13 · JS DOM", isFinal: true, isCritical: true, statement: "document.getElementById('#sayi') yazımı doğru kullanımdır.", isTrue: false, reason: "Yanlış! getElementById içine '#' konmaz; '#' yalnız querySelector içindir." },
      { id: "cd-ip2-t2", week: "H13 · JS DOM", isFinal: true, isCritical: true, statement: "addEventListener('onclick', fn) şeklinde 'on' önekiyle yazılmalıdır.", isTrue: false, reason: "Yanlış! Doğru olay adı 'click' şeklindedir." },
      { id: "cd-ip2-t3", week: "H8 · CSRF", isFinal: true, isCritical: true, statement: "Laravel'de POST formunda @csrf eksikse 419 Page Expired hatası alınır.", isTrue: true, reason: "Doğru! Laravel web middleware'i her POST/PUT/DELETE isteğinde CSRF token ister." },
      { id: "cd-ip2-t4", week: "H9 · Eloquent", isFinal: true, isCritical: true, statement: "Student ve Course M:N ilişkisinde Laravel'in beklediği varsayılan pivot tablo adı 'student_course'tur.", isTrue: false, reason: "Yanlış! Alfabetik tekil kural gereği 'course_student' olmalıdır." },
      { id: "cd-ip2-t5", week: "H9 · Eloquent", isFinal: true, isCritical: true, statement: "Eloquent ters ilişki metodunun doğru yazımı belongTo() (s harfi olmadan) şeklindedir.", isTrue: false, reason: "Yanlış! Doğru yazım belongsTo() ve belongsToMany() ('s' harfi var!)." },
      { id: "cd-ip2-t6", week: "H14 · Eklenti", isFinal: true, isCritical: true, statement: "Tarayıcı eklentileri manifest.json dosyası olmadan tarayıcıya yüklenemez.", isTrue: true, reason: "Doğru! Manifest dosyası eklentinin giriş yapılandırmasıdır." }
    ],

    py: [
      { id: "cd-py-np-t1", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, statement: "np.argmax(d) fonksiyonu dizideki en büyük elemanın değerini döndürür.", isTrue: false, reason: "Yanlış! En büyük değeri değil, onun İNDİSİNİ döndürür (değer için np.max(d))." },
      { id: "cd-py-np-t2", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, statement: "2B bir NumPy matrisinde sicaklik[:, 0] ifadesi 0. satırın tamamını seçer.", isTrue: false, reason: "Yanlış! Sıra [satır, sütun] şeklindedir: [:, 0] 0. sütunu, [0, :] 0. satırı seçer." },
      { id: "cd-py-np-t3", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, statement: "Python listesinde [1, 2] * 2 sonucu [2, 4] verirken NumPy'da [1 2 1 2] verir.", isTrue: false, reason: "Yanlış! Tam tersidir: NumPy [2 4], Python listesi [1, 2, 1, 2] üretir." },
      { id: "cd-py-np-t4", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, statement: "np.arange(10) dizisinin .shape değeri (10,) biçiminde tek elemanlı tuple'dır.", isTrue: true, reason: "Doğru! 1 boyutlu 10 elemanlı dizinin şekli (10,) olarak gösterilir." },
      { id: "cd-py-np-t5", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, statement: "np.linspace(0, 10, 5) bitiş değeri olan 10'u diziye dahil eder.", isTrue: true, reason: "Doğru! arange bitişi hariç tutar, linspace varsayılan olarak dahil eder." },
      { id: "cd-py-np-t6", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, statement: "np.arange(10).reshape(3, 4) komutu hatasız çalışır.", isTrue: false, reason: "Yanlış! 3 × 4 = 12 ≠ 10 olduğu için ValueError fırlatır." },
      { id: "cd-py-np-t7", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, statement: "np.sum(notlar >= 50) ifadesi 50 ve üzeri notların toplam puanını verir.", isTrue: false, reason: "Yanlış! True=1 saydığı için ADEDİNİ verir; toplam için np.sum(notlar[notlar >= 50]) gerekir." },
      { id: "cd-py-np-t8", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, statement: "Bir NumPy dizisindeki tüm elemanlar aynı veri tipine (dtype) sahip olur.", isTrue: true, reason: "Doğru! NumPy dizileri homojen bellek yapısındadır; hız avantajını buradan alır." }
    ]
  },

  // =========================================================================
  // 3) KOD LABI — BOŞLUK DOLDURMA & ÇIKTI TAHMİNİ (+18 SORU)
  // =========================================================================
  codeLab: {
    gomulu: [
      { id: "cd-gom-cl1", week: "Deney 7", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "POT (0–1023) değerini PWM (0–255) aralığına ölçekleyen fonksiyon adını yaz:", code: "int val = analogRead(A0);\nint parlaklik = ___(val, 0, 1023, 0, 255);\nanalogWrite(9, parlaklik);", placeholder: "Fonksiyon", answers: ["map"], hint: "İngilizce 'haritalamak/eşlemek' (3 harf).", explain: "map(deger, eskiMin, eskiMax, yeniMin, yeniMax) doğrusal oranlama yapar." },
      { id: "cd-gom-cl2", week: "Deney 10", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "HC-SR04 echoPin'den HIGH darbe süresini mikrosaniye okuyan fonksiyon:", code: "long sure = ___(echoPin, HIGH);\nfloat mesafe = sure * 0.034 / 2;", placeholder: "Fonksiyon", answers: ["pulseIn", "pulsein"], hint: "Büyük 'I' ile camelCase yazılır.", explain: "pulseIn(pin, durum) darbe genişliğini mikrosaniye döndürür." },
      { id: "cd-gom-cl3", week: "Deney 8", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "Servo motor nesnesini 9. pine bağlamak için eksik metot:", code: "Servo myservo;\nvoid setup() {\n  myservo.___(9);\n}", placeholder: "Metot adı", answers: ["attach"], hint: "Türkçesi 'bağlamak/iliştirmek'.", explain: "myservo.attach(pin) servo sinyal pinini tanımlar." },
      { id: "cd-gom-cl4", week: "Deney 12", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "16×2 LCD'de 2. satır 1. sütuna gitmek için parametre çiftini yaz (ör. 0, 1):", code: "lcd.setCursor(___);\nlcd.print(\"Merhaba\");", placeholder: "sutun, satir", answers: ["0, 1", "0,1"], hint: "Önce sütun (0), sonra satır (1).", explain: "LCD indisleri 0'dan başlar: sol alt köşe (0, 1)." },
      { id: "cd-gom-cl5", week: "Deney 9", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "DHT11 sensöründen sıcaklık (°C) okuyan metot:", code: "float t = dht.___();", placeholder: "Metot", answers: ["readTemperature", "readTemperature()"], hint: "read + Temperature.", explain: "DHT kütüphanesinde nem readHumidity(), sıcaklık readTemperature() ile okunur." },
      { id: "cd-gom-cl6", week: "Deney 12", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "Seri Monitör'de okunacak veri beklediğini denetleyen ifade:", code: "if (Serial.___() > 0) {\n  String yazi = Serial.readString();\n}", placeholder: "Metot", answers: ["available"], hint: "Türkçesi 'mevcut/müsait'.", explain: "Serial.available() bekleyen byte sayısını verir." }
    ],

    oop1: [
      { id: "cd-oop-cl1", week: "H10 · Polymorphism", isFinal: true, isCritical: true, type: "Çıktı Tahmini", prompt: "Bu kodun konsol çıktısı nedir?", code: "class A { String kim() { return \"A\"; } }\nclass B extends A { @Override String kim() { return \"B\"; } }\nA x = new B();\nSystem.out.println(x.kim());", placeholder: "Çıktı", answers: ["B"], hint: "JVM çalışma zamanı türüne bakar!", explain: "Dinamik bağlama nedeniyle B'nin @Override edilmiş kim() metodu çalışır." },
      { id: "cd-oop-cl2", week: "H13 · Exceptions", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "Metot içinde yeni bir istisna nesnesi fırlatmak için eksik anahtar sözcük:", code: "if (tutar <= 0) {\n  ___ new IllegalArgumentException(\"Hata\");\n}", placeholder: "Anahtar sözcük", answers: ["throw"], hint: "Sonunda 's' yok!", explain: "Metot gövdesinde tek bir nesne fırlatmak için 'throw new ...' kullanılır." },
      { id: "cd-oop-cl3", week: "H11 · Interface", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "KartOdeme sınıfının Odeme arayüzünü uygulaması için eksik kelime:", code: "public class KartOdeme ___ Odeme {\n  @Override public void ode(int t) {}\n}", placeholder: "Anahtar sözcük", answers: ["implements"], hint: "Sınıflarda extends, arayüzlerde ...!", explain: "Interface uygulamalarında 'implements' kullanılır." },
      { id: "cd-oop-cl4", week: "H12 · Overload", isFinal: true, isCritical: true, type: "Çıktı Tahmini", prompt: "Bu çağrı hangi metodu çalıştırıp ne yazdırır?", code: "static String topla(int a, int b) { return \"INT\"; }\nstatic String topla(double a, double b) { return \"DBL\"; }\nSystem.out.println(topla(2, 3));", placeholder: "Çıktı", answers: ["INT"], hint: "2 ve 3 tam sayı (int) literalleridir.", explain: "Overloading derleme zamanında tam eşleşen parametre türüne (int, int) bağlanır." }
    ],

    vt1: [
      { id: "cd-vt-cl1", week: "H10 · JOIN", isFinal: true, isCritical: true, type: "Çıktı Tahmini", prompt: "A tablosunda 3, B tablosunda A'nın ilk 2 satırıyla eşleşen 1'er satır varsa LEFT JOIN kaç satır döndürür?", code: "SELECT * FROM A LEFT JOIN B ON A.id = B.a_id;", placeholder: "Satır sayısı", answers: ["3"], hint: "Sol tablodaki 3. satır NULL ile korunur.", explain: "LEFT JOIN sol tablodaki tüm satırları korur → 3 satır." },
      { id: "cd-vt-cl2", week: "H7 · CASE WHEN", isFinal: true, isCritical: true, type: "Çıktı Tahmini", prompt: "puan = 85 için CASE sonucu nedir?", code: "SELECT CASE WHEN puan >= 90 THEN 'A' WHEN puan >= 70 THEN 'B' ELSE 'C' END;", placeholder: "Çıktı", answers: ["B", "'B'"], hint: "Dallar yukarıdan aşağı sınanır.", explain: "İlk koşul (90+) false, ikinci koşul (70+) true → 'B'." },
      { id: "cd-vt-cl3", week: "H8 · DDL", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "Ebeveyn silindiğinde bağlı kayıtları otomatik silen ifadeyi tamamla:", code: "FOREIGN KEY (bolum_id) REFERENCES bolum(id) ON DELETE ___;", placeholder: "Kelime", answers: ["CASCADE", "cascade"], hint: "Türkçesi 'basamaklı/zincirleme'.", explain: "ON DELETE CASCADE referans bütünlüğünü silmede korur." },
      { id: "cd-vt-cl4", week: "H6 · NULL", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "Henüz e-postası olmayan öğrencileri bulmak için boşluğu doldur:", code: "SELECT ad FROM ogrenci WHERE email ___ NULL;", placeholder: "Operatör", answers: ["IS", "is"], hint: "'=' değil!", explain: "NULL kontrolü yalnız IS NULL / IS NOT NULL ile yapılır." }
    ],

    ip2: [
      { id: "cd-ip2-cl1", week: "H8 · Blade", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "Ana Blade şablonunda alt sayfadan gelecek içerik yuvası:", code: "<main>@___('content')</main>", placeholder: "Direktif", answers: ["yield"], hint: "Türkçesi 'teslim etmek/alan açmak'.", explain: "@yield('content') ana şablonda yer tutucudur." },
      { id: "cd-ip2-cl2", week: "H8 · Artisan", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "Post modeli ve migration dosyasını birlikte oluşturma:", code: "php artisan ___ Post -m", placeholder: "Komut", answers: ["make:model"], hint: "make:...", explain: "make:model <Ad> -m hem model hem migration üretir." },
      { id: "cd-ip2-cl3", week: "H14 · JSON", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "Laravel controller'da JSON yanıtı döndürme:", code: "return ___()->json($dersler);", placeholder: "Yardımcı fonksiyon", answers: ["response"], hint: "İngilizce 'yanıt'.", explain: "response()->json(...) doğru başlıkla JSON döndürür." },
      { id: "cd-ip2-cl4", week: "H13 · JS DOM", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "id='baslik' elemanını querySelector ile seç:", code: "const el = document.querySelector('___');", placeholder: "Seçici", answers: ["#baslik"], hint: "ID için '#' öneki gerekir!", explain: "querySelector CSS seçicisi kullanır: '#baslik'." }
    ],

    py: [
      { id: "cd-py-np-cl1", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "12 elemanlı diziyi 3 satır 4 sütun matrise çeviren metot:", code: "m = np.arange(12).___(3, 4)", placeholder: "Metot adı", answers: ["reshape"], hint: "İngilizce 'yeniden şekillendir'.", explain: "reshape(3, 4) eleman sayısını (12) koruyarak 2B matris oluşturur." },
      { id: "cd-py-np-cl2", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "2B sicaklik matrisinde tüm satırların 1. sütununu (akşam) seç:", code: "aksam = sicaklik[___]", placeholder: "dilim", answers: [":, 1", ":,1"], hint: "Tüm satırlar için ':', ardından virgül ve sütun indisi.", explain: "[:, 1] tüm satırları ve 1. indeksli sütunu seçer." },
      { id: "cd-py-np-cl3", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, type: "Boşluk Doldurma", prompt: "En yüksek notun İNDİSİNİ döndüren NumPy fonksiyonu:", code: "indis = np.___(notlar)", placeholder: "Fonksiyon", answers: ["argmax"], hint: "max değil, arg + max!", explain: "np.argmax en büyük değerin konumunu (indisini) döndürür." },
      { id: "cd-py-np-cl4", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, type: "Çıktı Tahmini", prompt: "Vektörel toplamanın çıktısını yaz:", code: "d = np.array([10, 20, 30])\nprint(d + 5)", placeholder: "[...]", answers: ["[15 25 35]", "[15, 25, 35]"], hint: "Her elemana 5 eklenir.", explain: "NumPy tüm elemanlara +5 uygular: [15 25 35]." },
      { id: "cd-py-np-cl5", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, type: "Çıktı Tahmini", prompt: "Bu satır ekrana kaç yazar?", code: "print(np.sum(np.array([40, 60, 80]) >= 50))", placeholder: "Sayı", answers: ["2"], hint: "True=1 olarak sayılır.", explain: "60 ve 80 >= 50 (2 adet True) → sonuç 2." },
      { id: "cd-py-np-cl6", week: "Modül 5 · NumPy", isFinal: true, isCritical: true, type: "Çıktı Tahmini", prompt: "Matrisin .shape çıktısını yaz:", code: "a = np.array([[1, 2, 3], [4, 5, 6]])\nprint(a.shape)", placeholder: "(..., ...)", answers: ["(2, 3)", "(2,3)"], hint: "Önce satır sayısı, sonra sütun sayısı.", explain: "2 satır ve 3 sütun olduğu için (2, 3) döner." }
    ]
  },

  // =========================================================================
  // 4) KENDİN DENE — OTOMATİK RUBRİKLİ KLASİK KOD SORULARI (+10 SORU)
  // =========================================================================
  tryIt: {
    gomulu: [
      {
        id: "cd-gom-try1", week: "Deney 7", isFinal: true, isCritical: true,
        difficulty: "Kritik Deney Tekrarı", points: "25 Puan",
        title: "POT ile PWM LED Parlaklık + Seri Monitör Çıktısı",
        scenario: "A0 pinine bağlı potansiyometreden (0–1023) okunan değeri 9. pindeki (~PWM) LED'in parlaklığına (0–255) dönüştür ve Seri Monitör'e yazdır.",
        context: "Pinler: POT = A0 (giriş), LED = 9 (~PWM çıkış) · Baud: 9600",
        requirements: [
          "setup() içinde pinMode(9, OUTPUT) ve Serial.begin(9600) tanımla.",
          "loop() içinde analogRead(A0) ile değeri oku.",
          "map(..., 0, 1023, 0, 255) ile ölçekleyip analogWrite(9, ...) çağır.",
          "Serial.println(...) ile sonucu yazdır."
        ],
        starter: "void setup() {\n  // pinMode ve Serial.begin\n}\n\nvoid loop() {\n  // analogRead, map, analogWrite, Serial.println\n}",
        checks: [
          { label: "Serial.begin(9600) tanımlı", pattern: "Serial\\.begin\\s*\\(\\s*9600\\s*\\)" },
          { label: "pinMode(9, OUTPUT) tanımlı", pattern: "pinMode\\s*\\(\\s*9\\s*,\\s*OUTPUT\\s*\\)" },
          { label: "analogRead(A0) okunuyor", pattern: "analogRead\\s*\\(\\s*A0\\s*\\)" },
          { label: "map(..., 0, 1023, 0, 255) ölçeklemesi", pattern: "map\\s*\\([^)]*0\\s*,\\s*1023\\s*,\\s*0\\s*,\\s*255\\s*\\)" },
          { label: "analogWrite(9, ...) PWM çıkışı", pattern: "analogWrite\\s*\\(\\s*9\\s*," }
        ],
        hint: "int val = analogRead(A0); int pwm = map(val, 0, 1023, 0, 255); analogWrite(9, pwm);",
        solution: `void setup() {
  pinMode(9, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int val = analogRead(A0);
  int pwm = map(val, 0, 1023, 0, 255);
  analogWrite(9, pwm);
  Serial.println(pwm);
  delay(50);
}`
      },
      {
        id: "cd-gom-try2", week: "Deney 8", isFinal: true, isCritical: true,
        difficulty: "Kritik Deney Tekrarı", points: "25 Puan",
        title: "POT ile Servo Motor Açı Kontrolü (0° – 180°)",
        scenario: "Servo.h kütüphanesini kullanarak 9. pindeki servo motorun açısını A0 pinindeki potansiyometre ile 0–180 derece arasında kontrol et.",
        context: "Pinler: Servo = 9, POT = A0",
        requirements: [
          "#include <Servo.h> ekle ve Servo nesnesi oluştur.",
          "setup() içinde servo.attach(9) çağır.",
          "analogRead(A0) değerini map(..., 0, 1023, 0, 180) ile açıya çevir.",
          "servo.write(aci) ile motoru döndür."
        ],
        starter: "// #include <Servo.h>\n\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}",
        checks: [
          { label: "#include <Servo.h> eklendi", pattern: "#include\\s*<Servo\\.h>" },
          { label: "attach(9) bağlantısı", pattern: "\\.attach\\s*\\(\\s*9\\s*\\)" },
          { label: "analogRead(A0) okuması", pattern: "analogRead\\s*\\(\\s*A0\\s*\\)" },
          { label: "map(..., 0, 1023, 0, 180)", pattern: "map\\s*\\([^)]*0\\s*,\\s*1023\\s*,\\s*0\\s*,\\s*180\\s*\\)" },
          { label: "servo.write(...) çağrısı", pattern: "\\.write\\s*\\(" }
        ],
        hint: "Servo myservo; setup'ta myservo.attach(9); loop'ta int aci = map(analogRead(A0), 0, 1023, 0, 180); myservo.write(aci);",
        solution: `#include <Servo.h>
Servo myservo;

void setup() {
  myservo.attach(9);
}

void loop() {
  int val = analogRead(A0);
  int aci = map(val, 0, 1023, 0, 180);
  myservo.write(aci);
  delay(20);
}`
      },
      {
        id: "cd-gom-try3", week: "Deney 11", isFinal: true, isCritical: true,
        difficulty: "Kritik Deney Tekrarı", points: "35 Puan",
        title: "HC-SR04 Park Sensörü: mesafe() Fonksiyonu + Kademeli Uyarı",
        scenario: "HC-SR04 sensörüyle mesafeyi cm olarak döndüren mesafe() fonksiyonunu yaz ve <15 cm kritik, 15–30 cm dikkat, >30 cm güvenli olacak şekilde LED/Buzzer kontrolü yap.",
        context: "Pinler: trigPin = 9, echoPin = 8, buzzer = 10",
        requirements: [
          "int mesafe() (veya long/float) fonksiyonu içinde 2µs LOW → 10µs HIGH → LOW tetiği yap.",
          "pulseIn(echoPin, HIGH) ve / 58.2 (veya * 0.034 / 2) ile cm döndür.",
          "loop() içinde if / else if ile mesafe kademelerini kontrol et.",
          "Yakın mesafede tone() ile sesli uyarı ver."
        ],
        starter: "const int trigPin = 9;\nconst int echoPin = 8;\nconst int buzzer = 10;\n\nint mesafe() {\n  // TODO\n}\n\nvoid setup() {\n  pinMode(trigPin, OUTPUT);\n  pinMode(echoPin, INPUT);\n  pinMode(buzzer, OUTPUT);\n}\n\nvoid loop() {\n  \n}",
        checks: [
          { label: "mesafe() fonksiyonu tanımlı", pattern: "(int|long|float)\\s+mesafe\\s*\\(\\s*\\)" },
          { label: "delayMicroseconds(10) tetik darbesi", pattern: "delayMicroseconds\\s*\\(\\s*10\\s*\\)" },
          { label: "pulseIn(echoPin, HIGH)", pattern: "pulseIn\\s*\\(\\s*echoPin\\s*,\\s*HIGH\\s*\\)" },
          { label: "return ile mesafe dönüşü", pattern: "return\\s+" },
          { label: "tone() ile uyarı sesi", pattern: "tone\\s*\\(" }
        ],
        hint: "digitalWrite(trigPin, LOW); delayMicroseconds(2); digitalWrite(trigPin, HIGH); delayMicroseconds(10); digitalWrite(trigPin, LOW); long sure = pulseIn(echoPin, HIGH); return sure * 0.034 / 2;",
        solution: `const int trigPin = 9;
const int echoPin = 8;
const int buzzer = 10;

int mesafe() {
  digitalWrite(trigPin, LOW);
  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH);
  delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  long sure = pulseIn(echoPin, HIGH);
  return sure * 0.034 / 2;
}

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(buzzer, OUTPUT);
}

void loop() {
  int cm = mesafe();
  if (cm < 15) {
    tone(buzzer, 1000, 100);
    delay(120);
  } else if (cm < 30) {
    tone(buzzer, 700, 100);
    delay(400);
  } else {
    noTone(buzzer);
    delay(200);
  }
}`
      },
      {
        id: "cd-gom-try4", week: "Deney 12", isFinal: true, isCritical: true,
        difficulty: "Kritik Deney Tekrarı", points: "30 Puan",
        title: "16×2 LCD Ekrana DHT11 Sıcaklık & Nem Yazdırma",
        scenario: "DHT11'den okuduğun sıcaklık ve nem değerlerini 16×2 LCD ekranın 1. satırına sıcaklık, 2. satırına nem olacak şekilde yazdır.",
        context: "LiquidCrystal lcd(12, 11, 5, 4, 3, 2); · DHT dht(7, DHT11);",
        requirements: [
          "setup() içinde lcd.begin(16, 2) ve dht.begin() çağır.",
          "loop() içinde readTemperature() ve readHumidity() kullan.",
          "1. satır (0, 0) için lcd.setCursor(0, 0) + lcd.print(...) yaz.",
          "2. satır (0, 1) için lcd.setCursor(0, 1) + lcd.print(...) yaz."
        ],
        starter: "#include <LiquidCrystal.h>\n#include <DHT.h>\nLiquidCrystal lcd(12, 11, 5, 4, 3, 2);\nDHT dht(7, DHT11);\n\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}",
        checks: [
          { label: "lcd.begin(16, 2)", pattern: "lcd\\.begin\\s*\\(\\s*16\\s*,\\s*2\\s*\\)" },
          { label: "dht.begin()", pattern: "dht\\.begin\\s*\\(\\s*\\)" },
          { label: "readTemperature() ve readHumidity()", pattern: "readTemperature[\\s\\S]*readHumidity|readHumidity[\\s\\S]*readTemperature" },
          { label: "lcd.setCursor(0, 0) ve (0, 1)", pattern: "setCursor\\s*\\(\\s*0\\s*,\\s*0\\s*\\)[\\s\\S]*setCursor\\s*\\(\\s*0\\s*,\\s*1\\s*\\)" }
        ],
        hint: "setup'ta lcd.begin(16, 2); dht.begin(); loop'ta lcd.setCursor(0, 0); lcd.print(t); lcd.setCursor(0, 1); lcd.print(h); delay(2000);",
        solution: `#include <LiquidCrystal.h>
#include <DHT.h>
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);
DHT dht(7, DHT11);

void setup() {
  lcd.begin(16, 2);
  dht.begin();
}

void loop() {
  float t = dht.readTemperature();
  float h = dht.readHumidity();
  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Sic: ");
  lcd.print(t);
  lcd.setCursor(0, 1);
  lcd.print("Nem: ");
  lcd.print(h);
  delay(2000);
}`
      }
    ],

    oop1: [
      {
        id: "cd-oop-try1", week: "H11 · Abstract + Interface", isFinal: true, isCritical: true,
        difficulty: "Kritik Deney Tekrarı", points: "35 Puan",
        title: "abstract class Bildirim + interface Loglanabilir + Çok Biçimli Liste",
        scenario: "Ortak 'mesaj' alanını taşıyan abstract class Bildirim ile log() metodunu tanımlayan interface Loglanabilir oluştur; EpostaBildirim sınıfında ikisini birleştir.",
        context: "abstract class → extends · interface → implements",
        requirements: [
          "abstract class Bildirim içinde String mesaj ve abstract void gonder(); tanımla.",
          "interface Loglanabilir içinde void log(); tanımla.",
          "EpostaBildirim hem Bildirim'i extends hem Loglanabilir'i implements etsin.",
          "Metotlarda @Override ve public kullan."
        ],
        starter: "abstract class Bildirim {\n  \n}\n\ninterface Loglanabilir {\n  \n}\n\nclass EpostaBildirim {\n  \n}",
        checks: [
          { label: "abstract class Bildirim", pattern: "abstract\\s+class\\s+Bildirim" },
          { label: "interface Loglanabilir", pattern: "interface\\s+Loglanabilir" },
          { label: "extends Bildirim implements Loglanabilir", pattern: "extends\\s+Bildirim\\s+implements\\s+Loglanabilir" },
          { label: "@Override gonder() ve log()", pattern: "@Override[\\s\\S]*void\\s+gonder[\\s\\S]*void\\s+log|@Override[\\s\\S]*void\\s+log[\\s\\S]*void\\s+gonder" }
        ],
        hint: "class EpostaBildirim extends Bildirim implements Loglanabilir { @Override public void gonder() {...} @Override public void log() {...} }",
        solution: `abstract class Bildirim {
  protected String mesaj;
  public Bildirim(String mesaj) { this.mesaj = mesaj; }
  public abstract void gonder();
}

interface Loglanabilir {
  void log();
}

class EpostaBildirim extends Bildirim implements Loglanabilir {
  public EpostaBildirim(String mesaj) { super(mesaj); }
  @Override
  public void gonder() { System.out.println("E-posta: " + mesaj); }
  @Override
  public void log() { System.out.println("[LOG] " + mesaj); }
}`
      },
      {
        id: "cd-oop-try2", week: "H13 · throw new vs throws", isFinal: true, isCritical: true,
        difficulty: "Kritik Deney Tekrarı", points: "25 Puan",
        title: "throw new ile throws Doğrulama ve try-catch Yakalama",
        scenario: "paraCek(int tutar) metodunu throws IllegalArgumentException ile işaretle; tutar <= 0 ise throw new IllegalArgumentException(...) fırlat ve main içinde try-catch ile yakala.",
        context: "İmza: throws · Gövde: throw new · Çağıran: try / catch",
        requirements: [
          "Metot imzasında throws IllegalArgumentException bildir.",
          "Geçersiz tutarda throw new IllegalArgumentException(...) fırlat.",
          "try { ... } catch (IllegalArgumentException e) { ... } ile yakala."
        ],
        starter: "public class Banka {\n  static void paraCek(int tutar) {\n    // TODO\n  }\n  public static void main(String[] args) {\n    // try-catch\n  }\n}",
        checks: [
          { label: "throws IllegalArgumentException imzası", pattern: "throws\\s+IllegalArgumentException" },
          { label: "throw new IllegalArgumentException(...)", pattern: "throw\\s+new\\s+IllegalArgumentException\\s*\\(" },
          { label: "try-catch ile yakalama", pattern: "try\\s*\\{[\\s\\S]*catch\\s*\\(\\s*IllegalArgumentException" }
        ],
        hint: "static void paraCek(int tutar) throws IllegalArgumentException { if (tutar <= 0) throw new IllegalArgumentException(\"Pozitif olmali\"); }",
        solution: `public class Banka {
  static void paraCek(int tutar) throws IllegalArgumentException {
    if (tutar <= 0) {
      throw new IllegalArgumentException("Tutar pozitif olmali!");
    }
    System.out.println("Cekildi: " + tutar);
  }
  public static void main(String[] args) {
    try {
      paraCek(-50);
    } catch (IllegalArgumentException e) {
      System.out.println("Hata: " + e.getMessage());
    }
  }
}`
      },
      {
        id: "cd-oop-try3", week: "H12 · Overload", isFinal: true, isCritical: true,
        difficulty: "Kritik Deney Tekrarı", points: "25 Puan",
        title: "Method Overloading: IndirimHesaplayici",
        scenario: "Aynı 'hesapla' adıyla 2 farklı imzalı metot yaz: biri yalnız fiyat alıp %10 indirim uygulasın, diğeri (fiyat, oran) alıp özel oran uygulasın.",
        context: "İmza farkı = parametre sayısı veya türü!",
        requirements: [
          "double hesapla(double fiyat) tanımla.",
          "double hesapla(double fiyat, double oran) aşırı yüklenmiş (overloaded) metodunu tanımla."
        ],
        starter: "public class IndirimHesaplayici {\n  // 2 overloaded hesapla metodu yaz\n}",
        checks: [
          { label: "hesapla(double fiyat)", pattern: "double\\s+hesapla\\s*\\(\\s*double\\s+\\w+\\s*\\)" },
          { label: "hesapla(double fiyat, double oran)", pattern: "double\\s+hesapla\\s*\\(\\s*double\\s+\\w+\\s*,\\s*double\\s+\\w+\\s*\\)" },
          { label: "return ifadesi mevcut", pattern: "return\\s+" }
        ],
        hint: "Aynı sınıf içinde iki farklı parametre sayılı double hesapla(...) metodu yaz.",
        solution: `public class IndirimHesaplayici {
  public double hesapla(double fiyat) {
    return fiyat * 0.90;
  }
  public double hesapla(double fiyat, double oran) {
    return fiyat * (1.0 - oran);
  }
}`
      }
    ],

    ip2: [
      {
        id: "cd-ip2-try1", week: "H8 · Blade Layout", isFinal: true, isCritical: true,
        difficulty: "Kritik Deney Tekrarı", points: "30 Puan",
        title: "Blade Ana Layout (<head> + @yield) ve Alt Sayfa (@extends + @section)",
        scenario: "layouts/app.blade.php içinde <head> bölümünde @yield('title') ve <body> içinde @yield('content') tanımla; ardından alt sayfada @extends ve @section ile doldur.",
        context: "Murat Hoca'nın özellikle vurguladığı Blade şablon kalıtımı!",
        requirements: [
          "Ana şablonda <head> içinde @yield('title') ve gövdede @yield('content') yaz.",
          "Alt sayfada @extends('layouts.app') kullan.",
          "@section('content') ... @endsection bloğunu ekle."
        ],
        starter: "<!-- layouts/app.blade.php -->\n<!DOCTYPE html>\n<html>\n<head>\n  \n</head>\n<body>\n  \n</body>\n</html>\n\n<!-- home.blade.php -->\n",
        checks: [
          { label: "@yield('title') tanımlı", pattern: "@yield\\s*\\(\\s*['\"]title['\"]\\s*(?:,|\\))" },
          { label: "@yield('content') tanımlı", pattern: "@yield\\s*\\(\\s*['\"]content['\"]\\s*\\)" },
          { label: "@extends('layouts.app')", pattern: "@extends\\s*\\(\\s*['\"]layouts\\.app['\"]\\s*\\)" },
          { label: "@section('content') ... @endsection", pattern: "@section\\s*\\(\\s*['\"]content['\"][\\s\\S]*@endsection" }
        ],
        hint: "<title>@yield('title')</title> ve alt sayfada @extends('layouts.app') ardından @section('content') ... @endsection.",
        solution: `<!-- layouts/app.blade.php -->
<!DOCTYPE html>
<html>
<head>
  <title>@yield('title', 'Site')</title>
</head>
<body>
  <main>@yield('content')</main>
</body>
</html>

<!-- home.blade.php -->
@extends('layouts.app')
@section('title', 'Ana Sayfa')
@section('content')
  <h1>Hoş Geldiniz</h1>
@endsection`
      },
      {
        id: "cd-ip2-try2", week: "H14 · Validation & JSON", isFinal: true, isCritical: true,
        difficulty: "Kritik Deney Tekrarı", points: "30 Puan",
        title: "Laravel Validation (required + unique) ve JSON API Yanıtı",
        scenario: "Kullanıcı kaydı API metodunda email için required|unique:users,email doğrulaması yap ve oluşturulan kaydı return response()->json(..., 201) ile döndür.",
        context: "Controller metodu: store(Request $request)",
        requirements: [
          "$request->validate([...]) ile name (required) ve email (required|unique:users,email) doğrula.",
          "return response()->json(...) ile JSON yanıt döndür."
        ],
        starter: "public function store(Request $request) {\n  // TODO: validate + response()->json\n}",
        checks: [
          { label: "$request->validate([...])", pattern: "\\$request->validate\\s*\\(" },
          { label: "required ve unique kuralı", pattern: "required[\\s\\S]*unique:users|unique:users[\\s\\S]*required" },
          { label: "return response()->json(...)", pattern: "return\\s+response\\s*\\(\\s*\\)->json\\s*\\(" }
        ],
        hint: "$validated = $request->validate(['name' => 'required', 'email' => 'required|unique:users,email']); return response()->json($validated, 201);",
        solution: `public function store(Request $request) {
  $validated = $request->validate([
    'name' => 'required',
    'email' => 'required|unique:users,email'
  ]);
  return response()->json($validated, 201);
}`
      },
      {
        id: "cd-ip2-try3", week: "H13–14 · DOM & fetch", isFinal: true, isCritical: true,
        difficulty: "Kritik Deney Tekrarı", points: "30 Puan",
        title: "JS DOM Seçicileri (# vs .) ve fetch() JSON Okuma",
        scenario: "id='yukle' butonuna tıklandığında '/api/dersler' adresinden fetch ile JSON çekip class='liste' elemanına yazdır.",
        context: "querySelector('#id') ile querySelector('.class') farkını göster!",
        requirements: [
          "querySelector('#yukle') ile ID seçiciyi kullan.",
          "querySelector('.liste') ile class seçiciyi kullan.",
          "addEventListener('click', ...) içinde fetch(...) ve res.json() kullan."
        ],
        starter: "// TODO: #yukle butonu ve .liste alanı\n",
        checks: [
          { label: "querySelector('#yukle')", pattern: "querySelector\\s*\\(\\s*['\"]#yukle['\"]\\s*\\)" },
          { label: "querySelector('.liste')", pattern: "querySelector\\s*\\(\\s*['\"]\\.liste['\"]\\s*\\)" },
          { label: "addEventListener('click', ...)", pattern: "addEventListener\\s*\\(\\s*['\"]click['\"]" },
          { label: "fetch() ve .json()", pattern: "fetch\\s*\\([\\s\\S]*\\.json\\s*\\(\\s*\\)" }
        ],
        hint: "btn.addEventListener('click', async () => { const res = await fetch('/api/dersler'); const data = await res.json(); liste.textContent = JSON.stringify(data); });",
        solution: `const btn = document.querySelector('#yukle');
const liste = document.querySelector('.liste');

btn.addEventListener('click', async () => {
  const res = await fetch('/api/dersler');
  const data = await res.json();
  liste.textContent = data.map(d => d.ad).join(', ');
});`
      }
    ]
  }
};
