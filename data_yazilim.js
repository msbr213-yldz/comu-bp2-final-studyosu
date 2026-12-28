// BLG-21015 Yazılım Kurulumu ve Yönetimi (Çoktan Seçmeli Test Sınavı)
// Kaynak: Drive "26-27 Yazılım Kurulum ve Yönetimi" — 10 Final Sunumu (isFinal: true) + Vize Klasörü 9 Dosya (isFinal: false).
// Sunumlardaki tüm değerlendirme soruları birebir havuza eklenmiştir (🔥 Kritik etiketiyle).

window.STUDY_YAZILIM = {
  course: {
    id: "yazilim",
    code: "BLG-21015",
    name: "Yazılım Kurulumu ve Yönetimi",
    shortName: "Yazılım Kurulumu",
    color: "#06b6d4",
    examDate: "29 Aralık 2026 · 13:30",
    ects: 2,
    midterm: 60,
    targetText: "Çoktan Seçmeli Test · 12 Final Sunumu + Vize Özeti · Sunum Soruları Birebir Havuzda!",
    strategy:
      "Sınav çoktan seçmeli TEST formatında! Ağırlık 27–28 Aralık'ta eklenen 12 yeni final sunumunda (56 birebir sunum sorusu + pekiştirme soruları = 89 Final testi). Vize klasöründeki 9 dosya da temel kavramlardan karma gelebileceği için isFinal: false etiketiyle eklendi — sol panelden '🎯 Sadece Final' ile filtreleyebilirsin.",
    practices: [],
    codeLab: [],
    tryIt: [],
    notes: [
      {
        id: "yzk-f1",
        week: "F1 · 3D Yazılım",
        isFinal: true,
        title: "3D Yazılım Sistemleri (Blender, Unity, Unreal, Maya & Dosya Biçimleri)",
        bullets: [
          "3D üretim aşamaları: Modelleme → Malzeme/Doku (Material, Texture, UV, PBR) → Işık & Kamera → Animasyon (Keyframe, Rigging, Skinning) → Render (Rasterleştirme vs Ray Tracing).",
          "Modelleme türleri: Poligonal (vertex, edge, face — oyunlar için), NURBS/eğriler (pürüzsüz yüzey — otomotiv/endüstri), Dijital heykel (organik detay). Retopoloji yoğun modeli hafifletir.",
          "Eksenler yazılıma göre değişebilir (Position, Rotation, Scale). Blender Python betiği (bpy) mutlaka Blender'ın kendi Python ortamında (Scripting sekmesi) çalıştırılır.",
          "Unity'de Update() kare hızına bağlıdır; hareketi hız × Time.deltaTime ile çarpmak kare hızından bağımsızlık sağlar. Shader dilleri: GLSL (OpenGL) ve HLSL (Direct3D); vertex ve fragment/pixel shader.",
          "Dosya biçimleri: .BLEND (Blender projesi), .FBX (model + iskelet + animasyon), .OBJ (temel geometri + UV, animasyon sınırlı), .GLB/.glTF (web/gerçek zamanlı), .STL (3D baskı), .USD (karmaşık sahne)."
        ],
        trap: "Kurulumda her zaman resmî kaynak kullanılır: Blender (kurulum sihirbazı), Unity (Unity Hub), Unreal Engine (Epic Games Launcher), Maya (Autodesk hesabı). Pembe/siyah model genellikle eksik doku veya malzeme bağlantısı kaynaklıdır.",
        code: `import bpy
bpy.ops.mesh.primitive_cube_add(size=2)
cube = bpy.context.object
cube.location = (0, 0, 1)`
      },
      {
        id: "yzk-f2",
        week: "F2 · Akıllı Ev",
        isFinal: true,
        title: "Akıllı Ev Sistemleri ve Uygulama Yazılımları (Protokoller & Matter)",
        bullets: [
          "Temel döngü: Sensör (algılar: hareket, sıcaklık, nem, kapı, duman, su kaçağı) → Ağ → Hub / Kontrol Birimi (kuralı değerlendirir) → Aktüatör (uygular: ampul, priz, termostat, perde, kilit, röle) → Uygulama.",
          "Otomasyon yapısı: Tetikleyici (olay: hareket algılandı) + Koşul (ölçüt: saat 19.00 sonrası) + Eylem (ışığı yak). Belirli saate ayarlama ise zamanlama/otomasyondur.",
          "Bağlantı protokolleri: Wi-Fi (yüksek veri — kamera), BLE (kısa mesafe düşük enerji), Zigbee & Z-Wave (düşük güçlü akıllı ev), Thread (düşük güçlü mesh ağ örgüsü).",
          "Matter: Farklı marka cihazların birlikte çalışmasını kolaylaştıran ortak standart; Wi-Fi veya Thread üzerinden çalışır.",
          "Platformlar: Apple Home, Google Home, Amazon Alexa, Samsung SmartThings, Home Assistant (gelişmiş özelleştirme ve yerel kontrol). Güvenlik: varsayılan parolayı değiştir, MFA aç, ayrı IoT ağı kullan, firmware güncelle."
        ],
        trap: "Sensör algılar, Hub yönetir, Aktüatör uygular! Akıllı kilitlerde mekanik anahtar gibi yedek erişim önemlidir; kritik güvenlikte tek başına uygulamaya güvenilmez."
      },
      {
        id: "yzk-f3",
        week: "F3 · Arduino",
        isFinal: true,
        title: "Arduino: Donanım, Sensörler, Modüller ve Temel Komutlar",
        bullets: [
          "Arduino Uno (ATmega328P) işletim systemsiz mikrodenetleyici kartıdır; Raspberry Pi ise Linux çalıştıran tek kartlı mini bilgisayardır. İsim 2005 İtalya/Ivrea'daki Arduin Bar'dan gelir.",
          "Pinler: Dijital 0–13 (5V/0V), Analog A0–A5 (analogRead → 0–1023), Güç (5V/GND). PWM (analogWrite) → 0–255; Servo açı → 0°–180°. LED devresinde seri direnç akımı sınırlayıp LED'in yanmasını önler.",
          "Kod yapısı: #include ve #define/const int setup() ÜSTÜNE yazılır; setup() 1 KEZ çalışır (pinMode, Serial.begin(9600)); loop() sonsuz döngüdür. Serial.available() seri portta yeni veri kontrol eder.",
          "Sensörler: HC-SR04 (Trig ses gönderir, Echo yansımayı yakalar, 2–400 cm; uzaklik = (sure/2)/29.2), DHT11/22 (sıcaklık & nem, DHT.h), LDR (ışık arttıkça direnç düşer, A0), PIR (kızılötesi hareket, dijital HIGH).",
          "Eklentiler: HC-05 Bluetooth (TX→RX çapraz), ESP8266 Wi-Fi (3.3V harici besleme!), L298N motor sürücü (ortak GND zorunlu), Shield'lar (üstten takılan hazır kartlar)."
        ],
        trap: "Birim & aralık tuzağı: analogRead = 0–1023, analogWrite (PWM) = 0–255, Servo = 0°–180°, digitalRead = 0/1! HC-SR04'te yansımayı yakalayan pin Trig değil Echo'dur."
      },
      {
        id: "yzk-f4",
        week: "F4 · Bulut Depolama",
        isFinal: true,
        title: "Bulut Depolama Sistemleri (Modeller, RAID, Güvenlik & 3-2-1)",
        bullets: [
          "Bulut türleri: Genel (Public: Google Drive, S3), Özel (Private: tek kurum), Hibrit (hassas içeride, arşiv dışarıda), Topluluk (ortak ihtiyaçlı kurumlar). Meta veri = dosya adı, boyut, sahip, konum (ayrı VT'de).",
          "Hizmet modelleri (kullanıcı kontrolü azalır, sağlayıcı artar): IaaS (S3, Azure Blob) → PaaS (Firebase, App Engine) → SaaS (Google Drive, OneDrive, Dropbox, iCloud).",
          "Depolama modelleri: Nesne/Object (bucket + anahtar + API → foto/video/yedek), Dosya/File (klasör + NFS/SMB → ortak klasör), Blok/Block (sanal disk → VM ve veritabanı).",
          "Koruma & Hız: Sık kullanılan veri SSD'de, arşiv HDD'de tutulur. RAID 1 = ayna (2 diske birebir kopya); RAID 5 = veri + parite (en az 3 disk). Checksum bozulmayı denetler. Senkronizasyon blok blok çalışır.",
          "Güvenlik: Aktarımda HTTPS (TLS), depolamada AES-256. Açık kaynak: Nextcloud, Ceph, OpenStack Swift, Hadoop HDFS. Python SDK: boto3 (PUT yükle, GET indir, DELETE sil)."
        ],
        trap: "Senkronizasyon yedekleme değildir! Senkronizasyon klasöründe silinen dosya tüm cihazlardan silinir. Replikasyon da silmeyi kopyalara yansıtır. Gerçek koruma: sürümleme + 3-2-1 yedekleme (3 kopya, 2 farklı ortam, 1 farklı yerde)."
      },
      {
        id: "yzk-f5",
        week: "F5 · Google Dokümanlar",
        isFinal: true,
        title: "Google Dokümanlar (OT Algoritması, Yetkiler, Sayfasız & Apps Script)",
        bullets: [
          "2005 Writely → 2006 Google satın alımı → 2012 Drive → Smart Canvas → Gemini AI. Kaydet butonu yoktur; delta değişiklikler anında gider, çevrimdışı modda tarayıcıda IndexedDB kullanılır.",
          "Operational Transformation (OT): Aynı anda 100 kişinin çakışmadan düzenleme yapmasını sağlayan matematiksel eşzamanlılık algoritması (karakter kaymalarını sunucuda dönüştürür).",
          "Yetkiler: Görüntüleyen (yalnız okur), Yorumcu (yorum + Önerme/Suggesting modunda onay bekleyen değişiklik önerir), Düzenleyen (tam yetki). Süreli erişim ve indirme/kopyalama kısıtı verilebilir.",
          "Smart Canvas: @ ile Akıllı Çipler (kişi, dosya, tarih, açılır menü, takvim), yapı taşları, Doküman Sekmeleri (Document Tabs). Sayfasız Düzen (Pageless): geniş tablolar taşmaz, katlanabilir başlıklar sunar.",
          "Otomasyon & Güvenlik: Apps Script (JavaScript tabanlı) Form yanıtlarıyla otomatik PDF/e-posta üretir. Aktarımda TLS, depolamada AES-256, DLP, Google Vault. Dışa aktarma: .docx, .pdf, .md, .epub, .odt, .html, .txt. Kısayol: Ctrl+Alt+Shift+H (sürüm geçmişi)."
        ],
        trap: "Yorumcu (Commenter) metni doğrudan kalıcı silemez veya eski sürümü geri yükleyemez; yalnızca yorum yazar ve Önerme modunda öneri bırakır."
      },
      {
        id: "yzk-f6",
        week: "F6 · OpenOffice",
        isFinal: true,
        title: "Apache OpenOffice Kurulum, Ayarlar ve ODF (ZIP + XML) Mimarisi",
        bullets: [
          "Tarihçe: 1985 StarDivision (StarOffice) → 1999 Sun Microsystems satın aldı → 2000 OpenOffice.org (LGPL açık kaynak) → 2005 ODF ISO/IEC standardı → 2010 LibreOffice çatallanması (Oracle sonrası) → 2011–2012 Apache Yazılım Vakfı (Apache 2.0).",
          "Modüller: Writer (kelime işlemci), Calc (hesap tablosu), Impress (sunum), Base (veritabanı), Draw (vektörel çizim), Math (formül).",
          "Kurulum: Unpack (geçici ayıklama) → Tipik/Typical (tüm modüller varsayılan dizine) veya Özel/Custom (istenilen bileşenler ve dizin). İlk açılışta dosya ilişkilendirme ve kullanıcı kimliği ayarlanır.",
          "Kritik ayarlar (Araçlar > Seçenekler): Varsayılan ODF kayıt (.odt, .ods), AutoRecovery (5–10 dk), Quickstarter (sistem tepsisinde hazır bekleyip açılışı hızlandırır), Grafik önbelleği & GPU donanım hızlandırma.",
          "ODF iç yapısı: .odt/.ods aslında sıkıştırılmış ZIP arşividir; içinde content.xml (metin), styles.xml (stil), Pictures/ (görseller) bulunur — dosya bozulsa bile kurtarılabilir."
        ],
        trap: "64-bit işletim sistemlerinde bile OpenOffice Base veritabanı motoru ve sihirbazlar için mutlaka 32-bit JRE (Java Runtime Environment) gerekir!"
      },
      {
        id: "yzk-f7",
        week: "F7 · Oracle Solaris",
        isFinal: true,
        title: "Oracle Solaris: ZFS, Zones, DTrace, SMF, IPS ve Güvenlik",
        bullets: [
          "Tarihçe: 1982–91 SunOS → 1992 Solaris 2.0 (SVR4 tabanlı) → 2005 OpenSolaris → 2010 Oracle Sun Microsystems'i satın aldı → 2011 Solaris 11 → 2018+ Solaris 11.4 (Oracle DB, Java ve kurumsal veri merkezleri için optimize).",
          "ZFS: Dosya sistemi + volume manager tek katmanda. End-to-end checksum, silent data corruption önleme, RAID-Z self-healing, anlık snapshot/clone, sıkıştırma/deduplication, native şifreleme, 16 EB ölçek.",
          "Solaris Zones (OS seviyesi sanallaştırma): Non-global Zones (aynı kernel üzerinde izole), Kernel Zones (bağımsız kernel/patch), Immutable Zones (salt-okunur runtime güvenliği), Live Migration, Solaris 10 Zones.",
          "Yönetim & İzleme: DTrace (canlı gerçek zamanlı sistem/uygulama analizi), SMF (Service Management Facility — bağımlılık bilincine sahip servis yönetimi, otomatik restart), IPS (Image Packaging System — ağ tabanlı güvenli paket/güncelleme, Boot Environment ile güvenli rollback).",
          "Güvenlik & SPARC: RBAC & Least Privilege, Mandatory Access Control (MAC), Silicon Secured Memory (SPARC donanımında buffer overflow/over-read engelleme), Predictive Self-Healing (Fault Management Architecture), Application Binary Guarantee."
        ],
        trap: "Kısa eşleştirme: Depolama/bütünlük = ZFS · Sanallaştırma = Zones · Canlı analiz = DTrace · Servis yönetimi = SMF · Paket/güncelleme = IPS · Donanım bellek güvenliği = Silicon Secured Memory (SPARC)."
      },
      {
        id: "yzk-f8",
        week: "F8 · Oyun Platformları",
        isFinal: true,
        title: "Oyun Geliştirme Platformları (Godot, Unity, Unreal & GameMaker)",
        bullets: [
          "Editör mantığı: Asset (ham dosya) → Object/Node (sahnedeki öğe) → Scene (oynanabilir alan). Sıfırdan C++/Vulkan ile tek üçgen (Hello Triangle) çizmek ~1.000 satır sürer.",
          "Mimariler: OOP (veri+davranış birlikte, kalıtım derinleştikçe karmaşık), DOD/ECS (bitişik bellek dizileriyle işlemci önbelleği hızı), DDD (JSON/XML harici dosyalarla kod değiştirmeden ayar).",
          "Gruplar: Özel stüdyo motorları (RE Engine, Frostbite, RAGE) · Genel amaçlı (Unity, Unreal, Godot) · Odaklı 2D/hızlı araçlar (GameMaker, Construct, RPG Maker).",
          "Motor kıyas: Godot (MIT %0 pay, GDScript/C#, ~200 MB + 1,3 GB export, Node ağacı) · Unity (C#, bileşen mimarisi, dev Asset Store, ~8,5 GB, $200K üstü Pro abonelik) · Unreal Engine (C++/Blueprints/UE6 Verse, Nanite & Lumen, MetaHuman, $1M üstü %5 pay, Epic Store %0 pay, 32 GB RAM / 60+ GB) · GameMaker (saf 2D, GML, Undertale/Hotline Miami).",
          "UE5 Blueprints kanıtı: 2025 GOTY seçilen Clair Obscur: Expedition 33'ün %95'i Blueprints ile geliştirildi."
        ],
        trap: "GameMaker sadece 3D değil, SAF 2D piksel oyun motorudur! Unreal'da Nanite = 3D geometri, Lumen = küresel aydınlatma/yansıma; Blueprints UE5'te sürer, UE6'da yerini Verse'e bırakır."
      },
      {
        id: "yzk-f9",
        week: "F9 · Oyun Mekanikleri",
        isFinal: true,
        title: "Oyun Mekanikleri, Level Design ve Patent Tartışması (Nemesis)",
        bullets: [
          "Mekanik = Oyuncu girdisi + Oyun kuralı + Anlaşılır sonuç (geri bildirim). Tekrarlandıkça karar döngüsü kurar: Durum → Seçim → Eylem → Sonuç.",
          "İkonik mekanikler: MGS Psycho Mantis (hafıza kartını okuyup kontrolcü portunu değiştirmeyi isteme → dördüncü duvarı kırma) · God of War 2018 Leviathan Baltası (Cory Barlog otomatik dönüş yerine oyuncunun tuşla çağırmasında ısrar etti) · Hollow Knight pogo (havada aşağı vuruş = hem saldırı hem sekme/hareket).",
          "Level design = Mekân + rota + bilgi + tempo. Çevresel yönlendirme: renk farkı, bakış yönü (eğim/kayalık) ve çevresel izler (tekrarlanan nesneler). Ritim: Öğret → Dene → Birleştir → Nefes.",
          "İyi vs kötü örnek: Elden Ring Stormveil Castle (ana rota, yan yollar ve kısayollar anlamlı seçim yaratır) vs Silent Hill f Öte Dünya koridorları (fazla tekrar yön bulmayı zorlaştırır, dar alanda kamera/dövüş sıkışır).",
          "Nemesis sistemi (Shadow of Mordor — Warner Bros.): Düşmanların geçmiş karşılaşmaları hatırlayıp güçlenmesi/rütbe alması. US10926179B2 patenti (öncelik 2015, veriliş 2021, aktif) benzer sistem geliştirecek stüdyolar için tartışma yarattı."
        ],
        trap: "Mekanik eylemi tanımlar, Level Design o eyleme bağlam ve anlam verir. Nemesis patenti tüm 'tekrar eden düşman' fikirlerini değil, patent istemlerinde tanımlanan belirli sistemi kapsar."
      },
      {
        id: "yzk-f10",
        week: "F10 · Siber Güvenlik",
        isFinal: true,
        title: "Siber Güvenlik Uygulamaları (CIA, Ağ Araçları, Şifreleme & SIEM)",
        bullets: [
          "CIA üçlüsü: Gizlilik/Confidentiality (AES, VPN, MFA, RBAC) · Bütünlük/Integrity (SHA-256 hash doğrulama, dijital imza, FIM) · Erişilebilirlik/Availability (3-2-1 yedek, DDoS koruması, yama).",
          "Güvenli kurulum: Önce resmî kaynak + SHA-256 hash + dijital imza + sandbox testi; sonra en az yetki, varsayılan şifre değişimi, gereksiz port kapatma, patch ve loglama.",
          "Savunma katmanları: Geleneksel AV (imza tabanlı, zero-day kaçırır) vs EDR (canlı davranış analizi, otomatik izolasyon). Firewall (Default Deny, Stateful, NGFW/DPI). IDS (pasif izleme + alarm) vs IPS (in-line aktif engelleme; Snort, Suricata, Zeek).",
          "VPN: WireGuard (modern/hızlı), OpenVPN (SSL/TLS açık kaynak), IPsec (Site-to-Site). Araçlar: Nmap (port/servis/OS keşfi: -sV sürüm, -sC script, -O OS, -p- tüm portlar), Wireshark (canlı paket sniffing/PCAP, HTTP şifresiz kontrol), Nessus & OpenVAS (CVE/CVSS 0–10 zafiyet tarama).",
          "Şifreleme & SIEM: Durağan veri = AES-256 (BitLocker, LUKS, VeraCrypt); Aktarımda = TLS/HTTPS, GPG/PGP. SIEM = merkezi log toplama & korelasyon (Splunk ticari, Wazuh açık kaynak + FIM). Yedek: 3-2-1 (3 kopya, 2 medya, 1 kurum dışı/off-site) + Immutable Backup. Konteyner tarama: Trivy."
        ],
        trap: "IDS sadece tespit edip alarm üretir (pasif); trafiği anında kesen aktif sistem IPS'tir! Kurulum dosyasının değiştirilmediğini doğrulamak (SHA-256 hash) Bütünlük (Integrity) ilkesidir."
      },
      {
        id: "yzk-f11",
        week: "F11 · Yapay Zekâ",
        isFinal: true,
        title: "Yapay Zekâ Uygulamaları (Türler, Araçlar, İstem Yazma & Güvenlik)",
        bullets: [
          "Yapay zekâ (YZ): Bilgisayarların öğrenme, tanıma, tahmin ve içerik üretme gibi görevleri yerine getirmesini sağlayan yöntemler. Tarihçe: 1956 akademik terim doğuşu → 1990–2010 ML → 2010'lar Derin Öğrenme → 2020'ler Üretken YZ. 5 adımlı çalışma akışı: Veri toplama → Eğitim → Yeni girdi → Çıktı üretme → İnsan kontrolü.",
          "4 temel YZ türü: Makine Öğrenmesi / ML (örnek verilerden ilişki öğrenme; spam filtresi, öneri), Derin Öğrenme / DL (çok katmanlı yapay sinir ağları; görüntü/ses/dil), Doğal Dil İşleme / NLP (çeviri, özet, sohbet botu), Üretken YZ / GenAI (komuta göre yeni metin/görsel/ses/video/kod üretme).",
          "Uygulama grupları: Sohbet & asistan (ChatGPT, Google Gemini, Microsoft Copilot); görsel tasarım & üretim (Canva, Adobe Firefly, DALL·E); çeviri & dil (DeepL, Google Translate, Microsoft Translator).",
          "Günlük & sektörel kullanım: Öneri sistemleri (YouTube, Netflix, Spotify), trafik/harita, telefon kameraları, spam/banka dolandırıcılık tespiti; sağlık, tarım, sanayi, finans, ulaşım ve çevre — uzmanların kararını destekler, insan denetiminin yerini bütünüyle almaz.",
          "Riskler & etkili istem (prompt): Yanlış/uydurma bilgi, eğitim verisi önyargısı, gizlilik, telif ve sahte içerik (Deepfake). İyi bir istemin 3 bileşeni: 1) Rol ve hedef · 2) Bağlam ve seviye · 3) Biçim ve sınır."
        ],
        trap: "YZ kendinden emin bir dille yanlış veya uydurma bilgi verebilir! Şifre, kimlik ve özel belgeler herkese açık araçlara asla yüklenmez; kritik bilgiler güvenilir ikinci kaynaktan mutlaka doğrulanmalıdır."
      },
      {
        id: "yzk-f12",
        week: "F12 · Kurumsal Ağlar",
        isFinal: true,
        title: "Kurumsal Ağlar ve Ağ Cihazları (Kablolar, Katman 1–3, DHCP DORA & Arıza Tespiti)",
        bullets: [
          "Ağ ölçekleri: LAN (aynı bina/ofis, yüksek hız, düşük gecikme), WLAN (radyo frekanslı kablosuz, izole SSID), MAN (şehir içi/kampüs, fiber Metro Ethernet), WAN (şehirler/ülkeler arası, internet ve operatör hatları).",
          "Fiziksel kablolar: Cat6 / Cat6A Bakır (elektrik sinyali, max 100 m, 1–10 Gbps, PoE güç aktarımı); Çok Modlu Fiber / Multi-Mode (ışık sinyali, EM parazitsiz, 550 m, bina içi kat dolapları); Tek Modlu Fiber / Single-Mode (lazer ışık, kilometrelerce çok düşük kayıp, kampüs/şehirler arası).",
          "Katman 1–3 cihazlar: Hub (Katman 1 — tüm portlara kopyalar, MAC/IP okumaz, çarpışma & güvenlik açığı); Switch (Katman 2 — akıllı MAC adres tablosuyla yalnız hedef porta iletir, VLAN/Trunk izolasyonu ve STP döngü koruması); Router (Katman 3 — IP yönlendirme tablosu, Default Gateway, Broadcast izolasyonu).",
          "Güvenlik & kablosuz mimari: Firewall (güvenlik bölgeleri + Stateful Inspection / durum izlemeli denetim), NAT (yüzlerce özel/Private IP'yi tek genel/Public IP'ye çevirir). Erişim noktası (AP) genelde PoE ile beslenir, çoklu SSID/VLAN yayınlar; WLC tüm AP'leri merkezi yönetip kesintisiz Roaming sağlar.",
          "DHCP DORA & 5 adımlı arıza tespiti: DORA = Discover → Offer → Request → ACK. DHCP NAK gelirse IP sıfırlanıp Discover'dan başlanır. APIPA (169.254.x.x) = DHCP sunucusuna ulaşılamıyor! Sıra: 1) Kablo/port ışığı → 2) ipconfig /renew (APIPA kontrol) → 3) Gateway & 8.8.8.8 ping → 4) nslookup (DNS testi) → 5) Firewall log."
        ],
        trap: "Windows'ta 169.254.x.x (APIPA) görülmesi DNS hatası değil DHCP sunucusuna ulaşılamaması demektir! IP adreslerine ping gidip web siteleri isimle açılmıyorsa sorun DNS'tedir ve ilk olarak nslookup ile test edilir."
      },
      {
        id: "yzk-v1",
        week: "Vize · İşletim Sistemleri",
        isFinal: false,
        title: "Vize Tekrarı: Donanım, Yazılım Türleri, Windows, macOS & Android",
        bullets: [
          "vize.pdf temelleri: Track (dairesel iz) & Sector (512B/4KB). Fiziksel bad sector onarılamaz, mantıksal bad sector chkdsk /r ile onarılabilir; S.M.A.R.T. izler. Sistem yazılımı (OS, dil işlemcisi, sürücü) vs Uygulama yazılımı (ofis, yardımcı araçlar).",
          "Windows 10: 29 Temmuz 2015'te çıktı, standart Home/Pro desteği 14 Ekim 2025'te bitti (son ana sürüm 22H2). Önyüklenebilir USB için Media Creation Tool veya ISO + Rufus kullanılır; Boot Menu (F12/F9/F11/Esc).",
          "macOS: Darwin Unix çekirdeği kullanır (Windows gibi hantal Registry yok). Apple Silicon (M serisi): fansız, 18–22 saat pil, pilde tam performans. Gatekeeper (imzasız uygulama engeli), FileVault, Secure Enclave, Evrensel Pano, Quick Look (Boşluk), Swift/SwiftUI.",
          "Android: 2003 Andy Rubin kurdu → 2005 Google satın aldı → 2007 OHA → 2008 Android 1.0. Linux çekirdeği + AOSP. Resmi IDE: Android Studio; diller: Kotlin & Java; UI: Jetpack Compose / XML. Yapılar: Activity, Fragment, Intent, Service, Broadcast Receiver; mağaza: Google Play Store."
        ],
        trap: "Android sunumunun cevap slaydındaki yazım hatasına dikkat: Android Inc.'i satın alan şirket Microsoft değil Google'dır (2005)! Ayrıca macOS'ta imzasız uygulamaları engelleyen Gatekeeper'dır."
      },
      {
        id: "yzk-v2",
        week: "Vize · VTYS & Sıkıştırma",
        isFinal: false,
        title: "Vize Tekrarı: Veritabanı Yönetim Sistemleri (VTYS) & Veri Sıkıştırma",
        bullets: [
          "VTYS (Sunum.pptx): Kullanıcı ile disk arasında köprü. 3 katman: Dış (görünüm), Kavramsal (mantıksal şema), İç (fiziksel disk/B-Tree). PK (benzersiz, NOT NULL), FK, JOIN. ACID: Atomicity (ya hep ya hiç), Consistency, Isolation, Durability (COMMIT sonrası kalıcılık). NoSQL: MongoDB (belge/JSON), Redis (anahtar-değer), Cassandra (geniş sütun), Neo4j (graf); yatay ölçekleme.",
          "Veri Sıkıştırma: Shannon Entropisi (yüksek fazlalıklı .sql/.log/%75–90 küçülür; önceden sıkışmış .mp4/.mp3/.jpg küçülmez!). Kayıpsız (.zip, .7z, .rar, .png, .flac) vs Kayıplı (.jpg, .mp3, .mp4, .aac).",
          "Algoritmalar: Huffman (frekans ağacı), LZ77 (kayan pencere: Mesafe + Uzunluk ikilisi), LZW (dinamik sözlük), Deflate (LZ77 + Huffman → ZIP/Gzip/PNG), Zstandard (ultra hızlı), Brotli (web/HTTP2-3).",
          "Arşiv modları & güvenlik: Ayrık (ZIP varsayılan, dosya hasarı izole) vs Katı/Solid (7z/RAR: tek veri akışı → dev sıkıştırma ama tek dosya için öncekilerin çözülmesi gerekir!). Başlık şifreleme (.7z/.rar5 destekler, klasik .zip dosya adlarını açık gösterir!). WinRAR benzersiz özelliği: Recovery Record (Kurtarma Kaydı)."
        ],
        trap: "Klasik .ZIP dosyası parolalı olsa bile içindeki dosya adları ve klasör ağacı görünür; başlık şifreleme için .7z / RAR5 ('Encrypt File Names') gerekir."
      },
      {
        id: "yzk-v3",
        week: "Vize · IoT & Ödeme",
        isFinal: false,
        title: "Vize Tekrarı: IoT, Elektronik Ödeme & Sanal Para",
        bullets: [
          "IoT (Nesnelerin İnterneti): Katmanlar → IDE (Arduino/PlatformIO) → Firmware (C/C++/MicroPython) → Protokol (MQTT port 1883, CoAP, HTTP) → Broker (Mosquitto, Node-RED) → Dashboard (ThingsBoard, Grafana). CH340/CP2102 VCP sürücüsü. Uzaktan kablosuz güncelleme = OTA (Over-The-Air).",
          "Elektronik Ödeme: İhraççı (müşteri bankası), Edinici (satıcı/POS bankası), Ödeme Ağ Geçidi (veriyi şifreleyip ileten dijital köprü), Kart şemaları (Visa, Troy). Döngü: Otorizasyon → Provizyon → Takas → Mutabakat. EMV çip (ARQC tek kullanımlık imza), NFC (13.56 MHz, ≤4 cm skimming önlemi), Tokenizasyon (geri döndürülemez rastgele kod), PCI-DSS (12 kural), Stablecoin (itibari paraya endeksli).",
          "Sanal Para: Bitcoin (2009, PoW, SHA-256), Ethereum (2015, PoS, Keccak-256), Cardano (PoS). ECDSA (public/private key imzalama). Sıcak cüzdan (internete bağlı: MetaMask, Trust, Electrum) vs Soğuk cüzdan (çevrimdışı donanım: Ledger, Trezor). Node kurulum ilk adımı: ortam seçimi (kendi donanım vs bulut). Full Node / Light Node / Archive Node."
        ],
        trap: "Şifreleme (Encryption) geri çözülebilir; Tokenizasyon formülsüz ve geri döndürülemezdir! MQTT bir programlama dili değil haberleşme protokolüdür."
      }
    ],
    quizzes: [
      // === F1: 3D YAZILIM SİSTEMLERİ (5 BİREBİR SUNUM SORUSU) ===
      {
        id: "yzk-q-3d-1",
        week: "F1 · 3D Yazılım",
        isFinal: true,
        isCritical: true,
        q: "Bir 3D modelin yalnızca geometrisini başka bir yazılıma aktarırken, animasyon ve malzeme bilgisinin de korunması isteniyorsa neden dosya biçimi seçimi kritik hâle gelir?",
        opts: [
          "Çünkü tüm biçimler aynı verileri saklar.",
          "Çünkü dosya biçimi geometri, malzeme ve animasyon desteğini etkiler.",
          "Çünkü dosya uzantısı render hızını her zaman iki katına çıkarır.",
          "Çünkü modelin rengi yalnızca dosya adına bağlıdır."
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (3D Yazılım Sistemleri): Dosya biçimleri farklı veri türlerini destekler. OBJ temel geometri ve UV taşır ancak animasyon desteği sınırlıdır; FBX ise iskelet ve animasyon aktarımı için kullanılır."
      },
      {
        id: "yzk-q-3d-2",
        week: "F1 · 3D Yazılım",
        isFinal: true,
        isCritical: true,
        q: "Unity'de bir nesneyi Update() içinde her karede sabit miktarda yukarı taşımak neden farklı bilgisayarlarda farklı hızlara yol açabilir? Time.deltaTime bu sorunu nasıl azaltır?",
        opts: [
          "Update() her bilgisayarda saniyede aynı kez çalışır.",
          "Time.deltaTime nesnenin rengini değiştirir.",
          "Kare başına sabit hareket kare hızına bağlıdır; deltaTime geçen süreyi hesaba katar.",
          "Vector3.up yalnızca yatay yönde hareket ettirir."
        ],
        ans: 2,
        exp: "📌 Sunum Sorusu (3D Yazılım Sistemleri): Update() kare hızına bağlı çalışır. Hareketi hız × Time.deltaTime ile çarpmak, hareketi geçen süreye bağlayarak bilgisayarlar arası hız farkını azaltır."
      },
      {
        id: "yzk-q-3d-3",
        week: "F1 · 3D Yazılım",
        isFinal: true,
        isCritical: true,
        q: "Bir sahnede model doğru görünürken render sonucunda yüzey çok parlak veya çok mat çıkıyorsa hangi malzeme ve ışık ayarlarını sistemli biçimde incelemek gerekir?",
        opts: [
          "Yalnızca modelin adını değiştirmek gerekir.",
          "Malzeme ve ışık değerleri ayrı ayrı kontrol edilmelidir.",
          "Kamera kapatılırsa malzeme otomatik düzelir.",
          "Render motoru malzeme ayarlarını hiçbir zaman kullanmaz."
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (3D Yazılım Sistemleri): Önce temel renk, metaliklik ve pürüzlülük değerleri; ardından ışık türü/gücü, çevresel aydınlatma ve kamera pozlaması tek tek kontrol edilip test render alınır."
      },
      {
        id: "yzk-q-3d-4",
        week: "F1 · 3D Yazılım",
        isFinal: true,
        isCritical: true,
        q: "Python ile Blender'da nesne oluşturma kodu neden doğrudan sıradan bir Python terminalinde çalıştırılamaz? Kodun çalışması için hangi ortam ve API gerekir?",
        opts: [
          "bpy standart Python kurulumunda her zaman bulunur.",
          "Kod yalnızca bir web tarayıcısında çalışır.",
          "Blender'ın bpy API'sine erişen Blender Python ortamı gerekir.",
          "Kodun çalışması için yalnızca dosya uzantısı .txt olmalıdır."
        ],
        ans: 2,
        exp: "📌 Sunum Sorusu (3D Yazılım Sistemleri): Blender'a özgü bpy modülü standart Python kurulumunda bulunmaz. Kod, Blender'ın kendi Scripting çalışma alanındaki Python ortamında çalıştırılmalıdır."
      },
      {
        id: "yzk-q-3d-5",
        week: "F1 · 3D Yazılım",
        isFinal: true,
        isCritical: true,
        q: "Bir ekip mobil oyun için ayrıntılı bir karakter modeli hazırlıyor. Görsel kaliteyi korurken performansı artırmak için geometri, doku ve render açısından hangi kararları vermelidir?",
        opts: [
          "Her modeli mümkün olan en yüksek poligon sayısıyla kullanmak.",
          "Bütün dokuları sınırsız çözünürlükte tutmak.",
          "Yalnızca ekran çözünürlüğünü düşürüp diğer kaynakları incelememek.",
          "Poligon/doku bütçesi belirlemek, shader maliyetini azaltmak ve gerçek cihazlarda profil çıkarmak."
        ],
        ans: 3,
        exp: "📌 Sunum Sorusu (3D Yazılım Sistemleri): Kullanım mesafesine göre poligon bütçesi, retopoloji, uygun doku çözünürlüğü/sıkıştırma/mipmap ve shader optimizasyonu ile gerçek cihaz profillemesi yapılmalıdır."
      },
      {
        id: "yzk-q-3d-6",
        week: "F1 · 3D Yazılım",
        isFinal: true,
        q: "Karaktere kemik/eklem yapısı eklemeye Rigging denir. Model yüzeyinin bu iskeletle birlikte nasıl hareket edeceğini belirleyen işlem hangisidir?",
        opts: ["Retopoloji", "Skinning", "UV açılımı", "Rasterleştirme"],
        ans: 1,
        exp: "3D Yazılım Sistemleri slayt 9: Rigging iskelet/eklem eklemektir; Skinning ise yüzeyin bu iskelete bağlanıp nasıl deforme olacağını belirler."
      },
      {
        id: "yzk-q-3d-7",
        week: "F1 · 3D Yazılım",
        isFinal: true,
        q: "Tarayıcıda JavaScript ile 3D sahne oluşturmak için kullanılan popüler kütüphane ve 3D baskıda yaygın yüzey geometrisi dosya biçimi sırasıyla hangisidir?",
        opts: ["Three.js ve .STL", "WebGL ve .OBJ", "Unity ve .FBX", "bpy ve .GLB"],
        ans: 0,
        exp: "3D Yazılım Sistemleri slayt 23 & 25: Web'de 3D için Three.js (WebGL), 3D baskıda yaygın dosya formatı ise .STL'dir."
      },

      // === F2: AKILLI EV SİSTEMLERİ (5 BİREBİR SUNUM SORUSU) ===
      {
        id: "yzk-q-ev-1",
        week: "F2 · Akıllı Ev",
        isFinal: true,
        isCritical: true,
        q: "Bir odada hareket algılanınca ışığın otomatik yanmasını istiyoruz. Hangi parça hareketi algılar?",
        opts: ["Akıllı priz", "Hareket sensörü", "Termostat", "Yönlendirici"],
        ans: 1,
        exp: "📌 Sunum Sorusu (Akıllı Ev Sistemleri): Hareket sensörü ortamdaki hareketi algılar ve otomasyon kuralını başlatır; aktüatör olan akıllı lamba ise komutu uygulayıp yanar."
      },
      {
        id: "yzk-q-ev-2",
        week: "F2 · Akıllı Ev",
        isFinal: true,
        isCritical: true,
        q: "Evdeki farklı akıllı cihazları tek bir merkezden yönetmeye yardımcı olan cihaz hangisidir?",
        opts: ["Hub / ağ geçidi", "Klavye", "Monitör", "Yazıcı"],
        ans: 0,
        exp: "📌 Sunum Sorusu (Akıllı Ev Sistemleri): Hub / ağ geçidi, farklı kablosuz protokollerdeki uyumlu akıllı cihazların birbiriyle haberleşmesini ve tek merkezden yönetilmesini sağlar."
      },
      {
        id: "yzk-q-ev-3",
        week: "F2 · Akıllı Ev",
        isFinal: true,
        isCritical: true,
        q: "Bir uygulama her akşam saat 20.00'de salon ışığını açıyor. Bu işlem hangi kavrama örnektir?",
        opts: ["Donanım arızası", "Eşleştirme", "Zamanlama / otomasyon", "Ağ kapsaması"],
        ans: 2,
        exp: "📌 Sunum Sorusu (Akıllı Ev Sistemleri): İşlem belirlenen bir saate göre kendiliğinden gerçekleştiği için zamanlama / otomasyon kavramına örnektir."
      },
      {
        id: "yzk-q-ev-4",
        week: "F2 · Akıllı Ev",
        isFinal: true,
        isCritical: true,
        q: "Akıllı ev cihazlarının güvenliğini artırmak için hangisi doğru bir davranıştır?",
        opts: [
          "Varsayılan parolayı değiştirmemek",
          "Her hesapta aynı parolayı kullanmak",
          "Güncellemeleri sürekli ertelemek",
          "Güçlü parola kullanıp cihazları güncellemek"
        ],
        ans: 3,
        exp: "📌 Sunum Sorusu (Akıllı Ev Sistemleri): Güçlü/benzersiz parolalar yetkisiz erişim riskini azaltır; düzenli güncellemeler ise bilinen güvenlik açıklarını kapatır."
      },
      {
        id: "yzk-q-ev-5",
        week: "F2 · Akıllı Ev",
        isFinal: true,
        isCritical: true,
        q: "Eve gelince ışıkların yanması ve termostatın ayarlanması için en uygun yaklaşım hangisidir?",
        opts: [
          "Tüm cihazları ayrı ayrı elle açmak",
          "Bir otomasyon senaryosu oluşturmak",
          "Modemi kapatmak",
          "Sensörleri devre dışı bırakmak"
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (Akıllı Ev Sistemleri): Tetikleyici (eve geliş), koşullar ve eylemler tanımlanarak bir otomasyon senaryosu kurulur."
      },
      {
        id: "yzk-q-ev-6",
        week: "F2 · Akıllı Ev",
        isFinal: true,
        q: "Farklı markalara ait akıllı ev cihazlarının birlikte çalışmasını kolaylaştıran ve Wi-Fi veya Thread üzerinden çalışan ortak standart hangisidir?",
        opts: ["Zigbee", "Matter", "Z-Wave", "Bluetooth LE (BLE)"],
        ans: 1,
        exp: "Akıllı Ev Sistemleri slayt 9: Matter, farklı üreticilerin cihazlarının uyumlu biçimde birlikte çalışmasını hedefleyen standarttır."
      },
      {
        id: "yzk-q-ev-7",
        week: "F2 · Akıllı Ev",
        isFinal: true,
        q: "İnternet bulutuna gitmeden yerel kontrol ve gelişmiş özelleştirme sunan akıllı ev platformu hangisidir?",
        opts: ["Apple Home", "Google Home", "Home Assistant", "Samsung SmartThings"],
        ans: 2,
        exp: "Akıllı Ev Sistemleri slayt 11: Home Assistant gelişmiş özelleştirme ve ev içi yerel kontrol (local control) sunar."
      },

      // === F3: ARDUINO DERS SUNUMU (7 BİREBİR SUNUM SORUSU) ===
      {
        id: "yzk-q-ard-1",
        week: "F3 · Arduino",
        isFinal: true,
        isCritical: true,
        q: "Arduino'da kart enerjilendiğinde yalnızca 1 kez çalışan fonksiyon hangisidir?",
        opts: ["loop()", "setup()", "delay()", "pinMode()"],
        ans: 1,
        exp: "📌 Sunum Sorusu (Arduino): setup() fonksiyonu kart ilk açıldığında veya resetlendiğinde yalnızca 1 kez çalışır."
      },
      {
        id: "yzk-q-ard-2",
        week: "F3 · Arduino",
        isFinal: true,
        isCritical: true,
        q: "analogRead() komutu sensörden hangi aralıkta değer döndürür?",
        opts: ["0 – 1", "0 – 255", "0 – 1023", "0 – 180"],
        ans: 2,
        exp: "📌 Sunum Sorusu (Arduino): Arduino Uno 10-bit ADC kullandığından analogRead() 0 ile 1023 arasında tam sayı döndürür."
      },
      {
        id: "yzk-q-ard-3",
        week: "F3 · Arduino",
        isFinal: true,
        isCritical: true,
        q: "Raspberry Pi'yi Arduino'dan ayıran temel özellik nedir?",
        opts: [
          "İşletim sistemi çalıştırabilen tek kartlı mini bilgisayardır",
          "Daha fazla analog giriş pinine sahiptir",
          "Yalnızca C++ dilinde programlanabilir",
          "Harici güç bağlantısı gerektirmez"
        ],
        ans: 0,
        exp: "📌 Sunum Sorusu (Arduino): Arduino işletim systemsiz mikrodenetleyici kartıdır; Raspberry Pi ise Linux/Raspberry Pi OS çalıştıran mini bilgisayardır."
      },
      {
        id: "yzk-q-ard-4",
        week: "F3 · Arduino",
        isFinal: true,
        isCritical: true,
        q: "LED devresinde seri direnç kullanılmasının temel amacı nedir?",
        opts: [
          "Işığın yanıp sönme hızını artırmak",
          "Devreden geçen akımı sınırlayıp LED'in yanmasını önlemek",
          "Dijital pin voltajını 12V seviyesine çıkarmak",
          "LED'in yaydığı ışık rengini değiştirmek"
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (Arduino): Direnç devreden geçen akımı sınırlar; LED ve sensörlerin aşırı akımdan yanmasını engeller."
      },
      {
        id: "yzk-q-ard-5",
        week: "F3 · Arduino",
        isFinal: true,
        isCritical: true,
        q: "HC-SR04 ultrasonik sensöründe yansıyan ses dalgasını yakalayan pin hangisidir?",
        opts: ["Trig", "Echo", "VCC", "GND"],
        ans: 1,
        exp: "📌 Sunum Sorusu (Arduino): Trig pini ses dalgasını gönderir, Echo pini ise engelden yansıyıp dönen ses dalgasını yakalar."
      },
      {
        id: "yzk-q-ard-6",
        week: "F3 · Arduino",
        isFinal: true,
        isCritical: true,
        q: "#include kütüphane komutu kodun neresine yazılır?",
        opts: [
          "setup() fonksiyonunun üstüne",
          "setup() fonksiyonunun içine",
          "loop() fonksiyonunun içine",
          "loop() fonksiyonunun en altına"
        ],
        ans: 0,
        exp: "📌 Sunum Sorusu (Arduino): #include kütüphane ekleme direktifi ve global sabit/değişkenler daima setup() fonksiyonunun üstüne yazılır."
      },
      {
        id: "yzk-q-ard-7",
        week: "F3 · Arduino",
        isFinal: true,
        isCritical: true,
        q: "Seri porttan yeni veri gelip gelmediğini hangi komut kontrol eder?",
        opts: ["Serial.begin()", "Serial.println()", "Serial.available()", "analogWrite()"],
        ans: 2,
        exp: "📌 Sunum Sorusu (Arduino): Serial.available(), seri port tamponunda okunmayı bekleyen bayt/veri olup olmadığını kontrol eder."
      },
      {
        id: "yzk-q-ard-8",
        week: "F3 · Arduino",
        isFinal: true,
        q: "ESP8266 Wi-Fi modülü kararlı çalışmak için hangi harici besleme voltajına ihtiyaç duyar?",
        opts: ["1.5V", "3.3V", "9V", "12V"],
        ans: 1,
        exp: "Arduino Ders Sunumu slayt 19: ESP8266 Wi-Fi modülü kararlı çalışma için harici 3.3V güç hattı gerektirir."
      },
      {
        id: "yzk-q-ard-9",
        week: "F3 · Arduino",
        isFinal: true,
        q: "HC-05 Bluetooth modülünün Arduino ile seri haberleşmesi için TX pini Arduino'nun hangi pinine bağlanır?",
        opts: ["TX pinine", "RX pinine (çapraz bağlantı)", "A0 analog pinine", "5V pinine"],
        ans: 1,
        exp: "Arduino Ders Sunumu slayt 18: Seri haberleşmede çapraz bağlantı yapılır — modülün TX pini Arduino'nun RX pinine bağlanır."
      },

      // === F4: BULUT DEPOLAMA SİSTEMLERİ (5 BİREBİR SUNUM SORUSU) ===
      {
        id: "yzk-q-cld-1",
        week: "F4 · Bulut Depolama",
        isFinal: true,
        isCritical: true,
        q: "Dosyanın adı, boyutu, sahibi ve hangi sunucuda olduğu bilgisine ne denir?",
        opts: ["Checksum", "Meta veri", "Parite", "API"],
        ans: 1,
        exp: "📌 Sunum Sorusu (Bulut Depolama): Meta veri, dosyanın kendisi değil dosya hakkındaki bilgidir ve ayrı bir veritabanında tutulur."
      },
      {
        id: "yzk-q-cld-2",
        week: "F4 · Bulut Depolama",
        isFinal: true,
        isCritical: true,
        q: "Google Drive hangi bulut hizmet modeline örnektir?",
        opts: [
          "IaaS (Altyapı olarak hizmet)",
          "PaaS (Platform olarak hizmet)",
          "SaaS (Yazılım olarak hizmet)",
          "Özel bulut"
        ],
        ans: 2,
        exp: "📌 Sunum Sorusu (Bulut Depolama): SaaS modelinde hazır uygulama doğrudan kullanılır; kurulum ve bakım sağlayıcıya aittir (Google Drive, OneDrive, Dropbox)."
      },
      {
        id: "yzk-q-cld-3",
        week: "F4 · Bulut Depolama",
        isFinal: true,
        isCritical: true,
        q: "Verinin iki diske aynen yazıldığı RAID seviyesi hangisidir?",
        opts: ["RAID 0", "RAID 5", "Checksum", "RAID 1"],
        ans: 3,
        exp: "📌 Sunum Sorusu (Bulut Depolama): RAID 1 (ayna) veriyi iki diske birebir yazar. RAID 5 ise veri ve pariteyi en az üç diske dağıtır."
      },
      {
        id: "yzk-q-cld-4",
        week: "F4 · Bulut Depolama",
        isFinal: true,
        isCritical: true,
        q: "Senkronizasyon klasöründeki bir dosya silinirse ne olur?",
        opts: [
          "Silme işlemi tüm cihazlara yansır",
          "Dosya sadece o cihazdan silinir",
          "Dosya otomatik olarak yedeğe taşınır",
          "Sunucu silme işlemini engeller"
        ],
        ans: 0,
        exp: "📌 Sunum Sorusu (Bulut Depolama): Senkronizasyon dosyayı tüm cihazlarda aynı tutar; silme de her yere yansır. Bu yüzden senkronizasyon yedekleme değildir."
      },
      {
        id: "yzk-q-cld-5",
        week: "F4 · Bulut Depolama",
        isFinal: true,
        isCritical: true,
        q: "Verinin internet üzerinden şifreli taşınmasını sağlayan protokol hangisidir?",
        opts: ["FTP", "RAID 5", "HTTPS (TLS)", "NFS"],
        ans: 2,
        exp: "📌 Sunum Sorusu (Bulut Depolama): HTTPS, TLS protokolüyle veriyi aktarım sırasında şifreler; diskte depolanan veri ise genellikle AES-256 ile şifrelenir."
      },
      {
        id: "yzk-q-cld-6",
        week: "F4 · Bulut Depolama",
        isFinal: true,
        q: "Sanal makineler ve veritabanları için veriyi sabit boyutlu bloklara bölüp sanal disk gibi bağlayan bulut depolama modeli hangisidir?",
        opts: ["Nesne (Object) depolama", "Dosya (File) depolama", "Blok (Block) depolama", "Topluluk bulutu"],
        ans: 2,
        exp: "Bulut Depolama sayfa 8: Medya → Nesne depolama (bucket/API), ortak klasör → Dosya depolama (NFS/SMB), sanal makine diski/VT → Blok depolama."
      },
      {
        id: "yzk-q-cld-7",
        week: "F4 · Bulut Depolama",
        isFinal: true,
        q: "Kurumun kendi sunucusuna kurabildiği açık kaynaklı bulut depolama çözümleri arasında aşağıdakilerden hangisi YOKTUR?",
        opts: ["Nextcloud", "Ceph", "OpenStack Swift", "iCloud"],
        ans: 3,
        exp: "Bulut Depolama sayfa 15: Nextcloud, Ceph, OpenStack Swift ve Hadoop HDFS açık kaynaklıdır; iCloud Apple'ın son kullanıcı SaaS hizmetidir."
      },

      // === F5: GOOGLE DOKÜMANLAR (4 BİREBİR SUNUM SORUSU) ===
      {
        id: "yzk-q-gdoc-1",
        week: "F5 · Google Dokümanlar",
        isFinal: true,
        isCritical: true,
        q: "Aynı anda iki kullanıcı aynı belgede düzenleme yaparken, birinin başa eklediği harfin diğerinin silme konumunu kaydırıp metni bozmasını önleyen algoritma hangisidir?",
        opts: [
          "IndexedDB Caching",
          "Operational Transformation (OT)",
          "Data Loss Prevention (DLP)",
          "Markdown Parsing"
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (Google Dokümanlar): Operational Transformation (OT), aynı anda yapılan ekleme/silme işlemlerindeki indeks kaymalarını sunucuda matematiksel olarak dönüştürür."
      },
      {
        id: "yzk-q-gdoc-2",
        week: "F5 · Google Dokümanlar",
        isFinal: true,
        isCritical: true,
        q: "Bir belgeyi 'Yorumcu (Commenter)' yetkisiyle açan bir kullanıcı aşağıdakilerden hangisini yapabilir?",
        opts: [
          "Metni kalıcı olarak doğrudan silebilir",
          "Başkalarının erişim yetkilerini değiştirebilir",
          "Öneri modunda değişiklik önerebilir ve yorum yazabilir",
          "Eski sürümleri tek tıkla geri yükleyebilir"
        ],
        ans: 2,
        exp: "📌 Sunum Sorusu (Google Dokümanlar): Yorumcu metni kalıcı değiştiremez; yalnızca yorum bırakabilir ve Önerme (Suggesting) modunda onay bekleyen öneri sunabilir."
      },
      {
        id: "yzk-q-gdoc-3",
        week: "F5 · Google Dokümanlar",
        isFinal: true,
        isCritical: true,
        q: "Geniş tabloların kenardan taşmasını önlemek ve uzun bölümleri katlanabilir başlıklarla dijital ekranda rahat okumak için hangi düzen seçilmelidir?",
        opts: [
          "Sayfasız Düzen (Pageless)",
          "Çoklu Sütun Düzeni",
          "Salt Görüntüleme Modu",
          "Filigranlı A4 Düzeni"
        ],
        ans: 0,
        exp: "📌 Sunum Sorusu (Google Dokümanlar): Sayfasız Düzen (Pageless) fiziksel kağıt sınırlarını kaldırır; geniş tabloların taşmasını önler ve katlanabilir başlıklar sunar."
      },
      {
        id: "yzk-q-gdoc-4",
        week: "F5 · Google Dokümanlar",
        isFinal: true,
        isCritical: true,
        q: "Google Formlar'dan gelen yanıtları otomatik olarak bir Google Doküman şablonuna yerleştirip PDF olarak e-posta göndermek için hangi araç kullanılır?",
        opts: [
          "Google Vault",
          "Akıllı Çipler (@)",
          "Google Apps Script",
          "Sesle Yazma (Voice Typing)"
        ],
        ans: 2,
        exp: "📌 Sunum Sorusu (Google Dokümanlar): Google Apps Script, JavaScript tabanlı yerleşik otomasyon aracıdır; şablon kopyalama, alan doldurma, PDF ve e-posta otomasyonu sağlar."
      },
      {
        id: "yzk-q-gdoc-5",
        week: "F5 · Google Dokümanlar",
        isFinal: true,
        q: "Google Dokümanlar çevrimdışı (offline) modda çalışırken belgeler ve değişiklik kuyruğu tarayıcıda hangi yapıda şifreli saklanır?",
        opts: ["Session Cookies", "IndexedDB", "localStorage (düz metin)", "DNS önbelleği"],
        ans: 1,
        exp: "Google Dokümanlar slayt 4: Chrome/Edge üzerinde IndexedDB kullanılarak belgeler yerelde şifreli saklanır ve internet gelince otomatik senkronize edilir."
      },
      {
        id: "yzk-q-gdoc-6",
        week: "F5 · Google Dokümanlar",
        isFinal: true,
        q: "Google Dokümanlar'da Windows üzerinde biçimlendirme olmadan (düz metin) yapıştırma ve sürüm geçmişini açma kısayolları sırasıyla hangileridir?",
        opts: [
          "Ctrl+Shift+V ve Ctrl+Alt+Shift+H",
          "Ctrl+K ve Alt+/",
          "Ctrl+Shift+S ve Ctrl+Alt+M",
          "Ctrl+Alt+1 ve Ctrl+C"
        ],
        ans: 0,
        exp: "Google Dokümanlar slayt 15: Ctrl+Shift+V = biçimsiz yapıştır, Ctrl+Alt+Shift+H = sürüm geçmişi, Ctrl+Alt+M = yorum, Ctrl+Shift+S = sesle yazma."
      },

      // === F6: OPENOFFICE KURULUM VE AYARLARI (5 BİREBİR SUNUM SORUSU) ===
      {
        id: "yzk-q-oo-1",
        week: "F6 · OpenOffice",
        isFinal: true,
        isCritical: true,
        q: "OpenOffice'in temelini oluşturan StarOffice yazılımı 1999 yılında hangi şirket tarafından satın alınmıştır?",
        opts: ["IBM", "Sun Microsystems", "Canonical", "Red Hat"],
        ans: 1,
        exp: "📌 Sunum Sorusu (OpenOffice): 1985'te StarDivision'ın geliştirdiği StarOffice, 1999'da Sun Microsystems tarafından satın alınarak 2000'de açık kaynaklı OpenOffice.org oldu."
      },
      {
        id: "yzk-q-oo-2",
        week: "F6 · OpenOffice",
        isFinal: true,
        isCritical: true,
        q: "OpenOffice Base veritabanı modülünün ve sihirbazların sorunsuz çalışması için hangi Java sürümü gereklidir?",
        opts: ["64-bit JDK", "16-bit Java Applet", "32-bit JRE (Java Runtime Environment)", "Java kurulumu gerekmez"],
        ans: 2,
        exp: "📌 Sunum Sorusu (OpenOffice): 64-bit işletim sistemlerinde bile Base veritabanı motoru ve sihirbazlar için 32-bit JRE zorunludur."
      },
      {
        id: "yzk-q-oo-3",
        week: "F6 · OpenOffice",
        isFinal: true,
        isCritical: true,
        q: "OpenOffice'in kullandığı .odt veya .ods uzantılı ODF dosyalarının arka plandaki teknik yapısı nedir?",
        opts: [
          "Tek parça şifreli ikili (binary) dosya",
          "Düz metin (.txt) tabanlı veritabanı",
          "HTML ve CSS kodlarından oluşan web arşivi",
          "İçinde XML dosyaları barındıran sıkıştırılmış ZIP arşivi"
        ],
        ans: 3,
        exp: "📌 Sunum Sorusu (OpenOffice): Bir .odt dosyası aslında sıkıştırılmış ZIP arşividir; içinde content.xml (metin), styles.xml (stil) ve Pictures/ klasörü bulunur."
      },
      {
        id: "yzk-q-oo-4",
        week: "F6 · OpenOffice",
        isFinal: true,
        isCritical: true,
        q: "Kurulum sırasında yalnızca ihtiyaç duyulan modülleri ve kurulum dizinini belirlemek için hangi seçenek kullanılır?",
        opts: [
          "Özel (Custom) Kurulum",
          "Tipik (Typical) Kurulum",
          "Hızlı Başlatıcı (Quickstarter)",
          "Onarma (Repair) Modu"
        ],
        ans: 0,
        exp: "📌 Sunum Sorusu (OpenOffice): Özel (Custom) kurulum gereksiz modülleri eleyip kurulum dizinini seçmeye olanak tanır."
      },
      {
        id: "yzk-q-oo-5",
        week: "F6 · OpenOffice",
        isFinal: true,
        isCritical: true,
        q: "Programın sistem tepsisinde arka planda hazır bekleyerek açılış süresini kısaltan özelliği hangisidir?",
        opts: [
          "AutoRecovery (Otomatik Kurtarma)",
          "Quickstarter (Hızlı Başlatıcı)",
          "Donanım Hızlandırma",
          "Dosya İlişkilendirme"
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (OpenOffice): Quickstarter (Hızlı Başlatıcı) sistem tepsisinde hazır bekleyerek OpenOffice açılış süresini kısaltır."
      },
      {
        id: "yzk-q-oo-6",
        week: "F6 · OpenOffice",
        isFinal: true,
        q: "OpenOffice 2011'de hangi vakfa devredilmiştir ve hangi açık kaynak lisansıyla Apache OpenOffice olarak yayınlanmıştır?",
        opts: [
          "Linux Vakfı · GPLv3",
          "Mozilla Vakfı · MPL",
          "Apache Yazılım Vakfı · Apache 2.0",
          "Oracle Vakfı · Ticari lisans"
        ],
        ans: 2,
        exp: "OpenOffice slayt 5: Oracle 2011'de projeyi Apache Yazılım Vakfı'na devretti; 2012'de Apache 2.0 lisansıyla yayınlandı."
      },

      // === F7: ORACLE SOLARIS (7 YÜKSEK VERİMLİ SUNUM SORUSU) ===
      {
        id: "yzk-q-sol-1",
        week: "F7 · Oracle Solaris",
        isFinal: true,
        isCritical: true,
        q: "Oracle Solaris'te dosya sistemi ve volume manager'ı tek katmanda birleştiren, end-to-end checksum, snapshot ve 16 EB ölçek sunan dosya sistemi hangisidir?",
        opts: ["NTFS", "ZFS", "FAT32", "ext4"],
        ans: 1,
        exp: "Oracle Solaris slayt 5: ZFS (Zettabyte File System) dosya sistemi + volume manager'ı birleştirir; RAID-Z self-healing, snapshot, sıkıştırma ve deduplication sunar."
      },
      {
        id: "yzk-q-sol-2",
        week: "F7 · Oracle Solaris",
        isFinal: true,
        isCritical: true,
        q: "Oracle Solaris'te işletim sistemi seviyesinde düşük overhead ile sanallaştırma sağlayan teknoloji hangisidir?",
        opts: ["Solaris Zones", "DTrace", "SMF", "IPS"],
        ans: 0,
        exp: "Oracle Solaris slayt 6: Solaris Zones (Non-global, Kernel, Immutable Zones) hypervisor overhead'i olmadan OS seviyesinde izole sanallaştırma sağlar."
      },
      {
        id: "yzk-q-sol-3",
        week: "F7 · Oracle Solaris",
        isFinal: true,
        isCritical: true,
        q: "Oracle Solaris'te canlı sistem ve uygulamaları gerçek zamanlı analiz edip sorun gidermeye yarayan gözlemlenebilirlik aracı hangisidir?",
        opts: ["IPS", "RAID-Z", "DTrace", "Solaris Zones"],
        ans: 2,
        exp: "Oracle Solaris slayt 4 & 8: DTrace, çalışan sistemde gerçek zamanlı analiz ve sorun giderme (observability) sağlar."
      },
      {
        id: "yzk-q-sol-4",
        week: "F7 · Oracle Solaris",
        isFinal: true,
        isCritical: true,
        q: "Oracle Solaris'te bağımlılık bilincine sahip servis yönetimini ve otomatik yeniden başlatmayı sağlayan bileşen hangisidir?",
        opts: ["IPS", "ZFS", "SMF (Service Management Facility)", "RBAC"],
        ans: 2,
        exp: "Oracle Solaris slayt 4 & 8: SMF bağımlılık odaklı servis yönetimi ve otomatik restart politikalarını yönetir."
      },
      {
        id: "yzk-q-sol-5",
        week: "F7 · Oracle Solaris",
        isFinal: true,
        q: "Oracle Solaris'te ağ tabanlı güvenli paket/güncelleme yönetimi yapan ve Boot Environment ile güvenli rollback sunan sistem hangisidir?",
        opts: ["DTrace", "Immutable Zones", "SMF", "IPS (Image Packaging System)"],
        ans: 3,
        exp: "Oracle Solaris slayt 4 & 8: IPS (Image Packaging System) tek komutla sistem güncellemesi ve Boot Environment ile güvenli geri dönüş (rollback) sağlar."
      },
      {
        id: "yzk-q-sol-6",
        week: "F7 · Oracle Solaris",
        isFinal: true,
        q: "Oracle Solaris'in SPARC donanımı üzerinde buffer overflow / over-read saldırılarını donanım seviyesinde engelleyen güvenlik özelliği hangisidir?",
        opts: [
          "Solaris Zones",
          "Silicon Secured Memory",
          "SMF (Service Management Facility)",
          "IPS Boot Environment"
        ],
        ans: 1,
        exp: "Oracle Solaris slayt 7 & 9: Silicon Secured Memory, SPARC işlemci desteğiyle bellek taşma saldırılarını donanım katmanında önler."
      },
      {
        id: "yzk-q-sol-7",
        week: "F7 · Oracle Solaris",
        isFinal: true,
        q: "Oracle Solaris'in gelişim sürecinde Sun Microsystems'i 2010 yılında satın alan şirket ve Solaris 11'in temel aldığı eski işletim sistemi hangisidir?",
        opts: ["Oracle · SunOS (Unix)", "IBM · AIX", "Red Hat · Linux", "HP · HP-UX"],
        ans: 0,
        exp: "Oracle Solaris slayt 2: 1982–91 SunOS → 1992 Solaris 2.0 (SVR4) → 2005 OpenSolaris → 2010 Oracle Sun Microsystems'i satın aldı → 2011 Solaris 11."
      },

      // === F8: OYUN GELİŞTİRME PLATFORMLARI (5 BİREBİR SUNUM SORUSU) ===
      {
        id: "yzk-q-gp-1",
        week: "F8 · Oyun Platformları",
        isFinal: true,
        isCritical: true,
        q: "Aşağıdakilerden hangisi yanlıştır?",
        opts: [
          "Godot'ta C# kullanılarak IDE'lerin verimi alınabilir",
          "Unreal Engine ile görselliği üst düzey 3D oyunlar yapılabilir",
          "GameMaker sadece 3D oyun yapmak için tasarlanan özel amaçlı bir oyun motorudur",
          "Unity'de C#, Unreal Engine'de C++ kullanılır"
        ],
        ans: 2,
        exp: "📌 Sunum Sorusu (Oyun Geliştirme Platformları): GameMaker sadece 3D değil, saf 2D ve piksel oyunlar (Undertale, Hotline Miami) için tasarlanmış özel amaçlı bir motordur."
      },
      {
        id: "yzk-q-gp-2",
        week: "F8 · Oyun Platformları",
        isFinal: true,
        isCritical: true,
        q: "Godot motorunun lisans ve gelir paylaşımı politikası nasıldır?",
        opts: [
          "Ürün başı 1 milyon dolar üzeri %5 pay",
          "MIT lisansı ile tamamen ücretsiz",
          "Gelir limitine göre zorunlu abonelik",
          "Her oyun indirmesi başına sabit ücret"
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (Oyun Geliştirme Platformları): Godot MIT lisansıyla tamamen ücretsizdir ve %0 gelir payı alır."
      },
      {
        id: "yzk-q-gp-3",
        week: "F8 · Oyun Platformları",
        isFinal: true,
        isCritical: true,
        q: "Unreal Engine Blueprints ve UE6 süreci için hangisi doğrudur?",
        opts: [
          "Blueprints yalnızca 2D projelerde çalışır",
          "UE5 sürümünde tamamen kaldırılmıştır",
          "C++ programlama desteği sonlanmıştır",
          "UE5'te sürer, UE6'da Verse'e geçer"
        ],
        ans: 3,
        exp: "📌 Sunum Sorusu (Oyun Geliştirme Platformları): Görsel betikleme aracı Blueprints UE5'te aktiftir; UE6 yol haritasında yerini Verse diline bırakacaktır."
      },
      {
        id: "yzk-q-gp-4",
        week: "F8 · Oyun Platformları",
        isFinal: true,
        isCritical: true,
        q: "Küçük ekipli bir 2D piksel oyun için GameMaker neden avantajlıdır?",
        opts: [
          "Saf 2D odağı ve hızlı GML akışı",
          "Fotogerçekçi Lumen ışıklandırma motoru",
          "Dahili AAA sinematik kamera sistemi",
          "Zorunlu C++ derleme gereksinimi"
        ],
        ans: 0,
        exp: "📌 Sunum Sorusu (Oyun Geliştirme Platformları): GameMaker sıfır 3D karmaşasıyla saf 2D'ye odaklanır ve kolay öğrenilen GML betik diliyle hızlı üretim sunar."
      },
      {
        id: "yzk-q-gp-5",
        week: "F8 · Oyun Platformları",
        isFinal: true,
        isCritical: true,
        q: "Binlerce nesneyi işlemci önbelleğine uygun işleyen mimari hangisidir?",
        opts: [
          "Geleneksel kalıtım odaklı OOP",
          "Harici metin tabanlı DDD",
          "Veri odaklı tasarım (DOD / ECS)",
          "Yalnızca görsel düğüm kodlama"
        ],
        ans: 2,
        exp: "📌 Sunum Sorusu (Oyun Geliştirme Platformları): DOD/ECS, binlerce nesneyi işlemci önbelleğine (cache) uygun bitişik dizilerde işleyerek performans sağlar."
      },
      {
        id: "yzk-q-gp-6",
        week: "F8 · Oyun Platformları",
        isFinal: true,
        q: "Unreal Engine 5'te sırasıyla 3D geometri ve küresel aydınlatma/yansıma sağlayan teknolojiler hangileridir?",
        opts: ["Lumen ve Nanite", "DirectX ve Vulkan", "PhysX ve HLSL", "Nanite ve Lumen"],
        ans: 3,
        exp: "Oyun Geliştirme Platformları slayt 15: Nanite yüksek detaylı 3D geometriler için, Lumen küresel aydınlatma ve yansımalar için kullanılır."
      },
      {
        id: "yzk-q-gp-7",
        week: "F8 · Oyun Platformları",
        isFinal: true,
        q: "Kaynak koda dokunmadan JSON veya XML gibi harici dosyalarla oyun ayarlarını değiştirmeye olanak tanıyan mimari hangisidir?",
        opts: ["DDD (Data-Driven Design)", "OOP", "DOD / ECS", "MVC (Model-View-Controller)"],
        ans: 0,
        exp: "Oyun Geliştirme Platformları slayt 8: DDD (Veri Güdümlü Tasarım) oyun verilerini ve ayarlarını koddan ayırıp JSON/XML gibi dış dosyalarda tutar."
      },

      // === F9: OYUN MEKANİKLERİ VE LEVEL DESIGN (5 BİREBİR SUNUM SORUSU) ===
      {
        id: "yzk-q-om-1",
        week: "F9 · Oyun Mekanikleri",
        isFinal: true,
        isCritical: true,
        q: "Oyun mekaniklerinin temel amacı nedir?",
        opts: [
          "Oyuncuya farklı ve anlamlı etkileşimler sunarak ilgisini canlı tutmak",
          "Oyuncuya aynı etkileşimi farklı görsellerle tekrar tekrar sunmak",
          "Oyuncu kararlarını azaltıp ilerlemeyi otomatikleştirmek",
          "Hikâyeyi çevre ve diyaloglardan bağımsız biçimde anlatmak"
        ],
        ans: 0,
        exp: "📌 Sunum Sorusu (Oyun Mekanikleri & Level Design): Farklı ve anlaşılır etkileşimler oyuncuyu oyuna bağlar; anlamlı seçimler merak ve ustalaşmayı sürdürür."
      },
      {
        id: "yzk-q-om-2",
        week: "F9 · Oyun Mekanikleri",
        isFinal: true,
        isCritical: true,
        q: "Leviathan Baltası mekaniğinin arkasındaki hikâye nedir?",
        opts: [
          "Balta fırlatıldıktan sonra kendiliğinden geri dönsün diye tasarlanmıştı",
          "Cory Barlog'un isteğiyle oyuncunun baltayı çağırması aktif bir mekaniğe dönüştü",
          "Balta yalnızca Kratos'un elindeyken saldırı yapacak şekilde tasarlanmıştı",
          "Oyuncu baltayı ancak bir düşmana isabet ettirdikten sonra geri alabiliyordu"
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (Oyun Mekanikleri & Level Design): Otomatik bumerang dönüşü de önerildi ancak yönetmen Cory Barlog, dönüş anını oyuncunun tuşla seçmesinde ısrar etti."
      },
      {
        id: "yzk-q-om-3",
        week: "F9 · Oyun Mekanikleri",
        isFinal: true,
        isCritical: true,
        q: "Level design neden önemlidir?",
        opts: [
          "Oyuncuya hedefi ve ilerleme yönünü gösterip keşif ve tempo kurduğu için",
          "Oyunun mekânlarını hikâyeden bağımsız biçimde süslediği için",
          "Oyuncunun her bölümde aynı rotayı izlemesini sağladığı için",
          "Mekanikleri ve oyuncu kararlarını gereksiz kıldığı için"
        ],
        ans: 0,
        exp: "📌 Sunum Sorusu (Oyun Mekanikleri & Level Design): Level design oyuncuya yönünü mekân üzerinden sezdirir, keşif/seçim alanı açar ve zorluk ritmini kurar."
      },
      {
        id: "yzk-q-om-4",
        week: "F9 · Oyun Mekanikleri",
        isFinal: true,
        isCritical: true,
        q: "Psycho Mantis bossunu ikonik kılan mekanik nedir?",
        opts: [
          "Saldırı düzenini oyuncunun kayıt dosyasına göre değiştirmesi",
          "Hafıza kartındaki oyunlara gönderme yapıp kontrolcü portunu değiştirmeyi istemesi",
          "Oyuncunun oyun tarzına göre arenadaki engelleri değiştirmesi",
          "Kontrolcü titreşimini kullanarak saldırılarını oyuncuya önceden bildirmesi"
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (Oyun Mekanikleri & Level Design): Psycho Mantis hafıza kartındaki oyun kayıtlarına gönderme yapar ve dördüncü duvarı kırarak zihin okuma hissi yaratır."
      },
      {
        id: "yzk-q-om-5",
        week: "F9 · Oyun Mekanikleri",
        isFinal: true,
        isCritical: true,
        q: "Nemesis Sistemi hangi nedenle tartışma konusu olmuştur?",
        opts: [
          "Warner Bros.'un sistemi patentle koruması, benzer fikirlerin başka oyunlarda kullanımını sınırlayabilir endişesi yarattı",
          "Patent, Shadow of Mordor içindeki her düşman ve savaş davranışını kapsıyor diye yorumlandı",
          "Sistemin başka oyunlara aktarılması için Warner Bros.'tan lisans alınması gerekebileceği konuşuldu",
          "Patent nedeniyle oyuncular Nemesis sisteminin oyun içi özelliklerini değiştiremedi"
        ],
        ans: 0,
        exp: "📌 Sunum Sorusu (Oyun Mekanikleri & Level Design): US10926179B2 patenti (Warner Bros.) diğer stüdyoların benzer düşman hatırlama sistemleri geliştirirken çekinmesine yol açtı."
      },
      {
        id: "yzk-q-om-6",
        week: "F9 · Oyun Mekanikleri",
        isFinal: true,
        q: "Hollow Knight'taki 'pogo' mekaniği tek bir hareketle oyuncuya hangi iki işlevi birden sunar?",
        opts: [
          "Yalnızca yerdeyken blok ve karşı saldırı yapar",
          "Hem havada aşağı saldırı yapar hem de sekerek hareket/boşluk aşma sağlar",
          "Hem haritayı günceller hem düşmanın zırhını kırar",
          "Düşmanı geriye iterken otomatik can yeniler"
        ],
        ans: 1,
        exp: "Oyun Mekanikleri slayt 10: Knight havada aşağı vurduğunda düşmana/dikene çarpıp yukarı seker — tek mekanik hem savaş hem platform geçişi sağlar."
      },
      {
        id: "yzk-q-om-7",
        week: "F9 · Oyun Mekanikleri",
        isFinal: true,
        q: "Sunumda alternatif rota ve kısayollarıyla 'başarılı level design' örneği olarak gösterilen bölüm hangisidir?",
        opts: [
          "Silent Hill f — Öte Dünya Koridorları",
          "Metal Gear Solid — Psycho Mantis Karşılaşması",
          "God of War — Leviathan Baltası",
          "Elden Ring — Stormveil Castle"
        ],
        ans: 3,
        exp: "Oyun Mekanikleri slayt 16–17: Stormveil Castle alternatif yol ve kısayollarla başarılı örnektir; Silent Hill f Öte Dünya koridorları ise tekrar ve dar alan yüzünden eleştirilen örnektir."
      },

      // === F10: SİBER GÜVENLİK UYGULAMALARI (5 BİREBİR SUNUM SORUSU) ===
      {
        id: "yzk-q-sg-1",
        week: "F10 · Siber Güvenlik",
        isFinal: true,
        isCritical: true,
        q: "İndirilen bir yazılım paketinin yolda değiştirilmediğini doğrulamak için yapılan işlem ve ilgili CIA ilkesi hangisidir?",
        opts: [
          "Port Tarama - Erişilebilirlik",
          "Hash Doğrulaması (SHA-256) - Bütünlük",
          "Ağ Koklama - Gizlilik",
          "Yama Yönetimi - Erişilebilirlik"
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (Siber Güvenlik): SHA-256 özet değerini üreticinin yayınladığı değerle karşılaştırmak dosyanın orijinalliğini (Bütünlük / Integrity) kanıtlar."
      },
      {
        id: "yzk-q-sg-2",
        week: "F10 · Siber Güvenlik",
        isFinal: true,
        isCritical: true,
        q: "Ağ trafiğini gerçek zamanlı izleyerek saldırı tespit ettiğinde trafiği otomatik olarak engelleyen sistem hangisidir?",
        opts: [
          "IDS (Saldırı Tespit Sistemi)",
          "SIEM (Güvenlik Bilgi ve Olay Yönetimi)",
          "IPS (Saldırı Önleme Sistemi)",
          "Wireshark"
        ],
        ans: 2,
        exp: "📌 Sunum Sorusu (Siber Güvenlik): IDS pasif olarak izler ve alarm üretir; IPS ise trafik akışının üzerinde (in-line) durup zararlı paketleri anında engeller."
      },
      {
        id: "yzk-q-sg-3",
        week: "F10 · Siber Güvenlik",
        isFinal: true,
        isCritical: true,
        q: "Yeni kurulan bir sunucuda açık kalan gereksiz portları ve servis sürümlerini tespit etmek için ilk hangi araç kullanılır?",
        opts: ["BitLocker", "Nmap", "VeraCrypt", "Bitwarden"],
        ans: 1,
        exp: "📌 Sunum Sorusu (Siber Güvenlik): Nmap (-sV sürüm, -sC script, -O OS, -p- tüm portlar) açık portları ve servis sürümlerini tarar."
      },
      {
        id: "yzk-q-sg-4",
        week: "F10 · Siber Güvenlik",
        isFinal: true,
        isCritical: true,
        q: "Sunucu ve güvenlik cihazlarından gelen milyonlarca log kaydını tek merkezde toplayıp korelasyon kuran sistemlere ne ad verilir?",
        opts: ["VPN", "EDR", "SIEM", "MFA"],
        ans: 2,
        exp: "📌 Sunum Sorusu (Siber Güvenlik): Splunk (ticari) ve Wazuh (açık kaynak) gibi SIEM platformları logları merkezileştirir ve olay korelasyonu kurar."
      },
      {
        id: "yzk-q-sg-5",
        week: "F10 · Siber Güvenlik",
        isFinal: true,
        isCritical: true,
        q: "Fidye yazılımlarına karşı uygulanan '3-2-1 Yedekleme Kuralı'ndaki '1' rakamı neyi ifade eder?",
        opts: [
          "Yedeklerin yalnızca 1 bilgisayarda tutulmasını",
          "En az 1 kopyanın kurum dışında (off-site) saklanmasını",
          "Yılda 1 kez yedek alınmasını",
          "Yedeklerin 1 şifre ile korunmasını"
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (Siber Güvenlik): 3-2-1 kuralı: toplam 3 kopya, 2 farklı medya, 1 kopya kurum dışında (off-site) izole."
      },
      {
        id: "yzk-q-sg-6",
        week: "F10 · Siber Güvenlik",
        isFinal: true,
        q: "Sadece bilinen hash imzalarını tarayan geleneksel antivirüslerin aksine davranış analizi yapıp enfekte cihazı ağdan izole edebilen çözüm hangisidir?",
        opts: [
          "EDR",
          "Geleneksel imza tabanlı antivirüs",
          "Pasif IDS",
          "Durağan disk şifreleme"
        ],
        ans: 0,
        exp: "Siber Güvenlik slayt 6: EDR çözümleri (CrowdStrike Falcon, Defender EDR) canlı davranış analizi yapar ve tehditte cihazı otomatik izole eder."
      },
      {
        id: "yzk-q-sg-7",
        week: "F10 · Siber Güvenlik",
        isFinal: true,
        q: "Ağ kartından geçen paketleri canlı yakalayıp PCAP olarak kaydeden ve HTTP/Telnet şifresiz şifre sızıntısını inceleyen araç hangisidir?",
        opts: ["Nessus", "Nmap", "Wireshark", "Wazuh"],
        ans: 2,
        exp: "Siber Güvenlik slayt 11: Wireshark canlı sniffing ve paket analizi aracıdır; Nessus/OpenVAS ise CVE/CVSS zafiyet tarayıcısıdır."
      },
      {
        id: "yzk-q-sg-8",
        week: "F10 · Siber Güvenlik",
        isFinal: true,
        q: "Bulunan güvenlik açıklarını küresel CVE kayıtlarıyla eşleştirip 0–10 arası CVSS risk puanı veren zafiyet tarama araçları hangileridir?",
        opts: ["Splunk ve Wazuh", "OpenVPN ve WireGuard", "BitLocker ve LUKS", "Nessus ve OpenVAS"],
        ans: 3,
        exp: "Siber Güvenlik slayt 12: Tenable Nessus ve açık kaynak Greenbone OpenVAS zafiyet değerlendirmesi yapıp CVE/CVSS raporu üretir."
      },
      {
        id: "yzk-q-sg-9",
        week: "F10 · Siber Güvenlik",
        isFinal: true,
        q: "İki kurumsal şube ağını birbirine bağlamak (Site-to-Site VPN) için standart protokol ve modern yüksek hızlı VPN çözümü sırasıyla hangisidir?",
        opts: ["TLS ve SSH", "IPsec ve WireGuard", "HTTPS ve SFTP", "SHA-256 ve AES-256"],
        ans: 1,
        exp: "Siber Güvenlik slayt 9: IPsec Site-to-Site VPN standardıdır; WireGuard ise modern kriptografili hızlı VPN çözümüdür."
      },
      {
        id: "yzk-q-sg-10",
        week: "F10 · Siber Güvenlik",
        isFinal: true,
        q: "Windows ve Linux'ta tam disk şifreleme (Data at Rest) sağlayan araçlar sırasıyla hangileridir?",
        opts: ["BitLocker ve LUKS", "Wazuh ve Splunk", "Nmap ve Wireshark", "Snort ve Suricata"],
        ans: 0,
        exp: "Siber Güvenlik slayt 14: Durağan veriyi AES-256 ile şifrelemek için Windows'ta BitLocker, Linux'ta LUKS, taşınabilir klasörde VeraCrypt kullanılır."
      },

      // === F11: YAPAY ZEKÂ UYGULAMALARI (5 BİREBİR SUNUM SORUSU + 3 PEKİŞTİRME) ===
      {
        id: "yzk-q-yz-1",
        week: "F11 · Yapay Zekâ",
        isFinal: true,
        isCritical: true,
        q: "Yapay zekâ nedir?",
        opts: [
          "Sadece internette arama yapmak",
          "Bilgisayarların öğrenme, tanıma, tahmin veya üretim gibi görevleri yapmasını sağlayan yöntemler",
          "Yalnızca robotlardan oluşan teknoloji",
          "Bir bilgisayar oyunu"
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (Yapay Zekâ Uygulamaları): Yapay zekâ; bilgisayarların öğrenme, tanıma, tahmin ve üretim gibi normalde insan zekâsı gerektiren görevleri yerine getirmesini sağlayan teknoloji ve yöntemlerin genel adıdır."
      },
      {
        id: "yzk-q-yz-2",
        week: "F11 · Yapay Zekâ",
        isFinal: true,
        isCritical: true,
        q: "Aşağıdakilerden hangisi üretken yapay zekâ uygulamasına örnektir?",
        opts: [
          "Metin komutuyla görsel oluşturmak",
          "Bilgisayarın fişini çekmek",
          "Ekran parlaklığını elle ayarlamak",
          "Klavyede yazı yazmak"
        ],
        ans: 0,
        exp: "📌 Sunum Sorusu (Yapay Zekâ Uygulamaları): Üretken yapay zekâ (Generative AI), verilen komuta göre yeni metin, görsel, ses, video veya kod taslağı üretir."
      },
      {
        id: "yzk-q-yz-3",
        week: "F11 · Yapay Zekâ",
        isFinal: true,
        isCritical: true,
        q: "DeepL ve Google Translate gibi araçlar en çok hangi amaçla kullanılır?",
        opts: [
          "Trafik ışıklarını yönetmek",
          "Metin ve konuşmaları farklı dillere çevirmek",
          "Bilgisayar parçalarını üretmek",
          "Fotoğraf basmak"
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (Yapay Zekâ Uygulamaları): DeepL, Google Translate ve Microsoft Translator yapay zekâ destekli dil ve çeviri araçlarıdır."
      },
      {
        id: "yzk-q-yz-4",
        week: "F11 · Yapay Zekâ",
        isFinal: true,
        isCritical: true,
        q: "Yapay zekâdan alınan önemli bir bilgiyi kullanmadan önce ne yapmalıyız?",
        opts: [
          "Her zaman doğru kabul etmeliyiz",
          "Kontrol etmeden paylaşmalıyız",
          "Güvenilir kaynaklardan doğrulamalıyız",
          "Kaynağı silmeliyiz"
        ],
        ans: 2,
        exp: "📌 Sunum Sorusu (Yapay Zekâ Uygulamaları): Yapay zekâ emin bir dille hatalı veya uydurma bilgi üretebildiği için önemli bilgiler güvenilir ikinci kaynaktan doğrulanmalıdır."
      },
      {
        id: "yzk-q-yz-5",
        week: "F11 · Yapay Zekâ",
        isFinal: true,
        isCritical: true,
        q: "Aşağıdakilerden hangisi güvenli yapay zekâ kullanımına uygundur?",
        opts: [
          "Şifreleri sohbet aracına yazmak",
          "Özel kimlik bilgilerini herkese açık araçlara yüklemek",
          "Üretilen bilgileri kontrol etmek ve gizli verileri paylaşmamak",
          "Her kararı yapay zekâya bırakmak"
        ],
        ans: 2,
        exp: "📌 Sunum Sorusu (Yapay Zekâ Uygulamaları): Şifre/kimlik gibi kişisel veriler gizli tutulmalı ve üretilen her çıktı eleştirel biçimde kontrol edilmelidir."
      },
      {
        id: "yzk-q-yz-6",
        week: "F11 · Yapay Zekâ",
        isFinal: true,
        q: "Çok katmanlı yapay sinir ağlarını kullanan ve görüntü, ses ve dil gibi karmaşık verilerde etkili olan yapay zekâ türü hangisidir?",
        opts: [
          "Doğal dil işleme (NLP)",
          "Üretken yapay zekâ (Generative AI)",
          "Kural tabanlı uzman sistem",
          "Derin öğrenme (Deep Learning)"
        ],
        ans: 3,
        exp: "Yapay Zekâ Uygulamaları slayt 6: Derin öğrenme (Deep Learning) çok katmanlı yapay sinir ağları kullanır; görüntü, ses ve dil işlemede etkilidir."
      },
      {
        id: "yzk-q-yz-7",
        week: "F11 · Yapay Zekâ",
        isFinal: true,
        q: "\"Yapay zekâ\" terimi hangi yılda akademik bir araştırma alanı olarak kullanılmaya başlanmıştır ve YZ çalışma akışının 5. (son) adımı nedir?",
        opts: [
          "1956 · İnsan kontrolü (doğruluk ve güvenlik)",
          "1950 · Veri toplama",
          "1990 · Model eğitimi",
          "2010 · Çıktı üretme"
        ],
        ans: 0,
        exp: "Yapay Zekâ Uygulamaları slayt 4–5: Terim 1956'da akademik alan olarak doğdu; akış 'Veri toplama → Eğitim → Yeni girdi → Çıktı üretme → Kontrol (insan denetimi)' şeklindedir."
      },
      {
        id: "yzk-q-yz-8",
        week: "F11 · Yapay Zekâ",
        isFinal: true,
        q: "İyi bir yapay zekâ isteminin (prompt) 3 temel bileşeni hangi seçenekte doğru verilmiştir?",
        opts: [
          "Veri toplama · Eğitim · Tahmin",
          "Hız · Kişiselleştirme · Süreklilik",
          "Rol ve hedef · Bağlam ve seviye · Biçim ve sınır",
          "Gizlilik · Telif · Önyargı"
        ],
        ans: 2,
        exp: "Yapay Zekâ Uygulamaları slayt 15: İyi istemde (1) rol ve hedef, (2) bağlam ve seviye, (3) biçim ve sınır açıkça belirtilir."
      },

      // === F12: KURUMSAL AĞLAR VE AĞ CİHAZLARI (5 BİREBİR SUNUM SORUSU + 3 PEKİŞTİRME) ===
      {
        id: "yzk-q-ag-1",
        week: "F12 · Kurumsal Ağlar",
        isFinal: true,
        isCritical: true,
        q: "Kampüs binaları arasında ve şehirler arası uzun hatlarda, çok düşük sinyal kaybıyla iletim için hangi kablo türü tercih edilir?",
        opts: [
          "Cat6 Bakır Kablo",
          "Çok Modlu Fiber (Multi-Mode)",
          "Tek Modlu Fiber (Single-Mode)",
          "Cat6A Bakır Kablo"
        ],
        ans: 2,
        exp: "📌 Sunum Sorusu (Kurumsal Ağlar): Tek modlu fiber, lazer tabanlı ışık sinyaliyle veriyi kilometrelerce uzağa taşır. Bakır kablo 100 metre, çok modlu fiber ise 550 metre ile sınırlıdır."
      },
      {
        id: "yzk-q-ag-2",
        week: "F12 · Kurumsal Ağlar",
        isFinal: true,
        isCritical: true,
        q: "Switch, Hub'dan farklı olarak veriyi yalnızca hedef porta iletir. Bunu neyi kullanarak yapar?",
        opts: [
          "MAC adres tablosunu",
          "IP yönlendirme tablosunu",
          "NAT dönüşüm kayıtlarını",
          "DHCP adres havuzunu"
        ],
        ans: 0,
        exp: "📌 Sunum Sorusu (Kurumsal Ağlar): Switch, portlarına bağlı cihazların MAC adreslerini öğrenir ve veriyi yalnızca ilgili porta gönderir. Hub ise sinyali tüm portlara kopyalar."
      },
      {
        id: "yzk-q-ag-3",
        week: "F12 · Kurumsal Ağlar",
        isFinal: true,
        isCritical: true,
        q: "Şirket içindeki yüzlerce Özel (Private) IP adresini, kuruma ait tek bir Genel (Public) IP adresiyle internete çıkaran teknoloji hangisidir?",
        opts: [
          "VLAN (Sanal Ağ)",
          "STP (Döngü Koruması)",
          "PoE (Ethernet Üzerinden Güç)",
          "NAT (Ağ Adres Dönüşümü)"
        ],
        ans: 3,
        exp: "📌 Sunum Sorusu (Kurumsal Ağlar): NAT, özel IP adreslerini internete çıkarken tek bir genel IP adresine dönüştürür. Böylece iç ağ dış dünyadan gizlenir."
      },
      {
        id: "yzk-q-ag-4",
        week: "F12 · Kurumsal Ağlar",
        isFinal: true,
        isCritical: true,
        q: "Bir Windows istemcisinde 169.254 ile başlayan bir IP adresi görülüyorsa bu ne anlama gelir?",
        opts: [
          "DNS alan adını çözemiyor",
          "DHCP sunucusuna ulaşılamıyor",
          "Güvenlik duvarı portu engelliyor",
          "İstemci farklı bir SSID'ye bağlı"
        ],
        ans: 1,
        exp: "📌 Sunum Sorusu (Kurumsal Ağlar): Bu bir APIPA adresidir. DHCP sunucusuna ulaşamayan Windows istemcisi kendine geçici bir yerel adres atar. Önce kablo ve switch bağlantısı kontrol edilir."
      },
      {
        id: "yzk-q-ag-5",
        week: "F12 · Kurumsal Ağlar",
        isFinal: true,
        isCritical: true,
        q: "IP adreslerine ping gidiyor, ancak web siteleri isim yazıldığında açılmıyor. İlk olarak hangi komutla test yapılmalıdır?",
        opts: [
          "nslookup",
          "ipconfig /renew",
          "ping 8.8.8.8",
          "ping 169.254.1.1"
        ],
        ans: 0,
        exp: "📌 Sunum Sorusu (Kurumsal Ağlar): IP erişimi çalıştığına göre sorun isim çözümlemededir. nslookup komutu, DNS sunucusunun alan adını çözüp çözmediğini gösterir."
      },
      {
        id: "yzk-q-ag-6",
        week: "F12 · Kurumsal Ağlar",
        isFinal: true,
        q: "Otomatik IP dağıtımındaki DHCP DORA akışının doğru sırası hangisidir ve sunucudan DHCP NAK alan istemci ne yapar?",
        opts: [
          "Offer → Discover → Request → ACK; mevcut IP'yi yeniler",
          "Discover → Request → Offer → ACK; kendine APIPA adresi atar",
          "Request → Offer → Discover → ACK; varsayılan ağ geçidini değiştirir",
          "Discover → Offer → Request → ACK; IP'yi sıfırlayıp DORA'yı Discover'dan baştan başlatır"
        ],
        ans: 3,
        exp: "Kurumsal Ağlar slayt 10–11: DORA sırası Discover (yayın) → Offer (teklif) → Request (istek) → ACK (onay). NAK (Red) alındığında yapılandırma sıfırlanıp Discover adımından baştan başlanır."
      },
      {
        id: "yzk-q-ag-7",
        week: "F12 · Kurumsal Ağlar",
        isFinal: true,
        q: "Kurumsal ağda yedekli kablolamada sonsuz döngüleri (loop) engelleyen Switch teknolojisi ve tüm AP'leri merkezi yönetip kesintisiz Roaming sağlayan cihaz sırasıyla hangileridir?",
        opts: [
          "VLAN ve AP",
          "NAT ve Router",
          "STP (Döngü Koruması) ve WLC (Kablosuz Ağ Denetleyicisi)",
          "PoE ve Firewall"
        ],
        ans: 2,
        exp: "Kurumsal Ağlar slayt 5 & 8: STP yedekli kablolamadaki döngüleri otomatik engeller; WLC ise tüm erişim noktalarını (AP) merkezi yöneterek IP düşmeden Roaming sağlar."
      },
      {
        id: "yzk-q-ag-8",
        week: "F12 · Kurumsal Ağlar",
        isFinal: true,
        q: "OSI katmanlarına göre Hub, Switch ve Router cihazlarının doğru eşleşmesi hangisidir?",
        opts: [
          "Hub = Katman 2 · Switch = Katman 3 · Router = Katman 1",
          "Hub = Katman 1 · Switch = Katman 3 · Router = Katman 2",
          "Hub = Katman 1 · Switch = Katman 2 · Router = Katman 3 (Broadcast izolasyonu sağlar)",
          "Hub = Katman 3 · Switch = Katman 2 · Router = Katman 1"
        ],
        ans: 2,
        exp: "Kurumsal Ağlar slayt 5–6: Hub (Katman 1 / fiziksel), Switch (Katman 2 / MAC tablosu), Router (Katman 3 / IP yönlendirme tablosu ve Broadcast izolasyonu)."
      },

      // === VİZE KLASÖRÜ (isFinal: false — BİREBİR SUNUM SORULARI + vize.pdf ÖZET) ===
      {
        id: "yzk-q-v-1",
        week: "Vize · İşletim Sistemleri",
        isFinal: false,
        q: "Windows 10 ilk olarak hangi tarihte yayımlandı ve standart Home/Pro desteği ne zaman sona erdi?",
        opts: [
          "15 Ekim 2014 · 31 Aralık 2024",
          "5 Ekim 2021 · 14 Ekim 2026",
          "26 Ekim 2012 · 10 Ocak 2023",
          "29 Temmuz 2015 · 14 Ekim 2025"
        ],
        ans: 3,
        exp: "Windows 10 sunumu: 29 Temmuz 2015'te yayımlandı, son ana sürüm 22H2 ve standart Home/Pro desteği 14 Ekim 2025'te sona erdi."
      },
      {
        id: "yzk-q-v-2",
        week: "Vize · İşletim Sistemleri",
        isFinal: false,
        q: "Windows 10 kurulumu için önyüklenebilir USB hazırlamada hangi iki araç kullanılabilir?",
        opts: [
          "Media Creation Tool veya ISO ile Rufus",
          "Disk Birleştirici (Defrag) ve chkdsk",
          "Aygıt Yöneticisi ve Kayıt Defteri (Regedit)",
          "Görev Yöneticisi ve Olay Görüntüleyici"
        ],
        ans: 0,
        exp: "Windows 10 sunumu: Microsoft Media Creation Tool veya ISO dosyasıyla birlikte Rufus kullanılır."
      },
      {
        id: "yzk-q-v-3",
        week: "Vize · İşletim Sistemleri",
        isFinal: false,
        q: "macOS'un Windows'tan farklı olarak zamanla şişmemesini sağlayan temel mimari özellik hangisidir?",
        opts: [
          "Açık kaynaklı bir Linux dağıtımı olması",
          "Temelinde resmi Unix (Darwin) çekirdeği barındırması ve hantal bir Registry sisteminin olmaması",
          "Aynı anda yalnızca tek bir program çalıştırması",
          "Tüm dosyaları yalnızca bulutta işlemesi"
        ],
        ans: 1,
        exp: "📌 Vize Sunum Sorusu (macOS): FreeBSD/Mach tabanlı Darwin Unix çekirdeği ve Registry olmaması sayesinde kararlılık korunur."
      },
      {
        id: "yzk-q-v-4",
        week: "Vize · İşletim Sistemleri",
        isFinal: false,
        q: "macOS'ta internetten indirilen güvenilmeyen veya Apple tarafından dijital olarak onaylanmamış yazılımların açılmasını engelleyen güvenlik kalkanı hangisidir?",
        opts: ["AirDrop", "Spotlight", "Gatekeeper (Kapı Bekçisi)", "Rosetta 2"],
        ans: 2,
        exp: "📌 Vize Sunum Sorusu (macOS): Gatekeeper indirilen yazılımların Apple noter onayını ve geliştirici imzasını denetler."
      },
      {
        id: "yzk-q-v-5",
        week: "Vize · İşletim Sistemleri",
        isFinal: false,
        q: "iPhone'da kopyalanan metnin ek kablo veya program olmadan doğrudan Mac'e yapıştırılabilmesini sağlayan özellik hangisidir?",
        opts: ["Evrensel Pano (Universal Clipboard)", "Quick Look", "Mission Control", "Time Machine"],
        ans: 0,
        exp: "📌 Vize Sunum Sorusu (macOS): Evrensel Pano Apple cihazları arasında panoyu kablosuz ortaklaştırır."
      },
      {
        id: "yzk-q-v-6",
        week: "Vize · İşletim Sistemleri",
        isFinal: false,
        q: "Apple'ın macOS, iOS ve iPadOS için geliştirdiği modern, bellek güvenliği yüksek resmi yazılım dili hangisidir?",
        opts: ["PHP", "Swift", "Visual Basic", "C#"],
        ans: 1,
        exp: "📌 Vize Sunum Sorusu (macOS): Swift (2014) Objective-C'nin yerini aldı ve SwiftUI ile tek kod tabanında arayüz üretimi sağlar."
      },
      {
        id: "yzk-q-v-7",
        week: "Vize · İşletim Sistemleri",
        isFinal: false,
        q: "Android uygulamaları geliştirmek için kullanılan resmi IDE ve temel programlama dilleri hangileridir?",
        opts: [
          "Visual Studio · PHP ve SQL",
          "Android Studio · Kotlin ve Java",
          "Xcode · Swift ve CSS",
          "Blender · Python ve HTML"
        ],
        ans: 1,
        exp: "📌 Vize Sunum Sorusu (Android): Resmi IDE Android Studio; diller Kotlin ve Java'dır."
      },
      {
        id: "yzk-q-v-8",
        week: "Vize · İşletim Sistemleri",
        isFinal: false,
        q: "Android Inc. şirketi 2005 yılında hangi şirket tarafından satın alınmıştır?",
        opts: ["Apple", "Microsoft", "Samsung", "Google"],
        ans: 3,
        exp: "📌 Vize Sunum Sorusu (Android — düzeltmeli): Sunumun tarihçe slaydında (s.4) belirtildiği gibi Android'i 2005'te Google satın aldı (cevap slaydında yazım hatasıyla B işaretlenmiş)."
      },
      {
        id: "yzk-q-v-9",
        week: "Vize · İşletim Sistemleri",
        isFinal: false,
        q: "vize.pdf'e göre bir sabit diskte (HDD) hangi bad sector türü yazılım/onarma aracıyla (chkdsk /r) düzeltilebilir?",
        opts: ["Fiziksel Bad Sector", "Manyetik plaka çizilmesi", "Mantıksal Bad Sector", "Kafa çarpması (Head Crash)"],
        ans: 2,
        exp: "vize.pdf s.5–6: Fiziksel bad sector düzeltilemez (disk değişir); dosya sistemi hatası kaynaklı mantıksal bad sector ise chkdsk /r ile onarılabilir."
      },
      {
        id: "yzk-q-v-10",
        week: "Vize · İşletim Sistemleri",
        isFinal: false,
        q: "vize.pdf'e göre aşağıdakilerden hangisi Sistem Yazılımı değil, Uygulama Yazılımı kategorisindedir?",
        opts: ["İşletim Sistemi", "Dil İşlemcisi", "Aygıt Sürücüsü", "Kelime İşlemci (Word/Writer)"],
        ans: 3,
        exp: "vize.pdf s.7–8: İşletim sistemi, dil işlemcisi ve aygıt sürücüsü sistem yazılımıdır; kelime işlemci son kullanıcı uygulama yazılımıdır."
      },
      {
        id: "yzk-q-v-11",
        week: "Vize · VTYS & Sıkıştırma",
        isFinal: false,
        q: "Üç katmanlı VTYS mimarisinde verinin disk bloklarında ve dizinlerde fiziksel tutulma biçimini hangi katman belirler?",
        opts: ["Dış Katman", "Kavramsal Katman", "İç Katman (Fiziksel)", "Sunum Katmanı"],
        ans: 2,
        exp: "📌 Vize Sunum Sorusu (VTYS): İç (Fiziksel) katman verinin disk bloklarında ve B-Tree dizinlerinde nasıl saklandığını belirler."
      },
      {
        id: "yzk-q-v-12",
        week: "Vize · VTYS & Sıkıştırma",
        isFinal: false,
        q: "Banka havalesinde hata oluştuğunda işlemin tamamen geri alınmasını ('ya hep ya hiç') sağlayan ACID ilkesi hangisidir?",
        opts: ["Kalıcılık (Durability)", "Yalıtım (Isolation)", "Bölünmezlik (Atomicity)", "Esneklik"],
        ans: 2,
        exp: "📌 Vize Sunum Sorusu (VTYS): Atomicity işlemin tek parça (ya hep ya hiç) olarak COMMIT veya ROLLBACK edilmesini sağlar."
      },
      {
        id: "yzk-q-v-13",
        week: "Vize · VTYS & Sıkıştırma",
        isFinal: false,
        q: "Başarıyla onaylanan (COMMIT edilen) bir işlemin elektrik kesintisinde bile kaybolmamasını hangi ACID ilkesi garanti eder?",
        opts: ["Kalıcılık (Durability)", "Bölünmezlik (Atomicity)", "Sanallaştırma", "Bölümleme"],
        ans: 0,
        exp: "📌 Vize Sunum Sorusu (VTYS): Durability (Kalıcılık), onaylanan verinin kalıcı kaydını güvence altına alır."
      },
      {
        id: "yzk-q-v-14",
        week: "Vize · VTYS & Sıkıştırma",
        isFinal: false,
        q: "Verileri sabit tablolar yerine JSON benzeri esnek belgelerde saklayan NoSQL veritabanı hangisidir?",
        opts: ["PostgreSQL", "MS SQL Server", "MongoDB", "SQLite"],
        ans: 2,
        exp: "📌 Vize Sunum Sorusu (VTYS): MongoDB belge tabanlı NoSQL veritabanıdır ve yatay ölçekleme (yeni sunucu ekleme) destekler."
      },
      {
        id: "yzk-q-v-15",
        week: "Vize · VTYS & Sıkıştırma",
        isFinal: false,
        q: "Shannon Entropisi ve veri fazlalığı kurallarına göre aşağıdaki dosya türlerinden hangisi kayıpsız arşiv yazılımıyla (ör. 7-Zip) sıkıştırıldığında neredeyse HİÇ küçülmez?",
        opts: [
          "500 MB SQL yedek dosyası (.sql)",
          "2 GB 1080p H.264 video dosyası (.mp4)",
          "100 bin satırlık sistem günlüğü (.log)",
          "Derlenmemiş C++ kaynak kodu klasörü"
        ],
        ans: 1,
        exp: "📌 Vize Sunum Sorusu (Veri Sıkıştırma): H.264 (.mp4) zaten kayıplı sıkıştırılmıştır ve maksimum bilgi entropisine yakındır (%0–2 tasarruf)."
      },
      {
        id: "yzk-q-v-16",
        week: "Vize · VTYS & Sıkıştırma",
        isFinal: false,
        q: "LZ77 algoritması bir metin dosyasında daha önce geçen bir dizilimi temsil ederken temel olarak hangi gösterimi üretir?",
        opts: [
          "(Frekans Değeri, ASCII Kodu)",
          "(MD5 Özeti, Parite Biti)",
          "(Geriye Doğru Mesafe, Eşleşen Karakter Uzunluğu)",
          "(Shannon Katsayısı, Dal Seviyesi)"
        ],
        ans: 2,
        exp: "📌 Vize Sunum Sorusu (Veri Sıkıştırma): LZ77 kayan pencere mantığıyla (Mesafe, Uzunluk) işaretçisi üretir."
      },
      {
        id: "yzk-q-v-17",
        week: "Vize · VTYS & Sıkıştırma",
        isFinal: false,
        q: "7-Zip veya WinRAR'da 'Katı (Solid) Arşivleme' seçeneği açıldığında ortaya çıkan EN BELİRGİN dezavantaj nedir?",
        opts: [
          "Dosya boyutunun büyümesi",
          "Arşivden tek bir küçük dosyayı çıkarırken önceki tüm dosyaların çözülme zorunluluğu",
          "AES-256 desteğinin kapanması",
          "64-bit sistemlerde çalışmaması"
        ],
        ans: 1,
        exp: "📌 Vize Sunum Sorusu (Veri Sıkıştırma): Katı modda tüm dosyalar tek veri akışı olarak sıkıştırılır; rastgele erişim yavaşlar ve hasar yayılım riski doğar."
      },
      {
        id: "yzk-q-v-18",
        week: "Vize · VTYS & Sıkıştırma",
        isFinal: false,
        q: "Parola korumalı standart bir .ZIP arşivi ile başlık şifrelemeli bir .7z arşivi arasındaki EN KRİTİK güvenlik farkı nedir?",
        opts: [
          "Standart ZIP'te parola bilinmese dahi dosya adları ve dizin yapısı açıkça görülebilir",
          "7z yalnızca 8 karakter parola destekler",
          "ZIP hiçbir zaman AES-256 kullanamaz",
          "7z dosya boyutunu iki katına çıkarır"
        ],
        ans: 0,
        exp: "📌 Vize Sunum Sorusu (Veri Sıkıştırma): Klasik ZIP'te merkezi dizin başlığı açıktadır; 7z ve RAR5 'Encrypt File Names' ile başlığı da şifreler."
      },
      {
        id: "yzk-q-v-19",
        week: "Vize · VTYS & Sıkıştırma",
        isFinal: false,
        q: "WinRAR / .RAR formatını güvenilmez depolama veya ağ aktarımlarında öne çıkaran benzersiz teknoloji hangisidir?",
        opts: [
          "Otomatik MP3 dönüştürme",
          "Ağ kartı üzerinde sıkıştırma",
          "Kurtarma Kaydı (Recovery Record) ile bozuk sektörleri onarabilmesi",
          "İnternetsiz bulut eşitleme"
        ],
        ans: 2,
        exp: "📌 Vize Sunum Sorusu (Veri Sıkıştırma): RAR formatı Reed-Solomon tabanlı %1–10 Kurtarma Kaydı (Recovery Record) ile bozuk baytları onarabilir."
      },
      {
        id: "yzk-q-v-20",
        week: "Vize · IoT & Ödeme",
        isFinal: false,
        q: "Aşağıdakilerden hangisi bir programlama dili veya yazılım değil, IoT cihazları arasında veri taşımayı sağlayan haberleşme protokolüdür?",
        opts: ["C++", "Python", "MQTT", "Arduino IDE"],
        ans: 2,
        exp: "📌 Vize Sunum Sorusu (IoT): MQTT (port 1883, Publish/Subscribe) hafif bir IoT haberleşme protokolüdür."
      },
      {
        id: "yzk-q-v-21",
        week: "Vize · IoT & Ödeme",
        isFinal: false,
        q: "Sahada çalışan bir IoT cihazına fiziksel kablo takmadan uzaktan kablosuz yazılım yüklenmesine ne ad verilir?",
        opts: ["Format Atma", "OTA (Over-The-Air) Güncelleme", "Kod Silme", "Fabrika Ayarları"],
        ans: 1,
        exp: "📌 Vize Sunum Sorusu (IoT): OTA (Over-The-Air) sahadaki cihazlara kablosuz uzaktan firmware güncellemesi yapılmasını sağlar."
      },
      {
        id: "yzk-q-v-22",
        week: "Vize · IoT & Ödeme",
        isFinal: false,
        q: "Gerçek kredi kartı numarasını gizleyerek yerine matematiksel olarak geri döndürülemeyen rastgele bir kod üreten teknoloji hangisidir?",
        opts: ["Tokenizasyon", "Şifreleme (Encryption)", "Açık Bankacılık", "Dinamik Kriptogram"],
        ans: 0,
        exp: "📌 Vize Sunum Sorusu (Elektronik Ödeme): Şifreleme geri çözülebilir; Tokenizasyon ise Token Vault kullanarak formülsüz ve geri döndürülemez kod üretir."
      },
      {
        id: "yzk-q-v-23",
        week: "Vize · IoT & Ödeme",
        isFinal: false,
        q: "NFC teknolojisinde cihazların çekim mesafesinin yaklaşık 4 cm ile kısıtlanmasının temel sebebi nedir?",
        opts: [
          "Çip maliyetini düşürmek",
          "İnternet hızını artırmak",
          "Sinyal kopyalama (skimming) saldırılarını önlemek",
          "Radyo dalgalarını azaltmak"
        ],
        ans: 2,
        exp: "📌 Vize Sunum Sorusu (Elektronik Ödeme): NFC (13.56 MHz) ≤4 cm mesafeyle fiziksel skimming riskini en aza indirir."
      },
      {
        id: "yzk-q-v-24",
        week: "Vize · IoT & Ödeme",
        isFinal: false,
        q: "Kart verilerini işleyen tüm kurumların uymak zorunda olduğu global veri güvenliği standardı hangisidir?",
        opts: ["ISO 9001", "PCI-DSS", "KVKK", "Token Vault"],
        ans: 1,
        exp: "📌 Vize Sunum Sorusu (Elektronik Ödeme): PCI-DSS kart verisi güvenliği için 12 temel küresel kural içerir."
      },
      {
        id: "yzk-q-v-25",
        week: "Vize · IoT & Ödeme",
        isFinal: false,
        q: "Kripto piyasasındaki yüksek dalgalanma riskini çözmek için değerini itibari paralara endeksleyen varlıklara ne denir?",
        opts: ["Bitcoin", "Stablecoin", "Altcoin", "Dağıtık Defter"],
        ans: 1,
        exp: "📌 Vize Sunum Sorusu (Elektronik Ödeme): Stablecoin değeri itibari paraya (örn. USD) endekslidir."
      },
      {
        id: "yzk-q-v-26",
        week: "Vize · IoT & Ödeme",
        isFinal: false,
        q: "Sıcak cüzdan ile soğuk cüzdan arasındaki temel fark nedir?",
        opts: [
          "Sıcak cüzdan internete bağlıdır, soğuk cüzdan internetten bağımsız donanım tabanlıdır",
          "Soğuk cüzdanlar sadece Bitcoin içindir",
          "Sıcak cüzdanlar daha güvenlidir",
          "Aralarında fark yoktur"
        ],
        ans: 0,
        exp: "📌 Vize Sunum Sorusu (Sanal Para): Sıcak cüzdan (MetaMask, Trust) internete bağlıdır; soğuk cüzdan (Ledger, Trezor) çevrimdışı donanım tabanlı olduğu için daha güvenlidir."
      },
      {
        id: "yzk-q-v-27",
        week: "Vize · IoT & Ödeme",
        isFinal: false,
        q: "Bir blok zinciri node'u kurarken ilk adım nedir?",
        opts: [
          "Doğrudan kaynak koddan derleme yapmak",
          "Ortamı seçmek: kendi donanım mı, bulut mu kullanılacak",
          "Güvenlik duvarını devre dışı bırakmak",
          "Cüzdan uygulaması indirmek"
        ],
        ans: 1,
        exp: "📌 Vize Sunum Sorusu (Sanal Para): Node kurulumu önce ortam seçimiyle (kendi donanımı veya bulut sunucu) başlar."
      }
    ],
    traps: [
      { id: "yzk-t1", week: "F1 · 3D Yazılım", isFinal: true, isCritical: true, statement: "OBJ dosya biçimi iskelet (rig) ve karmaşık animasyon verilerini taşımakta FBX'ten üstündür.", isTrue: false, reason: "OBJ temel geometri ve UV taşır, animasyon desteği sınırlıdır; iskelet ve animasyon için FBX tercih edilir." },
      { id: "yzk-t2", week: "F1 · 3D Yazılım", isFinal: true, isCritical: true, statement: "Blender'ın 'bpy' modülü standart Python kurulumunda varsayılan olarak bulunur ve herhangi bir terminalden çalışır.", isTrue: false, reason: "bpy yalnızca Blender'ın kendi gömülü Python ortamında (Scripting alanı) kullanılabilir." },
      { id: "yzk-t3", week: "F2 · Akıllı Ev", isFinal: true, statement: "Akıllı ev sistemlerinde aktüatör ortamdan bilgi toplar, sensör ise fiziksel komutu uygular.", isTrue: false, reason: "Tam tersi! Sensör algılar (hareket/sıcaklık), Aktüatör uygular (lamba/priz/kilit)." },
      { id: "yzk-t4", week: "F2 · Akıllı Ev", isFinal: true, statement: "Matter standardı farklı marka akıllı ev cihazlarının Wi-Fi veya Thread üzerinden birlikte çalışmasını kolaylaştırır.", isTrue: true, reason: "Matter, ekosistemler arası uyumluluğu artırmak için geliştirilen ortak standarttır." },
      { id: "yzk-t5", week: "F3 · Arduino", isFinal: true, isCritical: true, statement: "Arduino Uno'da analogRead() 0–255, analogWrite() ise 0–1023 aralığında değer kullanır.", isTrue: false, reason: "Tam tersi! analogRead() 0–1023 (10-bit ADC), analogWrite() PWM 0–255 (8-bit) aralığındadır." },
      { id: "yzk-t6", week: "F3 · Arduino", isFinal: true, statement: "HC-SR04 ultrasonik mesafe sensöründe Trig pini ses dalgasını gönderir, Echo pini yansımayı yakalar.", isTrue: true, reason: "Doğru! Mesafe = (sure / 2) / 29.2 formülüyle cm olarak hesaplanır." },
      { id: "yzk-t7", week: "F4 · Bulut Depolama", isFinal: true, isCritical: true, statement: "Bulut senkronizasyonu (Google Drive/OneDrive) tam bir yedekleme çözümüdür; silinen dosya diğer cihazlarda kalır.", isTrue: false, reason: "Senkronizasyon yedekleme değildir! Bir cihazda silinen dosya tüm cihazlardan silinir; ayrı yedek/sürümleme gerekir." },
      { id: "yzk-t8", week: "F4 · Bulut Depolama", isFinal: true, isCritical: true, statement: "RAID 1 veriyi iki diske aynen kopyalar; RAID 5 ise veri ve parite bilgisini en az üç diske dağıtır.", isTrue: true, reason: "Doğru! RAID 1 ayna (mirror), RAID 5 parite (parity) mimarisidir." },
      { id: "yzk-t9", week: "F4 · Bulut Depolama", isFinal: true, statement: "Bulut depolamada sık kullanılan sıcak veriler HDD'de, arşiv verileri ise SSD'de saklanır.", isTrue: false, reason: "Tam tersi! Hız için sık kullanılan veriler ve VT'ler SSD'de, düşük maliyetli arşivler HDD'de tutulur." },
      { id: "yzk-t10", week: "F5 · Google Dokümanlar", isFinal: true, isCritical: true, statement: "Google Dokümanlar'da 'Yorumcu (Commenter)' rolündeki kullanıcı metni doğrudan kalıcı silebilir.", isTrue: false, reason: "Yorumcu yalnızca yorum yazar ve Önerme (Suggesting) modunda onay bekleyen öneri bırakır." },
      { id: "yzk-t11", week: "F5 · Google Dokümanlar", isFinal: true, statement: "Operational Transformation (OT) aynı anda düzenlenen belgelerde karakter indeksi kaymalarını çözerek tutarlılık sağlar.", isTrue: true, reason: "Doğru! Aynı anda 100 kullanıcının çakışmadan yazabilmesi OT sayesinde olur." },
      { id: "yzk-t12", week: "F6 · OpenOffice", isFinal: true, isCritical: true, statement: "64-bit Windows sistemlerde OpenOffice Base ve sihirbazları çalıştırmak için 64-bit Java (JDK) kurulmalıdır.", isTrue: false, reason: "64-bit sistemlerde bile OpenOffice Base için 32-bit JRE (Java Runtime Environment) zorunludur!" },
      { id: "yzk-t13", week: "F6 · OpenOffice", isFinal: true, statement: ".odt ve .ods uzantılı ODF dosyaları aslında içinde XML dosyaları barındıran sıkıştırılmış ZIP arşivleridir.", isTrue: true, reason: "Doğru! content.xml metni, styles.xml biçimleri, Pictures/ görselleri tutar." },
      { id: "yzk-t14", week: "F7 · Oracle Solaris", isFinal: true, isCritical: true, statement: "Oracle Solaris'te DTrace servis yönetimi, SMF ise canlı performans analizi yapar.", isTrue: false, reason: "Tam tersi! DTrace canlı sistem/uygulama analizi yapar; SMF (Service Management Facility) bağımlılık odaklı servis yönetimidir." },
      { id: "yzk-t15", week: "F7 · Oracle Solaris", isFinal: true, statement: "ZFS dosya sistemi ve volume manager'ı tek katmanda birleştirir ve RAID-Z ile sessiz veri bozulmasını önler.", isTrue: true, reason: "Doğru! End-to-end checksum ve 16 EB ölçekle Solaris'in amiral gemisidir." },
      { id: "yzk-t16", week: "F8 · Oyun Platformları", isFinal: true, isCritical: true, statement: "Unreal Engine 5'te Nanite küresel aydınlatmayı, Lumen ise yüksek detaylı 3D geometriyi yönetir.", isTrue: false, reason: "Tam tersi! Nanite = 3D geometri, Lumen = küresel aydınlatma ve yansımalar." },
      { id: "yzk-t17", week: "F8 · Oyun Platformları", isFinal: true, statement: "Godot MIT lisansı ile tamamen ücretsizdir ve geliştiriciden %0 gelir payı alır.", isTrue: true, reason: "Doğru! Unreal $1M üstünde %5 pay (Epic Store'da %0), Unity $200K üstünde Pro abonelik ister." },
      { id: "yzk-t18", week: "F9 · Oyun Mekanikleri", isFinal: true, statement: "God of War (2018)'de Leviathan Baltası'nın otomatik olarak ele dönmesi için yönetmen Cory Barlog ısrar etmiştir.", isTrue: false, reason: "Tam tersi! Otomatik dönüş önerisini reddedip oyuncunun tuşla çağırmasında (aktif karar) ısrar etti." },
      { id: "yzk-t19", week: "F10 · Siber Güvenlik", isFinal: true, isCritical: true, statement: "IDS ağ trafiğinin tam üzerinde durup saldırı paketlerini otomatik olarak kesen aktif önleme sistemidir.", isTrue: false, reason: "Pasif izleyip alarm üreten IDS'tir; trafiğin üzerinde (in-line) durup aktif engelleyen IPS'tir." },
      { id: "yzk-t20", week: "F10 · Siber Güvenlik", isFinal: true, statement: "İndirilen kurulum dosyasının SHA-256 hash değerini doğrulamak CIA üçlüsündeki Bütünlük (Integrity) ilkesiyle ilgilidir.", isTrue: true, reason: "Doğru! Dosyanın yolda değiştirilmediğini ve orijinal olduğunu kanıtlar." },
      { id: "yzk-t21", week: "Vize · VTYS & Sıkıştırma", isFinal: false, statement: "Parola korumalı klasik .ZIP dosyasında parola bilinmese bile içindeki dosya adları ve klasör yapısı görülebilir.", isTrue: true, reason: "Doğru! Başlık şifreleme ('Encrypt File Names') .7z ve RAR5 formatlarında bulunur." },
      { id: "yzk-t22", week: "Vize · IoT & Ödeme", isFinal: false, statement: "Tokenizasyon matematiksel olarak anahtarla geri çözülebilen şifreleme (encryption) ile aynı şeydir.", isTrue: false, reason: "Şifreleme geri çözülebilir; Tokenizasyon formülsüz ve geri döndürülemez rastgele kod üretir (Token Vault)." },
      { id: "yzk-t23", week: "Vize · İşletim Sistemleri", isFinal: false, statement: "Android Inc.'i 2005 yılında satın alan şirket Microsoft'tur.", isTrue: false, reason: "Tarihçe slaydına (s.4) göre Android Inc.'i 2005'te Google satın almıştır (sunumun cevap slaydında B yazım hatası var)." },
      { id: "yzk-t24", week: "F11 · Yapay Zekâ", isFinal: true, statement: "Yapay zekâ araçları emin bir dille yanıt verdiğinde kaynak doğrulaması yapmaya gerek kalmaz.", isTrue: false, reason: "YZ yanlış veya uydurma bilgi üretebilir; kritik veriler mutlaka güvenilir ikinci kaynaktan doğrulanmalıdır." },
      { id: "yzk-t25", week: "F12 · Kurumsal Ağlar", isFinal: true, isCritical: true, statement: "Bakır Cat6 kablo 550 metreye, Çok Modlu Fiber (Multi-Mode) ise en fazla 100 metreye kadar veri taşır.", isTrue: false, reason: "Tam tersi! Cat6/Cat6A bakır en fazla 100 m, Çok Modlu Fiber 550 m, Tek Modlu Fiber ise kilometrelerce mesafeye iletim yapar." },
      { id: "yzk-t26", week: "F12 · Kurumsal Ağlar", isFinal: true, isCritical: true, statement: "Windows bir istemcide 169.254.x.x (APIPA) IP adresi görülmesi DNS sunucusunun alan adını çözemediğini gösterir.", isTrue: false, reason: "APIPA (169.254.x.x), istemcinin DHCP sunucusuna ulaşamadığını gösterir; DNS sorunu için IP'ye ping gider ama isim açılmaz (nslookup)." },
      { id: "yzk-t27", week: "F12 · Kurumsal Ağlar", isFinal: true, statement: "Router (Katman 3), Switch'lerin aksine genel yayın (Broadcast) mesajlarını başka ağlara sızdırmaz ve farklı ağları IP yönlendirme tablosuyla bağlar.", isTrue: true, reason: "Doğru! Broadcast izolasyonu sağlayarak gereksiz trafik yükünün diğer şubeleri yavaşlatmasını önler." }
    ],
    flashcards: [
      { id: "yzk-fc1", week: "F1 · 3D Yazılım", front: "FBX vs OBJ vs STL vs glTF?", back: "FBX: model+rig+animasyon | OBJ: geometri+UV (animasyon sınırlı) | STL: 3D baskı | GLB/glTF: web/gerçek zamanlı." },
      { id: "yzk-fc2", week: "F1 · 3D Yazılım", front: "Rigging ve Skinning farkı?", back: "Rigging: karaktere kemik/eklem eklemek. Skinning: model yüzeyinin bu iskeletle nasıl hareket edeceğini belirlemek." },
      { id: "yzk-fc3", week: "F1 · 3D Yazılım", front: "Unity'de Time.deltaTime neden kullanılır?", back: "Update() kare hızına bağlı çalışır; hız × Time.deltaTime ile hareket farklı FPS değerlerinde aynı hızda olur." },
      { id: "yzk-fc4", week: "F1 · 3D Yazılım", front: "GLSL ve HLSL nedir?", back: "GPU'da çalışan gölgelendirici (shader) dilleri. GLSL = OpenGL, HLSL = Direct3D." },
      { id: "yzk-fc5", week: "F2 · Akıllı Ev", front: "Sensör · Hub · Aktüatör görevleri?", back: "Sensör: algılar | Hub/ağ geçidi: kuralı yönetir | Aktüatör: komutu fiziksel uygular (lamba, priz, kilit)." },
      { id: "yzk-fc6", week: "F2 · Akıllı Ev", front: "Matter nedir?", back: "Farklı marka akıllı ev cihazlarının birlikte çalışmasını kolaylaştıran standart (Wi-Fi veya Thread üzerinden)." },
      { id: "yzk-fc7", week: "F2 · Akıllı Ev", front: "Otomasyonun 3 parçası?", back: "Tetikleyici (olay) + Koşul (ölçüt) + Eylem (yapılacak iş)." },
      { id: "yzk-fc8", week: "F3 · Arduino", front: "analogRead / analogWrite / Servo aralıkları?", back: "analogRead: 0–1023 | analogWrite (PWM): 0–255 | Servo: 0°–180° | digitalRead: 0 veya 1." },
      { id: "yzk-fc9", week: "F3 · Arduino", front: "Arduino vs Raspberry Pi?", back: "Arduino: işletim systemsiz mikrodenetleyici (ATmega328P, C/C++). Raspberry Pi: Linux çalışan mini bilgisayar." },
      { id: "yzk-fc10", week: "F3 · Arduino", front: "HC-SR04 Trig & Echo pinleri?", back: "Trig: ses dalgası gönderir. Echo: yansımayı yakalar. Formül: (sure / 2) / 29.2 cm." },
      { id: "yzk-fc11", week: "F4 · Bulut Depolama", front: "IaaS → PaaS → SaaS örnekleri?", back: "IaaS: S3, Azure Blob (altyapı) | PaaS: Firebase, App Engine (platform) | SaaS: Google Drive, OneDrive, Dropbox (hazır yazılım)." },
      { id: "yzk-fc12", week: "F4 · Bulut Depolama", front: "Nesne / Dosya / Blok depolama?", back: "Nesne: medya/yedek (bucket+API) | Dosya: ortak klasör (NFS/SMB) | Blok: sanal makine/veritabanı diski." },
      { id: "yzk-fc13", week: "F4 · Bulut Depolama", front: "RAID 1 vs RAID 5?", back: "RAID 1: 2 diske ayna kopya. RAID 5: veri + pariteyi en az 3 diske dağıtma." },
      { id: "yzk-fc14", week: "F4 · Bulut Depolama", front: "3-2-1 Yedekleme Kuralı?", back: "3 kopya · 2 farklı ortam/medya · 1 kopya kurum dışında (off-site)." },
      { id: "yzk-fc15", week: "F5 · Google Dokümanlar", front: "Operational Transformation (OT)?", back: "Aynı anda 100 kişinin çakışmadan yazmasını sağlayan matematiksel eşzamanlılık algoritması." },
      { id: "yzk-fc16", week: "F5 · Google Dokümanlar", front: "Sayfasız Düzen (Pageless) avantajı?", back: "Fiziksel kağıt sınırı yok; geniş tablolar taşmaz ve katlanabilir başlıklar sunar." },
      { id: "yzk-fc17", week: "F5 · Google Dokümanlar", front: "Google Apps Script nedir?", back: "JavaScript tabanlı otomasyon aracı (Form → şablon Docs → PDF → e-posta)." },
      { id: "yzk-fc18", week: "F6 · OpenOffice", front: "OpenOffice Base için hangi Java şart?", back: "64-bit sistemlerde bile mutlaka 32-bit JRE (Java Runtime Environment)." },
      { id: "yzk-fc19", week: "F6 · OpenOffice", front: ".odt / .ods dosyasının iç yapısı?", back: "Sıkıştırılmış ZIP arşivi: content.xml (metin), styles.xml (stil), Pictures/ (görseller)." },
      { id: "yzk-fc20", week: "F6 · OpenOffice", front: "Quickstarter vs AutoRecovery?", back: "Quickstarter: sistem tepsisinde bekleyip açılışı hızlandırır. AutoRecovery: 5–10 dk'da bir kurtarma yedeği alır." },
      { id: "yzk-fc21", week: "F7 · Oracle Solaris", front: "ZFS nedir?", back: "Dosya sistemi + volume manager tek katman; checksum, RAID-Z self-healing, snapshot, 16 EB." },
      { id: "yzk-fc22", week: "F7 · Oracle Solaris", front: "Solaris Zones · DTrace · SMF · IPS?", back: "Zones: OS sanallaştırma | DTrace: canlı analiz | SMF: servis yönetimi | IPS: paket/güncelleme & rollback." },
      { id: "yzk-fc23", week: "F7 · Oracle Solaris", front: "Silicon Secured Memory (SPARC)?", back: "Buffer overflow ve over-read saldırılarını donanım seviyesinde engelleyen Solaris güvenlik özelliği." },
      { id: "yzk-fc24", week: "F8 · Oyun Platformları", front: "Godot · Unity · Unreal · GameMaker?", back: "Godot: MIT %0, GDScript/C# | Unity: C#, $200K Pro | Unreal: C++/Blueprints/UE6 Verse, $1M %5 (Epic %0) | GameMaker: saf 2D, GML." },
      { id: "yzk-fc25", week: "F8 · Oyun Platformları", front: "DOD / ECS vs DDD?", back: "DOD/ECS: bitişik bellek ile CPU önbelleği hızı. DDD: JSON/XML ile kod değiştirmeden ayar." },
      { id: "yzk-fc26", week: "F8 · Oyun Platformları", front: "Nanite ve Lumen (UE5)?", back: "Nanite: yüksek detaylı 3D geometri. Lumen: gerçek zamanlı küresel aydınlatma ve yansımalar." },
      { id: "yzk-fc27", week: "F9 · Oyun Mekanikleri", front: "Mekanik formülü & Karar döngüsü?", back: "Girdi + Kural + Geri bildirim = Mekanik. Döngü: Durum → Seçim → Eylem → Sonuç." },
      { id: "yzk-fc28", week: "F9 · Oyun Mekanikleri", front: "Nemesis Sistemi (US10926179B2)?", back: "Warner Bros. (Shadow of Mordor): düşmanların geçmiş karşılaşmaları hatırlayıp rütbe alması — patent nedeniyle tartışmalı." },
      { id: "yzk-fc29", week: "F10 · Siber Güvenlik", front: "CIA Üçlüsü & Örnekleri?", back: "Gizlilik (AES/VPN/MFA) · Bütünlük (SHA-256 hash/imza) · Erişilebilirlik (3-2-1 yedek/DDoS/yama)." },
      { id: "yzk-fc30", week: "F10 · Siber Güvenlik", front: "IDS vs IPS vs SIEM?", back: "IDS: pasif izleme + alarm | IPS: in-line aktif engelleme | SIEM (Splunk/Wazuh): merkezi log + korelasyon." },
      { id: "yzk-fc31", week: "F10 · Siber Güvenlik", front: "Nmap · Wireshark · Nessus/OpenVAS?", back: "Nmap: port/servis/OS tarama | Wireshark: canlı paket/PCAP analizi | Nessus/OpenVAS: CVE/CVSS zafiyet tarama." },
      { id: "yzk-fc32", week: "Vize · Karma", front: "Vize kritik kısaltmalar: OTA, MQTT, PCI-DSS, Gatekeeper?", back: "OTA: kablosuz güncelleme | MQTT: IoT protokolü (1883) | PCI-DSS: kart veri güvenliği (12 kural) | Gatekeeper: macOS imzasız uygulama engeli." },
      { id: "yzk-fc33", week: "F11 · Yapay Zekâ", front: "ML vs DL vs NLP vs Üretken YZ?", back: "ML: örnek veriden öğrenme | DL: çok katmanlı sinir ağları | NLP: insan dili analizi/çeviri | GenAI: yeni metin/görsel/ses/kod üretme." },
      { id: "yzk-fc34", week: "F11 · Yapay Zekâ", front: "İyi istemin 3 bileşeni & YZ 5 adımlı akışı?", back: "İstem: Rol/hedef + Bağlam/seviye + Biçim/sınır. Akış: Veri → Eğitim → Yeni girdi → Çıktı → İnsan kontrolü." },
      { id: "yzk-fc35", week: "F12 · Kurumsal Ağlar", front: "Cat6 vs Multi-Mode Fiber vs Single-Mode Fiber?", back: "Cat6 bakır: max 100 m (1–10 Gbps, PoE) | Multi-Mode: 550 m (bina içi) | Single-Mode: km'lerce (lazer, kampüs/şehirler arası)." },
      { id: "yzk-fc36", week: "F12 · Kurumsal Ağlar", front: "Hub (L1) vs Switch (L2) vs Router (L3)?", back: "Hub: tüm portlara kopyalar | Switch: MAC tablosu + VLAN + STP | Router: IP yönlendirme + Default Gateway + Broadcast izolasyonu." },
      { id: "yzk-fc37", week: "F12 · Kurumsal Ağlar", front: "NAT · VLAN · STP · PoE · WLC?", back: "NAT: Private→Public IP | VLAN: mantıksal ağ izolasyonu | STP: döngü koruması | PoE: Ethernet'ten güç | WLC: merkezi AP/Roaming." },
      { id: "yzk-fc38", week: "F12 · Kurumsal Ağlar", front: "DHCP DORA · NAK · APIPA · nslookup?", back: "DORA: Discover→Offer→Request→ACK | NAK: sıfırla, Discover'dan başla | APIPA 169.254.x.x: DHCP yok | nslookup: DNS testi." }
    ],
    cheatSheets: [
      {
        title: "12 Final Sunumu — Tek Bakışta Sınav Özeti",
        rows: [
          ["F1 · 3D Yazılım Sistemleri", "Poligonal/NURBS/Heykel · Rigging & Skinning · Time.deltaTime · bpy · Three.js · GLSL/HLSL · FBX/OBJ/GLB/STL/USD (5 soru)"],
          ["F2 · Akıllı Ev Sistemleri", "Sensör → Hub → Aktüatör · Wi-Fi/BLE/Zigbee/Z-Wave/Thread · Matter · Home Assistant · Tetikleyici+Koşul+Eylem (5 soru)"],
          ["F3 · Arduino", "setup() 1 kez, loop() sonsuz · analogRead 0–1023, PWM 0–255, Servo 0–180° · HC-SR04 (Trig/Echo) · ESP8266 3.3V (7 soru)"],
          ["F4 · Bulut Depolama", "Public/Private/Hybrid · IaaS/PaaS/SaaS · Nesne/Dosya/Blok · Meta veri · RAID 1 vs 5 · HTTPS/AES-256 · 3-2-1 (5 soru)"],
          ["F5 · Google Dokümanlar", "OT algoritması (100 kişi) · IndexedDB · Yorumcu/Önerme modu · Sayfasız düzen · Apps Script · TLS/AES-256 (4 soru)"],
          ["F6 · OpenOffice", "1999 Sun → Apache 2.0 · Tipik vs Özel · 32-bit JRE şart! · ODF = ZIP + XML · Quickstarter & AutoRecovery (5 soru)"],
          ["F7 · Oracle Solaris", "SunOS → 2010 Oracle · ZFS (16 EB, RAID-Z) · Zones · DTrace · SMF · IPS (rollback) · Silicon Secured Memory"],
          ["F8 · Oyun Platformları", "OOP / DOD-ECS / DDD · Godot (MIT %0) · Unity (C#) · Unreal (Nanite/Lumen, UE6 Verse) · GameMaker (saf 2D GML) (5 soru)"],
          ["F9 · Oyun Mekanikleri", "Girdi+Kural+Geri bildirim · Psycho Mantis · Leviathan Baltası · Pogo · Stormveil Castle · Nemesis US10926179B2 (5 soru)"],
          ["F10 · Siber Güvenlik", "CIA (SHA-256=Bütünlük) · EDR · Firewall · IDS vs IPS · Nmap/Wireshark/Nessus · BitLocker/LUKS · SIEM (Splunk/Wazuh) · 3-2-1 (5 soru)"],
          ["F11 · Yapay Zekâ", "1956 · ML/DL/NLP/GenAI · ChatGPT/Gemini/Copilot · Canva/Firefly/DALL·E · DeepL · Deepfake · 3'lü istem (5 soru)"],
          ["F12 · Kurumsal Ağlar", "LAN/WLAN/MAN/WAN · Cat6 100m / MM 550m / SM km · Hub/Switch(MAC/VLAN/STP)/Router · NAT · WLC · DORA/APIPA/nslookup (5 soru)"]
        ]
      },
      {
        title: "En Çok Karıştırılan Kavramlar & Kıyas Tablosu",
        rows: [
          ["IDS vs IPS", "IDS: pasif izler, alarm üretir · IPS: in-line çalışır, saldırıyı anında engeller"],
          ["Senkronizasyon vs Yedekleme", "Senkronizasyon silmeyi her cihaza yansıtır · Yedekleme ayrı geçmiş kopya tutar (3-2-1)"],
          ["Şifreleme vs Tokenizasyon", "Şifreleme anahtarla geri çözülür · Tokenizasyon formülsüz, geri döndürülemez"],
          ["DTrace vs SMF vs IPS vs Zones", "DTrace: canlı analiz · SMF: servis · IPS: paket/güncelleme · Zones: OS sanallaştırma"],
          ["Nanite vs Lumen (UE5)", "Nanite: 3D geometri · Lumen: küresel aydınlatma ve yansımalar"],
          ["analogRead vs analogWrite", "analogRead(A0): 0–1023 (10-bit giriş) · analogWrite(pin): 0–255 (8-bit PWM çıkış)"],
          ["ZIP vs 7z/RAR5 Güvenliği", "Klasik ZIP dosya adlarını açık gösterir · 7z/RAR5 başlığı da şifreler (Encrypt File Names)"],
          ["Ayrık vs Katı (Solid) Arşiv", "Ayrık: izole hata, hızlı erişim · Katı: en yüksek sıkıştırma, tek dosya için öncekiler çözülür"],
          ["Hub vs Switch vs Router", "Hub (L1): herkese kopyalar · Switch (L2): MAC tablosuyla hedef porta · Router (L3): IP yönlendirme & Broadcast izolasyonu"],
          ["APIPA (169.254) vs DNS (nslookup)", "169.254.x.x: DHCP'ye ulaşılamıyor (kablo/switch kontrol) · IP ping var ama isim açılmıyor: nslookup DNS testi"]
        ]
      },
      {
        title: "Vize Klasörü Hızlı Hatırlatma (9 Dosya)",
        rows: [
          ["Windows 10", "29 Tem 2015 · Destek sonu 14 Eki 2025 (22H2) · Media Creation Tool / ISO + Rufus · Boot F12/F9/F11/Esc"],
          ["macOS", "Darwin Unix (Registry yok) · Apple Silicon 18–22 saat · Gatekeeper · Evrensel Pano · Swift/SwiftUI"],
          ["Android", "2005 Google satın aldı · Linux/AOSP · Android Studio · Kotlin/Java · Activity/Fragment/Intent/Service"],
          ["vize.pdf Temelleri", "Track/Sector · Mantıksal bad sector → chkdsk /r · Sistem vs Uygulama yazılımı · 1–5. bilgisayar nesli"],
          ["VTYS", "Dış/Kavramsal/İç katman · PK/FK/JOIN · ACID (Atomicity/Durability) · NoSQL MongoDB (belge/yatay ölçek)"],
          ["Veri Sıkıştırma", "Shannon Entropisi (.mp4 sıkışmaz) · Deflate (LZ77+Huffman) · LZ77 (Mesafe,Uzunluk) · WinRAR Recovery Record"],
          ["IoT & Ödeme & Sanal Para", "MQTT (1883) · OTA · NFC ≤4 cm · PCI-DSS · Stablecoin · Sıcak (MetaMask) vs Soğuk (Ledger) · Node ilk adım: ortam seç"]
        ]
      }
    ]
  },
  deepNotes: {
    "yzk-f1": {
      intro: "3D yazılım sistemleri; genişlik (X), yükseklik (Y) ve derinlik (Z) eksenlerinde nesne oluşturma, malzeme/ışık ekleme, canlandırma ve görüntüye dönüştürme (render) araçlarının bütünüdür.",
      concepts: [
        "Poligonal modelleme (vertex, edge, face), NURBS eğrileri ve dijital heykel temel modelleme yaklaşımlarıdır.",
        "PBR (Fizik Tabanlı Görselleştirme) malzeme, metaliklik, pürüzlülük ve UV haritalarıyla tutarlı görünüm sağlar.",
        "Render yöntemleri: Rasterleştirme (hızlı/gerçek zamanlı oyunlar) ve Ray Tracing (gerçekçi/yüksek maliyet)."
      ],
      steps: [
        "1. Modelleme → 2. Malzeme/Doku → 3. Işık ve Kamera → 4. Animasyon (Keyframe/Rig/Skinning) → 5. Render.",
        "Blender: resmî kurulum sihirbazı; Unity: Unity Hub; Unreal Engine: Epic Games Launcher; Maya: Autodesk hesabı."
      ],
      pitfalls: [
        "Blender bpy kodu normal Python terminalinde çalışmaz; Blender Python ortamında çalıştırılmalıdır.",
        "OBJ animasyon taşımakta sınırlıdır; iskelet ve animasyon için FBX kullanılır.",
        "Unity Update() kare hızına bağlıdır; Time.deltaTime ile çarpılmazsa farklı PC'lerde farklı hız oluşur."
      ],
      examTip: "Bu sunumdaki 5 değerlendirme sorusunu birebir bil: FBX vs OBJ, Time.deltaTime, malzeme/ışık kontrolü, bpy ortamı ve mobil poligon/doku bütçesi!"
    },
    "yzk-f2": {
      intro: "Akıllı ev; aydınlatma, iklimlendirme ve güvenlik cihazlarının yalnızca uzaktan değil, önceden tanımlı otomasyon kurallarıyla birlikte çalıştığı yaşam alanıdır.",
      concepts: [
        "Sensör algılar, Hub/kontrol birimi kuralı işler, Aktüatör fiziksel komutu uygular.",
        "Protokoller: Wi-Fi (kamera), BLE, Zigbee, Z-Wave, Thread (mesh) ve markalar arası uyumluluk standardı Matter.",
        "Platformlar: Apple Home, Google Home, Amazon Alexa, Samsung SmartThings ve yerel kontrol sunan Home Assistant."
      ],
      steps: [
        "İhtiyacı belirle → Ağ/hub uyumluluğunu kontrol et → Kapsamayı doğrula → Eşleştir → Otomasyon kur ve test et.",
        "Güvenlik: varsayılan şifreyi değiştir, MFA aç, IoT ağı ayır, firmware güncelle."
      ],
      pitfalls: [
        "Sensör ve aktüatör görevlerini ters işaretleme (hareketi sensör algılar, lambayı aktüatör açar).",
        "Kritik güvenlik işlerinde tek başına bulut uygulamasına güvenme; akıllı kilitte yedek mekanik anahtar önemlidir."
      ],
      examTip: "Sunumdaki 5 sorunun tümü temel rolleri sorar: hareket sensörü, hub/ağ geçidi, zamanlama/otomasyon, güçlü parola+güncelleme, otomasyon senaryosu."
    },
    "yzk-f3": {
      intro: "Arduino, mikrodenetleyici kartı (Uno: ATmega328P) ve IDE'yi birleştiren işletim systemsiz, açık kaynaklı elektronik geliştirme platformudur.",
      concepts: [
        "Arduino gerçek zamanlı tek görev mikrodenetleyicisidir; Raspberry Pi işletim sistemi çalıştıran mini bilgisayardır.",
        "Dijital pinler 0–13, Analog pinler A0–A5 (0–1023). PWM analogWrite 0–255; Servo 0°–180°.",
        "HC-SR04 (Trig/Echo), DHT11/22 (sıcaklık/nem), LDR (ışık), PIR (hareket), HC-05 (Bluetooth), ESP8266 (3.3V Wi-Fi)."
      ],
      steps: [
        "setup() üstü: #include, #define/const int, global değişkenler.",
        "setup() içi: 1 kez çalışır (pinMode, Serial.begin(9600)).",
        "loop() içi: sonsuz döngü (oku → karar ver → çıkış üret)."
      ],
      pitfalls: [
        "LED devresinde seri direnç akımı sınırlayıp LED'in yanmasını önler.",
        "HC-SR04'te yansımayı yakalayan pin Echo'dur; Trig ses gönderir.",
        "ESP8266 harici 3.3V ister; HC-05 TX pini Arduino RX pinine bağlanır."
      ],
      examTip: "7 birebir sorunun tamamı temel: setup(), 0–1023, Raspberry Pi farkı, LED direnci, Echo pini, #include konumu, Serial.available()."
    },
    "yzk-f4": {
      intro: "Bulut depolama; verilerin sağlayıcı veri merkezindeki sunucularda saklanıp internet üzerinden her cihazdan erişilebildiği sistemdir.",
      concepts: [
        "Türler: Genel, Özel, Hibrit, Topluluk. Hizmet modelleri: IaaS (S3), PaaS (Firebase), SaaS (Google Drive).",
        "Depolama modelleri: Nesne (bucket/API), Dosya (NFS/SMB), Blok (VM/VT diski).",
        "Donanım & Koruma: SSD (sıcak veri) + HDD (arşiv), RAID 1 (ayna), RAID 5 (parite), checksum, replikasyon."
      ],
      steps: [
        "Dosya yükleme: Seç → HTTPS (TLS) ile gönder → Kimlik/izin/boyut kontrolü → Dağıtık sunuculara yaz ve kopyala → Meta veriyi VT'ye kaydet."
      ],
      pitfalls: [
        "Senkronizasyon yedekleme değildir: silinen dosya tüm cihazlara yansır!",
        "Aktarımda HTTPS (TLS), diskte AES-256 şifreleme kullanılır. Güvenli yedek için 3-2-1 kuralı uygulanır."
      ],
      examTip: "5 mini test sorusu banko adaydır: Meta veri, Google Drive=SaaS, RAID 1, silme tüm cihazlara yansır, HTTPS (TLS)."
    },
    "yzk-f5": {
      intro: "Google Dokümanlar; kurulum gerektirmeyen, tek canlı URL üzerinden eşzamanlı iş birliği sunan bulut-öncelikli belge platformudur.",
      concepts: [
        "Operational Transformation (OT): aynı anda 100 kullanıcının çakışmadan yazmasını sağlayan algoritma.",
        "IndexedDB: çevrimdışı (offline) modda değişikliklerin tarayıcıda tutulduğu yerel veritabanı.",
        "Akıllı Çipler (@), Sayfasız Düzen (Pageless), Doküman Sekmeleri (Tabs), Gemini AI ve Apps Script."
      ],
      steps: [
        "Roller: Görüntüleyen (okur) → Yorumcu (yorum + Önerme modu) → Düzenleyen (tam yetki).",
        "Güvenlik: TLS + AES-256, DLP, Google Vault ve Zero Trust."
      ],
      pitfalls: [
        "Yorumcu metni doğrudan kalıcı silemez veya eski sürümü geri yükleyemez.",
        "Ctrl+Shift+V biçimsiz yapıştırır; Ctrl+Alt+Shift+H sürüm geçmişini açar."
      ],
      examTip: "4 birebir soru: OT algoritması, Yorumcu yetkisi, Sayfasız Düzen (Pageless) ve Google Apps Script."
    },
    "yzk-f6": {
      intro: "Apache OpenOffice; Windows, Linux ve macOS'ta çalışan ücretsiz ve açık kaynaklı (Apache 2.0) bütünleşik ofis paketidir.",
      concepts: [
        "1985 StarDivision → 1999 Sun Microsystems satın alımı → 2000 OpenOffice.org → 2005 ODF ISO/IEC → 2010 LibreOffice çatallanması → 2011 Apache Vakfı.",
        "Modüller: Writer, Calc, Impress, Draw, Base ve Math.",
        "ODF dosya yapısı: .odt/.ods sıkıştırılmış ZIP arşividir (content.xml, styles.xml, Pictures/)."
      ],
      steps: [
        "Kurulum: Unpack → Tipik (Typical) veya Özel (Custom) kurulum → İlk açılışta dosya ilişkilendirme & kullanıcı kimliği.",
        "Araçlar > Seçenekler üzerinden ODF kayıt, AutoRecovery (5–10 dk), Quickstarter ve 32-bit JRE tanımlanır."
      ],
      pitfalls: [
        "64-bit sistemlerde bile OpenOffice Base için mutlaka 32-bit JRE seçili olmalıdır!"
      ],
      examTip: "5 birebir soru: Sun Microsystems (1999), 32-bit JRE, ZIP+XML, Özel (Custom) kurulum, Quickstarter."
    },
    "yzk-f7": {
      intro: "Oracle Solaris; yüksek güvenilirlik, Oracle Database/Java optimizasyonu ve donanım seviyesinde güvenlik sunan kurumsal Unix işletim sistemidir.",
      concepts: [
        "ZFS: Dosya sistemi + volume manager tek katman (checksum, RAID-Z, snapshot, 16 EB).",
        "Solaris Zones: Düşük overhead OS sanallaştırma (Non-global, Kernel, Immutable Zones).",
        "DTrace (canlı gözlemlenebilirlik), SMF (bağımlılık bilincine sahip servis yönetimi), IPS (güvenli paket/güncelleme ve Boot Environment rollback)."
      ],
      steps: [
        "Tarihçe: 1982–91 SunOS → 1992 Solaris 2.0 → 2005 OpenSolaris → 2010 Oracle satın alımı → 2011 Solaris 11 → 2018+ Solaris 11.4."
      ],
      pitfalls: [
        "Slaytlarında hazır soru olmadığı için sınavda DTrace/SMF/IPS/Zones/ZFS eşleştirmelerinin sorulma ihtimali yüksektir.",
        "SPARC donanımında buffer overflow'u engelleyen özellik Silicon Secured Memory'dir."
      ],
      examTip: "5 terimi tek satırda ezberle: ZFS=depolama · Zones=sanallaştırma · DTrace=analiz · SMF=servis · IPS=paket."
    },
    "yzk-f8": {
      intro: "Oyun geliştirme platformları grafik, fizik, ses, girdi ve sahne editörünü tek çatı altında toplayarak sıfırdan binlerce satır düşük seviye kod yazma yükünü kaldırır.",
      concepts: [
        "Asset → Object/Node → Scene mantığı.",
        "Mimariler: OOP (kalıtım), DOD/ECS (CPU önbelleğine uygun bitişik diziler), DDD (JSON/XML harici ayar).",
        "Godot (MIT %0, GDScript/C#), Unity (C#, $200K Pro), Unreal Engine (C++/Blueprints/UE6 Verse, Nanite/Lumen, $1M %5 / Epic %0), GameMaker (saf 2D GML)."
      ],
      steps: [
        "Platform seçerken ekip boyutu, 2D/3D hedefi, hedef platform (mobil/konsol/PC) ve lisans maliyeti birlikte değerlendirilir."
      ],
      pitfalls: [
        "GameMaker sadece 3D değil, saf 2D piksel oyun motorudur!",
        "Blueprints UE5'te aktiftir, UE6'da yerini Verse'e bırakır (Clair Obscur: Expedition 33'ün %95'i Blueprints)."
      ],
      examTip: "5 birebir soru: GameMaker yanlış ifadesi, Godot MIT, Blueprints→Verse, GML 2D avantajı, DOD/ECS."
    },
    "yzk-f9": {
      intro: "Oyun tasarımı iki temel sütun üzerinde durur: oyuncunun eylemlerini tanımlayan mekanikler ve bu eylemlere bağlam/anlam veren level design.",
      concepts: [
        "Mekanik = Oyuncu girdisi + Oyun kuralı + Geri bildirim. Karar döngüsü: Durum → Seçim → Eylem → Sonuç.",
        "İkonik örnekler: MGS Psycho Mantis (4. duvar), God of War Leviathan Baltası (aktif çağırma), Hollow Knight pogo (saldırı+hareket).",
        "Level design: renk farkı, bakış yönü ve çevresel izler; tempo: Öğret → Dene → Birleştir → Nefes."
      ],
      steps: [
        "Elden Ring Stormveil Castle: alternatif yollar ve kısayollarla başarılı level design.",
        "Silent Hill f Öte Dünya: aşırı tekrar ve dar alanlarla eleştirilen örnek."
      ],
      pitfalls: [
        "Leviathan Baltası otomatik dönmek üzere değil, oyuncunun çağırmasıyla aktif karar olacak şekilde tasarlandı.",
        "Nemesis patenti (US10926179B2) tüm düşman hatırlama fikirlerini değil, patent istemlerindeki belirli sistemi kapsar."
      ],
      examTip: "5 birebir soru: mekanik amacı, Cory Barlog/balta, level design önemi, Psycho Mantis, Nemesis patent tartışması."
    },
    "yzk-f10": {
      intro: "Siber güvenlik uygulamaları; kurulum öncesi doğrulamadan ağ izlemeye, şifrelemeye, SIEM'e ve 3-2-1 yedeklemeye kadar katmanlı savunmayı kapsar.",
      concepts: [
        "CIA: Gizlilik (AES/VPN/MFA), Bütünlük (SHA-256 hash/dijital imza), Erişilebilirlik (3-2-1/DDoS/yama).",
        "AV (imza) vs EDR (davranış analizi + izolasyon); Firewall (Default Deny, NGFW/DPI); IDS (pasif) vs IPS (aktif in-line).",
        "Araçlar: Nmap (port/servis), Wireshark (paket/PCAP), Nessus/OpenVAS (CVE/CVSS), Splunk/Wazuh (SIEM), BitLocker/LUKS (disk şifreleme)."
      ],
      steps: [
        "Kurulum öncesi: resmî kaynak + SHA-256 + dijital imza + sandbox.",
        "Kurulum sonrası: en az yetki, varsayılan şifre değişimi, gereksiz port kapatma, yama ve SIEM loglama."
      ],
      pitfalls: [
        "IDS ile IPS'i karıştırma (engelleyen IPS'tir!).",
        "Hash doğrulaması Bütünlük (Integrity) ilkesidir."
      ],
      examTip: "5 birebir soru: SHA-256=Bütünlük, IPS=engelleme, Nmap=port tarama, SIEM=merkezi log, 3-2-1 '1'=off-site."
    },
    "yzk-f11": {
      intro: "Yapay zekâ; verilerden örüntü öğrenen, sınıflandırma/tahmin yapan ve yeni içerik üretebilen teknolojilerin bütünüdür. Amaç yalnız kullanmak değil, bilinçli ve doğrulayarak kullanmaktır.",
      concepts: [
        "ML (örnek veriden öğrenme), DL (çok katmanlı yapay sinir ağları), NLP (dil işleme), GenAI (yeni içerik üretme).",
        "Araç grupları: sohbet (ChatGPT, Gemini, Copilot), görsel (Canva, Adobe Firefly, DALL·E), çeviri (DeepL, Google/Microsoft Translate).",
        "İstem (prompt) yapısı: Rol ve hedef · Bağlam ve seviye · Biçim ve sınır."
      ],
      steps: [
        "Veri toplama → Eğitim → Yeni girdi → Çıktı üretme → İnsan kontrolü (doğruluk & güvenlik)."
      ],
      pitfalls: [
        "YZ emin dille yanlış/uydurma bilgi üretebilir; kritik kararları yalnız YZ yanıtına dayandırma.",
        "Şifre, kimlik ve özel belgeleri herkese açık araçlara asla yükleme; Deepfake ve telif haklarına dikkat et."
      ],
      examTip: "5 birebir soru temel ve temiz: YZ tanımı, görsel üretim=GenAI, DeepL/Translate=çeviri, güvenilir kaynaktan doğrula, gizli verileri paylaşma."
    },
    "yzk-f12": {
      intro: "Kurumsal ağlar; fiziksel kablolama, Katman 1–3 donanımları, güvenlik/NAT katmanı, merkezi Wi-Fi ve otomatik IP dağıtımını (DHCP) uçtan uca birleştirir.",
      concepts: [
        "Kablo sınırları: Cat6/Cat6A bakır = max 100 m (PoE) · Çok Modlu Fiber = 550 m · Tek Modlu Fiber = km'lerce (lazer).",
        "Cihazlar: Hub (L1), Switch (L2 — MAC tablosu, VLAN, STP), Router (L3 — Routing Table, Default Gateway, Broadcast izolasyonu).",
        "Firewall (Stateful Inspection), NAT (Private→Public IP), AP (PoE + çoklu SSID/VLAN) ve WLC (merkezi yönetim + Roaming)."
      ],
      steps: [
        "DHCP DORA: Discover → Offer → Request → ACK (NAK gelirse IP sıfırlanıp Discover'dan başlanır).",
        "5 adımlı arıza: 1) Kablo/port → 2) ipconfig /renew (APIPA) → 3) Gateway & 8.8.8.8 ping → 4) nslookup → 5) Firewall log."
      ],
      pitfalls: [
        "169.254.x.x (APIPA) DNS değil DHCP ulaşılamıyor demektir!",
        "Switch MAC tablosu kullanır, Router IP yönlendirme tablosu; Cat6 100 m, Çok Modlu 550 m, Tek Modlu km'lerce."
      ],
      examTip: "Bu sunumun 5 sorusu çok net sınav sorusu adayı: Single-Mode Fiber, MAC tablosu, NAT, APIPA (DHCP yok) ve nslookup!"
    },
    "yzk-v1": {
      intro: "Vize klasöründeki vize.pdf, Windows 10, macOS ve Android sunumlarının yüksek verimli özetidir.",
      concepts: [
        "vize.pdf: HDD sector/track, mantıksal vs fiziksel bad sector (chkdsk /r), sistem vs uygulama yazılımı.",
        "Windows 10: 29 Tem 2015 çıkış, 14 Eki 2025 destek sonu (22H2), Media Creation Tool / Rufus.",
        "macOS: Darwin Unix (Registry yok), Apple Silicon, Gatekeeper, Evrensel Pano, Swift/SwiftUI.",
        "Android: 2005 Google satın aldı, Linux/AOSP, Android Studio, Kotlin/Java."
      ],
      steps: ["Temiz Windows kurulumu öncesi mutlaka kişisel verileri yedekle."],
      pitfalls: ["Android sunumunun cevap slaydında Google yerine yanlışlıkla Microsoft (B) yazılmış — doğrusu Google (D)!"],
      examTip: "Sadece Final filtresi kapalıyken bu bölümdeki 10 vize sorusunu hızlıca gözden geçir."
    },
    "yzk-v2": {
      intro: "Vize klasöründeki VTYS (Sunum.pptx) ve Veri Sıkıştırma (PDF) sunumlarının birleşik tekrar kartıdır.",
      concepts: [
        "VTYS: 3 katman (Dış/Kavramsal/İç), PK/FK/JOIN, ACID (Atomicity/Consistency/Isolation/Durability), NoSQL MongoDB (yatay ölçek).",
        "Veri Sıkıştırma: Shannon Entropisi, Deflate (LZ77+Huffman), Katı vs Ayrık arşiv, Başlık şifreleme, Recovery Record."
      ],
      steps: ["Kayıpsız: kod/DB/metin (.zip/.7z/.rar/.png/.flac). Kayıplı: medya (.jpg/.mp3/.mp4)."],
      pitfalls: ["Önceden sıkıştırılmış .mp4/.jpg dosyaları 7-Zip ile neredeyse hiç küçülmez! Klasik ZIP dosya adlarını açık bırakır."],
      examTip: "VT I konularıyla da örtüştüğü için ACID ve 3 katman sorularını kaçırmazsın."
    },
    "yzk-v3": {
      intro: "Vize klasöründeki IoT, Elektronik Ödeme Sistemleri ve Sanal Para sunumlarının özetidir.",
      concepts: [
        "IoT: MQTT (port 1883), Mosquitto, Node-RED, ThingsBoard, OTA kablosuz güncelleme.",
        "E-Ödeme: İhraççı/Edinici/Ödeme Ağ Geçidi, EMV ARQC, NFC (≤4 cm), Tokenizasyon, PCI-DSS (12 kural), Stablecoin.",
        "Sanal Para: Bitcoin (PoW/SHA-256), Ethereum (PoS/Keccak-256), Sıcak (MetaMask) vs Soğuk (Ledger), Node ortam seçimi."
      ],
      steps: ["Otorizasyon → Provizyon → Takas → Mutabakat."],
      pitfalls: ["Tokenizasyon geri döndürülemez; şifreleme anahtarla geri çözülür."],
      examTip: "Sadece Final filtresini açıp kapatarak tüm dönem veya sadece 10 final sunumunu ayrı ayrı çalışabilirsin."
    }
  }
};
