// ÇOMÜ Bilgisayar Programcılığı 2. Sınıf Güz Finalleri (28–31 Ara 2026)
// Doğrudan hocanın 14 haftalık sunum notları (IP2, OOP I, VT I) ve PyhtonGiris.zip (38 dosya) baz alınarak derlenmiştir.

window.STUDY_DATA = {
  courses: [
    {
      id: "ip2",
      code: "BLG-2105",
      name: "İnternet Programcılığı II",
      shortName: "IP2 (Laravel & JS)",
      color: "#38bdf8",
      examDate: "30 Aralık 2026 · 14:00 · LAB 3",
      ects: 5,
      midterm: 60,
      targetText: "Final: 30.12.2026 14:00 · 40p Laravel M:N + 60p Canlı JS/DOM Lab",
      strategy: "Hafta 8–14 (Form/CSRF/Validation, Eloquent İlişkiler & N+1, Auth/Middleware/Policy, REST API, JS/DOM/fetch) final çekirdeğidir.",
      notes: [
        {
          id: "ip2-h8",
          week: "Hafta 8",
          isFinal: true,
          title: "Formlar, CSRF, @method, Doğrulama ve Flash Mesaj",
          bullets: [
            "Route::resource yedi rota üretir; form gerektiren her iş iki action ister: formu göster (create/edit) ve veriyi işle (store/update).",
            "Formu işleyen action ASLA view döndürmez; başarılı olunca yönlendirir (PRG: Post-Redirect-Get) — yenilemede çift kayıt önlenir.",
            "Her POST formuna @csrf zorunludur (eksikse 419 Page Expired). HTML formları sadece GET/POST bildiği için PUT/PATCH/DELETE işlemlerinde @method('PUT') veya @method('DELETE') yazılır (yanlış yöntem: 405).",
            "$request->validate([...]) geçerse doğrulanmış diziyi döndürür; kural çiğnenirse action durur, 302 ile forma geri döner ve hataları oturumda (flash) taşır.",
            "Hatalar View'de @error('alan') ve {{ $message }} ile gösterilir; kullanıcının yazdığı kaybolmasın diye eklemede old('title'), düzenlemede old('title', $event->title) kullanılır.",
            "Oturumda 4 anahtar taşınır: _token (@csrf), errors (@error), _old_input (old()), status (with('status', '...') → session('status'))."
          ],
          trap: "Hocanın Vurgusu: 'Yanlış veriyi veritabanı zaten kabul etmez' YANLIŞTIR! SQLite -5 ve 'on kişi' yazabilir, boş başlıkta ziyaretçiye 500 gösterir. Ayrıca 'max:100' kuralı integer varsa sayıyı, yoksa metin karakter uzunluğunu ölçer.",
          code: `$validated = $request->validate([
    'title'       => 'required|string|max:100',
    'description' => 'nullable|string|max:500',
    'category'    => 'required|in:web,veri',
    'capacity'    => 'required|integer|min:1',
]);
Event::create($validated);
return redirect()->route('events.index')->with('status', 'Etkinlik eklendi.');`
        },
        {
          id: "ip2-h9",
          week: "Hafta 9",
          isFinal: true,
          title: "Eloquent İlişkileri (1:N, M:N), Eager Loading ve N+1 Sorunu",
          bullets: [
            "Yinelenen bilgi (örn. kategori) kendi tablosuna çıkar; diğer tablo yabancı anahtar taşır (events.category_id). Dolu tabloda NOT NULL sütun eklemek migrate hatası verir → geliştirirken migrate:fresh --seed.",
            "Yabancı anahtarı taşıyan model belongsTo (Event → category), karşı taraf hasMany (Category → events) tanımlar.",
            "Şema değişince 4 yere bakılır: View, Form, Doğrulama kuralı (exists:categories,id) ve Model'de $fillable.",
            "İki taraf da 'çok' ise ara tablo kurulur (event_user) ve belongsToMany kullanılır; kayıt ekleme/çıkarma attach($id) ve detach($id) ile yapılır (unique kısıtı varsa aynı çifti ikinci kez attach etmek UniqueConstraintViolationException fırlatır!).",
            "N+1 Sorunu: Döngü içinde $event->category->name yazmak her satırda ekstra 1 sorgu atar (hata vermez, sessizce yavaşlatır!).",
            "Çözüm (Eager Loading): Event::with('category')->withCount('participants')->paginate(5) → kayıt sayısından bağımsız sabit 3 sorgu!"
          ],
          trap: "Hocanın Vurgusu: N+1 bir hata fırlatmaz, çalışır ama sorgu sayısı satır sayısıyla patlar. paginate(5) ile paginate(12) aynı sorgu sayısını veriyorsa N+1 çözülmüştür!",
          code: `// N+1 OLMADAN listeleme (Hafta 9)
$events = Event::with('category')
    ->withCount('participants')
    ->orderBy('id')
    ->paginate(5)
    ->withQueryString();`
        },
        {
          id: "ip2-h10",
          week: "Hafta 10",
          isFinal: true,
          title: "Kimlik Doğrulama (Auth), Parola Hashing, Middleware ve Policy",
          bullets: [
            "Kimlik doğrulama (Authentication) = 'Kim?' · Yetkilendirme (Authorization) = 'Bu işlemi yapabilir mi?'",
            "Giriş, kullanıcı kimliğini oturuma yazmaktır. Girişte $request->session()->regenerate() çağrılır — Oturum Sabitleme (Session Fixation) saldırısını önler.",
            "Çıkış durumu değiştirir → mutlaka POST ve @csrf formlu olmalıdır (adres çubuğundan GET /logout → 405). Çıkışta Auth::logout(), session()->invalidate(), session()->regenerateToken() üçlüsü çağrılır.",
            "Parola veritabanında ŞİFRELİ değil, HASH olarak durur (Hash::make / Hash::check). Hash tek yönlüdür, geri çözülmez; tuzlu ve bilerek yavaştır. Başarısız girişte e-posta mı parola mı yanlış söylenmez, tek ortak ileti verilir.",
            "Middleware isteği controller'a girmeden durdurabilir: auth (giriş yoksa 302 → /login), guest (girişliyse 302 → ana sayfa).",
            "Sahiplik (user_id) formdan gizli input ile değil, oturumdan (Auth::id()) alınır. Yetki kararını Controller'da Gate::authorize('update', $event) verir (izinsizse 403). View'deki @can('update', $event) güvenliği SAĞLAMAZ, sadece düğmeyi gizler!"
          ],
          trap: "Hocanın Vurgusu: 'Düzenle/Sil düğmesini @can ile gizledim, kayıt artık güvende' KESİNLİKLE YANLIŞ! Saldırgan adres çubuğu veya curl ile istek atabilir. Asıl kilit Controller'daki Gate::authorize (403) satırıdır.",
          code: `// Controller'da sahiplik ve yetki kontrolü
public function update(Request $request, Event $event) {
    Gate::authorize('update', $event); // İzinsizse 403
    $event->update($request->validate(Event::rules()));
    return redirect()->route('events.show', $event);
}`
        },
        {
          id: "ip2-h11",
          week: "Hafta 11",
          isFinal: true,
          title: "REST API, JSON, API Resource, Sanctum Token ve Durum Kodları",
          bullets: [
            "API programlara JSON verir. REST: adres kaynağı (/api/events), HTTP yöntemi işi söyler (GET=200, POST=201 Created, DELETE=204 No Content).",
            "php artisan install:api Sanctum'u kurar, routes/api.php dosyasını ekler. api.php içindeki rotalar otomatik /api/ öneki alır; oturum, çerez ve CSRF YOKTUR.",
            "Route::name('api.') grubu ŞARTTIR! Silinirse api.php önce yüklendiği için route('events.index') web yerine /api/events adresini döndürür (sessiz ad çakışması!).",
            "API Resource (EventResource) JSON yapısını tek yerde belirler: tek kayıtta data sarmalı, sayfalı listede data + links + meta döner. Boş liste (data: []) hata değil 200 OK'tir.",
            "Sanctum Token: createToken() düz metin token'ı sadece 1 kez gösterir; istemci her istekte Authorization: Bearer <token> başlığı yollar, rota auth:sanctum ile korunur.",
            "Hata kodları: 401 (kimliksiz/token yok), 403 (izinsiz/Policy reddi), 404 (kayıt yok), 422 (doğrulama hatası + errors JSON). Yayında APP_DEBUG=false olmalıdır; ayrıntılar kullanıcıya değil Log::info ile günlüğe yazılır."
          ],
          trap: "Hocanın Vurgusu: Misafir kullanıcı GET /events/create isteği atarsa web'de 302 (/login), ama Accept: application/json başlığıyla atarsa 401 {\"message\":\"Unauthenticated.\"} döner! Ayrıca $event->loadCount('participants') unutulursa hata çıkmaz, participants_count null döner.",
          code: `// routes/api.php — Ad çakışmasını önlemek için name('api.')
Route::name('api.')->group(function () {
    Route::apiResource('events', EventApiController::class)->only(['index', 'show']);
    Route::middleware('auth:sanctum')->group(function () {
        Route::apiResource('events', EventApiController::class)->only(['store', 'update', 'destroy']);
    });
});`
        },
        {
          id: "ip2-h12",
          week: "Hafta 12",
          isFinal: true,
          title: "JavaScript Temelleri ve PHP ile Kritik Farklar",
          bullets: [
            "JavaScript tarayıcıda çalışır (dosyalar public/js/ içindedir); hata olunca sayfa 500 vermez, HTTP hâlâ 200'dür ve hata yalnızca Konsol'da kırmızı görünür.",
            "Önce const yaz, gerçekten yeniden atanacaksa let kullan. const nesne/dizinin içeriğini değiştirmeyi (workshop.capacity = 3) YASAKLAMAZ, sadece değişkeni başka değere bağlamayı yasaklar.",
            "let ve const blok kapsamlıdır ({ } içinde yaşar; dışarıdan erişilirse ReferenceError).",
            "+ işleci bir taraf metinse birleştirir ('10' + 5 === '105'); hesaptan önce Number() kullan. Karşılaştırmada her zaman === ve !== kullan. Metin birleştirme nokta değil, ters tırnak `${ad}` ile yapılır.",
            "Dizi elemanlarını gezerken for...of kullan! for...in elemanları değil sıra numaralarını string olarak ('0', '1', '2') verir!",
            "PHP'den 3 büyük fark: (1) Eksik argüman PHP'de hata, JS'de undefined (sayı - undefined = NaN); (2) return unutulursa PHP null, JS undefined; (3) Fonksiyon dışarıdaki değişkeni PHP'de görmez, JS'de görür."
          ],
          trap: "Hocanın Vurgusu: console.log(remainingSeats) fonksiyonu çağırmaz, fonksiyonun kendisini yazar (parantez şart). Ayrıca '$total = 5;' JS'de hata VERMEZ; $ geçerli bir harftir!",
          code: `const caps = [10, 20, 10];
let sum = 0;
for (const c of caps) sum += c;   // 40 (DOĞRU)
// Tuzak: for (const v in caps) -> '0','1','2' (string indis!)`
        },
        {
          id: "ip2-h13",
          week: "Hafta 13",
          isFinal: true,
          title: "DOM Ağacı, Olaylar (Events) ve XSS Güvenliği",
          bullets: [
            "DOM, tarayıcının HTML'den kurduğu nesne ağacıdır. JS ile yapılan değişiklik sadece o tarayıcıda olur; sunucudaki Blade dosyası değişmez, F5 ile sıfırlanır.",
            "document.querySelector('#id') eşleşen ilk öğeyi, bulamazsa null döndürür (hata vermez). Null üzerinde .textContent yazarsan TypeError çıkar — önce seçiciye ve <script> etiketinin </body> öncesinde olduğuna bak!",
            "createElement('li') → textContent = ... → list.append(li): oluşturulan öğe ağaca eklenmeden ekranda görünmez. Yeniden çizmeden önce listeyi temizle.",
            "classList.add / remove / toggle / contains ile sınıf değiştirilir; görünümü CSS belirler.",
            "addEventListener('click', showVeri): fonksiyona PARANTEZ KONMAZ! showVeri() yazarsan sayfa yüklenirken anında çalışır, tıklayınca çalışmaz.",
            "Form submit olayında event.preventDefault() sayfanın yenilenmesini durdurur. Kullanıcı metni HER ZAMAN textContent ile yazılır; innerHTML = XSS açığıdır (script çalışmasa bile <img src=x onerror=...> çalışır!)."
          ],
          trap: "Hocanın Vurgusu: Tarayıcıdaki JS doğrulaması sadece kullanıcıya kolaylıktır, güvenlik DEĞİLDİR! Sunucudaki Laravel validate() her zaman yerinde kalır.",
          code: `form.addEventListener('submit', (event) => {
  event.preventDefault(); // Sayfa yenilenmesini durdur
  const li = document.createElement('li');
  li.textContent = input.value; // innerHTML DEĞİL (XSS koruması!)
  list.append(li);
});`
        },
        {
          id: "ip2-h14",
          week: "Hafta 14",
          isFinal: true,
          title: "fetch() ile API Tüketimi, Promise ve async/await",
          bullets: [
            "fetch(url) isteği arka planda gönderir ve yanıtın Promise'ini hemen döndürür; JSON gövdesini okumak için ikinci bir await gerekir: const data = await response.json().",
            "await yalnız kendi async fonksiyonunu bekletir, tarayıcı/sayfa donmaz.",
            "Sorgu parametreleri elle string birleştirilerek değil, new URLSearchParams({ q }) ile kurulur (kullanıcı metni URL'yi bozamaz).",
            "KRİTİK TUZAK: fetch() 404 veya 500 durum kodunda HATA FIRLATMAZ (Promise reddedilmez)! Yalnızca ağ kopması ('Failed to fetch') hata fırlatır. Bu yüzden mutlaka if (!response.ok) throw new Error(...) yazılır.",
            "try/catch hataları yakalar; catch bloğu asla boş bırakılmaz, kullanıcıya anlaşılır hata durumu gösterilir.",
            "Arayüzde 4 durum yönetilir: Yükleniyor · Veri Var · Boş Liste · Hata. Hızlı aramada yanıtlar sırasız gelebileceği için son isteğin numarası (requestId) kontrol edilir."
          ],
          trap: "Hocanın Vurgusu: 'fetch 404 gelince catch bloğuna düşer' YANLIŞTIR! response.ok kontrolü yapıp elle throw etmezsen 404 yanıtı normal devam eder.",
          code: `async function loadEvents(q) {
  const params = new URLSearchParams({ q });
  const res = await fetch('/api/events?' + params);
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const body = await res.json(); // { data: [...], meta: {...} }
  render(body.data);
}`
        },
        {
          id: "ip2-h1-7",
          week: "Hafta 1–7 (Vize Özeti)",
          isFinal: false,
          title: "HTTP, PHP OOP, Laravel MVC, Blade ve Eloquent Temelleri",
          bullets: [
            "PHP sunucuda çalışır, tarayıcı yalnız HTML görür. HTTP durumsuz (stateless) protokoldür. POST veriyi gizlemez, HTTPS gizler.",
            "PHP OOP: özellikler private, kurucu __construct, $this solundaki nesne, static (self:: / Sınıf::). use dosya yüklemez, sadece kısa ad verir; vendor/ teslim edilmez (composer install lock dosyasından geri kurar).",
            "Laravel: Tarayıcıya yalnız public/ açıktır (.env gizli). View'de {{ }} XSS kaçışı yapar, {!! !!} ham yazar. @section adı yanlışsa 500 değil 200 + boş içerik döner.",
            "Eloquent: $fillable sütun tanımlamaz, toplu atama izin listesidir. find(9) yoksa null, findOrFail(9) 404 verir. Sayfalamada count($events) o sayfayı, $events->total() genel toplamı verir."
          ],
          trap: "Uygulanmış bir migration dosyasını sonradan düzenleyip php artisan migrate çalıştırmak HİÇBİR ŞEY yapmaz ('Nothing to migrate') çünkü Laravel dosya içeriğine değil migrations tablosundaki ada bakar.",
          code: `// Route Model Binding: parametre adı ve tip eşleşmeli
Route::get('/events/{event}', [EventController::class, 'show']);
public function show(Event $event) { return view('events.show', compact('event')); }`
        }
      ],
      practices: [
        {
          id: "ip2-p1",
          week: "Hafta 8",
          isFinal: true,
          difficulty: "Kolay → Orta",
          title: "Form Doğrulama, CSRF ve Düzenlemede old() Kullanımı",
          workedPrompt: "Bir etkinlik güncelleme (PUT) formunda CSRF koruması, yöntem bildirimi ve doğrulama hatasında eski başlığın korunmasını yazınız.",
          workedSteps: [
            "HTML formları sadece GET ve POST destekler; güncelleme için method=\"POST\" yazıp içine @csrf ve @method('PUT') ekleriz.",
            "Input değerinde sadece $event->title yazarsak hatalı gönderimde kullanıcının yazdığı kaybolur; old('title', $event->title) kullanırız.",
            "Controller'da $request->validate(...) başarısız olursa otomatik 302 ile forma döner."
          ],
          workedCode: `<form method="POST" action="{{ route('events.update', $event) }}">
  @csrf
  @method('PUT')
  <input name="title" value="{{ old('title', $event->title) }}">
  @error('title') <div>{{ $message }}</div> @enderror
</form>`,
          unsolvedPrompt: "Şimdi sen yaz: Bir etkinliği silen (DELETE) formun Blade kodunu yaz. Eğer @csrf unutulursa ve @method('DELETE') yerine rota GET yapılırsa hangi HTTP durum kodları döner?",
          unsolvedSolution: "1) Formda method=\"POST\", @csrf ve @method('DELETE') olmalıdır.\n2) @csrf unutulursa 419 (Page Expired) döner.\n3) Silme rotası POST/DELETE beklerken GET ile açılırsa 405 (Method Not Allowed) döner.",
          unsolvedCode: `<form method="POST" action="{{ route('events.destroy', $event) }}">
  @csrf
  @method('DELETE')
  <button type="submit">Sil</button>
</form>`
        },
        {
          id: "ip2-p2",
          week: "Hafta 9",
          isFinal: true,
          difficulty: "Orta",
          title: "N+1 Sorgu Problemini Tespit Etme ve Eager Loading ile Çözme",
          workedPrompt: "Controller'da Event::paginate(5) çekilip Blade'de @foreach içinde $event->category->name ve $event->participants->count() yazılmıştır. Kaç sorgu çalışır, nasıl düzeltilir?",
          workedSteps: [
            "Sayfalama için 2 sorgu (count + select) + her 5 etkinlik için 1 kategori sorgusu (5) + her 5 etkinlik için 1 katılımcı sorgusu (5) = 12 sorgu (N+1 problemi!).",
            "with('category') ile tüm kategoriler tek IN sorgusunda, withCount('participants') ile katılımcı sayıları ana sorguda çekilir.",
            "Blade'de $event->participants_count kullanılır; toplam sorgu sayısı kayıt sayısından bağımsız 3'e düşer."
          ],
          workedCode: `$events = Event::with('category')
    ->withCount('participants')
    ->paginate(5);
// Blade'de: {{ $event->category->name }} - {{ $event->participants_count }}`,
          unsolvedPrompt: "Şimdi sen çöz: Bir kullanıcının katıldığı etkinlikleri yönetmek için Event ve User arasında M:N ilişkide ara tablo adı nedir? Model metodu hangisidir? Aynı kullanıcıyı bir etkinliğe 2 kez attach() edersek ne olur?",
          unsolvedSolution: "1) Alfabetik tekil adlarla ara tablo: event_user.\n2) İki modelde de belongsToMany(...) kullanılır.\n3) Migration'da (event_id, user_id) üzerinde unique kısıtı varsa ikinci attach() UniqueConstraintViolationException fırlatır."
        },
        {
          id: "ip2-p3",
          week: "Hafta 10–11",
          isFinal: true,
          difficulty: "Orta → Zor",
          title: "Yetkilendirme (Policy) ve API Durum Kodlarını Ayırt Etme",
          workedPrompt: "Ayşe'nin oluşturduğu etkinliğe (id=1): (a) Giriş yapmamış misafir /api/events/1'e PUT atarsa, (b) Mehmet geçerli token ile /api/events/1'e PUT atarsa, (c) Ayşe boş başlıkla PUT atarsa hangi HTTP kodları döner?",
          workedSteps: [
            "(a) Misafirin token'ı yok → auth:sanctum middleware'i 401 Unauthenticated döndürür.",
            "(b) Mehmet'in kimliği biliniyor ama sahibi değil → EventPolicy / Gate::authorize('update', $event) 403 Forbidden döndürür.",
            "(c) Ayşe yetkili ama başlık boş → validate() API rotasında 422 Unprocessable Entity ve errors JSON'u döndürür."
          ],
          workedCode: `// EventPolicy.php
public function update(User $user, Event $event): bool {
    return $event->user_id === $user->id;
}`,
          unsolvedPrompt: "Şimdi sen çöz: Web'de giriş yapan kullanıcının oturum kimliği neden $request->session()->regenerate() ile yenilenir? Ve Blade'de @can('update', $event) kullanmak tek başına neden yeterli değildir?",
          unsolvedSolution: "1) Session Fixation (oturum sabitleme) saldırısını önlemek için: saldırganın yerleştirdiği eski oturum kimliği giriş sonrası geçersiz kalır.\n2) @can yalnızca HTML'deki düğmeyi gizler; kullanıcı doğrudan URL veya curl ile istek atabilir. Asıl koruma Controller'daki Gate::authorize('update', $event) satırıdır."
        },
        {
          id: "ip2-p4",
          week: "Hafta 12–13",
          isFinal: true,
          difficulty: "Orta",
          title: "JavaScript Tuzak Çıktıları ve Güvenli DOM Güncelleme",
          workedPrompt: "Aşağıdaki JS kodunun konsol çıktısı nedir ve neden? const a = [10, 20]; let s = 0; for (const x in a) s += x; console.log(s);",
          workedSteps: [
            "for...in dizi elemanlarını değil, indisleri METİN olarak ('0', '1') verir.",
            "s başlangıçta 0 (number). 0 + '0' → '00', ardından '00' + '1' → '001' olur!",
            "Doğrusu for (const x of a) olmalıydı (sonuç 30)."
          ],
          workedCode: `// Doğrusu:
let s = 0;
for (const x of [10, 20]) s += x; // 30`,
          unsolvedPrompt: "Şimdi sen çöz: Aşağıdaki 2 satırdaki hatayı bul:\n1) btn.addEventListener('click', listele());\n2) row.innerHTML = userInput;",
          unsolvedSolution: "1) listele() parantezli yazıldığı için sayfa yüklenirken anında çalışır, tıklamada çalışmaz. Doğrusu: btn.addEventListener('click', listele);\n2) innerHTML kullanıcı girdisini HTML olarak işler (<img src=x onerror=...> ile XSS!). Doğrusu: row.textContent = userInput;"
        },
        {
          id: "ip2-p5",
          week: "Hafta 14",
          isFinal: true,
          difficulty: "Zor",
          title: "fetch() ile 404 Kontrolü ve Sırasız Yanıt Yönetimi",
          workedPrompt: "Bir arama kutusunda fetch('/api/events?q=' + q) çağrısında 404 döndüğünde catch bloğunun çalışması için ne gerekir?",
          workedSteps: [
            "fetch() yalnızca ağ hatasında reddedilir; 404/500 geldiğinde res.ok değeri false olur ama hata fırlatmaz.",
            "Bu yüzden if (!res.ok) throw new Error('İstek başarısız: ' + res.status); yazılmalıdır.",
            "Ayrıca arama metni elle birleştirilmemeli, URLSearchParams kullanılmalıdır."
          ],
          workedCode: `try {
  const res = await fetch('/api/events?' + new URLSearchParams({ q }));
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const { data } = await res.json();
} catch (err) {
  showError(err.message);
}`,
          unsolvedPrompt: "Şimdi sen çöz: Kullanıcı arama kutusuna hızla 'w' sonra 'web' yazdı. 'w' isteği yavaş dönüp 'web' isteğinden SONRA ekrana ulaşırsa ne sorun olur ve sunumda önerilen çözüm nedir?",
          unsolvedSolution: "Eski 'w' yanıtı yeni 'web' sonuçlarının üzerine yazılır (yarış durumu / sırasız yanıt). Çözüm: Her istekte artan bir istek numarası (const reqId = ++lastReqId) tutup yanıt geldiğinde if (reqId !== lastReqId) return; ile eski yanıtı yok saymak."
        }
      ],
      traps: [
        { id: "ip2-t1", week: "H8", isFinal: true, statement: "Yanlış veriyi veritabanı zaten kabul etmez; Laravel'de validate() olmasa da sorun çıkmaz.", isTrue: false, reason: "Yanlış! SQLite -5 ve 'on kişi' gibi değerleri yazabilir, boş başlıkta ise ziyaretçiye 500 hatası gösterir." },
        { id: "ip2-t2", week: "H8", isFinal: true, statement: "Düzenleme (edit) formunda input değerine sadece $event->title yazmak yeterlidir.", isTrue: false, reason: "Yanlış! Doğrulama hatası olunca kullanıcının yazdığı kaybolur ve veritabanındaki eski değer geri gelir. Doğrusu: old('title', $event->title)." },
        { id: "ip2-t3", week: "H10", isFinal: true, statement: "Parolalar veritabanında şifreli (encrypted) durur; gerekirse çözülüp geri okunur.", isTrue: false, reason: "Yanlış! Parola Hash::make ile tek yönlü hash'lenir, geri çözülmez. Girişte yazılan parola tuzla tekrar hash'lenip Hash::check ile karşılaştırılır." },
        { id: "ip2-t4", week: "H10", isFinal: true, statement: "Blade'de Düzenle ve Sil düğmelerini @can ile gizlediysek kayıt artık tamamen korunmuştur.", isTrue: false, reason: "Yanlış! Adres çubuğu veya curl ile yine istek atılabilir. Gerçek yetki kararını Controller'daki Gate::authorize (403) verir; @can yalnız arayüzü gizler." },
        { id: "ip2-t5", week: "H11", isFinal: true, statement: "routes/api.php içinde Route::name('api.') yazmazsak Laravel derhal hata verip durur.", isTrue: false, reason: "Yanlış! Hata vermez ama api.php önce yüklendiği için web'deki route('events.index') bağlantıları sessizce /api/events adresine yönlenmeye başlar." },
        { id: "ip2-t6", week: "H12", isFinal: true, statement: "JavaScript'te const workshop = { capacity: 8 }; tanımlanınca workshop.capacity = 3 satırı hata verir.", isTrue: false, reason: "Yanlış! const değişkeni başka bir nesneye yeniden bağlamayı yasaklar, mevcut nesnenin özelliklerini değiştirmeyi değil." },
        { id: "ip2-t7", week: "H12", isFinal: true, statement: "JavaScript'te '$total = 5;' yazmak sözdizimi (SyntaxError) hatası verir.", isTrue: false, reason: "Yanlış! $ işareti JS'de geçerli bir değişken karakteridir; let yazılmadığı için sessizce global değişken oluşur." },
        { id: "ip2-t8", week: "H13", isFinal: true, statement: "veriButton.addEventListener('click', showVeri()); satırı düğmeye tıklandığında showVeri fonksiyonunu çalıştırır.", isTrue: false, reason: "Yanlış! Parantez konduğu için showVeri sayfa yüklenirken anında çalışır, tıklayınca çalışmaz. Parantezsiz ad verilmelidir: showVeri." },
        { id: "ip2-t9", week: "H13", isFinal: true, statement: "innerHTML içine <script>alert('XSS')</script> yazınca uyarı açılmadıysa innerHTML güvenlidir.", isTrue: false, reason: "Yanlış! script etiketi bu yolla çalışmasa da <img src=x onerror=\"alert('XSS')\"> anında çalışır. Kullanıcı metni her zaman textContent ile yazılır." },
        { id: "ip2-t10", week: "H14", isFinal: true, statement: "fetch('/api/events/999') isteği 404 döndüğünde otomatik olarak try/catch içindeki catch bloğuna düşer.", isTrue: false, reason: "Yanlış! fetch 404 veya 500'de hata fırlatmaz, yalnızca ağ hatasında reddedilir. Mutlaka if (!response.ok) throw ... yazılmalıdır." }
      ],
      quizzes: [
        { id: "ip2-q1", week: "H8", isFinal: true, q: "Laravel'de bir POST formunda @csrf direktifi unutulursa hangi HTTP durum kodu döner?", opts: ["403 Forbidden", "405 Method Not Allowed", "419 Page Expired", "422 Unprocessable Entity"], ans: 2, exp: "CSRF token eksik veya geçersizse Laravel 419 Page Expired döndürür. Yanlış HTTP yöntemi 405, doğrulama hatası API'de 422'dir." },
        { id: "ip2-q2", week: "H8", isFinal: true, q: "Web formunda $request->validate() kuralı çiğnenirse Laravel ne yapar?", opts: ["500 hata sayfası açar", "422 JSON döndürür", "302 ile forma geri yönlendirip hataları oturuma (flash) yazar", "Veriyi null olarak kaydeder"], ans: 2, exp: "Web isteklerinde validate() başarısız olunca 302 ile önceki sayfaya yönlendirir; errors ve _old_input oturumda flash verisi olarak taşınır." },
        { id: "ip2-q3", week: "H9", isFinal: true, q: "events tablosunda category_id yabancı anahtarı varsa Event modelinde hangi ilişki metodu yazılır?", opts: ["hasMany(Category::class)", "belongsTo(Category::class)", "belongsToMany(Category::class)", "hasOne(Category::class)"], ans: 1, exp: "Yabancı anahtarı taşıyan model her zaman belongsTo, karşı taraf (Category) hasMany tanımlar." },
        { id: "ip2-q4", week: "H9", isFinal: true, q: "Döngüde $event->category->name ve katılımcı sayısını okurken N+1 sorununu çözen en doğru zincir hangisidir?", opts: ["Event::all()->count()", "Event::with('category')->withCount('participants')->paginate(5)", "Event::findOrFail('category')->get()", "Event::where('category')->links()"], ans: 1, exp: "with('category') ilişkili kategorileri, withCount('participants') ise katılımcı sayısını önceden yükleyerek N+1'i ortadan kaldırır." },
        { id: "ip2-q5", week: "H10", isFinal: true, q: "Çıkış (/logout) işleminin GET bağlantısı yerine POST + @csrf formuyla yapılmasının temel nedeni nedir?", opts: ["GET daha yavaştır", "Çıkış sunucu durumunu değiştirir; GET olsaydı başka bir site kullanıcıyı habersiz çıkarabilirdi", "Laravel GET rotalarını desteklemez", "POST parolayı şifreler"], ans: 1, exp: "Durum değiştiren hiçbir işlem GET olmamalıdır; POST + @csrf dış sitelerden zorla çıkış yaptırılmasını engeller." },
        { id: "ip2-q6", week: "H10", isFinal: true, q: "Giriş yapmış ancak başka birinin etkinliğini düzenlemeye çalışan Mehmet'e Gate::authorize hangi kodu döndürür?", opts: ["302 Found", "401 Unauthorized", "403 Forbidden", "404 Not Found"], ans: 2, exp: "Kimliği bilinmiyorsa 302 (web) / 401 (API); kimliği biliniyor ama yetkisi yoksa 403 Forbidden döner." },
        { id: "ip2-q7", week: "H11", isFinal: true, q: "Sanctum ile korunan bir API ucuna istek atarken token hangi HTTP başlığında gönderilir?", opts: ["X-CSRF-TOKEN: <token>", "Cookie: token=<token>", "Authorization: Bearer <token>", "Accept: token/<token>"], ans: 2, exp: "API rotalarında oturum/CSRF/çerez yoktur; token Authorization: Bearer <token> başlığı ile taşınır." },
        { id: "ip2-q8", week: "H11", isFinal: true, q: "REST API'de yeni kaynak başarıyla oluşturulduğunda (POST) ve silindiğinde (DELETE) ideal durum kodları sırasıyla nelerdir?", opts: ["200 ve 404", "201 ve 204", "302 ve 200", "202 ve 410"], ans: 1, exp: "POST ile oluşturma 201 Created, DELETE ile gövdesiz silme 204 No Content döndürür." },
        { id: "ip2-q9", week: "H12", isFinal: true, q: "function kalan(k, u) { return k - u; } çağrısında kalan(20) yazıldığında JS ne döndürür?", opts: ["Hata fırlatır", "20", "null", "NaN"], ans: 3, exp: "JS'de eksik argüman undefined olur; 20 - undefined işlemi NaN (Not a Number) üretir." },
        { id: "ip2-q10", week: "H13", isFinal: true, q: "document.querySelector('#olmayan-id') ne döndürür?", opts: ["Boş dizi []", "undefined", "null", "ReferenceError fırlatır"], ans: 2, exp: "querySelector eşleşen öğe bulamazsa hata vermez, null döndürür." },
        { id: "ip2-q11", week: "H14", isFinal: true, q: "fetch() ile dönen JSON yanıtını JavaScript nesnesine çevirmek için hangi ifade kullanılır?", opts: ["JSON.decode(response)", "await response.json()", "response.body.toJson()", "await fetch.parse(response)"], ans: 1, exp: "response.json() kendisi de bir Promise döndürür, bu yüzden await response.json() ile okunur." },
        { id: "ip2-q12", week: "H7", isFinal: false, q: "Sayfalamada (paginate(5)) 12 kaydın 3. sayfasındayken count($events) ve $events->total() sırasıyla ne verir?", opts: ["12 ve 12", "2 ve 12", "5 ve 12", "3 ve 5"], ans: 1, exp: "3. sayfada 2 kayıt kaldığı için count($events) = 2, toplam kayıt sayısı $events->total() = 12'dir." }
      ],
      flashcards: [
        { id: "ip2-f1", week: "H8", isFinal: true, front: "PRG (Post-Redirect-Get) nedir?", back: "Formu işleyen POST action'ının view döndürmeyip 302 ile yönlendirmesidir. Sayfa yenilendiğinde formun tekrar gönderilmesini önler." },
        { id: "ip2-f2", week: "H8", isFinal: true, front: "419 ve 405 hatalarının farkı nedir?", back: "419: @csrf token eksik/geçersiz. 405: Rota o HTTP yöntemini (ör. GET yerine POST/DELETE) desteklemiyor." },
        { id: "ip2-f3", week: "H9", isFinal: true, front: "N+1 sorgu problemi nedir, nasıl çözülür?", back: "Döngüde her kayıt için ilişkili tabloya ayrı sorgu atılmasıdır. Çözüm: with('iliski') ve withCount('iliski') ile Eager Loading." },
        { id: "ip2-f4", week: "H10", isFinal: true, front: "Session Fixation nasıl önlenir?", back: "Giriş başarılı olduğunda $request->session()->regenerate() çağrılarak oturum kimliği yenilenir." },
        { id: "ip2-f5", week: "H10", isFinal: true, front: "401 ile 403 arasındaki fark?", back: "401: Kimlik doğrulanmamış (kim olduğunu bilmiyoruz). 403: Kimliği belli ama bu kaynağa yetkisi yok (Policy reddi)." },
        { id: "ip2-f6", week: "H11", isFinal: true, front: "routes/api.php'de neler YOKTUR?", back: "Oturum (session), çerez (cookie) ve CSRF yoktur. Yetkilendirme Authorization: Bearer token (auth:sanctum) ile yapılır." },
        { id: "ip2-f7", week: "H12", isFinal: true, front: "JS'de for...of ile for...in farkı?", back: "for...of dizi elemanlarını verir; for...in sıra numaralarını string olarak ('0','1','2') verir!" },
        { id: "ip2-f8", week: "H13", isFinal: true, front: "DOM'da kullanıcı metni neden textContent ile yazılır?", back: "innerHTML HTML/JS çalıştırarak XSS açığı yaratır (<img src=x onerror=...>). textContent düz metin yazar." },
        { id: "ip2-f9", week: "H14", isFinal: true, front: "fetch() hangi durumda catch bloğuna düşer?", back: "Yalnızca ağ hatasında (Failed to fetch) veya if (!res.ok) throw ile elle hata fırlatıldığında. 404/500 tek başına hata fırlatmaz!" },
        { id: "ip2-f10", week: "H14", isFinal: true, front: "API ekranında yönetilmesi gereken 4 durum?", back: "1) Yükleniyor, 2) Veri var, 3) Boş liste, 4) Hata durumu." }
      ]
    },

    {
      id: "oop1",
      code: "BLG-2107",
      name: "Nesne Tabanlı Programlama I",
      shortName: "OOP I (Java)",
      color: "#a78bfa",
      examDate: "30 Aralık 2026 · 15:00 · LAB 3",
      ects: 6,
      midterm: 60,
      targetText: "6 AKTS · Final: 30.12.2026 15:00 · Kalıtım, Dinamik Bağlama, Interface & Overloading",
      strategy: "Hafta 8–14 (İlişkiler/ArrayList/enum, Kalıtım & super, Polymorphism & abstract, Interface, Exception, HashMap/HashSet, DRY/SRP/OCP) final çekirdeğidir.",
      notes: [
        {
          id: "oop-h8",
          week: "Hafta 8",
          isFinal: true,
          title: "İlişkilendirme, Bileşim, Sınıf Diyagramı, ArrayList ve enum",
          bullets: [
            "İlişkilendirme (Association): Nesne, dışarıda oluşan başka bir nesnenin referansını tutar (this.urun = urun; — new yok). Bilgiyi kopyalamaz, gerektiğinde o nesneye sorar.",
            "Bileşim (Composition): Parça tek bütüne aittir, ömrünü bütün yönetir; işareti new işleminin bütün sınıfın içinde yapılmasıdır.",
            "UML Sınıf Diyagramı: Düz ok bilinen sınıfa, DOLU ELMAS bütüne çizilir; çokluk (1, 0..*) karşı uçtan okunur.",
            "ArrayList<Urun>: Sabit kapasite yok (add, get, size, isEmpty). İlkel tür (ArrayList<int>) DERLENMEZ; sarmalayıcı (ArrayList<Integer>) gerekir. Geçersiz indis: IndexOutOfBoundsException.",
            "enum: Önceden sayılmış sabit değerler kümesidir (== ve switch ile güvenle karşılaştırılır; geçersiz değer daha derlenirken yakalanır)."
          ],
          trap: "Hocanın Vurgusu: Aynı alan değerlerine sahip iki ayrı nesne aynı nesne değildir (== kimliği sınar). Ayrıca ArrayList<int> derleme hatası verir: 'unexpected type: required reference, found int'.",
          code: `public class SepetKalemi {
    private final Urun urun; // İlişkilendirme (dışarıdan gelir)
    private final int adet;
    public SepetKalemi(Urun urun, int adet) {
        this.urun = urun; // kopyalamaz, referansı tutar
        this.adet = adet;
    }
    public long tutarKurus() { return urun.fiyatKurus() * adet; }
}`
        },
        {
          id: "oop-h9",
          week: "Hafta 9",
          isFinal: true,
          title: "Kalıtım (extends), super(...), @Override, protected ve Object",
          bullets: [
            "Kalıtım 'bir ...dır' (is-a) sınamasıyla doğrulanır: FizikselUrun bir Urun'dür. Ortak alan olması tek başına kalıtım gerekçesi DEĞİLDİR (Müşteri bir Ürün değildir!).",
            "Kurucular KALITILMAZ. Alt sınıf kurucusunun İLK deyimi super(...) (veya this(...)) olmalıdır; zincir Object'e kadar gider.",
            "private alanlar alt sınıfta adıyla doğrudan kullanılamaz (üst sınıfın public/protected metotlarıyla erişilir). protected: kendi paketi + başka paketteki alt sınıfta yalnız kendi türünden referansla!",
            "Metot Ezme (Override): Alt sınıfta aynı ad + aynı parametreler. @Override yanlış imzayı derlemede yakalar. Ezen metot erişimi DARALTAMAZ (ör. toString() public olmak zorunda!).",
            "super.metot() üst sınıfın gövdesini çağırıp üzerine ekleme yapmayı sağlar (ör. kırılabilir üründe temel kargo + ek ücret).",
            "Aşırı Yükleme (Overloading) = aynı ad, FARKLI parametre (derlemede seçilir). Ezme (Override) = aynı ad, AYNI parametre (çalışırken seçilir)."
          ],
          trap: "Hocanın Vurgusu: @Override String toString() (public yazmadan) DERLENMEZ! Hata: 'attempting to assign weaker access privileges; was public'. Ayrıca Object.equals() ezilmedikçe == gibi kimlik karşılaştırır!",
          code: `public class KirilabilirUrun extends FizikselUrun {
    @Override
    public long kargoKurus() {
        return super.kargoKurus() + 1500; // Üst sınıfın sonucuna ekle
    }
}`
        },
        {
          id: "oop-h10",
          week: "Hafta 10",
          isFinal: true,
          title: "Çok Biçimlilik (Polymorphism), Dinamik Bağlama ve Soyut Sınıf",
          bullets: [
            "Alt sınıf nesnesi üst tür değişkeninde, parametresinde ve ArrayList<Urun> listesinde durabilir; nesnenin gerçek sınıfı değişmez.",
            "ALTIN KURAL: Derleme zamanı türü = değişkenin bildirilen türü (Derleyici metodu burada arar!). Çalışma zamanı türü = new ile oluşturulan gerçek nesnenin sınıfı (JVM gövdeyi buradan yukarı arayıp çalıştırır: Dinamik Bağlama!).",
            "Üst türe dönüşüm (upcasting) kendiliğinden; alt türe dönüşüm (downcasting) (FizikselUrun) u şeklinde açıkça yapılır. Nesne o türden değilse çalışırken ClassCastException fırlar!",
            "Kardeş türler (FizikselUrun → DijitalUrun) arasında dönüşüm HİÇ DERLENMEZ! Önce instanceof ile sına, sonra dönüştür.",
            "Soyut Sınıf (abstract class): new ile nesne oluşturulamaz. Soyut metodun gövdesi yoktur (; ile biter). Somut alt sınıf tüm soyut metotları yazmak zorundadır."
          ],
          trap: "Hocanın Vurgusu: 'Aşırı yükleme çalışırken, ezme derlemede seçilir' TAM TERSİDİR! Aşırı yükleme (overloading) DERLEMEDE, metot ezme (overriding) ÇALIŞIRKEN (JVM) seçilir.",
          code: `Urun u = new DijitalUrun("D-201", "Java e-kitap", 9000, 12);
u.kargoKurus(); // Derleyici Urun'de arar, JVM DijitalUrun'ünkini çalıştırır!
if (u instanceof FizikselUrun f) { // ClassCastException koruması
    System.out.println(f.agirlikGram());
}`
        },
        {
          id: "oop-h11",
          week: "Hafta 11",
          isFinal: true,
          title: "Arayüz (interface, implements) ve Soyut Sınıf ile Farkı",
          bullets: [
            "Arayüz (interface) bir sınıfın NE YAPABİLDİĞİNİ (yeteneğini / sözleşmesini) söyler; gövdesini implements eden sınıf yazar. Arayüzden new ile nesne oluşturulamaz.",
            "Arayüzde gövdesiz yazılan metotlar yazılmasa da örtük olarak public abstract'tır! Uygulayan sınıf public ve @Override ile yazmak zorundadır (public silinirse derlenmez!).",
            "Bir sınıf yalnız BİR sınıftan extends edebilir ama BİRDEN ÇOK arayüzü virgülle implements edebilir. İkisi birlikteyse SIRA: önce extends, sonra implements!",
            "Arayüz türüyle programlama (Program to an interface): List<Odeme> odemeler = new ArrayList<>(); — Kasa yalnız Odeme'yi bilir; yeni ödeme türü (QR) eklenince Kasa değişmez!",
            "Soyut Sınıf vs Arayüz: Soyut sınıf (extends, tek, örnek alanı ve kurucu VAR — 'ne olduğunu' söyler). Arayüz (implements, çoklu, örnek alanı ve kurucu YOK, yalnız sabit — 'ne yapabildiğini' söyler)."
          ],
          trap: "Hocanın Vurgusu: MagazaKarti'nın aynı imzada ode(int) metodu olsa bile 'implements Odeme' yazmıyorsa Odeme türüne atanamaz! (Java'da yapısal değil, isimli tür denetimi vardır.)",
          code: `public interface Odeme {
    boolean ode(long tutarKurus); // örtük public abstract
}
public class KartOdeme implements Odeme {
    @Override public boolean ode(long tutarKurus) { return tutarKurus > 0; }
}`
        },
        {
          id: "oop-h12",
          week: "Hafta 12",
          isFinal: true,
          title: "İstisnalar (Exceptions), Yığın İzi ve Metin Dosyası",
          bullets: [
            "İstisna (Exception) çalışırken fırlar; yakalanmazsa çağrı yığınında yukarı çıkar, main'den de çıkarsa JVM yığın izini (stack trace) basıp programı durdurur.",
            "try bloğunda fırlayan istisnayı türü tutan İLK catch yakalar (alt sınıf istisna üst sınıftan önce yazılmalıdır!). finally bloğu normal bitse de istisna çıksa da HER YOLDA çalışır.",
            "throw yeni istisna fırlatır; throws metodun bu denetlenen istisnayı çağırana bildireceğini söyler.",
            "Denetlenen (Checked — ör. IOException, özel YetersizStokIstisnasi extends Exception) derleyici tarafından yakalanması veya throws ile bildirilmesi ZORUNLU tutulur. Denetlenmeyen (Unchecked — RuntimeException: NullPointerException, IllegalArgumentException, NumberFormatException) önlenebilir programcı hatalarıdır.",
            "Dosya okuma/yazma: Path.of(...), Files.newBufferedReader / newBufferedWriter, readLine() dosya bitince null döner. try-with-resources (try (var r = ...)) dosyayı otomatik kapatır."
          ],
          trap: "Hocanın Vurgusu: 'Yığın izinin en üstündeki kendi satırım her zaman düzeltilecek satırdır' YANLIŞ! En üstteki satır istisnanın doğduğu yerdir; yanlış hesabı yapan bir alt 'at' satırı olabilir!",
          code: `try (BufferedReader br = Files.newBufferedReader(Path.of("katalog.txt"))) {
    String satir;
    while ((satir = br.readLine()) != null) {
        int adet = Integer.parseInt(satir.trim()); // NumberFormatException çıkabilir
    }
} catch (NumberFormatException | IOException e) {
    System.out.println("Hata: " + e.getMessage());
}`
        },
        {
          id: "oop-h13",
          week: "Hafta 13",
          isFinal: true,
          title: "HashMap, HashSet, Bütün-ya-da-Hiç Yükleme ve İşlem Sayısı",
          bullets: [
            "Map<String, Urun> kodaGore = new HashMap<>(); → her anahtarı tek değere bağlar (değerler tekrar edebilir, anahtar edemez).",
            "put(k, v) aynı anahtar varsa üzerine yazar! Tekil anahtar korunacaksa önce containsKey(k) ile kontrol edilir. get(k) anahtar yoksa null döndürür.",
            "Set<String> kodlar = new HashSet<>(); → aynı öğeyi iki kez tutmaz; add(x) öğe zaten varsa false döndürür (yinelenen tespiti için birebir!).",
            "split(\";\") ile dosya satırı bölünürken alan sayısı mutlaka denetlenir. Bütün ya da hiç (all-or-nothing) yükleme: dosyada tek satır bile bozuksa hiçbir ürün eklenmez, tüm hatalar raporlanır.",
            "İşlem Sayısı: Doğrusal aramada en kötü n karşılaştırma; iç içe ikili tekrar aramasında n(n-1)/2 karşılaştırma yapılır. HashMap hash değerinden doğrudan kovaya gider (ortalama sabit zaman)."
          ],
          trap: "Hocanın Vurgusu: 'HashMap hiç karşılaştırma yapmaz' ve 'Harita her aramayı hızlandırır' İKİSİ DE YANLIŞ! get() hash hesaplar ve kovada equals karşılaştırması yapar; ayrıca harita yalnız anahtara göre aramayı hızlandırır, ada/fiyata göre aramayı değil!",
          code: `Map<String, Urun> kodaGore = new HashMap<>();
if (!kodaGore.containsKey(u.kod())) {
    kodaGore.put(u.kod(), u); // Listedeki ile aynı nesne referansı!
}
Set<String> gorulen = new HashSet<>();
if (!gorulen.add(kod)) System.out.println("Yinelenen kod: " + kod);`
        },
        {
          id: "oop-h14",
          week: "Hafta 14",
          isFinal: true,
          title: "Kod Kokusu, DRY, Refaktör, Regresyon, SRP ve OCP",
          bullets: [
            "Kod Kokusu (Code Smell): Hata değildir, program doğru çalışır; ama okumayı ve değiştirmeyi zorlaştıran belirtidir (uzun metot, kod tekrarı, sihirli sayı, büyük sınıf).",
            "DRY (Don't Repeat Yourself): Her bilginin tek bir yeri vardır. Ancak aynı sayı (örn. 100000 kuruş indirim eşiği ile 100000 gram ağırlık sınırı) aynı bilgi DEĞİLDİR — ölçüt 'birlikte değişmek zorunda mı?' sorusudur.",
            "Refaktör (Refactoring): Dışarıdan görünen davranışı DEĞİŞTİRMEDEN iç yapıyı küçük adımlarla düzenlemektir. Yeni özellik eklemekle aynı adımda yapılmaz!",
            "Regresyon Denetimi: Değişiklik öncesi çıktı kaydedilir (> once.txt), küçük refaktör yapılır, tekrar çalıştırılır (> sonra.txt), fc ile fark kontrol edilir.",
            "SRP (Tek Sorumluluk İlkesi): Bir sınıfın değişmesi için tek bir nedeni olmalıdır. Ölçüt metot sayısı DEĞİL, değişme nedenidir!",
            "OCP (Açık-Kapalı İlkesi): Yeni tür/özellik eklerken yeni sınıf yazılır, onu kullanan sınıf (Kasa, SiparisOzeti) değişmez. Ancak nesneyi kuran/seçen ana yer (main/menü) yine değişir!"
          ],
          trap: "Hocanın İki Favori Tuzağı: (1) 'SRP her sınıfta tek metot olması demektir' YANLIŞ! (2) 'OCP'ye uyan programda yeni özellik eklenirken hiçbir dosya değişmez' YANLIŞ — nesneyi seçen/kuran yer değişir!",
          code: `// Sihirli sayı -> adlandırılmış sabit (DRY + okunabilirlik)
private static final int EN_COK_ADET = 1000;
private static final long INDIRIM_ESIGI_KURUS = 100_000L;`
        },
        {
          id: "oop-h1-7",
          week: "Hafta 1–7 (Vize Özeti)",
          isFinal: false,
          title: "Java Temelleri, Stack/Heap, Kapsülleme ve static/final",
          bullets: [
            "javac dosya adı alır (.java), java sınıf adı alır (uzantısız). Para daima kuruş ve long tutulur (int taşması sessizdir; (long) fiyat * adet).",
            "nextInt() satır sonunu bırakır; ardından nextLine() gelecekse boş bir nextLine() gerekir. Metin içerik karşılaştırması equals() ile yapılır (== referans karşılaştırır).",
            "Java her zaman DEĞERLE aktarır (pass-by-value): dizide elemanı değiştirmek (a[0]=5) dışarıyı etkiler ama parametreye yeni dizi atamak (a = new int[4]) dışarıyı ETKİLEMEZ.",
            "Kapsülleme: Sadece private + get/set kapsülleme DEĞİLDİR; değişmez koşulu (invariant) kurucuda ve her metotta korumak kapsüllemedir. final referans başka nesneye yöneltilemez ama içindeki alanlar metotla değişebilir."
          ],
          trap: "switch içindeki break yalnız switch'i bitirir, dışındaki while döngüsünü bitirmez! İç içe döngüdeki break de yalnız iç döngüyü bitirir.",
          code: `// Gelişmiş for kopya verir:
for (int s : stoklar) { s = 0; } // DİZİYİ DEĞİŞTİRMEZ!
// static metotta this yoktur -> örnek üyesine nesnesiz erişilemez.`
        }
      ],
      practices: [
        {
          id: "oop-p1",
          week: "Hafta 9",
          isFinal: true,
          difficulty: "Kolay → Orta",
          title: "Kalıtım, super(...) Kurucu Zinciri ve @Override",
          workedPrompt: "Urun(String kod, long fiyatKurus) kurucusuna sahip üst sınıftan türeyen DijitalUrun sınıfı dosyaBoyutuMb alanı ekliyor ve kargoKurus() metodunu 0 döndürecek şekilde eziyor. Kodu yazınız.",
          workedSteps: [
            "Urun'de parametresiz kurucu olmadığı için alt sınıf kurucusu ilk satırda super(kod, fiyatKurus) çağırmak ZORUNDADIR.",
            "Kendi kuralını (dosyaBoyutuMb <= 0 ise hata) super'dan sonra denetler.",
            "kargoKurus() metodunun başına @Override ve public yazılır."
          ],
          workedCode: `public class DijitalUrun extends Urun {
    private final int dosyaBoyutuMb;
    public DijitalUrun(String kod, long fiyatKurus, int mb) {
        super(kod, fiyatKurus);
        if (mb <= 0) throw new IllegalArgumentException("Boyut pozitif olmalı");
        this.dosyaBoyutuMb = mb;
    }
    @Override public long kargoKurus() { return 0; }
}`,
          unsolvedPrompt: "Şimdi sen bul: Bir öğrenci Urun sınıfında @Override String toString() { return kod; } yazdı ve derleyici hata verdi. Hatanın sebebi nedir? Ayrıca alt sınıf kurucusunda if (mb <= 0) kontrolünü super(...) satırından ÖNCE yazsa ne olur?",
          unsolvedSolution: "1) Object.toString() public'tir; ezen metot erişimi daraltamaz (paket erişimli bırakılmış). Başında public olmalıdır.\n2) JDK 21'de super(...) kurucunun İLK deyimi olmalıdır; öncesinde ifade varsa 'call to super must be first statement in constructor' derleme hatası verir."
        },
        {
          id: "oop-p2",
          week: "Hafta 10",
          isFinal: true,
          difficulty: "Orta → Zor",
          title: "Dinamik Bağlama ve ClassCastException Tahmini",
          workedPrompt: "Aşağıdaki 4 satırdan hangileri derlenir, hangileri çalışırken hata verir?\nUrun u = new DijitalUrun(\"D-1\", 5000, 10);\n1) u.kargoKurus();\n2) u.dosyaBoyutuMb();\n3) FizikselUrun f = (FizikselUrun) u;\n4) DijitalUrun d = (DijitalUrun) new FizikselUrun(...);",
          workedSteps: [
            "1) Derlenir ve çalışır: Derleyici Urun'de kargoKurus()'u bulur, JVM DijitalUrun gövdesini çalıştırır (0).",
            "2) DERLENMEZ: Derleyici değişkenin bildirilen türüne (Urun) bakar; Urun'de dosyaBoyutuMb() yoktur.",
            "3) Derlenir, ÇALIŞIRKEN ClassCastException verir: Urun'den FizikselUrun'e dönüşüm söz diziminde geçerli ama nesne aslında DijitalUrun.",
            "4) HİÇ DERLENMEZ: İki kardeş sınıf arasında doğrudan dönüşüm imkânsızdır."
          ],
          workedCode: `// Güvenli dönüşüm:
if (u instanceof DijitalUrun d) {
    System.out.println(d.dosyaBoyutuMb());
}`,
          unsolvedPrompt: "Şimdi sen çöz: Bir ArrayList<Urun> içinde 2 FizikselUrun (kargo 30 TL ve 50 TL) ve 1 DijitalUrun (kargo 0 TL) var. for (Urun u : liste) toplam += u.kargoKurus(); döngüsünde neden instanceof kullanmaya gerek yoktur? Çıktı nedir?",
          unsolvedSolution: "kargoKurus() tüm ürün türlerinin ortak davranışıdır ve Urun sınıfında tanımlıdır; dinamik bağlama sayesinde JVM her nesnenin kendi kargoKurus() metodunu çağırır. Yeni ürün türü eklense de döngü değişmez (OCP!). Toplam: 80 TL."
        },
        {
          id: "oop-p3",
          week: "Hafta 11",
          isFinal: true,
          difficulty: "Orta",
          title: "Soyut Sınıf mı, Arayüz (interface) mü?",
          workedPrompt: "Senaryo A: FizikselUrun ve DijitalUrun ortak kod, ad, fiyat alanlarını ve ortak kurucu doğrulamasını paylaşıyor. Senaryo B: KartOdeme, NakitOdeme, QrOdeme ortak alan taşımıyor ama hepsi ode(long) yapabiliyor. Hangisine ne seçilir?",
          workedSteps: [
            "Senaryo A: Ortak durum (alanlar) ve ortak kurucu var → Soyut Sınıf (abstract class Urun).",
            "Senaryo B: Ortak alan yok, ortak yetenek/sözleşme var → Arayüz (interface Odeme).",
            "Ek not: Bir sınıf hem extends Urun hem implements Indirimli, GarantiAlabilir yazabilir (önce extends, sonra implements)."
          ],
          workedCode: `public class GarantiliCihaz extends FizikselUrun implements GarantiAlabilir { ... }`,
          unsolvedPrompt: "Şimdi sen çöz: Aşağıdaki 3 satırda derleyici ne hata verir?\n1) List<String> a = new List<>();\n2) public class Nakit implements Odeme { void ode(int t) {} }\n3) public class X implements Urun extends Odeme {}",
          unsolvedSolution: "1) List bir arayüzdür: 'List is abstract; cannot be instantiated' (new ArrayList<>() olmalı).\n2) Arayüz metodu örtük public'tir; public yazılmadığı için erişim daraltma hatası verir.\n3) Önce extends sonra implements yazılır, ayrıca sınıf extends, arayüz implements alır."
        },
        {
          id: "oop-p4",
          week: "Hafta 12",
          isFinal: true,
          difficulty: "Orta",
          title: "try / catch / finally Akışı ve Yığın İzi Okuma",
          workedPrompt: "String s = \"12a\"; try { System.out.print(\"A\"); int x = Integer.parseInt(s); System.out.print(\"B\"); } catch (NumberFormatException e) { System.out.print(\"C\"); } finally { System.out.print(\"D\"); } Çıktı nedir?",
          workedSteps: [
            "'A' yazılır.",
            "Integer.parseInt(\"12a\") NumberFormatException fırlatır → 'B' ATLANIR.",
            "catch yakalar → 'C' yazılır.",
            "finally her yolda çalışır → 'D' yazılır. Çıktı: ACD."
          ],
          workedCode: `// Özel denetlenen istisna:
public class YetersizStokIstisnasi extends Exception {
    public YetersizStokIstisnasi(String mesaj) { super(mesaj); }
}`,
          unsolvedPrompt: "Şimdi sen çöz: Bir try bloğunda catch (Exception e) bloğunu catch (NumberFormatException e) bloğunun ÜSTÜNE yazarsak ne olur? Ve dosya okurken BufferedReader'ı neden try-with-resources ile açarız?",
          unsolvedSolution: "1) Derleme hatası verir ('exception NumberFormatException has already been caught') çünkü üst sınıf Exception alt türü zaten yakalar; dar tür her zaman üste yazılır.\n2) try-with-resources blok normal bitse de istisna çıksa da kaynağın close() metodunu otomatik çağırır."
        },
        {
          id: "oop-p5",
          week: "Hafta 13–14",
          isFinal: true,
          difficulty: "Orta",
          title: "HashMap, HashSet ve DRY/SRP Analizi",
          workedPrompt: "Map<String, Integer> m = new HashMap<>(); m.put(\"A\", 10); m.put(\"A\", 25); Set<String> s = new HashSet<>(); boolean b1 = s.add(\"X\"); boolean b2 = s.add(\"X\"); Değerler nedir?",
          workedSteps: [
            "m.put(\"A\", 25) eski 10 değerinin üzerine yazar → m.get(\"A\") = 25, m.size() = 1.",
            "m.get(\"Y\") → null döner (hata vermez).",
            "s.add(\"X\") ilkinde true, ikincide kümede zaten olduğu için false döndürür → b1=true, b2=false, s.size()=1."
          ],
          workedCode: `// Tekil anahtar güvencesi:
if (m.containsKey(kod)) throw new IllegalArgumentException("Yinelenen kod");`,
          unsolvedPrompt: "Şimdi sen çöz: Bir sınıfta hem dosya okuma (CSV parse) hem sepet toplamı hesaplama hem konsola rapor yazdırma metotları var. Hangi SOLID ilkesi çiğneniyor ve neden 'her metodu ayrı sınıfa bölmek' de yanlış olur?",
          unsolvedSolution: "SRP (Tek Sorumluluk İlkesi) çiğneniyor: dosyanın biçimi değişince de, vergi kuralı değişince de, çıktı biçimi değişince de aynı sınıf değişiyor (3 farklı değişme nedeni!). Ancak her metodu ayrı sınıfa koymak da yanlıştır; çünkü SRP ölçütü metot sayısı değil, değişme nedenidir (örn. Raf'ın 5 metodu aynı stok kuralıyla değiştiği için tek sınıfta kalır)."
        }
      ],
      traps: [
        { id: "oop-t1", week: "H8", isFinal: true, statement: "Java'da ilkel türlerle ArrayList<int> listesi oluşturulabilir.", isTrue: false, reason: "Yanlış! ArrayList yalnız referans türleri tutar; int yerine sarmalayıcı tür olan Integer (ArrayList<Integer>) yazılmalıdır." },
        { id: "oop-t2", week: "H9", isFinal: true, statement: "Üst sınıfın kurucuları alt sınıfa otomatik olarak kalıtılır.", isTrue: false, reason: "Yanlış! Kurucular kalıtılmaz; alt sınıf kendi kurucusunu yazar ve ilk deyimde super(...) ile üst sınıf kurucusunu çağırır." },
        { id: "oop-t3", week: "H9", isFinal: true, statement: "equals() metodunu ezmeden klavye.equals(ikinci) çağırmak aynı bilgili iki nesne için true verir.", isTrue: false, reason: "Yanlış! Object sınıfındaki varsayılan equals() == gibi kimlik (referans) karşılaştırır; farklı iki new nesnesi için false döner." },
        { id: "oop-t4", week: "H10", isFinal: true, statement: "Java'da aşırı yükleme (overloading) çalışırken, metot ezme (overriding) derleme zamanında seçilir.", isTrue: false, reason: "Yanlış, tam tersi! Aşırı yükleme DERLEMEDE (imza/parametre türüne göre), ezme ÇALIŞIRKEN (JVM dinamik bağlama ile) seçilir." },
        { id: "oop-t5", week: "H11", isFinal: true, statement: "Bir sınıf aynı ode(int) metoduna sahipse, 'implements Odeme' yazmasa da Odeme türüne atanabilir.", isTrue: false, reason: "Yanlış! Java'da arayüz türüne yalnız o arayüzü açıkça implements eden (veya üst sınıfı eden) sınıf atanabilir." },
        { id: "oop-t6", week: "H12", isFinal: true, statement: "Yığın izinin (stack trace) en üstündeki kendi satırımız her zaman hatanın düzeltileceği satırdır.", isTrue: false, reason: "Yanlış! En üstteki satır istisnanın doğduğu yerdir; hatalı değeri hesaplayıp gönderen bir alt 'at' satırı olabilir." },
        { id: "oop-t7", week: "H13", isFinal: true, statement: "HashMap.get() çağrısı hiç karşılaştırma yapmadan değeri bulur ve her türlü aramayı hızlandırır.", isTrue: false, reason: "Yanlış! get() hash hesaplar ve kovadaki kayıtlarla karşılaştırma yapar; ayrıca yalnız anahtara göre aramayı hızlandırır." },
        { id: "oop-t8", week: "H14", isFinal: true, statement: "Sepet.java'daki 100000 (indirim eşiği kuruş) ile Menu.java'daki 100000 (ağırlık sınırı gram) DRY gereği tek sabite bağlanmalıdır.", isTrue: false, reason: "Yanlış! Görünüş aynı ama bilgi farklıdır; biri değişince öteki değişmez. Ortak sabite bağlamak yanlış bağımlılık yaratır." },
        { id: "oop-t9", week: "H14", isFinal: true, statement: "SRP (Tek Sorumluluk İlkesi), her sınıfta yalnızca bir tek metot bulunması demektir.", isTrue: false, reason: "Yanlış! SRP'nin ölçütü metot sayısı değil, değişme nedenidir. Aynı nedenle değişen 5 metot tek sınıfta kalır." },
        { id: "oop-t10", week: "H14", isFinal: true, statement: "OCP (Açık-Kapalı İlkesi) uygulanan bir programda yeni bir özellik eklenirken hiçbir dosya değişmez.", isTrue: false, reason: "Yanlış! Kullanan sınıflar (Kasa, SiparisOzeti) değişmez ama hangi yeni nesnenin kurulacağına karar veren başlangıç/menü kodu yine değişir." }
      ],
      quizzes: [
        { id: "oop-q1", week: "H8", isFinal: true, q: "UML sınıf diyagramında Bileşim (Composition — parça ömrü bütüne bağlı) hangi işaretle gösterilir?", opts: ["Kesik çizgili ok", "Bütün ucunda dolu elmas", "Parça ucunda içi boş üçgen", "Çift yönlü ok"], ans: 1, exp: "Bileşimde dolu elmas bütüne çizilir; kodda işareti new işleminin bütünün içinde yapılmasıdır." },
        { id: "oop-q2", week: "H9", isFinal: true, q: "Bir alt sınıfta @Override String toString() { ... } yazıldığında derleyici neden hata verir?", opts: ["toString Object'te yoktur", "@Override yalnız arayüzlerde kullanılır", "Object.toString() public olduğu için erişim daraltılamaz", "String döndüremez"], ans: 2, exp: "Ezen metot üst sınıftaki erişim düzeyini daraltamaz; toString() mutlaka public olmalıdır." },
        { id: "oop-q3", week: "H10", isFinal: true, q: "Urun u = new FizikselUrun(...); satırında derleme zamanı ve çalışma zamanı türleri sırasıyla nedir?", opts: ["FizikselUrun / Urun", "Urun / FizikselUrun", "İkisi de Urun", "İkisi de Object"], ans: 1, exp: "Derleme zamanı türü değişkenin bildirildiği tür (Urun), çalışma zamanı türü new ile üretilen nesnenin gerçek sınıfıdır (FizikselUrun)." },
        { id: "oop-q4", week: "H10", isFinal: true, q: "Urun u = new DijitalUrun(...); ardından FizikselUrun f = (FizikselUrun) u; satırı ne yapar?", opts: ["Derlenmez", "Sorunsuz çalışır", "Çalışırken ClassCastException fırlatır", "f null olur"], ans: 2, exp: "Derleyici Urun'den alt türe dönüşüme izin verir ama çalışırken gerçek nesne DijitalUrun olduğu için ClassCastException oluşur." },
        { id: "oop-q5", week: "H11", isFinal: true, q: "Aşağıdakilerden hangisi Soyut Sınıf (abstract class) ile Arayüz (interface) arasındaki doğru bir farktır?", opts: ["Arayüzden new ile nesne oluşturulabilir", "Bir sınıf birden çok soyut sınıftan extends edebilir", "Soyut sınıfın örnek alanları ve kurucusu olabilir, arayüzün olamaz", "Arayüz metotları varsayılan olarak private'tır"], ans: 2, exp: "İkisinden de new ile nesne oluşturulamaz. Soyut sınıf örnek alanı ve kurucu taşır (tek extends); arayüz yalnızca sabit taşır (çoklu implements) ve gövdesiz metotları örtük public abstract'tır." },
        { id: "oop-q6", week: "H11", isFinal: true, q: "Bir sınıf hem bir üst sınıftan türeyip hem iki arayüzü uygulayacaksa doğru yazım hangisidir?", opts: ["class A implements X, Y extends B", "class A extends B implements X, Y", "class A extends B, X, Y", "class A implements B extends X"], ans: 1, exp: "Her zaman önce tek sınıf için extends, sonra virgülle arayüzler için implements yazılır." },
        { id: "oop-q7", week: "H12", isFinal: true, q: "try bloğunda istisna oluşmasa bile çalışması garanti edilen blok hangisidir?", opts: ["catch", "throws", "finally", "else"], ans: 2, exp: "finally bloğu istisna olsa da olmasa da her yolda çalışır." },
        { id: "oop-q8", week: "H12", isFinal: true, q: "Integer.parseInt(\"7a90\") çağrısı hangi istisnayı fırlatır?", opts: ["NullPointerException", "IOException", "NumberFormatException", "IndexOutOfBoundsException"], ans: 2, exp: "Sayıya çevrilemeyen metinlerde parseInt / parseLong NumberFormatException (unchecked) fırlatır." },
        { id: "oop-q9", week: "H13", isFinal: true, q: "HashMap'te zaten var olan bir anahtarla tekrar put(anahtar, yeniDeger) çağrılırsa ne olur?", opts: ["Hata fırlatır", "Eski değerin üzerine yeni değer yazılır", "Aynı anahtardan iki kayıt oluşur", "Çağrı yok sayılır"], ans: 1, exp: "put mevcut anahtarda eski değeri sessizce ezer; tekil koruma için önce containsKey() kontrol edilir." },
        { id: "oop-q10", week: "H13", isFinal: true, q: "HashSet'te zaten bulunan bir öğe için set.add(oge) ne döndürür?", opts: ["true", "false", "null", "Exception fırlatır"], ans: 1, exp: "HashSet aynı öğeyi iki kez tutmaz ve ekleme gerçekleşmediğinde false döndürür." },
        { id: "oop-q11", week: "H14", isFinal: true, q: "Refaktör (refactoring) için aşağıdakilerden hangisi DOĞRUDUR?", opts: ["Dış davranışı değiştirip yeni özellik eklemektir", "Programın dışarıdan görünen davranışını değiştirmeden iç yapıyı düzenlemektir", "Sadece derleme hatalarını gidermektir", "Tüm metotları static yapmaktır"], ans: 1, exp: "Refaktör davranışı korur (regresyon denetimiyle once.txt == sonra.txt doğrulanır); yeni davranış ayrı adımda eklenir." },
        { id: "oop-q12", week: "H6", isFinal: false, q: "for (int x : dizi) { x = 0; } döngüsü bittiğinde dizinin elemanları ne olur?", opts: ["Hepsi 0 olur", "Yalnız ilki 0 olur", "Hiçbiri değişmez", "Derleme hatası verir"], ans: 2, exp: "Gelişmiş for elemanın kopyasını verir; dizi elemanını değiştirmek için sayaçlı for (dizi[i] = 0) gerekir." }
      ],
      flashcards: [
        { id: "oop-f1", week: "H8", isFinal: true, front: "İlişkilendirme (Association) ile Bileşim (Composition) farkı?", back: "İlişkilendirmede nesne dışarıda oluşur ve parametreyle gelir; bileşimde parça bütünün içinde new ile oluşturulur ve ömrü bütüne bağlıdır." },
        { id: "oop-f2", week: "H9", isFinal: true, front: "super(...) ile super.metot() farkı?", back: "super(...) kurucunun ilk satırında üst sınıfın kurucusunu çağırır; super.metot() ezilmiş bir metodun üst sınıftaki gövdesini çağırır." },
        { id: "oop-f3", week: "H10", isFinal: true, front: "Dinamik bağlama (Dynamic Binding) nedir?", back: "Derleyici metodu değişkenin bildirilen türünde arar; çalışma anında JVM nesnenin gerçek sınıfından yukarı ilk gövdeyi çalıştırır." },
        { id: "oop-f4", week: "H10", isFinal: true, front: "ClassCastException ne zaman oluşur?", back: "Üst tür referansını gerçekte o türden olmayan bir alt türe (AltTur) dönüştürmeye çalışınca çalışırken fırlar. instanceof ile önlenir." },
        { id: "oop-f5", week: "H11", isFinal: true, front: "Arayüzdeki gövdesiz metotların örtük belirleyicileri nelerdir?", back: "Yazılmasa da her zaman public abstract'tır. Uygulayan sınıf public yazmak zorundadır." },
        { id: "oop-f6", week: "H12", isFinal: true, front: "throw ile throws farkı?", back: "throw metodun içinde bir istisna nesnesini fiilen fırlatır; throws metodun imzasında hangi denetlenen istisnayı fırlatabileceğini bildirir." },
        { id: "oop-f7", week: "H12", isFinal: true, front: "Checked (Denetlenen) vs Unchecked istisna?", back: "Checked (IOException vb.) derleyici tarafından yakalanması/bildirilmesi zorunlu dış/karşılanabilir başarısızlıktır; Unchecked (RuntimeException) önlenebilir programcı hatasıdır." },
        { id: "oop-f8", week: "H13", isFinal: true, front: "Doğrusal arama vs iç içe tekrar araması işlem sayısı?", back: "Doğrusal arama en kötü n karşılaştırma; iç içe ikili karşılaştırma n(n-1)/2 karşılaştırma. HashMap hash ile kovaya doğrudan gider." },
        { id: "oop-f9", week: "H14", isFinal: true, front: "SRP (Tek Sorumluluk İlkesi) ölçütü nedir?", back: "Metot sayısı değil, 'değişme nedeni'dir. Bir sınıfın değişmesi için tek bir nedeni olmalıdır." },
        { id: "oop-f10", week: "H14", isFinal: true, front: "Regresyon denetimi nasıl yapılır?", back: "Refaktör öncesi çıktı kaydedilir (> once.txt), küçük düzenleme sonrası tekrar alınır (> sonra.txt), fc ile fark olmadığı doğrulanır." }
      ]
    },

    {
      id: "vt1",
      code: "BLG-2101",
      name: "Veri Tabanı I (SQL)",
      shortName: "VT I (MySQL & SQL)",
      color: "#34d399",
      examDate: "31 Aralık 2026 · 11:00 · LAB 3",
      ects: 4,
      midterm: 60,
      targetText: "Final: 31.12.2026 11:00 · 1NF→2NF→3NF Normalizasyon + Canlı SQL Lab",
      strategy: "🔥 25.12 FİNAL KAPSAMI: Baştan sona (vize öncesi dahil), klasik ağırlıklı! Kesin odak: Chen ER (Metin ↔ Diyagram), Hafta 7 Normalizasyon (1NF→2NF→3NF), Uzun SQL (DML, DDL, JOIN, CASE, Alt Sorgu) ve 'Verilen tablolara göre sorgu çıktısı ne olur?' soruları. NOT: GROUP BY / HAVING bu dönem MUAF (2. dönemde çıkacak)!",
      notes: [
        {
          id: "vt-h10",
          week: "Hafta 10",
          isFinal: true,
          title: "Veri Değiştirme (DML: INSERT, UPDATE, DELETE) ve Kısıt Hataları",
          bullets: [
            "INSERT INTO tablo (sütunlar) VALUES (...): liste dışı sütun NULL (veya default) olur. Ekleme sırası: ÖNCE ana tablo, SONRA çocuk tablo (tersi → ERROR 1452).",
            "'NULL' tek tırnakla yazılırsa boş değer değil 4 harfli METİNDİR! IS NULL onu bulmaz, = 'NULL' bulur. Boş değer tırnaksız NULL yazılır.",
            "UPDATE ... SET s1 = v1, s2 = v2 WHERE ...: sütunlar VİRGÜL ile ayrılır (AND yazılmaz!). WHERE unutulursa TÜM TABLO değişir! Yanlış id yazınca hata değil '0 rows affected' döner — her komuttan sonra satır sayısını oku.",
            "Tarih tırnaksız 2026-11-16 yazılırsa MySQL çıkarma yapar (2026 - 11 - 16 = 1999 → ERROR 1292)!",
            "KRİTİK MYSQL HATA KODLARI: 1062 (Duplicate PK/UNIQUE) · 1452 (FK çocuk eklemede ana yok) · 1451 (FK çocuk varken ana silinemez) · 1048 (açık NULL → NOT NULL ihlali) · 1364 (default yok) · 3819 (CHECK ihlali) · 1406 (uzunluk) · 1264 (aralık) · 1366 (tür) · 1292 (tarih)."
          ],
          trap: "Hocanın Vurgusu: 'Sunucu bir değişikliği kabul ettiyse veri tüm kurallara uygundur' YANLIŞ! Sunucu yalnız şemadaki kısıtları denetler; 'bir kopya aynı anda en çok bir açık ödünçte' gibi genel kısıtları bilmez!",
          code: `-- Doğru UPDATE (virgül + tek tırnaklı tarih + WHERE)
UPDATE odunc
SET iade_tarihi = '2026-11-16'
WHERE odunc_id = 5;`
        },
        {
          id: "vt-h11",
          week: "Hafta 11",
          isFinal: true,
          title: "Veri Tanımlama (DDL: CREATE, ALTER, DROP) ve ON DELETE",
          bullets: [
            "Veri türü seçim kuralları: en küçük yeten tam sayı (INT/SMALLINT/TINYINT); para KESİNLİKLE DECIMAL(p,s) (FLOAT yuvarlama hatası yapar!); sabit kod/etiket CHAR(n), değişen metin VARCHAR(n).",
            "Telefon, ISBN, TC gibi başında 0 olabilen ve aritmetik yapılmayan rakam etiketleri INT/BIGINT değil CHAR/VARCHAR tutulur! (BIGINT baştaki 0'ı siler, INT taşar: 1264).",
            "CHECK kısıtı NULL değeri REDDETMEZ! Çünkü NULL ile karşılaştırma UNKNOWN döner ve CHECK yalnız FALSE'u reddeder. Zorunluluğu NOT NULL söyler.",
            "ON DELETE davranışları: RESTRICT/NO ACTION (çocuk varsa silmeyi engelle → 1451), CASCADE (çocukları da sil), SET NULL (çocuğun FK'sını NULL yap — sütun boş kalabilmeli!).",
            "CASCADE seçilmiş olsa bile, zincirin bir halkasında başka bir tablo engellemeye (RESTRICT) takılırsa tüm silme komutu bütünüyle geri alınır!"
          ],
          trap: "Hocanın Vurgusu: 'TINYINT not 0–100 kuralını korur' YANLIŞ! TINYINT 120'yi de tutar; tür teknik sınırdır, iş kuralını CHECK (notu BETWEEN 0 AND 100) korur.",
          code: `CREATE TABLE kopya (
  kitap_id INT NOT NULL,
  kopya_no TINYINT NOT NULL,
  raf VARCHAR(10) NOT NULL,
  CONSTRAINT pk_kopya PRIMARY KEY (kitap_id, kopya_no),
  CONSTRAINT ck_kopya_no CHECK (kopya_no > 0),
  CONSTRAINT fk_kopya_kitap FOREIGN KEY (kitap_id)
    REFERENCES kitap(kitap_id) ON DELETE CASCADE
);`
        },
        {
          id: "vt-h12",
          week: "Hafta 12",
          isFinal: true,
          title: "Birleştirmeler (INNER, LEFT, RIGHT, SELF, NATURAL JOIN)",
          bullets: [
            "INNER JOIN yalnız ON koşulunda eşi olan satırları getirir; eşi olmayan düşer. ON unutulursa hata vermez, m × n satırlık Kartezyen Çarpım (CROSS JOIN) üretir!",
            "Ortak sütun adı nitelenmezse ERROR 1052 (ambiguous). Tabloya takma ad (odunc o) verilince eski adla (odunc.odunc_id) artık anılamaz (ERROR 1054)!",
            "M:N ilişkide (kitap ↔ yazar) ara tablo (kitap_yazar) ATLANAMAZ; 2 yazarlı kitap sonuçta 2 satır olarak gelir.",
            "LEFT JOIN soldaki tablonun tüm satırlarını korur (eşi yoksa sağ taraf NULL gelir). RIGHT JOIN sağdakini korur. SELF JOIN aynı tabloyu farklı takma adlarla (k1, k2) kendine bağlar (ör. onceki_kitap_id).",
            "NATURAL JOIN aynı adlı tüm sütunlarda otomatik eşitler; USING (uye_id) ortak sütunu açıkça yazar (sonuçta ortak sütun tek kez görünür).",
            "KRİTİK TUZAK: LEFT JOIN sonrası gelen ikinci bir INNER JOIN (NULL sütuna bağlanıyorsa) veya WHERE k.yayin_yili > 2018 filtresi, LEFT JOIN'in koruduğu NULL satırları DÜŞÜRÜR!"
          ],
          trap: "Hocanın Vurgusu: 'LEFT JOIN yazdım, yayınevi başına 2018 sonrası kitap sayısında koşulu WHERE'e de ON'a da yazsam aynı olur' YANLIŞ! WHERE NULL satırları eler (0 kitaplı yayınevi kaybolur); koşul ON içine yazılmalıdır!",
          code: `-- 0 kitaplı yayınevini kaybetmeden 2018 sonrası kitap sayısı:
SELECT y.yayinevi_adi, COUNT(k.kitap_id) AS kitap_sayisi
FROM yayinevi y
LEFT JOIN kitap k
  ON k.yayinevi_id = y.yayinevi_id AND k.yayin_yili > 2018
GROUP BY y.yayinevi_id, y.yayinevi_adi;`
        },
        {
          id: "vt-h13",
          week: "Hafta 13",
          isFinal: true,
          title: "Toplama Fonksiyonları, GROUP BY, HAVING ve Yürütme Sırası",
          bullets: [
            "5 Toplama Fonksiyonu: COUNT(*) (tüm satırlar), COUNT(sütun) (NULL olmayanlar), COUNT(DISTINCT sütun), SUM, AVG, MIN, MAX. Parantez ada bitişik yazılır (COUNT (*) → 1064!).",
            "NULL değerler SUM/AVG/MIN/MAX/COUNT(sütun) hesabında ATLANIR! (8 kitaptan 1'inin sayfası NULL ise AVG 7'ye böler). Hiç satır yoksa COUNT 0, diğerleri NULL döner.",
            "SELECT'teki her sütun YA GROUP BY'da yazılı olmalıdır YA DA bir toplama fonksiyonunun içinde olmalıdır! Yoksa MySQL 8.4 ERROR 1140 fırlatır (SELECT baslik, COUNT(*) FROM kitap → 1140!).",
            "WHERE satırları gruplamadan ÖNCE süzer (içinde COUNT/SUM yazılamaz → ERROR 1111!). HAVING grupları gruplamadan SONRA süzer (içinde yalnız GROUP BY sütunları ve toplama fonksiyonları olabilir).",
            "TAM SQL YÜRÜTME SIRASI (EZBERLE!): 1) FROM/JOIN → 2) WHERE → 3) GROUP BY → 4) HAVING → 5) SELECT → 6) ORDER BY → 7) LIMIT. (Bu yüzden SELECT'teki takma ad WHERE'de kullanılamaz, ORDER BY'da kullanılabilir!)"
          ],
          trap: "Hocanın Vurgusu: LEFT JOIN ile boş grubu sayarken COUNT(*) yazarsan 0 kitaplı yayınevini 1 sayar (NULL satırı sayar)! Doğrusu COUNT(k.kitap_id) yazmaktır.",
          code: `-- Açık ödüncü (iade NULL) en az 2 olan üyeler:
SELECT uye_id, COUNT(*) AS acik_odunc
FROM odunc
WHERE iade_tarihi IS NULL     -- Satır filtresi (gruplamadan önce)
GROUP BY uye_id
HAVING COUNT(*) >= 2          -- Grup filtresi (gruplamadan sonra)
ORDER BY acik_odunc DESC;`
        },
        {
          id: "vt-h14",
          week: "Hafta 14",
          isFinal: true,
          title: "Alt Sorgular, Küme İşlemleri, Görünüm (VIEW) ve Yetkilendirme",
          bullets: [
            "Skaler alt sorgu: Tek satır, tek sütun döndürür (birden fazla satır → ERROR 1242; birden fazla sütun → ERROR 1241; hiç satır yoksa NULL).",
            "NOT IN vs NOT EXISTS KRİTİK FARK: Alt sorgunun döndürdüğü listede tek bir NULL bile varsa NOT IN her satırda UNKNOWN üretir ve BOŞ SONUÇ döner! NOT EXISTS ise NULL'dan etkilenmez ve doğru çalışır!",
            "Küme işlemleri: UNION (birleşim, tekrarı eler — UNION ALL tekrarlı), INTERSECT (kesişim — 'hem Eylül'de hem Ekim'de' sorusu!), EXCEPT (fark). Aynı satırda iki tarih olamayacağı için WHERE ay=9 AND ay=10 boş döner, INTERSECT gerekir.",
            "Görünüm (VIEW): Veriyi kopyalamayan adlandırılmış bir SELECT sorgusudur. Güncellenebilir basit görünümde değişiklik taban tabloyu değiştirir; JOIN içeren görünümde DELETE (ERROR 1395) veya INSERT (ERROR 1423) reddedilir.",
            "Yetkilendirme: GRANT SELECT, INSERT ON vt.tablo TO 'gorevli'@'localhost'; · REVOKE ... FROM ...; · SHOW GRANTS FOR ...; (En az yetki ilkesi)."
          ],
          trap: "Hocanın Vurgusu: 'NOT IN (SELECT...) ile NOT EXISTS (SELECT...) her zaman aynı sonucu verir' YANLIŞTIR! İç sorgu NULL döndürebiliyorsa NOT IN tamamen boş sonuç verir!",
          code: `-- Hiç ödünç almamış üyeler (NULL güvenli: NOT EXISTS)
SELECT u.uye_id, u.ad
FROM uye u
WHERE NOT EXISTS (
  SELECT 1 FROM odunc o WHERE o.uye_id = u.uye_id
);`
        },
        {
          id: "vt-h7-9",
          week: "Hafta 7–9 (Kritik Temeller)",
          isFinal: false,
          title: "Normalizasyon (1NF/2NF/3NF), Tarih, LIKE, NULL ve Üç Değerli Mantık",
          bullets: [
            "1NF: atomik hücre (tekrarı azaltmaz, yalnız hücreyi düzeltir!). 2NF: 1NF + kısmi bağımlılık yok (tek sütunlu anahtarlı 1NF otomatik 2NF'dir ama 3NF garantili değildir!). 3NF: 2NF + geçişli bağımlılık yok.",
            "SELECT baslik yayin_yili FROM kitap (virgül unutuldu!) → Hata VERMEZ, yayin_yili başlığın takma adı olur!",
            "LIKE jokerleri: % (0 veya çok karakter), _ (tam 1 karakter). WHERE baslik = 'Kuzey%' jokeri tanımaz, boş döner!",
            "WHERE iade_tarihi = NULL her satırda UNKNOWN verir (sonuç boş)! Doğrusu IS NULL / IS NOT NULL. Tarihe sayı eklenmez (odunc_tarihi + 14 YANLIŞ!) → DATE_ADD ve DATEDIFF kullanılır."
          ],
          trap: "ORDER BY yazılmamışsa sonucun sırası asla garanti değildir. Ayrıca LIMIT tek başına 'en iyi n' değil, sadece ilk n satırı verir; sırayı ORDER BY belirler.",
          code: `-- Doğru tarih ve NULL kullanımı:
SELECT odunc_id, DATE_ADD(odunc_tarihi, INTERVAL 14 DAY) AS son_gun
FROM odunc
WHERE iade_tarihi IS NULL;`
        },
        {
          id: "vt-err",
          week: "Hızlı Referans",
          isFinal: true,
          title: "MySQL Sınavda En Çok Sorulan Hata Kodları Rehberi",
          bullets: [
            "1054: Unknown column (sütun adı yanlış, takma ad WHERE'de kullanılmış, ya da alias sonrası eski tablo adı yazılmış).",
            "1052: Column is ambiguous (JOIN'de iki tabloda ortak sütun tablo.sütun diye nitelenmemiş).",
            "1064: SQL syntax error (sözdizimi hatası, ör. FORM kitap veya COUNT (*)).",
            "1062: Duplicate entry (PRIMARY KEY veya UNIQUE tekrarı).",
            "1452 / 1451: Foreign key hatası (1452: olmayan ana kayda çocuk ekleme · 1451: çocuğu olan ana kaydı silme).",
            "1140: GROUP BY olmadan toplama fonksiyonuyla düz sütun yazılması.",
            "1111: Invalid use of group function (WHERE içinde COUNT/SUM kullanılması).",
            "3819: CHECK constraint violated · 1242/1241: Skaler alt sorguda >1 satır / >1 sütun."
          ],
          trap: "Hata kodunu ezberlemekte zorlanırsan SQLSTATE sınıfına bak: 23xxx = Bütünlük (PK/FK/UNIQUE/NOT NULL), 42xxx = Sözdizimi/Ad/GROUP BY, 22xxx = Veri türü/uzunluk.",
          code: `-- 1111 Hatası: WHERE COUNT(*) >= 2  (YANLIŞ -> HAVING olmalı)
-- 1140 Hatası: SELECT baslik, COUNT(*) FROM kitap; (YANLIŞ -> GROUP BY yok)`
        }
      ],
      practices: [
        {
          id: "vt-p0a",
          week: "Hafta 7 · 🔥 FİNAL",
          isFinal: true,
          difficulty: "Sınav Tipi (Yüksek Puan!)",
          title: "Tek Tablodan 1NF → 2NF → 3NF'e Tam Ayrıştırma (Kâğıt Çözümü)",
          workedPrompt: "kitap_yazar_dokumu(isbn, yazar_no, baslik, yayin_yili, yayinevi_adi, sehir, yazar_ad_soyad) tablosunda anahtar {isbn, yazar_no} ve bağımlılıklar:\n• isbn → baslik, yayin_yili, yayinevi_adi, sehir\n• yazar_no → yazar_ad_soyad\n• yayinevi_adi → sehir\nTablo şu an hangi normal formdadır? 3NF'e kadar adım adım ayrıştırınız.",
          workedSteps: [
            "1NF Kontrolü: Her hücre tek değer taşıyor, tekrarlı sütun grubu yok ⇒ Tablo 1NF'tedir.",
            "2NF Kontrolü (Kısmi Bağımlılık): Bileşik anahtar {isbn, yazar_no}. baslik/yayin_yili/yayinevi_adi/sehir yalnız isbn'e, yazar_ad_soyad yalnız yazar_no'ya bağlı ⇒ Kısmi bağımlılık var, 2NF DEĞİL!",
            "2NF Ayrıştırma: Kısmi belirleyenler ayrı tablo olur, eski tabloda da kalır → kitap2(isbn PK, baslik, yayin_yili, yayinevi_adi, sehir) · yazar2(yazar_no PK, yazar_ad_soyad) · kitap_yazar2(isbn PK/FK, yazar_no PK/FK).",
            "3NF Kontrolü (Geçişli Bağımlılık): kitap2'de isbn → yayinevi_adi → sehir (anahtar dışı → anahtar dışı!) var ⇒ 3NF DEĞİL!",
            "3NF Ayrıştırma: yayinevi_adi için tablo açılır → yayinevi3(yayinevi_adi PK, sehir) ve kitap3(isbn PK, baslik, yayin_yili, yayinevi_adi FK). Tüm 4 tablo artık 3NF'tedir ve her adımda ortak sütun yeni tablonun PK'sı olduğu için kayıpsızdır!"
          ],
          workedCode: `-- 3NF Sonuç Şeması (4 Tablo):
kitap3      (isbn [PK], baslik, yayin_yili, yayinevi_adi [FK → yayinevi3])
yayinevi3   (yayinevi_adi [PK], sehir)
yazar3      (yazar_no [PK], yazar_ad_soyad)
kitap_yazar3(isbn [PK, FK → kitap3], yazar_no [PK, FK → yazar3])`,
          unsolvedPrompt: "Şimdi sen çöz (Üniversite Kayıt Dökümü — Lab 7 benzeri!): kayit(ogr_no, ders_kodu, ogr_ad, bolum_kodu, bolum_adi, ders_adi, akts, notu)\nAnahtar: {ogr_no, ders_kodu}\nBağımlılıklar: ogr_no → ogr_ad, bolum_kodu · bolum_kodu → bolum_adi · ders_kodu → ders_adi, akts · {ogr_no, ders_kodu} → notu.\nHangi bağımlılıklar kısmi, hangisi geçişlidir? 3NF tablolarını PK ve FK ile yaz!",
          unsolvedSolution: "1) Kısmi bağımlılıklar (2NF ihlali): ogr_no → ogr_ad, bolum_kodu, bolum_adi ve ders_kodu → ders_adi, akts (bileşik anahtarın tek parçasına bağlı!).\n2) 2NF sonrası ogrenci2(ogr_no PK, ogr_ad, bolum_kodu, bolum_adi) içinde Geçişli bağımlılık (3NF ihlali): ogr_no → bolum_kodu → bolum_adi.\n3) 3NF Sonuç (4 Tablo):\n• bolum(bolum_kodu PK, bolum_adi)\n• ogrenci(ogr_no PK, ogr_ad, bolum_kodu FK → bolum)\n• ders(ders_kodu PK, ders_adi, akts)\n• kayit(ogr_no PK/FK → ogrenci, ders_kodu PK/FK → ders, notu)"
        },
        {
          id: "vt-p0b",
          week: "Hafta 7 · 🔥 FİNAL",
          isFinal: true,
          difficulty: "Orta → Zor",
          title: "Kayıpsız vs Kayıplı Ayrıştırma ve Sahte Satır Kanıtı",
          workedPrompt: "B-02 rafındaki 3 ödünç satırını (odunc 2: Işığın Peşinde/1, odunc 5: Çay Saati/1, odunc 10: Işığın Peşinde/2) iki farklı biçimde bölelim:\n• Yol A: (odunc_no, uye_no, isbn, baslik, kopya_no) ve (isbn, kopya_no, raf)\n• Yol B: (odunc_no, uye_no, raf) ve (raf, isbn, baslik, kopya_no)\nHangisi kayıpsızdır, hangisinde kaç sahte satır çıkar?",
          workedSteps: [
            "Kayıpsızlık Ölçütü: İki parçanın ortak sütunu en az bir parçanın anahtarı (o parçanın tüm sütunlarını belirleyen) olmalıdır.",
            "Yol A'da ortak sütunlar {isbn, kopya_no}. İş kuralı gereği (isbn, kopya_no → raf) ikinci parçanın anahtarıdır ⇒ KAYIPSIZ! Doğal birleştirme tam 3 satır verir (0 sahte satır).",
            "Yol B'de ortak sütun yalnız raf (B-02). raf ne ilk parçanın ne ikinci parçanın anahtarıdır ⇒ KAYIPLI!",
            "Yol B'de Parça 1'deki 3 satırın her biri (raf=B-02), Parça 2'deki 3 satırın tamamıyla (raf=B-02) eşleşir: 3 × 3 = 9 satır doğar (3'ü gerçek, 6'sı SAHTE satır — ör. Elif hiç almadığı Çay Saati'ni almış görünür!)."
          ],
          workedCode: `-- Kayıpsızlık Testi Formülü:
-- R = R1 ∪ R2 ayrıştırması kayıpsızdır ⇔ (R1 ∩ R2) → R1  VEYA  (R1 ∩ R2) → R2
-- Yol A: ortak {isbn, kopya_no} → Parça B  (✓ Kayıpsız, 3 satır)
-- Yol B: ortak {raf} ne A'yı ne B'yi belirler (✗ Kayıplı, 3×3 = 9 satır, 6 sahte!)`,
          unsolvedPrompt: "Şimdi sen çöz (Slayt 7.4 'Siz yapın' Zor): kopya3(isbn, kopya_no, raf) tablosunda B-02 rafında 3 kopya (033/1, 064/1, 033/2) ve C-03 rafında 1 kopya (040/1) var. Tabloyu rafa göre (isbn, raf) ve (raf, kopya_no) olarak bölersek doğal birleştirmede B-02 ve C-03 raflarından kaçar satır gelir? C-03'te neden sahte satır çıkmadı, bu ayrıştırmayı kayıpsız yapar mı?",
          unsolvedSolution: "• B-02 için: (isbn, raf) parçasında yinelenen satır tek yazıldığından 2 satır [(033, B-02), (064, B-02)], (raf, kopya_no) parçasında 2 satır [(B-02, 1), (B-02, 2)] vardır. Doğal birleştirme 2 × 2 = 4 satır üretir! Özgün 3 satırdı → (064, 2, B-02) SAHTE satırdır (Çay Saati'nin 2. kopyası yok!).\n• C-03'te tek satır olduğu için bugün 1 × 1 = 1 satır gelir (sahte yok), AMA ayrıştırma yine de KAYIPLIDIR! Çünkü ortak raf sütunu anahtar değildir; yarın C-03'e 2. bir kitap konduğunda hemen sahte satır doğar!"
        },
        {
          id: "vt-p1",
          week: "Hafta 10–11",
          isFinal: true,
          difficulty: "Kolay → Orta",
          title: "DML Hata Avı ve DDL Tür/Kısıt Seçimi",
          workedPrompt: "Aşağıdaki 3 komutta ne olur?\n1) INSERT INTO uye VALUES (7, 'U0007', 'Ayşe', 'Tan', 'NULL', 2026-11-16);\n2) UPDATE uye SET ad = 'Zehra' AND soyad = 'Öz' WHERE uye_id = 5;\n3) CREATE TABLE test (tel INT);",
          workedSteps: [
            "1) İki hata: 'NULL' tırnaklı olduğu için 4 harfli metin olur; 2026-11-16 tırnaksız olduğu için 1999 olarak hesaplanıp ERROR 1292 verir!",
            "2) Sütunlar AND ile değil VİRGÜL ile ayrılır (ERROR 1292).",
            "3) Telefon '0500...' INT sınırını aşar (1264), BIGINT ise baştaki 0'ı yutar → CHAR(11) veya VARCHAR(15) olmalı."
          ],
          workedCode: `INSERT INTO uye (uye_id, uye_no, ad, soyad, eposta, uyelik_tarihi)
VALUES (7, 'U0007', 'Ayşe', 'Tan', NULL, '2026-11-16');`,
          unsolvedPrompt: "Şimdi sen çöz: Bir kitap tablosunda sayfa_sayisi sütunu boş kalabiliyor (NULL) ve CHECK (sayfa_sayisi > 0) kısıtı var. sayfa_sayisi = NULL olan bir kitap eklenirse MySQL bunu kabul eder mi, reddeder mi? Neden?",
          unsolvedSolution: "KABUL EDER! Çünkü NULL > 0 ifadesi FALSE değil UNKNOWN döndürür; CHECK kısıtı yalnızca FALSE sonucunu reddeder. Boş bırakmayı engellemek için sütunda ayrıca NOT NULL bulunmalıdır."
        },
        {
          id: "vt-p2",
          week: "Hafta 12",
          isFinal: true,
          difficulty: "Orta",
          title: "LEFT JOIN + Koşulun Yeri (ON vs WHERE)",
          workedPrompt: "Hiç kitabı olmayan yayınevleri de (sayısı 0 olarak) görünecek şekilde her yayınevinin 2018 sonrası çıkardığı kitap sayısını getiren SQL'i yazınız.",
          workedSteps: [
            "Boş yayınevleri düşmesin diye yayinevi y LEFT JOIN kitap k kullanırız.",
            "k.yayin_yili > 2018 koşulunu WHERE'e yazarsak kitapsız yayınevinin NULL satırı UNKNOWN olup düşer → ON içine yazarız!",
            "COUNT(*) yerine COUNT(k.kitap_id) yazarız ki kitapsız yayınevi 1 değil 0 sayılsın."
          ],
          workedCode: `SELECT y.yayinevi_adi, COUNT(k.kitap_id) AS yeni_kitap
FROM yayinevi y
LEFT JOIN kitap k ON k.yayinevi_id = y.yayinevi_id AND k.yayin_yili > 2018
GROUP BY y.yayinevi_id, y.yayinevi_adi;`,
          unsolvedPrompt: "Şimdi sen çöz: SELECT uye_id, ad FROM odunc o JOIN uye u ON u.uye_id = o.uye_id; sorgusu neden hata verir? Hangi hata kodu çıkar? Ve ON satırını tamamen silersek 10 ödünç × 6 üye tablosundan kaç satır döner?",
          unsolvedSolution: "1) uye_id her iki tabloda da var ve nitelenmediği için ERROR 1052 (Column 'uye_id' in field list is ambiguous) verir. Doğrusu o.uye_id veya u.uye_id.\n2) ON silinirse hata vermez, 10 × 6 = 60 satırlık Kartezyen Çarpım döner."
        },
        {
          id: "vt-p3",
          week: "Hafta 13",
          isFinal: true,
          difficulty: "Orta",
          title: "WHERE vs HAVING ve Yürütme Sırası",
          workedPrompt: "Açık ödüncü (iade_tarihi NULL) en az 2 tane olan üyelerin id'sini ve açık ödünç sayısını bulunuz. Hangi koşul WHERE'de, hangisi HAVING'de olur?",
          workedSteps: [
            "iade_tarihi IS NULL satır bazlı bir koşuldur → gruplamadan önce WHERE'de süzülür.",
            "COUNT(*) >= 2 grup bazlı bir koşuldur → gruplamadan sonra HAVING'de süzülür.",
            "WHERE içinde COUNT(*) yazılırsa ERROR 1111 çıkar."
          ],
          workedCode: `SELECT uye_id, COUNT(*) AS acik_sayisi
FROM odunc
WHERE iade_tarihi IS NULL
GROUP BY uye_id
HAVING COUNT(*) >= 2;`,
          unsolvedPrompt: "Şimdi sen çöz: Aşağıdaki sorgu neden hata verir? Düzeltilmiş halini yaz:\nSELECT yayinevi_id, COUNT(*) FROM kitap GROUP BY yayinevi_id HAVING COUNT(*) >= 2 AND sayfa_sayisi > 250;",
          unsolvedSolution: "HAVING yalnızca GROUP BY sütunlarını ve toplama fonksiyonlarını kullanabilir; sayfa_sayisi gruplanmamış düz bir sütundur (ERROR 1054/1140). 250 sayfadan uzun kitapları gruplamadan önce WHERE sayfa_sayisi > 250 ile süzüp sonra GROUP BY yayinevi_id HAVING COUNT(*) >= 2 yazılmalıdır."
        },
        {
          id: "vt-p4",
          week: "Hafta 14",
          isFinal: true,
          difficulty: "Orta → Zor",
          title: "Alt Sorgu: NOT IN Tuzağı ve NOT EXISTS Çözümü",
          workedPrompt: "Hiçbir kitabın devamı olmayan (yani kitap.onceki_kitap_id sütununda id'si hiç geçmeyen) kitapları bulunuz. Neden NOT IN burada bozulur?",
          workedSteps: [
            "onceki_kitap_id sütununda ilk kitaplar için NULL değerler vardır.",
            "WHERE kitap_id NOT IN (SELECT onceki_kitap_id FROM kitap) sorgusunda iç liste NULL içerdiği için her karşılaştırma UNKNOWN olur ve 0 satır döner!",
            "Çözüm: NOT EXISTS kullanmak (veya iç sorguda WHERE onceki_kitap_id IS NOT NULL eklemek)."
          ],
          workedCode: `SELECT k1.kitap_id, k1.baslik
FROM kitap k1
WHERE NOT EXISTS (
  SELECT 1 FROM kitap k2 WHERE k2.onceki_kitap_id = k1.kitap_id
);`,
          unsolvedPrompt: "Şimdi sen çöz: Hem Eylül 2026'da hem Ekim 2026'da ödünç almış üyelerin uye_id'lerini tek SELECT'te WHERE odunc_tarihi BETWEEN '2026-09-01' AND '2026-09-30' AND odunc_tarihi BETWEEN '2026-10-01' AND '2026-10-31' ile ararsak kaç satır döner? Doğrusu nedir?",
          unsolvedSolution: "0 satır (boş)! Çünkü WHERE her satırı tek başına sınar ve tek bir ödünç tarihi hem Eylül hem Ekim olamaz. İki ayrı SELECT sonucunu INTERSECT ile kesiştirmek gerekir."
        },
        {
          id: "vt-p5",
          week: "Hafta 14",
          isFinal: true,
          difficulty: "Kolay → Orta",
          title: "Görünüm (VIEW) ve Yetkilendirme (GRANT/REVOKE)",
          workedPrompt: "Açık ödünçleri üye adıyla birlikte gösteren v_acik_odunc görünümünü oluşturup 'gorevli'@'localhost' kullanıcısına yalnızca okuma (SELECT) yetkisi veriniz.",
          workedSteps: [
            "CREATE VIEW v_acik_odunc AS SELECT ... ile adlandırılmış sorgu tanımlanır (veri kopyalanmaz).",
            "JOIN içeren bir görünüm olduğu için üzerinden DELETE/INSERT yapılamaz (ERROR 1395 / 1423).",
            "GRANT SELECT ON kutuphane.v_acik_odunc TO 'gorevli'@'localhost'; ile en az yetki verilir."
          ],
          workedCode: `CREATE VIEW v_acik_odunc AS
SELECT o.odunc_id, u.ad, o.odunc_tarihi
FROM odunc o JOIN uye u ON u.uye_id = o.uye_id
WHERE o.iade_tarihi IS NULL;

GRANT SELECT ON kutuphane.v_acik_odunc TO 'gorevli'@'localhost';`,
          unsolvedPrompt: "Şimdi sen çöz: Taban tabloda (uye) İlker'in adını değiştirdiğimizde v_acik_odunc görünümünü tekrar sorgularsak yeni ad görünür mü? Görünümün yetkisini geri almak için hangi komut kullanılır?",
          unsolvedSolution: "Evet, yeni ad anında görünür çünkü görünüm verinin kopyası değil, her açılışta taban tablolardan çalışan bir SELECT tanımıdır. Yetkiyi geri almak için: REVOKE SELECT ON kutuphane.v_acik_odunc FROM 'gorevli'@'localhost';"
        }
      ],
      traps: [
        { id: "vt-t1", week: "H10", isFinal: true, statement: "INSERT komutunda e-postayı 'NULL' (tırnaklı) yazmak o sütunu boş bırakmak demektir.", isTrue: false, reason: "Yanlış! 'NULL' 4 harfli metindir; IS NULL onu bulmaz, yalnız = 'NULL' bulur. Boş değer tırnaksız NULL yazılır." },
        { id: "vt-t2", week: "H10", isFinal: true, statement: "UPDATE komutunda iki sütunu SET ad = 'Zehra' AND soyad = 'Öz' şeklinde değiştirebiliriz.", isTrue: false, reason: "Yanlış! AND mantık işlecidir; sütunlar virgülle (SET ad = 'Zehra', soyad = 'Öz') ayrılır." },
        { id: "vt-t3", week: "H11", isFinal: true, statement: "CHECK (sayfa_sayisi > 0) kısıtı sayfa_sayisi NULL olan satırı otomatik reddeder.", isTrue: false, reason: "Yanlış! NULL > 0 sonucu UNKNOWN'dır ve CHECK yalnız FALSE'u reddeder. Boşluğu NOT NULL engeller." },
        { id: "vt-t4", week: "H11", isFinal: true, statement: "ON DELETE CASCADE seçilmişse ana tablodan silme komutu her zaman başarıyla tamamlanır.", isTrue: false, reason: "Yanlış! Zincirdeki alt tablolardan biri başka bir RESTRICT/engellemeye takılırsa komut bütünüyle geri alınır." },
        { id: "vt-t5", week: "H12", isFinal: true, statement: "LEFT JOIN sonrası WHERE k.yayin_yili > 2018 yazmakla koşulu ON içine yazmak aynı sonucu verir.", isTrue: false, reason: "Yanlış! WHERE, LEFT JOIN ile korunan NULL satırları eler; 0 kitaplı yayınevi kaybolur. Koşul ON içine yazılmalıdır." },
        { id: "vt-t6", week: "H13", isFinal: true, statement: "SELECT baslik, COUNT(*) FROM kitap; her kitabın başlığını ve toplam kitap sayısını döndürür.", isTrue: false, reason: "Yanlış! GROUP BY olmadan toplama ile düz sütun birlikte yazılamaz (MySQL 8.4 ERROR 1140)." },
        { id: "vt-t7", week: "H13", isFinal: true, statement: "Grup koşulu WHERE COUNT(*) >= 3 şeklinde WHERE içine de yazılabilir.", isTrue: false, reason: "Yanlış! WHERE gruplamadan önce çalışır (ERROR 1111). Grup koşulu HAVING içine yazılır." },
        { id: "vt-t8", week: "H14", isFinal: true, statement: "NOT IN (SELECT ...) ile NOT EXISTS (SELECT ...) her durumda birebir aynı sonucu verir.", isTrue: false, reason: "Yanlış! Alt sorgu sonucunun içinde tek bir NULL varsa NOT IN tamamen boş döner, NOT EXISTS ise doğru çalışır." },
        { id: "vt-t9", week: "H8", isFinal: false, statement: "SELECT baslik yayin_yili FROM kitap; (virgül unutulursa) MySQL sözdizimi hatası verir.", isTrue: false, reason: "Yanlış! Hata vermez; yayin_yili, baslik sütununun takma adı (alias) olur ve tek sütun döner!" },
        { id: "vt-t10", week: "H9", isFinal: false, statement: "MySQL'de odunc_tarihi + 14 ifadesi ödüncün 14 gün sonraki son teslim tarihini verir.", isTrue: false, reason: "Yanlış! MySQL tarihi tamsayıya çevirip toplar (20260920 + 14 = 20260934). Doğrusu DATE_ADD(odunc_tarihi, INTERVAL 14 DAY)." }
      ],
      quizzes: [
        { id: "vt-q1", week: "H10", isFinal: true, q: "Birincil anahtar veya UNIQUE değer tekrar edildiğinde MySQL hangi hata kodunu verir?", opts: ["1054", "1062", "1452", "3819"], ans: 1, exp: "1062 Duplicate entry (anahtar tekrarı); 1452 yabancı anahtar yok; 3819 CHECK ihlali; 1054 bilinmeyen sütun." },
        { id: "vt-q2", week: "H10", isFinal: true, q: "Olmayan bir kopyaya ödünç satırı eklemeye çalışınca (FK ihlali) hangi hata kodu oluşur?", opts: ["1048", "1140", "1452", "1064"], ans: 2, exp: "ERROR 1452: Cannot add or update a child row: a foreign key constraint fails." },
        { id: "vt-q3", week: "H11", isFinal: true, q: "Günlük ceza 2.50 TL gibi kesin parasal değerler ve başında 0 olan telefon numaraları için en doğru tür çifti hangisidir?", opts: ["FLOAT ve INT", "DECIMAL(8,2) ve VARCHAR(15)", "DOUBLE ve BIGINT", "INT ve TINYINT"], ans: 1, exp: "Para her zaman kesin ondalık DECIMAL, başında 0 olabilen etiketler ise CHAR/VARCHAR tutulur." },
        { id: "vt-q4", week: "H12", isFinal: true, q: "FROM odunc o JOIN uye u; (ON koşulu unutulmuş; 10 ödünç, 6 üye var) sorgusunun sonucu nedir?", opts: ["ERROR 1064 sözdizimi hatası", "0 satır", "10 satır", "60 satır (Kartezyen çarpım)"], ans: 3, exp: "ON unutulursa hata vermez; her satır diğer tablonun her satırıyla eşleşir (10 × 6 = 60)." },
        { id: "vt-q5", week: "H12", isFinal: true, q: "JOIN yaparken iki tabloda da bulunan uye_id sütununu nitelemeden SELECT uye_id yazarsak hangi hata çıkar?", opts: ["ERROR 1052 (ambiguous)", "ERROR 1146 (table doesn't exist)", "ERROR 1111", "ERROR 1242"], ans: 0, exp: "Ortak sütun tablo/takma ad ile nitelenmezse ERROR 1052 (Column 'uye_id' in field list is ambiguous) çıkar." },
        { id: "vt-q6", week: "H13", isFinal: true, q: "SQL sorgusunun doğru mantıksal yürütme sırası hangisidir?", opts: ["SELECT → FROM → WHERE → GROUP BY → HAVING", "FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT", "FROM → SELECT → WHERE → HAVING → GROUP BY", "WHERE → FROM → GROUP BY → SELECT → LIMIT"], ans: 1, exp: "FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT." },
        { id: "vt-q7", week: "H13", isFinal: true, q: "8 kitaplık tabloda 1 kitabın sayfa_sayisi NULL ise COUNT(*) ve COUNT(sayfa_sayisi) sırasıyla ne döner?", opts: ["8 ve 8", "7 ve 7", "8 ve 7", "NULL ve 7"], ans: 2, exp: "COUNT(*) tüm satırları (8), COUNT(sütun) ise NULL olmayanları (7) sayar." },
        { id: "vt-q8", week: "H13", isFinal: true, q: "WHERE COUNT(*) >= 2 yazıldığında MySQL hangi hatayı verir?", opts: ["ERROR 1062", "ERROR 1111 (Invalid use of group function)", "ERROR 1452", "ERROR 1052"], ans: 1, exp: "Toplama fonksiyonları WHERE içinde kullanılamaz (ERROR 1111); HAVING içinde yazılır." },
        { id: "vt-q9", week: "H14", isFinal: true, q: "Skaler alt sorgu (WHERE x > (SELECT ...)) birden fazla satır döndürürse hangi hata çıkar?", opts: ["ERROR 1242 (Subquery returns more than 1 row)", "ERROR 1054", "ERROR 3819", "İlk satırı seçip devam eder"], ans: 0, exp: "Skaler alt sorgu en çok 1 satır ve 1 sütun döndürmelidir (>1 satır: 1242, >1 sütun: 1241)." },
        { id: "vt-q10", week: "H14", isFinal: true, q: "Hem Eylül'de hem Ekim'de ödünç alan üyeleri iki ayrı SELECT'ten bulmak için hangi küme işleci kullanılır?", opts: ["UNION", "INTERSECT", "EXCEPT", "CROSS JOIN"], ans: 1, exp: "INTERSECT iki sorgu sonucunun kesişimini döndürür." },
        { id: "vt-q11", week: "H14", isFinal: true, q: "JOIN ile kurulmuş bir VIEW üzerinden DELETE yapmaya çalışınca ne olur?", opts: ["İki tablodan da siler", "Sadece görünümden siler", "Reddedilir (ERROR 1395)", "Sessizce 0 rows affected döner"], ans: 2, exp: "JOIN görünümünden silme reddedilir (ERROR 1395: Can not delete from join view)." },
        { id: "vt-q12", week: "H9", isFinal: false, q: "WHERE iade_tarihi = NULL sorgusunun sonucu neden her zaman boştur?", opts: ["NULL anahtar kelimesi yanlıştır", "= NULL her satırda UNKNOWN üretir; IS NULL kullanılmalıdır", "Tarih sütunu boş olamaz", "MySQL'de NULL desteklenmez"], ans: 1, exp: "SQL üç değerli mantığında NULL ile = karşılaştırması daima UNKNOWN döner. Doğrusu IS NULL." }
      ],
      flashcards: [
        { id: "vt-f1", week: "H10", isFinal: true, front: "ERROR 1062, 1452, 1451, 3819 anlamları?", back: "1062: Duplicate PK/UQ · 1452: FK çocuk eklemede ana yok · 1451: Çocuğu olan ana silinemez · 3819: CHECK ihlali." },
        { id: "vt-f2", week: "H11", isFinal: true, front: "CHECK kısıtı NULL değeri neden geçirir?", back: "NULL ile karşılaştırma UNKNOWN döner; CHECK yalnızca FALSE olduğunda satırı reddeder." },
        { id: "vt-f3", week: "H12", isFinal: true, front: "LEFT JOIN + COUNT(*) tuzağı nedir?", back: "Eşi olmayan NULL satırı da 1 sayar! Doğrusu sağ tablonun anahtarını saymaktır: COUNT(k.kitap_id)." },
        { id: "vt-f4", week: "H12", isFinal: true, front: "ON unutulan JOIN ne üretir?", back: "Hata vermez; m × n satırlık Kartezyen Çarpım üretir." },
        { id: "vt-f5", week: "H13", isFinal: true, front: "SQL yürütme sırasını say!", back: "FROM/JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT." },
        { id: "vt-f6", week: "H13", isFinal: true, front: "ERROR 1140 ve ERROR 1111 farkı?", back: "1140: GROUP BY'da olmayan düz sütunu toplama fonksiyonuyla SELECT'e yazmak. 1111: WHERE içinde toplama fonksiyonu kullanmak." },
        { id: "vt-f7", week: "H14", isFinal: true, front: "NOT IN ile NOT EXISTS arasındaki kritik fark?", back: "İç sorguda NULL varsa NOT IN boş döner; NOT EXISTS NULL'dan etkilenmez ve doğru çalışır." },
        { id: "vt-f8", week: "H14", isFinal: true, front: "UNION, INTERSECT, EXCEPT ne yapar?", back: "UNION birleşim (tekrarsız), INTERSECT kesişim, EXCEPT farktır." },
        { id: "vt-f9", week: "H14", isFinal: true, front: "VIEW veriyi kopyalar mı?", back: "Hayır, adlandırılmış bir SELECT tanımıdır; her sorguda taban tablolardan güncel veriyi okur." },
        { id: "vt-f10", week: "H14", isFinal: true, front: "Yetki verme ve geri alma komutları?", back: "GRANT yetki ON vt.tablo TO kullanici; · REVOKE yetki ON vt.tablo FROM kullanici; · SHOW GRANTS;" }
      ]
    },

    {
      id: "py",
      code: "BLG-21019",
      name: "Python Programlama",
      shortName: "Python (PyhtonGiris.zip)",
      color: "#fbbf24",
      examDate: "28 Aralık 2026 · 14:30 · LAB 3",
      ects: 2,
      midterm: 60,
      targetText: "Final: 28.12.2026 14:30 · Çoktan Seçmeli + 20 Soruluk Final Provası",
      strategy: "Hocanın Drive'a attığı PyhtonGiris.zip içindeki 38 dosya birebir 4 ana konudan oluşuyor: Temel/Fonk/Class, Dosya & os, try/except/finally, sqlite3 ve NumPy (np1–np7).",
      notes: [
        {
          id: "py-m1",
          week: "Modül 1 (Zip)",
          isFinal: true,
          title: "Listeler, Fonksiyonlar, Lambda, Modül Import ve Sınıf (class.py)",
          bullets: [
            "Liste metotları (Diziler.py): insert(1, 'Bursa') indise ekler, append('Rize') sona ekler, sort() sıralar, reverse() ters çevirir, pop(0) indise göre siler, remove('Bursa') değere göre siler, index('Rize') indisi verir.",
            "Fonksiyon & varsayılan parametre (FonkTanimlama.py): def selam(isim='Ziyaretçi'): argüman verilmezse varsayılanı kullanır. return değer döndürür.",
            "Lambda (tek satırlık adsız fonksiyon): kareAlan = lambda a: a * a · kareCevre = lambda a: 4 * a.",
            "Modül çağırma (HesapMak.py & kaynak.py): from kaynak import hesapla as hs (as ile takma ad verilir).",
            "Sınıf (class.py): class Matematik içinde metotlar tanımlanıp Matematik.topla(3, 2) şeklinde çağrılmıştır. (Not: Hocanın dosyasında cikar metodunda yanlışlıkla s1/s2 yazılmış, sınavda dikkat!)"
          ],
          trap: "Hocanın dosyası (brealCont.py & AsalKontrol.py): continue o turu atlayıp sonraki tura geçer (1..10 arası 5'i yazdırmaz); break ise döngüyü tamamen bitirir!",
          code: `sehirler = ["Çanakkale", "Kars", "Samsun", "Hatay"]
sehirler.insert(1, "Bursa")   # 1. indise ekle
sehirler.append("Rize")       # Sona ekle
sehirler.pop(0)               # İndisle sil
sehirler.remove("Bursa")      # Değerle sil
kareAlan = lambda a: a * a`
        },
        {
          id: "py-m2",
          week: "Modül 2 (Zip)",
          isFinal: true,
          title: "Dosya İşlemleri (open, read, write) ve os ile Silme",
          bullets: [
            "temelDosya.py: f = open('musteriler.txt') varsayılan okuma ('r') modudur. f.read() tümünü okur, f.readline() tek satır okur; read() sonrası imleç sona geldiği için for l in f boş döner!",
            "dosyaOlustur.py & dosyaDiziekleme.py: open('ogrenciler.txt', 'a') ekleme (append) modunda açar (dosya yoksa oluşturur, varsa sonuna ekler). 'w' modu ise içeriği silip baştan yazar.",
            "Her dosya işleminden sonra f.close() ile dosya kapatılır.",
            "dosyaSilme.py: import os ile sistem işlemleri yapılır. Silmeden önce mutlaka if os.path.exists('ogrenciler.txt'): kontrolü yapılıp dosya için os.remove(...), boş klasör için os.rmdir('dizin') çağrılır."
          ],
          trap: "Dosya yoksa doğrudan os.remove('yok.txt') çağırmak FileNotFoundError fırlatır; bu yüzden hocanın örneğinde önce os.path.exists() kontrol edilir.",
          code: `import os
f = open("ogrenciler.txt", "a")
for ogr in ["Ahmet", "Ayşe"]:
    f.write(ogr + "\\n")
f.close()

if os.path.exists("ogrenciler.txt"):
    os.remove("ogrenciler.txt")`
        },
        {
          id: "py-m3",
          week: "Modül 3 (Zip)",
          isFinal: true,
          title: "Hata Yakalama: try / except / finally ve sys.exc_info()",
          bullets: [
            "tryExcept.py: try içine hata çıkabilecek kod yazılır; özel hatalar ayrı except bloklarıyla yakalanır (ValueError: 'engin' gibi metni int'e çevirirken; ZeroDivisionError: 1/0 bölmesinde).",
            "Genel except: en sona yazılır, yukarıdakilere uymayan diğer tüm hataları yakalar.",
            "tryExcept2.py: liste = [7, 'engin', 0, 3, '6'] döngüsünde 'engin' → ValueError, 0 → ZeroDivisionError verir; '6' ise int('6') geçerli olduğu için 1/6 = 0.1666... hesaplanır! Hata türünü görmek için sys.exc_info()[0] kullanılır.",
            "tryExcept3.py: finally bloğu hata olsa da olmasa da HER ZAMAN çalışır (dosyayı file.close() ile kapatmak için kullanılır)."
          ],
          trap: "Hocanın tryExcept2.py tuzağı: listedeki '6' tırnaklı string olsa da int('6') hata VERMEZ! Yalnızca 'engin' ValueError ve 0 ZeroDivisionError fırlatır; finally ise döngünün HER elemanında çalışır!",
          code: `for x in [7, 'engin', 0, '6']:
    try:
        sonuc = 1 / int(x)
    except ValueError:
        print(x, "sayı değil")
    except ZeroDivisionError:
        print("sıfıra bölme hatası")
    finally:
        print("Tur bitti")`
        },
        {
          id: "py-m4",
          week: "Modül 4 (Zip)",
          isFinal: true,
          title: "Python ile SQLite (sqlite3) Veritabanı İşlemleri",
          bullets: [
            "import sqlite3 → baglanti = sqlite3.connect('vt.db') ile bağlanılır, iş bitince baglanti.close() çağrılır.",
            "Okuma (vtBaglan, vtLikeKomut, vtVeriSiralama, vtVeriGruplama, vtJoin): sorgu = baglanti.execute('SELECT ...') sonrası for row in sorgu: ile sütunlar row[0], row[1] indeksleriyle okunur.",
            "KRİTİK KURAL: Veri değiştiren komutlarda (VtInsertKomut, vtUpdate, vtDelete) execute() tek başına kalıcı kaydetmez — mutlaka baglanti.commit() çağrılmalıdır!",
            "Hocanın SQL kalıpları: LIKE 'b%' (b ile başlayanlar), GROUP BY city HAVING count(*) > 1 ORDER BY city DESC, ve albums INNER JOIN artists ON artists.ArtistID = albums.ArtistID."
          ],
          trap: "INSERT, UPDATE veya DELETE sonrası baglanti.commit() unutulursa değişiklik veritabanına kaydedilmez! SELECT sorgularında commit gerekmez.",
          code: `import sqlite3
baglanti = sqlite3.connect("vt.db")
baglanti.execute("UPDATE customers SET City='Ankara' WHERE city='Canakkale'")
baglanti.commit() # OLMAZSA KAYDOLMAZ!
baglanti.close()`
        },
        {
          id: "py-m5",
          week: "Modül 5 (Zip)",
          isFinal: true,
          title: "NumPy (numpyGiris.py ve np1.py – np7.py)",
          bullets: [
            "Dizi oluşturma & özellikler (numpyGiris, np1): import numpy as np · np.array(...) · np.arange(15).reshape(3, 5) (3 satır 5 sütun!) · a.ndim (boyut sayısı), a.shape (şekil, ör. (7, 2) veya (10,)), a.size (eleman sayısı), a.dtype (veri tipi).",
            "Vektörel işlem & istatistik (np2, np7): notlar + 5 tüm elemanlara 5 ekler! np.mean() ortalama, np.median() medyan, np.std() standart sapma, np.max()/np.min(), np.argmax()/np.argmin() en büyük/küçük elemanın İNDİSİNİ verir (gün no için +1 eklenir!).",
            "Boolean filtreleme (np3): basarili = notlar >= 50 (True/False dizisi) → notlar[basarili] yalnız 50+ notları seçer; np.sum(basarili) True sayısını (başarılı öğrenci sayısını) verir!",
            "Dilimleme / Slicing (np4, np5): sayilar[0] ilk, sayilar[-1] son, sayilar[:3] ilk 3, sayilar[3:6] 3..5 arası, sayilar[::-1] ters dizi. 2D matriste sicaklik[:, 0] tüm satırların 0. sütunu (sabah), sicaklik[:, 1] 1. sütunu (akşam)!"
          ],
          trap: "Hocanın 2 kritik NumPy noktası: (1) np.argmax(dizi) en yüksek DEĞERİ değil, onun İNDİSİNİ döndürür! (2) 2D matriste [:, 0] tüm satırların ilk sütununu seçer.",
          code: `import numpy as np
notlar = np.array([35, 60, 75, 45, 90])
basarili = notlar >= 50
print(notlar[basarili])     # [60 75 90]
print(np.sum(basarili))     # 3
print(np.argmax(notlar))    # 4 (90'ın indisi!)`
        }
      ],
      practices: [
        {
          id: "py-p1",
          week: "Modül 3",
          isFinal: true,
          difficulty: "Kolay → Orta",
          title: "tryExcept2.py Çıktı Takibi",
          workedPrompt: "liste = [2, 'ali', 0, '4'] üzerinde 1 / int(x) çalıştırılırsa her eleman için hangi blok çalışır?",
          workedSteps: [
            "x = 2 → try başarılı (0.5) + finally.",
            "x = 'ali' → ValueError bloğu + finally.",
            "x = 0 → ZeroDivisionError bloğu + finally.",
            "x = '4' → int('4') geçerlidir! try başarılı (0.25) + finally."
          ],
          workedCode: `// Toplamda finally bloğu 4 kez (her turda) çalışır!`,
          unsolvedPrompt: "Şimdi sen çöz: Hocanın brealCont.py dosyasında for i in range(1, 11): if i == 5: continue; print(i) ne yazar? continue yerine break yazılsaydı ne yazardı?",
          unsolvedSolution: "continue ile 5 atlanır: 1, 2, 3, 4, 6, 7, 8, 9, 10 yazılır. break ile 5'te döngü tamamen biter: yalnız 1, 2, 3, 4 yazılır."
        },
        {
          id: "py-p2",
          week: "Modül 4",
          isFinal: true,
          difficulty: "Kolay → Orta",
          title: "SQLite'ta Gruplama ve Güncelleme",
          workedPrompt: "vt.db içindeki customers tablosunda birden fazla müşterisi olan şehirleri büyükten küçüğe listeleyen Python kodunu yazınız (vtVeriGruplama.py).",
          workedSteps: [
            "sqlite3.connect('vt.db') ile bağlanılır.",
            "GROUP BY city HAVING count(*) > 1 ORDER BY city DESC çalıştırılır.",
            "Döngüde satir[0] şehir, satir[1] sayı olarak yazdırılır ve close() çağrılır."
          ],
          workedCode: `import sqlite3
b = sqlite3.connect("vt.db")
sorgu = b.execute("SELECT city, COUNT(*) FROM customers GROUP BY city HAVING COUNT(*)>1 ORDER BY city DESC")
for s in sorgu: print(s[0], s[1])
b.close()`,
          unsolvedPrompt: "Şimdi sen yaz: customers tablosundan city='Ankara' olan kayıtları silen Python/sqlite3 kodunu yaz. Hangi satır unutulursa silme işlemi kalıcı olmaz?",
          unsolvedSolution: "baglanti.execute(\"DELETE FROM customers WHERE city='Ankara'\") ardından mutlaka baglanti.commit() yazılmalıdır; commit() unutulursa silme kalıcı olmaz."
        },
        {
          id: "py-p3",
          week: "Modül 5",
          isFinal: true,
          difficulty: "Orta",
          title: "NumPy Dilimleme, Boolean Maske ve argmax (np3–np7)",
          workedPrompt: "sayilar = np.array([12, 24, 36, 48, 60]) dizisinde sayilar[-1], sayilar[:3] ve sayilar[::-1] çıktıları nelerdir?",
          workedSteps: [
            "sayilar[-1] → son eleman: 60.",
            "sayilar[:3] → 0, 1, 2 indisleri: [12 24 36].",
            "sayilar[::-1] → ters dizi: [60 48 36 24 12]."
          ],
          workedCode: `a = np.arange(15).reshape(3, 5) # 3 satır, 5 sütun, ndim=2`,
          unsolvedPrompt: "Şimdi sen çöz: sicaklik = np.array([[12, 20], [14, 23], [18, 29]]) matrisinde:\n1) sicaklik.shape nedir?\n2) sicaklik[:, 1] ne döndürür?\n3) np.argmax(sicaklik[:, 1]) ne döndürür?",
          unsolvedSolution: "1) (3, 2) (3 satır, 2 sütun).\n2) Tüm satırların 1. sütunu (akşamlar): [20 23 29].\n3) En büyük değer 29'un indisi: 2 (gün numarası olarak 2 + 1 = 3. gün)."
        },
        {
          id: "py-p4",
          week: "Modül 1–2",
          isFinal: true,
          difficulty: "Kolay",
          title: "Dosyaya Dizi Yazma ve Güvenli Silme",
          workedPrompt: "ogrenciler = ['Ahmet', 'Ayşe'] listesini ogrenciler.txt dosyasının sonuna her isim yeni satırda olacak şekilde ekleyiniz.",
          workedSteps: [
            "open('ogrenciler.txt', 'a') ekleme modunda açılır.",
            "for döngüsüyle her isim + '\\n' yazılır ve f.close() yapılır."
          ],
          workedCode: `f = open("ogrenciler.txt", "a")
for o in ["Ahmet", "Ayşe"]:
    f.write(o + "\\n")
f.close()`,
          unsolvedPrompt: "Şimdi sen çöz: Dosyayı 'w' yerine 'a' modunda açmanın farkı nedir? Ve ogrenciler.txt varsa silen, yoksa 'Dosya yok' yazan os kodunu yaz.",
          unsolvedSolution: "'w' mevcut içeriği silip baştan yazar; 'a' mevcut içeriği koruyup sonuna ekler.\nif os.path.exists('ogrenciler.txt'): os.remove('ogrenciler.txt')\nelse: print('Dosya yok')"
        }
      ],
      traps: [
        { id: "py-t1", week: "M3", isFinal: true, statement: "tryExcept2.py'de listedeki '6' metin (string) olduğu için int('6') ValueError fırlatır.", isTrue: false, reason: "Yanlış! '6' sayısal karakterlerden oluştuğu için int('6') sorunsuz 6 olur; yalnızca 'engin' gibi harfli metinler ValueError verir." },
        { id: "py-t2", week: "M4", isFinal: true, statement: "sqlite3 ile UPDATE veya DELETE çalıştırırken baglanti.execute(...) tek başına veritabanını günceller.", isTrue: false, reason: "Yanlış! baglanti.commit() çağrılmadan değişiklikler kalıcı olarak diske yazılmaz." },
        { id: "py-t3", week: "M5", isFinal: true, statement: "NumPy'da np.argmax(sicaklik) dizideki en yüksek sıcaklık değerini döndürür.", isTrue: false, reason: "Yanlış! En yüksek değeri np.max() verir; np.argmax() o değerin İNDİSİNİ döndürür." },
        { id: "py-t4", week: "M2", isFinal: true, statement: "open('ogrenciler.txt', 'a') komutu dosya zaten varsa içindeki eski verileri siler.", isTrue: false, reason: "Yanlış! Eski verileri 'w' (write) siler; 'a' (append) eski veriyi koruyup sonuna ekler." },
        { id: "py-t5", week: "M1", isFinal: true, statement: "Liste metotlarında pop(0) değere göre, remove('Bursa') ise indise göre siler.", isTrue: false, reason: "Yanlış, tam tersi! pop(0) indise göre, remove('Bursa') ise değere göre siler." },
        { id: "py-t6", week: "M3", isFinal: true, statement: "try bloğunda hata fırlatıldığında finally bloğu atlanır.", isTrue: false, reason: "Yanlış! finally hata olsa da olmasa da her durumda çalışır." }
      ],
      quizzes: [
        { id: "py-q1", week: "M1", isFinal: true, q: "sehirler.insert(1, 'Bursa') ve sehirler.append('Rize') farkı nedir?", opts: ["İkisi de sona ekler", "insert belirtilen indise, append sona ekler", "insert siler, append ekler", "append başa ekler"], ans: 1, exp: "insert(indis, deger) araya/belirtilen indise, append(deger) listenin sonuna ekler." },
        { id: "py-q2", week: "M1", isFinal: true, q: "kareAlan = lambda a: a * a tanımlıysa kareAlan(6) ne döndürür?", opts: ["12", "24", "36", "Hata"], ans: 2, exp: "lambda a: a * a tek satırlık fonksiyondur; 6 * 6 = 36." },
        { id: "py-q3", week: "M2", isFinal: true, q: "Python'da bir dosyanın varlığını kontrol edip silmek için hangi modül ve fonksiyonlar kullanılır?", opts: ["sys.exists / sys.delete", "os.path.exists / os.remove", "file.exists / file.drop", "path.check / path.rm"], ans: 1, exp: "dosyaSilme.py'de os.path.exists() ve os.remove() (dizin için os.rmdir()) kullanılır." },
        { id: "py-q4", week: "M3", isFinal: true, q: "1 / int('0') ifadesi hangi hatayı fırlatır?", opts: ["ValueError", "ZeroDivisionError", "TypeError", "IndexError"], ans: 1, exp: "int('0') başarılı olup 0 üretir; 1 / 0 ise ZeroDivisionError fırlatır." },
        { id: "py-q5", week: "M4", isFinal: true, q: "sqlite3'te INSERT, UPDATE ve DELETE sonrasında mutlaka çağrılması gereken metot hangisidir?", opts: ["baglanti.save()", "baglanti.commit()", "baglanti.flush()", "baglanti.apply()"], ans: 1, exp: "Veri değiştiren SQLite işlemleri baglanti.commit() olmadan kalıcı olmaz." },
        { id: "py-q6", week: "M5", isFinal: true, q: "a = np.arange(15).reshape(3, 5) için a.ndim ve a.shape değerleri nedir?", opts: ["1 ve (15,)", "2 ve (3, 5)", "3 ve (5, 3)", "2 ve (15, 1)"], ans: 1, exp: "3 satır 5 sütunlu 2 boyutlu matristir: ndim = 2, shape = (3, 5)." },
        { id: "py-q7", week: "M5", isFinal: true, q: "notlar = np.array([35, 60, 75, 45, 90]) için np.sum(notlar >= 50) ne verir?", opts: ["225", "3", "5", "[60, 75, 90]"], ans: 1, exp: "notlar >= 50 → [False, True, True, False, True]; np.sum True'ları 1 sayarak 3 döndürür." },
        { id: "py-q8", week: "M5", isFinal: true, q: "sayilar = np.array([12, 24, 36, 48, 60]) için sayilar[::-1] sonucu nedir?", opts: ["[60, 48, 36, 24, 12]", "[12, 24, 36, 48]", "60", "Hata"], ans: 0, exp: "[::-1] dilimlemesi diziyi baştan sona ters çevirir." },
        { id: "py-q9", week: "M5", isFinal: true, q: "2 boyutlu sicaklik dizisinde (her satır gün, 0. sütun sabah, 1. sütun akşam) sadece sabah sıcaklıklarını seçen ifade hangisidir?", opts: ["sicaklik[0, :]", "sicaklik[:, 0]", "sicaklik[0]", "sicaklik[1, :]"], ans: 1, exp: "[:, 0] tüm satırların 0. sütununu seçer." },
        { id: "py-q10", week: "M5", isFinal: true, q: "np.array([18, 30, 24]) dizisinde np.argmax() hangi değeri döndürür?", opts: ["30", "1", "2", "18"], ans: 1, exp: "argmax en büyük değerin (30) bulunduğu indisi (1) döndürür." }
      ],
      flashcards: [
        { id: "py-f1", week: "M1", isFinal: true, front: "pop(i) vs remove(x) farkı?", back: "pop(i) indeks numarasına göre, remove(x) ise eleman değerine göre listeden siler." },
        { id: "py-f2", week: "M2", isFinal: true, front: "open() modları: 'r', 'w', 'a'?", back: "'r' okuma (varsayılan), 'w' sıfırdan yazma (eskiyi siler), 'a' sonuna ekleme." },
        { id: "py-f3", week: "M2", isFinal: true, front: "os.remove() vs os.rmdir()?", back: "os.remove() dosya siler, os.rmdir() boş klasör (dizin) siler." },
        { id: "py-f4", week: "M3", isFinal: true, front: "ValueError vs ZeroDivisionError?", back: "ValueError: int('abc') gibi geçersiz tür dönüşümü. ZeroDivisionError: sıfıra bölme (1/0)." },
        { id: "py-f5", week: "M4", isFinal: true, front: "sqlite3'te commit() ne zaman şarttır?", back: "INSERT, UPDATE ve DELETE komutlarının veritabanına kalıcı işlenmesi için şarttır." },
        { id: "py-f6", week: "M5", isFinal: true, front: "NumPy'da ndim, shape, size, dtype?", back: "ndim: boyut sayısı · shape: (satır, sütun) · size: toplam eleman · dtype: veri tipi." },
        { id: "py-f7", week: "M5", isFinal: true, front: "np.max() vs np.argmax()?", back: "np.max() en büyük değeri, np.argmax() en büyük değerin indeksini döndürür." },
        { id: "py-f8", week: "M5", isFinal: true, front: "sicaklik[:, 0] ne seçer?", back: "2 boyutlu NumPy dizisinde tüm satırların 0. sütununu (1. kolonu) seçer." }
      ]
    }
  ]
};
