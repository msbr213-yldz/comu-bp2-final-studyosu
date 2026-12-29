// BLG-2109 Gömülü Sistemler (Öğr. Gör. Kamil AKGÜN · dnyARDUINO v4 / Arduino Uno)
// Doğrudan 16 sayfalık Deney Föyü (Deney 1 – Deney 12) baz alınarak hazırlanmıştır.

window.STUDY_GOMULU = {
  course: {
    id: "gomulu",
    code: "BLG-2109",
    name: "Gömülü Sistemler (Arduino)",
    shortName: "Gömülü (Arduino)",
    color: "#f43f5e",
    examDate: "29 Aralık 2026 · 11:30 · LAB 3",
    ects: 3,
    midterm: 60,
    targetText: "Final: 29.12.2026 11:30 · Deney 1–12 + Canlı dnyARDUINO v4 Sanal Lab",
    strategy:
      "Föydeki Deney 1–12'nin tamamı (özellikle Deney 7–12: POT/PWM, Servo, DHT11, HC-SR04 Mesafe, Park Sensörü fonksiyonları, 16×2 LCD ve tüm deneylerin alt görevlerindeki Serial Monitor okuma kalıpları) sınav çekirdeğidir.",
    notes: [
      {
        id: "gom-d1",
        week: "Deney 1",
        isFinal: false,
        title: "LED Blink ve 3 LED'li Trafik Lambası (pinMode, digitalWrite, delay)",
        bullets: [
          "Bağlantılar (Bölüm 1): 2 — LED1 (Kırmızı). Bölüm 2 (Trafik): 4 — LED1 (Kırmızı), 5 — LED2 (Sarı), 6 — LED3 (Yeşil).",
          "void setup() kart açıldığında YALNIZ 1 KEZ çalışır (pin yönleri burada tanımlanır: pinMode(pin, OUTPUT)).",
          "void loop() sonsuz döngüdür; kartın gücü kesilene kadar baştan sona sürekli tekrarlar.",
          "digitalWrite(pin, HIGH) pine +5V (yak), digitalWrite(pin, LOW) 0V (söndür) verir; delay(ms) milisaniye bekletir (1000 ms = 1 sn).",
          "Trafik lambası sırası: Kırmızı 5 sn (5000 ms) → Sarı 1 sn (1000 ms) → Yeşil 5 sn (5000 ms); her aşamada diğer 2 LED mutlaka LOW yapılır."
        ],
        trap: "Föy Görevi & Tuzak: Trafik lambasında Sarı yanarken Kırmızı'yı LOW yapmayı unutursan ikisi aynı anda yanar! Ayrıca delay(5) 5 saniye değil 5 milisaniyedir (5 sn = delay(5000)).",
        code: `void setup() {
  pinMode(4, OUTPUT); // LED1 (Kırmızı)
  pinMode(5, OUTPUT); // LED2 (Sarı)
  pinMode(6, OUTPUT); // LED3 (Yeşil)
}
void loop() {
  digitalWrite(4, HIGH); digitalWrite(5, LOW);  digitalWrite(6, LOW);  delay(5000);
  digitalWrite(4, LOW);  digitalWrite(5, HIGH); digitalWrite(6, LOW);  delay(1000);
  digitalWrite(4, LOW);  digitalWrite(5, LOW);  digitalWrite(6, HIGH); delay(5000);
}`
      },
      {
        id: "gom-d2",
        week: "Deney 2",
        isFinal: false,
        title: "Anahtar (A1) ile Dijital Okuma (digitalRead) ve Seri Monitör",
        bullets: [
          "Bağlantılar: 7 — LED1 (çıkış), 2 — A1 Anahtar (giriş).",
          "const int Anahtar1 = 2; const int LED1 = 7; — pin numaralarını sabit olarak isimlendirmek kodu okunaklı yapar.",
          "setup() içinde pinMode(LED1, OUTPUT); ve pinMode(Anahtar1, INPUT); tanımlanır.",
          "loop() içinde anahtarDurumu = digitalRead(Anahtar1); ile pindeki mantıksal seviye (HIGH=1 veya LOW=0) okunur.",
          "Ek Görevler: Ters mantık (if (anahtarDurumu == LOW)), çift LED (açıkta kırmızı, kapalıda mavi) ve Serial.begin(9600) + Serial.println(anahtarDurumu)."
        ],
        trap: "Föy Tuzağı: if (anahtarDurumu = HIGH) (tek =) karşılaştırma değil ATAMA yapar ve her zaman doğru çalışır! Karşılaştırma daima çift eşittir (==) ile yazılır.",
        code: `const int Anahtar1 = 2;
const int LED1 = 7;
int anahtarDurumu = 0;

void setup() {
  pinMode(LED1, OUTPUT);
  pinMode(Anahtar1, INPUT);
  Serial.begin(9600);
}
void loop() {
  anahtarDurumu = digitalRead(Anahtar1);
  Serial.println(anahtarDurumu);
  if (anahtarDurumu == HIGH) {
    digitalWrite(LED1, HIGH);
  } else {
    digitalWrite(LED1, LOW);
  }
}`
      },
      {
        id: "gom-d3",
        week: "Deney 3",
        isFinal: false,
        title: "Düdük (Buzzer) ile Melodi Üretimi (#define, tone, noTone)",
        bullets: [
          "Bağlantı: 10 — Düdük (kodda int DudukPin = 10; pinMode(DudukPin, OUTPUT);).",
          "Nota frekansları (Hz) #define makrolarıyla tanımlanır: Do=131, Re=147, Mi=165, Fa=175, Sol=196, La=220, Si=247, Do2=262.",
          "tone(pin, frekans, sure) belirtilen pinden kare dalga ses üretir. Dikkat: tone() arka planda çalışır, kodu DURDURMAZ — bu yüzden hemen arkasına delay(500); yazılır!",
          "Süresiz tone(pin, frekans) kullanılırsa sesi kesmek için mutlaka noTone(pin) çağrılır.",
          "Föy Görevi 3: Deney 2'deki A1 anahtarını bağlayıp if (digitalRead(A1) == HIGH) ise 1. melodi, else ise 2. melodi çalınır."
        ],
        trap: "Kritik Tuzak: #define Do 131 satırının sonuna NOKTALI VİRGÜL (;) KONMAZ! Konursa derleyici 'tone(DudukPin, 131;, 500)' görüp sözdizimi hatası verir!",
        code: `#define Do 131
#define Re 147
#define Mi 165
#define Fa 175
int DudukPin = 10;

void setup() {
  pinMode(DudukPin, OUTPUT);
}
void loop() {
  tone(DudukPin, Do, 500); delay(500);
  tone(DudukPin, Re, 500); delay(500);
  tone(DudukPin, Mi, 500); delay(500);
}`
      },
      {
        id: "gom-d4",
        week: "Deney 4",
        isFinal: false,
        title: "Rengarenk Gece Lambası: dnyBOT RGB LED (Adafruit_NeoPixel)",
        bullets: [
          "Bağlantı: 2 — dnyBOT (kodda Adafruit_NeoPixel(2, 2, NEO_GRB + NEO_KHZ800): 1. parametre LED sayısı=2, 2. parametre pin=2).",
          "Kütüphane: #include <Adafruit_NeoPixel.h> (Taslak → Library Ekle → .ZIP Kitaplığı Ekle ile yüklenir).",
          "setup() içinde pixels.setBrightness(BRIGHTNESS); (0–255 arası parlaklık) ve pixels.begin(); zorunludur.",
          "Renk atama: pixels.setPixelColor(indis, pixels.Color(R, G, B)); — 0 = Sol göz, 1 = Sağ göz; R/G/B değerleri 0–255 arasıdır.",
          "ALTIN KURAL: setPixelColor() sadece belleğe yazar! LED'lerin gerçekten yanması için mutlaka pixels.show(); çağrılmalıdır!"
        ],
        trap: "Sınav Tuzağı: pixels.setPixelColor(...) yazıp pixels.show(); çağırmayı unutursan kod hatasız derlenir ama dnyBOT gözleri HİÇ YANMAZ!",
        code: `#include <Adafruit_NeoPixel.h>
Adafruit_NeoPixel pixels = Adafruit_NeoPixel(2, 2, NEO_GRB + NEO_KHZ800);
#define BRIGHTNESS 100

void setup() {
  pixels.setBrightness(BRIGHTNESS);
  pixels.begin();
}
void loop() {
  pixels.setPixelColor(0, pixels.Color(0, 255, 0));   // Sol göz Yeşil
  pixels.setPixelColor(1, pixels.Color(255, 0, 0));   // Sağ göz Kırmızı
  pixels.show();
  delay(500);
}`
      },
      {
        id: "gom-d5",
        week: "Deney 5",
        isFinal: false,
        title: "Butonlar ile Renkli Gözler (Active-LOW, Çoklu Buton && Kontrolü)",
        bullets: [
          "Bağlantılar: 6 — B1 (Kırmızı), 5 — B2 (Mavi), 4 — B3 (Yeşil), 3 — B4 (Sarı), 2 — dnyBOT.",
          "dnyARDUINO butonları PULL-UP (Active-LOW) bağlıdır: butona basılmadığında HIGH, BASILDIĞINDA LOW okunur!",
          "Renk kodları: Kırmızı=(200,0,0), Mavi=(0,0,200), Sarı=(200,50,0), Yeşil=(0,150,0), Sönük=(0,0,0).",
          "Föy Görevi 2 & 3 (Çoklu Buton): İki butona aynı anda basıldığını yakalamak için && kullanılır VE tekli if'lerden ÖNCE (veya else if zincirinin EN BAŞINDA) yazılır!",
          "Tekli if zincirinin sadece sonuncusunda else varsa, ilk butona basılsa bile son if yanlış olacağı için else bloğu LED'leri anında söndürüp titreme yapar — doğrusu if / else if / else zinciridir!"
        ],
        trap: "Büyük Sınav Tuzağı: Kırmızı + Mavi aynı anda basılma koşulu (kirmizi == LOW && mavi == LOW) tekli 'if (kirmizi == LOW)' koşulunun ALTINA yazılırsa çalışmaz/ezilir — çift buton koşulu her zaman EN ÜSTE yazılır!",
        code: `if (kirmizibutondurum == LOW && mavibutondurum == LOW) {
  pixels.setPixelColor(0, pixels.Color(200, 0, 0)); // Sol Kırmızı
  pixels.setPixelColor(1, pixels.Color(0, 0, 200)); // Sağ Mavi
  pixels.show();
} else if (kirmizibutondurum == LOW) {
  pixels.setPixelColor(0, pixels.Color(200, 0, 0));
  pixels.setPixelColor(1, pixels.Color(200, 0, 0));
  pixels.show();
} else {
  pixels.setPixelColor(0, pixels.Color(0, 0, 0));
  pixels.setPixelColor(1, pixels.Color(0, 0, 0));
  pixels.show();
}`
      },
      {
        id: "gom-d6",
        week: "Deney 6",
        isFinal: false,
        title: "Işık Sensörü (LDR) ile Otomatik Sokak Lambası (analogRead & Eşik)",
        bullets: [
          "Bağlantılar: 8 — LED1 (Kırmızı), A0 — IŞIK (LDR sensörü). (Ek görev: Sarı LED2 eklenir.)",
          "Arduino Uno'nun 10-bit ADC dönüştürücüsü A0–A5 analog pinlerinden 0 ile 1023 arası tam sayı okur (analogRead(A0)).",
          "Analog giriş pinleri (A0–A5) için analogRead kullanırken pinMode(..., INPUT) yazmak şart değildir ama okunaklılık için yazılabilir.",
          "Sokak lambası mantığı: if (isikDeger < esik) → ortam karanlık, LED1 YANAR; else → aydınlık, LED1 SÖNER (ek görevde aydınlıkta Sarı LED yanar).",
          "Föy Görevi 3: Eşik değeri (500) Seri Monitörden değiştirmek için: if (Serial.available() > 0) { esik = Serial.parseInt(); }"
        ],
        trap: "Sınav Tuzağı: Analog sensörü (LDR / POT) digitalRead(A0) ile okursan sadece 0 veya 1 gelir, ışık şiddeti ölçülemez! Mutlaka analogRead(A0) (0–1023) kullanılır.",
        code: `const int LDRPin = A0;
const int LED1 = 8;
int isikDeger = 0;
int esik = 500;

void setup() {
  Serial.begin(9600);
  pinMode(LED1, OUTPUT);
}
void loop() {
  if (Serial.available() > 0) {
    int yeni = Serial.parseInt();
    if (yeni > 0) esik = yeni;
  }
  isikDeger = analogRead(LDRPin);
  Serial.print("Ortam Isik Miktari = ");
  Serial.println(isikDeger);
  if (isikDeger < esik) digitalWrite(LED1, HIGH);
  else                  digitalWrite(LED1, LOW);
  delay(200);
}`
      },
      {
        id: "gom-d7",
        week: "Deney 7",
        isFinal: true,
        title: "Radyo POT ile PWM LED Parlaklık Kontrolü (map & analogWrite)",
        bullets: [
          "Bağlantılar: 10 — LED1 (~10 PWM destekli pin!), A0 — POT (Potansiyometre).",
          "analogRead(A0) 0–1023 arası 10-bit değer okur; ancak analogWrite(pin, deger) 8-bit PWM olduğu için YALNIZCA 0–255 arası değer kabul eder!",
          "Bu iki aralığı oranlamak için map(potdeger, 0, 1023, 0, 255) fonksiyonu kullanılır (ya da potdeger / 4).",
          "Arduino Uno'da PWM (analogWrite) yalnız '~' işaretli 6 pinde çalışır: 3, 5, 6, 9, 10, 11! Diğer dijital pinlere analogWrite yazarsan kademeli parlaklık olmaz (sadece 0/5V).",
          "Föy Görevi 2 & 3: Eğer parlaklık eşik değerden (< 100) küçükse LED 100ms aralıkla yanıp sönsün; eşik değer Seri Monitörden değiştirilebilsin."
        ],
        trap: "En Sık Sınav Sorusu: map(deger, 0, 1023, 0, 255) yapmadan doğrudan analogWrite(10, analogRead(A0)) yazarsan 255'i geçince değer başa sarar (mod 256) — LED 4 kez kararıp parlar!",
        code: `int potdeger = 0;
int LED1 = 10; // PWM (~) pini!
int potPin = A0;
int esik = 100;

void setup() {
  pinMode(LED1, OUTPUT);
  Serial.begin(9600);
}
void loop() {
  potdeger = analogRead(potPin);
  potdeger = map(potdeger, 0, 1023, 0, 255);
  if (potdeger < esik) {
    digitalWrite(LED1, HIGH); delay(100);
    digitalWrite(LED1, LOW);  delay(100);
  } else {
    analogWrite(LED1, potdeger);
    delay(100);
  }
}`
      },
      {
        id: "gom-d8",
        week: "Deney 8",
        isFinal: true,
        title: "Radyo POT ile Servo Motor Açı Kontrolü (Servo.h, attach, write)",
        bullets: [
          "Bağlantılar: 2 — Servo1, A0 — POT (kodda int radyopotpin = 0; analogRead(0) ile analogRead(A0) aynı pini okur!).",
          "Kütüphane ve nesne: #include <Servo.h> ve globalde Servo myservo; tanımlanır.",
          "setup() içinde myservo.attach(2); ile servonun hangi pine bağlı olduğu bildirilir (pinMode yazılmaz!).",
          "loop() içinde analogRead(A0) (0–1023) → map(deger, 0, 1023, 0, 180) ile 0°–180° açıya dönüştürülüp myservo.write(deger); delay(15); gönderilir.",
          "Föy Görevleri 2–4: (2) Serial.println(deger), (3) Açıyı 30°–120° arası sınırlamak: map(deger, 0, 1023, 30, 120) veya constrain(deger, 30, 120), (4) Seri monitörden girilen açıya gönderme!"
        ],
        trap: "Sınav Tuzağı: Servo motor için pinMode(2, OUTPUT) + analogWrite(2, aci) KULLANILMAZ! Mutlaka #include <Servo.h>, myservo.attach(2) ve myservo.write(0..180) kullanılır.",
        code: `#include <Servo.h>
Servo myservo;
int radyopotpin = A0;
int deger;

void setup() {
  myservo.attach(2);
  Serial.begin(9600);
}
void loop() {
  deger = analogRead(radyopotpin);
  deger = map(deger, 0, 1023, 30, 120); // 30°-120° arası sınır!
  myservo.write(deger);
  Serial.println(deger);
  delay(15);
}`
      },
      {
        id: "gom-d9",
        week: "Deney 9",
        isFinal: true,
        title: "DHT11 Sıcaklık ve Nem Sensörü (dht11.h, read, Eşik Alarmı)",
        bullets: [
          "Bağlantı: 2 — DHT11. Kütüphane: #include <dht11.h>, #define DHT11PIN 2, dht11 DHT11;.",
          "setup() içinde Serial.begin(9600); başlatılır.",
          "loop() içinde önce int chk = DHT11.read(DHT11PIN); ile sensörden güncel veri çekilir (bu satır çağrılmazsa sıcaklık/nem güncellenmez!).",
          "Okunan değerler (float)DHT11.humidity (Nem %) ve (float)DHT11.temperature (Sıcaklık °C) olarak okunur; Serial.println(deger, 2) virgülden sonra 2 basamak yazar.",
          "DHT11 yavaş bir sensördür; ölçümler arası delay(2000); (2 saniye) bırakılır. Föy Görevi: Sıcaklık > 30°C veya Nem > %70 ise düdük ötsün!"
        ],
        trap: "Sınav Tuzağı: DHT11.read(DHT11PIN); satırını çağırmadan doğrudan DHT11.temperature yazdırırsan hep 0.00 okursun! Ayrıca DHT11 2 saniyeden hızlı okunursa hatalı veri verebilir.",
        code: `#include <dht11.h>
#define DHT11PIN 2
dht11 DHT11;
const int dudukPin = 10;

void setup() {
  Serial.begin(9600);
  pinMode(dudukPin, OUTPUT);
}
void loop() {
  int chk = DHT11.read(DHT11PIN);
  float nem = (float)DHT11.humidity;
  float sicaklik = (float)DHT11.temperature;
  Serial.print("Nem (%): "); Serial.println(nem, 2);
  Serial.print("Sicaklik (C): "); Serial.println(sicaklik, 2);
  if (sicaklik > 30 || nem > 70) tone(dudukPin, 600, 500);
  delay(2000);
}`
      },
      {
        id: "gom-d10",
        week: "Deney 10",
        isFinal: true,
        title: "HC-SR04 Ultrasonik Mesafe Sensörü (TRIG/ECHO, pulseIn, Ses Hızı Formülü)",
        bullets: [
          "Bağlantılar: 11 — TRIG (OUTPUT: ses dalgası yollar), 12 — ECHO (INPUT: yansıyan yankıyı dinler).",
          "Ölçüm tetikleme sırası (KESİN EZBERLE!): TRIG LOW (2 µs) → TRIG HIGH (10 µs) → TRIG LOW.",
          "sure = pulseIn(echoPin, HIGH); — ECHO pininin HIGH kaldığı süreyi MİKROSANİYE (µs) cinsinden ölçer.",
          "Mesafe formülü: uzaklik = (sure / 2) / 29.2; — Ses havada 1 cm'yi ~29.2 µs'de alır; dalga engele gidip geri döndüğü için süre 2'ye bölünür!",
          "Föy Görevleri 2–4: uzaklik < 10 cm → Kırmızı LED, 10–20 cm arası → Sarı LED, >= 21 cm → Yeşil LED yansın!"
        ],
        trap: "En Kritik Formül Tuzağı: (sure / 2) yapmadan sadece sure / 29.2 yazarsan gerçek mesafenin TAM 2 KATINI ölçersin! Ayrıca tetikleme delay() (milisaniye) değil delayMicroseconds(10) iledir!",
        code: `int trigPin = 11;
int echoPin = 12;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  Serial.begin(9600);
}
void loop() {
  long sure, uzaklik;
  digitalWrite(trigPin, LOW);  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  sure = pulseIn(echoPin, HIGH);
  uzaklik = (sure / 2) / 29.2;
  Serial.print("Uzaklik(cm)= "); Serial.println(uzaklik);
  delay(300);
}`
      },
      {
        id: "gom-d11",
        week: "Deney 11",
        isFinal: true,
        title: "Araç Park Sensörü (Özel Fonksiyonlar: mesafe() ve duduk(), noTone)",
        bullets: [
          "Bağlantılar: 3 — TRIG (OUTPUT), 4 — ECHO (INPUT), 5 — DÜDÜK (OUTPUT). Sınırlar: maksimummesafe = 50, minimummesafe = 0.",
          "Kod modülerleştirilmiştir: loop() sadece iki yardımcı fonksiyon çağırır: olculendeger = mesafe(50, 0); ve duduk(olculendeger * 10);.",
          "mesafe() içinde mesafe = sure / 58.2; kullanılır (2 × 29.1 = 58.2 — Deney 10'daki (sure/2)/29.2 ile aynı formül!).",
          "Ölçüm 50 cm üstünde veya <= 0 ise (mesafe >= maksimummesafe || mesafe <= minimummesafe) return 0; döndürür.",
          "duduk(int gecikme) fonksiyonu tone(dudukPin, 600); delay(gecikme); noTone(dudukPin); delay(gecikme); yapar — engel yaklaştıkça gecikme küçülür, bip sesi hızlanır!"
        ],
        trap: "Dikkat: Deney 10'da (sure / 2) / 29.2, Deney 11'de sure / 58.2 yazılmış — ikisi matematiksel olarak EŞİTTİR (2 × 29.1 = 58.2)! Ve duduk() içinde noTone(dudukPin) yazılmazsa bip-bip kesilmez, sürekli öter!",
        code: `int mesafe(int maxM, int minM) {
  long sure, mes;
  digitalWrite(trigPin, LOW);  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  sure = pulseIn(echoPin, HIGH);
  mes = sure / 58.2;
  delay(50);
  if (mes >= maxM || mes <= minM) return 0;
  return mes;
}
void duduk(int gecikme) {
  tone(dudukPin, 600); delay(gecikme);
  noTone(dudukPin);    delay(gecikme);
}`
      },
      {
        id: "gom-d12",
        week: "Deney 12",
        isFinal: true,
        title: "16×2 LCD Ekran (LiquidCrystal, setCursor ve Seri Monitörden LCD'ye Yazma)",
        bullets: [
          "Bağlantılar (6 pin — 4-bit mod): 2—RS, 3—E, 4—D4, 5—D5, 6—D6, 7—D7.",
          "Kütüphane ve nesne: #include <LiquidCrystal.h> ve LiquidCrystal lcd(2, 3, 4, 5, 6, 7); (sıra: RS, E, D4, D5, D6, D7!).",
          "setup() içinde lcd.begin(16, 2); (16 sütun, 2 satır) başlatılır.",
          "İmleç konumu: lcd.setCursor(sutun, satir); — 0-tabanlıdır ve ÖNCE SÜTUN, SONRA SATIR yazılır! 1. satır başı = (0, 0), 2. satır başı = (0, 1).",
          "Föy Görevi 3 (Çok kritik!): Seri monitörden yazılan metni anında LCD'ye basmak için if (Serial.available() > 0) { lcd.clear(); String yazi = Serial.readString(); lcd.setCursor(0, 0); lcd.print(yazi); }."
        ],
        trap: "En Büyük LCD Tuzağı: lcd.setCursor(1, 0) 2. satırın başı DEĞİL, 1. satırın 2. sütunudur! 2. satırın başı lcd.setCursor(0, 1)'dir! Ayrıca yeni metin basmadan lcd.clear() yapmazsan eski harfler ekranda kalır.",
        code: `#include <LiquidCrystal.h>
LiquidCrystal lcd(2, 3, 4, 5, 6, 7);

void setup() {
  lcd.begin(16, 2);
  Serial.begin(9600);
  lcd.setCursor(0, 0); lcd.print("COMU BP-2");
  lcd.setCursor(0, 1); lcd.print("dnyARDUINO");
}
void loop() {
  if (Serial.available() > 0) {
    String metin = Serial.readString();
    lcd.clear();
    lcd.setCursor(0, 0);
    lcd.print(metin);
  }
}`
      }
    ],

    practices: [
      {
        id: "gom-p1", week: "Deney 1", isFinal: false,
        title: "Polis Çakar Işığı (Kırmızı + Mavi LED)",
        workedPrompt: "Kırmızı LED'in (pin 2) 600 ms yanıp 300 ms sönmesini sağlayan temel kodu yaz.",
        workedCode: `void setup() { pinMode(2, OUTPUT); }
void loop() {
  digitalWrite(2, HIGH); delay(600);
  digitalWrite(2, LOW);  delay(300);
}`,
        workedExplain: "setup() içinde pin çıkış yapılır; yanık ve sönük süreleri ayrı delay() çağrılarıyla ayarlanır.",
        unsolvedPrompt: "Şimdi pin 2'ye Kırmızı, pin 3'e Mavi LED bağlı olsun: Kırmızı 200 ms yanarken Mavi sönük, ardından Mavi 200 ms yanarken Kırmızı sönük olacak Polis Işığı kodunu yaz.",
        unsolvedHint: "Her iki pini de OUTPUT yap; biri HIGH iken diğeri LOW olmalı.",
        unsolvedSolution: `void setup() {
  pinMode(2, OUTPUT);
  pinMode(3, OUTPUT);
}
void loop() {
  digitalWrite(2, HIGH); digitalWrite(3, LOW);  delay(200);
  digitalWrite(2, LOW);  digitalWrite(3, HIGH); delay(200);
}`
      },
      {
        id: "gom-p2", week: "Deney 6", isFinal: false,
        title: "LDR Sokak Lambası + Seri Monitörden Eşik Değer Okuma",
        workedPrompt: "A0'dan LDR değerini okuyup 500 altındaysa pin 8'deki Kırmızı LED'i yakan kodu yaz.",
        workedCode: `int deger = analogRead(A0);
if (deger < 500) digitalWrite(8, HIGH);
else             digitalWrite(8, LOW);`,
        workedExplain: "analogRead(A0) 0–1023 arası ışık şiddeti verir; karanlıkta değer eşik altına düşer.",
        unsolvedPrompt: "Aydınlıkta pin 9'daki Sarı LED yansın, karanlıkta pin 8'deki Kırmızı LED yansın ve eşik değeri Seri Monitörden (Serial.parseInt) güncellenebilsin!",
        unsolvedHint: "Global 'int esik = 500;' tanımla; loop başında 'if (Serial.available() > 0)' ile oku.",
        unsolvedSolution: `int esik = 500;
void setup() {
  Serial.begin(9600);
  pinMode(8, OUTPUT);
  pinMode(9, OUTPUT);
}
void loop() {
  if (Serial.available() > 0) {
    int g = Serial.parseInt();
    if (g > 0) esik = g;
  }
  int isik = analogRead(A0);
  if (isik < esik) {
    digitalWrite(8, HIGH); digitalWrite(9, LOW);
  } else {
    digitalWrite(8, LOW);  digitalWrite(9, HIGH);
  }
  delay(200);
}`
      },
      {
        id: "gom-p3", week: "Deney 8", isFinal: true,
        title: "Servo Motoru 30°–120° Sınırla & Seri Monitörden Açı Al",
        workedPrompt: "POT değerini (0–1023) 0°–180° açıya dönüştürüp pin 2'deki servoya gönder.",
        workedCode: `int d = analogRead(A0);
int aci = map(d, 0, 1023, 0, 180);
myservo.write(aci);
delay(15);`,
        workedExplain: "map() doğrusal oranlama yapar; delay(15) servonun fiziksel hareketi için kısa nefes bırakır.",
        unsolvedPrompt: "Föy Görevi 4: Seri monitörden kullanıcının girdiği açıyı okuyup, açı 30–120 arasındaysa servoyu o açıya götüren kodu yaz.",
        unsolvedHint: "Serial.available() > 0 iken Serial.parseInt() oku, if (aci >= 30 && aci <= 120) myservo.write(aci);",
        unsolvedSolution: `#include <Servo.h>
Servo myservo;
void setup() {
  myservo.attach(2);
  Serial.begin(9600);
}
void loop() {
  if (Serial.available() > 0) {
    int aci = Serial.parseInt();
    if (aci >= 30 && aci <= 120) {
      myservo.write(aci);
      Serial.println(aci);
    }
  }
}`
      },
      {
        id: "gom-p4", week: "Deney 9", isFinal: true,
        title: "DHT11 Sıcaklık > 30°C veya Nem > %70 Düdük Alarmı",
        workedPrompt: "DHT11'den sıcaklık ve nemi okuyup 2 saniyede bir seri monitöre yazdır.",
        workedCode: `int chk = DHT11.read(DHT11PIN);
Serial.println((float)DHT11.temperature, 2);
Serial.println((float)DHT11.humidity, 2);
delay(2000);`,
        workedExplain: "Her okumadan önce DHT11.read() çağrılır; 2000 ms gecikme sensörün sağlıklı yenilenmesini sağlar.",
        unsolvedPrompt: "Sıcaklık 30 dereceyi VEYA nem %70'i geçerse pin 10'daki düdüğü 800 Hz'de öttüren, normale dönünce susturan (noTone) kodu yaz.",
        unsolvedHint: "if (DHT11.temperature > 30 || DHT11.humidity > 70) tone(...); else noTone(...);",
        unsolvedSolution: `int chk = DHT11.read(DHT11PIN);
if (DHT11.temperature > 30 || DHT11.humidity > 70) {
  tone(10, 800);
} else {
  noTone(10);
}
delay(2000);`
      },
      {
        id: "gom-p5", week: "Deney 10–11", isFinal: true,
        title: "HC-SR04 Mesafeye Göre 3 LED (Kırmızı / Sarı / Yeşil)",
        workedPrompt: "TRIG=11, ECHO=12 ile mesafeyi cm cinsinden hesapla.",
        workedCode: `digitalWrite(11, LOW);  delayMicroseconds(2);
digitalWrite(11, HIGH); delayMicroseconds(10);
digitalWrite(11, LOW);
long sure = pulseIn(12, HIGH);
long cm = (sure / 2) / 29.2;`,
        workedExplain: "10 µs TRIG darbesi ses yollar; pulseIn gidiş-dönüş süresini ölçer; (sure/2)/29.2 cm verir.",
        unsolvedPrompt: "Föy Görevi 2–4: cm < 10 ise Kırmızı (pin 4), 10–20 arası ise Sarı (pin 5), >= 21 ise Yeşil (pin 6) LED yansın (diğer ikisi sönsün!).",
        unsolvedHint: "if (cm < 10) ... else if (cm <= 20) ... else ... yapısını kur.",
        unsolvedSolution: `if (cm < 10) {
  digitalWrite(4, HIGH); digitalWrite(5, LOW);  digitalWrite(6, LOW);
} else if (cm <= 20) {
  digitalWrite(4, LOW);  digitalWrite(5, HIGH); digitalWrite(6, LOW);
} else {
  digitalWrite(4, LOW);  digitalWrite(5, LOW);  digitalWrite(6, HIGH);
}`
      },
      {
        id: "gom-p6", week: "Deney 12", isFinal: true,
        title: "16×2 LCD İki Satır + Seri Monitörden Canlı Metin Yazma",
        workedPrompt: "16×2 LCD'nin 1. satırına 'MEKATRONIK LAB' yazdır.",
        workedCode: `lcd.begin(16, 2);
lcd.setCursor(0, 0);
lcd.print("MEKATRONIK LAB");`,
        workedExplain: "LiquidCrystal lcd(2,3,4,5,6,7) nesnesi kurulur; (0,0) ilk sütun ve ilk satırdır.",
        unsolvedPrompt: "Föy Görevi 2 & 3: Başlangıçta 1. satıra adını, 2. satıra soyadını yaz; loop()'ta seri monitörden yeni metin gelince ekranı temizleyip gelen yazıyı LCD'ye bas.",
        unsolvedHint: "2. satır (0, 1)! Yeni metin gelince lcd.clear() yapmayı unutma.",
        unsolvedSolution: `void setup() {
  lcd.begin(16, 2);
  Serial.begin(9600);
  lcd.setCursor(0, 0); lcd.print("COMU BP-2");
  lcd.setCursor(0, 1); lcd.print("dnyARDUINO");
}
void loop() {
  if (Serial.available() > 0) {
    String s = Serial.readString();
    lcd.clear();
    lcd.setCursor(0, 0);
    lcd.print(s);
  }
}`
      }
    ],

    traps: [
      { id: "gom-t1", week: "Deney 1", isFinal: false, statement: "Arduino'da void setup() fonksiyonu program boyunca sürekli tekrar eder.", isTrue: false, reason: "Yanlış! setup() yalnızca güç verildiğinde/reset atıldığında 1 kez çalışır; sürekli tekrarlayan void loop()'tur." },
      { id: "gom-t2", week: "Deney 2", isFinal: false, statement: "if (anahtarDurumu = HIGH) satırı anahtarın HIGH olup olmadığını doğru kontrol eder.", isTrue: false, reason: "Yanlış! Tek '=' atama işlecidir; karşılaştırma için mutlaka '==' (anahtarDurumu == HIGH) yazılır." },
      { id: "gom-t3", week: "Deney 3", isFinal: false, statement: "#define Do 131; satırının sonuna noktalı virgül koymak zorunludur.", isTrue: false, reason: "Yanlış! #define bir önişlemci makrosudur; sonuna ';' konursa kod içine '131;' diye yapıştırılıp derleme hatası verir." },
      { id: "gom-t4", week: "Deney 3", isFinal: false, statement: "tone(DudukPin, Do, 500); çağrısı 500 ms bitene kadar bir sonraki satıra geçmeyi otomatik bekletir.", isTrue: false, reason: "Yanlış! tone() arka planda (timer ile) çalar, kodu durdurmaz; notaların üst üste binmemesi için arkasına delay(500); yazılır." },
      { id: "gom-t5", week: "Deney 4", isFinal: false, statement: "Adafruit_NeoPixel ile pixels.setPixelColor(0, pixels.Color(255,0,0)); çağrıldığı an LED hemen kırmızı yanar.", isTrue: false, reason: "Yanlış! setPixelColor() sadece tampon belleği günceller; pixels.show(); çağrılmadan LED yanmaz!" },
      { id: "gom-t6", week: "Deney 5", isFinal: false, statement: "dnyARDUINO v4 üzerindeki B1–B4 butonlarına basıldığında digitalRead() değeri HIGH döner.", isTrue: false, reason: "Yanlış! Föydeki Deney 5 kodunda görüldüğü gibi butonlar active-LOW bağlıdır; basıldığında LOW okunur." },
      { id: "gom-t7", week: "Deney 6", isFinal: false, statement: "Arduino Uno'da analogRead(A0) fonksiyonu 0 ile 255 arasında değer döndürür.", isTrue: false, reason: "Yanlış! ADC 10-bit olduğu için analogRead() 0–1023 arası döndürür; 0–255 aralığı PWM çıkış olan analogWrite() içindir!" },
      { id: "gom-t8", week: "Deney 7", isFinal: true, statement: "Arduino Uno'daki bütün dijital pinler (0–13) analogWrite() ile kademeli PWM parlaklık verebilir.", isTrue: false, reason: "Yanlış! PWM yalnızca '~' işaretli 6 pinde çalışır: 3, 5, 6, 9, 10, 11." },
      { id: "gom-t9", week: "Deney 7", isFinal: true, statement: "map(potdeger, 0, 1023, 0, 255) fonksiyonu potansiyometre değerini PWM aralığına oranlar.", isTrue: true, reason: "Doğru! 10-bit analog girdiyi (0–1023) 8-bit PWM çıkış aralığına (0–255) doğrusal olarak çevirir." },
      { id: "gom-t10", week: "Deney 8", isFinal: true, statement: "Servo motoru kontrol etmek için setup() içinde pinMode(2, OUTPUT); ve loop() içinde analogWrite(2, 90); yazılır.", isTrue: false, reason: "Yanlış! Servo.h kütüphanesiyle myservo.attach(2); ve myservo.write(90); kullanılır." },
      { id: "gom-t11", week: "Deney 9", isFinal: true, statement: "DHT11 sensöründen güncel sıcaklık okumak için önce DHT11.read(DHT11PIN); çağrılmalıdır.", isTrue: true, reason: "Doğru! read() çağrılmadan DHT11.temperature veya humidity alanları yeni ölçüm almaz." },
      { id: "gom-t12", week: "Deney 10", isFinal: true, statement: "HC-SR04 sensöründe TRIG pini INPUT, ECHO pini OUTPUT olarak tanımlanır.", isTrue: false, reason: "Yanlış, tam tersi! TRIG ses dalgasını gönderen OUTPUT, ECHO yansımayı dinleyen INPUT pinidir." },
      { id: "gom-t13", week: "Deney 10", isFinal: true, statement: "HC-SR04'te uzaklik = sure / 29.2; formülü doğru tek yönlü mesafeyi verir.", isTrue: false, reason: "Yanlış! Ses engele gidip geri döndüğü için süre 2'ye bölünmelidir: (sure / 2) / 29.2 veya sure / 58.2." },
      { id: "gom-t14", week: "Deney 11", isFinal: true, statement: "Deney 11'deki sure / 58.2 ile Deney 10'daki (sure / 2) / 29.2 aynı fiziksel hesabı yapar.", isTrue: true, reason: "Doğru! 2 × 29.1 = 58.2 olduğu için ikisi de gidiş-dönüş süresini cm mesafeye çevirir." },
      { id: "gom-t15", week: "Deney 12", isFinal: true, statement: "16×2 LCD'de 2. satırın ilk sütununa geçmek için lcd.setCursor(1, 0); yazılır.", isTrue: false, reason: "Yanlış! Parametre sırası (sütun, satır) şeklindedir; 2. satırın başı lcd.setCursor(0, 1); olmalıdır!" },
      { id: "gom-t16", week: "Deney 12", isFinal: true, statement: "Seri monitör haberleşmesinde Arduino kodundaki Serial.begin(9600) ile Seri Monitör ekranındaki Baud hızı aynı olmalıdır.", isTrue: true, reason: "Doğru! Baud hızları uyuşmazsa ekranda anlamsız/bozuk karakterler görünür." },
      { id: "gom-t17", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, statement: "DHT11 sensöründen ölçüm başlatmak için 'int chk = DHT11.read;' satırını parantezsiz ve pin argümansız yazmak geçerlidir.", isTrue: false, reason: "Yanlış! Parantez ve pin argümanı zorunludur: 'int chk = DHT11.read(DHT11PIN);'." },
      { id: "gom-t18", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, statement: "Servo.h kütüphanesinde 'Servo kapi;' nesnesini 90° açısına döndürmek için 'kapi = 90;' yazılır.", isTrue: false, reason: "Yanlış! Servo nesnesine doğrudan sayı atanamaz; açı komutu 'kapi.write(90);' metoduyla verilir." },
      { id: "gom-t19", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, statement: "'#define DHT11 8;' satırı ile 'dht11 DHT11;' nesne tanımı aynı programda hatasız derlenir.", isTrue: false, reason: "Yanlış! İki ayrı hata vardır: makro sonunda ';' olmamalı ve makro adı ('DHT11PIN') nesne adıyla ('DHT11') çakışmamalıdır." },
      { id: "gom-t20", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, statement: "16×2 LCD (pin 2–7) ile DHT11 aynı devrede kullanıldığında DHT11 pini çakışmamak için Pin 2 yerine Pin 8 seçilir.", isTrue: true, reason: "Doğru! Pin 2 LCD'nin RS hattına ayrıldığı için DHT11 çakışmasız Pin 8'e bağlanır." },
      { id: "gom-t21", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, statement: "HC-SR04'te 'pulseIn(echoPin, HIGH)' doğrudan santimetre (cm) döndürür ve sonucu 'int' değişkende tutmak her zaman güvenlidir.", isTrue: false, reason: "Yanlış! 'pulseIn' mikrosaniye süre döndürür; taşma olmaması için 'long' tutulur ve 'sure / 58.2' (veya '(sure / 2) / 29.2') ile cm'ye çevrilir." },
      { id: "gom-t22", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, statement: "'LiquidCrystal Lcd(2,3,4,5,6,7);' tanımladıktan sonra 'lcd.begin(16, 2);' yazmak Arduino C++ büyük/küçük harf duyarsız olduğu için çalışır.", isTrue: false, reason: "Yanlış! Arduino C++ büyük/küçük harfe duyarlıdır (case-sensitive): 'Lcd' ile 'lcd' farklı isimlerdir ve derleme hatası verir." },
      { id: "gom-t23", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, statement: "Arduino'da 'Serial.write(\"Sicaklik: \" + sicaklik);' satırı metin ile float değeri etiketli olarak Seri Monitöre doğru yazdırır.", isTrue: false, reason: "Yanlış! Etiket ve sayı ayrı ayrı 'Serial.print(\"Sicaklik: \"); Serial.println(sicaklik);' şeklinde yazdırılır." },
      { id: "gom-t24", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, statement: "DHT11 döngüsünün sonuna 'delay(200);' yazmak sensör için gereken 2 saniyelik beklemeyi sağlar.", isTrue: false, reason: "Yanlış! delay() milisaniye alır: 200 ms yalnızca 0.2 saniyedir; 2 saniye için 'delay(2000);' yazılmalıdır." }
    ],

    quizzes: [
      { id: "gom-q1", week: "Deney 1", isFinal: false, q: "Arduino'da LED'in 600 ms yanıp 300 ms sönmesi için hangi gecikme çifti yazılır?", opts: ["delay(6); delay(3);", "delay(600); delay(300);", "delay(0.6); delay(0.3);", "delayMicroseconds(600);"], ans: 1, exp: "delay() parametresi milisaniye (ms) cinsindendir: 600 ms → delay(600), 300 ms → delay(300)." },
      { id: "gom-q2", week: "Deney 1", isFinal: false, q: "Deney 1 (Trafik Lambası) föyünde LED1 (Kırmızı), LED2 (Sarı) ve LED3 (Yeşil) hangi pinlere bağlanmıştır?", opts: ["1, 2, 3", "4, 5, 6", "8, 9, 10", "A0, A1, A2"], ans: 1, exp: "Föy Deney 1/2: 4 — LED1 (Kırmızı), 5 — LED2 (Sarı), 6 — LED3 (Yeşil)." },
      { id: "gom-q3", week: "Deney 2", isFinal: false, q: "Bir pine bağlı anahtarın açık (HIGH) mı kapalı (LOW) mı olduğunu okumak için hangi fonksiyon kullanılır?", opts: ["digitalWrite()", "analogWrite()", "digitalRead()", "pinMode()"], ans: 2, exp: "Dijital giriş pinindeki HIGH/LOW durumunu digitalRead(pin) okur." },
      { id: "gom-q4", week: "Deney 2", isFinal: false, q: "Arduino ile bilgisayar arasında 9600 Baud hızında seri haberleşmeyi başlatan komut hangisidir?", opts: ["Serial.open(9600);", "Serial.begin(9600);", "Serial.start(9600);", "Serial.print(9600);"], ans: 1, exp: "Seri port setup() içinde Serial.begin(9600); ile başlatılır." },
      { id: "gom-q5", week: "Deney 3", isFinal: false, q: "tone(DudukPin, 220, 500); çağrısındaki 220 ve 500 sırasıyla neyi ifade eder?", opts: ["Pin ve ses seviyesi", "Frekans (Hz — La notası) ve süre (ms)", "Süre (ms) ve frekans (Hz)", "Voltaj ve akım"], ans: 1, exp: "tone(pin, frekans_Hz, sure_ms): 220 Hz (La notası), 500 ms süre." },
      { id: "gom-q6", week: "Deney 4", isFinal: false, q: "Adafruit_NeoPixel pixels = Adafruit_NeoPixel(2, 2, NEO_GRB + NEO_KHZ800); satırındaki ilk iki '2' sayısı neyi gösterir?", opts: ["Parlaklık ve gecikme", "LED sayısı (2 göz) ve bağlı olduğu pin numarası (pin 2)", "Kırmızı ve yeşil renk değeri", "Satır ve sütun sayısı"], ans: 1, exp: "1. parametre zincirdeki LED sayısı (dnyBOT'ta 2 göz), 2. parametre veri pinidir (pin 2)." },
      { id: "gom-q7", week: "Deney 4", isFinal: false, q: "NeoPixel RGB LED'lere renk atandıktan sonra rengin fiziksel olarak LED'e aktarılmasını sağlayan zorunlu metot hangisidir?", opts: ["pixels.begin();", "pixels.update();", "pixels.show();", "pixels.write();"], ans: 2, exp: "setPixelColor() belleği hazırlar; pixels.show() veriyi LED'lere gönderip yakar." },
      { id: "gom-q8", week: "Deney 4", isFinal: false, q: "pixels.Color(0, 255, 0) ve pixels.Color(0, 0, 0) sırasıyla hangi iki durumu üretir?", opts: ["Kırmızı ve Beyaz", "Tam Yeşil ve Sönük (Siyah)", "Mavi ve Sarı", "Sarı ve Kırmızı"], ans: 1, exp: "(R, G, B) sırasıyla (0, 255, 0) tam yeşil; (0, 0, 0) tüm kanallar kapalı yani sönüktür." },
      { id: "gom-q9", week: "Deney 5", isFinal: false, q: "Deney 5'te Kırmızı ve Mavi butonlara AYNI ANDA basıldığında sol gözü kırmızı, sağ gözü mavi yakmak için hangi koşul yazılır?", opts: ["if (kirmizibutondurum == LOW || mavibutondurum == LOW)", "if (kirmizibutondurum == LOW && mavibutondurum == LOW)", "if (kirmizibutondurum == HIGH && mavibutondurum == HIGH)", "if (kirmizibutondurum + mavibutondurum == 2)"], ans: 1, exp: "Butonlar basıldığında LOW okur; ikisinin aynı anda basılı olması && (VE) ile denetlenir." },
      { id: "gom-q10", week: "Deney 6", isFinal: false, q: "Deney 6'daki LDR (Işık Sensörü) uygulamasında analogRead(A0) hangi sayı aralığında değer döndürür?", opts: ["0 – 1", "0 – 180", "0 – 255", "0 – 1023"], ans: 3, exp: "Arduino Uno ADC'si 10-bit (2^10 = 1024) olduğu için 0–1023 arası değer üretir." },
      { id: "gom-q11", week: "Deney 6", isFinal: false, q: "Seri monitörden kullanıcının yazdığı yeni eşik tam sayısını okumak için hangi çift kullanılır?", opts: ["Serial.ready() ve Serial.get()", "Serial.available() > 0 ve Serial.parseInt()", "Serial.begin() ve Serial.println()", "digitalRead() ve map()"], ans: 1, exp: "Serial.available() > 0 gelen bayt olduğunu denetler; Serial.parseInt() gelen tam sayıyı okur." },
      { id: "gom-q12", week: "Deney 7", isFinal: true, q: "Deney 7'de potansiyometre tam ortadayken (~512) map(512, 0, 1023, 0, 255) yaklaşık kaç döndürür?", opts: ["512", "127", "255", "90"], ans: 1, exp: "0–1023 aralığının yarısı (~512), 0–255 aralığının yarısına (~127) karşılık gelir." },
      { id: "gom-q13", week: "Deney 7", isFinal: true, q: "Arduino Uno üzerinde analogWrite() (PWM) destekleyen pinler hangileridir?", opts: ["A0–A5", "0, 1, 2, 4, 7, 8", "3, 5, 6, 9, 10, 11 (~ işaretliler)", "Sadece 13"], ans: 2, exp: "Uno'da 6 adet donanımsal PWM pini vardır: 3, 5, 6, 9, 10, 11." },
      { id: "gom-q14", week: "Deney 8", isFinal: true, q: "Deney 8'de Servo motoru 2 numaralı pine bağlamak için setup() içine hangi satır yazılır?", opts: ["pinMode(2, SERVO);", "myservo.attach(2);", "myservo.begin(2);", "Servo.connect(2);"], ans: 1, exp: "Servo.h kütüphanesinde pin bağlantısı myservo.attach(2); ile yapılır." },
      { id: "gom-q15", week: "Deney 8", isFinal: true, q: "Föy Görevi 3: Potansiyometre 0–1023 dönerken servonun açısının 30° altına inmemesi ve 120° üstüne çıkmaması için en temiz map() satırı hangisidir?", opts: ["map(deger, 30, 120, 0, 1023)", "map(deger, 0, 1023, 30, 120)", "map(deger, 0, 180, 30, 120)", "analogWrite(2, 120)"], ans: 1, exp: "map(girdi, girdiMin, girdiMax, ciktiMin, ciktiMax) → map(deger, 0, 1023, 30, 120)." },
      { id: "gom-q16", week: "Deney 8", isFinal: true, q: "myservo.write(deger); komutunun hemen ardından delay(15); konmasının nedeni nedir?", opts: ["Seri portu yavaşlatmak", "Servo motorun mekanik olarak hedeflenen açıya ulaşması için kısa zaman tanımak", "Voltaji düşürmek", "Kütüphane zorunluluğu (yoksa derlenmez)"], ans: 1, exp: "15 ms bekleme, servo milinin fiziksel olarak istenen konuma dönmesine fırsat verir." },
      { id: "gom-q17", week: "Deney 9", isFinal: true, q: "Deney 9 (DHT11) kodundaki Serial.println((float)DHT11.temperature, 2); satırındaki ', 2' parametresi ne işe yarar?", opts: ["2 numaralı pini seçer", "Sıcaklığı 2 ile çarpar", "Ondalık sayıyı virgülden sonra 2 basamak gösterir", "2 saniye bekler"], ans: 2, exp: "Serial.println(floatDeger, n) ondalık sayıyı virgülden sonra n basamak hassasiyetle yazar." },
      { id: "gom-q18", week: "Deney 9", isFinal: true, q: "Deney 9'da DHT11 döngüsünün sonunda neden delay(2000); kullanılır?", opts: ["Arduino yavaş olduğu için", "DHT11 sensörünün yeni ölçüm hazırlaması ~1–2 sn sürdüğü için", "Seri monitör 2 sn'de bir açıldığı için", "Buzzer ötmesi için"], ans: 1, exp: "DHT11 örnekleme hızı düşüktür (en fazla ~0.5–1 Hz); 2000 ms bekleme kararlı okuma sağlar." },
      { id: "gom-q19", week: "Deney 10", isFinal: true, q: "HC-SR04 ultrasonik mesafe sensörünü tetiklemek için TRIG pinine ne kadar süre HIGH sinyali verilir?", opts: ["10 saniye", "10 milisaniye", "10 mikrosaniye (delayMicroseconds(10))", "500 mikrosaniye"], ans: 2, exp: "HC-SR04 veri sayfası ve Deney 10: 2 µs LOW → 10 µs HIGH → LOW darbesiyle 40 kHz ultrasonik dalga yollar." },
      { id: "gom-q20", week: "Deney 10", isFinal: true, q: "pulseIn(echoPin, HIGH) sonucu 584 µs ölçüldüyse uzaklik = (sure / 2) / 29.2 sonucu kaç cm olur?", opts: ["5 cm", "10 cm", "20 cm", "40 cm"], ans: 1, exp: "(584 / 2) = 292 µs → 292 / 29.2 = 10 cm!" },
      { id: "gom-q21", week: "Deney 10", isFinal: true, q: "Deney 10'da pinMode yönleri nasıl ayarlanmalıdır?", opts: ["trigPin INPUT, echoPin OUTPUT", "trigPin OUTPUT, echoPin INPUT", "İkisi de OUTPUT", "İkisi de INPUT"], ans: 1, exp: "TRIG sinyal gönderir (OUTPUT), ECHO yansıyan yankıyı okur (INPUT)." },
      { id: "gom-q22", week: "Deney 11", isFinal: true, q: "Deney 11 (Park Sensörü) kodunda engel 40 cm'den 10 cm'ye yaklaştığında duduk(olculendeger * 10) nasıl davranır?", opts: ["Bip sesi yavaşlar (400 ms'den 1000 ms'ye çıkar)", "Gecikme 400 ms'den 100 ms'ye düşer, bip-bip uyarısı hızlanır", "Ses tamamen kesilir", "Frekans 600 Hz'den 10 Hz'e düşer"], ans: 1, exp: "40×10=400 ms gecikme, 10×10=100 ms gecikme → engel yaklaştıkça aralık kısalır ve park sensörü daha hızlı öter!" },
      { id: "gom-q23", week: "Deney 11", isFinal: true, q: "Deney 11'deki mesafe(50, 0) fonksiyonu ölçülen değer 65 cm çıktığında ne döndürür?", opts: ["65", "50", "0 (sınır dışı kontrolü: mesafe >= maksimummesafe)", "-1"], ans: 2, exp: "if (mesafe >= maksimummesafe || mesafe <= minimummesafe) return 0; satırı sınır dışı ölçümleri 0 yapar." },
      { id: "gom-q24", week: "Deney 12", isFinal: true, q: "LiquidCrystal lcd(2, 3, 4, 5, 6, 7); tanımındaki 6 pin sırasıyla LCD'nin hangi pinlerine karşılık gelir?", opts: ["D0, D1, D2, D3, D4, D5", "RS, E, D4, D5, D6, D7", "VCC, GND, RS, E, TX, RX", "E, RS, D7, D6, D5, D4"], ans: 1, exp: "4-bit LCD bağlantısında sıra her zaman (RS, E, D4, D5, D6, D7)'dir." },
      { id: "gom-q25", week: "Deney 12", isFinal: true, q: "16×2 LCD'de 2. satırın 1. sütununa (en başına) 'dnyARDUINO' yazdırmak için önce hangi komut çağrılır?", opts: ["lcd.setCursor(1, 0);", "lcd.setCursor(0, 1);", "lcd.setCursor(2, 1);", "lcd.begin(0, 1);"], ans: 1, exp: "setCursor(sutun, satir) 0-tabanlıdır: sütun=0 (1. sütun), satir=1 (2. satır) → lcd.setCursor(0, 1)." },
      { id: "gom-q26", week: "Deney 12", isFinal: true, q: "Seri monitörden yeni gelen kısa bir yazıyı LCD'de eski yazının kalıntıları kalmadan göstermek için önce hangi metot çağrılır?", opts: ["lcd.reset();", "lcd.clear();", "lcd.delete();", "lcd.off();"], ans: 1, exp: "lcd.clear(); ekranı tamamen siler ve imleci (0, 0) noktasına döndürür." },

      // === 🎯 KÂĞIT HATA AVI (20 SORU · KİŞİSEL ZAYIF NOKTA TARAMASI · A:5 B:5 C:5 D:5) ===
      { id: "gom-q27", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "Modüler park sensöründe 'if (mesafeOlc < 12)' yazıldığında oluşan temel hata nedir?", opts: ["Fonksiyon çağrısında parantez () eksiktir; 'if (mesafeOlc() < 12)' yazılmalıdır", "Koşulda '<' yerine '=' kullanılmalıdır", "Fonksiyon adı yalnızca loop() içinde tanımlanabilir", "12 değeri tırnak içinde \"12\" yazılmalıdır"], ans: 0, exp: "Parantez olmadan 'mesafeOlc' fonksiyonu çağırmaz, sadece adını (adresini) ifade eder. Doğrusu: int cm = mesafeOlc(); if (cm < 12)." },
      { id: "gom-q28", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "DHT11 okuması için yazılan 'int chk = DHT11.read;' satırının doğru hâli hangisidir?", opts: ["int chk = DHT11.read();", "int chk = DHT11.read(DHT11PIN);", "int chk = DHT11.read(9600);", "float chk = DHT11.temperature();"], ans: 1, exp: "DHT11.read(pin) metodu hem parantez hem de sensörün bağlı olduğu pin argümanını zorunlu olarak ister." },
      { id: "gom-q29", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "'Servo kapi;' tanımlı bir projede 'kapi = 90;' satırı neden derleme hatası verir ve doğrusu nedir?", opts: ["Servo açısı 0–100 arasındadır; kapi = 45 yazılır", "pinMode(kapi, 90) yazılmalıdır", "Servo nesnesine sayı atanamaz; 'kapi.write(90);' metodu kullanılır", "digitalWrite(kapi, 90) kullanılmalıdır"], ans: 2, exp: "Servo motor açı komutu doğrudan '=' atamasıyla değil, Servo kütüphanesinin .write(aci) metoduyla gönderilir." },
      { id: "gom-q30", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "'#define DHT11 8;' ve 'dht11 DHT11;' satırları birlikte yazıldığında hangi İKİ hata birden oluşur?", opts: ["Pin 8 analog değildir ve dht11 büyük harfle yazılır", "Makro 2–7 arasında olmalıdır ve DHT11 iki kez okunmalıdır", "setup() içinde #define yeniden çağrılmalıdır", "Makro sonunda ';' olmamalı ve makro adı nesne adıyla çakışmamalı ('#define DHT11PIN 8')"], ans: 3, exp: "Önişlemci makrolarında noktalı virgül konmaz; ayrıca nesne adı 'DHT11' iken makroya da 'DHT11' dersen kod birbirini ezer." },
      { id: "gom-q31", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "LiquidCrystal lcd(2, 3, 4, 5, 6, 7); kullanan devrede DHT11 sensörü neden Pin 2'ye bağlanamaz?", opts: ["Pin 2 LCD'nin RS hattıyla çakışır; DHT11 için çakışmasız Pin 8 seçilir", "Pin 2 yalnızca Servo motorlar için ayrılmıştır", "DHT11 yalnızca A0–A5 analog pinlerinde çalışır", "Pin 2 çıkış (OUTPUT) desteklemez"], ans: 0, exp: "LCD zaten 2, 3, 4, 5, 6, 7 pinlerini işgal ettiği için DHT11 Pin 2'de olursa iki donanım da bozulur; doğrusu Pin 8'dir." },
      { id: "gom-q32", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "HC-SR04 tetik bloğunda 'digitalWrite(trigPin, LOW); delayMicroseconds(2); digitalWrite(trigPin, HIGH); delayMicroseconds(10);' sonrasında hangi satır unutulursa sensör doğru ölçüm yapamaz?", opts: ["delay(2000);", "digitalWrite(trigPin, LOW);", "digitalWrite(echoPin, LOW);", "Serial.begin(9600);"], ans: 1, exp: "10 µs yüksek (HIGH) darbenin kapanması için 5. satır olan 'digitalWrite(trigPin, LOW);' mutlaka yazılmalıdır." },
      { id: "gom-q33", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "HC-SR04 için 'int sure = pulseIn(echoPin, HIGH);' yazıp doğrudan 'if (sure < 15)' demek hangi iki hatayı içerir?", opts: ["pulseIn LOW olmalıdır ve sure string tutulmalıdır", "echoPin OUTPUT olmalı ve sure * 58.2 yapılmalıdır", "pulseIn mikrosaniye süre döndürür: taşmamak için 'long' tutulmalı ve 'sure / 58.2' ile cm'ye çevrilmelidir", "HC-SR04 mesafeyi analogRead() ile ölçer"], ans: 2, exp: "Uzun yankı süreleri 'int' sınırını aşabilir; ayrıca ham µs süreyi cm'ye çevirmeden 15 ile kıyaslamak tamamen yanlıştır." },
      { id: "gom-q34", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "Otomatik kapıda 'if (uzaklik < 15)' yerine 'if (uzaklik > 0 && uzaklik < 15)' yazılmasının nedeni nedir?", opts: ["Uzaklık her zaman negatif sayı döndürdüğü için", "Servo motor 0° açısını desteklemediği için", "Kapının 15 cm'den uzaktayken de açılması için", "Yankı gelmediğinde pulseIn 0 döndürür; '> 0' şartı boş yere kapının açılmasını önler"], ans: 3, exp: "Zaman aşımında veya geçersiz okumada uzaklık 0 çıkabilir; '> 0' alt sınırı sahte tetiklemeyi engeller." },
      { id: "gom-q35", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "12–25 cm sarı uyarı kademesini 'else if (cm < 25)' diye yazarsan tam 25 cm ölçüldüğünde ne olur?", opts: ["Yanlışlıkla 'else' (Yeşil / >25 cm) koluna düşer; sınır dâhil olması için 'cm <= 25' gerekir", "Program derlenmez ve hata verir", "Kırmızı ve Sarı LED aynı anda yanar", "Arduino otomatik resetlenir"], ans: 0, exp: "Sınır değerleri kâğıtta çok kontrol edilir: 12–25 cm (dâhil) için '<= 25' yazılmalıdır." },
      { id: "gom-q36", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "Modüler park sensöründeki 'int mesafeOlc()' fonksiyonunun sonunda 'return mesafeOlc / 58.2;' yazmak neden yanlıştır?", opts: ["58.2 yerine 29.2 çarpılmalıdır", "Fonksiyon adı değil, pulseIn sonucunu tutan süre değişkeni ('return sure / 58.2;') döndürülmelidir", "int fonksiyonu return kullanamaz", "return satırı setup() içinde olmalıdır"], ans: 1, exp: "Süre değişkeni yerine fonksiyonun kendi adını bölmek derleme/mantık hatası üretir; doğrusu 'return sure / 58.2;'." },
      { id: "gom-q37", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "Modüler Arduino kodunda 'int mesafeOlc()' ve 'void uyar(int cm)' fonksiyonları nereye yazılır ve loop() içinde nasıl bağlanır?", opts: ["setup() içine yazılır ve otomatik çalışır", "İkisi de loop() gövdesinin içinde iç içe tanımlanır", "loop() dışına tanımlanır; loop() içinde 'int cm = mesafeOlc(); uyar(cm);' ile çağrılır", "Yalnızca ayrı bir .h kütüphanesine yazılabilir"], ans: 2, exp: "C++'ta fonksiyonlar başka fonksiyonun (loop'un) içine tanımlanmaz; dışarıda tanımlanıp loop() içinden çağrılır." },
      { id: "gom-q38", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "setup() içinde LED pinini yanlışlıkla 'pinMode(ledYesil, INPUT);' olarak ayarlarsan ne olur?", opts: ["LED iki kat daha parlak yanar", "Sadece PWM pinlerinde sorun çıkar", "Hiçbir fark olmaz, Arduino kendi düzeltir", "LED pine çıkış veremez / çok sönük kalır; tüm LED ve düdük pinleri 'OUTPUT' olmalıdır"], ans: 3, exp: "Yön hatası sınavda doğrudan puan kırar: LED/buzzer/TRIG = OUTPUT, buton/anahtar/ECHO = INPUT." },
      { id: "gom-q39", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "Kâğıtta 'setup()' içinde 'Serial.begin(9600);' satırını veya 3 LED'in pinMode satırlarını atlarsan sonuç ne olur?", opts: ["Seri Monitörde çıktı görünmez ve OUTPUT yapılmayan LED'ler sağlıklı yanmaz", "loop() çalışmaya başlamadan kart kendini kapatır", "delay() komutları tersine çalışır", "Arduino otomatik 9600 baud açar"], ans: 0, exp: "Kurulum bölümünde her kullanılan donanımın pin yönü ve Seri Monitör başlatması eksiksiz yazılmalıdır." },
      { id: "gom-q40", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "'LiquidCrystal Lcd(2, 3, 4, 5, 6, 7);' yazıp setup() içinde 'lcd.begin(16, 2);' çağırmak neden derlenmez?", opts: ["begin(2, 16) olarak yazılmalıdır", "C++ büyük/küçük harfe duyarlıdır; 'Lcd' ile 'lcd' farklı tanımlayıcılardır", "LiquidCrystal nesne adı mutlaka 'ekran' olmalıdır", "lcd.begin() loop() içinde yazılmalıdır"], ans: 1, exp: "Case-sensitivity kuralı gereği nesne nasıl tanımlandıysa (tercihen küçük harfle 'lcd') her yerde birebir aynı yazılmalıdır." },
      { id: "gom-q41", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "Değişken adını 'kapı' veya 'mesefaOlc' yazmak ve 16×2 LCD'ye '\"YÜKSEK SICAKLIK!\"' basmak neye yol açar?", opts: ["Hepsi sorunsuz çalışır, sadece uyarı çıkar", "LCD satırı otomatik küçültür", "Tanımlayıcıda Türkçe karakter ('ı') ve harf hatası derlemeyi bozar; LCD'de 'Ü' bozuk görünür ('YUKSEK SICAKLIK!' yazılır)", "Türkçe karakter yalnızca const int içinde yasaktır"], ans: 2, exp: "Hem değişken/fonksiyon adlarında hem de standart 16×2 LCD metinlerinde daima İngilizce/ASCII karakter kullan." },
      { id: "gom-q42", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "DHT11 sıcaklığını 'long t = (float)DHT11.temperature;' şeklinde tutmak neden hatalıdır ve doğrusu nedir?", opts: ["DHT11.temperature metin (String) döndürür", "Sıcaklık yalnızca byte tipinde tutulabilir", "DHT11.temperature bir fonksiyondur, () gerekir", "'long' tam sayı tipidir, ondalık kısmı atar; doğrusu 'float t = (float)DHT11.temperature;'"], ans: 3, exp: "Ondalık (küsurat) bilgisini kaybetmemek için sağdaki '(float)' dönüşümüyle sol taraftaki değişken tipi ('float') eşleşmelidir." },
      { id: "gom-q43", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "DHT11 okuma döngüsünün sonuna 2 saniye beklemek amacıyla 'delay(200);' yazılırsa ne yanlış olur?", opts: ["delay() milisaniye alır; 200 yalnızca 0.2 saniyedir — 2 saniye için 'delay(2000);' gerekir", "delay() saniye alır; 200 üç dakikadan fazla bekletir", "DHT11 için 200 µs (delayMicroseconds) gerekir", "Hiçbir fark yoktur, DHT11 kendi 2 saniye bekler"], ans: 0, exp: "Bir sıfır eksik yazmak süreyi 10 kat küçültür: 1 sn = 1000 ms, 2 sn = 2000 ms!" },
      { id: "gom-q44", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "Seri Monitörde \"Sicaklik: 26.00\" biçiminde etiket + değer yazdırmanın DOĞRU yolu hangisidir?", opts: ["Serial.write(\"Sicaklik: \" + t);", "Serial.print(\"Sicaklik: \"); Serial.println(t);", "Serial.print(\"Sicaklik: \", t);", "Serial.begin(\"Sicaklik: \", t);"], ans: 1, exp: "Arduino C++'ta etiket ve değişken ayrı çağrılarla yazılır: önce Serial.print(etiket), sonra Serial.println(deger)." },
      { id: "gom-q45", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "Park sensöründe kesikli bip-bip üretmek için 'tone(dudukPin, 900);' satırının hemen arkasına hangi 3 satır gelmelidir?", opts: ["noTone(dudukPin); analogWrite(dudukPin, 0); delay(120);", "delay(120); pinMode(dudukPin, INPUT); delay(120);", "delay(120); noTone(dudukPin); delay(120);", "tone(dudukPin, 0); Serial.flush(); delay(120);"], ans: 2, exp: "Bip süresi kadar delay → sesi kes (noTone) → susma süresi kadar delay; yoksa ses kesilmez veya duyulmaz." },
      { id: "gom-q46", week: "🎯 Kâğıt Hata Avı", isFinal: true, isCritical: true, q: "Akıllı Serada (D15) 'sicaklik >= 28' (Fan) ile 'nem < 40' (Sulama) koşullarını neden 'else if' ile birleştirmemeliyiz ve 'else' kollarına ne yazmalıyız?", opts: ["else if derleme hatası verir; else kolları boş bırakılır", "İki sensör aynı anda okunamadığı için önce delay konmalıdır", "Sulama sadece sıcaklık düşükken çalışmalıdır", "İkisi aynı anda aktif olabilsin diye iki bağımsız 'if' gerekir; her 'else' kolunda ilgili LED 'LOW' yapılmalıdır"], ans: 3, exp: "Hem sıcak hem kuru bir serada else if ikinci koşulu atlar; else kolları da normale dönünce LED'i söndürür." }
    ],

    codeLab: [
      {
        id: "gom-cl1", week: "Deney 4", isFinal: false, type: "Boşluk Doldurma",
        prompt: "dnyBOT gözlerinin rengini belirledikten sonra fiziksel olarak LED'leri yakmak için eksik metodu yaz:",
        code: `pixels.setPixelColor(0, pixels.Color(0, 255, 0));\npixels.setPixelColor(1, pixels.Color(255, 0, 0));\npixels.____();`,
        placeholder: "Metot adı",
        answers: ["show", "show()"],
        hint: "Türkçesi 'göster' olan 4 harfli metot.",
        explain: "setPixelColor sadece RAM tamponunu günceller; pixels.show() komutu LED'lere veriyi aktarır."
      },
      {
        id: "gom-cl2", week: "Deney 7", isFinal: true, type: "Boşluk Doldurma",
        prompt: "A0'dan okunan 0–1023 arası potansiyometre değerini PWM LED parlaklık aralığına (0–255) çeviren fonksiyonu tamamla:",
        code: `potdeger = analogRead(potPin);\npotdeger = ____(potdeger, 0, 1023, 0, 255);\nanalogWrite(LED1, potdeger);`,
        placeholder: "3 harfli fonksiyon",
        answers: ["map"],
        hint: "Aralık eşleme/haritalama fonksiyonu (3 harf).",
        explain: "map(x, in_min, in_max, out_min, out_max) 10-bit analog girdiyi 8-bit PWM'e oranlar."
      },
      {
        id: "gom-cl3", week: "Deney 8", isFinal: true, type: "Boşluk Doldurma",
        prompt: "Servo motorun pin 2'ye bağlı olduğunu setup() içinde bildiren Servo metodunu yaz:",
        code: `#include <Servo.h>\nServo myservo;\nvoid setup() {\n  myservo.____(2);\n}`,
        placeholder: "Metot adı",
        answers: ["attach", "attach()"],
        hint: "Bağlamak / iliştirmek anlamındaki İngilizce fiil (a...).",
        explain: "Servo.h kütüphanesinde pin ataması pinMode ile değil myservo.attach(pin) ile yapılır."
      },
      {
        id: "gom-cl4", week: "Deney 10", isFinal: true, type: "Çıktı Tahmini",
        prompt: "HC-SR04 sensöründe pulseIn(echoPin, HIGH) sonucu 1168 µs döndüyse (sure / 2) / 29.2 kaç cm hesaplar?",
        code: `long sure = 1168;\nlong uzaklik = (sure / 2) / 29.2;\nSerial.println(uzaklik);`,
        placeholder: "Sayısal sonuç (cm)",
        answers: ["20", "20 cm"],
        hint: "Önce 1168'i 2'ye böl (584), sonra 29.2'ye böl!",
        explain: "1168 / 2 = 584 µs; 584 / 29.2 = 20 cm."
      },
      {
        id: "gom-cl5", week: "Deney 11", isFinal: true, type: "Boşluk Doldurma",
        prompt: "Park sensöründe 600 Hz bip sesini susturup aralıklı ötmesini sağlayan Arduino fonksiyonunu yaz:",
        code: `tone(dudukPin, 600);\ndelay(gecikme);\n____(dudukPin);\ndelay(gecikme);`,
        placeholder: "Fonksiyon adı",
        answers: ["notone", "notone()"],
        hint: "tone() fonksiyonunun olumsuzu: no...",
        explain: "noTone(pin) süresiz başlatılan kare dalga sesini keser; yazılmazsa düdük kesintisiz öter."
      },
      {
        id: "gom-cl6", week: "Deney 12", isFinal: true, type: "Boşluk Doldurma",
        prompt: "16×2 LCD ekranın 2. satırının EN BAŞINA (ilk sütuna) geçmek için setCursor parametrelerini (virgülle) yaz:",
        code: `lcd.begin(16, 2);\nlcd.setCursor(____);\nlcd.print("dnyARDUINO");`,
        placeholder: "ör: 0, 0",
        answers: ["0, 1", "0,1"],
        hint: "Önce sütun (0), sonra satır (1)!",
        explain: "LCD 0-tabanlıdır ve sıra (sütun, satır) şeklindedir → 2. satır başı (0, 1)."
      }
    ],

    tryIt: [
      {
        id: "gom-try1", week: "Deney 6", isFinal: false, difficulty: "Sınav Tipi", points: "20 Puan",
        title: "Seri Monitörden Eşik Değer Alan Akıllı Bahçe Lambası (LDR)",
        scenario: "A0 pinindeki LDR sensöründen ışığı oku. Ortam karanlıksa (esik altı) pin 8'deki Kırmızı LED yansın ve pin 9'daki Sarı LED sönsün; aydınlıksa tam tersi olsun. Kullanıcı Seri Monitörden yeni bir eşik tam sayısı gönderirse esik güncellensin.",
        context: "Pinler: LDR=A0, Kırmızı=8, Sarı=9 · Baud: 9600 · Başlangıç eşiği: 500",
        requirements: [
          "setup() içinde Serial.begin(9600) ve pin 8, 9 için OUTPUT tanımla.",
          "loop() başında if (Serial.available() > 0) ile Serial.parseInt() okuyup esik değişkenini güncelle.",
          "analogRead(A0) ile ışık değerini oku.",
          "if (isik < esik) ise pin 8 HIGH / pin 9 LOW, else durumunda pin 8 LOW / pin 9 HIGH yap."
        ],
        starter: "int esik = 500;\n\nvoid setup() {\n  // Seri port ve pinMode\n}\n\nvoid loop() {\n  // Seri okuma + analogRead + if/else\n}",
        checks: [
          { label: "Serial.begin(9600) başlatma", pattern: "Serial\\.begin\\s*\\(\\s*9600\\s*\\)" },
          { label: "pin 8 ve 9 OUTPUT tanımı", pattern: "pinMode\\s*\\([^,]+,\\s*OUTPUT\\s*\\)" },
          { label: "Serial.available() ile veri kontrolü", pattern: "Serial\\.available\\s*\\(\\s*\\)" },
          { label: "Serial.parseInt() ile eşik okuma", pattern: "Serial\\.parseInt\\s*\\(\\s*\\)" },
          { label: "analogRead(...) ile LDR okuma", pattern: "analogRead\\s*\\(" },
          { label: "digitalWrite(...) ile LED kontrolü", pattern: "digitalWrite\\s*\\([\\s\\S]*HIGH[\\s\\S]*LOW" }
        ],
        hint: "if (Serial.available() > 0) { int g = Serial.parseInt(); if (g > 0) esik = g; } kalıbı hem Deney 6 hem Deney 7 hem Deney 8'de işine yarar!",
        solution: `int esik = 500;

void setup() {
  Serial.begin(9600);
  pinMode(8, OUTPUT);
  pinMode(9, OUTPUT);
}

void loop() {
  if (Serial.available() > 0) {
    int yeni = Serial.parseInt();
    if (yeni > 0) esik = yeni;
  }
  int isik = analogRead(A0);
  if (isik < esik) {
    digitalWrite(8, HIGH);
    digitalWrite(9, LOW);
  } else {
    digitalWrite(8, LOW);
    digitalWrite(9, HIGH);
  }
  delay(200);
}`
      },
      {
        id: "gom-try2", week: "Deney 7", isFinal: true, difficulty: "Sınav Tipi", points: "20 Puan",
        title: "POT ile PWM Parlaklık + Düşük Seviye Yanıp Sönme Uyarısı",
        scenario: "A0'daki potansiyometreyi okuyup 0–255 PWM aralığına çevir. Değer 100 ve üstüyse pin 10'daki LED'i analogWrite ile o parlaklıkta yak; 100'den küçükse LED 100 ms aralıkla yanıp sönsün.",
        context: "Pinler: POT=A0, LED=10 (~PWM) · Eşik: 100",
        requirements: [
          "setup() içinde pin 10'u OUTPUT yap ve Serial.begin(9600) başlat.",
          "analogRead(A0) sonucunu map(..., 0, 1023, 0, 255) ile dönüştür.",
          "if (parlaklik < 100) ise digitalWrite HIGH/LOW ve delay(100) ile yanıp söndür.",
          "else bloğunda analogWrite(10, parlaklik) ile kademeli parlaklık ver."
        ],
        starter: "const int LED = 10;\nconst int POT = A0;\n\nvoid setup() {\n  // ...\n}\n\nvoid loop() {\n  // ...\n}",
        checks: [
          { label: "analogRead(...) okuma", pattern: "analogRead\\s*\\(" },
          { label: "map(..., 0, 1023, 0, 255) oranlama", pattern: "map\\s*\\([^,]+,\\s*0\\s*,\\s*1023\\s*,\\s*0\\s*,\\s*255\\s*\\)" },
          { label: "< 100 koşulunda delay(100) yanıp sönme", pattern: "<\\s*100[\\s\\S]*delay\\s*\\(\\s*100\\s*\\)" },
          { label: "else içinde analogWrite(...) PWM çıkışı", pattern: "analogWrite\\s*\\(" }
        ],
        hint: "map(deger, 0, 1023, 0, 255) sonrası if (deger < 100) blink, else analogWrite(LED, deger);",
        solution: `const int LED = 10;
const int POT = A0;

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int val = analogRead(POT);
  int parlaklik = map(val, 0, 1023, 0, 255);
  Serial.println(parlaklik);

  if (parlaklik < 100) {
    digitalWrite(LED, HIGH); delay(100);
    digitalWrite(LED, LOW);  delay(100);
  } else {
    analogWrite(LED, parlaklik);
    delay(100);
  }
}`
      },
      {
        id: "gom-try3", week: "Deney 8", isFinal: true, difficulty: "Sınav Tipi", points: "20 Puan",
        title: "Güvenlik Bariyeri: POT ile 30°–120° Sınırlı Servo + Seri Monitör",
        scenario: "Pin 2'deki servo motorun açısını A0'daki potansiyometre ile kontrol et. Motor fiziksel olarak zarar görmesin diye açı asla 30° altına inmesin ve 120° üstüne çıkmasın; mevcut açıyı seri monitörde göster.",
        context: "Kütüphane: <Servo.h> · Pinler: Servo=2, POT=A0",
        requirements: [
          "#include <Servo.h> ekle ve global Servo nesnesi tanımla.",
          "setup() içinde attach(2) ve Serial.begin(9600) çağır.",
          "analogRead(A0) değerini map(..., 0, 1023, 30, 120) ile 30°–120° aralığına çevir.",
          "write(aci), Serial.println(aci) ve delay(15) çağır."
        ],
        starter: "#include <Servo.h>\n// Servo nesnesi, setup ve loop\n",
        checks: [
          { label: "#include <Servo.h>", pattern: "#include\\s*<Servo\\.h>" },
          { label: "Servo nesnesi + attach(2)", pattern: "Servo\\s+\\w+[\\s\\S]*\\.attach\\s*\\(\\s*2\\s*\\)" },
          { label: "map(..., 0, 1023, 30, 120) açı sınırı", pattern: "map\\s*\\([^,]+,\\s*0\\s*,\\s*1023\\s*,\\s*30\\s*,\\s*120\\s*\\)" },
          { label: ".write(...) ile servo sürüşü", pattern: "\\.write\\s*\\(" },
          { label: "Serial.println(...) ile açı çıktısı", pattern: "Serial\\.println\\s*\\(" }
        ],
        hint: "map()'in son iki parametresini 30, 120 vermek açıyı doğal olarak 30°–120° arasına kilitler!",
        solution: `#include <Servo.h>
Servo myservo;

void setup() {
  myservo.attach(2);
  Serial.begin(9600);
}

void loop() {
  int okunan = analogRead(A0);
  int aci = map(okunan, 0, 1023, 30, 120);
  myservo.write(aci);
  Serial.println(aci);
  delay(15);
}`
      },
      {
        id: "gom-try4", week: "Deney 9", isFinal: true, difficulty: "Orta", points: "15 Puan",
        title: "Sera Alarmı: DHT11 Sıcaklık > 30°C veya Nem > %70 Düdük",
        scenario: "Pin 2'deki DHT11 sensöründen 2 saniyede bir sıcaklık ve nemi oku. Sıcaklık 30°C'yi VEYA nem %70'i aşarsa pin 10'daki düdüğü 600 Hz ile öttür, normalse noTone ile sustur.",
        context: "Kütüphane: <dht11.h> · Pinler: DHT11=2, Düdük=10",
        requirements: [
          "#include <dht11.h> ve dht11 DHT11; nesnesini tanımla.",
          "loop() içinde DHT11.read(2) ile güncel ölçüm al.",
          "if (DHT11.temperature > 30 || DHT11.humidity > 70) koşulunda tone(10, 600), else'te noTone(10) çağır.",
          "Sensör kararlılığı için sona delay(2000); ekle."
        ],
        starter: "#include <dht11.h>\ndht11 DHT11;\n\nvoid setup() {\n  // ...\n}\n\nvoid loop() {\n  // ...\n}",
        checks: [
          { label: "#include <dht11.h>", pattern: "#include\\s*<dht11\\.h>" },
          { label: "DHT11.read(...) çağrısı", pattern: "DHT11\\.read\\s*\\(" },
          { label: "temperature > 30 || humidity > 70 koşulu", pattern: "temperature\\s*>\\s*30[\\s\\S]*\\|\\|[\\s\\S]*humidity\\s*>\\s*70|humidity\\s*>\\s*70[\\s\\S]*\\|\\|[\\s\\S]*temperature\\s*>\\s*30" },
          { label: "tone(...) ve noTone(...) kullanımı", pattern: "tone\\s*\\([\\s\\S]*noTone\\s*\\(" },
          { label: "delay(2000) sensör gecikmesi", pattern: "delay\\s*\\(\\s*2000\\s*\\)" }
        ],
        hint: "Her turda önce DHT11.read(2) çağırmayı ve 2 saniye (2000 ms) beklemeyi unutma!",
        solution: `#include <dht11.h>
#define DHT11PIN 2
dht11 DHT11;
const int dudukPin = 10;

void setup() {
  Serial.begin(9600);
  pinMode(dudukPin, OUTPUT);
}

void loop() {
  DHT11.read(DHT11PIN);
  Serial.println((float)DHT11.temperature, 2);
  Serial.println((float)DHT11.humidity, 2);
  if (DHT11.temperature > 30 || DHT11.humidity > 70) {
    tone(dudukPin, 600);
  } else {
    noTone(dudukPin);
  }
  delay(2000);
}`
      },
      {
        id: "gom-try5", week: "Deney 10–11", isFinal: true, difficulty: "Zor", points: "25 Puan",
        title: "HC-SR04 Tam Mesafe Ölçümü + 3 LED Park Uyarısı",
        scenario: "TRIG=11, ECHO=12 pinlerine bağlı HC-SR04 ile mesafeyi cm cinsinden hesapla. Mesafe 10 cm'den küçükse pin 4 (Kırmızı), 10–20 cm arasındaysa pin 5 (Sarı), 21 cm ve üstüyse pin 6 (Yeşil) LED yansın.",
        context: "Tetikleme: 2µs LOW → 10µs HIGH → LOW · Formül: (sure / 2) / 29.2 veya sure / 58.2",
        requirements: [
          "setup() içinde trigPin=OUTPUT, echoPin=INPUT ve 3 LED pinini OUTPUT yap.",
          "delayMicroseconds(10) ile TRIG darbesini üret.",
          "pulseIn(echoPin, HIGH) ile süreyi ölç ve 29.2 veya 58.2 formülüyle cm hesapla.",
          "if (< 10) / else if (<= 20) / else ile her durumda yalnız 1 LED'i HIGH, diğerlerini LOW yap."
        ],
        starter: "const int trigPin = 11;\nconst int echoPin = 12;\n// LED pinleri: 4, 5, 6\n\nvoid setup() {\n  // ...\n}\n\nvoid loop() {\n  // ...\n}",
        checks: [
          { label: "trigPin OUTPUT ve echoPin INPUT", pattern: "pinMode\\s*\\([^,]+,\\s*OUTPUT\\s*\\)[\\s\\S]*pinMode\\s*\\([^,]+,\\s*INPUT\\s*\\)" },
          { label: "delayMicroseconds(10) TRIG darbesi", pattern: "delayMicroseconds\\s*\\(\\s*10\\s*\\)" },
          { label: "pulseIn(..., HIGH) yankı süresi", pattern: "pulseIn\\s*\\([^,]+,\\s*HIGH\\s*\\)" },
          { label: "Doğru ses hızı formülü (29.2 veya 58.2)", pattern: "(29\\.2|58\\.2)" },
          { label: "< 10 ve <= 20 üçlü LED kademesi", pattern: "<\\s*10[\\s\\S]*20" }
        ],
        hint: "TRIG: LOW(2µs) → HIGH(10µs) → LOW; sonra sure = pulseIn(echoPin, HIGH); cm = sure / 58.2;",
        solution: `const int trigPin = 11;
const int echoPin = 12;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(4, OUTPUT); pinMode(5, OUTPUT); pinMode(6, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(trigPin, LOW);  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  long sure = pulseIn(echoPin, HIGH);
  long cm = (sure / 2) / 29.2;

  if (cm < 10) {
    digitalWrite(4, HIGH); digitalWrite(5, LOW);  digitalWrite(6, LOW);
  } else if (cm <= 20) {
    digitalWrite(4, LOW);  digitalWrite(5, HIGH); digitalWrite(6, LOW);
  } else {
    digitalWrite(4, LOW);  digitalWrite(5, LOW);  digitalWrite(6, HIGH);
  }
  delay(200);
}`
      },
      {
        id: "gom-try6", week: "Deney 12", isFinal: true, difficulty: "Sınav Tipi", points: "20 Puan",
        title: "16×2 LCD İki Satır + Seri Monitörden Canlı Mesaj Panosu",
        scenario: "Pinler (2,3,4,5,6,7) ile 16×2 LCD ekranı başlat. İlk açılışta 1. satıra adını, 2. satıra soyadını yaz. loop() içinde Seri Monitörden yeni bir metin geldiğinde ekranı temizleyip gelen metni 1. satıra yazdır.",
        context: "Kütüphane: <LiquidCrystal.h> · Sıra: (RS=2, E=3, D4=4, D5=5, D6=6, D7=7)",
        requirements: [
          "#include <LiquidCrystal.h> ve LiquidCrystal lcd(2, 3, 4, 5, 6, 7); tanımla.",
          "setup() içinde lcd.begin(16, 2) ve Serial.begin(9600) çağır.",
          "lcd.setCursor(0, 0) ile 1. satıra, lcd.setCursor(0, 1) ile 2. satıra yaz.",
          "loop() içinde Serial.available() > 0 iken Serial.readString(), lcd.clear() ve lcd.print() kullan."
        ],
        starter: "#include <LiquidCrystal.h>\n// lcd nesnesi, setup ve loop\n",
        checks: [
          { label: "LiquidCrystal lcd(2, 3, 4, 5, 6, 7)", pattern: "LiquidCrystal\\s+\\w+\\s*\\(\\s*2\\s*,\\s*3\\s*,\\s*4\\s*,\\s*5\\s*,\\s*6\\s*,\\s*7\\s*\\)" },
          { label: "lcd.begin(16, 2)", pattern: "\\.begin\\s*\\(\\s*16\\s*,\\s*2\\s*\\)" },
          { label: "2. satır için setCursor(0, 1)", pattern: "\\.setCursor\\s*\\(\\s*0\\s*,\\s*1\\s*\\)" },
          { label: "Serial.available() + Serial.readString()", pattern: "Serial\\.available\\s*\\(\\s*\\)[\\s\\S]*Serial\\.readString\\s*\\(\\s*\\)" },
          { label: "Yeni yazı öncesi lcd.clear()", pattern: "\\.clear\\s*\\(\\s*\\)" }
        ],
        hint: "setCursor(sutun, satir) → 1. satır (0, 0), 2. satır (0, 1). Yeni mesaj gelince lcd.clear() yapmayı unutma!",
        solution: `#include <LiquidCrystal.h>
LiquidCrystal lcd(2, 3, 4, 5, 6, 7);

void setup() {
  lcd.begin(16, 2);
  Serial.begin(9600);
  lcd.setCursor(0, 0); lcd.print("COMU BP-2");
  lcd.setCursor(0, 1); lcd.print("dnyARDUINO");
}

void loop() {
  if (Serial.available() > 0) {
    String yazi = Serial.readString();
    lcd.clear();
    lcd.setCursor(0, 0);
    lcd.print(yazi);
  }
}`
      }
    ],

    flashcards: [
      { id: "gom-f1", week: "Deney 1", isFinal: false, front: "void setup() ile void loop() arasındaki temel fark?", back: "setup() güç gelince/reset'te YALNIZ 1 kez çalışır; loop() güç kesilene kadar sonsuz döngüde tekrarlar." },
      { id: "gom-f2", week: "Deney 2", isFinal: false, front: "pinMode(), digitalRead(), digitalWrite() ne iş yapar?", back: "pinMode yön seçer (INPUT/OUTPUT); digitalRead HIGH/LOW okur; digitalWrite 5V/0V çıkış verir." },
      { id: "gom-f3", week: "Deney 3", isFinal: false, front: "#define Do 131 sonuna neden ';' konmaz?", back: "Önişlemci metin değiştirir; ';' konursa kod içine '131;' diye girip derleme hatası üretir." },
      { id: "gom-f4", week: "Deney 3", isFinal: false, front: "tone(pin, hz, ms) sonrası neden delay(ms) yazılır?", back: "tone() kodu durdurmadan arka planda çalar; delay() olmazsa sonraki nota anında üstüne biner." },
      { id: "gom-f5", week: "Deney 4", isFinal: false, front: "Adafruit_NeoPixel(2, 2, ...) içindeki ilk iki '2' nedir?", back: "1. sayı LED adedi (2 göz), 2. sayı veri pinidir (pin 2)." },
      { id: "gom-f6", week: "Deney 4", isFinal: false, front: "NeoPixel rengi atanıp pixels.show() unutulursa ne olur?", back: "Kod derlenir ama LED'ler hiç yanmaz / renk değişmez; show() belleği LED'e basar." },
      { id: "gom-f7", week: "Deney 5", isFinal: false, front: "dnyARDUINO B1–B4 butonlarına basınca digitalRead ne döner?", back: "LOW döner (Active-LOW / pull-up bağlantı)." },
      { id: "gom-f8", week: "Deney 6", isFinal: false, front: "analogRead(A0) hangi aralıkta sayı verir?", back: "0 – 1023 (Arduino Uno ADC'si 10-bit = 1024 kademe)." },
      { id: "gom-f9", week: "Deney 7", isFinal: true, front: "analogWrite() aralığı ve Arduino Uno PWM pinleri?", back: "0 – 255 (8-bit PWM). Sadece '~' işaretli 6 pin: 3, 5, 6, 9, 10, 11." },
      { id: "gom-f10", week: "Deney 7", isFinal: true, front: "map(x, 0, 1023, 0, 255) ne yapar?", back: "0–1023 analog girdiyi doğrusal oranlayarak 0–255 PWM aralığına çevirir." },
      { id: "gom-f11", week: "Deney 8", isFinal: true, front: "Servo motor kütüphanesi, pin bağlama ve açı yazma komutları?", back: "#include <Servo.h> · myservo.attach(2); · myservo.write(0..180);" },
      { id: "gom-f12", week: "Deney 9", isFinal: true, front: "DHT11 okumadan önce zorunlu satır ve minimum bekleme süresi?", back: "DHT11.read(DHT11PIN); çağrılır, döngü sonunda delay(2000); (2 sn) beklenir." },
      { id: "gom-f13", week: "Deney 10", isFinal: true, front: "HC-SR04 TRIG/ECHO pin yönleri ve tetik darbesi?", back: "TRIG=OUTPUT, ECHO=INPUT · 2µs LOW → 10µs HIGH → LOW." },
      { id: "gom-f14", week: "Deney 10–11", isFinal: true, front: "HC-SR04 mesafe formülü (neden /2 veya /58.2)?", back: "uzaklik = (sure / 2) / 29.2 = sure / 58.2 (ses gidip geri döndüğü için 2'ye bölünür!)." },
      { id: "gom-f15", week: "Deney 12", isFinal: true, front: "LiquidCrystal lcd(2,3,4,5,6,7) pin sırası ve setCursor sırası?", back: "Pin sırası: RS, E, D4, D5, D6, D7. setCursor(sutun, satir) — 2. satır başı (0, 1)!" },
      { id: "gom-f16", week: "Genel", isFinal: true, front: "Seri monitörden tam sayı veya metin nasıl okunur?", back: "if (Serial.available() > 0) içinde tam sayı için Serial.parseInt(), metin için Serial.readString()." }
    ],

    cheatSheets: [
      {
        title: "12 Deneyin Tam Pin, Kütüphane ve Fonksiyon Haritası (dnyARDUINO v4)",
        rows: [
          ["Deney 1 · LED & Trafik", "Pin 2 (Blink) · Pin 4,5,6 (Kırmızı/Sarı/Yeşil) · pinMode / digitalWrite / delay(ms)"],
          ["Deney 2 · Anahtar A1", "7—LED1, 2—A1 · pinMode(A1, INPUT) · digitalRead(A1) == HIGH · Serial.begin(9600)"],
          ["Deney 3 · Düdük", "10—Düdük · #define Do 131..Do2 262 (noktalı virgülsüz!) · tone(pin, Hz, ms) + delay(ms)"],
          ["Deney 4 · RGB dnyBOT", "2—dnyBOT · <Adafruit_NeoPixel.h> · begin() · setBrightness() · setPixelColor(0|1, Color(R,G,B)) · show()!"],
          ["Deney 5 · Buton + RGB", "6—B1, 5—B2, 4—B3, 3—B4, 2—dnyBOT · Basılınca LOW (Active-LOW)! Çift buton && en üste!"],
          ["Deney 6 · LDR Işık", "8—LED1, A0—IŞIK · analogRead(A0) (0–1023) · isikDeger < 500 → karanlıkta yak"],
          ["Deney 7 · POT + PWM", "10(~)—LED1, A0—POT · map(pot, 0, 1023, 0, 255) · analogWrite(10, val) (PWM: 3,5,6,9,10,11)"],
          ["Deney 8 · Servo Motor", "2—Servo1, A0—POT · <Servo.h> · myservo.attach(2) · map(0..1023 → 0..180 / 30..120) · write()"],
          ["Deney 9 · DHT11", "2—DHT11 · <dht11.h> · DHT11.read(2) · (float)DHT11.temperature / humidity · delay(2000)"],
          ["Deney 10 · HC-SR04", "11—TRIG(OUT), 12—ECHO(IN) · 10µs HIGH darbe · sure=pulseIn(12,HIGH) · (sure/2)/29.2"],
          ["Deney 11 · Park Sensörü", "3—TRIG, 4—ECHO, 5—DÜDÜK · sure/58.2 · mesafe(50,0) + duduk(cm*10) · tone() + noTone()"],
          ["Deney 12 · 16×2 LCD", "2—RS, 3—E, 4..7—D4..D7 · <LiquidCrystal.h> · begin(16,2) · setCursor(sutun,satir) · clear()"]
        ]
      },
      {
        title: "Sınavda Garanti Çıkan Aralıklar, Formüller & Seri Monitör Kalıpları",
        rows: [
          ["analogRead(A0..A5)", "0 – 1023 (10-bit ADC · LDR, Potansiyometre)"],
          ["analogWrite(PWM)", "0 – 255 (8-bit PWM · Sadece ~ pinleri: 3, 5, 6, 9, 10, 11)"],
          ["Servo Açısı", "0° – 180° (myservo.write(aci) · 30–120 sınır için map(..., 30, 120))"],
          ["HC-SR04 Formülü", "uzaklik = (sure / 2) / 29.2  VEYA  uzaklik = sure / 58.2  (1 cm ≈ 29.2 µs)"],
          ["Seri Monitörden Sayı", "if (Serial.available() > 0) { int x = Serial.parseInt(); }  (Baud: 9600)"],
          ["Seri Monitörden Metin", "if (Serial.available() > 0) { String s = Serial.readString(); lcd.clear(); lcd.print(s); }"],
          ["LCD İmleç Tuzağı", "lcd.setCursor(sutun, satir) → 1. satır (0, 0) · 2. satır (0, 1) (ÖNCE sütun!)"]
        ]
      }
    ]
  },

  deepNotes: {
    "gom-d1": {
      intro: "Gömülü sistemlerin 'Merhaba Dünya'sı LED yakmaktır. dnyARDUINO v4 kartında tüm bileşenler tek gövdede toplanmıştır; tek yapmamız gereken Arduino Uno pininden ilgili bileşene jumper kablo çekip doğru setup/loop kodunu yazmaktır.",
      sections: [
        { title: "1. Arduino Programının İskeleti: setup() vs loop()", text: "Her Arduino programında iki ana fonksiyon zorunludur: void setup() kart ilk açıldığında (veya Reset tuşuna basıldığında) yalnız 1 KEZ çalışır; pin yönleri (INPUT/OUTPUT) ve seri haberleşme burada kurulur. void loop() ise elektrik kesilene kadar sonsuz bir döngüde baştan sona sürekli çalışır." },
        { title: "2. Trafik Lambası ve Polis Işığı Mantığı", text: "digitalWrite(4, HIGH) 4 numaralı pinden +5V vererek LED1'i yakar; LOW ise 0V verip söndürür. Trafik lambasında 3 LED (4=Kırmızı, 5=Sarı, 6=Yeşil) aynı anda yönetilir: bir LED yanarken diğer ikisi mutlaka LOW yapılmalıdır. Föydeki ek görevde (Polis Işığı) Kırmızı ve Mavi LED kısa sürelerle (ör. 200 ms) sırayla yakılıp söndürülür." }
      ],
      codeWalkthrough: [
        "pinMode(4, OUTPUT); → 4 numaralı pini çıkış (akım verecek) olarak ayarlar.",
        "digitalWrite(4, HIGH); delay(5000); → Kırmızı LED'i 5 saniye (5000 ms) yakık tutar.",
        "digitalWrite(4, LOW); digitalWrite(5, HIGH); delay(1000); → Kırmızıyı söndürüp Sarıyı 1 sn yakar."
      ],
      examAngles: ["setup() ve loop() çalışma farkı.", "Verilen sürelere göre (ör. 600 ms yanık / 300 ms sönük veya Polis Işığı) LED kodu yazma.", "Trafik lambasında önceki LED'i LOW yapmayı unutma tuzağı."]
    },
    "gom-d2": {
      intro: "Deney 1'de kart sadece dışarıya sinyal gönderdi (OUTPUT). Deney 2'de artık dış dünyadan bilgi OKUYORUZ (INPUT): A1 anahtarının konumunu okuyup buna göre LED yakıyor ve durumu bilgisayardaki Seri Monitöre yolluyoruz.",
      sections: [
        { title: "1. Dijital Giriş (INPUT) ve digitalRead()", text: "pinMode(Anahtar1, INPUT) ile 2 nolu pin okuma moduna alınır. digitalRead(Anahtar1) o pinde +5V varsa HIGH (1), 0V varsa LOW (0) döndürür. Föyün 2. görevinde 'anahtar açıkken sönsün, kapalıyken yansın' istenirse if koşulu == LOW yapılır veya HIGH/LOW yer değiştirilir." },
        { title: "2. Seri Haberleşme (Serial.begin(9600))", text: "Arduino'nun içindeki değişkenleri bilgisayardan görmek için setup() içine Serial.begin(9600); yazılır (9600 saniyedeki bit hızı — Baud rate). loop() içinde Serial.println(anahtarDurumu); ile değer her satıra basılır." }
      ],
      codeWalkthrough: [
        "const int Anahtar1 = 2; → Değişmeyecek pin numarasını sabit adla tanımlar.",
        "anahtarDurumu = digitalRead(Anahtar1); → A1 anahtarının o anki konumunu (HIGH/LOW) okur.",
        "if (anahtarDurumu == HIGH) → Çift eşittirle (==) kontrol edip LED1'i yakar."
      ],
      examAngles: ["Anahtar açıkken kırmızı, kapalıyken mavi LED yakan if/else kodu.", "Serial.begin(9600) + Serial.println() kullanımı.", "= vs == tuzağı."]
    },
    "gom-d3": {
      intro: "Buzzer (düdük) pine belirli bir frekansta hızlı aç-kapa kare dalga verildiğinde o frekansta nota üretir. 3. deneyde #define makrolarıyla nota tablosu kurup tone() ile melodi çalıyoruz.",
      sections: [
        { title: "1. #define Makroları ve tone(pin, frekans, sure)", text: "#define Do 131 satırı derleme öncesi koddaki tüm 'Do' kelimelerini 131 sayısıyla değiştirir — bu yüzden sonuna ASLA ';' konmaz! tone(DudukPin, Do, 500) 10 nolu pinden 131 Hz (Do notası) sesini 500 ms boyunca çalar. tone() arka planda çalıştığı için hemen arkasına delay(500); yazılmazsa bütün notalar aynı milisaniyede birbirini ezer!" },
        { title: "2. Anahtarla İki Melodi Seçimi (Föy Görevi 3)", text: "Deney 2'deki A1 anahtarını ekleyip if (digitalRead(Anahtar1) == HIGH) dalına 1. melodiyi, else dalına 2. melodiyi (Do, Do, Re, Mi, Mi, Re, Do, Re, Mi, Do) koyarak kontrollü müzik kutusu yapılır." }
      ],
      codeWalkthrough: [
        "#define Do 131 → Do notasının Hz frekansını noktalı virgülsüz makro olarak tanımlar.",
        "tone(DudukPin, Do, 500); delay(500); → Notayı 500 ms çalar ve sonraki notaya geçmeden 500 ms bekler."
      ],
      examAngles: ["tone(pin, frekans, sure) parametre sırası ve delay() gerekliliği.", "#define sonuna ';' koyma hatası.", "A1 anahtarıyla 2 melodi arası geçiş kodu."]
    },
    "gom-d4": {
      intro: "dnyBOT'un gözlerinde tek bir veri kablosuyla kontrol edilebilen 2 adet adreslenebilir RGB NeoPixel LED vardır. Her göz Kırmızı (R), Yeşil (G) ve Mavi (B) kanallarının 0–255 karışımıyla milyonlarca renk üretebilir.",
      sections: [
        { title: "1. NeoPixel Nesnesi ve Kütüphane Kurulumu", text: "#include <Adafruit_NeoPixel.h> eklendikten sonra Adafruit_NeoPixel pixels = Adafruit_NeoPixel(2, 2, NEO_GRB + NEO_KHZ800); ile nesne kurulur (2 LED, 2 nolu pin). setup() içinde pixels.setBrightness(100); ve pixels.begin(); çağrılır." },
        { title: "2. setPixelColor() ve Hayati pixels.show() Kuralı", text: "0. indis Sol göz, 1. indis Sağ gözdür. pixels.setPixelColor(0, pixels.Color(0, 255, 0)); sol gözü yeşil yapar AMA bu sadece Arduino belleğinde bekler! Ekranda/LED'de görünmesi için mutlaka pixels.show(); çağrılmalıdır. Föy görevi 3'te Seri Monitörden girilen 0–255 değeri (Serial.parseInt()) doğrudan pixels.Color(0, val, 0) ve pixels.Color(val, 0, 0) içine verilerek parlaklığı kullanıcı ayarlar." }
      ],
      codeWalkthrough: [
        "Adafruit_NeoPixel(2, 2, NEO_GRB + NEO_KHZ800) → 2 adet LED, pin 2, GRB renk sırası, 800 kHz protokol.",
        "pixels.setPixelColor(0, pixels.Color(0, 255, 0)); → 0. LED (sol göz) için R=0, G=255, B=0 (tam yeşil) hazırlar.",
        "pixels.show(); → Hazırlanan renkleri LED'lere fiziksel olarak gönderip yakar."
      ],
      examAngles: ["pixels.show() unutulursa ne olur?", "Sol göz (0) / Sağ göz (1) renk kodları ve (0,0,0) söndürme.", "Seri monitörden 0–255 değer okuyup NeoPixel rengine atama."]
    },
    "gom-d5": {
      intro: "Deney 4'teki RGB gözleri şimdi kart üzerindeki 4 renkli butonla (B1–B4) kontrol ediyoruz. Bu deneyde sınavda çok puan kırdıran 2 mantık detayı var: Active-LOW butonlar ve çift buton (&&) önceliği!",
      sections: [
        { title: "1. Neden == LOW? (Pull-Up / Active-LOW Mantığı)", text: "dnyARDUINO v4'teki B1–B4 butonları pull-up dirençli bağlanmıştır: butona basılmadığında pin +5V (HIGH) görür, basıldığında GND'ye çekilip LOW okur! Bu yüzden föyde if (kirmizibutondurum == LOW) yazılmıştır." },
        { title: "2. İki Butona Aynı Anda Basma (&&) ve if / else if Sırası", text: "Föy Görevi 2 & 3'te 'Kırmızı + Mavi birlikte basılınca sol göz kırmızı, sağ göz mavi yansın' isteniyor. Eğer bunu if (kirmizi == LOW) bloğunun ALTINA yazarsan ilk blok zaten çalışıp gözleri kırmızı yapar; doğru sıra daima ÖNCE çift buton (kirmizi == LOW && mavi == LOW), SONRA tekli butonlar (else if), EN SONA söndürme (else) şeklindedir!" }
      ],
      codeWalkthrough: [
        "if (kirmizibutondurum == LOW && mavibutondurum == LOW) → İki butona aynı anda basıldığını önce yakalar.",
        "pixels.setPixelColor(0, pixels.Color(0, 0, 0)); → Hiçbir butona basılmadığında gözleri söndürür."
      ],
      examAngles: ["Active-LOW (basıldığında LOW) kavramı.", "Çoklu buton koşulunun if/else if zincirindeki öncelik sırası.", "4 ayrı if + sonuncuda else yazmanın neden titreme/sönme bug'ı yarattığı."]
    },
    "gom-d6": {
      intro: "Şimdiye kadar dijital pinler sadece 0 veya 1 (var/yok) okudu. Gerçek dünyada ışık, sıcaklık ve döndürme açısı kademelidir — 6. deneyde A0 analog pini ve LDR (ışığa duyarlı direnç) ile ilk analog sensörümüzü okuyoruz!",
      sections: [
        { title: "1. 10-bit ADC ve analogRead(A0)", text: "Arduino Uno'nun A0–A5 analog girişleri 0–5V gerilimi 10-bit çözünürlükle 0 ile 1023 arası bir tam sayıya dönüştürür. Ortam karardıkça ölçülen isikDeger düşer; belirlenen eşik değerin (500) altına inince sokak lambası gibi LED1 otomatik yanar." },
        { title: "2. Seri Monitörden Eşik Değer Güncelleme (Föy Görevi 3)", text: "Sabit 500 yerine global 'int esik = 500;' tanımlanır. loop() başında if (Serial.available() > 0) { int g = Serial.parseInt(); if (g > 0) esik = g; } yazılırsa kullanıcı klavyeden 300 veya 700 yazıp Enter'a bastığında eşik anında değişir!" }
      ],
      codeWalkthrough: [
        "isikDeger = analogRead(LDRPin); → A0 pininden 0–1023 arası ışık şiddetini okur.",
        "if (isikDeger < esik) → Karanlıkta Kırmızı LED'i yakar (aydınlıkta söndürür / Sarı LED'i yakar)."
      ],
      examAngles: ["analogRead (0–1023) vs digitalRead (0/1) farkı.", "Seri monitörden eşik değer okuyup (Serial.parseInt) LDR kontrolü yazma."]
    },
    "gom-d7": {
      intro: "7. deneyle birlikte FİNAL ÇEKİRDEĞİ başlıyor! Bir LED'i sadece tam açıp kapatmak yerine, Radyo Potansiyometre (A0) çevrildikçe parlaklığını yumuşakça artırıp azaltmayı (PWM + map()) öğreniyoruz.",
      sections: [
        { title: "1. Neden map(potdeger, 0, 1023, 0, 255) Zorunlu?", text: "analogRead(A0) 10-bit (0–1023) değer üretir; ancak analogWrite(LED1, deger) 8-bit PWM olduğu için YALNIZCA 0–255 arası değer kabul eder! map() fonksiyonu 0–1023 aralığını doğrusal olarak 0–255 aralığına küçültür (ör. 512 → 127, 1023 → 255)." },
        { title: "2. PWM (~) Pinleri ve Düşük Parlaklık Uyarısı (Föy Görevi 2–3)", text: "Arduino Uno'da gerçek PWM çıkışı yalnız '~' işaretli 6 pinde vardır: 3, 5, 6, 9, 10, 11 (bu yüzden Deney 7'de LED1 pin 10'a bağlanmıştır!). Föy görevinde parlaklık eşik (< 100) altındaysa LED 100ms aralıkla yanıp söner, üstündeyse analogWrite ile parlaklık ayarlanır." }
      ],
      codeWalkthrough: [
        "potdeger = map(potdeger, 0, 1023, 0, 255); → 10-bit girdiyi 8-bit PWM aralığına oranlar.",
        "analogWrite(LED1, potdeger); → Pin 10'dan PWM sinyali üreterek LED parlaklığını ayarlar."
      ],
      examAngles: ["0–1023 → 0–255 map() hesabı ve PWM pin numaraları (3, 5, 6, 9, 10, 11).", "Klasik kod: POT ile parlaklık + eşik altı yanıp sönme + seri monitörden eşik okuma."]
    },
    "gom-d8": {
      intro: "Servo motorlar robot kollarda, bariyerlerde ve kameralarda tam istediğimiz açıya (0°–180°) dönen motorlardır. 8. deneyde Servo.h kütüphanesiyle potansiyometre çevirdikçe servoyu döndürüyor ve mekanik açı sınırları koyuyoruz.",
      sections: [
        { title: "1. Servo.h Kütüphanesi, attach() ve write()", text: "#include <Servo.h> sonrası global Servo myservo; tanımlanır. setup() içinde pinMode değil myservo.attach(2); yazılır. loop() içinde analogRead(A0) (0–1023) değeri map(deger, 0, 1023, 0, 180) ile dereceye çevrilip myservo.write(deger); ile gönderilir. delay(15) motorun açıya oturması için nefes payıdır." },
        { title: "2. 30°–120° Sınırlandırma ve Seri Monitörden Açı (Föy Görevleri 3–4)", text: "Servonun 30° altına inmemesi ve 120° üstüne çıkmaması için iki temiz yol vardır: (1) map(deger, 0, 1023, 30, 120) — en temizi! (2) constrain(aci, 30, 120) veya if (aci < 30) aci = 30; if (aci > 120) aci = 120;. Görev 4'te ise Serial.available() > 0 iken Serial.parseInt() ile açı alınıp servoya yazılır." }
      ],
      codeWalkthrough: [
        "myservo.attach(2); → Servo sinyal pinini 2'ye bağlar.",
        "deger = map(deger, 0, 1023, 30, 120); → Potansiyometrenin tüm dönüşünü güvenli 30°–120° aralığına yayar.",
        "myservo.write(deger); delay(15); → Servoyu hedef açıya döndürüp 15 ms bekler."
      ],
      examAngles: ["Servo için attach() ve write() kullanımı.", "30°–120° açı sınırlama (map veya if/constrain).", "Seri monitörden girilen açıyı servoya gönderen klasik kod sorusu."]
    },
    "gom-d9": {
      intro: "DHT11 tek bir dijital pin (pin 2) üzerinden hem ortam sıcaklığını (°C) hem de bağıl nemi (%) ölçebilen dijital sensördür. 9. deneyde dht11.h kütüphanesini ve eşik aşımında düdük alarmını öğreniyoruz.",
      sections: [
        { title: "1. Okuma Protokolü ve 2 Saniye Kuralı", text: "#include <dht11.h>, #define DHT11PIN 2 ve dht11 DHT11; ile kurulur. Her ölçümde önce DHT11.read(DHT11PIN); çağrılır; ardından DHT11.humidity ve DHT11.temperature alanları (float) türüne çevrilip Serial.println(..., 2) ile virgülden sonra 2 hane basılır. DHT11 yavaş bir sensör olduğu için ölçümler arası delay(2000); bırakılır." },
        { title: "2. Sıcaklık > 30°C ve Nem > %70 Alarmı (Föy Görevleri 2–3)", text: "Bir düdük pini bağlanıp if (DHT11.temperature > 30 || DHT11.humidity > 70) tone(dudukPin, 600); else noTone(dudukPin); yazıldığında ortam ısınınca veya nemlenince sesli uyarı verir." }
      ],
      codeWalkthrough: [
        "int chk = DHT11.read(DHT11PIN); → Sensörden yeni paket okur (unutulursa değerler güncellenmez!).",
        "Serial.println((float)DHT11.temperature, 2); → Sıcaklığı virgülden sonra 2 basamak yazar.",
        "delay(2000); → DHT11'in sağlıklı yeni ölçüm yapabilmesi için 2 saniye bekler."
      ],
      examAngles: ["DHT11.read() zorunluluğu ve delay(2000) nedeni.", "Sıcaklık > 30°C veya Nem > %70 olunca düdük çalan klasik kod."]
    },
    "gom-d10": {
      intro: "HC-SR04 ultrasonik sensörü yarasalar gibi çalışır: TRIG pininden insan kulağının duymadığı 40 kHz ses dalgası yollar, dalga engele çarpıp ECHO pinine dönene kadar geçen süreyi mikrosaniye cinsinden ölçüp fizik formülüyle mesafeyi cm bulur!",
      sections: [
        { title: "1. 10 Mikrosaniyelik Tetikleme ve pulseIn()", text: "TRIG=OUTPUT (pin 11), ECHO=INPUT (pin 12). Temiz bir darbe için önce 2 µs LOW, ardından tam 10 µs HIGH (delayMicroseconds(10)), sonra tekrar LOW yapılır. sure = pulseIn(echoPin, HIGH); ECHO pininin HIGH kaldığı gidiş-dönüş süresini mikrosaniye (µs) cinsinden döndürür." },
        { title: "2. Ses Hızı Formülü ve 3 Kademeli LED (Föy Görevleri 2–4)", text: "Ses havada ~343 m/s hızla gider, yani 1 cm yolu ~29.2 µs'de alır. Dalga engele GİDİP GERİ DÖNDÜĞÜ için önce süre 2'ye bölünür: uzaklik = (sure / 2) / 29.2; (veya sure / 58.2). Föy görevinde <10 cm Kırmızı, 10–20 cm Sarı, >=21 cm Yeşil LED yakılır." }
      ],
      codeWalkthrough: [
        "digitalWrite(trigPin, HIGH); delayMicroseconds(10); digitalWrite(trigPin, LOW); → 10 µs ultrasonik tetik darbesi.",
        "sure = pulseIn(echoPin, HIGH); → Sesin engele gidip dönme süresini µs cinsinden ölçer.",
        "uzaklik = (sure / 2) / 29.2; → Gidiş-dönüş süresini tek yönlü cm mesafeye çevirir."
      ],
      examAngles: ["Sayısal soru: pulseIn süresi (ör. 584 veya 1168 µs) verilip mesafeyi cm hesaplama!", "TRIG/ECHO pin yönleri ve 10 µs darbe.", "Klasik kod: HC-SR04 + 3 LED (<10, 10–20, >=21 cm)."]
    },
    "gom-d11": {
      intro: "11. deneyde Deney 10 (mesafe) ile Deney 3 (düdük) birleşiyor ve gerçek bir Araç Park Sensörü oluyor! En önemli yenilik: kodun spagetti olmaması için iki özel C fonksiyonu (mesafe() ve duduk()) yazıyoruz.",
      sections: [
        { title: "1. mesafe(max, min) Fonksiyonu ve Sınır Kontrolü", text: "Bağlantılar değişti: TRIG=3, ECHO=4, DÜDÜK=5. mesafe() fonksiyonu ölçümü yapar (sure / 58.2 — bu (sure/2)/29.1 ile birebir aynıdır!). Ölçülen değer 50 cm'den büyükse veya 0'dan küçük/eşitse return 0; döndürür, aralıktaysa gerçek mesafeyi döndürür." },
        { title: "2. Mesafeye Bağlı Bip Hızı: duduk(olculendeger * 10)", text: "duduk(int gecikme) fonksiyonu tone(dudukPin, 600) ile 600 Hz ses başlatır, gecikme ms bekler, noTone(dudukPin) ile susturur ve tekrar gecikme ms bekler. Engel 40 cm'deyken 400 ms aralıkla yavaş öter; 5 cm'ye yaklaşınca 50 ms aralıkla çok hızlı bip-bip yapar!" }
      ],
      codeWalkthrough: [
        "int olculendeger = mesafe(maksimummesafe, minimummesafe); → 0–50 cm arası güvenli ölçüm alır.",
        "duduk(olculendeger * 10); → Mesafe küçüldükçe bip bekleme süresini kısaltır.",
        "noTone(dudukPin); → Sesi keserek kesintisiz uğultu yerine aralıklı bip-bip üretir."
      ],
      examAngles: ["sure / 58.2 formülünün Deney 10 ile ilişkisi.", "duduk(olculendeger * 10) mantığı: yaklaşınca neden hızlanır?", "noTone() unutulursa ne olur?"]
    },
    "gom-d12": {
      intro: "Son deneyde artık bilgisayara bağlı olmadan kendi ekranımızda yazı gösterebiliyoruz: 16 sütun × 2 satırlık karakter LCD ekran (LiquidCrystal) ve Seri Monitörden gelen yazıyı canlı LCD'ye aktarma!",
      sections: [
        { title: "1. 6 Pinli 4-Bit Bağlantı ve LiquidCrystal Nesnesi", text: "LCD'yi 4-bit modda sürmek için 6 pin bağlanır: 2—RS, 3—E, 4—D4, 5—D5, 6—D6, 7—D7. #include <LiquidCrystal.h> sonrası LiquidCrystal lcd(2, 3, 4, 5, 6, 7); nesnesi kurulur ve setup() içinde lcd.begin(16, 2); ile ekran boyutu bildirilir." },
        { title: "2. setCursor(sutun, satir) Tuzağı ve Seri Monitör Aktarımı", text: "LCD koordinatları 0'dan başlar ve İLK parametre SÜTUN (0..15), İKİNCİ parametre SATIR (0..1)'dır! 1. satır başı (0, 0), 2. satır başı (0, 1)'dir. Föy Görevi 3'te loop() içinde Serial.available() > 0 kontrolüyle Serial.readString() okunur, lcd.clear() ile eski metin silinir ve lcd.print() ile ekrana basılır." }
      ],
      codeWalkthrough: [
        "LiquidCrystal lcd(2, 3, 4, 5, 6, 7); → RS, E, D4, D5, D6, D7 pin eşlemesi.",
        "lcd.setCursor(0, 1); lcd.print(\"dnyARDUINO\"); → 2. satırın ilk sütununa yazar.",
        "lcd.clear(); → Yeni metin basmadan eski harflerin ekranda kalmasını önler."
      ],
      examAngles: ["setCursor(0, 1) vs setCursor(1, 0) tuzağı (sınav klasiği!).", "Pin sırası (RS, E, D4, D5, D6, D7).", "Klasik kod: 2 satıra Ad/Soyad + Seri monitörden LCD'ye canlı yazı."]
    }
  }
};
