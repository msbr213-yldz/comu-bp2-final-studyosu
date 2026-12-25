// IP2 ve OOP I için sıfırdan, adım adım, satır satır açıklamalı detaylı konu anlatımları
// Doğrudan ÇOMÜ sunum notları baz alınarak özel ders formatında hazırlanmıştır.

window.STUDY_DEEP_NOTES = Object.assign(window.STUDY_DEEP_NOTES || {}, {
  // =========================================================================
  // İNTERNET PROGRAMCILIĞI II (IP2) — 8 KONU
  // =========================================================================
  "ip2-h8": {
    intro:
      "7. haftaya kadar web sitemizde kullanıcı sadece kayıtları okuyordu (GET). 8. haftadan itibaren kullanıcı artık forma veri yazıp veritabanını değiştiriyor: yeni etkinlik ekliyor, düzenliyor, siliyor. Ancak internet açık bir ortamdır; kullanıcı boş başlık gönderebilir, kapasiteye -5 yazabilir veya başka bir site gizlice bizim adımıza form göndermeye çalışabilir. Bu hafta hem bu güvenlik duvarlarını hem de temiz form akışını kuruyoruz.",
    sections: [
      {
        title: "1. İki Adımlı Form Akışı ve PRG (Post-Redirect-Get) Kuralı",
        text:
          "Route::resource('events', EventController::class) yazdığında Laravel senin yerine tam 7 rota üretir: index, create, store, show, edit, update, destroy. Form içeren her işlem (ekleme ve güncelleme) iki ayrı controller metoduna ayrılır: biri boş/dolu formu ekrana çizer (create / edit), diğeri formdan gelen veriyi işler (store / update).",
        points: [
          "Formu işleyen store() veya update() metodu ASLA doğrudan return view(...) döndürmez! Eğer view döndürürsen kullanıcı F5 (Yenile) bastığında tarayıcı aynı POST isteğini tekrar atar ve veritabanına aynı kayıt iki kez düşer.",
          "Doğrusu PRG desenidir: POST gelir → kayıt yapılır → tarayıcıya 302 Redirect ile bir GET sayfasına (ör. events.index) git denir. Artık F5 yapılsa bile sadece liste yenilenir."
        ]
      },
      {
        title: "2. Güvenlik ve HTML Sınırı: @csrf ile @method('PUT' / 'DELETE')",
        text:
          "HTML'deki <form> etiketi tarayıcıda yalnızca GET ve POST yöntemlerini tanır; method=\"PUT\" veya method=\"DELETE\" yazsan bile tarayıcı bunu GET gibi gönderir ve Laravel 405 Method Not Allowed hatası verir. Bu yüzden formun method'u her zaman POST yazılır, içine Laravel'in gizli @method('PUT') veya @method('DELETE') direktifi konur.",
        points: [
          "@csrf direktifi formun içine oturuma özel gizli bir _token alanı yerleştirir. Başka bir zararlı web sitesi senin oturumunla gizlice POST atarsa bu token tutmaz ve Laravel 419 Page Expired diyerek isteği reddeder.",
          "Özet kod eşleşmesi: @csrf unutulursa → 419 · @method unutulursa veya yanlış HTTP yöntemi kullanılırsa → 405."
        ]
      },
      {
        title: "3. Sunucu Tarafı Doğrulama ($request->validate), old() ve Flash Mesaj",
        text:
          "Tarayıcıdaki HTML required veya min=1 özellikleri F12 ile saniyeler içinde silinebilir; veritabanı ise (özellikle SQLite) kapasiteye -5 veya 'on kişi' yazılmasına izin verebilir. Bu yüzden tek gerçek kilit sunucudaki $request->validate([...]) çağrısıdır.",
        points: [
          "Doğrulama geçerse validate() yalnız kurallardan geçmiş temiz diziyi döndürür; bunu güvenle Event::create($validated) içine verirsin (fazladan gönderilen is_admin gibi zararlı alanlar elenir).",
          "Doğrulama kalırsa kodun geri kalanı hiç çalışmaz: Laravel otomatik 302 ile forma geri döner, hataları oturumun errors anahtarına, kullanıcının yazdıklarını _old_input anahtarına tek kullanımlık (flash) yazar.",
          "Blade formunda kullanıcının emeği silinmesin diye eklemede old('title'), düzenlemede ise old('title', $event->title) yazılır. Böylece ilk açılışta veritabanındaki değer, hatalı gönderimden sonra ise kullanıcının yeni yazdığı değer görünür."
        ]
      },
      {
        title: "4. İnce Kural Ayrıntıları: nullable ve max:100 Tuzağı",
        text:
          "Kurallar '|' işaretiyle zincirlenir. Bir alan zorunlu değilse başına mutlaka nullable yazılır; aksi halde boş gelen description alanı string veya max kuralına takılır.",
        points: [
          "'title' => 'required|string|max:100' kuralında max:100 metin karakter sayısını sınırlar.",
          "'capacity' => 'required|integer|max:100' kuralında ise integer bulunduğu için max:100 sayısal üst sınırı (en fazla 100 kişi) denetler!",
          "Özel Türkçe hata mesajlarında anahtar 'alan.kural' sırasındadır: örn. 'capacity.min' => 'Kapasite en az 1 olmalıdır.'"
        ]
      }
    ],
    codeWalkthrough: [
      "$validated = $request->validate([...]); → Gelen tüm alanları kurallardan geçirir; hata varsa buradan 302 ile geri döner, geçerse temiz diziyi $validated'a alır.",
      "'description' => 'nullable|string|max:500' → Boş bırakılabilir; ama doldurulursa en fazla 500 karakterlik metin olmak zorundadır.",
      "'category' => 'required|in:web,veri' → Sadece belirlenen iki değerden biri kabul edilir (dropdown manipülasyonunu önler).",
      "Event::create($validated); → Doğrulanmış veriyi $fillable izin listesinden geçirerek veritabanına tek satırda yazar.",
      "return redirect()->route('events.index')->with('status', '...'); → PRG yönlendirmesi yapar ve bir sonraki istekte tek sefer görünecek flash mesajını oturuma koyar."
    ],
    examAngles: [
      "Klasik kod sorusu: Verilen alan kurallarına göre Controller::store veya update metodunu (validate + create/update + PRG redirect + flash) sıfırdan yazma.",
      "Blade form sorusu: Eksik @csrf veya @method('PUT') bulunan bir formda hangi HTTP durum kodunun (419 / 405) çıkacağını ve old('alan', $model->alan) düzeltmesini yazma.",
      "Kavram/Tuzak sorusu: Oturumda taşınan 4 anahtar (_token, errors, _old_input, status) ve 'Veritabanı zaten yanlış veriyi engeller' iddiasının neden yanlış olduğu."
    ]
  },

  "ip2-h9": {
    intro:
      "Gerçek bir uygulamada tablolar tek başına yaşamaz: her etkinliğin bir kategorisi vardır (1:N), ayrıca bir etkinliğe birden çok öğrenci katılabilir ve bir öğrenci birden çok etkinliğe katılabilir (M:N). 9. haftada bu tabloları Laravel Eloquent ilişkileriyle nasıl bağlayacağımızı ve fark edilmeden uygulamayı kilitleyen ünlü N+1 sorgu felaketini nasıl çözeceğimizi öğreniyoruz.",
    sections: [
      {
        title: "1. 1:N (Bire-Çok) İlişki: belongsTo ve hasMany Kimde Yazılır?",
        text:
          "Kategori adı her etkinlik satırında tekrar tekrar metin olarak yazılmaz; bunun yerine ayrı bir categories tablosu açılır ve events tablosuna category_id yabancı anahtarı konur. Kural çok basittir:",
        points: [
          "Yabancı anahtarı (category_id) taşıyan tablo/model daima belongsTo() yazar → Event modelinde category() { return $this->belongsTo(Category::class); }",
          "Karşı taraf (kategorinin birçok etkinliği var) hasMany() yazar → Category modelinde events() { return $this->hasMany(Event::class); }",
          "Migration tuzağı: İçinde zaten kayıt olan bir tabloya varsayılan değersiz NOT NULL sütun eklemek hata verir. Geliştirme ortamında seeder güncellenip php artisan migrate:fresh --seed çalıştırılır."
        ]
      },
      {
        title: "2. Şema Değişince Kontrol Edilecek 4 Yer",
        text:
          "events tablosuna category_id eklediğinde sadece migration yazmak yetmez; uygulamanın 4 noktasını güncellemezsen kayıt bozulur veya sessizce kaydedilmez:",
        points: [
          "1) Model: $fillable dizisine 'category_id' eklenir (unutulursa MassAssignment hatası veya boş kalma).",
          "2) Doğrulama: 'category_id' => 'required|exists:categories,id' (olmayan bir kategori ID'si gönderilmesini engeller).",
          "3) Form (Blade): Kategori seçimi için <select name=\"category_id\"> eklenir.",
          "4) View: Listeleme ve detay sayfalarında $event->category->name gösterilir."
        ]
      },
      {
        title: "3. M:N (Çoka-Çok) İlişki: Ara Tablo, attach() ve detach()",
        text:
          "Bir etkinliğe 20 kullanıcı katılabilir, bir kullanıcı da 5 etkinliğe katılabilir. Bunu tek sütuna sığdıramayız; araya event_user (pivot) tablosu açılır. İki model de birbirine belongsToMany() ile bağlanır.",
        points: [
          "Kullanıcıyı etkinliğe eklemek: $event->participants()->attach($userId);",
          "Kullanıcıyı çıkarmak: $event->participants()->detach($userId);",
          "Dikkat: Ara tabloda (event_id, user_id) üzerine unique kısıtı konduysa, aynı kullanıcıyı ikinci kez attach() etmek UniqueConstraintViolationException fırlatır! Önce kontrol edilir veya syncWithoutDetaching kullanılır."
        ]
      },
      {
        title: "4. Sessiz Performans Katili: N+1 Sorunu ve Eager Loading (with / withCount)",
        text:
          "Controller'da $events = Event::paginate(12); deyip Blade döngüsünde her satır için $event->category->name yazarsan ne olur? Laravel önce 1 sorguyla 12 etkinliği çeker, sonra döngü her döndüğünde o etkinliğin kategorisini sormak için 12 ayrı SELECT sorgusu daha atar: toplam 1 + 12 = 13 sorgu! Buna N+1 sorunu denir.",
        points: [
          "N+1 hiçbir hata fırlatmaz, sayfa normal açılır! Ama 1000 kayıt olunca sunucuya 1001 sorgu gider ve site çöker.",
          "Çözüm Eager Loading'dir: Event::with('category')->withCount('participants')->paginate(12) yazdığında Laravel tüm kategorileri tek bir WHERE id IN (...) sorgusunda çeker. Sayfada 5 kayıt da olsa 50 kayıt da olsa toplam sorgu sayısı SABİT (3 sorgu) kalır!"
        ]
      }
    ],
    codeWalkthrough: [
      "Event::with('category') → Tüm etkinliklerin kategorilerini önceden topluca çeker (N+1'i yok eder).",
      "->withCount('participants') → Her etkinlik için katılımcı sayısını ayrı döngü sorgusu atmadan participants_count özelliği olarak getirir.",
      "->orderBy('id') → Sayfalama sırasında satır sırasının deterministik (sabit) kalmasını sağlar.",
      "->paginate(5) → Kayıtları 5'erli sayfalara böler.",
      "->withQueryString() → Kullanıcı 2. sayfaya geçerken URL'deki ?q=... veya ?category=... arama parametrelerinin kaybolmamasını sağlar."
    ],
    examAngles: [
      "Klasik kod sorusu: Verilen iki model arasında belongsTo / hasMany veya belongsToMany ilişkisini yazma ve N+1'i çözen with() + withCount() + paginate() + withQueryString() zincirini kurma.",
      "Sorgu sayısı sorusu: 12 etkinlik listelenirken with() olmadan kaç sorgu (1+12), with('category') ile kaç sorgu atıldığını hesaplama.",
      "Tuzak sorusu: 'N+1 oluştuğunda Laravel hata fırlatır' (Yanlış!) ve 'exists:categories,id kuralı ne işe yarar?' soruları."
    ]
  },

  "ip2-h10": {
    intro:
      "Siteye artık herkes giremiyor: kimin kim olduğunu bilmemiz (Kimlik Doğrulama) ve herkesin sadece kendi eklediği etkinliği düzenleyip silebilmesini sağlamamız (Yetkilendirme) gerekiyor. 10. haftada parolaların neden şifrelenmeyip hash'lendiğini, oturum güvenliğini, middleware kapılarını ve Policy kilidini sıfırdan kuruyoruz.",
    sections: [
      {
        title: "1. Authentication (Kim?) vs Authorization (Yapabilir mi?)",
        text:
          "Bu iki kavram sınavda çok sık karıştırılır. Authentication (Kimlik Doğrulama) 'Bu kişi kim? Gerçekten Ayşe mi?' sorusudur (giriş / login). Authorization (Yetkilendirme) ise 'Ayşe giriş yaptı ama Ali'nin oluşturduğu etkinliği silebilir mi?' sorusudur (Policy / Gate).",
        points: [
          "Giriş yapmamış (kimliksiz) kullanıcıya web'de 302 → /login, API'de 401 Unauthorized döner.",
          "Giriş yapmış ama yetkisi olmayan kullanıcıya 403 Forbidden döner!"
        ]
      },
      {
        title: "2. Parola Hashing (Şifreleme Değil!) ve Ortak Hata Mesajı",
        text:
          "Veritabanına kullanıcının parolasını düz metin ('123456') ya da geri çözülebilen bir şifreyle (AES) koymak felakettir; veritabanı sızarsa tüm parolalar açığa çıkar. Laravel bunun yerine tek yönlü Hashing (Bcrypt / Argon2) kullanır.",
        points: [
          "Hash::make($plain) parolayı tuz (salt) ekleyerek ve bilerek yavaş hesaplayarak geri döndürülemez bir özet haline getirir. Aynı parola iki kez hash'lenirse farklı çıktılar üretir.",
          "Girişte sunucu veritabanındaki hash'i çözmez; kullanıcının yazdığı parolayı Hash::check($plain, $user->password) ile karşılaştırır.",
          "Başarısız girişte 'Bu e-posta kayıtlı değil' ya da 'Parola yanlış' diye AYRI mesaj verilmez; saldırganın kayıtlı e-postaları tespit etmemesi için tek ortak 'E-posta veya parola hatalı' iletisi gösterilir."
        ]
      },
      {
        title: "3. Giriş ve Çıkışta Oturum Güvenliği (Regenerate & Invalidate)",
        text:
          "Giriş başarılı olduğunda Laravel kullanıcının kimliğini oturuma yazar. Burada mutlaka $request->session()->regenerate() çağrılır — çünkü saldırgan girişten önce kullanıcıya kendi bildiği bir oturum ID'si dayattıysa (Session Fixation saldırısı), yeni oturum ID'si üretilerek bu saldırı boşa çıkarılır.",
        points: [
          "Çıkış (/logout) sunucuda durum değiştirir! Bu yüzden asla <a href=\"/logout\"> (GET) olmamalıdır; mutlaka POST + @csrf içeren bir form olmalıdır (adres çubuğundan GET /logout → 405).",
          "Çıkışta 3 satır birlikte yazılır: Auth::logout(); → $request->session()->invalidate(); → $request->session()->regenerateToken();"
        ]
      },
      {
        title: "4. Middleware (auth / guest) ve Policy / Gate::authorize Kilidi",
        text:
          "Middleware, istek Controller'a ulaşmadan önce kapıda duran güvenlik görevlisidir. auth middleware'i giriş yapmamış kişiyi /login'e yollar; guest middleware'i ise zaten giriş yapmış birinin tekrar /login veya /register sayfasına girmesini engelleyip ana sayfaya yönlendirir.",
        points: [
          "Sahiplik (user_id) asla formdaki gizli <input type=\"hidden\" name=\"user_id\"> alanından alınmaz (F12 ile değiştirilir!). Daima sunucudaki oturumdan Auth::id() veya $request->user()->id ile atanır.",
          "En büyük sınav tuzağı: Blade'deki @can('update', $event) ... @endcan sadece Düzenle/Sil düğmesini GİZLER, güvenliği SAĞLAMAZ! Saldırgan curl veya adres çubuğuyla doğrudan istek atabilir. Asıl kilit Controller içindeki Gate::authorize('update', $event) satırıdır (yetkisizse 403 fırlatır)."
        ]
      }
    ],
    codeWalkthrough: [
      "public function update(Request $request, Event $event) → Route Model Binding ile URL'deki id otomatik $event nesnesine çevrilir (yoksa 404).",
      "Gate::authorize('update', $event); → EventPolicy::update($user, $event) kuralını çalıştırır ($user->id === $event->user_id). False dönerse metodu anında kesip 403 Forbidden fırlatır!",
      "$event->update($request->validate(Event::rules())); → Yetki geçtikten sonra gelen veriyi doğrular ve günceller.",
      "return redirect()->route('events.show', $event); → PRG ile güncellenmiş detay sayfasına yönlendirir."
    ],
    examAngles: [
      "Klasik kod sorusu: Policy kontrolü içeren update/destroy metodu veya güvenli login/logout (regenerate / invalidate / regenerateToken) yazma.",
      "Tuzak sorusu: '@can ile düğmeyi gizledim, kayıt artık güvende' (Kesinlikle YANLIŞ!) ve 'Parola veritabanında şifrelenip girişte çözülür' (YANLIŞ, hash tek yönlüdür!).",
      "HTTP kod farkı: 401 (kimliksiz) vs 403 (kimliği belli ama yetkisiz) vs 405 (GET /logout)."
    ]
  },

  "ip2-h11": {
    intro:
      "Şimdiye kadar Laravel hep insan gözünün göreceği HTML (Blade) sayfaları üretti. Peki bir mobil uygulama (Android/iOS) veya JavaScript kodu verilerimizi isterse ne olacak? Onlara HTML değil, saf ve düzenli JSON verisi veren bir REST API sunacağız. 11. haftada REST mimarisini, API Resource ile veri süzmeyi ve çerezsiz Sanctum Token girişini öğreniyoruz.",
    sections: [
      {
        title: "1. REST API Mantığı ve routes/api.php Farkı",
        text:
          "REST'te URL adresi 'neye dokunduğumuzu' (kaynak: /api/events), HTTP yöntemi ise 'ne yaptığımızı' söyler: GET (oku → 200), POST (yeni oluştur → 201 Created), PUT/PATCH (güncelle → 200), DELETE (sil → 204 No Content). İstemci bir program olduğu için 302 yönlendirme veya HTML form sayfası (create/edit) yoktur.",
        points: [
          "php artisan install:api komutu Sanctum paketini kurar ve routes/api.php dosyasını oluşturur. Bu dosyadaki tüm rotalar otomatik /api/ öneki alır.",
          "Route::apiResource(...) sadece 5 rota üretir (create ve edit formları yoktur!).",
          "Çok kritik isim çakışması tuzağı: api.php rotalarına mutlaka ->name('api.') öneki verilmelidir! Verilmezse api.php önce yüklendiği için web'deki route('events.index') sessizce /api/events adresini üretmeye başlar (hata vermez, sayfa bozulur!).",
          "api.php'de oturum (session), çerez (cookie) ve CSRF yoktur (stateless — durumsuz). Doğrulama hatasında 302 yerine otomatik 422 Unprocessable Entity JSON döner."
        ]
      },
      {
        title: "2. API Resource: Veritabanı Sütunlarını Dışarıdan Ayırmak",
        text:
          "Controller'dan doğrudan return Event::all(); döndürmek tehlikelidir: kullanıcının parola hash'i, gizli sütunlar sızabilir veya yarın veritabanında sütun adı değişince mobil uygulama bozulur. API Resource (EventResource) bir çevirmen katmanıdır: dışarıya hangi alanların hangi adla çıkacağını tek yerden seçer.",
        points: [
          "EventResource::collection($events) listeyi otomatik {\"data\": [...]} zarfına sarar.",
          "İlişkiyi sadece yüklendiyse eklemek için whenLoaded('category') kullanılır (N+1 oluşmasını engeller).",
          "Sunum dikkati: Tek kayıtta loadCount('participants') çağırmayı unutursan hata çıkmaz, JSON'da \"participants_count\": null görünür!",
          "Arama sonucunda hiç kayıt bulunamazsa 404 değil, 200 OK ve \"data\": [] döner (boş liste hata değildir)."
        ]
      },
      {
        title: "3. Sanctum Token Kimlik Doğrulaması ve Canlı Sunucu (.env)",
        text:
          "API'de oturum/çerez olmadığı için istemci her korumalı istekte kimliğini HTTP başlığında taşır: Authorization: Bearer <token> ve Accept: application/json.",
        points: [
          "Token veritabanında düz değil, SHA-256 hash olarak saklanır. Bu yüzden createToken('app')->plainTextToken ham değeri yalnızca oluşturulduğu AN bir kez görünür!",
          "Canlı sunucuda .env içinde APP_DEBUG=false yapılmalıdır; aksi halde 500 hatasında dosya yolları, kod parçaları ve ortam bilgileri saldırgana sızar."
        ]
      }
    ],
    codeWalkthrough: [
      "$event->load('category')->loadCount('participants'); → Route Model Binding ile gelen tek kayda kategori ilişkisini ve katılımcı sayacını ekler.",
      "return new EventResource($event); → Modeli doğrudan ham JSON basmak yerine Resource şablonundan geçirerek temiz JSON döndürür.",
      "Route::apiResource('events', EventApiController::class)->names('api.events'); → 5 API rotasını web rotalarıyla isim çakışması olmadan tanımlar."
    ],
    examAngles: [
      "HTTP Durum Kodu eşleştirme: 200 (boş liste dahil!), 201 (POST oluşturma), 204 (DELETE gövdesiz), 401 (token yok), 403 (yetkisiz), 404 (kayıt yok), 422 (API doğrulama hatası).",
      "Klasik kod sorusu: EventApiController::store (201 Created + Resource) veya apiResource + auth:sanctum middleware rotası yazma.",
      "Tuzak soruları: api.php'de route name çakışması, loadCount unutulunca null dönmesi, APP_DEBUG=false nedeni."
    ]
  },

  "ip2-h12": {
    intro:
      "12. haftada sunucudan (PHP) çıkıp doğrudan kullanıcının tarayıcısında çalışan JavaScript'e geçiyoruz. PHP bilen birinin JavaScript'e geçerken düştüğü çok meşhur tuzaklar vardır (kapsam, + işleci, eksik argüman, for...in vs for...of). Bu haftanın bütün mantığı JavaScript temellerini PHP ile kıyaslayarak hatasız oturtmaktır.",
    sections: [
      {
        title: "1. Değişkenler (const / let) ve Blok Kapsamı",
        text:
          "Modern JavaScript'te eski var artık kullanılmaz. Değişmeyecek her şey const, yeniden atanacak değerler let ile tanımlanır. Dikkat: const bir dizinin/nesnenin elemanlarını dondurmaz, sadece değişkenin başka bir nesneye yeniden atanmasını engeller!",
        points: [
          "PHP'den dev fark: PHP'de if (...) { $x = 5; } bloğunun dışında $x hâlâ yaşar. JavaScript'te let ve const BLOK KAPSAMLI'dır ({ } dışında erişirsen ReferenceError fırlatır!).",
          "Ters tırnak (Template Literal): PHP'deki nokta (.) birleştirme yerine JS'de `Toplam: ${total}` kullanılır."
        ]
      },
      {
        title: "2. Tür Tuzakları: +, ===, Number() ve NaN",
        text:
          "JavaScript'te + işleci iki farklı iş yapar: iki taraf sayıysa toplar, ama bir taraf bile metinse (string) birleştirme yapar! HTML <input> değerleri her zaman metin (string) olarak geldiği için bu en sık yapılan hatadır.",
        points: [
          "'20' + 5 sonucu 25 DEĞİL, '205' olur! Hesap yapmadan önce mutlaka Number(input.value) ile sayıya çevrilir.",
          "Sayı olmayan bir metinle çarpma/çıkarma yapılırsa ('abc' * 2 veya 20 - undefined) hata fırlatmaz, NaN (Not a Number) üretir.",
          "Karşılaştırmada gevşek == (ör. 0 == '' → true!) yerine her zaman tür + değer kontrolü yapan === ve !== kullanılır."
        ]
      },
      {
        title: "3. Fonksiyonlar ve Döngü Tuzağı (for...of vs for...in)",
        text:
          "PHP ile JS fonksiyonları arasında hocanın özellikle sorduğu 3 net fark vardır: (1) Eksik argümanla çağırınca PHP hata verir, JS o parametreye undefined atar; (2) return olmayan fonksiyon PHP'de null, JS'de undefined döndürür; (3) JS fonksiyonu dışarıdaki değişkeni doğrudan görür (closure), PHP görmez.",
        points: [
          "Dizide elemanları gezmek için HER ZAMAN for (const x of dizi) kullanılır.",
          "Eğer yanlışlıkla for (const x in dizi) yazarsan x eleman değil, sıra numarası (indis) ve üstelik METİN ('0', '1', '2') olarak gelir! total += x yaptığında 0 + '0' + '1' + '2' = '0012' faciası yaşanır!"
        ]
      }
    ],
    codeWalkthrough: [
      "const items = [10, 20, 10]; → Dizi referansını const ile tanımlar.",
      "for (const v of items) { total += v; } → Değerleri sayı olarak (10, 20, 10) sırayla toplar → 40.",
      "for (const i in items) { s += i; } → İndisleri metin ('0','1','2') olarak verir → '0012' tuzağı!",
      "const avg = (a, b) => (a + b) / 2; → Modern ok fonksiyonu (arrow function) tanımı."
    ],
    examAngles: [
      "Çıktı tahmin sorusu: '20' + 5, Number('20') + 5, for...in ile toplam ('0012') veya blok dışından const/let okuma (ReferenceError).",
      "Kıyas sorusu: PHP ile JavaScript arasındaki 3 fonksiyon farkı ve == vs === farkı.",
      "Tuzak: const ile tanımlı bir diziye push() yapılabilir mi? (Evet, yeniden atama yasaktır, içeriği değiştirmek değil!)"
    ]
  },

  "ip2-h13": {
    intro:
      "Tarayıcı sunucudan gelen HTML metnini belleğinde bir nesne ağacına (DOM: Document Object Model) dönüştürür. 13. haftada JavaScript ile sayfa yenilenmeden öğeleri seçmeyi, tıklama/form olaylarını dinlemeyi, yeni satırlar üretmeyi ve kullanıcı metni üzerinden yapılan XSS saldırısını nasıl engelleyeceğimizi öğreniyoruz.",
    sections: [
      {
        title: "1. DOM Ağacı ve Seçiciler (querySelector)",
        text:
          "DOM, sayfanın tarayıcı belleğindeki canlı kopyasıdır. JavaScript ile title.textContent = 'Yeni' dediğinde sadece kullanıcının tarayıcısındaki DOM değişir; sunucudaki Blade dosyasına veya veritabanına hiçbir şey olmaz (F5 atınca eski hali geri gelir).",
        points: [
          "document.querySelector('.card') CSS seçicisine uyan İLK öğeyi döndürür; bulamazsa hata vermez, null döndürür! (null üzerinde .textContent okumaya çalışırsan TypeError alırsın.)",
          "document.querySelectorAll('li') eşleşen TÜM öğeleri bir NodeList olarak döndürür."
        ]
      },
      {
        title: "2. Olay Dinleme (addEventListener) ve event.preventDefault()",
        text:
          "Kullanıcının tıklamasını, yazmasını veya form göndermesini addEventListener('olay', fonksiyon) ile yakalarız. Özellikle form gönderiminde (submit) tarayıcının varsayılan davranışı sayfayı tamamen yeniden yüklemektir.",
        points: [
          "form.addEventListener('submit', (e) => { e.preventDefault(); ... }) satırındaki preventDefault() sayfa yenilenmesini durdurur; böylece kontrol tamamen JavaScript'e geçer.",
          "input olayı her tuşta, submit olayı form gönderildiğinde, click olayı tıklamada tetiklenir."
        ]
      },
      {
        title: "3. Dinamik Öğe Oluşturma ve XSS Kalkanı (textContent vs innerHTML)",
        text:
          "Sayfaya yeni bir liste satırı eklerken iki aşama vardır: önce bellekte öğeyi üret (document.createElement('li')), sonra ağaca bağla (list.append(li)). Ağaca eklemezsen öğe ekranda asla görünmez!",
        points: [
          "XSS (Cross-Site Scripting) Güvenlik Kuralı: Kullanıcıdan veya API'den gelen metni ASLA innerHTML içine yazma! Saldırgan ad kısmına <img src=x onerror=alert(1)> yazarsa innerHTML bunu gerçek HTML/JS gibi çalıştırır.",
          "Her zaman li.textContent = userInput kullan! textContent gelen her şeyi düz metin olarak basar, etiketleri çalıştırmaz (Blade'deki {{ $x }} kaçışının tarayıcıdaki karşılığıdır)."
        ]
      }
    ],
    codeWalkthrough: [
      "const list = document.querySelector('#eventList'); → #eventList kimlikli <ul> öğesini DOM'dan seçer.",
      "const li = document.createElement('li'); → Bellekte yeni bir <li> düğümü oluşturur (henüz ekranda görünmez).",
      "li.textContent = eventItem.title; → Başlığı HTML olarak yorumlamadan, XSS'e karşı %100 güvenli düz metin olarak yazar.",
      "list.append(li); → Oluşturulan <li> öğesini DOM ağacına bağlar ve ekranda görünür kılar."
    ],
    examAngles: [
      "Güvenlik sorusu: innerHTML ile textContent farkı ve <img src=x onerror=...> örneğiyle XSS açıklaması.",
      "Hata bulma sorusu: createElement yapıldıktan sonra append() unutulursa veya querySelector bulunamayan öğede null dönerse ne olur?",
      "Klasik kod sorusu: Form submit olayında preventDefault() kullanarak girilen metni XSS'siz şekilde listeye ekleyen JS kodu."
    ]
  },

  "ip2-h14": {
    intro:
      "Son haftada 11. haftada kurduğumuz Laravel REST API'si ile 13. haftada öğrendiğimiz tarayıcı DOM'unu birleştiriyoruz! Artık sayfa yenilenmeden (SPA hissiyle) JavaScript içinden fetch() ile sunucudan JSON çekip ekrana dinamik olarak basacağız.",
    sections: [
      {
        title: "1. Asenkron Programlama: Promise ve async / await",
        text:
          "Ağ üzerinden sunucuya istek atmak zaman alır (50 ms – 2 sn). JavaScript tek iş parçacıklıdır; cevabı beklerken tüm tarayıcıyı dondurmamak için fetch() bize anında bir Promise ('gelecekte dolacak söz') döndürür.",
        points: [
          "async function içinde await kullanmak, kodu sanki yukarıdan aşağı senkron çalışıyormuş gibi okunaklı yazar; ama arka planda arayüz donmaz.",
          "await İKİ kez kullanılır: (1) const res = await fetch(url); (sunucudan başlıkların gelmesini bekler), (2) const data = await res.json(); (gövdenin JSON'a çevrilmesini bekler)."
        ]
      },
      {
        title: "2. En Büyük fetch() Tuzağı: 404 ve 500 Hata Fırlatmaz!",
        text:
          "Öğrencilerin %90'ı try { await fetch('/api/yok'); } catch (e) bloğunun 404 hatasını yakalayacağını sanır. YANLIŞ! fetch() yalnızca ağ koptuğunda veya sunucuya hiç ulaşılamadığında reject olur. Sunucu 404 Not Found veya 500 Server Error dönse bile sunucudan bir yanıt geldiği için fetch() BAŞARILI sayılır!",
        points: [
          "Bu yüzden fetch() sonrasında HER ZAMAN if (!res.ok) throw new Error('HTTP ' + res.status); satırı yazılır.",
          "res.ok özelliği HTTP durum kodu 200–299 arasındaysa true, 4xx veya 5xx ise false döndürür."
        ]
      },
      {
        title: "3. Güvenli URL Oluşturma (URLSearchParams) ve POST Gönderimi",
        text:
          "Arama metnini '?q=' + input.value diye elle birleştirirsen kullanıcı '&' veya Türkçe karakter yazdığında URL bozulur. Bunun yerine new URLSearchParams({ q: input.value }) kullanılır.",
        points: [
          "POST/PUT isteği atarken method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' } ve body: JSON.stringify(nesne) verilir.",
          "Arayüz kalitesi için istek başlarken 'Yükleniyor...' gösterilir, try-catch-finally içindeki finally bloğunda düğme tekrar aktif edilir."
        ]
      }
    ],
    codeWalkthrough: [
      "const params = new URLSearchParams({ q: query }); → Özel karakterleri (&, =, boşluk, Türkçe harfler) güvenle URL formatına çevirir.",
      "const res = await fetch('/api/events?' + params); → Asenkron GET isteği atar ve HTTP yanıtını bekler.",
      "if (!res.ok) throw new Error('HTTP ' + res.status); → 404/500 gibi sunucu hatalarını yakalayıp catch bloğuna düşürür.",
      "const json = await res.json(); → Yanıt gövdesini JavaScript nesnesine ayrıştırır (await şart!)."
    ],
    examAngles: [
      "Klasik kod sorusu: URLSearchParams + async/await fetch + !res.ok kontrolü + createElement/textContent/append tam zincirini yazma.",
      "Tuzak sorusu: 'fetch 404 döndüğünde catch bloğuna düşer' (YANLIŞ! Sadece ağ hatasında düşer, 404 için !res.ok kontrolü gerekir).",
      "POST fetch sorusu: JSON gönderirken hangi başlıklar (Content-Type, Accept) ve JSON.stringify() kullanılır?"
    ]
  },

  "ip2-h1-7": {
    intro:
      "Bu kart vize dönemindeki (Hafta 1–7) temel taşları tek yerde toplar. Final ağırlığı H8–14 olsa da MVC akışı, Blade kaçışı, $fillable ve HTTP temelleri H8–14'ün üzerine oturduğu zemindir.",
    sections: [
      {
        title: "1. HTTP İstek-Yanıt ve PHP OOP Temelleri",
        text:
          "Tarayıcı sunucuya HTTP isteği (Yöntem + Adres + Başlık + Gövde) gönderir, sunucu durum kodu + HTML/JSON yanıtı döner. POST verisi adres çubuğunda görünmez ama ağda gizli değildir; veriyi şifreleyen yöntem değil HTTPS'tir.",
        points: [
          "PHP'de namespace sınıfları gruplar; use Ders\\Atolye; satırı dosyayı yüklemez, sadece o dosyada kısa ad tanımlar (dosyayı Composer PSR-4 autoload yükler)."
        ]
      },
      {
        title: "2. Laravel MVC, Blade ve Eloquent Temeli",
        text:
          "İstek routes/web.php → Controller → Model (Eloquent) → View (Blade) sırasıyla akar. Blade'de {{ $degisken }} HTML karakterlerini otomatik kaçırarak XSS'i önler; {!! $html !!} ise ham basar.",
        points: [
          "Layout miras almada @section('contents') yazıp layout'ta @yield('content') beklersen 500 hatası çıkmaz; 200 OK döner ama içerik alanı bomboş kalır!",
          "Eloquent modelindeki $fillable veritabanı sütunlarını tanımlamaz (onu migration yapar); sadece create()/update() ile toplu atamaya izin verilen alan listesidir."
        ]
      }
    ],
    codeWalkthrough: [
      "Route::get('/events/{event}', [EventController::class, 'show']); → Route Model Binding ile {event} ID'sini otomatik Event modeline çevirir (bulamazsa 404).",
      "protected $fillable = ['title', 'capacity']; → Toplu atamaya izinli sütun listesi."
    ],
    examAngles: [
      "Temel tuzaklar: POST ağda gizli mi? (Hayır, HTTPS gizler), use dosyayı yükler mi? (Hayır), $fillable sütun mu tanımlar? (Hayır)."
    ]
  },

  // =========================================================================
  // NESNE TABANLI PROGRAMLAMA I (OOP I — JAVA 21) — 8 KONU
  // =========================================================================
  "oop-h8": {
    intro:
      "7. haftaya kadar tek tek bağımsız sınıflar yazdık. Gerçek bir mağaza programında ise nesneler birlikte çalışır: bir SepetKalemi bir Urun'ü gösterir, bir Musteri'nin kendine ait bir Sepet'i vardır, sepette kaç ürün olacağı önceden belli değildir. 8. haftada nesneler arası bağlantıları (İlişkilendirme ve Bileşim), dinamik büyüyen ArrayList'i ve sabit seçenekler için enum'u öğreniyoruz.",
    sections: [
      {
        title: "1. İlişkilendirme (Association) vs Bileşim (Composition)",
        text:
          "İki nesne arasındaki bağın yaşam döngüsüne göre iki farklı adı vardır:",
        points: [
          "İlişkilendirme (Association): Nesne dışarıda oluşturulmuş başka bir nesneye başvurur (this.urun = urun;). Bilgiyi kopyalamaz, gerektiğinde ona sorar. SepetKalemi silinse bile Urun yaşamaya devam eder.",
          "Bileşim (Composition — 'sahiptir' / parça-bütün): Parça nesneyi bütün nesnenin kendisi kurucusunda oluşturur (this.sepet = new Sepet();) ve dışarıdan alınmaz. Bütün yok olunca parça da anlamını yitirir. UML'de içi DOLU baklava ile gösterilir!"
        ]
      },
      {
        title: "2. ArrayList<T> ve Sarmalayıcı (Wrapper) Tür Kuralı",
        text:
          "Normal Java dizilerinin (Urun[] dizi = new Urun[10]) boyutu sabittir. Eleman sayısı çalışma anında artıp azalacaksa ArrayList kullanılır.",
        points: [
          "ArrayList<int> DERLENMEZ! Java generikleri yalnız referans türü alır; ilkel türler yerine sarmalayıcı (wrapper) sınıflar yazılır: Integer, Double, Long, Boolean.",
          "Temel metotlar: add(e), get(i), size(), remove(i). 4 elemanlı listede get(4) çağırmak (indisler 0..3) çalışırken IndexOutOfBoundsException fırlatır.",
          "Yanlış türde eleman eklemeye çalışmak (ArrayList<Urun> içine String eklemek) ise daha derleme anında yakalanır!"
        ]
      },
      {
        title: "3. Sabit Seçenekler İçin enum (String Yerine!)",
        text:
          "Ödeme yöntemini String tutarsan biri 'KART', biri 'kart', biri 'Krt' yazabilir ve hata çalışma anına kadar gizli kalır. enum OdemeTuru { KART, HAVALE, NAKIT } tanımlandığında geçersiz bir seçenek yazmak derleme hatası verir; ayrıca == ve switch ile güvenle karşılaştırılır."
      }
    ],
    codeWalkthrough: [
      "enum OdemeTuru { KART, HAVALE, NAKIT } → Geçerli değer kümesini derleme zamanında kilitler.",
      "private final List<SepetKalemi> kalemler = new ArrayList<>(); → Dinamik büyüyen liste; referansı final ama içine eleman eklenebilir.",
      "this.sepet = new Sepet(); → Bileşim örneği: her müşterinin kendi özel sepeti vardır, iki müşteri aynı sepeti paylaşmaz."
    ],
    examAngles: [
      "UML Sınıf Diyagramı okuma/yazma: İçi dolu baklava (bileşim) vs düz ok (ilişkilendirme), - private / + public / # protected simgeleri.",
      "Derleme vs çalışma zamanı hata ayırımı: ArrayList<int> (derleme hatası), urunler.get(4) (çalışma zamanı IndexOutOfBoundsException).",
      "Klasik kod sorusu: enum + ArrayList kullanan kapsüllü Sepet / Bilet sınıfı yazma."
    ]
  },

  "oop-h9": {
    intro:
      "Mağazamızda FizikselUrun (ağırlığı, kargo ücreti var) ve DijitalUrun (kargo yok, indirme boyutu var) olduğunu düşünelim. İkisinin de kodu, adı ve fiyatı ortak! Aynı alanları ve doğrulama kurallarını iki sınıfa kopyalayıp yapıştırmak yerine 9. haftada Kalıtım (Inheritance) ile ortak çatıyı Urun üst sınıfında topluyoruz.",
    sections: [
      {
        title: "1. Kalıtım (extends) ve 'Bir ...dır' (is-a) Sınaması",
        text:
          "class FizikselUrun extends Urun dediğimizde FizikselUrun, Urun'ün alanlarını ve metotlarını devralır, üstüne kendi özel alanlarını (gram) ekler. Ama her ortak alanı olan iki sınıf kalıtımla bağlanmaz!",
        points: [
          "'is-a' sınaması: 'FizikselUrun bir Urun'dür' → EVET, kalıtım doğru! 'Musteri bir Urun'dür' → HAYIR! İkisinde de kod ve ad olsa bile Musteri extends Urun KESİNLİKLE YANLIŞTIR.",
          "Java'da bir sınıf en fazla TEK bir üst sınıftan extends alabilir (çoklu sınıf kalıtımı yoktur)."
        ]
      },
      {
        title: "2. Kurucular Kalıtılmaz: super(...) İlk Deyim Kuralı",
        text:
          "Alt sınıf üst sınıfın kurucusunu otomatik devralmaz; kendi kurucusunu yazar ve üst sınıfın alanlarını/doğrulama kurallarını kurmak için super(kod, ad, fiyat) çağırır.",
        points: [
          "super(...) (veya this(...)) kurucunun İLK DEYİMİ olmak zorundadır; önüne tek bir satır bile yazarsan 'call to super must be first statement' derleme hatası alırsın!",
          "Üst sınıfın private alanları nesnenin içinde vardır ama alt sınıf onlara doğrudan adıyla (this.kod) dokunamaz; üst sınıfın getter/metotları üzerinden erişir."
        ]
      },
      {
        title: "3. Metot Ezme (@Override), Aşırı Yükleme Farkı ve super.metot()",
        text:
          "Üst sınıftaki kargoKurus() metodunu alt sınıfta farklı hesaplamak için aynı ad ve aynı parametre listesiyle yeniden yazarız (Ezme / Overriding). Aşırı yükleme (Overloading) ise aynı sınıfta aynı adla FARKLI parametreler yazmaktır.",
        points: [
          "@Override anotasyonu şart değil ama hayat kurtarır: metot adını yanlış yazarsan derleyici seni anında uyarır.",
          "Ezen metot üst sınıftaki erişim düzeyini DARALTAMAZ! Örneğin Object.toString() public olduğu için @Override String toString() (public'siz) yazmak 'attempting to assign weaker access privileges' derleme hatası verir.",
          "Üst sınıfın eski hesabını tamamen atmayıp üstüne ekleme yapmak istersen (örn. kırılabilir ürün +50 TL) return super.kargoKurus() + 5000; yazılır."
        ]
      },
      {
        title: "4. protected Erişim Kuralı ve Object Sınıfı",
        text:
          "Java'daki her sınıf gizlice Object'ten türer (toString, equals). Dikkat: Object'ten gelen varsayılan equals() alanları değil, == gibi sadece REFERANSI (aynı nesne mi?) karşılaştırır! İçerik kıyaslamak için equals() ezilmelidir.",
        points: [
          "Hocanın çok sevdiği protected tuzağı: Farklı bir paketteki alt sınıf (DijitalUrun), üst sınıftaki protected bir alana yalnız KENDİ türünden (this veya DijitalUrun parametresi) erişebilir; üst tür parametresi (Urun u → u.fiyatKurus) üzerinden ERİŞEMEZ!"
        ]
      },
      {
        title: "5. 🔥 Aşırı Yükleme (Method Overloading) Derinlemesine — 25.12.2026 Ders Vurgusu",
        text:
          "Hoca derste özellikle sordu! Aşırı yükleme (Overloading), AYNI sınıf içinde aynı metod adını FARKLI parametre listesiyle birden fazla kez tanımlamaktır (ör. hesapla(int fiyat), hesapla(int fiyat, int adet), hesapla(double fiyat) veya birden fazla kurucu yazmak).",
        points: [
          "3 Geçerli Yol: Parametre SAYISI farklı olabilir, parametre TÜRLERİ farklı olabilir veya parametre türlerinin SIRASI farklı olabilir.",
          "DEV SINAV TUZAĞI: Sadece dönüş türünü (return type) değiştirmek Overloading DEĞİLDİR! int f(int x) ile double f(int x) aynı sınıfta DERLENMEZ ('method is already defined').",
          "Overloading vs Overriding Özeti: Overloading AYNI sınıfta, FARKLI parametreyle yapılır ve DERLEME zamanında (static binding) seçilir. Overriding (Ezme) ise ÜST–ALT sınıfta (extends), AYNI imzayla (@Override) yapılır ve ÇALIŞMA zamanında (dynamic binding) seçilir!"
        ]
      }
    ],
    codeWalkthrough: [
      "public class KirilabilirUrun extends FizikselUrun → Kalıtım zinciri: Object → Urun → FizikselUrun → KirilabilirUrun (tek bir nesne oluşur!).",
      "super(kod, ad, fiyat, gram); → İlk satırda üst kurucuyu çağırıp ortak doğrulamaları çalıştırır.",
      "@Override public long kargoKurus() → Üst sınıf metodunu aynı imzayla ezer.",
      "return super.kargoKurus() + 5000; → Üst sınıfın kargo hesabının üstüne kırılma ek ücreti ekler."
    ],
    examAngles: [
      "Derleyici hata soruları: super() 2. satırda olursa, @Override toString() başında public unutulursa, farklı pakette üst tür referansıyla protected alana erişilirse ne olur?",
      "Klasik kod sorusu: Verilen üst sınıftan extends + super(...) + @Override + super.metot() ile alt sınıf yazma.",
      "Tuzak: 'klavye.equals(ikinci) varsayılan olarak iki ürünün alanlarını karşılaştırır' (YANLIŞ! Ezilmedikçe referans karşılaştırır)."
    ]
  },

  "oop-h10": {
    intro:
      "9. haftada FizikselUrun ve DijitalUrun sınıflarını Urun altında topladık. Şimdi sepette hepsini tek bir listede (ArrayList<Urun>) tutup tek bir döngüyle kargo ücretini toplamak istiyoruz — hangi ürünün fiziksel hangisinin dijital olduğunu if-else ile sormadan! İşte Çok Biçimlilik (Polymorphism) ve Soyut Sınıf (abstract) tam bu sihri sağlar.",
    sections: [
      {
        title: "1. Üst Tür Referansı ve İki Tür: Derleme Zamanı vs Çalışma Zamanı",
        text:
          "Urun u = new DijitalUrun(\"D-1\", \"E-Kitap\", 9000); satırı Java'da tamamen geçerlidir çünkü her DijitalUrun bir Urun'dür. Burada iki kritik kavram vardır:",
        points: [
          "Derleme zamanı türü (soldaki tip): Urun. Derleyici (javac) bir metot çağrısının geçerli olup olmadığını YALNIZCA bu soldaki tipe bakarak denetler! u.indirmeMb() yazarsan Urun'de olmadığı için derlenmez.",
          "Çalışma zamanı türü (sağdaki new): DijitalUrun. Program çalışırken JVM, u.kargoKurus() çağrısında nesnenin gerçek sınıfına (DijitalUrun) bakar ve onun ezdiği gövdeyi çalıştırır (0 döner). Buna Dinamik Bağlama (Dynamic Dispatch) denir!"
        ]
      },
      {
        title: "2. Aşağı Dönüşüm (Downcasting), instanceof ve ClassCastException",
        text:
          "Bazen üst tür referansındaki nesnenin yalnız alt sınıfa özel bir metodunu (ör. gramaj()) çağırmak gerekir. Bunun için dönüşüm (cast) yapılır ama çok dikkatli olunmalıdır:",
        points: [
          "Üst türden gerçekte uymayan alt türe cast ((FizikselUrun) dijitalUrun) DERLENİR ama çalışırken ClassCastException fırlatarak çöker!",
          "İki kardeş sınıf arasında doğrudan cast (ör. FizikselUrun ile DijitalUrun arası) HİÇ DERLENMEZ!",
          "Güvenli yol Java 21 desen eşleştirmesidir: if (u instanceof FizikselUrun f) { ... f.gram() ... }"
        ]
      },
      {
        title: "3. Soyut Sınıf (abstract class) ve Soyut Metot (abstract method)",
        text:
          "Bir mağazada sadece 'Urun' diye soyut bir şey satılmaz; her ürün ya FizikselUrun ya DijitalUrun'dür. Üstelik genel bir Urun'ün kargo ücreti nasıl hesaplanır bilemeyiz. Bu durumda Urun sınıfı abstract yapılır:",
        points: [
          "Soyut metot gövdesizdir ve noktalı virgülle biter: public abstract long kargoKurus();",
          "İçinde tek bir abstract metot bile bulunan sınıf mutlaka abstract class olmak zorundadır.",
          "Soyut sınıftan new Urun(...) ile nesne OLUŞTURULAMAZ (derleme hatası), AMA alt sınıflar super(...) ile çağırabilsin diye kurucusu, normal alanları ve gövdeli metotları OLABİLİR! Somut alt sınıflar tüm soyut metotları uygulamak zorundadır."
        ]
      }
    ],
    codeWalkthrough: [
      "public abstract class Urun → Doğrudan new Urun() yapılmasını engeller; ortak alan/kurucu çatısıdır.",
      "public abstract long kargoKurus(); → Her somut alt sınıfı kendi kargo kuralını yazmaya derleyici zoruyla mecbur bırakır.",
      "for (Urun u : sepet) toplam += u.kargoKurus(); → Dinamik bağlama: FizikselUrun'de ağırlık hesabı, DijitalUrun'de 0 otomatik çalışır."
    ],
    examAngles: [
      "Çıktı / Derlenir mi? sorusu: Urun u = new DijitalUrun(...); üzerinde hem ortak ezilen metot hem alt sınıfa özel metot çağrısı + kardeş tür cast tuzağı.",
      "Klasik kod sorusu: abstract class + abstract metot + 2 somut alt sınıf + tek polimorfik döngü.",
      "Tuzak: 'Soyut sınıfın kurucusu olamaz' (YANLIŞ! Olur ve alt sınıf super() ile çağırır)."
    ]
  },

  "oop-h11": {
    intro:
      "10. haftada ortak ataya sahip sınıfları soyut sınıfla birleştirdik. Peki aralarında hiçbir akrabalık / ortak alan olmayan bambaşka sınıflar (ör. KartOdeme, NakitOdeme, QrOdeme — ya da bir Urun ile bir Fatura'nın ikisinin de Yazdirilabilir olması) aynı yeteneği paylaşmak isterse ne yapacağız? 11. haftada Arayüz (interface) ve 'Sözleşmeye Göre Programlama' prensibini öğreniyoruz.",
    sections: [
      {
        title: "1. Arayüz (interface) ve Sözleşme (Contract) Mantığı",
        text:
          "Arayüz, bir sınıfın 'ne olduğunu' değil, 'ne yapabildiğini' söyleyen bir yetenek sözleşmesidir. KartOdeme, NakitOdeme ve QrOdeme'nin ortak alanı yoktur ama hepsi ode(long kurus) yapabilir.",
        points: [
          "Arayüzdeki gövdesiz metotlar yazmasan bile örtük olarak public abstract'tır!",
          "Bu yüzden sınıf implements Odeme dediğinde metodu mutlaka public @Override ile yazmalıdır; public unutulursa 'weaker access privileges' derleme hatası çıkar.",
          "Sözleşme sadece metot adı değildir: para biriminin kuruş olduğu, geçersiz tutarda false döneceği ve reddedilen işlemin hiçbir bakiyeyi değiştirmeyeceği (yan etki yok) anlaşmasını kapsar."
        ]
      },
      {
        title: "2. Arayüz Türüyle Programlama ve Çoklu Uygulama",
        text:
          "Kasa sınıfı KartOdeme sınıfını değil, yalnız Odeme arayüzünü tanır (public boolean tahsilEt(Odeme yontem, long tutar)). Yarın QrOdeme eklendiğinde Kasa sınıfında tek bir satır bile değişmez! (Açık-Kapalı İlkesi — OCP).",
        points: [
          "Bir sınıf yalnız 1 sınıftan extends alabilir ama virgülle birden çok arayüzü implements edebilir!",
          "İkisi birlikte yazılırsa sıra sabittir: ÖNCE extends, SONRA implements → class A extends B implements X, Y",
          "Sadece metot adı aynı diye (ör. MagazaKarti sınıfında ode() var ama implements Odeme yok) bir sınıf Odeme yerine geçmez — Java açıkça implements arar."
        ]
      },
      {
        title: "3. 🔥 Soyut Sınıf (abstract) mı, Arayüz (interface) mi? — 25.12.2026 Ders Vurgusu",
        text:
          "Hoca derste özellikle sordu! İkisinden de new ile doğrudan nesne oluşturulamaz ve ikisi de üst tür referansı / parametre türü olabilir. Sınavda farklarını madde madde sorarsa şu 7 ölçütü yaz:",
        points: [
          "Anahtar sözcük & Çoklu kullanım: Soyut sınıf 'extends' ile (en fazla 1 tane!) alınır; Arayüz 'implements' ile (virgülle BİRDEN FAZLA!) uygulanabilir.",
          "Durum (Alan) & Kurucu: Soyut sınıf normal örnek alanları (private/protected) ve kurucu (constructor — alt sınıf super() ile çağırır) TAŞIYABİLİR; Arayüz örnek alanı ve kurucu TAŞIMAZ (yalnız sabitler vardır).",
          "Metotlar: Soyut sınıfta hem gövdeli (somut) hem gövdesiz (abstract) metotlar birlikte bulunur; Arayüzde gövdesiz metotlar örtük olarak 'public abstract'tır (uygulayan sınıfta public yazmak şarttır).",
          "Tasarım sorusu & UML: Soyut sınıf 'NE OLDUĞUNU' (aynı aile: Urun → FizikselUrun) anlatır ve UML'de DÜZ çizgiyle çizilir; Arayüz 'NE YAPABİLDİĞİNİ' (yetenek: Odeme, Yazdirilabilir) anlatır ve UML'de KESİK çizgiyle çizilir."
        ]
      }
    ],
    codeWalkthrough: [
      "public interface Odeme { boolean ode(long kurus); } → Tüm ödeme türlerinin uyması gereken yalın sözleşme.",
      "public class KartOdeme implements Odeme → Sözleşmeyi imzalayan somut sınıf.",
      "@Override public boolean ode(long kurus) → public erişimi zorunludur!",
      "List<Urun> liste = new ArrayList<>(); → Java'nın kendi List'i de bir arayüzdür (new List() derlenmez!)."
    ],
    examAngles: [
      "Derleyici hata soruları: implements edilen metotta public silinirse, new Odeme() / new List() yazılırsa, implements ile extends yeri karıştırılırsa ne hata çıkar?",
      "Karşılaştırma tablosu: Soyut sınıf vs Arayüz (alan, kurucu, kaç tane alınabilir, ne zaman hangisi?).",
      "Klasik kod sorusu: Bir interface + onu implements eden sınıf + o arayüzü parametre alan servis/kasa metodu yazma."
    ]
  },

  "oop-h12": {
    intro:
      "Program çalışırken her şey yolunda gitmez: kullanıcı sayı yerine 'abc' yazar, okunacak dosya silinmiş olabilir veya sepette stoktan fazla ürün istenebilir. Eskiden metotlar sadece boolean false döndürüyordu ama 'neden başarısız oldu?' sorusu kayboluyordu. 12. haftada İstisna (Exception) mekanizmasını, Yığın İzini (Stack Trace) okumayı ve güvenli metin dosyası okuma/yazmayı öğreniyoruz.",
    sections: [
      {
        title: "1. İstisna Nasıl Akar ve Yığın İzi (Stack Trace) Nasıl Okunur?",
        text:
          "Bir metotta beklenmedik bir durum olduğunda istisna nesnesi fırlatılır (throw). O metot yakalamazsa istisna çağrı yığınında yukarı (kendini çağıran metoda) çıkar; main'den de çıkarsa JVM programı durdurup ekrana Yığın İzini (Stack Trace) basar.",
        points: [
          "Hocanın çok önemli tuzağı: 'Yığın izinin en üstündeki kendi satırım her zaman hatanın kaynağıdır' YANLIŞTIR! En üst satır sadece istisnanın DOĞDUĞU (kuralın yakaladığı) yerdir; hatalı negatif değeri hesaplayıp gönderen bir alt satırdaki çağıran metot olabilir!",
          "try bloğunda hata çıkınca kalan satırlar atlanır; türü (veya üst türünü) tutan İLK catch çalışır. Bu yüzden özel/alt istisna (NumberFormatException) önce, genel istisna (Exception) en sona yazılır!",
          "finally bloğu hata olsa da olmasa da (hatta return olsa bile) HER ZAMAN çalışır."
        ]
      },
      {
        title: "2. Denetlenen (Checked) vs Denetlenmeyen (Unchecked) İstisnalar",
        text:
          "Java istisnaları iki ana kampa ayırır:",
        points: [
          "Denetlenmeyen (RuntimeException alt sınıfları: IllegalArgumentException, NullPointerException, NumberFormatException, IndexOutOfBoundsException): Çoğunlukla programcı hatası veya geçersiz argümandır; derleyici try-catch yazmanı zorunlu kılmaz.",
          "Denetlenen (Exception alt sınıfları: IOException veya kendi yazdığımız YetersizStokException extends Exception): Dış dünya veya kurtarılabilir iş kuralı ihlalidir. Derleyici çağıran kişiyi ya try-catch ile yakalamaya ya da metot imzasında throws ile bildirmeye ZORLAR — böylece hata sessizce unutulamaz!"
        ]
      },
      {
        title: "3. Güvenli Dosya Okuma/Yazma: try-with-resources",
        text:
          "Dosya açıldığında (Files.newBufferedReader(yol)) iş bitince kapatılmazsa sistem kaynağı sızar. try (BufferedReader br = Files.newBufferedReader(yol)) şeklinde try parantezi içinde açılan her kaynak, hata fırlasa bile blok biterken Java tarafından OTOMATİK kapatılır.",
        points: [
          "br.readLine() dosyadan her seferinde 1 satır okur; dosya sonuna gelince boş string değil NULL döndürür! Döngü kalıbı: while ((satir = br.readLine()) != null)"
        ]
      }
    ],
    codeWalkthrough: [
      "try (BufferedReader br = Files.newBufferedReader(Path.of(\"veri.txt\"))) → Dosyayı UTF-8 ile açar ve çıkışta otomatik kapatır.",
      "while ((satir = br.readLine()) != null) → Satır satır okur, dosya sonunu null ile algılar.",
      "catch (NumberFormatException e) → Önce özel sayı çevirme hatasını yakalar.",
      "catch (IOException e) → Dosya bulunamadı/okunamadı hatasını yakalar."
    ],
    examAngles: [
      "Çıktı tahmin sorusu: try / catch / finally içinde tam ortada hata fırlatıldığında ekrana hangi sayı/harf dizisi basılır (ör. '134')?",
      "Klasik kod sorusu: Exception'dan türeyen özel denetlenen istisna sınıfı + try-with-resources ile satır satır okuma.",
      "Kavram sorusu: boolean false yerine denetlenen istisna fırlatmanın 2 avantajı ve yığın izi tuzağı."
    ]
  },

  "oop-h13": {
    intro:
      "Katalogda 100.000 ürün olduğunu ve kullanıcının 'U-84210' kodlu ürünü aradığını düşün. ArrayList içinde baştan sona for döngüsüyle aramak en kötü durumda 100.000 karşılaştırma yapar! 13. haftada anahtarla anında erişim sağlayan HashMap'i, tekrarları engelleyen HashSet'i, 'bütün ya da hiç' dosya yükleme disiplinini ve işlem sayısı ölçümünü öğreniyoruz.",
    sections: [
      {
        title: "1. HashMap<K, V> (Harita): Anahtar → Değer Eşlemesi",
        text:
          "HashMap her benzersiz anahtarı (ör. ürün kodu String) tek bir değere (Urun nesnesi) bağlar. Liste gibi baştan sona taramaz, anahtarın hash değerini hesaplayıp doğrudan ilgili kovaya gider.",
        points: [
          "harita.put(\"U-101\", urun) → Anahtar yoksa ekler, AYNI ANAHTAR ZATEN VARSA SESSİZCE ÜZERİNE YAZAR! Bu yüzden çakışma istemiyorsan önce containsKey(kod) ile kontrol et.",
          "harita.get(\"YOK\") → Hata fırlatmaz, null döndürür! NullPointerException yememek için mutlaka null kontrolü yap.",
          "Çok kritik referans gerçeği: Aynı Urun nesnesi hem bir ArrayList'te hem de bir HashMap'te tutuluyorsa, koleksiyonlar nesnenin kopyasını değil REFERANSINI tutar. Listeden stoğu düşürdüğünde haritadaki de anında güncellenmiş görünür!"
        ]
      },
      {
        title: "2. HashSet<T> (Küme): Tekrarları O(1)'de Yakalamak",
        text:
          "Set (küme) aynı elemandan iki tane barındırmaz. set.add(x) metodu harika bir özellik taşır: eleman ilk kez ekleniyorsa true, kümede zaten varsa eklemeden false döndürür! Böylece if (!gorulenler.add(kod)) diyerek tek satırda yinelenen kayıtları yakalayabilirsin."
      },
      {
        title: "3. 'Bütün ya da Hiç' (All-or-Nothing) Dosya Yükleme ve İşlem Sayısı",
        text:
          "Dosyadan ürün kataloğu yüklerken 10 satırdan 4. satır bozuksa ilk 3 ürünü yükleyip yarım bırakmak veriyi tutarsız yapar. Doğru yaklaşım 'Bütün ya da Hiç'tir: tüm satırlar önce geçici listeye doğrulanır, tek bir hata bile varsa hiçbir ürün eklenmez ve bütün hatalar satır numaralarıyla raporlanır.",
        points: [
          "İşlem sayısı (Operation Count): Bilgisayarın hızına değil girdinin boyutuna (n) bağlıdır.",
          "Listede doğrusal arama en kötü n karşılaştırma; iç içe iki döngüyle tüm çiftleri karşılaştırıp tekrar aramak ise n(n - 1) / 2 işlem yapar (n=1000 iken ~500.000 işlem!). HashSet ile aynı iş n adımda biter.",
          "Tuzak: 'HashMap.get() hiç karşılaştırma yapmaz' YANLIŞTIR! Hash hesaplar ve kovadaki kayıtlarla karşılaştırır; sadece bu işlem n büyüdükçe neredeyse sabit kalır."
        ]
      }
    ],
    codeWalkthrough: [
      "Map<String, Urun> kodaGore = new HashMap<>(); → Ürün kodundan nesneye hızlı harita kurar.",
      "if (kodaGore.containsKey(kod)) → Var olan anahtarın üzerine yanlışlıkla yazılmasını önler.",
      "Set<String> gorulen = new HashSet<>(); if (!gorulen.add(kod)) → Aynı kodun ikinci kez geçmesini tek çağrıda yakalar."
    ],
    examAngles: [
      "Çıktı tahmin sorusu: put üzerine yazma + Set.add false dönüşü + aynı nesne referansı üzerinden stok değişimi.",
      "Algoritma sorusu: n elemanlı listede doğrusal arama (n) vs iç içe çift karşılaştırması (n(n-1)/2) formülü.",
      "Kavram sorusu: 'Bütün ya da hiç' yükleme yaklaşımı ve 'HashMap hiç karşılaştırma yapmaz' iddiası."
    ]
  },

  "oop-h14": {
    intro:
      "Çalışan kod yazmak işin sadece ilk yarısıdır; asıl ustalık 3 ay sonra yeni bir özellik isterlerken kodu bozmadan kolayca değiştirebilmektir. Son haftada tasarım bozulmalarının erken uyarılarını (Kod Kokuları), DRY/SRP/OCP ilkelerini ve davranışı bozmadan kodu temizleme sanatı olan Refaktör + Regresyon denetimini öğreniyoruz.",
    sections: [
      {
        title: "1. Kod Kokusu (Code Smell) ve DRY İlkesi",
        text:
          "Kod kokusu bir derleme veya çalışma zamanı HATASI değildir — program dışarıdan tamamen doğru çalışır! Ama içeride okumayı ve değiştirmeyi zorlaştıran tasarım belirtileri vardır: Uzun metot (Long Method), Tekrarlanan kod, Sihirli sayılar (if (adet > 1000) — bu 1000 ne?), Büyük/Tanrı sınıf.",
        points: [
          "DRY (Don't Repeat Yourself): Her bilginin (kural, eşik, biçim) programda TEK bir yeri olmalıdır.",
          "Hocanın efsane DRY tuzağı: 'Aynı sayı iki yerde geçiyorsa mutlaka DRY ihlalidir' YANLIŞTIR! Ölçüt sayıların eşitliği değil, 'birlikte değişmek zorundalar mı?' sorusudur. 100000 kuruş (indirim eşiği) ile 100000 gram (ağırlık limiti) tamamen ayrı bilgilerdir!"
        ]
      },
      {
        title: "2. Refaktör (Refactoring) ve Regresyon (Gerileme) Denetimi",
        text:
          "Refaktör, programın dışarıdan görünen davranışını (sorular, çıktılar, dosyalar) HİÇ DEĞİŞTİRMEDEN iç yapısını küçük adımlarla temizlemektir. Yeni özellik eklemekle refaktör aynı adımda karıştırılmaz!",
        points: [
          "Güvenli refaktör döngüsü: (1) Önceki çıktıyı kaydet (> once.txt) → (2) Küçük bir temizlik yap (ör. sihirli sayıyı static final yap veya metot çıkar) → (3) Yeniden çalıştır (> sonra.txt) → (4) Karşılaştır (fc once.txt sonra.txt). Tek bir fark bile çıktıysa bu bir GERİLEME (Regresyon) hatasıdır!"
        ]
      },
      {
        title: "3. SOLID'den İki Temel İlke: SRP ve OCP",
        text:
          "Bu iki ilke sınıfları bölmenin ve genişletmenin pusulasıdır:",
        points: [
          "SRP (Tek Sorumluluk İlkesi): Bir sınıfın değişmesi için yalnız TEK bir nedeni olmalıdır (ör. stok kuralı Raf'ta, kullanıcıdan girdi okuma Girdi'de, rapor yazdırma SepetYazici'da). TUZAK: 'SRP her sınıfta tek metot olması demektir' YANLIŞTIR! Raf sınıfının 5 metodu olabilir; hepsi stok kuralı için birlikte değişiyorsa SRP'ye uygundur.",
          "OCP (Açık-Kapalı İlkesi): Kod yeni özellik eklemeye AÇIK, mevcut çalışan kodu değiştirmeye KAPALI olmalıdır (11. haftada Kasa'yı değiştirmeden QrOdeme eklemek gibi). TUZAK: 'OCP'ye uyan programda hiçbir dosya değişmez' YANLIŞTIR! Yeni nesneyi oluşturup seçen (new QrOdeme()) başlangıç/menü yeri yine değişir; OCP kullanan sınıfları (Kasa, SiparisOzeti) korur."
        ]
      }
    ],
    codeWalkthrough: [
      "private static final int EN_COK_ADET = 1000; → Sihirli sayı kokusunu sabit adıyla temizler.",
      "Girdi + Raf + SepetYazici ayrımı → Her sınıf tek bir değişme nedenine sahiptir (SRP).",
      "fc once.txt sonra.txt → Refaktör sonrası davranışın bozulmadığını (regresyon olmadığını) kanıtlar."
    ],
    examAngles: [
      "4 klasik tuzak (D/Y veya açıklama): Kod kokusu hata mıdır?, Aynı sayı = DRY ihlali mi?, SRP = sınıfta tek metot mu?, OCP'de hiçbir dosya değişmez mi?",
      "Refaktör adımları: Sihirli sayıyı sabite çıkarma, uzun metottan yardımcı metot çıkarma ve regresyon (fc) kontrolü."
    ]
  },

  "oop-h1-7": {
    intro:
      "Vize dönemindeki (Hafta 1–7) Java temellerinin en çok karıştırılan 4 çekirdek noktası: Stack/Heap referans mantığı, Java'nın değerle aktarım kuralı, static bağlam ve gerçek kapsülleme.",
    sections: [
      {
        title: "1. Stack/Heap, Referans ve Değerle Aktarım (Pass-by-Value)",
        text:
          "new ile kurulan her nesne Heap'te (öbekte) yaşar; değişken ise sadece onun adresini (referansını) tutar. Urun u2 = u1; nesneyi kopyalamaz, iki değişken aynı nesneyi gösterir.",
        points: [
          "Java'da her parametre (diziler ve nesneler dahil!) DEĞERLE aktarılır (referansın kopyası gider). Metot içinde a[0] = 5 dışarıdaki diziyi değiştirir, ama a = new int[4] dışarıdaki değişkeni ETKİLEMEZ!"
        ]
      },
      {
        title: "2. static Bağlam, Kapsülleme ve final Referans",
        text:
          "static bir üye nesneye değil sınıfa aittir; static metodun this'i yoktur. 'non-static variable cannot be referenced from a static context' hatası alınca her alanı static yapmak FELAKETTİR (tüm ürünlere ortak tek stok verir!).",
        points: [
          "Kapsülleme = alanları private yapıp her birine kuralsız get/set yazmak DEĞİLDİR! Asıl amaç değişmez koşulu (invariant: bakiye >= 0) kurucuda ve her metotta korumaktır.",
          "final HediyeCeki cek = new HediyeCeki(...); tanımlıysa cek = baskaCek YASAKTIR, ama cek.harca(1000) nesnenin iç durumunu metotla güvenle değiştirebilir!"
        ]
      }
    ],
    codeWalkthrough: [
      "javac -d out -sourcepath src ... && java -cp out magaza.Main → Paketli projeyi komut satırından derleme ve çalıştırma.",
      "private long bakiyeKurus; + doğrulamalı kurucu/metot → Gerçek kapsülleme."
    ],
    examAngles: [
      "Tuzaklar: java -version JDK'yı kanıtlar mı? (Hayır, javac -version), switch'teki break while'ı bitirir mi? (Hayır), final nesne hiç değişmez mi? (Hayır, referans değişmez)."
    ]
  }
});
