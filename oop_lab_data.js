/* ============================================================================
   BLG-2107 · NESNE TABANLI PROGRAMLAMA I (JAVA)
   Sanal Deney Laboratuvarı — 10 Sınav Odaklı Deney (Murat Sarı 2026 Müfredatı)
   ============================================================================ */

window.OOP_LAB_EXPERIMENTS = [
  {
    id: "oop-exp-01",
    num: 1,
    fileName: "Deney01_TiplerPrintf.java",
    title: "Veri Tipleri, Bölme, equals() & printf",
    shortTitle: "Tipler, equals & printf",
    weekTag: "H1–H3 · Temel",
    examWeight: "Temel Tuzaklar",
    isFinalCore: false,
    goal: "Java'da tam sayı bölmesi (7/2 = 3), tür dönüşümü (double), String karşılaştırmasında .equals() kuralı ve printf hizalamasını canlı konsolda doğrula.",
    steps: [
      "int stok = 7; int paket = 2; tanımla; tamBolum = stok / paket ve gercekOran = (double) stok / paket değerlerini yazdır.",
      "String cevap = new String(\"evet\"); oluştur; cevap.equals(\"evet\") sonucunu yazdır (== tuzağına düşme!).",
      "System.out.printf(\"%-10s %04d %.2f\\n\", \"Klavye\", 12, 125.5); ile hizalı tablo satırı bas."
    ],
    trap: "Hoca Tuzağı (Hafta 2 & 4): String'de == bellek adresini (referansı) karşılaştırır, yeni oluşturulan \"evet\" ile FALSE verir! İçerik için daima .equals() kullan. Ayrıca 7 / 2 Java'da 3.5 değil 3 verir.",
    starterCode: `// Deney 1: Veri Tipleri, equals() ve printf
public class Main {
  public static void main(String[] args) {
    // 1) int stok = 7; int paket = 2; -> tamBolum ve gercekOran
    // 2) String cevap = new String("evet"); -> .equals("evet") kontrolu
    // 3) System.out.printf ile hizali urun satiri yazdir

  }
}`,
    basicCode: `public class Main {
  public static void main(String[] args) {
    int stok = 7;
    int paket = 2;
    int tamBolum = stok / paket;
    double gercekOran = (double) stok / paket;
    System.out.println("Tam bolum: " + tamBolum);
    System.out.println("Gercek oran: " + gercekOran);

    String cevap = new String("evet");
    System.out.println("Esit mi: " + cevap.equals("evet"));

    System.out.printf("%-10s %04d %.2f\\n", "Klavye", 12, 125.5);
  }
}`,
    fullSolution: `public class Main {
  public static void main(String[] args) {
    int stok = 7;
    int paket = 2;
    int tamBolum = stok / paket;
    double gercekOran = (double) stok / paket;
    System.out.println("Tam bolum: " + tamBolum);
    System.out.println("Gercek oran: " + gercekOran);

    String cevap = new String("EVET");
    System.out.println("Esit mi: " + cevap.equalsIgnoreCase("evet"));

    System.out.printf("%-10s %04d %.2f\\n", "Klavye", 12, 125.5);
    System.out.printf("%-10s %04d %.2f\\n", "Fare", 5, 49.9);

    int tasma = Integer.MAX_VALUE + 1;
    System.out.println("MAX: " + Integer.MAX_VALUE);
    System.out.println("Tasma: " + tasma);
  }
}`,
    hint: "Ondalıklı bölme için (double) stok / paket yaz. printf'te %-10s metni sola yaslar, %04d sayıyı 4 haneye sıfırla tamamlar, %.2f 2 ondalık basamak gösterir.",
    basicChecks: [
      { label: "Tam sayı bölmesi (7 / 2 = 3) konsolda görünmeli", test: (code, res) => /\b3\b/.test(res.stdout) && /\/\s*paket|7\s*\/\s*2/.test(code) },
      { label: "(double) dönüşümüyle 3.5 çıktısı üretilmeli", test: (code, res) => /\(\s*double\s*\)/.test(code) && /3\.5/.test(res.stdout) },
      { label: "String için .equals() veya .equalsIgnoreCase() kullanılmalı", test: (code, res) => /\.equals(IgnoreCase)?\s*\(/.test(code) && /true/i.test(res.stdout) },
      { label: "printf ile hizalı çıktı (0012 ve 125.50) basılmalı", test: (code, res) => /System\.out\.printf/.test(code) && /0012/.test(res.stdout) && /125\.50/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: Büyük/Küçük Harf Duyarsız Kontrol + 2. Satır",
        desc: "cevap değerini \"EVET\" yapıp .equalsIgnoreCase(\"evet\") ile true döndür ve printf ile ikinci bir ürün satırı (ör. Fare) daha yazdır.",
        test: (code, res) => /\.equalsIgnoreCase\s*\(/.test(code) && (code.match(/System\.out\.printf/g) || []).length >= 2 && /true/i.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Integer.MAX_VALUE Taşma Deneyi (H2 Soru #4)",
        desc: "Integer.MAX_VALUE + 1 işlemini int değişkene atayıp konsola yazdır (32-bit taşma ile -2147483648 çıktısını gözlemle).",
        test: (code, res) => /Integer\.MAX_VALUE/.test(code) && /-2147483648/.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-02",
    num: 2,
    fileName: "Deney02_OtoparkSwitch.java",
    title: "Ok Biçimi switch & Otopark Gişesi (Ödev)",
    shortTitle: "Otopark & Ok Switch",
    weekTag: "H4 · Ödev",
    examWeight: "Klasik Algoritma",
    isFinalCore: false,
    goal: "Murat Hoca'nın 08.10.2026 Otopark Gişesi ödevini ok biçimli switch ile kur: araç katsayısı (Otomobil 1x, Motosiklet 0.5x, Minibüs 1.5x) ve süreli tarife hesapla.",
    steps: [
      "ucretHesapla(int tur, int dakika) metodunu yaz: <=15 dk 0 TL, <=60 dk 60 TL, <=180 dk 100 TL, <=360 dk 150 TL, sonrası her saat +30 TL.",
      "Araç katsayısını ok biçimli switch (tur) ile belirle: case 1 -> 1.0; case 2 -> 0.5; case 3 -> 1.5; default -> 1.0;",
      "main içinde en az 2 araç için ücreti hesaplayıp yazdır."
    ],
    trap: "Hoca Tuzağı (Hafta 4): Gece yarısını geçen kalışta (ör. 22:30 giriş -> 01:30 çıkış) çıkış < giriş olur! Eğer cikisDk < girisDk ise cikisDk += 1440 eklemezsen negatif süre çıkar. Ayrıca günlük tavan 400 TL'yi geçmemeli.",
    starterCode: `// Deney 2: Otopark Gisesi (08.10.2026 Odevi)
public class Main {
  static double ucretHesapla(int tur, int dakika) {
    // 1) sure tarifesi (<=15: 0, <=60: 60, <=180: 100, <=360: 150, sonrasi saat basi +30)
    // 2) ok bicimli switch (tur) ile katsayi (1: oto, 2: moto 0.5, 3: minibus 1.5)
    return 0;
  }

  public static void main(String[] args) {
    System.out.println("Otomobil (120 dk): " + ucretHesapla(1, 120));
    System.out.println("Minibus (120 dk): " + ucretHesapla(3, 120));
  }
}`,
    basicCode: `public class Main {
  static double ucretHesapla(int tur, int dakika) {
    double taban = 0;
    if (dakika <= 15) {
      taban = 0;
    } else if (dakika <= 60) {
      taban = 60;
    } else if (dakika <= 180) {
      taban = 100;
    } else if (dakika <= 360) {
      taban = 150;
    } else {
      int ekstraSaat = (dakika - 360 + 59) / 60;
      taban = 150 + ekstraSaat * 30;
    }

    double katsayi = 1.0;
    switch (tur) {
      case 1 -> katsayi = 1.0;
      case 2 -> katsayi = 0.5;
      case 3 -> katsayi = 1.5;
      default -> katsayi = 1.0;
    }
    return taban * katsayi;
  }

  public static void main(String[] args) {
    System.out.println("Otomobil (120 dk): " + ucretHesapla(1, 120));
    System.out.println("Minibus (120 dk): " + ucretHesapla(3, 120));
  }
}`,
    fullSolution: `public class Main {
  static int sureDakika(int girisSaat, int girisDk, int cikisSaat, int cikisDk) {
    int g = girisSaat * 60 + girisDk;
    int c = cikisSaat * 60 + cikisDk;
    if (c < g) {
      c = c + 1440;
    }
    return c - g;
  }

  static double ucretHesapla(int tur, int dakika) {
    double taban = 0;
    if (dakika <= 15) {
      taban = 0;
    } else if (dakika <= 60) {
      taban = 60;
    } else if (dakika <= 180) {
      taban = 100;
    } else if (dakika <= 360) {
      taban = 150;
    } else {
      int ekstraSaat = (dakika - 360 + 59) / 60;
      taban = 150 + ekstraSaat * 30;
    }
    if (taban > 400) {
      taban = 400;
    }

    double katsayi = 1.0;
    switch (tur) {
      case 1 -> katsayi = 1.0;
      case 2 -> katsayi = 0.5;
      case 3 -> katsayi = 1.5;
      default -> katsayi = 1.0;
    }
    return taban * katsayi;
  }

  public static void main(String[] args) {
    int ucretsizSayac = 0;
    double kasa = 0;
    int[] turler = {1, 2, 3};
    int[] sureler = {10, sureDakika(22, 30, 1, 30), 900};

    for (int i = 0; i < turler.length; i++) {
      double u = ucretHesapla(turler[i], sureler[i]);
      if (u == 0) ucretsizSayac++;
      kasa += u;
      System.out.println("Arac " + (i + 1) + " (" + sureler[i] + " dk): " + u + " TL");
    }
    System.out.println("Ucretsiz arac: " + ucretsizSayac);
    System.out.println("Toplam kasa: " + kasa + " TL");
  }
}`,
    hint: "Gece yarısı geçişinde 24 saat = 1440 dakikadır: if (c < g) c += 1440; yaz. Tavan için if (taban > 400) taban = 400; ekle.",
    basicChecks: [
      { label: "Ok biçimli switch (case ... ->) kullanılmalı", test: (code) => /switch\s*\(/.test(code) && /->/.test(code) },
      { label: "15/60/180/360 dakika kademeleri tanımlanmalı", test: (code) => /<=?\s*15/.test(code) && /<=?\s*60/.test(code) && /<=?\s*180/.test(code) },
      { label: "Otomobil (100) ve Minibüs (150) doğru hesaplanmalı", test: (code, res) => /\b100(\.0)?\b/.test(res.stdout) || /\b600(\.0)?\b/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: Gece Yarısını Geçen Süre (1440 dk kuralı)",
        desc: "sureDakika(girisSaat, girisDk, cikisSaat, cikisDk) metodunu ekle; 22:30 -> 01:30 için 180 dakika hesapla.",
        test: (code, res) => /1440/.test(code) && /\b180\b/.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Günlük 400 TL Tavan + Ücretsiz Araç & Kasa Özeti",
        desc: "Taban ücreti 400 TL ile sınırla, ücretsiz çıkan araçları sayıp toplam kasayı ekrana bas.",
        test: (code, res) => /400/.test(code) && /ucretsiz/i.test(code) && /kasa/i.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-03",
    num: 3,
    fileName: "Deney03_ParalelDiziler.java",
    title: "Paralel Diziler ve Metotlarla Stok Takibi",
    shortTitle: "Paralel Diziler",
    weekTag: "H5 · Diziler",
    examWeight: "Dizi + Metot",
    isFinalCore: false,
    goal: "Aynı indisin aynı ürüne ait olduğu paralel dizileri (kodlar, adlar, stoklar) metotlara geçirip kritik stok sayma ve stok düşme kurallarını yaz.",
    steps: [
      "kodlar, adlar ve stoklar paralel dizilerini 3 ürünle tanımla (ör. U-101 Klavye 12, U-102 Fare 4, U-103 Kulaklik 2).",
      "static int kritikSayisi(int[] stoklar, int esik) metodunu yaz; esik ve altındaki stokları say.",
      "for döngüsüyle tüm ürünleri aynı indisten (i) yazdır ve kritik ürün sayısını bas."
    ],
    trap: "Hoca Tuzağı (Hafta 5): Paralel dizilerde aynı indisin aynı ürüne ait olduğunu derleyici bilmez! Ayrıca dizi bir metoda geçirilince referans aktarılır — metot içinde stoklar[i] değişirse ana dizide de kalıcı olarak değişir (int parametrede ise değişmez).",
    starterCode: `// Deney 3: Paralel Diziler ve Metotlar
public class Main {
  static int kritikSayisi(int[] stoklar, int esik) {
    // stoklar[i] <= esik olanlari say ve dondur
    return 0;
  }

  public static void main(String[] args) {
    String[] kodlar = {"U-101", "U-102", "U-103"};
    String[] adlar = {"Klavye", "Fare", "Kulaklik"};
    int[] stoklar = {12, 4, 2};

    // Diziyi dolas ve kritikSayisi(stoklar, 5) sonucunu yazdir
  }
}`,
    basicCode: `public class Main {
  static int kritikSayisi(int[] stoklar, int esik) {
    int sayac = 0;
    for (int i = 0; i < stoklar.length; i++) {
      if (stoklar[i] <= esik) {
        sayac++;
      }
    }
    return sayac;
  }

  public static void main(String[] args) {
    String[] kodlar = {"U-101", "U-102", "U-103"};
    String[] adlar = {"Klavye", "Fare", "Kulaklik"};
    int[] stoklar = {12, 4, 2};

    for (int i = 0; i < kodlar.length; i++) {
      System.out.println(kodlar[i] + " - " + adlar[i] + " | Stok: " + stoklar[i]);
    }
    System.out.println("Kritik urun sayisi: " + kritikSayisi(stoklar, 5));
  }
}`,
    fullSolution: `public class Main {
  static int kritikSayisi(int[] stoklar, int esik) {
    int sayac = 0;
    for (int i = 0; i < stoklar.length; i++) {
      if (stoklar[i] <= esik) {
        sayac++;
      }
    }
    return sayac;
  }

  static void stokDus(String[] kodlar, int[] stoklar, String arananKod, int adet) {
    for (int i = 0; i < kodlar.length; i++) {
      if (kodlar[i].equals(arananKod)) {
        if (adet > 0 && adet <= stoklar[i]) {
          stoklar[i] = stoklar[i] - adet;
          System.out.println(arananKod + " Onaylandi, yeni stok: " + stoklar[i]);
        } else {
          System.out.println(arananKod + " Reddedildi!");
        }
        return;
      }
    }
  }

  static String enAzStokluUrun(String[] adlar, int[] stoklar) {
    int minIdx = 0;
    for (int i = 1; i < stoklar.length; i++) {
      if (stoklar[i] < stoklar[minIdx]) {
        minIdx = i;
      }
    }
    return adlar[minIdx] + " (" + stoklar[minIdx] + ")";
  }

  public static void main(String[] args) {
    String[] kodlar = {"U-101", "U-102", "U-103"};
    String[] adlar = {"Klavye", "Fare", "Kulaklik"};
    int[] stoklar = {12, 4, 2};

    for (int i = 0; i < kodlar.length; i++) {
      System.out.println(kodlar[i] + " - " + adlar[i] + " | Stok: " + stoklar[i]);
    }
    System.out.println("Kritik urun sayisi: " + kritikSayisi(stoklar, 5));
    stokDus(kodlar, stoklar, "U-101", 8);
    stokDus(kodlar, stoklar, "U-102", 10);
    System.out.println("En az stoklu: " + enAzStokluUrun(adlar, stoklar));
  }
}`,
    hint: "stokDus içinde aranan kodu .equals() ile bul; adet > 0 && adet <= stoklar[i] ise stoktan düş ve Onaylandi yaz, değilse Reddedildi yaz.",
    basicChecks: [
      { label: "kodlar, adlar, stoklar paralel dizileri ve .length kullanılmalı", test: (code) => /\.length/.test(code) && /stoklar/.test(code) },
      { label: "kritikSayisi metodu yazılmalı ve doğru sayı (2) basılmalı", test: (code, res) => /kritikSayisi\s*\(/.test(code) && /Kritik.*?:\s*2\b/i.test(res.stdout) },
      { label: "Tüm ürün satırları aynı indisten yazdırılmalı", test: (code, res) => /Klavye/.test(res.stdout) && /Fare/.test(res.stdout) && /Kulaklik/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: stokDus() Metodu (Pozitif & Yeterli Stok Kuralı)",
        desc: "stokDus(kodlar, stoklar, arananKod, adet) ekle; U-101'den 8 düş (Onaylandi -> 4), U-102'den 10 dene (Reddedildi).",
        test: (code, res) => /stokDus\s*\(/.test(code) && /Onaylandi/i.test(res.stdout) && /Reddedildi/i.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: En Az Stoklu Ürünü Bulan Metot",
        desc: "enAzStokluUrun(adlar, stoklar) metodunu yaz ve sonucu ekrana bas (Kulaklik (2)).",
        test: (code, res) => /enAzStokluUrun\s*\(/.test(code) && /Kulaklik\s*\(2\)/.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-04",
    num: 4,
    fileName: "Deney04_SinifKurucu.java",
    title: "Sınıf (Class), Kurucu (Constructor) & Kapsülleme",
    shortTitle: "Sınıf & Kurucu",
    weekTag: "H6 · OOP Temel",
    examWeight: "Yüksek",
    isFinalCore: true,
    goal: "Paralel dizilerden gerçek Nesne Yönelimli tasarıma geç: private alanlı Urun sınıfı, kurucu (constructor) ve iş kuralını bilen stokDus() metodunu yaz.",
    steps: [
      "Urun sınıfında private String kod, ad; private int fiyatKurus, stok; alanlarını tanımla.",
      "4 parametreli Urun(...) kurucusunu this.alan = parametre; ile yaz (dönüş türü yazma!).",
      "stokDus(int adet) metodunu ekle (adet <= 0 veya adet > stok ise false döndür) ve main'de new Urun(...) ile test et."
    ],
    trap: "Hoca Tuzağı (Hafta 6): Kurucunun (Constructor) adı sınıf adıyla birebir aynıdır ve ASLA dönüş türü (void bile!) yazılmaz. new işleci 3 iş yapar: yer ayırır, kurucuyu çalıştırır, referansı döndürür.",
    starterCode: `// Deney 4: Urun Sinifi, Kurucu ve Kapsulleme
class Urun {
  private String kod;
  private String ad;
  private int fiyatKurus;
  private int stok;

  // Kurucu (Constructor) ve stokDus(int adet) metodunu yaz
}

public class Main {
  public static void main(String[] args) {
    // new Urun("U-101", "Klavye", 12550, 12) olustur ve test et
  }
}`,
    basicCode: `class Urun {
  private String kod;
  private String ad;
  private int fiyatKurus;
  private int stok;

  public Urun(String kod, String ad, int fiyatKurus, int stok) {
    this.kod = kod;
    this.ad = ad;
    this.fiyatKurus = fiyatKurus;
    this.stok = stok;
  }

  public boolean stokDus(int adet) {
    if (adet <= 0 || adet > this.stok) {
      return false;
    }
    this.stok = this.stok - adet;
    return true;
  }

  public String ozet() {
    return this.kod + " " + this.ad + " | Stok: " + this.stok;
  }
}

public class Main {
  public static void main(String[] args) {
    Urun u1 = new Urun("U-101", "Klavye", 12550, 12);
    System.out.println("Satis (5): " + u1.stokDus(5));
    System.out.println("Satis (20): " + u1.stokDus(20));
    System.out.println(u1.ozet());
  }
}`,
    fullSolution: `class Urun {
  private String kod;
  private String ad;
  private int fiyatKurus;
  private int stok;

  public Urun(String kod, String ad, int fiyatKurus, int stok) {
    if (fiyatKurus < 0 || stok < 0) {
      throw new IllegalArgumentException("Fiyat veya stok negatif olamaz!");
    }
    this.kod = kod;
    this.ad = ad;
    this.fiyatKurus = fiyatKurus;
    this.stok = stok;
  }

  public boolean stokDus(int adet) {
    if (adet <= 0 || adet > this.stok) {
      return false;
    }
    this.stok = this.stok - adet;
    return true;
  }

  public boolean kritikMi() {
    return this.stok <= 5;
  }

  public String ozet() {
    return this.kod + " " + this.ad + " | Stok: " + this.stok;
  }
}

public class Main {
  public static void main(String[] args) {
    Urun u1 = new Urun("U-101", "Klavye", 12550, 12);
    System.out.println("Satis (5): " + u1.stokDus(5));
    System.out.println("Satis (20): " + u1.stokDus(20));
    System.out.println(u1.ozet());

    Urun[] depo = {
      u1,
      new Urun("U-102", "Fare", 4500, 3),
      new Urun("U-103", "Kulaklik", 8900, 5)
    };
    for (int i = 0; i < depo.length; i++) {
      if (depo[i].kritikMi()) {
        System.out.println("KRITIK: " + depo[i].ozet());
      }
    }

    try {
      Urun hatali = new Urun("U-999", "Bozuk", -100, 2);
    } catch (IllegalArgumentException e) {
      System.out.println("Hata yakalandi: " + e.getMessage());
    }
  }
}`,
    hint: "Kurucuda negatif değer yakalamak için if (fiyatKurus < 0 || stok < 0) throw new IllegalArgumentException(\"...\"); yazıp main içinde try/catch ile yakala.",
    basicChecks: [
      { label: "private alanlar ve parametreli Urun kurucusu (this.*) yazılmalı", test: (code) => /private\s+/.test(code) && /public\s+Urun\s*\(/.test(code) && /this\./.test(code) },
      { label: "stokDus(5) true, stokDus(20) false dönüp stok 7 kalmalı", test: (code, res) => /true/.test(res.stdout) && /false/.test(res.stdout) && /Stok:\s*7\b/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: kritikMi() + Urun[] Nesne Dizisi",
        desc: "Urun sınıfına boolean kritikMi() { return stok <= 5; } ekle, Urun[] depo dizisinde kritik ürünleri yazdır.",
        test: (code, res) => /kritikMi\s*\(/.test(code) && /Urun\s*\[\s*\]/.test(code) && /KRITIK/i.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Kurucuda IllegalArgumentException Koruması",
        desc: "Negatif fiyat veya stokta throw new IllegalArgumentException fırlat; main'de try/catch ile yakala.",
        test: (code, res) => /throw\s+new\s+IllegalArgumentException/.test(code) && /catch\s*\(/.test(code) && /Hata/i.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-05",
    num: 5,
    fileName: "Deney05_KalitimOverride.java",
    title: "Kalıtım (extends, super) ve @Override",
    shortTitle: "Kalıtım & Override",
    weekTag: "H7 · Kalıtım",
    examWeight: "Çok Yüksek",
    isFinalCore: true,
    goal: "Urun üst sınıfından FizikselUrun alt sınıfını extends ile türet, üst kurucuyu super(...) ile çağır ve kargoKurus() metodunu @Override ile ez.",
    steps: [
      "Urun sınıfına protected String kod, ad; protected int fiyatKurus; ve varsayılan public int kargoKurus() { return 0; } ekle.",
      "class FizikselUrun extends Urun yaz; int gram alanını ekle, kurucuda ilk satırda super(kod, ad, fiyatKurus); çağır.",
      "@Override public int kargoKurus() metodunda gram <= 1000 ise 3000, değilse 5000 döndür."
    ],
    trap: "Hoca Tuzağı (Hafta 7): Alt sınıf kurucusunda super(...) çağrısı HER ZAMAN ilk satırda olmalıdır! @Override notasyonu zorunlu değil gibi görünse de metot imzasında harf hatası yaparsan derleyicinin seni yakalamasını sağlar.",
    starterCode: `// Deney 5: Kalitim (extends, super) ve @Override
class Urun {
  protected String kod;
  protected String ad;
  protected int fiyatKurus;

  public Urun(String kod, String ad, int fiyatKurus) {
    this.kod = kod;
    this.ad = ad;
    this.fiyatKurus = fiyatKurus;
  }

  public int kargoKurus() {
    return 0;
  }
}

// FizikselUrun extends Urun sinifini yaz

public class Main {
  public static void main(String[] args) {
    // Klavye (800g) ve Monitor (3500g) olusturup kargoKurus() yazdir
  }
}`,
    basicCode: `class Urun {
  protected String kod;
  protected String ad;
  protected int fiyatKurus;

  public Urun(String kod, String ad, int fiyatKurus) {
    this.kod = kod;
    this.ad = ad;
    this.fiyatKurus = fiyatKurus;
  }

  public int kargoKurus() {
    return 0;
  }
}

class FizikselUrun extends Urun {
  private int gram;

  public FizikselUrun(String kod, String ad, int fiyatKurus, int gram) {
    super(kod, ad, fiyatKurus);
    this.gram = gram;
  }

  @Override
  public int kargoKurus() {
    return gram <= 1000 ? 3000 : 5000;
  }
}

public class Main {
  public static void main(String[] args) {
    FizikselUrun klavye = new FizikselUrun("U-101", "Klavye", 12550, 800);
    FizikselUrun monitor = new FizikselUrun("U-102", "Monitor", 45000, 3500);
    System.out.println("Klavye kargo: " + klavye.kargoKurus());
    System.out.println("Monitor kargo: " + monitor.kargoKurus());
  }
}`,
    fullSolution: `class Urun {
  protected String kod;
  protected String ad;
  protected int fiyatKurus;

  public Urun(String kod, String ad, int fiyatKurus) {
    this.kod = kod;
    this.ad = ad;
    this.fiyatKurus = fiyatKurus;
  }

  public int kargoKurus() {
    return 0;
  }

  public int toplamTutarKurus() {
    return this.fiyatKurus + this.kargoKurus();
  }
}

class FizikselUrun extends Urun {
  private int gram;

  public FizikselUrun(String kod, String ad, int fiyatKurus, int gram) {
    super(kod, ad, fiyatKurus);
    this.gram = gram;
  }

  @Override
  public int kargoKurus() {
    return this.gram <= 1000 ? 3000 : 5000;
  }
}

class DijitalUrun extends Urun {
  private String format;

  public DijitalUrun(String kod, String ad, int fiyatKurus, String format) {
    super(kod, ad, fiyatKurus);
    this.format = format;
  }

  @Override
  public int kargoKurus() {
    return 0;
  }

  public String indirmeBilgisi() {
    return this.ad + " (" + this.format + ")";
  }
}

public class Main {
  public static void main(String[] args) {
    FizikselUrun klavye = new FizikselUrun("U-101", "Klavye", 12550, 800);
    FizikselUrun monitor = new FizikselUrun("U-102", "Monitor", 45000, 3500);
    DijitalUrun ekitap = new DijitalUrun("U-201", "Java Kitabi", 9900, "PDF");

    System.out.println("Klavye kargo: " + klavye.kargoKurus() + " | Toplam: " + klavye.toplamTutarKurus());
    System.out.println("Monitor kargo: " + monitor.kargoKurus() + " | Toplam: " + monitor.toplamTutarKurus());
    System.out.println("Dijital: " + ekitap.indirmeBilgisi() + " | Toplam: " + ekitap.toplamTutarKurus());
  }
}`,
    hint: "toplamTutarKurus() üst sınıfta (Urun) tanımlansa bile this.kargoKurus() çağrısı alt sınıftaki ezilmiş metodu çalıştırır!",
    basicChecks: [
      { label: "FizikselUrun extends Urun ve super(...) kullanılmalı", test: (code) => /class\s+FizikselUrun\s+extends\s+Urun/.test(code) && /super\s*\(/.test(code) },
      { label: "@Override ile kargoKurus() ezilmeli", test: (code) => /@Override/.test(code) && /kargoKurus\s*\(/.test(code) },
      { label: "Klavye (3000) ve Monitor (5000) kargoları basılmalı", test: (code, res) => /3000/.test(res.stdout) && /5000/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: DijitalUrun Alt Sınıfı",
        desc: "DijitalUrun extends Urun yaz, kargoKurus() = 0 ve indirmeBilgisi() metodunu çağır.",
        test: (code, res) => /class\s+DijitalUrun\s+extends\s+Urun/.test(code) && /indirmeBilgisi\s*\(/.test(code) && /PDF|Dijital/i.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Üst Sınıfta toplamTutarKurus()",
        desc: "Urun içinde fiyatKurus + kargoKurus() döndüren toplamTutarKurus() ekle; Klavye için 15550, Dijital için 9900 çıktısını gör.",
        test: (code, res) => /toplamTutarKurus\s*\(/.test(code) && /15550/.test(res.stdout) && /9900/.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-06",
    num: 6,
    fileName: "Deney06_DinamikBaglama.java",
    title: "★ Derleme Türü vs Çalışma Türü (Dinamik Bağlama)",
    shortTitle: "★ Dinamik Bağlama",
    weekTag: "H8 · ★ KESİN ÇIKAR",
    examWeight: "SINAVDA KESİN!",
    isFinalCore: true,
    goal: "Murat Hoca'nın 'KESİN SINAVDA SORU GELİR' dediği kuralı canlı simülatörde yaşa: Tek bir Urun u değişkenine farklı alt nesneler ata, derleme türü sabit kalırken JVM'in doğru gövdeyi seçtiğini gör.",
    steps: [
      "Tek bir Urun u; değişkeni bildir (Derleme Zamanı Türü = Urun — asla değişmez!).",
      "u'ya sırasıyla Klavye (800g), Monitör (3500g) ve E-Kitap (DijitalUrun) nesnelerini ata.",
      "Her atamadan sonra AYNI u.kargoKurus() çağrısını yapıp 3000, 5000 ve 0 çıktısını al."
    ],
    trap: "Hoca Tuzağı (26.11.2026 Defterin): Nesne Urun değişkenine konunca Urun'a DÖNÜŞMEZ! Değişkene başka nesne atanırsa Çalışma Zamanı Türü (Runtime Type) değişir, Derleme Zamanı Türü (Static Type) değişmez. Derleyici yalnız Urun'daki metotlara izin verir; hangi gövdenin çalışacağını JVM seçer.",
    starterCode: `// Deney 6: Derleme Turu vs Calisma Turu (Dinamik Baglama)
class Urun {
  protected String ad;
  public Urun(String ad) { this.ad = ad; }
  public int kargoKurus() { return 0; }
}

class FizikselUrun extends Urun {
  private int gram;
  public FizikselUrun(String ad, int gram) {
    super(ad);
    this.gram = gram;
  }
  @Override
  public int kargoKurus() {
    return this.gram <= 1000 ? 3000 : 5000;
  }
}

class DijitalUrun extends Urun {
  public DijitalUrun(String ad) { super(ad); }
  @Override
  public int kargoKurus() { return 0; }
}

public class Main {
  public static void main(String[] args) {
    // Tek bir "Urun u;" degiskeni olustur, sirayla 3 nesneyi ata ve u.kargoKurus() yazdir
  }
}`,
    basicCode: `class Urun {
  protected String ad;
  public Urun(String ad) { this.ad = ad; }
  public int kargoKurus() { return 0; }
}

class FizikselUrun extends Urun {
  private int gram;
  public FizikselUrun(String ad, int gram) {
    super(ad);
    this.gram = gram;
  }
  @Override
  public int kargoKurus() {
    return this.gram <= 1000 ? 3000 : 5000;
  }
}

class DijitalUrun extends Urun {
  public DijitalUrun(String ad) { super(ad); }
  @Override
  public int kargoKurus() { return 0; }
}

public class Main {
  public static void main(String[] args) {
    Urun u;

    u = new FizikselUrun("Klavye", 800);
    System.out.println("Klavye kargo: " + u.kargoKurus());

    u = new FizikselUrun("Monitor", 3500);
    System.out.println("Monitor kargo: " + u.kargoKurus());

    u = new DijitalUrun("E-Kitap");
    System.out.println("E-Kitap kargo: " + u.kargoKurus());
  }
}`,
    fullSolution: `class Urun {
  protected String ad;
  public Urun(String ad) { this.ad = ad; }
  public int kargoKurus() { return 0; }
}

class FizikselUrun extends Urun {
  private int gram;
  public FizikselUrun(String ad, int gram) {
    super(ad);
    this.gram = gram;
  }
  @Override
  public int kargoKurus() {
    return this.gram <= 1000 ? 3000 : 5000;
  }
}

class HizliKargoUrun extends FizikselUrun {
  public HizliKargoUrun(String ad, int gram) {
    super(ad, gram);
  }
  @Override
  public int kargoKurus() {
    return super.kargoKurus() + 2000;
  }
}

class DijitalUrun extends Urun {
  public DijitalUrun(String ad) { super(ad); }
  @Override
  public int kargoKurus() { return 0; }
}

public class Main {
  public static void main(String[] args) {
    Urun u;

    u = new FizikselUrun("Klavye", 800);
    System.out.println(u.getClass().getSimpleName() + " -> " + u.kargoKurus());

    u = new FizikselUrun("Monitor", 3500);
    System.out.println(u.getClass().getSimpleName() + " -> " + u.kargoKurus());

    u = new DijitalUrun("E-Kitap");
    System.out.println(u.getClass().getSimpleName() + " -> " + u.kargoKurus());

    u = new HizliKargoUrun("Ekspres Kasa", 3500);
    System.out.println(u.getClass().getSimpleName() + " -> " + u.kargoKurus());
  }
}`,
    hint: "HizliKargoUrun extends FizikselUrun sınıfında super.kargoKurus() + 2000 diyerek üst sınıfın hesabına +2000 ekleyebilirsin. Çalışma zamanı sınıf adını u.getClass().getSimpleName() verir.",
    basicChecks: [
      { label: "Tek bir üst tür değişkeni (Urun u) tanımlanmalı", test: (code) => /\bUrun\s+u\b/.test(code) },
      { label: "u değişkenine hem FizikselUrun hem DijitalUrun atanmalı", test: (code) => /new\s+FizikselUrun\s*\(/.test(code) && /new\s+DijitalUrun\s*\(/.test(code) },
      { label: "Aynı u.kargoKurus() çağrısından 3000, 5000 ve 0 çıkmalı", test: (code, res) => /3000/.test(res.stdout) && /5000/.test(res.stdout) && /\b0\b/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: HizliKargoUrun (super.kargoKurus() + 2000)",
        desc: "FizikselUrun'dan türeyen HizliKargoUrun ekle, super.kargoKurus() + 2000 döndür ve 3500g ürün için 7000 çıktısını al.",
        test: (code, res) => /class\s+HizliKargoUrun\s+extends\s+FizikselUrun/.test(code) && /super\.kargoKurus\s*\(/.test(code) && /7000/.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Çalışma Zamanı Türünü Yazdır",
        desc: "u.getClass().getSimpleName() ile her atamada değişen çalışma zamanı sınıf adını konsola bas.",
        test: (code, res) => /getClass\s*\(\s*\)\.getSimpleName\s*\(\s*\)/.test(code) && /FizikselUrun/.test(res.stdout) && /DijitalUrun/.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-07",
    num: 7,
    fileName: "Deney07_ListPolymorphism.java",
    title: "List<Urun> Üzerinde Çok Biçimlilik",
    shortTitle: "Listede Polymorphism",
    weekTag: "H8 · Polymorphism",
    examWeight: "Çok Yüksek",
    isFinalCore: true,
    goal: "Farklı alt sınıf nesnelerini tek bir List<Urun> koleksiyonunda topla ve if/instanceof yazmadan tek bir for-each döngüsüyle toplam kargo hesapla.",
    steps: [
      "List<Urun> sepet = new ArrayList<>(); oluşturup Klavye (800g), Monitör (3500g) ve E-Kitap ekle.",
      "static int toplamKargo(List<Urun> liste) metodunu for (Urun u : liste) ile yaz.",
      "Toplam kargoyu yazdır (3000 + 5000 + 0 = 8000)."
    ],
    trap: "Hoca Tuzağı (Hafta 8): List<Urun> listesine alt sınıf eklemek otomatik upcasting'dir. Döngüde if (u instanceof ...) yazmak yerine her nesnenin kendi kargoKurus() metodunu çağırmak gerçek çok biçimliliktir.",
    starterCode: `// Deney 7: Listede Cok Bicimlilik
class Urun {
  protected String ad;
  protected int fiyatKurus;
  public Urun(String ad, int fiyatKurus) {
    this.ad = ad;
    this.fiyatKurus = fiyatKurus;
  }
  public int kargoKurus() { return 0; }
}

class FizikselUrun extends Urun {
  private int gram;
  public FizikselUrun(String ad, int fiyatKurus, int gram) {
    super(ad, fiyatKurus);
    this.gram = gram;
  }
  @Override
  public int kargoKurus() { return this.gram <= 1000 ? 3000 : 5000; }
}

class DijitalUrun extends Urun {
  public DijitalUrun(String ad, int fiyatKurus) { super(ad, fiyatKurus); }
  @Override
  public int kargoKurus() { return 0; }
}

public class Main {
  static int toplamKargo(List<Urun> liste) {
    // for (Urun u : liste) ile toplam kargoyu hesapla
    return 0;
  }

  public static void main(String[] args) {
    // List<Urun> sepet olustur, 3 urun ekle ve toplamKargo(sepet) yazdir
  }
}`,
    basicCode: `class Urun {
  protected String ad;
  protected int fiyatKurus;
  public Urun(String ad, int fiyatKurus) {
    this.ad = ad;
    this.fiyatKurus = fiyatKurus;
  }
  public int kargoKurus() { return 0; }
}

class FizikselUrun extends Urun {
  private int gram;
  public FizikselUrun(String ad, int fiyatKurus, int gram) {
    super(ad, fiyatKurus);
    this.gram = gram;
  }
  @Override
  public int kargoKurus() { return this.gram <= 1000 ? 3000 : 5000; }
}

class DijitalUrun extends Urun {
  public DijitalUrun(String ad, int fiyatKurus) { super(ad, fiyatKurus); }
  @Override
  public int kargoKurus() { return 0; }
}

public class Main {
  static int toplamKargo(List<Urun> liste) {
    int toplam = 0;
    for (Urun u : liste) {
      toplam += u.kargoKurus();
    }
    return toplam;
  }

  public static void main(String[] args) {
    List<Urun> sepet = new ArrayList<>();
    sepet.add(new FizikselUrun("Klavye", 12550, 800));
    sepet.add(new FizikselUrun("Monitor", 45000, 3500));
    sepet.add(new DijitalUrun("E-Kitap", 9900));

    System.out.println("Toplam kargo: " + toplamKargo(sepet));
  }
}`,
    fullSolution: `class Urun {
  protected String ad;
  protected int fiyatKurus;
  public Urun(String ad, int fiyatKurus) {
    this.ad = ad;
    this.fiyatKurus = fiyatKurus;
  }
  public int kargoKurus() { return 0; }
  public int getFiyatKurus() { return this.fiyatKurus; }
}

class FizikselUrun extends Urun {
  private int gram;
  public FizikselUrun(String ad, int fiyatKurus, int gram) {
    super(ad, fiyatKurus);
    this.gram = gram;
  }
  @Override
  public int kargoKurus() { return this.gram <= 1000 ? 3000 : 5000; }
}

class DijitalUrun extends Urun {
  public DijitalUrun(String ad, int fiyatKurus) { super(ad, fiyatKurus); }
  @Override
  public int kargoKurus() { return 0; }
}

public class Main {
  static int toplamKargo(List<Urun> liste) {
    int toplam = 0;
    for (Urun u : liste) {
      toplam += u.kargoKurus();
    }
    return toplam;
  }

  static int genelToplam(List<Urun> liste) {
    int toplam = 0;
    for (Urun u : liste) {
      toplam += u.getFiyatKurus() + u.kargoKurus();
    }
    return toplam;
  }

  static int kargoluUrunSayisi(List<Urun> liste) {
    int sayac = 0;
    for (Urun u : liste) {
      if (u.kargoKurus() > 0) {
        sayac++;
      }
    }
    return sayac;
  }

  public static void main(String[] args) {
    List<Urun> sepet = new ArrayList<>();
    sepet.add(new FizikselUrun("Klavye", 12550, 800));
    sepet.add(new FizikselUrun("Monitor", 45000, 3500));
    sepet.add(new DijitalUrun("E-Kitap", 9900));

    System.out.println("Toplam kargo: " + toplamKargo(sepet));
    System.out.println("Genel toplam: " + genelToplam(sepet));
    System.out.println("Kargolu urun: " + kargoluUrunSayisi(sepet));
  }
}`,
    hint: "Genel toplam = 12550 + 45000 + 9900 + 8000 = 75450 kuruş. Kargolu ürün sayısı = 2.",
    basicChecks: [
      { label: "List<Urun> = new ArrayList<>() tanımlanıp .add() ile doldurulmalı", test: (code) => /List<\s*Urun\s*>/.test(code) && /\.add\s*\(/.test(code) },
      { label: "for (Urun u : liste) döngüsü kullanılmalı", test: (code) => /for\s*\(\s*Urun\s+\w+\s*:/.test(code) },
      { label: "Toplam kargo 8000 olarak hesaplanmalı", test: (code, res) => /8000/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: genelToplam(List<Urun>) Metodu",
        desc: "Tüm ürünlerin fiyat + kargo toplamını hesaplayan genelToplam metodunu yaz (75450).",
        test: (code, res) => /genelToplam\s*\(/.test(code) && /75450/.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: kargoluUrunSayisi(List<Urun>)",
        desc: "u.kargoKurus() > 0 koşuluyla kargo gerektiren ürün adedini bul ve yazdır (2).",
        test: (code, res) => /kargoluUrunSayisi\s*\(/.test(code) && /Kargolu.*?:\s*2\b/i.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-08",
    num: 8,
    fileName: "Deney08_CastingInstanceof.java",
    title: "Upcasting, Downcasting & ClassCastException",
    shortTitle: "Cast & instanceof",
    weekTag: "H8 · Tür Dönüşümü",
    examWeight: "Yüksek",
    isFinalCore: true,
    goal: "Üst tür değişkeninden alt türe özel metoda erişmek için instanceof ile güvenli downcasting yap; yanlış dönüşümün çalışma zamanında ClassCastException fırlattığını kanıtla.",
    steps: [
      "Urun u = new FizikselUrun(\"Klavye\", 800); ile upcasting yap (otomatik, parantezsiz).",
      "if (u instanceof FizikselUrun) içinde FizikselUrun f = (FizikselUrun) u; downcasting yapıp f.getGram() yazdır.",
      "Alt tür değişkeninin yeni bir nesne üretmediğini, sadece görünen metotları artırdığını sağdaki Stack/Heap şemasında izle."
    ],
    trap: "Hoca Tuzağı (26.11.2026 Defterin): Dönüşüm yeni nesne üretmez ve nesneyi değiştirmez! Yanlış alt türe dönüşüm derlenir ama çalışırken ClassCastException verir. Kardeş türler arası dönüşüm ((DijitalUrun) klavye) ise derleme zamanında reddedilir!",
    starterCode: `// Deney 8: Upcasting, Downcasting ve instanceof
class Urun {
  protected String ad;
  public Urun(String ad) { this.ad = ad; }
}

class FizikselUrun extends Urun {
  private int gram;
  public FizikselUrun(String ad, int gram) {
    super(ad);
    this.gram = gram;
  }
  public int getGram() { return this.gram; }
}

class DijitalUrun extends Urun {
  private String link;
  public DijitalUrun(String ad, String link) {
    super(ad);
    this.link = link;
  }
  public String getLink() { return this.link; }
}

public class Main {
  public static void main(String[] args) {
    Urun u = new FizikselUrun("Klavye", 800);
    // instanceof ile guvenli downcasting yap ve f.getGram() yazdir
  }
}`,
    basicCode: `class Urun {
  protected String ad;
  public Urun(String ad) { this.ad = ad; }
}

class FizikselUrun extends Urun {
  private int gram;
  public FizikselUrun(String ad, int gram) {
    super(ad);
    this.gram = gram;
  }
  public int getGram() { return this.gram; }
}

class DijitalUrun extends Urun {
  private String link;
  public DijitalUrun(String ad, String link) {
    super(ad);
    this.link = link;
  }
  public String getLink() { return this.link; }
}

public class Main {
  public static void main(String[] args) {
    Urun u = new FizikselUrun("Klavye", 800);
    if (u instanceof FizikselUrun) {
      FizikselUrun f = (FizikselUrun) u;
      System.out.println("Agirlik: " + f.getGram() + " gr");
    }
  }
}`,
    fullSolution: `class Urun {
  protected String ad;
  public Urun(String ad) { this.ad = ad; }
}

class FizikselUrun extends Urun {
  private int gram;
  public FizikselUrun(String ad, int gram) {
    super(ad);
    this.gram = gram;
  }
  public int getGram() { return this.gram; }
}

class DijitalUrun extends Urun {
  private String link;
  public DijitalUrun(String ad, String link) {
    super(ad);
    this.link = link;
  }
  public String getLink() { return this.link; }
}

public class Main {
  public static void main(String[] args) {
    List<Urun> liste = new ArrayList<>();
    liste.add(new FizikselUrun("Klavye", 800));
    liste.add(new FizikselUrun("Monitor", 3500));
    liste.add(new DijitalUrun("E-Kitap", "https://kitap.pdf"));

    int toplamGram = 0;
    for (Urun u : liste) {
      if (u instanceof FizikselUrun) {
        FizikselUrun f = (FizikselUrun) u;
        toplamGram += f.getGram();
      } else if (u instanceof DijitalUrun) {
        DijitalUrun d = (DijitalUrun) u;
        System.out.println("Indirme: " + d.getLink());
      }
    }
    System.out.println("Toplam agirlik: " + toplamGram + " gr");

    Urun dijital = new DijitalUrun("Muzik", "https://ses.mp3");
    try {
      FizikselUrun yanlis = (FizikselUrun) dijital;
      System.out.println(yanlis.getGram());
    } catch (ClassCastException e) {
      System.out.println("ClassCastException yakalandi: " + e.getMessage());
    }
  }
}`,
    hint: "Yanlış dönüşümü test etmek için Urun dijital = new DijitalUrun(...); oluştur, try bloğu içinde FizikselUrun yanlis = (FizikselUrun) dijital; yaz ve catch (ClassCastException e) ile yakala!",
    basicChecks: [
      { label: "instanceof kontrolü yazılmalı", test: (code) => /instanceof\s+FizikselUrun/.test(code) },
      { label: "Açık downcasting (FizikselUrun) kullanılmalı", test: (code) => /\(\s*FizikselUrun\s*\)/.test(code) },
      { label: "getGram() çağrısıyla ağırlık (800 veya 4300) basılmalı", test: (code, res) => /getGram\s*\(/.test(code) && /(800|4300)/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: Karışık Listede Fiziksel Ağırlık + Dijital Link",
        desc: "List<Urun> içinde fiziksel ürünlerin toplam ağırlığını (4300 gr) ve dijital ürünün linkini yazdır.",
        test: (code, res) => /instanceof\s+DijitalUrun/.test(code) && /4300/.test(res.stdout) && /https:\/\//.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: ClassCastException Yakala",
        desc: "DijitalUrun tutan bir Urun değişkenini FizikselUrun'a cast et ve catch (ClassCastException e) ile yakala.",
        test: (code, res) => /catch\s*\(\s*ClassCastException/.test(code) && /ClassCastException/i.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-09",
    num: 9,
    fileName: "Deney09_InterfaceOdeme.java",
    title: "Arayüz (interface) Odeme & Kasa Sistemi",
    shortTitle: "Interface & Kasa",
    weekTag: "H9 · Interface",
    examWeight: "Çok Yüksek",
    isFinalCore: true,
    goal: "03.12.2026 defterindeki Odeme arayüzü + KartOdeme / NakitOdeme + Kasa.tahsilEt(Odeme) mimarisini kur ve List<Odeme> üzerinden toplu tahsilat yap.",
    steps: [
      "interface Odeme { void ode(int tutar); } tanımla (new Odeme() yapılamaz!).",
      "KartOdeme implements Odeme ve NakitOdeme implements Odeme sınıflarında @Override public void ode(int tutar) yaz.",
      "Kasa.tahsilEt(Odeme odeme, int tutar) ve hepsindenTahsilEt(Kasa, List<Odeme>, int) ile 100 TL tahsil et."
    ],
    trap: "Hoca Tuzağı (03.12.2026 Defterin): Interface metotları belirtilmese bile otomatik public'tir! Onu implements eden sınıfta metodu 'public' yazmazsan (package-private bırakırsan) sınıf DERLENMEZ! Ayrıca interface ortak alan/durum taşımaz, UML'de kesik çizgiyle gösterilir.",
    starterCode: `// Deney 9: Interface Odeme ve Kasa (03.12.2026 Defter Ornegi)
interface Odeme {
  void ode(int tutar);
}

// KartOdeme implements Odeme ve NakitOdeme implements Odeme siniflarini yaz

class Kasa {
  public void tahsilEt(Odeme odeme, int tutar) {
    odeme.ode(tutar);
  }
}

public class Main {
  public static void main(String[] args) {
    // Kasa ve List<Odeme> olustur, 100 TL tahsil et
  }
}`,
    basicCode: `interface Odeme {
  void ode(int tutar);
}

class KartOdeme implements Odeme {
  @Override
  public void ode(int tutar) {
    System.out.println("Kartla Odendi: " + tutar + " TL");
  }
}

class NakitOdeme implements Odeme {
  @Override
  public void ode(int tutar) {
    System.out.println("Nakit Odendi: " + tutar + " TL");
  }
}

class Kasa {
  public void tahsilEt(Odeme odeme, int tutar) {
    odeme.ode(tutar);
  }
}

public class Main {
  static void hepsindenTahsilEt(Kasa kasa, List<Odeme> odemeler, int tutar) {
    for (Odeme odeme : odemeler) {
      kasa.tahsilEt(odeme, tutar);
    }
  }

  public static void main(String[] args) {
    Kasa kasa = new Kasa();
    List<Odeme> odemeler = new ArrayList<>();
    odemeler.add(new KartOdeme());
    odemeler.add(new NakitOdeme());
    hepsindenTahsilEt(kasa, odemeler, 100);
  }
}`,
    fullSolution: `interface Odeme {
  void ode(int tutar);
  int komisyonKurus(int tutar);
}

class KartOdeme implements Odeme {
  @Override
  public void ode(int tutar) {
    System.out.println("Kartla Odendi: " + tutar + " TL");
  }
  @Override
  public int komisyonKurus(int tutar) {
    return tutar * 2;
  }
}

class NakitOdeme implements Odeme {
  @Override
  public void ode(int tutar) {
    System.out.println("Nakit Odendi: " + tutar + " TL");
  }
  @Override
  public int komisyonKurus(int tutar) {
    return 0;
  }
}

class QrOdeme implements Odeme {
  @Override
  public void ode(int tutar) {
    System.out.println("QR ile Odendi: " + tutar + " TL");
  }
  @Override
  public int komisyonKurus(int tutar) {
    return tutar * 1;
  }
}

class Kasa {
  private int toplamKomisyon = 0;

  public void tahsilEt(Odeme odeme, int tutar) {
    odeme.ode(tutar);
    this.toplamKomisyon += odeme.komisyonKurus(tutar);
  }

  public int getToplamKomisyon() {
    return this.toplamKomisyon;
  }
}

public class Main {
  static void hepsindenTahsilEt(Kasa kasa, List<Odeme> odemeler, int tutar) {
    for (Odeme odeme : odemeler) {
      kasa.tahsilEt(odeme, tutar);
    }
  }

  public static void main(String[] args) {
    Kasa kasa = new Kasa();
    List<Odeme> odemeler = new ArrayList<>();
    odemeler.add(new KartOdeme());
    odemeler.add(new NakitOdeme());
    odemeler.add(new QrOdeme());
    hepsindenTahsilEt(kasa, odemeler, 100);
    System.out.println("Toplam komisyon: " + kasa.getToplamKomisyon() + " kr");
  }
}`,
    hint: "Odeme arayüzüne yeni metot (komisyonKurus) ekleyince implements eden KartOdeme, NakitOdeme ve QrOdeme'nin ÜÇÜNE de public int komisyonKurus(int tutar) yazmalısın.",
    basicChecks: [
      { label: "interface Odeme ve implements kullanan en az 2 sınıf olmalı", test: (code) => /interface\s+Odeme/.test(code) && /KartOdeme\s+implements\s+Odeme/.test(code) && /NakitOdeme\s+implements\s+Odeme/.test(code) },
      { label: "implements sınıflarında public void ode(int tutar) yazılmalı", test: (code) => /public\s+void\s+ode\s*\(/.test(code) },
      { label: "Kartla ve Nakit 100 TL tahsilatı çıktıda görünmeli", test: (code, res) => /Kartla.*100/.test(res.stdout) && /Nakit.*100/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: QrOdeme Sınıfını Ekle",
        desc: "QrOdeme implements Odeme yaz, listeye ekle ve Kasa'yı değiştirmeden QR ile Odendi: 100 TL çıktısını al.",
        test: (code, res) => /QrOdeme\s+implements\s+Odeme/.test(code) && /QR.*100/i.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: komisyonKurus() ile Kasa Komisyon Toplamı",
        desc: "Arayüze komisyonKurus(int tutar) ekle (Kart 2x, Nakit 0, QR 1x) ve 100 TL için toplam 300 kr komisyonu yazdır.",
        test: (code, res) => /komisyonKurus\s*\(/.test(code) && /300/.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-10",
    num: 10,
    fileName: "Deney10_FinalProvasi.java",
    title: "🏆 Final Provası: Observer + List + Exception",
    shortTitle: "⭐ Final Provası",
    weekTag: "⭐ Final Provası",
    examWeight: "30+ Puan Provası",
    isFinalCore: true,
    goal: "Murat Sarı'nın kapsamlı Java final provasındaki 3 kritik yapı taşını tek projede birleştir: Observer arayüzü (implements), NewsAgency içinde List<Observer> bildirim döngüsü ve divide() içinde IllegalArgumentException fırlatma.",
    steps: [
      "interface Observer { void update(String message); } ve EmailObserver implements Observer yaz.",
      "NewsAgency sınıfında private List<Observer> observers = new ArrayList<>(); tut; addObserver(Observer o) ve notifyObservers(String msg) (for-each) yaz.",
      "main içinde EmailObserver ekleyip notifyObservers(\"Yeni Ders Notu\") çağır."
    ],
    trap: "Hoca Tuzağı (Final Provası): NewsAgency içinde konkret EmailObserver yerine arayüz türü List<Observer> tutulmalı! Exception metodunda ise b == 0 olunca return 0 değil, bizzat 'throw new IllegalArgumentException(...)' fırlatılmalıdır.",
    starterCode: `// Deney 10: Java Final Provasi: Observer + Exception
interface Observer {
  void update(String message);
}

// 1) EmailObserver implements Observer yaz
// 2) NewsAgency (List<Observer>, addObserver, notifyObservers) yaz

public class Main {
  public static void main(String[] args) {
    // NewsAgency olustur, EmailObserver ekle, notifyObservers cagir
  }
}`,
    basicCode: `interface Observer {
  void update(String message);
}

class EmailObserver implements Observer {
  private String adres;
  public EmailObserver(String adres) {
    this.adres = adres;
  }
  @Override
  public void update(String message) {
    System.out.println("Email (" + this.adres + "): " + message);
  }
}

class NewsAgency {
  private List<Observer> observers = new ArrayList<>();

  public void addObserver(Observer o) {
    this.observers.add(o);
  }

  public void notifyObservers(String msg) {
    for (Observer o : this.observers) {
      o.update(msg);
    }
  }
}

public class Main {
  public static void main(String[] args) {
    NewsAgency ajans = new NewsAgency();
    ajans.addObserver(new EmailObserver("ali@comu.edu.tr"));
    ajans.notifyObservers("Sinav Basladi");
  }
}`,
    fullSolution: `interface Observer {
  void update(String message);
}

class EmailObserver implements Observer {
  private String adres;
  public EmailObserver(String adres) {
    this.adres = adres;
  }
  @Override
  public void update(String message) {
    System.out.println("Email (" + this.adres + "): " + message);
  }
}

class SmsObserver implements Observer {
  private String tel;
  public SmsObserver(String tel) {
    this.tel = tel;
  }
  @Override
  public void update(String message) {
    System.out.println("SMS (" + this.tel + "): " + message);
  }
}

class NewsAgency {
  private List<Observer> observers = new ArrayList<>();

  public void addObserver(Observer o) {
    this.observers.add(o);
  }

  public void notifyObservers(String msg) {
    for (Observer o : this.observers) {
      o.update(msg);
    }
  }
}

public class Main {
  static double divide(double a, double b) {
    if (b == 0) {
      throw new IllegalArgumentException("Bolen sifir olamaz!");
    }
    return a / b;
  }

  public static void main(String[] args) {
    NewsAgency ajans = new NewsAgency();
    ajans.addObserver(new EmailObserver("ali@comu.edu.tr"));
    ajans.addObserver(new SmsObserver("0555-123"));
    ajans.notifyObservers("Sinav Basladi");

    System.out.println("10 / 2 = " + divide(10, 2));
    try {
      System.out.println(divide(10, 0));
    } catch (IllegalArgumentException e) {
      System.out.println("Yakalandi: " + e.getMessage());
    }
  }
}`,
    hint: "divide(double a, double b) içinde if (b == 0) throw new IllegalArgumentException(\"Bolen sifir olamaz!\"); yaz, main'de try/catch ile yakalayıp e.getMessage() bas.",
    basicChecks: [
      { label: "interface Observer ve EmailObserver implements Observer yazılmalı", test: (code) => /interface\s+Observer/.test(code) && /EmailObserver\s+implements\s+Observer/.test(code) },
      { label: "NewsAgency içinde List<Observer> ve for (Observer o : ...) döngüsü olmalı", test: (code) => /List<\s*Observer\s*>/.test(code) && /for\s*\(\s*Observer\s+\w+\s*:/.test(code) },
      { label: "notifyObservers ile Email bildirimi konsola düşmeli", test: (code, res) => /notifyObservers\s*\(/.test(code) && /Email/i.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: SmsObserver Ekle ve Aynı Listeden Bildir",
        desc: "SmsObserver implements Observer ekle, NewsAgency'ye kaydet ve tek notifyObservers çağrısıyla hem Email hem SMS bas.",
        test: (code, res) => /SmsObserver\s+implements\s+Observer/.test(code) && /SMS/i.test(res.stdout) && /Email/i.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: divide(a, b) + IllegalArgumentException (Final Provası)",
        desc: "b == 0 iken throw new IllegalArgumentException fırlatan divide metodunu yaz; divide(10, 2) = 5 ve divide(10, 0) yakalama çıktısını al.",
        test: (code, res) => /divide\s*\(/.test(code) && /throw\s+new\s+IllegalArgumentException/.test(code) && /\b5(\.0)?\b/.test(res.stdout) && /sifir|Yakalandi/i.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-11",
    num: 11,
    fileName: "Deney11_OverloadAbstractInterface.java",
    title: "🔥 Ders Vurgusu: Overloading + Abstract Class + Interface",
    shortTitle: "🔥 Overload & Abstract",
    weekTag: "H9–H11 · 25.12 Vurgu",
    examWeight: "Hoca Bugün Sordu!",
    isFinalCore: true,
    goal: "Murat Hoca'nın bugün derste özellikle sorduğu 3 kavramı tek projede birleştir: ortak alan+kurucu taşıyan abstract class, yetenek sözleşmesi olan interface ve aynı sınıfta farklı parametrelerle Method Overloading!",
    steps: [
      "abstract class Bildirim tanımla: protected String alici; alanını, Bildirim(String alici) kurucusunu ve abstract void gonder(String mesaj); soyut metodunu yaz.",
      "interface Oncelikli { String oncelikEtiketi(); } tanımla; EpostaBildirim extends Bildirim implements Oncelikli sınıfını yaz (önce extends, sonra implements!).",
      "BildirimServisi içinde iki overloaded yolla(...) metodu yaz: yolla(Bildirim b, String mesaj) ve yolla(Bildirim b, String mesaj, int tekrar)."
    ],
    trap: "Hoca Tuzağı (25.12.2026 Dersi): (1) Yalnız dönüş türünü değiştirmek Overloading DEĞİLDİR (parametre sayısı/türü/sırası değişmeli). (2) abstract class'tan new yapılamaz ama alt sınıf super(...) çağırsın diye kurucusu OLUR. (3) Aynı sınıfta hem extends hem implements varsa ÖNCE extends, SONRA implements yazılır!",
    starterCode: `// Deney 11: Overloading + Abstract Class + Interface (25.12 Ders Vurgusu)
abstract class Bildirim {
  protected String alici;
  public Bildirim(String alici) {
    this.alici = alici;
  }
  public abstract void gonder(String mesaj);
}

interface Oncelikli {
  String oncelikEtiketi();
}

// 1) EpostaBildirim extends Bildirim implements Oncelikli yaz
// 2) BildirimServisi icinde overloaded yolla(Bildirim, String) ve yolla(Bildirim, String, int) yaz

public class Main {
  public static void main(String[] args) {
    // Bildirim b = new EpostaBildirim("sabri@comu.edu.tr"); olustur ve 2 overloaded yolla() cagir
  }
}`,
    basicCode: `abstract class Bildirim {
  protected String alici;
  public Bildirim(String alici) {
    this.alici = alici;
  }
  public abstract void gonder(String mesaj);
}

interface Oncelikli {
  String oncelikEtiketi();
}

class EpostaBildirim extends Bildirim implements Oncelikli {
  public EpostaBildirim(String alici) {
    super(alici);
  }
  @Override
  public void gonder(String mesaj) {
    System.out.println("[" + this.oncelikEtiketi() + "] Eposta -> " + this.alici + ": " + mesaj);
  }
  @Override
  public String oncelikEtiketi() {
    return "ACIL";
  }
}

class BildirimServisi {
  public void yolla(Bildirim b, String mesaj) {
    b.gonder(mesaj);
  }
  public void yolla(Bildirim b, String mesaj, int tekrar) {
    for (int i = 1; i <= tekrar; i++) {
      b.gonder(mesaj + " (#" + i + ")");
    }
  }
}

public class Main {
  public static void main(String[] args) {
    BildirimServisi servis = new BildirimServisi();
    Bildirim b = new EpostaBildirim("sabri@comu.edu.tr");
    servis.yolla(b, "Final Takvimi");
    servis.yolla(b, "Hatirlatma", 2);
  }
}`,
    fullSolution: `abstract class Bildirim {
  protected String alici;
  public Bildirim(String alici) {
    if (alici == null || alici.equals("")) {
      throw new IllegalArgumentException("Alici bos olamaz!");
    }
    this.alici = alici;
  }
  public String getAlici() {
    return this.alici;
  }
  public abstract void gonder(String mesaj);
}

interface Oncelikli {
  String oncelikEtiketi();
}

class EpostaBildirim extends Bildirim implements Oncelikli {
  public EpostaBildirim(String alici) {
    super(alici);
  }
  @Override
  public void gonder(String mesaj) {
    System.out.println("[" + this.oncelikEtiketi() + "] Eposta -> " + this.alici + ": " + mesaj);
  }
  @Override
  public String oncelikEtiketi() {
    return "ACIL";
  }
}

class SmsBildirim extends Bildirim {
  public SmsBildirim(String alici) {
    super(alici);
  }
  @Override
  public void gonder(String mesaj) {
    System.out.println("SMS -> " + this.alici + ": " + mesaj);
  }
}

class BildirimServisi {
  public void yolla(Bildirim b, String mesaj) {
    b.gonder(mesaj);
  }
  public void yolla(Bildirim b, String mesaj, int tekrar) {
    for (int i = 1; i <= tekrar; i++) {
      b.gonder(mesaj + " (#" + i + ")");
    }
  }
  public void yolla(List<Bildirim> liste, String mesaj) {
    for (Bildirim b : liste) {
      b.gonder(mesaj);
    }
  }
}

public class Main {
  public static void main(String[] args) {
    BildirimServisi servis = new BildirimServisi();
    Bildirim b = new EpostaBildirim("sabri@comu.edu.tr");
    servis.yolla(b, "Final Takvimi");
    servis.yolla(b, "Hatirlatma", 2);

    List<Bildirim> kanal = new ArrayList<>();
    kanal.add(b);
    kanal.add(new SmsBildirim("0555-000"));
    servis.yolla(kanal, "Toplu Duyuru");

    try {
      Bildirim bos = new SmsBildirim("");
    } catch (IllegalArgumentException e) {
      System.out.println("Kurucu dogrulamasi: " + e.getMessage());
    }
  }
}`,
    hint: "3. aşırı yükleme için BildirimServisi'ne 'public void yolla(List<Bildirim> liste, String mesaj)' ekle — ilk parametre türü (List<Bildirim> vs Bildirim) farklı olduğu için geçerli Overloading'dir!",
    basicChecks: [
      { label: "abstract class Bildirim + interface Oncelikli + extends ... implements ... yazılmalı", test: (code) => /abstract\s+class\s+Bildirim/.test(code) && /interface\s+Oncelikli/.test(code) && /extends\s+Bildirim\s+implements\s+Oncelikli/.test(code) },
      { label: "BildirimServisi içinde en az 2 overloaded yolla(...) metodu tanımlanmalı", test: (code) => (code.match(/void\s+yolla\s*\(/g) || []).length >= 2 },
      { label: "Hem tekli hem tekrarlı (#1, #2) bildirim çıktısı üretilmeli", test: (code, res) => /ACIL/.test(res.stdout) && /#1/.test(res.stdout) && /#2/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: SmsBildirim + Parametre Türüyle Overloading (List<Bildirim>)",
        desc: "SmsBildirim extends Bildirim ekle ve 3. overloaded metot olarak yolla(List<Bildirim> liste, String mesaj) yazıp toplu gönderim yap.",
        test: (code, res) => /class\s+SmsBildirim\s+extends\s+Bildirim/.test(code) && /void\s+yolla\s*\(\s*List<\s*Bildirim\s*>/.test(code) && /SMS ->/.test(res.stdout) && /Toplu/i.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Soyut Sınıf Kurucusunda Doğrulama + Somut Metot",
        desc: "Abstract Bildirim kurucusunda boş alıcı için IllegalArgumentException fırlat ve try/catch ile yakala (abstract class'ın kurucusu olabileceğini kanıtla).",
        test: (code, res) => /throw\s+new\s+IllegalArgumentException/.test(code) && /catch\s*\(\s*IllegalArgumentException/.test(code) && /Alici|dogrulamasi/i.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-12",
    num: 12,
    fileName: "Deney12_CalisanBordro.java",
    title: "🔥 Paralel (Deney 6–7): Çalışan Bordro & Dinamik Bağlama",
    shortTitle: "🔥 Bordro & Polymorphism",
    weekTag: "Paralel · Polymorphism",
    examWeight: "Çok Yüksek",
    isFinalCore: true,
    goal: "List<Calisan> içinde TamZamanli ve Stajyer nesnelerini tek döngüde dolaşıp maasHesapla() çağrısıyla dinamik bağlamayı ve instanceof ile güvenli downcasting'i uygula.",
    steps: [
      "Calisan üst sınıfı (ad, tabanMaas, maasHesapla()) yaz.",
      "TamZamanli (tabanMaas + 5000) ve Stajyer (tabanMaas / 2) alt sınıflarını @Override ile yaz.",
      "List<Calisan> listesi üzerinden döngüyle maaşları yazdır."
    ],
    trap: "Hoca Tuzağı: List<Calisan> döngüsündeki 'c' değişkeni derleme zamanında Calisan türündedir; Yonetici'ye özel getPrim() metodunu doğrudan c.getPrim() diye çağıramazsın!",
    starterCode: `// Deney 12 (Paralel): Calisan Bordro Sistemi & Dinamik Baglama
class Calisan {
  protected String ad;
  protected int tabanMaas;
  public Calisan(String ad, int tabanMaas) {
    this.ad = ad;
    this.tabanMaas = tabanMaas;
  }
  public int maasHesapla() {
    return this.tabanMaas;
  }
}

// TamZamanli ve Stajyer alt siniflarini yaz

public class Main {
  public static void main(String[] args) {
    // List<Calisan> olustur ve maasHesapla() cagir
  }
}`,
    basicCode: `class Calisan {
  protected String ad;
  protected int tabanMaas;
  public Calisan(String ad, int tabanMaas) {
    this.ad = ad;
    this.tabanMaas = tabanMaas;
  }
  public int maasHesapla() {
    return this.tabanMaas;
  }
}

class TamZamanli extends Calisan {
  public TamZamanli(String ad, int tabanMaas) {
    super(ad, tabanMaas);
  }
  @Override
  public int maasHesapla() {
    return this.tabanMaas + 5000;
  }
}

class Stajyer extends Calisan {
  public Stajyer(String ad, int tabanMaas) {
    super(ad, tabanMaas);
  }
  @Override
  public int maasHesapla() {
    return this.tabanMaas / 2;
  }
}

public class Main {
  public static void main(String[] args) {
    List<Calisan> ekip = new ArrayList<>();
    ekip.add(new TamZamanli("Ali", 30000));
    ekip.add(new Stajyer("Ece", 20000));
    for (Calisan c : ekip) {
      System.out.println(c.ad + ": " + c.maasHesapla());
    }
  }
}`,
    fullSolution: `class Calisan {
  protected String ad;
  protected int tabanMaas;
  public Calisan(String ad, int tabanMaas) {
    this.ad = ad;
    this.tabanMaas = tabanMaas;
  }
  public int maasHesapla() {
    return this.tabanMaas;
  }
}

class TamZamanli extends Calisan {
  public TamZamanli(String ad, int tabanMaas) {
    super(ad, tabanMaas);
  }
  @Override
  public int maasHesapla() {
    return this.tabanMaas + 5000;
  }
}

class Stajyer extends Calisan {
  public Stajyer(String ad, int tabanMaas) {
    super(ad, tabanMaas);
  }
  @Override
  public int maasHesapla() {
    return this.tabanMaas / 2;
  }
}

class Yonetici extends Calisan {
  private int prim;
  public Yonetici(String ad, int tabanMaas, int prim) {
    super(ad, tabanMaas);
    this.prim = prim;
  }
  public int getPrim() {
    return this.prim;
  }
  @Override
  public int maasHesapla() {
    return this.tabanMaas + this.prim;
  }
}

public class Main {
  public static void main(String[] args) {
    List<Calisan> ekip = new ArrayList<>();
    ekip.add(new TamZamanli("Ali", 30000));
    ekip.add(new Stajyer("Ece", 20000));
    ekip.add(new Yonetici("Deniz", 40000, 12000));
    for (Calisan c : ekip) {
      System.out.println(c.ad + ": " + c.maasHesapla());
      if (c instanceof Yonetici) {
        Yonetici y = (Yonetici) c;
        System.out.println("Prim: " + y.getPrim());
      }
    }
  }
}`,
    hint: "if (c instanceof Yonetici) { Yonetici y = (Yonetici) c; System.out.println(\"Prim: \" + y.getPrim()); }",
    basicChecks: [
      { label: "TamZamanli ve Stajyer, Calisan sınıfını extends etmeli", test: (code) => /class\s+TamZamanli\s+extends\s+Calisan/.test(code) && /class\s+Stajyer\s+extends\s+Calisan/.test(code) },
      { label: "List<Calisan> üzerinden for-each döngüsü", test: (code) => /List<\s*Calisan\s*>/.test(code) && /for\s*\(\s*Calisan\s+\w+\s*:/.test(code) },
      { label: "Çıktıda 35000 ve 10000 görünmeli", test: (code, res) => /35000/.test(res.stdout) && /10000/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: Yonetici Alt Sınıfı (super + prim)",
        desc: "Yonetici extends Calisan ekle (40000 taban + 12000 prim = 52000).",
        test: (code, res) => /class\s+Yonetici\s+extends\s+Calisan/.test(code) && /52000/.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: instanceof + Downcasting ile getPrim()",
        desc: "if (c instanceof Yonetici) kontrolüyle güvenli cast yapıp 'Prim: 12000' yazdır.",
        test: (code, res) => /instanceof\s+Yonetici/.test(code) && /\(\s*Yonetici\s*\)/.test(code) && /Prim:\s*12000/.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-13",
    num: 13,
    fileName: "Deney13_SekilAbstractInterface.java",
    title: "🔥 Paralel (Deney 9+11): abstract class Sekil + interface Cizilebilir",
    shortTitle: "🔥 Sekil Abstract+IF",
    weekTag: "Paralel · Abstract",
    examWeight: "Çok Yüksek",
    isFinalCore: true,
    goal: "Ortak 'ad' alanını ve kurucusunu taşıyan abstract class Sekil ile interface Cizilebilir sözleşmesini Dikdortgen ve Daire sınıflarında birleştirip toplam alanı hesapla.",
    steps: [
      "abstract class Sekil (protected String ad, kurucu, abstract double alan()) tanımla.",
      "interface Cizilebilir { void ciz(); } tanımla.",
      "Dikdortgen extends Sekil implements Cizilebilir sınıfını yaz ve alan() + ciz() çağır."
    ],
    trap: "Hoca Tuzağı: abstract class Sekil'in doğrudan 'new Sekil(\"x\")' nesnesi oluşturulamaz ama alt sınıflar super(ad) ile kurucusunu çağırır!",
    starterCode: `// Deney 13 (Paralel): abstract Sekil + interface Cizilebilir
abstract class Sekil {
  protected String ad;
  public Sekil(String ad) {
    this.ad = ad;
  }
  public abstract double alan();
}

interface Cizilebilir {
  void ciz();
}

// Dikdortgen sinifini yaz

public class Main {
  public static void main(String[] args) {
    // Dikdortgen olustur, ciz() ve alan() cagir
  }
}`,
    basicCode: `abstract class Sekil {
  protected String ad;
  public Sekil(String ad) {
    this.ad = ad;
  }
  public abstract double alan();
}

interface Cizilebilir {
  void ciz();
}

class Dikdortgen extends Sekil implements Cizilebilir {
  private double en;
  private double boy;
  public Dikdortgen(String ad, double en, double boy) {
    super(ad);
    this.en = en;
    this.boy = boy;
  }
  @Override
  public double alan() {
    return this.en * this.boy;
  }
  @Override
  public void ciz() {
    System.out.println("Ciziliyor: " + this.ad + " alan=" + this.alan());
  }
}

public class Main {
  public static void main(String[] args) {
    Dikdortgen d = new Dikdortgen("Pano", 4, 5);
    d.ciz();
  }
}`,
    fullSolution: `abstract class Sekil {
  protected String ad;
  public Sekil(String ad) {
    this.ad = ad;
  }
  public abstract double alan();
}

interface Cizilebilir {
  void ciz();
}

class Dikdortgen extends Sekil implements Cizilebilir {
  private double en;
  private double boy;
  public Dikdortgen(String ad, double en, double boy) {
    super(ad);
    this.en = en;
    this.boy = boy;
  }
  @Override
  public double alan() {
    return this.en * this.boy;
  }
  @Override
  public void ciz() {
    System.out.println("Ciziliyor: " + this.ad + " alan=" + this.alan());
  }
}

class Daire extends Sekil implements Cizilebilir {
  private double r;
  public Daire(String ad, double r) {
    super(ad);
    this.r = r;
  }
  @Override
  public double alan() {
    return 3 * this.r * this.r;
  }
  @Override
  public void ciz() {
    System.out.println("Ciziliyor: " + this.ad + " alan=" + this.alan());
  }
}

public class Main {
  public static void main(String[] args) {
    List<Sekil> sekiller = new ArrayList<>();
    sekiller.add(new Dikdortgen("Pano", 4, 5));
    sekiller.add(new Daire("Simit", 2));
    double toplam = 0;
    for (Sekil s : sekiller) {
      System.out.println(s.ad + " -> " + s.alan());
      toplam += s.alan();
    }
    System.out.println("Toplam alan: " + toplam);
  }
}`,
    hint: "Daire.alan() için sade test adına 3 * this.r * this.r kullan (r=2 → 12), List<Sekil> toplamı 20 + 12 = 32 olur!",
    basicChecks: [
      { label: "abstract class Sekil ve interface Cizilebilir tanımlanmalı", test: (code) => /abstract\s+class\s+Sekil/.test(code) && /interface\s+Cizilebilir/.test(code) },
      { label: "Dikdortgen extends Sekil implements Cizilebilir", test: (code) => /class\s+Dikdortgen\s+extends\s+Sekil\s+implements\s+Cizilebilir/.test(code) },
      { label: "Dikdortgen (4x5 = 20) çıktıda görünmeli", test: (code, res) => /\b20(\.0)?\b/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: Daire Sınıfı (pi=3, r=2 → alan=12)",
        desc: "Daire extends Sekil implements Cizilebilir ekle.",
        test: (code, res) => /class\s+Daire\s+extends\s+Sekil/.test(code) && /\b12(\.0)?\b/.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: List<Sekil> ile Toplam Alan (32)",
        desc: "Tüm şekilleri List<Sekil> içinde toplayıp 'Toplam alan: 32' yazdır.",
        test: (code, res) => /List<\s*Sekil\s*>/.test(code) && /Toplam.*32/.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-14",
    num: 14,
    fileName: "Deney14_IndirimStratejisi.java",
    title: "🔥 Paralel (Deney 9): interface Indirim & Sepet Stratejisi",
    shortTitle: "🔥 Indirim Interface",
    weekTag: "Paralel · Interface",
    examWeight: "Çok Yüksek",
    isFinalCore: true,
    goal: "Odeme/Kasa örneğinin birebir sınav paraleli! interface Indirim tanımlayıp YuzdeIndirim ve SabitIndirim stratejilerini Sepet.uygula(Indirim, int) üzerinden çalıştır.",
    steps: [
      "interface Indirim { int uygula(int tutar); } yaz.",
      "YuzdeIndirim (yüzde 20 → tutar * 80 / 100) ve SabitIndirim (tutar - 50) sınıflarını yaz.",
      "Sepet sınıfında int hesapla(Indirim ind, int tutar) çağır."
    ],
    trap: "Hoca Tuzağı: Sepet sınıfı if/else ile indirim türü kontrol etmemelidir! Sadece Indirim arayüzüne bağlı kalırsan yeni kampanya eklerken Sepet kodu hiç değişmez.",
    starterCode: `// Deney 14 (Paralel): interface Indirim & Sepet Stratejisi
interface Indirim {
  int uygula(int tutar);
}

// YuzdeIndirim ve SabitIndirim siniflarini yaz

class Sepet {
  public int hesapla(Indirim ind, int tutar) {
    return ind.uygula(tutar);
  }
}

public class Main {
  public static void main(String[] args) {
    // 500 TL uzerinde iki indirimi test et
  }
}`,
    basicCode: `interface Indirim {
  int uygula(int tutar);
}

class YuzdeIndirim implements Indirim {
  @Override
  public int uygula(int tutar) {
    return tutar * 80 / 100;
  }
}

class SabitIndirim implements Indirim {
  @Override
  public int uygula(int tutar) {
    return tutar - 50;
  }
}

class Sepet {
  public int hesapla(Indirim ind, int tutar) {
    return ind.uygula(tutar);
  }
}

public class Main {
  public static void main(String[] args) {
    Sepet s = new Sepet();
    System.out.println("Yuzde: " + s.hesapla(new YuzdeIndirim(), 500));
    System.out.println("Sabit: " + s.hesapla(new SabitIndirim(), 500));
  }
}`,
    fullSolution: `interface Indirim {
  int uygula(int tutar);
}

class YuzdeIndirim implements Indirim {
  @Override
  public int uygula(int tutar) {
    return tutar * 80 / 100;
  }
}

class SabitIndirim implements Indirim {
  @Override
  public int uygula(int tutar) {
    return tutar - 50;
  }
}

class OgrenciIndirim implements Indirim {
  @Override
  public int uygula(int tutar) {
    return tutar * 70 / 100;
  }
}

class Sepet {
  public int hesapla(Indirim ind, int tutar) {
    return ind.uygula(tutar);
  }
}

public class Main {
  public static void main(String[] args) {
    Sepet s = new Sepet();
    List<Indirim> kampanyalar = new ArrayList<>();
    kampanyalar.add(new YuzdeIndirim());
    kampanyalar.add(new SabitIndirim());
    kampanyalar.add(new OgrenciIndirim());
    int enDusuk = 999999;
    for (Indirim i : kampanyalar) {
      int fiyat = s.hesapla(i, 500);
      System.out.println("Fiyat: " + fiyat);
      if (fiyat < enDusuk) {
        enDusuk = fiyat;
      }
    }
    System.out.println("En dusuk: " + enDusuk);
  }
}`,
    hint: "OgrenciIndirim tutar * 70 / 100 döndürür (500 → 350). List<Indirim> döngüsünde minimum fiyatı bulup yazdır.",
    basicChecks: [
      { label: "interface Indirim ve 2 implements sınıfı tanımlanmalı", test: (code) => /interface\s+Indirim/.test(code) && /YuzdeIndirim\s+implements\s+Indirim/.test(code) && /SabitIndirim\s+implements\s+Indirim/.test(code) },
      { label: "Sepet.hesapla(Indirim, int) çağrılmalı", test: (code) => /hesapla\s*\(\s*Indirim/.test(code) },
      { label: "500 TL için 400 ve 450 çıktısı alınmalı", test: (code, res) => /400/.test(res.stdout) && /450/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: OgrenciIndirim (%30 → 350 TL)",
        desc: "OgrenciIndirim implements Indirim ekle ve Sepet'i değiştirmeden 350 çıktısını al.",
        test: (code, res) => /OgrenciIndirim\s+implements\s+Indirim/.test(code) && /350/.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: List<Indirim> İçinde En Düşük Fiyatı Bul",
        desc: "Tüm stratejileri döngüyle deneyip 'En dusuk: 350' yazdır.",
        test: (code, res) => /List<\s*Indirim\s*>/.test(code) && /En dusuk:\s*350/i.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-15",
    num: 15,
    fileName: "Deney15_ThrowsStok.java",
    title: "🔥 Paralel (Deney 10–11): throw new vs throws (Stok Güvenliği)",
    shortTitle: "🔥 throw vs throws",
    weekTag: "Paralel · Exception",
    examWeight: "Hoca Vurguladı!",
    isFinalCore: true,
    goal: "Murat Hoca'nın 'throw new ile throws farkını bilin' vurgusunu doğrudan kodla: stokDus(int adet) throws IllegalArgumentException içinde geçersiz ve yetersiz stok durumlarında throw new fırlatıp try/catch/finally ile yakala.",
    steps: [
      "stokDus(int adet) metodunun imzasına throws IllegalArgumentException ekle.",
      "adet <= 0 durumunda throw new IllegalArgumentException(\"Adet pozitif olmali!\"); fırlat.",
      "main içinde try/catch ile yakalayıp mesajı yazdır."
    ],
    trap: "Hoca Tuzağı: 'throws' metot İMZASINDA olası hatayı bildirir, 'throw new' ise metot GÖVDESİNDE hatayı bizzat fırlatır!",
    starterCode: `// Deney 15 (Paralel): throw new vs throws (Stok Guvenligi)
public class Main {
  static int stokDus(int stok, int adet) throws IllegalArgumentException {
    // TODO: adet <= 0 ve adet > stok kontrolleri (throw new ...)
    return stok - adet;
  }

  public static void main(String[] args) {
    // TODO: try / catch ile test et
  }
}`,
    basicCode: `public class Main {
  static int stokDus(int stok, int adet) throws IllegalArgumentException {
    if (adet <= 0) {
      throw new IllegalArgumentException("Adet pozitif olmali");
    }
    int kalan = stok - adet;
    System.out.println("Kalan stok: " + kalan);
    return kalan;
  }

  public static void main(String[] args) {
    try {
      stokDus(10, 3);
      stokDus(10, -2);
    } catch (IllegalArgumentException e) {
      System.out.println("Yakalandi: " + e.getMessage());
    }
  }
}`,
    fullSolution: `public class Main {
  static int stokDus(int stok, int adet) throws IllegalArgumentException {
    if (adet <= 0) {
      throw new IllegalArgumentException("Adet pozitif olmali");
    }
    if (adet > stok) {
      throw new IllegalArgumentException("Yetersiz stok");
    }
    int kalan = stok - adet;
    System.out.println("Kalan stok: " + kalan);
    return kalan;
  }

  public static void main(String[] args) {
    try {
      int kalan = stokDus(10, 3);
      stokDus(kalan, 50);
    } catch (IllegalArgumentException e) {
      System.out.println("Yakalandi: " + e.getMessage());
    } finally {
      System.out.println("Islem tamamlandi");
    }
  }
}`,
    hint: "if (adet > stok) { throw new IllegalArgumentException(\"Yetersiz stok\"); } ve try/catch sonuna finally { System.out.println(\"Islem tamamlandi\"); } ekle.",
    basicChecks: [
      { label: "Metot imzasında throws IllegalArgumentException", test: (code) => /throws\s+IllegalArgumentException/.test(code) },
      { label: "Metot gövdesinde throw new IllegalArgumentException(...)", test: (code) => /throw\s+new\s+IllegalArgumentException\s*\(/.test(code) },
      { label: "try/catch ile hata yakalama çıktısı", test: (code, res) => /Kalan stok:\s*7/.test(res.stdout) && /Yakalandi/i.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: Yetersiz Stok Kontrolü (adet > stok)",
        desc: "adet > stok durumunda 'Yetersiz stok' fırlatıp yakala.",
        test: (code, res) => /adet\s*>\s*stok/.test(code) && /Yetersiz stok/i.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: finally Bloğu Garantisi",
        desc: "try/catch sonuna finally ekleyip 'Islem tamamlandi' yazdır.",
        test: (code, res) => /\bfinally\s*\{/.test(code) && /Islem tamamlandi/i.test(res.stdout)
      }
    ]
  },

  {
    id: "oop-exp-16",
    num: 16,
    fileName: "Deney16_OverloadVsOverride.java",
    title: "🔥 Paralel (Deney 11): Overloading vs Overriding (KargoHesaplayici)",
    shortTitle: "🔥 Overload vs Override",
    weekTag: "Paralel · Overload",
    examWeight: "Hoca Bugün Sordu!",
    isFinalCore: true,
    goal: "Aynı örnekte iki kavramı yan yana kanıtla: Kargo sınıfında aynı adlı overloaded ucret(...) metotları (derleme zamanı), EkspresKargo alt sınıfında @Override edilmiş ucret(int kg) (çalışma zamanı)!",
    steps: [
      "Kargo sınıfında ucret(int kg) (kg * 20) ve ucret(int kg, boolean hizli) (hizli ise +50) tanımla.",
      "EkspresKargo extends Kargo içinde @Override public int ucret(int kg) (kg * 35) yaz.",
      "main'de hem overload çağrılarını hem Kargo referansıyla EkspresKargo nesnesini test et."
    ],
    trap: "Overloading AYNI sınıfta farklı parametre listesiyle derleme zamanında seçilir; Overriding ALT sınıfta aynı imzayla çalışma zamanında (dinamik bağlama) seçilir!",
    starterCode: `// Deney 16 (Paralel): Overloading vs Overriding (Kargo)
class Kargo {
  public int ucret(int kg) {
    return kg * 20;
  }
  // TODO: overloaded ucret(int kg, boolean hizli)
}

// TODO: EkspresKargo extends Kargo (@Override ucret(int kg))

public class Main {
  public static void main(String[] args) {
    // Test et
  }
}`,
    basicCode: `class Kargo {
  public int ucret(int kg) {
    return kg * 20;
  }
  public int ucret(int kg, boolean hizli) {
    if (hizli) {
      return kg * 20 + 50;
    }
    return kg * 20;
  }
}

class EkspresKargo extends Kargo {
  @Override
  public int ucret(int kg) {
    return kg * 35;
  }
}

public class Main {
  public static void main(String[] args) {
    Kargo k1 = new Kargo();
    System.out.println("Normal 3kg: " + k1.ucret(3));
    System.out.println("Hizli 3kg: " + k1.ucret(3, true));
    EkspresKargo ek = new EkspresKargo();
    System.out.println("Ekspres 3kg: " + ek.ucret(3));
  }
}`,
    fullSolution: `class Kargo {
  public int ucret(int kg) {
    return kg * 20;
  }
  public int ucret(int kg, boolean hizli) {
    if (hizli) {
      return kg * 20 + 50;
    }
    return kg * 20;
  }
  public int ucret(int kg, boolean hizli, int indirim) {
    return this.ucret(kg, hizli) - indirim;
  }
}

class EkspresKargo extends Kargo {
  @Override
  public int ucret(int kg) {
    return kg * 35;
  }
}

public class Main {
  public static void main(String[] args) {
    Kargo k1 = new Kargo();
    System.out.println("Normal 3kg: " + k1.ucret(3));
    System.out.println("Hizli 3kg: " + k1.ucret(3, true));
    System.out.println("Indirimli 3kg: " + k1.ucret(3, true, 20));
    Kargo kPoly = new EkspresKargo();
    System.out.println("Poly Ekspres 3kg: " + kPoly.ucret(3));
  }
}`,
    hint: "3. overload ucret(int kg, boolean hizli, int indirim) için 'return this.ucret(kg, hizli) - indirim;' yaz (3, true, 20 → 90).",
    basicChecks: [
      { label: "Kargo içinde en az 2 overloaded ucret(...) metodu", test: (code) => (code.match(/int\s+ucret\s*\(/g) || []).length >= 3 },
      { label: "EkspresKargo extends Kargo ve @Override", test: (code) => /class\s+EkspresKargo\s+extends\s+Kargo/.test(code) && /@Override/.test(code) },
      { label: "Normal (60), Hizli (110) ve Ekspres (105) çıktıları", test: (code, res) => /60/.test(res.stdout) && /110/.test(res.stdout) && /105/.test(res.stdout) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: 3. Overload ucret(kg, hizli, indirim)",
        desc: "3 parametreli overload yazıp (3, true, 20) → 90 çıktısını al.",
        test: (code, res) => /int\s+ucret\s*\(\s*int\s+\w+\s*,\s*boolean\s+\w+\s*,\s*int\s+\w+\s*\)/.test(code) && /\b90\b/.test(res.stdout)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Polimorfik Referans (Kargo k = new EkspresKargo())",
        desc: "Üst tür referansıyla EkspresKargo.ucret(3) = 105 çağrısını kanıtla.",
        test: (code, res) => /Kargo\s+\w+\s*=\s*new\s+EkspresKargo\s*\(/.test(code) && /Poly.*105/i.test(res.stdout)
      }
    ]
  }
];
