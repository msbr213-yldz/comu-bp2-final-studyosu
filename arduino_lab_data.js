// BLG-2109 Gömülü Sistemler — dnyARDUINO v4 Sanal Laboratuvar (Deney 1 – Deney 12)
// Öğr. Gör. Kamil AKGÜN deney föyü birebir pin haritası, görevler, rubrikler ve çözümler

window.ARDUINO_LAB_EXPERIMENTS = [
  {
    id: "exp1",
    num: 1,
    badge: "Temel · Dijital Çıkış",
    isFinal: false,
    title: "LED Blink ve 3 LED'li Trafik Lambası",
    pins: [
      "Pin 4 → LED1 (Kırmızı)",
      "Pin 5 → LED2 (Sarı)",
      "Pin 6 → LED3 (Yeşil)",
      "Pin 3 → Mavi LED (Ek Görev Polis)"
    ],
    hardware: {
      leds: [
        { pin: 4, label: "LED1 · Kırmızı", color: "#ef4444" },
        { pin: 5, label: "LED2 · Sarı", color: "#facc15" },
        { pin: 6, label: "LED3 · Yeşil", color: "#22c55e" },
        { pin: 2, label: "Bölüm 1 (Pin 2)", color: "#fb7185" },
        { pin: 3, label: "Mavi · Polis (Pin 3)", color: "#3b82f6" }
      ]
    },
    goal: "Trafik lambası sırasını kodla: Kırmızı 5 sn (5000 ms) → Sarı 1 sn (1000 ms) → Yeşil 5 sn (5000 ms). Her aşamada diğer 2 LED mutlaka LOW yapılmalı!",
    steps: [
      "setup() içinde 4, 5 ve 6 numaralı pinleri OUTPUT olarak ayarla.",
      "loop() içinde önce Kırmızı (4) HIGH, diğerleri LOW yapıp delay(5000) bekle.",
      "Ardından Sarı (5) HIGH, diğerleri LOW yapıp delay(1000) bekle.",
      "Son olarak Yeşil (6) HIGH, diğerleri LOW yapıp delay(5000) bekle. (Hızlı test için yukarıdan 5× Hız seçebilirsin!)"
    ],
    bonusTasks: [
      "Ek Görev 1 (Bölüm 1 · Madde 2): Işık yanma süresini 600 ms, ışık sönme süresini 300 ms yapınız (Pin 2).",
      "Ek Görev 2 (Bölüm 1 · Madde 3): Mevcut duruma Mavi LED'i (Pin 3) de ekleyerek bir Polis Işığı yapınız.",
      "Ek Görev 3 (Bölüm 2 · Madde 2): Süreleri değiştirerek trafik akış zamanlarını ayarlayınız."
    ],
    trap: "Sarı yanarken Kırmızı'yı LOW yapmayı unutursan iki LED aynı anda yanar! Ayrıca delay(5) 5 saniye değil 5 milisaniyedir (5 sn = 5000).",
    hint: "pinMode(4, OUTPUT); pinMode(5, OUTPUT); pinMode(6, OUTPUT); yazıp her aşamada 3 pine birden digitalWrite(...) gönder.",
    starterCode: `// Deney 1: 3 LED'li Trafik Lambası (Pin 4: Kırmızı, 5: Sarı, 6: Yeşil)
void setup() {
  // TODO: 4, 5 ve 6. pinleri OUTPUT yap

}

void loop() {
  // 1) Kırmızı 5 saniye (5000 ms)

  // 2) Sarı 1 saniye (1000 ms)

  // 3) Yeşil 5 saniye (5000 ms)

}`,
    solutionCode: `// Deney 1: 3 LED'li Trafik Lambası (Föy Tam Çözüm)
void setup() {
  pinMode(4, OUTPUT); // LED1 Kırmızı
  pinMode(5, OUTPUT); // LED2 Sarı
  pinMode(6, OUTPUT); // LED3 Yeşil
}

void loop() {
  // Kırmızı 5 sn
  digitalWrite(4, HIGH);
  digitalWrite(5, LOW);
  digitalWrite(6, LOW);
  delay(5000);

  // Sarı 1 sn
  digitalWrite(4, LOW);
  digitalWrite(5, HIGH);
  digitalWrite(6, LOW);
  delay(1000);

  // Yeşil 5 sn
  digitalWrite(4, LOW);
  digitalWrite(5, LOW);
  digitalWrite(6, HIGH);
  delay(5000);
}`,
    checks: [
      { label: "setup() içinde pinMode(..., OUTPUT) tanımları", pattern: "pinMode\\s*\\(\\s*4\\s*,\\s*OUTPUT\\s*\\)[\\s\\S]*pinMode\\s*\\(\\s*5\\s*,\\s*OUTPUT\\s*\\)[\\s\\S]*pinMode\\s*\\(\\s*6\\s*,\\s*OUTPUT\\s*\\)" },
      { label: "Kırmızı, Sarı ve Yeşil için digitalWrite(..., HIGH)", pattern: "digitalWrite\\s*\\(\\s*4\\s*,\\s*HIGH\\s*\\)[\\s\\S]*digitalWrite\\s*\\(\\s*5\\s*,\\s*HIGH\\s*\\)[\\s\\S]*digitalWrite\\s*\\(\\s*6\\s*,\\s*HIGH\\s*\\)" },
      { label: "Diğer LED'leri söndüren digitalWrite(..., LOW) komutları", pattern: "digitalWrite\\s*\\(\\s*[456]\\s*,\\s*LOW\\s*\\)" },
      { label: "Süreler: delay(5000) ve delay(1000)", pattern: "delay\\s*\\(\\s*5000\\s*\\)[\\s\\S]*delay\\s*\\(\\s*1000\\s*\\)" }
    ]
  },

  {
    id: "exp2",
    num: 2,
    badge: "Temel · Dijital Giriş",
    isFinal: false,
    title: "Anahtar (A1) ile Dijital Okuma & Seri Monitör",
    pins: [
      "Pin 2 → A1 Anahtar (INPUT)",
      "Pin 7 → LED1 (Kırmızı, OUTPUT)",
      "Pin 8 → LED2 (Mavi, Ek Görev)"
    ],
    hardware: {
      leds: [
        { pin: 7, label: "LED1 · Kırmızı", color: "#ef4444" },
        { pin: 8, label: "LED2 · Mavi (Ek)", color: "#3b82f6" }
      ],
      switchA1: { pin: 2, label: "A1 Anahtar (Pin 2)" },
      serial: true
    },
    goal: "A1 anahtarının durumunu digitalRead(2) ile oku, Seri Monitöre yazdır; anahtar HIGH (AÇIK) ise Pin 7'deki LED1 yansın, LOW (KAPALI) ise sönsün.",
    steps: [
      "const int Anahtar1 = 2; ve const int LED1 = 7; sabitlerini tanımla.",
      "setup() içinde LED1'i OUTPUT, Anahtar1'i INPUT yap ve Serial.begin(9600); başlat.",
      "loop() içinde anahtarDurumu = digitalRead(Anahtar1); oku ve Serial.println(anahtarDurumu); yazdır.",
      "if (anahtarDurumu == HIGH) ise LED1 HIGH, else ise LOW yap. Sağdaki A1 anahtarını açıp kapatarak test et!"
    ],
    bonusTasks: [
      "Ek Görev 2a (Ters Mantık): Anahtar açık pozisyonda iken ışık sönük, kapalı pozisyonda iken ışığın yanması için gerekli değişikliği yapınız.",
      "Ek Görev 2b (Çift LED): Anahtar açık ise kırmızı (Pin 7), kapalı ise mavi LED (Pin 8) yanmasını sağlayınız.",
      "Ek Görev 3 (Seri Monitör): Anahtarın durumunu seri porttan 9600 Baud hızında Arduino platformunun seri monitörüne gönderiniz."
    ],
    trap: "if (anahtarDurumu = HIGH) tek eşittirle ATAMA yapar ve koşul her zaman doğru çalışır! Karşılaştırma mutlaka == ile yazılır.",
    hint: "digitalRead(Anahtar1) 1 (HIGH) veya 0 (LOW) döndürür. Serial.begin(9600) olmadan Seri Monitöre yazı gitmez.",
    starterCode: `// Deney 2: Anahtar (A1) ile LED Kontrolü ve Seri Monitör
const int Anahtar1 = 2;
const int LED1 = 7;
int anahtarDurumu = 0;

void setup() {
  // TODO: pinMode ve Serial.begin(9600)

}

void loop() {
  // TODO: digitalRead ile oku, Serial.println ile yaz, if/else ile LED1'i kontrol et
  delay(200);
}`,
    solutionCode: `// Deney 2: Anahtar (A1) ile LED Kontrolü (Föy Tam Çözüm)
const int Anahtar1 = 2;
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
  delay(200);
}`,
    checks: [
      { label: "LED1 OUTPUT ve Anahtar1 INPUT tanımları", pattern: "pinMode\\s*\\([\\s\\S]*OUTPUT[\\s\\S]*pinMode\\s*\\([\\s\\S]*INPUT|pinMode\\s*\\([\\s\\S]*INPUT[\\s\\S]*pinMode\\s*\\([\\s\\S]*OUTPUT" },
      { label: "Serial.begin(9600) ve Serial.println(...)", pattern: "Serial\\.begin\\s*\\(\\s*9600\\s*\\)[\\s\\S]*Serial\\.print" },
      { label: "digitalRead(...) ile anahtar okuma", pattern: "digitalRead\\s*\\(" },
      { label: "Çift eşittir (==) ile if / else LED kontrolü", pattern: "if\\s*\\([\\s\\S]*==\\s*(HIGH|LOW|1|0)[\\s\\S]*digitalWrite[\\s\\S]*else[\\s\\S]*digitalWrite" }
    ]
  },

  {
    id: "exp3",
    num: 3,
    badge: "Temel · Ses / Frekans",
    isFinal: false,
    title: "Düdük (Buzzer) ile Melodi Üretimi",
    pins: [
      "Pin 10 → Düdük / Buzzer (OUTPUT)",
      "Pin 2 → A1 Anahtar (Ek Görev 3)"
    ],
    hardware: {
      buzzer: { pin: 10, label: "Düdük / Buzzer (Pin 10)" },
      switchA1: { pin: 2, label: "A1 Anahtar (Ek Görev · Pin 2)" }
    },
    goal: "#define makrolarıyla nota frekanslarını (Do=131, Re=147, Mi=165, Fa=175, Sol=196, La=220, Si=247, Do2=262) tanımla ve Pin 10'daki düdükten tone() + delay() ile melodi çal!",
    steps: [
      "#define Do 131 ... şeklinde noktalı virgülsüz (!) nota makrolarını tanımla.",
      "setup() içinde pinMode(DudukPin, OUTPUT); yaz.",
      "loop() içinde her nota için tone(DudukPin, Nota, 500); delay(500); çağır.",
      "Canlı Çalıştır'a basıp sanal buzzer'dan gerçek kare dalga sesini dinle!"
    ],
    bonusTasks: [
      "Ek Görev 2 (Özel Melodi): \"Do, Do, Re, Mi, Mi, Re, Do, Re, Mi, Do\" dizilimi şeklinde yeniden programlayınız.",
      "Ek Görev 3 (Anahtarlı 2 Melodi): Deney 2'deki A1 anahtarı bağlantısını (Pin 2) yapınız. Anahtar açık ise 1. maddedeki notaları, kapalı ise 2. maddedeki notaların çalmasını sağlayınız."
    ],
    trap: "#define Do 131; şeklinde satır sonuna NOKTALI VİRGÜL (;) koymak derleme hatası verir! Ayrıca tone() kodu durdurmaz, ardına delay() gerekir.",
    hint: "#define satırlarında '=' ve ';' olmaz: #define Do 131. tone(DudukPin, Do, 500); delay(500);",
    starterCode: `// Deney 3: Düdük (Buzzer) ile Melodi Üretimi
#define Do  131
#define Re  147
#define Mi  165
#define Fa  175
#define Sol 196
int DudukPin = 10;

void setup() {
  // TODO: DudukPin'i OUTPUT yap

}

void loop() {
  // TODO: tone(DudukPin, nota, sure) ve delay(sure) ile melodi çal

}`,
    solutionCode: `// Deney 3: Düdük (Buzzer) ile Melodi Üretimi (Föy Tam Çözüm)
#define Do  131
#define Re  147
#define Mi  165
#define Fa  175
#define Sol 196
#define La  220
#define Si  247
#define Do2 262
int DudukPin = 10;

void setup() {
  pinMode(DudukPin, OUTPUT);
}

void loop() {
  tone(DudukPin, Do, 400);  delay(450);
  tone(DudukPin, Re, 400);  delay(450);
  tone(DudukPin, Mi, 400);  delay(450);
  tone(DudukPin, Fa, 400);  delay(450);
  tone(DudukPin, Sol, 400); delay(450);
  noTone(DudukPin);
  delay(600);
}`,
    checks: [
      { label: "Noktalı virgülsüz #define nota tanımları", pattern: "#define\\s+Do\\s+131(?!;)" },
      { label: "pinMode(DudukPin, OUTPUT) ayarı", pattern: "pinMode\\s*\\(\\s*(DudukPin|10)\\s*,\\s*OUTPUT\\s*\\)" },
      { label: "tone(pin, frekans, sure) çağrısı", pattern: "tone\\s*\\(\\s*(DudukPin|10)\\s*," },
      { label: "tone sonrası bekleme (delay)", pattern: "tone\\s*\\([^)]+\\)\\s*;\\s*delay\\s*\\(" }
    ]
  },

  {
    id: "exp4",
    num: 4,
    badge: "Temel · RGB NeoPixel",
    isFinal: false,
    title: "Rengarenk Gece Lambası (dnyBOT · Adafruit_NeoPixel)",
    pins: [
      "Pin 2 → dnyBOT RGB Gözler (0: Sol Göz, 1: Sağ Göz)"
    ],
    hardware: {
      dnybot: { pin: 2, label: "dnyBOT 2× RGB NeoPixel (Pin 2)" },
      serial: true
    },
    goal: "Adafruit_NeoPixel kütüphanesiyle dnyBOT'un Sol (0) ve Sağ (1) gözlerini farklı RGB renklerde yakıp 500 ms arayla renk değiştir!",
    steps: [
      "#include <Adafruit_NeoPixel.h> ve Adafruit_NeoPixel pixels = Adafruit_NeoPixel(2, 2, NEO_GRB + NEO_KHZ800); tanımla.",
      "setup() içinde pixels.setBrightness(BRIGHTNESS); ve pixels.begin(); çağır.",
      "loop() içinde pixels.setPixelColor(0, pixels.Color(R, G, B)); ile iki göze renk ver.",
      "ALTIN KURAL: Renklerin gerçekten yanması için mutlaka pixels.show(); çağır (unutursan simülatör uyaracak!)."
    ],
    bonusTasks: [
      "Ek Görev 2 (Renk & Parlaklık): Sol ve Sağ gözleri farklı süre ve renklerde yakmaya çalışınız. Parlaklık değerini değiştiriniz.",
      "Ek Görev 3 (Seri Monitörden RGB): Sol göz yeşil, Sağ göz kırmızı olacak şekilde seri monitörden girilen 0–255 arası renk değerinde yansın."
    ],
    trap: "pixels.setPixelColor(...) yalnızca belleğe yazar; pixels.show(); unutulursa kod derlenir ama dnyBOT gözleri HİÇ YANMAZ!",
    hint: "Sol göz indis 0, Sağ göz indis 1. Renk verdikten hemen sonra pixels.show(); delay(500); yaz.",
    starterCode: `// Deney 4: dnyBOT RGB Gece Lambası (Adafruit_NeoPixel)
#include <Adafruit_NeoPixel.h>
Adafruit_NeoPixel pixels = Adafruit_NeoPixel(2, 2, NEO_GRB + NEO_KHZ800);
#define BRIGHTNESS 150

void setup() {
  // TODO: setBrightness ve begin() çağır

}

void loop() {
  // TODO: 0 (Sol) ve 1 (Sağ) göze renk ver + pixels.show() + delay(500)

}`,
    solutionCode: `// Deney 4: dnyBOT RGB Gece Lambası (Föy Tam Çözüm)
#include <Adafruit_NeoPixel.h>
Adafruit_NeoPixel pixels = Adafruit_NeoPixel(2, 2, NEO_GRB + NEO_KHZ800);
#define BRIGHTNESS 180

void setup() {
  pixels.setBrightness(BRIGHTNESS);
  pixels.begin();
}

void loop() {
  // Sol Yeşil, Sağ Kırmızı
  pixels.setPixelColor(0, pixels.Color(0, 255, 0));
  pixels.setPixelColor(1, pixels.Color(255, 0, 0));
  pixels.show();
  delay(600);

  // Sol Mavi, Sağ Sarı
  pixels.setPixelColor(0, pixels.Color(0, 120, 255));
  pixels.setPixelColor(1, pixels.Color(255, 190, 0));
  pixels.show();
  delay(600);

  // İkisi de Mor
  pixels.setPixelColor(0, pixels.Color(180, 0, 255));
  pixels.setPixelColor(1, pixels.Color(180, 0, 255));
  pixels.show();
  delay(600);
}`,
    checks: [
      { label: "Adafruit_NeoPixel kütüphanesi ve (2, 2, ...) nesnesi", pattern: "Adafruit_NeoPixel\\s*\\(\\s*2\\s*,\\s*2" },
      { label: "setup() içinde setBrightness ve pixels.begin()", pattern: "pixels\\.begin\\s*\\(\\s*\\)" },
      { label: "setPixelColor(0/1, pixels.Color(...)) çağrıları", pattern: "pixels\\.setPixelColor\\s*\\(\\s*0[\\s\\S]*pixels\\.setPixelColor\\s*\\(\\s*1" },
      { label: "pixels.show() ile gözleri güncelleme (KRİTİK!)", pattern: "pixels\\.show\\s*\\(\\s*\\)" }
    ]
  },

  {
    id: "exp5",
    num: 5,
    badge: "Temel · Active-LOW & &&",
    isFinal: false,
    title: "4 Butonlu Renkli Gözler (Active-LOW & Çift Buton)",
    pins: [
      "Pin 6 → B1 Kırmızı Buton (Active-LOW)",
      "Pin 5 → B2 Mavi Buton (Active-LOW)",
      "Pin 4 → B3 Yeşil Buton (Active-LOW)",
      "Pin 3 → B4 Sarı Buton (Active-LOW)",
      "Pin 2 → dnyBOT RGB Gözler"
    ],
    hardware: {
      dnybot: { pin: 2, label: "dnyBOT 2× RGB Göz (Pin 2)" },
      buttons: [
        { pin: 6, label: "B1 · Kırmızı (6)", color: "#ef4444" },
        { pin: 5, label: "B2 · Mavi (5)", color: "#3b82f6" },
        { pin: 4, label: "B3 · Yeşil (4)", color: "#22c55e" },
        { pin: 3, label: "B4 · Sarı (3)", color: "#facc15" }
      ]
    },
    goal: "dnyARDUINO butonları Active-LOW (basılınca LOW) çalışır! Kırmızı+Mavi aynı anda basılırsa Sol Kırmızı + Sağ Mavi yansın; tek butonlarda iki göz o renkte yansın; hiçbiri basılı değilse gözler sönsün.",
    steps: [
      "6, 5, 4, 3 pinlerini INPUT yap ve pixels.begin() başlat.",
      "loop() başında 4 butonu digitalRead ile oku.",
      "ÇOK KRİTİK: Çift buton koşulunu (kirmizi == LOW && mavi == LOW) else if zincirinin EN ÜSTÜNE yaz!",
      "Sağdaki butonlarda 'Kilitle' seçeneğini kullanarak B1 ve B2'ye aynı anda basıp test et!"
    ],
    bonusTasks: [
      "Ek Görev 2 (Kırmızı + Mavi): Kırmızı (B1) ve Mavi (B2) butonlara beraber basıldığında sol göz kırmızı, sağ göz mavi yakacak kodu mevcut koda ekleyiniz.",
      "Ek Görev 3 (Sarı + Yeşil): Sarı (B4) ve Yeşil (B3) butonlara beraber basıldığında sol göz yeşil, sağ göz sarı yakacak kodu mevcut koda ekleyiniz."
    ],
    trap: "Çift buton koşulu (b1 == LOW && b2 == LOW) tekli if (b1 == LOW) bloğunun ALTINA yazılırsa asla çalışmaz! Ayrıca tekli if'lerin sonuna else koymak titreme yapar — doğrusu if / else if / else!",
    hint: "Normalde butonlar HIGH döner; basıldığında LOW! İlk if: (kirmizi == LOW && mavi == LOW), sonra else if tekli butonlar, en son else söndür.",
    starterCode: `// Deney 5: Active-LOW Butonlar ile Renkli Gözler
#include <Adafruit_NeoPixel.h>
Adafruit_NeoPixel pixels = Adafruit_NeoPixel(2, 2, NEO_GRB + NEO_KHZ800);

const int bKirmizi = 6;
const int bMavi    = 5;
const int bYesil   = 4;
const int bSari    = 3;

void setup() {
  pinMode(bKirmizi, INPUT);
  pinMode(bMavi, INPUT);
  pinMode(bYesil, INPUT);
  pinMode(bSari, INPUT);
  pixels.setBrightness(180);
  pixels.begin();
}

void loop() {
  int k = digitalRead(bKirmizi);
  int m = digitalRead(bMavi);
  int y = digitalRead(bYesil);
  int s = digitalRead(bSari);

  // TODO: En üste (k == LOW && m == LOW) çift buton koşulunu yaz,
  // sonra else if ile tek butonları, en son else ile söndürmeyi ekle!
  delay(40);
}`,
    solutionCode: `// Deney 5: Active-LOW Butonlar + Çift Buton (Föy Tam Çözüm)
#include <Adafruit_NeoPixel.h>
Adafruit_NeoPixel pixels = Adafruit_NeoPixel(2, 2, NEO_GRB + NEO_KHZ800);

const int bKirmizi = 6;
const int bMavi    = 5;
const int bYesil   = 4;
const int bSari    = 3;

void setup() {
  pinMode(bKirmizi, INPUT);
  pinMode(bMavi, INPUT);
  pinMode(bYesil, INPUT);
  pinMode(bSari, INPUT);
  pixels.setBrightness(180);
  pixels.begin();
}

void loop() {
  int k = digitalRead(bKirmizi);
  int m = digitalRead(bMavi);
  int y = digitalRead(bYesil);
  int s = digitalRead(bSari);

  if (k == LOW && m == LOW) {
    pixels.setPixelColor(0, pixels.Color(220, 0, 0));
    pixels.setPixelColor(1, pixels.Color(0, 80, 255));
  } else if (k == LOW) {
    pixels.setPixelColor(0, pixels.Color(220, 0, 0));
    pixels.setPixelColor(1, pixels.Color(220, 0, 0));
  } else if (m == LOW) {
    pixels.setPixelColor(0, pixels.Color(0, 80, 255));
    pixels.setPixelColor(1, pixels.Color(0, 80, 255));
  } else if (y == LOW) {
    pixels.setPixelColor(0, pixels.Color(0, 200, 0));
    pixels.setPixelColor(1, pixels.Color(0, 200, 0));
  } else if (s == LOW) {
    pixels.setPixelColor(0, pixels.Color(230, 170, 0));
    pixels.setPixelColor(1, pixels.Color(230, 170, 0));
  } else {
    pixels.setPixelColor(0, pixels.Color(0, 0, 0));
    pixels.setPixelColor(1, pixels.Color(0, 0, 0));
  }
  pixels.show();
  delay(40);
}`,
    checks: [
      { label: "Active-LOW (== LOW) ile buton okuma", pattern: "==\\s*LOW" },
      { label: "Çift buton koşulu (&&) if bloğunun en başında", pattern: "if\\s*\\([^)]*==\\s*LOW\\s*&&[^)]*==\\s*LOW\\s*\\)" },
      { label: "else if zinciri ile tekli buton kontrolleri", pattern: "else\\s+if\\s*\\(" },
      { label: "pixels.show() çağrısı", pattern: "pixels\\.show\\s*\\(\\s*\\)" }
    ]
  },

  {
    id: "exp6",
    num: 6,
    badge: "Temel · Analog Giriş (LDR)",
    isFinal: false,
    title: "Işık Sensörü (LDR) ile Otomatik Sokak Lambası",
    pins: [
      "Pin A0 → LDR Işık Sensörü (0–1023)",
      "Pin 8 → LED1 Kırmızı (Karanlıkta yanar)",
      "Pin 9 → LED2 Sarı (Ek Görev: Aydınlıkta yanar)"
    ],
    hardware: {
      ldr: { pin: 14, label: "LDR Işık Sensörü (A0)" },
      leds: [
        { pin: 8, label: "LED1 · Sokak Lambası (Pin 8)", color: "#ef4444" },
        { pin: 9, label: "LED2 · Gündüz Sarı (Pin 9)", color: "#facc15" }
      ],
      serial: true
    },
    goal: "A0 pininden analogRead(A0) ile ortam ışığını oku (0–1023). Değer eşikten (500) küçükse karanlık olduğu için Pin 8'deki sokak lambasını yak, büyükse söndür; ayrıca Seri Monitörden yeni eşik girilebilsin!",
    steps: [
      "setup() içinde Serial.begin(9600) ve pinMode(LED1, OUTPUT) yaz.",
      "loop() başında if (Serial.available() > 0) ile Serial.parseInt() üzerinden eşik değerini güncelleyebil.",
      "isikDeger = analogRead(A0); okuyup Seri Monitöre yazdır.",
      "if (isikDeger < esik) ise LED1 HIGH, else ise LOW yap. Sağdaki LDR sürgüsünü karanlığa çekip lambanın yandığını gör!"
    ],
    bonusTasks: [
      "Ek Görev 2 (Çift LED): Yapacağınız ek bir bağlantı ile Sarı LED'in (Pin 9) aydınlıkta yanmasını sağlayınız (Kırmızı LED Pin 8 karanlıkta yanmaya devam edecek).",
      "Ek Görev 3 (Seri Monitör Eşik): Seri monitörü kullanarak Eşik değerin (500) bilgisayardan kullanıcı tarafından girişini sağlayınız."
    ],
    trap: "LDR analog bir sensördür; digitalRead(A0) sadece 0 veya 1 verir! Mutlaka 0–1023 dönen analogRead(A0) kullanılır.",
    hint: "if (Serial.available() > 0) { int g = Serial.parseInt(); if (g > 0) esik = g; }",
    starterCode: `// Deney 6: LDR Otomatik Sokak Lambası + Seri Monitör Eşik
const int LDRPin = A0;
const int LED1   = 8;
int esik = 500;

void setup() {
  // TODO: Serial.begin(9600) ve pinMode

}

void loop() {
  // TODO 1: Serial.available() > 0 ise esik'i Serial.parseInt() ile güncelle

  // TODO 2: analogRead(LDRPin) oku, Seri Monitöre yaz, esik altıysa LED1'i yak
  delay(250);
}`,
    solutionCode: `// Deney 6: LDR Sokak Lambası + Seri Monitör Eşik (Föy Tam Çözüm)
const int LDRPin = A0;
const int LED1   = 8;
const int LED2   = 9;
int isikDeger = 0;
int esik = 500;

void setup() {
  Serial.begin(9600);
  pinMode(LED1, OUTPUT);
  pinMode(LED2, OUTPUT);
}

void loop() {
  if (Serial.available() > 0) {
    int yeni = Serial.parseInt();
    if (yeni > 0) {
      esik = yeni;
      Serial.print("Yeni esik = ");
      Serial.println(esik);
    }
  }
  isikDeger = analogRead(LDRPin);
  Serial.print("Isik = ");
  Serial.println(isikDeger);

  if (isikDeger < esik) {
    digitalWrite(LED1, HIGH);
    digitalWrite(LED2, LOW);
  } else {
    digitalWrite(LED1, LOW);
    digitalWrite(LED2, HIGH);
  }
  delay(250);
}`,
    checks: [
      { label: "analogRead(...) ile 0–1023 ışık okuma", pattern: "analogRead\\s*\\(\\s*(LDRPin|A0|0)\\s*\\)" },
      { label: "Serial.available() ve Serial.parseInt() eşik güncelleme", pattern: "Serial\\.available\\s*\\(\\s*\\)[\\s\\S]*Serial\\.parseInt\\s*\\(\\s*\\)" },
      { label: "Eşik altı (<) LED yakma koşulu", pattern: "if\\s*\\([^)]*<[^)]*esik[^)]*\\)" },
      { label: "Seri Monitöre yazdırma (Serial.println)", pattern: "Serial\\.println\\s*\\(" }
    ]
  },

  {
    id: "exp7",
    num: 7,
    badge: "🔥 Final Çekirdeği · PWM & map",
    isFinal: true,
    title: "Radyo POT ile PWM LED Parlaklık Kontrolü",
    pins: [
      "Pin A0 → Radyo POT (0–1023)",
      "Pin ~10 → PWM LED1 (0–255 parlaklık!)"
    ],
    hardware: {
      pot: { pin: 14, label: "Radyo POT (A0 · 0–1023)" },
      leds: [
        { pin: 10, label: "LED1 · PWM (~10)", color: "#38bdf8", pwm: true }
      ],
      serial: true
    },
    goal: "A0'dan POT değerini (0–1023) oku, map(deger, 0, 1023, 0, 255) ile 8-bit PWM aralığına çevirip Pin ~10'a analogWrite() ile yaz. Parlaklık 100 altındaysa uyarı olarak 100 ms arayla yanıp sönsün!",
    steps: [
      "setup() içinde pinMode(10, OUTPUT) ve Serial.begin(9600) başlat.",
      "potdeger = analogRead(A0); ardından parlaklik = map(potdeger, 0, 1023, 0, 255); çevir.",
      "if (parlaklik < esik) ise LED'i 100 ms arayla yakıp söndür; else ise analogWrite(10, parlaklik); ile parlaklık ayarla.",
      "DENEY: İstersen map() satırını geçici silip POT'u çevir — simülatör 255 üstü mod-256 taşmasını anında gösterecek!"
    ],
    bonusTasks: [
      "Ek Görev 2 (Eşik Altı Flaş): Eğer parlaklık 100 Eşik değerinden az ise LED 100 ms aralıkla yanıp sönsün.",
      "Ek Görev 3 (Seri Monitör Eşik): Seri monitörü kullanarak 2. maddedeki Eşik değerin (100) bilgisayardan kullanıcı tarafından girişini sağlayınız."
    ],
    trap: "map() yapmadan analogWrite(10, analogRead(A0)) yazarsan 255'i geçince değer başa sarar (mod 256) — LED 4 kez kararıp parlar! PWM yalnız ~3, ~5, ~6, ~9, ~10, ~11 pinlerindedir.",
    hint: "parlaklik = map(potdeger, 0, 1023, 0, 255); sonra analogWrite(LED1, parlaklik);",
    starterCode: `// Deney 7: Radyo POT ile PWM LED Parlaklığı (map + analogWrite)
const int potPin = A0;
const int LED1   = 10; // ~ PWM pini
int esik = 100;

void setup() {
  pinMode(LED1, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  // TODO: analogRead(potPin) -> map(0,1023,0,255) -> esik kontrolü -> analogWrite
  delay(100);
}`,
    solutionCode: `// Deney 7: POT ile PWM LED Parlaklık + Eşik Uyarı (Föy Tam Çözüm)
const int potPin = A0;
const int LED1   = 10;
int potdeger = 0;
int esik = 100;

void setup() {
  pinMode(LED1, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (Serial.available() > 0) {
    int yeni = Serial.parseInt();
    if (yeni > 0) esik = yeni;
  }
  potdeger = analogRead(potPin);
  int parlaklik = map(potdeger, 0, 1023, 0, 255);
  Serial.print("PWM = ");
  Serial.println(parlaklik);

  if (parlaklik < esik) {
    digitalWrite(LED1, HIGH); delay(100);
    digitalWrite(LED1, LOW);  delay(100);
  } else {
    analogWrite(LED1, parlaklik);
    delay(100);
  }
}`,
    checks: [
      { label: "analogRead(...) ile POT okuma", pattern: "analogRead\\s*\\(" },
      { label: "map(..., 0, 1023, 0, 255) ölçekleme (KRİTİK!)", pattern: "map\\s*\\([^,]+,\\s*0\\s*,\\s*1023\\s*,\\s*0\\s*,\\s*255\\s*\\)" },
      { label: "analogWrite(...) ile PWM çıkışı", pattern: "analogWrite\\s*\\(" },
      { label: "Eşik altı yanıp sönme kontrolü", pattern: "if\\s*\\([^)]*<\\s*(esik|100)" }
    ]
  },

  {
    id: "exp8",
    num: 8,
    badge: "🔥 Final Çekirdeği · Servo.h",
    isFinal: true,
    title: "Radyo POT ile Servo Motor Açı Kontrolü",
    pins: [
      "Pin 2 → Servo1 (myservo.attach(2))",
      "Pin A0 → Radyo POT (0–1023 → 30°–120°)"
    ],
    hardware: {
      pot: { pin: 14, label: "Radyo POT (A0 · 0–1023)" },
      servo: { pin: 2, label: "Servo1 Motor (Pin 2)" },
      serial: true
    },
    goal: "Servo.h kütüphanesiyle Pin 2'deki servo motoru POT ile 30°–120° arasında (Föy Görevi 3!) döndür ve anlık açıyı Seri Monitöre yazdır!",
    steps: [
      "#include <Servo.h> ekle ve globalde Servo myservo; nesnesini tanımla.",
      "setup() içinde myservo.attach(2); (pinMode yazılmaz!) ve Serial.begin(9600); yaz.",
      "loop() içinde analogRead(A0) değerini map(deger, 0, 1023, 30, 120) ile 30°–120° aralığına çevir.",
      "myservo.write(deger); Serial.println(deger); delay(50); yaz ve sağdaki POT'u çevirip servo kolunun dönmesini izle!"
    ],
    bonusTasks: [
      "Ek Görev 2 (Seri Monitör): Servo'nun açı değerini seri monitörden görelim.",
      "Ek Görev 3 (30°–120° Sınır): Yapacağınız kodlama ile servo'nun açısı 30 derecenin altına inemesin, 120 derecenin üstüne çıkamasın.",
      "Ek Görev 4 (Seri Monitörden Açı): Seri monitörden kullanıcının gireceği açı değerine göre servo'nun konumlandığı yeni bir program yazınız."
    ],
    trap: "Servo için pinMode(2, OUTPUT) + analogWrite(2, aci) YANLIŞTIR! Mutlaka #include <Servo.h>, myservo.attach(2) ve myservo.write(aci) kullanılır.",
    hint: "myservo.attach(2); → deger = map(analogRead(A0), 0, 1023, 30, 120); → myservo.write(deger);",
    starterCode: `// Deney 8: POT ile Servo Motor (30° - 120° Sınırlı)
#include <Servo.h>
Servo myservo;
int potPin = A0;

void setup() {
  // TODO: myservo.attach(2) ve Serial.begin(9600)

}

void loop() {
  // TODO: analogRead -> map(..., 0, 1023, 30, 120) -> myservo.write -> Serial.println
  delay(50);
}`,
    solutionCode: `// Deney 8: POT ile Servo Motor Kontrolü (Föy Tam Çözüm)
#include <Servo.h>
Servo myservo;
int potPin = A0;
int deger;

void setup() {
  myservo.attach(2);
  Serial.begin(9600);
}

void loop() {
  deger = analogRead(potPin);
  deger = map(deger, 0, 1023, 30, 120);
  myservo.write(deger);
  Serial.print("Servo Aci = ");
  Serial.println(deger);
  delay(80);
}`,
    checks: [
      { label: "#include <Servo.h> ve Servo nesnesi", pattern: "#include\\s*<Servo\\.h>[\\s\\S]*Servo\\s+\\w+" },
      { label: "setup() içinde attach(2) bağlantısı", pattern: "\\.attach\\s*\\(\\s*2\\s*\\)" },
      { label: "map(..., 0, 1023, 30, 120) ile 30°–120° sınırlama", pattern: "map\\s*\\([^,]+,\\s*0\\s*,\\s*1023\\s*,\\s*30\\s*,\\s*120\\s*\\)" },
      { label: "myservo.write(...) ile açı gönderimi", pattern: "\\.write\\s*\\(" }
    ]
  },

  {
    id: "exp9",
    num: 9,
    badge: "🔥 Final Çekirdeği · DHT11",
    isFinal: true,
    title: "DHT11 Sıcaklık & Nem Sensörü ve Eşik Alarmı",
    pins: [
      "Pin 2 → DHT11 Sensörü (DHT11PIN)",
      "Pin 10 → Düdük / Buzzer (Alarm!)"
    ],
    hardware: {
      dht11: { pin: 2, label: "DHT11 Sıcaklık & Nem (Pin 2)" },
      buzzer: { pin: 10, label: "Alarm Düdük (Pin 10)" },
      serial: true
    },
    goal: "DHT11.read(DHT11PIN) ile sıcaklık ve nemi 2 saniyede bir okuyup Seri Monitöre 2 ondalık basamakla yazdır. Sıcaklık > 30°C veya Nem > %70 olursa Pin 10'daki düdük ötsün!",
    steps: [
      "#include <dht11.h>, #define DHT11PIN 2 ve dht11 DHT11; tanımla.",
      "setup() içinde Serial.begin(9600) ve pinMode(dudukPin, OUTPUT) yaz.",
      "loop() içinde ÖNCE int chk = DHT11.read(DHT11PIN); çağır (çağırmazsan simülatörde gerçekten 0.00 okursun!).",
      "Sıcaklık ve nemi Serial.println(deger, 2) ile bas, if (sicaklik > 30 || nem > 70) ise tone(dudukPin, 600, 500) çal ve delay(2000) bekle."
    ],
    bonusTasks: [
      "Ek Görev 2 (Sıcaklık Alarmı): Yapacağınız bağlantı ve kodlama ile Isı 30 dereceyi geçince düdük (Pin 10) ötsün.",
      "Ek Görev 3 (Nem Alarmı): Yapacağınız bağlantı ve kodlama ile Nem %70'i geçince düdük (Pin 10) ötsün."
    ],
    trap: "DHT11.read(DHT11PIN); satırını unutursan DHT11.temperature hep 0.00 kalır! Ayrıca DHT11 yavaş sensördür, delay(2000) gerekir.",
    hint: "int chk = DHT11.read(DHT11PIN); ardından float nem = (float)DHT11.humidity; float sicaklik = (float)DHT11.temperature;",
    starterCode: `// Deney 9: DHT11 Sıcaklık/Nem + Eşik Alarmı
#include <dht11.h>
#define DHT11PIN 2
dht11 DHT11;
const int dudukPin = 10;

void setup() {
  Serial.begin(9600);
  pinMode(dudukPin, OUTPUT);
}

void loop() {
  // TODO 1: DHT11.read(DHT11PIN) çağır!

  // TODO 2: humidity ve temperature değerlerini 2 ondalıkla Seri Monitöre yazdır

  // TODO 3: sicaklik > 30 || nem > 70 ise düdüğü öttür + delay(2000)

}`,
    solutionCode: `// Deney 9: DHT11 Sıcaklık/Nem + Eşik Alarmı (Föy Tam Çözüm)
#include <dht11.h>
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

  Serial.print("Nem (%): ");
  Serial.println(nem, 2);
  Serial.print("Sicaklik (C): ");
  Serial.println(sicaklik, 2);

  if (sicaklik > 30 || nem > 70) {
    tone(dudukPin, 600, 500);
  }
  delay(2000);
}`,
    checks: [
      { label: "DHT11.read(DHT11PIN) ile sensör güncelleme (KRİTİK!)", pattern: "DHT11\\.read\\s*\\(\\s*(DHT11PIN|2)\\s*\\)" },
      { label: "DHT11.humidity ve DHT11.temperature okuma", pattern: "DHT11\\.humidity[\\s\\S]*DHT11\\.temperature|DHT11\\.temperature[\\s\\S]*DHT11\\.humidity" },
      { label: "Sıcaklık > 30 || Nem > 70 alarm koşulu", pattern: "if\\s*\\([^)]*>\\s*30\\s*\\|\\|[^)]*>\\s*70|if\\s*\\([^)]*>\\s*70\\s*\\|\\|[^)]*>\\s*30" },
      { label: "2 saniye bekleme: delay(2000)", pattern: "delay\\s*\\(\\s*2000\\s*\\)" }
    ]
  },

  {
    id: "exp10",
    num: 10,
    badge: "🔥 Final Çekirdeği · HC-SR04",
    isFinal: true,
    title: "HC-SR04 Ultrasonik Mesafe Ölçümü + 3 LED Bölgesi",
    pins: [
      "Pin 11 → TRIG (OUTPUT · Tetikleme)",
      "Pin 12 → ECHO (INPUT · Yankı)",
      "Pin 4/5/6 → Kırmızı (<10cm) · Sarı (10–20cm) · Yeşil (≥21cm)"
    ],
    hardware: {
      hcsr04: { trigPin: 11, echoPin: 12, label: "HC-SR04 Mesafe (TRIG:11 · ECHO:12)" },
      leds: [
        { pin: 4, label: "Kırmızı (<10 cm)", color: "#ef4444" },
        { pin: 5, label: "Sarı (10–20 cm)", color: "#facc15" },
        { pin: 6, label: "Yeşil (≥21 cm)", color: "#22c55e" }
      ],
      serial: true
    },
    goal: "HC-SR04'ü 2 µs LOW → 10 µs HIGH → LOW ile tetikle, pulseIn(echoPin, HIGH) süresini (sure / 2) / 29.2 ile santimetreye çevir. <10 cm Kırmızı, 10–20 cm Sarı, ≥21 cm Yeşil LED yansın!",
    steps: [
      "TRIG (11) OUTPUT, ECHO (12) INPUT ve LED'leri (4, 5, 6) OUTPUT yap.",
      "Tetikleme: digitalWrite(trigPin, LOW); delayMicroseconds(2); HIGH; delayMicroseconds(10); LOW;",
      "sure = pulseIn(echoPin, HIGH); ve uzaklik = (sure / 2) / 29.2; hesaplayıp Seri Monitöre yaz.",
      "if / else if / else ile mesafe bölgesine göre tek bir LED'i yak, sağdaki engel sürgüsünü hareket ettir!"
    ],
    bonusTasks: [
      "Ek Görev 2 (<10 cm): Yapacağınız bağlantı ve kodlama ile ölçülen mesafe 10 cm'den küçük ise kırmızı LED (Pin 4) yansın.",
      "Ek Görev 3 (10–20 cm): Yapacağınız bağlantı ve kodlama ile ölçülen mesafe 10–20 cm arası sarı LED (Pin 5) yansın.",
      "Ek Görev 4 (≥21 cm): Yapacağınız bağlantı ve kodlama ile ölçülen mesafe 21 cm ve üstü ise yeşil LED (Pin 6) yansın."
    ],
    trap: "(sure / 2) yapmadan sadece sure / 29.2 yazarsan ses gidip döndüğü için TAM 2 KAT fazla mesafe çıkar! Ayrıca tetikleme delay() değil delayMicroseconds(10) iledir!",
    hint: "uzaklik = (sure / 2) / 29.2; sonra if (uzaklik < 10) ... else if (uzaklik <= 20) ... else ...",
    starterCode: `// Deney 10: HC-SR04 Mesafe Sensörü + 3 Bölge Uyarı LED'i
const int trigPin = 11;
const int echoPin = 12;
const int ledKirmizi = 4;
const int ledSari    = 5;
const int ledYesil   = 6;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(ledKirmizi, OUTPUT);
  pinMode(ledSari, OUTPUT);
  pinMode(ledYesil, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  long sure, uzaklik;
  // TODO 1: TRIG 2us LOW -> 10us HIGH -> LOW tetikleme

  // TODO 2: pulseIn(echoPin, HIGH) ve (sure / 2) / 29.2 formülü

  // TODO 3: <10 Kırmızı, 10..20 Sarı, >=21 Yeşil LED yak
  delay(250);
}`,
    solutionCode: `// Deney 10: HC-SR04 + 3 Bölge Uyarı LED'i (Föy Tam Çözüm)
const int trigPin = 11;
const int echoPin = 12;
const int ledKirmizi = 4;
const int ledSari    = 5;
const int ledYesil   = 6;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(ledKirmizi, OUTPUT);
  pinMode(ledSari, OUTPUT);
  pinMode(ledYesil, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  long sure, uzaklik;
  digitalWrite(trigPin, LOW);  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  sure = pulseIn(echoPin, HIGH);
  uzaklik = (sure / 2) / 29.2;

  Serial.print("Uzaklik(cm) = ");
  Serial.println(uzaklik);

  if (uzaklik < 10) {
    digitalWrite(ledKirmizi, HIGH); digitalWrite(ledSari, LOW);  digitalWrite(ledYesil, LOW);
  } else if (uzaklik <= 20) {
    digitalWrite(ledKirmizi, LOW);  digitalWrite(ledSari, HIGH); digitalWrite(ledYesil, LOW);
  } else {
    digitalWrite(ledKirmizi, LOW);  digitalWrite(ledSari, LOW);  digitalWrite(ledYesil, HIGH);
  }
  delay(250);
}`,
    checks: [
      { label: "delayMicroseconds(2) ve delayMicroseconds(10) TRIG darbesi", pattern: "delayMicroseconds\\s*\\(\\s*2\\s*\\)[\\s\\S]*delayMicroseconds\\s*\\(\\s*10\\s*\\)" },
      { label: "pulseIn(echoPin, HIGH) ile yankı süresi ölçümü", pattern: "pulseIn\\s*\\(\\s*(echoPin|12)\\s*,\\s*HIGH\\s*\\)" },
      { label: "Gidiş-dönüş mesafe formülü: (sure / 2) / 29.2 veya sure / 58.2", pattern: "\\(\\s*\\w+\\s*/\\s*2\\s*\\)\\s*/\\s*29\\.2|\\w+\\s*/\\s*58\\.2" },
      { label: "3 bölgeli if / else if / else LED kontrolü", pattern: "if\\s*\\([^)]*<\\s*10[\\s\\S]*else\\s+if[\\s\\S]*else" }
    ]
  },

  {
    id: "exp11",
    num: 11,
    badge: "🔥 Final Çekirdeği · Fonksiyonlar",
    isFinal: true,
    title: "Araç Park Sensörü (mesafe() ve duduk() Fonksiyonları)",
    pins: [
      "Pin 3 → TRIG (OUTPUT)",
      "Pin 4 → ECHO (INPUT)",
      "Pin 5 → Düdük / Buzzer (OUTPUT)",
      "Pin 6/7/8 → Kırmızı / Sarı / Yeşil LED (Ek Görev 3)"
    ],
    hardware: {
      hcsr04: { trigPin: 3, echoPin: 4, label: "Park Sensörü HC-SR04 (TRIG:3 · ECHO:4)" },
      buzzer: { pin: 5, label: "Park Düdüğü (Pin 5)" },
      leds: [
        { pin: 6, label: "Kırmızı (<10 cm)", color: "#ef4444" },
        { pin: 7, label: "Sarı (10–20 cm)", color: "#facc15" },
        { pin: 8, label: "Yeşil (≥21 cm)", color: "#22c55e" }
      ],
      serial: true
    },
    goal: "Kodu modüler yaz: loop() sadece mesafe(50, 0) ve duduk(olculendeger * 10) fonksiyonlarını çağırsın! Engel 50 cm'den yaklaştıkça bip-bip sesi hızlansın; 50 cm üstündeyse sussun.",
    steps: [
      "int mesafe(int maxM, int minM) fonksiyonunu yaz: sure / 58.2 hesapla, sınır dışıysa (mes >= maxM || mes <= minM) return 0; döndür.",
      "void duduk(int gecikme) fonksiyonunu yaz: gecikme > 0 ise tone(dudukPin, 600); delay(gecikme); noTone(dudukPin); delay(gecikme); yap.",
      "loop() içinde int olculen = mesafe(50, 0); sonra duduk(olculen * 10); çağır.",
      "Sağdaki mesafe sürgüsünü 45 cm'den 8 cm'ye doğru yaklaştırıp bip-bip hızlanmasını canlı dinle!"
    ],
    bonusTasks: [
      "Ek Görev 2 (Seri Port): Yapacağınız kodlama ile mesafe ölçümü seri porttan görülsün.",
      "Ek Görev 3 (3 LED Bölgesi): Yapacağınız bağlantı ve kodlama ile ölçülen mesafe Deney 10'daki gibi kırmızı (Pin 6), sarı (Pin 7) ve yeşil (Pin 8) LED'leri yaksın."
    ],
    trap: "duduk() içinde noTone(dudukPin) yazılmazsa bip sesi kesilmez, sürekli öter! Ayrıca Deney 10'daki (sure/2)/29.2 ile buradaki sure/58.2 aynı formüldür.",
    hint: "if (gecikme <= 0) { noTone(dudukPin); return; } eklemek 50 cm üstünde gereksiz tık sesi çıkmasını önler.",
    starterCode: `// Deney 11: Modüler Araç Park Sensörü (mesafe() + duduk())
const int trigPin  = 3;
const int echoPin  = 4;
const int dudukPin = 5;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(dudukPin, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int olculen = mesafe(50, 0);
  Serial.print("Mesafe = ");
  Serial.println(olculen);
  duduk(olculen * 10);
}

int mesafe(int maxM, int minM) {
  // TODO: TRIG darbesi + pulseIn + sure / 58.2 + sınır kontrolü (return 0)
  return 0;
}

void duduk(int gecikme) {
  // TODO: gecikme > 0 ise tone -> delay -> noTone -> delay
}`,
    solutionCode: `// Deney 11: Modüler Araç Park Sensörü (Föy Tam Çözüm)
const int trigPin  = 3;
const int echoPin  = 4;
const int dudukPin = 5;

void setup() {
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(dudukPin, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int olculen = mesafe(50, 0);
  Serial.print("Mesafe(cm) = ");
  Serial.println(olculen);
  duduk(olculen * 10);
}

int mesafe(int maxM, int minM) {
  long sure, mes;
  digitalWrite(trigPin, LOW);  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  sure = pulseIn(echoPin, HIGH);
  mes = sure / 58.2;
  delay(50);
  if (mes >= maxM || mes <= minM) {
    return 0;
  }
  return mes;
}

void duduk(int gecikme) {
  if (gecikme <= 0) {
    noTone(dudukPin);
    delay(150);
    return;
  }
  tone(dudukPin, 600);
  delay(gecikme);
  noTone(dudukPin);
  delay(gecikme);
}`,
    checks: [
      { label: "int mesafe(...) fonksiyon tanımı ve return 0 sınır kontrolü", pattern: "int\\s+mesafe\\s*\\([\\s\\S]*return\\s+0" },
      { label: "sure / 58.2 (veya /2/29.2) mesafe formülü", pattern: "/\\s*58\\.2|/\\s*29\\.2" },
      { label: "void duduk(int ...) fonksiyonunda tone + noTone", pattern: "void\\s+duduk\\s*\\([\\s\\S]*tone\\s*\\([\\s\\S]*noTone\\s*\\(" },
      { label: "loop() içinde mesafe(...) ve duduk(... * 10) çağrısı", pattern: "mesafe\\s*\\([\\s\\S]*duduk\\s*\\(" }
    ]
  },

  {
    id: "exp12",
    num: 12,
    badge: "🔥 Final Çekirdeği · 16×2 LCD",
    isFinal: true,
    title: "16×2 LCD Ekran ve Seri Monitörden Canlı Yazdırma",
    pins: [
      "Pin 2 → RS  ·  Pin 3 → E",
      "Pin 4 → D4  ·  Pin 5 → D5",
      "Pin 6 → D6  ·  Pin 7 → D7"
    ],
    hardware: {
      lcd: { pins: [2, 3, 4, 5, 6, 7], label: "16×2 Karakter LCD (RS=2, E=3, D4..D7=4..7)" },
      serial: true
    },
    goal: "LiquidCrystal lcd(2, 3, 4, 5, 6, 7) ile 16×2 LCD'yi başlat; 1. satıra adını (0, 0), 2. satıra soyadını (0, 1) yazdır. Ardından Seri Monitörden metin gönderildiğinde LCD'yi temizleyip yeni metni ekrana yaz!",
    steps: [
      "#include <LiquidCrystal.h> ve LiquidCrystal lcd(2, 3, 4, 5, 6, 7); tanımla.",
      "setup() içinde lcd.begin(16, 2); ve Serial.begin(9600); başlat.",
      "lcd.setCursor(0, 0); lcd.print(\"...\"); ve lcd.setCursor(0, 1); lcd.print(\"...\"); ile iki satırı yaz.",
      "loop() içinde Serial.available() > 0 olunca Serial.readString() okuyup lcd.clear(); lcd.setCursor(0, 0); lcd.print(metin); yap. Sağdaki Seri Monitörden mesaj gönderip LCD'nin değiştiğini gör!"
    ],
    bonusTasks: [
      "Ek Görev 2 (Ad-Soyad 2 Satır): Yapacağınız kodlama değişikliği ile kendi adınızı 1. satıra (0, 0), soyadınızı 2. satıra (0, 1) yazdırınız.",
      "Ek Görev 3 (Seri Monitörden LCD): Seri monitörde klavyeden yazdığınız yazının anında LCD ekranda görünmesini sağlayınız."
    ],
    trap: "EN BÜYÜK LCD TUZAĞI: lcd.setCursor(sutun, satir) — ÖNCE SÜTUN, SONRA SATIR! (1, 0) 2. satır değil, 1. satırın 2. sütunudur. 2. satır başı (0, 1)'dir! Ve lcd.clear() unutulursa eski harfler kalır.",
    hint: "LiquidCrystal lcd(2, 3, 4, 5, 6, 7); → lcd.begin(16, 2); → lcd.setCursor(0, 1);",
    starterCode: `// Deney 12: 16×2 LCD Ekran + Seri Monitörden Yazdırma
#include <LiquidCrystal.h>
LiquidCrystal lcd(2, 3, 4, 5, 6, 7);

void setup() {
  // TODO: lcd.begin(16, 2), Serial.begin(9600), 1. ve 2. satıra adını/soyadını yaz

}

void loop() {
  // TODO: Serial.available() > 0 ise Serial.readString() oku, lcd.clear() yapıp LCD'ye yaz
  delay(100);
}`,
    solutionCode: `// Deney 12: 16×2 LCD + Seri Monitör (Föy Tam Çözüm)
#include <LiquidCrystal.h>
LiquidCrystal lcd(2, 3, 4, 5, 6, 7);

void setup() {
  lcd.begin(16, 2);
  Serial.begin(9600);
  lcd.setCursor(0, 0);
  lcd.print("Adiniz Soyadiniz");
  lcd.setCursor(0, 1);
  lcd.print("COMU BP2");
}

void loop() {
  if (Serial.available() > 0) {
    String metin = Serial.readString();
    lcd.clear();
    lcd.setCursor(0, 0);
    lcd.print(metin);
    Serial.print("LCD yazildi: ");
    Serial.println(metin);
  }
  delay(100);
}`,
    checks: [
      { label: "LiquidCrystal lcd(2, 3, 4, 5, 6, 7) pin sırası", pattern: "LiquidCrystal\\s+lcd\\s*\\(\\s*2\\s*,\\s*3\\s*,\\s*4\\s*,\\s*5\\s*,\\s*6\\s*,\\s*7\\s*\\)" },
      { label: "lcd.begin(16, 2) başlatma", pattern: "lcd\\.begin\\s*\\(\\s*16\\s*,\\s*2\\s*\\)" },
      { label: "lcd.setCursor(0, 0) ve 2. satır için lcd.setCursor(0, 1)", pattern: "lcd\\.setCursor\\s*\\(\\s*0\\s*,\\s*0\\s*\\)[\\s\\S]*lcd\\.setCursor\\s*\\(\\s*0\\s*,\\s*1\\s*\\)" },
      { label: "Seri Monitör -> lcd.clear() -> lcd.print(...)", pattern: "Serial\\.available\\s*\\(\\s*\\)[\\s\\S]*Serial\\.readString\\s*\\(\\s*\\)[\\s\\S]*lcd\\.clear\\s*\\(\\s*\\)[\\s\\S]*lcd\\.print" }
    ]
  },

  {
    id: "exp13",
    num: 13,
    badge: "🔥 Paralel · Deney 7 (Çift PWM)",
    isFinal: true,
    title: "POT ile Çift PWM LED Ters Parlaklık (Dimmer)",
    pins: [
      "Pin A0 → Radyo POT (0–1023)",
      "Pin ~10 → Mavi LED (parlaklik)",
      "Pin ~9 → Turuncu LED (255 - parlaklik)"
    ],
    hardware: {
      pot: { pin: 14, label: "Radyo POT (A0 · 0–1023)" },
      leds: [
        { pin: 10, label: "Mavi LED (~10)", color: "#38bdf8", pwm: true },
        { pin: 9, label: "Turuncu LED (~9)", color: "#fb923c", pwm: true }
      ],
      serial: true
    },
    goal: "A0 potansiyometresini okuyup map() ile 0–255 aralığına çevir. Mavi LED (~10) parlaklıkla artarken Turuncu LED (~9) tam tersi (255 - parlaklik) kısılsın; iki değeri Seri Monitöre yazdır.",
    steps: [
      "Pin 10 ve Pin 9'u OUTPUT, Serial.begin(9600) başlat.",
      "pot = analogRead(A0); parlaklik = map(pot, 0, 1023, 0, 255);",
      "analogWrite(10, parlaklik); ve analogWrite(9, 255 - parlaklik); yaz.",
      "Serial.print ile iki PWM değerini karşılaştır."
    ],
    bonusTasks: [
      "Ek Görev: POT tam ortadayken (512) iki LED'in yaklaşık 127'de eşit yandığını gözlemle!"
    ],
    trap: "255 - parlaklik yerine 1023 - pot yazarsan ters PWM değeri taşar (mod 256) ve LED kırpışır!",
    hint: "int ters = 255 - parlaklik; analogWrite(9, ters);",
    starterCode: `// Deney 13 (Paralel): Çift PWM LED Ters Parlaklık
const int potPin = A0;
const int ledMavi = 10;
const int ledTuruncu = 9;

void setup() {
  pinMode(ledMavi, OUTPUT);
  pinMode(ledTuruncu, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  // TODO: analogRead -> map(0,1023,0,255) -> analogWrite (normal & 255 - parlaklik)
  delay(80);
}`,
    solutionCode: `// Deney 13 (Paralel): Çift PWM LED Ters Parlaklık
const int potPin = A0;
const int ledMavi = 10;
const int ledTuruncu = 9;

void setup() {
  pinMode(ledMavi, OUTPUT);
  pinMode(ledTuruncu, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int pot = analogRead(potPin);
  int parlaklik = map(pot, 0, 1023, 0, 255);
  int ters = 255 - parlaklik;

  analogWrite(ledMavi, parlaklik);
  analogWrite(ledTuruncu, ters);

  Serial.print("Mavi=");
  Serial.print(parlaklik);
  Serial.print(" Turuncu=");
  Serial.println(ters);
  delay(80);
}`,
    checks: [
      { label: "analogRead(...) ile POT okuma", pattern: "analogRead\\s*\\(" },
      { label: "map(..., 0, 1023, 0, 255) dönüşümü", pattern: "map\\s*\\([^,]+,\\s*0\\s*,\\s*1023\\s*,\\s*0\\s*,\\s*255\\s*\\)" },
      { label: "Ters PWM hesabı: 255 - ...", pattern: "255\\s*-\\s*\\w+" },
      { label: "İki farklı analogWrite(...) çıkışı", pattern: "analogWrite\\s*\\([\\s\\S]*analogWrite\\s*\\(" }
    ]
  },

  {
    id: "exp14",
    num: 14,
    badge: "🔥 Paralel · Deney 8 (Bariyer)",
    isFinal: true,
    title: "Akıllı Otopark Bariyeri (POT + Servo 0°–90° + LED)",
    pins: [
      "Pin 2 → Bariyer Servo1 (0° Kapalı · 90° Açık)",
      "Pin A0 → Kontrol POT (0–1023)",
      "Pin 4 → Kırmızı LED (<60°) · Pin 6 → Yeşil LED (≥60°)"
    ],
    hardware: {
      pot: { pin: 14, label: "Bariyer POT (A0 · 0–1023)" },
      servo: { pin: 2, label: "Bariyer Servo (Pin 2)" },
      leds: [
        { pin: 4, label: "Kapalı (<60°)", color: "#ef4444" },
        { pin: 6, label: "Açık (≥60°)", color: "#22c55e" }
      ],
      serial: true
    },
    goal: "Servo bariyerini POT ile 0°–90° aralığında sür. Açı 60° ve üstündeyse Yeşil LED (Pin 6), altındaysa Kırmızı LED (Pin 4) yansın ve durumu Seri Monitöre bas.",
    steps: [
      "#include <Servo.h> ve Servo bariyer; tanımla.",
      "setup() içinde bariyer.attach(2), pinMode(4, OUTPUT), pinMode(6, OUTPUT) ve Serial.begin(9600) yaz.",
      "aci = map(analogRead(A0), 0, 1023, 0, 90); bariyer.write(aci);",
      "if (aci >= 60) Yeşil HIGH / Kırmızı LOW, else Kırmızı HIGH / Yeşil LOW."
    ],
    bonusTasks: [
      "Ek Görev: Açı 85° üstündeyken Seri Monitöre 'TAM ACIK' yazdır!"
    ],
    trap: "Bariyer 0°–90° çalışacağı için map(..., 0, 1023, 0, 180) yazarsan motor mekanik sınırı zorlar; üst sınır 90 olmalı!",
    hint: "int aci = map(analogRead(A0), 0, 1023, 0, 90); bariyer.write(aci);",
    starterCode: `// Deney 14 (Paralel): Akıllı Otopark Bariyeri (0° - 90°)
#include <Servo.h>
Servo bariyer;
const int ledKirmizi = 4;
const int ledYesil = 6;

void setup() {
  // TODO: attach(2), pinMode, Serial.begin
}

void loop() {
  // TODO: map(0,1023,0,90) -> write -> aci >= 60 LED kontrolü
  delay(80);
}`,
    solutionCode: `// Deney 14 (Paralel): Akıllı Otopark Bariyeri (0° - 90°)
#include <Servo.h>
Servo bariyer;
const int ledKirmizi = 4;
const int ledYesil = 6;

void setup() {
  bariyer.attach(2);
  pinMode(ledKirmizi, OUTPUT);
  pinMode(ledYesil, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int aci = map(analogRead(A0), 0, 1023, 0, 90);
  bariyer.write(aci);
  Serial.print("Bariyer Aci=");
  Serial.println(aci);

  if (aci >= 60) {
    digitalWrite(ledYesil, HIGH);
    digitalWrite(ledKirmizi, LOW);
  } else {
    digitalWrite(ledYesil, LOW);
    digitalWrite(ledKirmizi, HIGH);
  }
  delay(80);
}`,
    checks: [
      { label: "#include <Servo.h> ve attach(2)", pattern: "#include\\s*<Servo\\.h>[\\s\\S]*\\.attach\\s*\\(\\s*2\\s*\\)" },
      { label: "map(..., 0, 1023, 0, 90) ile 0°–90° sınırlama", pattern: "map\\s*\\([^,]+,\\s*0\\s*,\\s*1023\\s*,\\s*0\\s*,\\s*90\\s*\\)" },
      { label: "write(...) ile servo açı komutu", pattern: "\\.write\\s*\\(" },
      { label: "aci >= 60 koşuluyla Yeşil/Kırmızı LED kontrolü", pattern: "if\\s*\\([^)]*>=\\s*60" }
    ]
  },

  {
    id: "exp15",
    num: 15,
    badge: "🔥 Paralel · Deney 9 (Sera)",
    isFinal: true,
    title: "Akıllı Sera İklim Kontrolü (DHT11 + Fan/Sulama + Alarm)",
    pins: [
      "Pin 2 → DHT11 Sensörü",
      "Pin 4 → Fan LED (Sıcaklık ≥28°C)",
      "Pin 5 → Sulama LED (Nem < %40)",
      "Pin 10 → Alarm Düdük"
    ],
    hardware: {
      dht11: { pin: 2, label: "Sera DHT11 (Pin 2)" },
      leds: [
        { pin: 4, label: "Fan (≥28°C)", color: "#ef4444" },
        { pin: 5, label: "Sulama (<%40)", color: "#38bdf8" }
      ],
      buzzer: { pin: 10, label: "Sera Alarm (Pin 10)" },
      serial: true
    },
    goal: "Sera sıcaklığı ≥ 28°C ise Fan LED (Pin 4) yanıp Pin 10 düdüğü 700 Hz kısa ötsün; nem < %40 ise Sulama LED (Pin 5) yansın. Her 2 saniyede bir değerleri Seri Monitöre bas.",
    steps: [
      "DHT11.read(DHT11PIN); çağrısını loop() başında yap.",
      "Sıcaklık >= 28 ise digitalWrite(4, HIGH) ve tone(10, 700, 300); else LOW.",
      "Nem < 40 ise digitalWrite(5, HIGH); else LOW.",
      "Seri Monitörde hem sıcaklık hem nemi bas ve delay(2000) ekle."
    ],
    bonusTasks: [
      "Ek Görev: Hem Fan hem Sulama aynı anda aktifse Seri Monitöre 'KRITIK SERA!' yazdır."
    ],
    trap: "İki koşulu if / else if ile yazarsan aynı anda hem sıcak hem kuru olduğunda sulama devreye girmez! İki ayrı bağımsız if bloğu gerekir.",
    hint: "if (sicaklik >= 28) { ... } ve ardından ayrı bir if (nem < 40) { ... } yaz.",
    starterCode: `// Deney 15 (Paralel): Akıllı Sera İklim Kontrolü
#include <dht11.h>
#define DHT11PIN 2
dht11 DHT11;
const int fanLed = 4;
const int sulamaLed = 5;
const int dudukPin = 10;

void setup() {
  Serial.begin(9600);
  pinMode(fanLed, OUTPUT);
  pinMode(sulamaLed, OUTPUT);
  pinMode(dudukPin, OUTPUT);
}

void loop() {
  // TODO: DHT11.read -> bağımsız if (sicaklik >= 28) ve if (nem < 40) -> delay(2000)
}`,
    solutionCode: `// Deney 15 (Paralel): Akıllı Sera İklim Kontrolü
#include <dht11.h>
#define DHT11PIN 2
dht11 DHT11;
const int fanLed = 4;
const int sulamaLed = 5;
const int dudukPin = 10;

void setup() {
  Serial.begin(9600);
  pinMode(fanLed, OUTPUT);
  pinMode(sulamaLed, OUTPUT);
  pinMode(dudukPin, OUTPUT);
}

void loop() {
  int chk = DHT11.read(DHT11PIN);
  float sicaklik = (float)DHT11.temperature;
  float nem = (float)DHT11.humidity;

  Serial.print("T=");
  Serial.print(sicaklik);
  Serial.print(" H=");
  Serial.println(nem);

  if (sicaklik >= 28) {
    digitalWrite(fanLed, HIGH);
    tone(dudukPin, 700, 300);
  } else {
    digitalWrite(fanLed, LOW);
  }

  if (nem < 40) {
    digitalWrite(sulamaLed, HIGH);
  } else {
    digitalWrite(sulamaLed, LOW);
  }
  delay(2000);
}`,
    checks: [
      { label: "DHT11.read(DHT11PIN) çağrısı", pattern: "DHT11\\.read\\s*\\(\\s*(DHT11PIN|2)\\s*\\)" },
      { label: "Sıcaklık >= 28 fan + tone() alarmı", pattern: "if\\s*\\([^)]*>=\\s*28[\\s\\S]*tone\\s*\\(" },
      { label: "Bağımsız nem < 40 sulama koşulu", pattern: "if\\s*\\([^)]*<\\s*40" },
      { label: "delay(2000) okuma aralığı", pattern: "delay\\s*\\(\\s*2000\\s*\\)" }
    ]
  },

  {
    id: "exp16",
    num: 16,
    badge: "🔥 Paralel · Deney 8+10 (Kapı)",
    isFinal: true,
    title: "Otomatik Sensörlü Kapı (HC-SR04 + Servo Motor)",
    pins: [
      "Pin 11 → TRIG · Pin 12 → ECHO",
      "Pin 2 → Kapı Servo (0° Kapalı · 90° Açık)",
      "Pin 4 → Kırmızı LED · Pin 6 → Yeşil LED"
    ],
    hardware: {
      hcsr04: { trigPin: 11, echoPin: 12, label: "Kapı HC-SR04 (TRIG:11 · ECHO:12)" },
      servo: { pin: 2, label: "Kapı Servo (Pin 2)" },
      leds: [
        { pin: 4, label: "Kapalı (≥15 cm)", color: "#ef4444" },
        { pin: 6, label: "Açık (<15 cm)", color: "#22c55e" }
      ],
      serial: true
    },
    goal: "Sınavda en sevilen birleşik senaryo! HC-SR04 ile mesafeyi ölç; biri 15 cm'den yakınsa kapı servosunu 90° açıp Yeşil LED'i yak, uzaklaşınca 0° kapatıp Kırmızı LED'i yak.",
    steps: [
      "#include <Servo.h> ekleyip setup() içinde kapi.attach(2), trigPin OUTPUT, echoPin INPUT tanımla.",
      "2 µs LOW → 10 µs HIGH → LOW tetik darbesiyle pulseIn(echoPin, HIGH) ölç.",
      "uzaklik = (sure / 2) / 29.2; hesaplayıp Seri Monitöre bas.",
      "if (uzaklik < 15) ise kapi.write(90) + Yeşil HIGH, else kapi.write(0) + Kırmızı HIGH."
    ],
    bonusTasks: [
      "Ek Görev: Sağdaki mesafe sürgüsünü 10 cm ve 40 cm'ye çekip kapı açılıp kapanmasını test et!"
    ],
    trap: "TRIG ve ECHO yönleri ters yazılır veya (sure / 2) unutulursa kapı ya hiç açılmaz ya da yanlış mesafede açılır!",
    hint: "if (uzaklik > 0 && uzaklik < 15) { kapi.write(90); ... } else { kapi.write(0); ... }",
    starterCode: `// Deney 16 (Paralel): Otomatik Sensörlü Kapı (HC-SR04 + Servo)
#include <Servo.h>
Servo kapi;
const int trigPin = 11;
const int echoPin = 12;
const int ledKirmizi = 4;
const int ledYesil = 6;

void setup() {
  // TODO: attach(2), pinMode, Serial.begin
}

void loop() {
  // TODO: TRIG darbesi -> pulseIn -> (sure/2)/29.2 -> uzaklik < 15 kapıyı 90° aç
  delay(200);
}`,
    solutionCode: `// Deney 16 (Paralel): Otomatik Sensörlü Kapı (HC-SR04 + Servo)
#include <Servo.h>
Servo kapi;
const int trigPin = 11;
const int echoPin = 12;
const int ledKirmizi = 4;
const int ledYesil = 6;

void setup() {
  kapi.attach(2);
  pinMode(trigPin, OUTPUT);
  pinMode(echoPin, INPUT);
  pinMode(ledKirmizi, OUTPUT);
  pinMode(ledYesil, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(trigPin, LOW);  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); delayMicroseconds(10);
  digitalWrite(trigPin, LOW);

  long sure = pulseIn(echoPin, HIGH);
  long uzaklik = (sure / 2) / 29.2;
  Serial.println(uzaklik);

  if (uzaklik > 0 && uzaklik < 15) {
    kapi.write(90);
    digitalWrite(ledYesil, HIGH);
    digitalWrite(ledKirmizi, LOW);
  } else {
    kapi.write(0);
    digitalWrite(ledYesil, LOW);
    digitalWrite(ledKirmizi, HIGH);
  }
  delay(200);
}`,
    checks: [
      { label: "#include <Servo.h> ve attach(2)", pattern: "#include\\s*<Servo\\.h>[\\s\\S]*\\.attach\\s*\\(\\s*2\\s*\\)" },
      { label: "TRIG 2µs/10µs + pulseIn(echoPin, HIGH)", pattern: "delayMicroseconds\\s*\\(\\s*10\\s*\\)[\\s\\S]*pulseIn\\s*\\(\\s*(echoPin|12)\\s*,\\s*HIGH\\s*\\)" },
      { label: "(sure / 2) / 29.2 veya / 58.2 formülü", pattern: "/\\s*29\\.2|/\\s*58\\.2" },
      { label: "< 15 koşulunda write(90) ve else write(0)", pattern: "write\\s*\\(\\s*90\\s*\\)[\\s\\S]*write\\s*\\(\\s*0\\s*\\)" }
    ]
  },

  {
    id: "exp17",
    num: 17,
    badge: "🔥 Paralel · Deney 11 (Modüler Park)",
    isFinal: true,
    title: "Modüler 3 Kademeli Park Sistemi (mesafeOlc() + uyar())",
    pins: [
      "Pin 3 → TRIG · Pin 4 → ECHO · Pin 5 → Düdük",
      "Pin 6 → Kırmızı (<12cm) · Pin 7 → Sarı (12–25cm) · Pin 8 → Yeşil (>25cm)"
    ],
    hardware: {
      hcsr04: { trigPin: 3, echoPin: 4, label: "Park HC-SR04 (TRIG:3 · ECHO:4)" },
      buzzer: { pin: 5, label: "Uyarı Düdük (Pin 5)" },
      leds: [
        { pin: 6, label: "Kritik (<12 cm)", color: "#ef4444" },
        { pin: 7, label: "Dikkat (12–25 cm)", color: "#facc15" },
        { pin: 8, label: "Güvenli (>25 cm)", color: "#22c55e" }
      ],
      serial: true
    },
    goal: "Park sensörünü iki temiz fonksiyonla yaz: int mesafeOlc() cm döndürsün, void uyar(int cm) ise 3 kademede hem doğru LED'i yaksın hem uygun hızda bip/noTone kontrolü yapsın!",
    steps: [
      "int mesafeOlc() fonksiyonunda sure / 58.2 hesaplayıp return et.",
      "void uyar(int cm) içinde <12 Kırmızı + tone(5, 900), <=25 Sarı + tone(5, 500), >25 Yeşil + noTone(5).",
      "loop() yalnız int cm = mesafeOlc(); Serial.println(cm); uyar(cm); çağırsın."
    ],
    bonusTasks: [
      "Ek Görev: 6 cm altında sürekli alarm için delay(100) yerine noTone() çağırmadan devam et."
    ],
    trap: "Önceki adımda yanan LED'i diğer kademelerde LOW yapmazsan 3 LED aynı anda yanık kalır!",
    hint: "Her else if bloğunda 3 LED'in üçüne de HIGH/LOW değeri ata.",
    starterCode: `// Deney 17 (Paralel): Modüler 3 Kademeli Park Sistemi
const int trigPin = 3;
const int echoPin = 4;
const int dudukPin = 5;
const int ledK = 6, ledS = 7, ledY = 8;

void setup() {
  pinMode(trigPin, OUTPUT); pinMode(echoPin, INPUT); pinMode(dudukPin, OUTPUT);
  pinMode(ledK, OUTPUT); pinMode(ledS, OUTPUT); pinMode(ledY, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int cm = mesafeOlc();
  Serial.println(cm);
  uyar(cm);
}

int mesafeOlc() {
  // TODO
  return 0;
}

void uyar(int cm) {
  // TODO
}`,
    solutionCode: `// Deney 17 (Paralel): Modüler 3 Kademeli Park Sistemi
const int trigPin = 3;
const int echoPin = 4;
const int dudukPin = 5;
const int ledK = 6, ledS = 7, ledY = 8;

void setup() {
  pinMode(trigPin, OUTPUT); pinMode(echoPin, INPUT); pinMode(dudukPin, OUTPUT);
  pinMode(ledK, OUTPUT); pinMode(ledS, OUTPUT); pinMode(ledY, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int cm = mesafeOlc();
  Serial.println(cm);
  uyar(cm);
}

int mesafeOlc() {
  digitalWrite(trigPin, LOW);  delayMicroseconds(2);
  digitalWrite(trigPin, HIGH); delayMicroseconds(10);
  digitalWrite(trigPin, LOW);
  long sure = pulseIn(echoPin, HIGH);
  return sure / 58.2;
}

void uyar(int cm) {
  if (cm < 12) {
    digitalWrite(ledK, HIGH); digitalWrite(ledS, LOW); digitalWrite(ledY, LOW);
    tone(dudukPin, 900); delay(120); noTone(dudukPin); delay(120);
  } else if (cm <= 25) {
    digitalWrite(ledK, LOW); digitalWrite(ledS, HIGH); digitalWrite(ledY, LOW);
    tone(dudukPin, 500); delay(300); noTone(dudukPin); delay(300);
  } else {
    digitalWrite(ledK, LOW); digitalWrite(ledS, LOW); digitalWrite(ledY, HIGH);
    noTone(dudukPin); delay(200);
  }
}`,
    checks: [
      { label: "int mesafeOlc() fonksiyonu ve return", pattern: "int\\s+mesafeOlc\\s*\\(\\s*\\)[\\s\\S]*return\\s+" },
      { label: "sure / 58.2 veya / 29.2 mesafe hesabı", pattern: "/\\s*58\\.2|/\\s*29\\.2" },
      { label: "void uyar(int ...) + tone() + noTone()", pattern: "void\\s+uyar\\s*\\(\\s*int[\\s\\S]*tone\\s*\\([\\s\\S]*noTone\\s*\\(" },
      { label: "loop() içinde mesafeOlc() ve uyar(cm) çağrısı", pattern: "mesafeOlc\\s*\\(\\s*\\)[\\s\\S]*uyar\\s*\\(" }
    ]
  },

  {
    id: "exp18",
    num: 18,
    badge: "🔥 Paralel · Deney 9+12 (LCD+DHT)",
    isFinal: true,
    title: "16×2 LCD Termometre & Eşik Alarm Ekranı",
    pins: [
      "Pin 2–7 → 16×2 LCD (RS=2, E=3, D4..D7=4..7)",
      "Pin 8 → DHT11 Sıcaklık & Nem Sensörü"
    ],
    hardware: {
      lcd: { pins: [2, 3, 4, 5, 6, 7], label: "16×2 LCD (RS=2, E=3, D4..D7=4..7)" },
      dht11: { pin: 8, label: "DHT11 Sensörü (Pin 8)" },
      serial: true
    },
    goal: "LCD ve DHT11 birleşik final senaryosu! 1. satıra sıcaklığı (0, 0), 2. satıra nemi (0, 1) yazdır; sıcaklık > 30°C ise 2. satıra 'YUKSEK SICAKLIK!' uyarısı bas.",
    steps: [
      "#include <LiquidCrystal.h> ve #include <dht11.h> dahil et (DHT11PIN 8 — LCD pinleriyle çakışmasın!).",
      "setup() içinde lcd.begin(16, 2) ve Serial.begin(9600) çağır.",
      "loop() içinde DHT11.read(DHT11PIN); ardından lcd.clear(); yap.",
      "lcd.setCursor(0, 0) ile sıcaklık; lcd.setCursor(0, 1) ile nem veya >30°C ise uyarı yaz, delay(2000) bekle."
    ],
    bonusTasks: [
      "Ek Görev: DHT11 sürgüsünü 33°C'ye çıkarıp LCD 2. satırında alarm yazısını gör!"
    ],
    trap: "DHT11'i Pin 2'ye bağlarsan LCD'nin RS (Pin 2) piniyle ÇAKIŞIR! Bu yüzden DHT11PIN 8 olarak seçildi.",
    hint: "if (t > 30) lcd.print(\"YUKSEK SICAKLIK\"); else { lcd.print(\"Nem: %\"); lcd.print(h); }",
    starterCode: `// Deney 18 (Paralel): 16×2 LCD + DHT11 Termometre Ekranı
#include <LiquidCrystal.h>
#include <dht11.h>
#define DHT11PIN 8
LiquidCrystal lcd(2, 3, 4, 5, 6, 7);
dht11 DHT11;

void setup() {
  // TODO: lcd.begin(16, 2) ve Serial.begin(9600)
}

void loop() {
  // TODO: DHT11.read -> lcd.clear -> (0,0) Sicaklik -> (0,1) Nem veya ALARM -> delay(2000)
}`,
    solutionCode: `// Deney 18 (Paralel): 16×2 LCD + DHT11 Termometre Ekranı
#include <LiquidCrystal.h>
#include <dht11.h>
#define DHT11PIN 8
LiquidCrystal lcd(2, 3, 4, 5, 6, 7);
dht11 DHT11;

void setup() {
  lcd.begin(16, 2);
  Serial.begin(9600);
}

void loop() {
  int chk = DHT11.read(DHT11PIN);
  float t = (float)DHT11.temperature;
  float h = (float)DHT11.humidity;

  lcd.clear();
  lcd.setCursor(0, 0);
  lcd.print("Sicaklik: ");
  lcd.print(t);

  lcd.setCursor(0, 1);
  if (t > 30) {
    lcd.print("YUKSEK SICAKLIK!");
  } else {
    lcd.print("Nem: %");
    lcd.print(h);
  }
  delay(2000);
}`,
    checks: [
      { label: "LiquidCrystal(2, 3, 4, 5, 6, 7) ve DHT11PIN 8 (çakışmasız)", pattern: "LiquidCrystal\\s+lcd\\s*\\(\\s*2\\s*,\\s*3\\s*,\\s*4\\s*,\\s*5\\s*,\\s*6\\s*,\\s*7\\s*\\)[\\s\\S]*#define\\s+DHT11PIN\\s+8|#define\\s+DHT11PIN\\s+8[\\s\\S]*LiquidCrystal\\s+lcd\\s*\\(\\s*2\\s*,\\s*3\\s*,\\s*4\\s*,\\s*5\\s*,\\s*6\\s*,\\s*7\\s*\\)" },
      { label: "DHT11.read(DHT11PIN) okuması", pattern: "DHT11\\.read\\s*\\(\\s*(DHT11PIN|8)\\s*\\)" },
      { label: "lcd.clear() + (0, 0) + (0, 1)", pattern: "lcd\\.clear\\s*\\(\\s*\\)[\\s\\S]*setCursor\\s*\\(\\s*0\\s*,\\s*0\\s*\\)[\\s\\S]*setCursor\\s*\\(\\s*0\\s*,\\s*1\\s*\\)" },
      { label: "Sıcaklık > 30 uyarı koşulu", pattern: "if\\s*\\([^)]*>\\s*30" }
    ]
  }
];
