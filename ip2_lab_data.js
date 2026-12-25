/* ============================================================================
   BLG-2105 · İNTERNET PROGRAMCILIĞI II (LARAVEL + CANLI JS/DOM)
   Sanal Deney Laboratuvarı — 10 Sınav Odaklı Deney (Murat Sarı 2026 Müfredatı)
   ============================================================================ */

window.IP2_LAB_EXPERIMENTS = [
  {
    id: "ip2-exp-01",
    num: 1,
    kind: "laravel",
    langLabel: "PHP / Laravel",
    fileName: "deney01_route_controller.php",
    title: "Route, Controller & Route Model Binding",
    shortTitle: "Route & Controller",
    weekTag: "H8 · Laravel Temel",
    examWeight: "Temel Akış",
    isFinalCore: true,
    goal: "Laravel'de isteğin web.php rotasından Controller metoduna, oradan Blade view'ına (compact) akışını kur ve Route Model Binding ile tekil kayıt getir.",
    steps: [
      "Route::get('/webtoons', [WebtoonController::class, 'index'])->name('webtoons.index'); tanımla.",
      "WebtoonController içinde index() metodunda $webtoons = Webtoon::all(); alıp return view('webtoons.index', compact('webtoons')); döndür."
    ],
    trap: "Hoca Tuzağı (Laravel): Controller dizi sözdiziminde sınıf adının sonuna ::class yazmayı unutma! Ayrıca view('webtoons.index') nokta ile klasör ayırır (.blade.php uzantısı yazılmaz).",
    starterCode: `// Deney 1: Route -> Controller -> View Akisi
// 1) Route::get('/webtoons', [WebtoonController::class, 'index'])->name('webtoons.index');
// 2) WebtoonController::index() -> Webtoon::all() + return view('webtoons.index', compact('webtoons'));

`,
    basicCode: `// routes/web.php
Route::get('/webtoons', [WebtoonController::class, 'index'])->name('webtoons.index');

// app/Http/Controllers/WebtoonController.php
class WebtoonController extends Controller {
  public function index() {
    $webtoons = Webtoon::all();
    return view('webtoons.index', compact('webtoons'));
  }
}`,
    fullSolution: `// routes/web.php
Route::get('/webtoons', [WebtoonController::class, 'index'])->name('webtoons.index');
Route::post('/webtoons', [WebtoonController::class, 'store'])->name('webtoons.store');
Route::get('/webtoons/{webtoon}', [WebtoonController::class, 'show'])->name('webtoons.show');

// app/Http/Controllers/WebtoonController.php
class WebtoonController extends Controller {
  public function index() {
    $webtoons = Webtoon::all();
    return view('webtoons.index', compact('webtoons'));
  }

  public function show(Webtoon $webtoon) {
    return view('webtoons.show', compact('webtoon'));
  }
}`,
    hint: "Route Model Binding için rota parametresi {webtoon} ile Controller parametresi (Webtoon $webtoon) aynı isimde olmalıdır; Laravel kaydı otomatik bulur (bulamazsa 404 döner).",
    basicChecks: [
      { label: "Route::get('/webtoons', [WebtoonController::class, 'index']) tanımlanmalı", test: (code) => /Route::get\s*\(\s*['"]\/webtoons['"]\s*,\s*\[\s*WebtoonController::class\s*,\s*['"]index['"]\s*\]\s*\)/.test(code) },
      { label: "Controller index() içinde return view('webtoons.index', ...) dönmeli", test: (code) => /function\s+index\s*\(\s*\)/.test(code) && /return\s+view\s*\(\s*['"]webtoons\.index['"]/.test(code) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: POST Kayıt Rotası (->name('webtoons.store'))",
        desc: "Route::post('/webtoons', [WebtoonController::class, 'store'])->name('webtoons.store'); ekle.",
        test: (code) => /Route::post\s*\(\s*['"]\/webtoons['"]\s*,\s*\[\s*WebtoonController::class\s*,\s*['"]store['"]\s*\]\s*\)[\s\S]*->name\s*\(\s*['"]webtoons\.store['"]\s*\)/.test(code)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Route Model Binding (show(Webtoon $webtoon))",
        desc: "GET /webtoons/{webtoon} rotası ve Controller içinde public function show(Webtoon $webtoon) metodunu ekle.",
        test: (code) => /\/webtoons\/\{webtoon\}/.test(code) && /function\s+show\s*\(\s*Webtoon\s+\$webtoon\s*\)/.test(code)
      }
    ]
  },

  {
    id: "ip2-exp-02",
    num: 2,
    kind: "laravel",
    langLabel: "PHP / Blade",
    fileName: "deney02_validation_csrf.php",
    title: "Form Güvenliği: @csrf, @method & Validation",
    shortTitle: "@csrf & Validation",
    weekTag: "H8 · Form & CSRF",
    examWeight: "Çok Yüksek",
    isFinalCore: true,
    goal: "Blade formunda @csrf korumasını ekle, Controller store() metodunda $request->validate(...) ile veriyi doğrula ve güvenli şekilde veritabanına kaydet.",
    steps: [
      "Blade form yorumunda veya etiketinde @csrf direktifini kullan (yoksa HTTP 419 Page Expired!).",
      "store(Request $request) içinde $validated = $request->validate(['title' => 'required|min:3', 'author' => 'required']); yaz.",
      "Webtoon::create($validated); ardından return redirect()->route('webtoons.index'); döndür."
    ],
    trap: "Hoca Tuzağı (Hafta 8): POST/PUT/DELETE formlarında @csrf unutulursa Laravel HTTP 419 Page Expired hatası fırlatır! Ayrıca HTML formları sadece GET/POST bildiği için DELETE işleminde mutlaka @method('DELETE') eklenmelidir.",
    starterCode: `<!-- Blade Form (POST) -->
<form method="POST" action="{{ route('webtoons.store') }}">
  <!-- CSRF korumasini unutma! -->
</form>

// Controller store() metodu
public function store(Request $request) {
  // $request->validate(...) -> Webtoon::create(...) -> redirect()
}
`,
    basicCode: `<!-- Blade Form (POST) -->
<form method="POST" action="{{ route('webtoons.store') }}">
  @csrf
  <input type="text" name="title" value="{{ old('title') }}">
</form>

// Controller store() metodu
public function store(Request $request) {
  $validated = $request->validate([
    'title' => 'required|min:3',
    'author' => 'required'
  ]);
  Webtoon::create($validated);
  return redirect()->route('webtoons.index');
}`,
    fullSolution: `<!-- Blade Form (POST & DELETE) -->
<form method="POST" action="{{ route('webtoons.store') }}">
  @csrf
  <input type="text" name="title" value="{{ old('title') }}">
</form>

<form method="POST" action="{{ route('webtoons.destroy', $webtoon) }}">
  @csrf
  @method('DELETE')
</form>

// Controller store() ve destroy()
public function store(Request $request) {
  $validated = $request->validate([
    'title' => 'required|min:3',
    'author' => 'required',
    'rating' => 'required|integer|min:1|max:5'
  ]);
  Webtoon::create($validated);
  return redirect()->route('webtoons.index')->with('success', 'Eklendi!');
}

public function destroy(Webtoon $webtoon) {
  $webtoon->delete();
  return redirect()->route('webtoons.index')->with('success', 'Silindi!');
}`,
    hint: "Silme için formda @method('DELETE') ve Controller'da $webtoon->delete(); yaz. Flash mesajı redirect()->route(...)->with('success', '...') ile eklenir.",
    basicChecks: [
      { label: "Blade formunda @csrf direktifi bulunmalı (419 koruması)", test: (code) => /@csrf/.test(code) },
      { label: "$request->validate([...]) ile title ve author doğrulanmalı", test: (code) => /\$request->validate\s*\(\s*\[/.test(code) && /['"]title['"]/.test(code) && /required/.test(code) },
      { label: "Webtoon::create(...) ve redirect()->route(...) yazılmalı", test: (code) => /Webtoon::create\s*\(/.test(code) && /redirect\s*\(\s*\)->route\s*\(/.test(code) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: rating (integer|min:1|max:5) + Flash Mesaj (->with)",
        desc: "Validation içine rating için integer|min:1|max:5 kuralı ve redirect sonuna ->with('success', ...) ekle.",
        test: (code) => /['"]rating['"]/.test(code) && /integer/.test(code) && /max:5/.test(code) && /->with\s*\(\s*['"]success['"]/.test(code)
      },
      {
        id: "e2",
        title: "Ek Görev 2: DELETE Formu (@method('DELETE')) + destroy()",
        desc: "Blade'de @method('DELETE') ve Controller'da $webtoon->delete() ekle.",
        test: (code) => /@method\s*\(\s*['"]DELETE['"]\s*\)/.test(code) && /\$webtoon->delete\s*\(\s*\)/.test(code)
      }
    ]
  },

  {
    id: "ip2-exp-03",
    num: 3,
    kind: "laravel",
    langLabel: "PHP / Laravel",
    fileName: "deney03_one_to_many.php",
    title: "1:N İlişki: foreignId (CASCADE) + hasMany / belongsTo",
    shortTitle: "1:N Migration & Eloquent",
    weekTag: "H9 · Eloquent 1:N",
    examWeight: "Çok Yüksek",
    isFinalCore: true,
    goal: "Bir Webtoon'un birden çok Bölümü (Chapter) olan 1:N ilişkiyi kur: chapters tablosuna foreignId()->constrained()->onDelete('cascade') ve iki modele hasMany/belongsTo ekle.",
    steps: [
      "Schema::create('chapters', ...) içinde $table->foreignId('webtoon_id')->constrained()->onDelete('cascade'); tanımla.",
      "Webtoon modelinde public function chapters() { return $this->hasMany(Chapter::class); } yaz.",
      "Chapter modelinde public function webtoon() { return $this->belongsTo(Webtoon::class); } yaz."
    ],
    trap: "Hoca Tuzağı (Hafta 9): Yabancı anahtar (webtoon_id) HER ZAMAN 'çok' olan taraftaki tabloda (chapters) durur! 'Bir' olan taraf hasMany, 'çok' olan (FK taşıyan) taraf belongsTo kullanır.",
    starterCode: `// Deney 3: 1:N Migration ve Eloquent Iliskisi (Webtoon -> Chapters)
Schema::create('chapters', function (Blueprint $table) {
  $table->id();
  // foreignId('webtoon_id')->constrained()->onDelete('cascade') ekle
  $table->timestamps();
});

// Webtoon (hasMany) ve Chapter (belongsTo) modellerini yaz
`,
    basicCode: `Schema::create('chapters', function (Blueprint $table) {
  $table->id();
  $table->foreignId('webtoon_id')->constrained()->onDelete('cascade');
  $table->string('title');
  $table->timestamps();
});

class Webtoon extends Model {
  public function chapters() {
    return $this->hasMany(Chapter::class);
  }
}

class Chapter extends Model {
  public function webtoon() {
    return $this->belongsTo(Webtoon::class);
  }
}`,
    fullSolution: `Schema::create('chapters', function (Blueprint $table) {
  $table->id();
  $table->foreignId('webtoon_id')->constrained()->onDelete('cascade');
  $table->string('title');
  $table->integer('chapter_no');
  $table->timestamps();
});

class Webtoon extends Model {
  protected $fillable = ['title', 'author'];
  public function chapters() {
    return $this->hasMany(Chapter::class);
  }
}

class Chapter extends Model {
  protected $fillable = ['webtoon_id', 'title', 'chapter_no'];
  public function webtoon() {
    return $this->belongsTo(Webtoon::class);
  }
}

// Iliski uzerinden yeni bolum ekleme:
$webtoon->chapters()->create(['title' => 'Bölüm 1', 'chapter_no' => 1]);`,
    hint: "Modelde toplu atama (Mass Assignment) izni için protected $fillable = [...]; tanımla ve ilişki üzerinden kayıt için $webtoon->chapters()->create([...]); kullan.",
    basicChecks: [
      { label: "chapters migration'ında foreignId('webtoon_id')->constrained() + cascade olmalı", test: (code) => /foreignId\s*\(\s*['"]webtoon_id['"]\s*\)->constrained\s*\(\s*\)->(?:onDelete\s*\(\s*['"]cascade['"]\s*\)|cascadeOnDelete\s*\(\s*\))/.test(code) },
      { label: "Webtoon içinde $this->hasMany(Chapter::class) yazılmalı", test: (code) => /\$this->hasMany\s*\(\s*Chapter::class\s*\)/.test(code) },
      { label: "Chapter içinde $this->belongsTo(Webtoon::class) yazılmalı", test: (code) => /\$this->belongsTo\s*\(\s*Webtoon::class\s*\)/.test(code) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: chapter_no Sütunu + $fillable Koruması",
        desc: "Migration'a $table->integer('chapter_no') ve modellere protected $fillable ekle.",
        test: (code) => /integer\s*\(\s*['"]chapter_no['"]\s*\)/.test(code) && /\$fillable\s*=/.test(code)
      },
      {
        id: "e2",
        title: "Ek Görev 2: İlişki Üzerinden Kayıt ($webtoon->chapters()->create)",
        desc: "Doğrudan ilişki üzerinden yeni bölüm ekleyen $webtoon->chapters()->create([...]) satırını yaz.",
        test: (code) => /\$webtoon->chapters\s*\(\s*\)->create\s*\(/.test(code)
      }
    ]
  },

  {
    id: "ip2-exp-04",
    num: 4,
    kind: "laravel",
    langLabel: "PHP / Laravel",
    fileName: "deney04_final_many_to_many.php",
    title: "⭐ Final Provası S1 (40p): M:N Pivot (CASCADE) + belongsToMany",
    shortTitle: "⭐ Final M:N (40p)",
    weekTag: "⭐ Final 40p",
    examWeight: "FİNAL PROVASI S1",
    isFinalCore: true,
    goal: "Murat Sarı'nın kapsamlı IP2 final provasındaki 40 puanlık 1. sorusunu çöz: Student ↔ Course için course_student pivot migration'ı (onDelete('cascade')) ve her iki modelde belongsToMany yaz!",
    steps: [
      "Schema::create('course_student', ...) içinde course_id ve student_id sütunlarını foreignId()->constrained()->onDelete('cascade') ile tanımla (alfabetik sıra: course_student!).",
      "Student modelinde public function courses() { return $this->belongsToMany(Course::class); } yaz.",
      "Course modelinde public function students() { return $this->belongsToMany(Student::class); } yaz."
    ],
    trap: "Hoca Tuzağı (Final Provası S1): Laravel'de ara (pivot) tablo adı iki modelin tekil adlarının ALFABETİK birleşimidir: student_course değil 'course_student'! Ayrıca 'silinen öğrenci/ders tutarsızlığa yol açmasın' şartı birebir ->onDelete('cascade') demektir!",
    starterCode: `// Deney 4: IP2 Final Provasi Soru 1 (40 Puan)
// 1) Pivot Migration: course_student (course_id + student_id + cascade)
Schema::create('course_student', function (Blueprint $table) {
  $table->id();
  // TODO: foreignId + constrained + onDelete('cascade')
  $table->timestamps();
});

// 2) Student::courses() ve Course::students() belongsToMany iliskileri
`,
    basicCode: `Schema::create('course_student', function (Blueprint $table) {
  $table->id();
  $table->foreignId('course_id')->constrained()->onDelete('cascade');
  $table->foreignId('student_id')->constrained()->onDelete('cascade');
  $table->timestamps();
});

class Student extends Model {
  public function courses() {
    return $this->belongsToMany(Course::class);
  }
}

class Course extends Model {
  public function students() {
    return $this->belongsToMany(Student::class);
  }
}`,
    fullSolution: `Schema::create('course_student', function (Blueprint $table) {
  $table->id();
  $table->foreignId('course_id')->constrained()->onDelete('cascade');
  $table->foreignId('student_id')->constrained()->onDelete('cascade');
  $table->unique(['course_id', 'student_id']);
  $table->timestamps();
});

class Student extends Model {
  public function courses() {
    return $this->belongsToMany(Course::class);
  }
}

class Course extends Model {
  public function students() {
    return $this->belongsToMany(Student::class);
  }
}

// Ogrenciye ders baglama / guncelleme:
$student->courses()->attach($courseId);
$student->courses()->sync([1, 2]);`,
    hint: "Aynı öğrencinin aynı derse iki kez kaydolmasını engellemek için $table->unique(['course_id', 'student_id']); ekle. Bağlama için attach() veya sync() kullanılır.",
    basicChecks: [
      { label: "Pivot tablo adı 'course_student' olmalı", test: (code) => /Schema::create\s*\(\s*['"]course_student['"]/.test(code) },
      { label: "course_id ve student_id her ikisi de constrained() + cascade ile tanımlanmalı", test: (code) => /foreignId\s*\(\s*['"]course_id['"]\s*\)->constrained\s*\(\s*\)->(?:onDelete\s*\(\s*['"]cascade['"]\s*\)|cascadeOnDelete\s*\(\s*\))/.test(code) && /foreignId\s*\(\s*['"]student_id['"]\s*\)->constrained\s*\(\s*\)->(?:onDelete\s*\(\s*['"]cascade['"]\s*\)|cascadeOnDelete\s*\(\s*\))/.test(code) },
      { label: "Student::courses() ve Course::students() belongsToMany döndürmeli", test: (code) => /\$this->belongsToMany\s*\(\s*Course::class\s*\)/.test(code) && /\$this->belongsToMany\s*\(\s*Student::class\s*\)/.test(code) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: Çift Kaydı Önleyen unique(['course_id', 'student_id'])",
        desc: "Pivot tabloya $table->unique(['course_id', 'student_id']); kısıtını ekle.",
        test: (code) => /->unique\s*\(\s*\[\s*['"]course_id['"]\s*,\s*['"]student_id['"]\s*\]\s*\)/.test(code)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Pivot Kayıt İşlemleri (attach / sync)",
        desc: "$student->courses()->attach(...) veya sync([...]) ile öğrenciyi derse bağla.",
        test: (code) => /\$student->courses\s*\(\s*\)->(attach|sync)\s*\(/.test(code)
      }
    ]
  },

  {
    id: "ip2-exp-05",
    num: 5,
    kind: "laravel",
    langLabel: "PHP / Laravel",
    fileName: "deney05_eager_paginate.php",
    title: "N+1 Çözümü (Eager Loading with) & Pagination",
    shortTitle: "N+1 & Pagination",
    weekTag: "H10 · Performans",
    examWeight: "Yüksek",
    isFinalCore: true,
    goal: "Döngüde 101 sorgu atan N+1 performans tuzağını with('chapters') ile 2 sorguya düşür ve arama parametresini kaybetmeyen paginate(5)->withQueryString() yaz.",
    steps: [
      "Webtoon::with('chapters')->paginate(5)->withQueryString() sorgusunu yaz.",
      "Sağdaki Laravel Simülatöründe sorgu sayısının '101 sorgu (N+1)' yerine '2 sorgu (Eager)' olduğunu doğrula."
    ],
    trap: "Hoca Tuzağı (Hafta 10): paginate(5) tek başına yazılırsa 2. sayfaya geçtiğinde arama parametresi (?q=solo) KAYBOLUR! Korumak için sonuna mutlaka ->withQueryString() eklenir.",
    starterCode: `// Deney 5: Eager Loading (with) + Arama + paginate()->withQueryString()
public function index(Request $request) {
  // Webtoon::with('chapters') ile N+1'i coz ve paginate(5)->withQueryString() kullan
}
`,
    basicCode: `public function index(Request $request) {
  $webtoons = Webtoon::with('chapters')
    ->paginate(5)
    ->withQueryString();

  return view('webtoons.index', compact('webtoons'));
}`,
    fullSolution: `public function index(Request $request) {
  $q = $request->input('q');

  $webtoons = Webtoon::with('chapters')
    ->withCount('chapters')
    ->when($q, function ($query, $q) {
      $query->where('title', 'like', '%' . $q . '%');
    })
    ->latest()
    ->paginate(5)
    ->withQueryString();

  return view('webtoons.index', compact('webtoons'));
}`,
    hint: "Arama için when($q, fn($query) => $query->where('title', 'like', '%'.$q.'%')) veya if ($q) kullanabilirsin. Bölüm sayısını tek sorguda almak için ->withCount('chapters') ve en yeniler için ->latest() ekle.",
    basicChecks: [
      { label: "Eager loading için with('chapters') kullanılmalı", test: (code) => /::with\s*\(\s*['"]chapters['"]/.test(code) },
      { label: "paginate(...) ve ->withQueryString() zincirlenmeli", test: (code) => /->paginate\s*\(\s*\d+\s*\)/.test(code) && /->withQueryString\s*\(\s*\)/.test(code) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: LIKE Arama Filtresi (where('title', 'like', ...))",
        desc: "Kullanıcıdan gelen $q parametresiyle başlıkta LIKE araması yap.",
        test: (code) => /where\s*\(\s*['"]title['"]\s*,\s*['"]like['"]/i.test(code)
      },
      {
        id: "e2",
        title: "Ek Görev 2: withCount('chapters') + latest() Sıralaması",
        desc: "Her webtoon'un bölüm adedini withCount('chapters') ile ve en yenileri latest() ile getir.",
        test: (code) => /->withCount\s*\(\s*['"]chapters['"]\s*\)/.test(code) && /->latest\s*\(\s*\)/.test(code)
      }
    ]
  },

  {
    id: "ip2-exp-06",
    num: 6,
    kind: "laravel",
    langLabel: "PHP / Laravel",
    fileName: "deney06_auth_policy.php",
    title: "Auth Middleware, Auth::id() & Yetki (403)",
    shortTitle: "Auth & 403 Yetki",
    weekTag: "H11 · Güvenlik",
    examWeight: "Yüksek",
    isFinalCore: true,
    goal: "Giriş yapmamış kullanıcıları auth middleware ile koru, yeni kayda Auth::id() ata ve başkasının kaydını silmeye çalışanı abort(403) ile engelle.",
    steps: [
      "Route::middleware('auth')->group(function () { ... }); ile korunan rotaları sar.",
      "store() içinde 'user_id' => Auth::id() (formdan gizli alanla DEĞİL!) ataması yap."
    ],
    trap: "Hoca Tuzağı (Hafta 11): Kullanıcı kimliği ASLA formdan gelen hidden input ile alınmaz (sahtelenebilir!); sunucu tarafında mutlaka Auth::id() kullanılır. Başkasının kaydına dokunmada 404 değil 403 Forbidden (abort(403)) dönülür.",
    starterCode: `// Deney 6: auth Middleware + Auth::id() + Sahiplik Kontrolu (403)
// 1) Route::middleware('auth')->group(...)
// 2) store() icinde 'user_id' => Auth::id()

`,
    basicCode: `Route::middleware('auth')->group(function () {
  Route::post('/webtoons', [WebtoonController::class, 'store']);
  Route::delete('/webtoons/{webtoon}', [WebtoonController::class, 'destroy']);
});

public function store(Request $request) {
  $data = $request->validate(['title' => 'required']);
  $data['user_id'] = Auth::id();
  Webtoon::create($data);
  return redirect()->route('webtoons.index');
}`,
    fullSolution: `Route::middleware('auth')->group(function () {
  Route::post('/webtoons', [WebtoonController::class, 'store']);
  Route::delete('/webtoons/{webtoon}', [WebtoonController::class, 'destroy']);
});

public function store(Request $request) {
  $data = $request->validate(['title' => 'required']);
  $data['user_id'] = Auth::id();
  Webtoon::create($data);
  return redirect()->route('webtoons.index');
}

public function destroy(Webtoon $webtoon) {
  if ($webtoon->user_id !== Auth::id()) {
    abort(403);
  }
  $webtoon->delete();
  return redirect()->route('webtoons.index');
}

public function logout(Request $request) {
  Auth::logout();
  $request->session()->invalidate();
  $request->session()->regenerateToken();
  return redirect('/');
}`,
    hint: "Sahiplik kontrolü: if ($webtoon->user_id !== Auth::id()) { abort(403); }. Çıkış (logout) güvenliği için Auth::logout(); $request->session()->invalidate(); $request->session()->regenerateToken(); sırasını kullan.",
    basicChecks: [
      { label: "Route::middleware('auth')->group(...) tanımlanmalı", test: (code) => /Route::middleware\s*\(\s*['"]auth['"]\s*\)->group/.test(code) },
      { label: "Kullanıcı ID sunucuda Auth::id() ile atanmalı", test: (code) => /Auth::id\s*\(\s*\)/.test(code) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: Sahiplik Kontrolü & abort(403)",
        desc: "destroy() içinde $webtoon->user_id !== Auth::id() ise abort(403); çağır.",
        test: (code) => /user_id\s*!==?\s*Auth::id\s*\(\s*\)/.test(code) && /abort\s*\(\s*403\s*\)/.test(code)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Güvenli Logout (invalidate + regenerateToken)",
        desc: "logout() içinde Auth::logout(), session()->invalidate() ve session()->regenerateToken() çağır.",
        test: (code) => /Auth::logout\s*\(\s*\)/.test(code) && /->invalidate\s*\(\s*\)/.test(code) && /->regenerateToken\s*\(\s*\)/.test(code)
      }
    ]
  },

  {
    id: "ip2-exp-07",
    num: 7,
    kind: "dom",
    langLabel: "JavaScript (DOM)",
    fileName: "deney07_js_dom_temel.js",
    title: "Canlı JS & DOM: Seçim, addEventListener & textContent",
    shortTitle: "JS DOM & Olaylar",
    weekTag: "H13 · Canlı JS",
    examWeight: "Çok Yüksek",
    isFinalCore: true,
    goal: "Hazır HTML üzerinde tek satır HTML yazmadan saf JavaScript ile #adInput değerini oku, #selamlaBtn tıklanınca #cikti alanına selam yaz ve sağdaki canlı ekranda test et!",
    steps: [
      "getElementById('adInput'), getElementById('selamlaBtn') ve getElementById('cikti') elementlerini seç (# koyma!).",
      "selamlaBtn.addEventListener('click', () => { ... }) içinde cikti.textContent = 'Merhaba ' + ad + '!'; yaz.",
      "Sağdaki canlı mini sayfada adını yazıp butona bas!"
    ],
    trap: "Hoca Tuzağı (JS DOM): document.getElementById('cikti') içine '#' KONULMAZ ('#cikti' yazarsan null döner)! '#' yalnız querySelector('#cikti') içinde kullanılır. Ayrıca XSS güvenliği için düz metinde innerHTML değil textContent tercih edilir.",
    htmlPreview: `<div class="demo-box">
  <label for="adInput" class="demo-label">Adınız:</label>
  <div class="demo-row">
    <input id="adInput" type="text" placeholder="Örn. Ahmet" value="Ahmet" />
    <button id="selamlaBtn" type="button">Selamla</button>
  </div>
  <div class="demo-meta">Karakter sayısı: <strong id="karakterSayisi">5</strong></div>
  <p id="cikti" class="demo-out">Henüz tıklanmadı.</p>
</div>`,
    starterCode: `// Deney 7: Hazir HTML uzerine saf JS (HTML yazma!)
// Element ID'leri: adInput, selamlaBtn, cikti, karakterSayisi

const adInput = document.getElementById("adInput");
const selamlaBtn = document.getElementById("selamlaBtn");
const cikti = document.getElementById("cikti");

// selamlaBtn click dinleyicisi ekle:
`,
    basicCode: `const adInput = document.getElementById("adInput");
const selamlaBtn = document.getElementById("selamlaBtn");
const cikti = document.getElementById("cikti");

selamlaBtn.addEventListener("click", () => {
  const ad = adInput.value.trim();
  cikti.textContent = "Merhaba " + ad + "!";
});`,
    fullSolution: `const adInput = document.getElementById("adInput");
const selamlaBtn = document.getElementById("selamlaBtn");
const cikti = document.getElementById("cikti");
const karakterSayisi = document.getElementById("karakterSayisi");

selamlaBtn.addEventListener("click", () => {
  const ad = adInput.value.trim();
  if (ad === "") {
    cikti.textContent = "Lütfen adınızı girin!";
    cikti.style.color = "red";
  } else {
    cikti.textContent = "Merhaba " + ad + "!";
    cikti.style.color = "green";
  }
});

adInput.addEventListener("input", () => {
  karakterSayisi.textContent = adInput.value.length;
});`,
    hint: "Canlı karakter sayacı için adInput.addEventListener('input', () => { karakterSayisi.textContent = adInput.value.length; }); ekle.",
    basicChecks: [
      { label: "getElementById ve addEventListener('click', ...) kullanılmalı", test: (code) => /getElementById\s*\(\s*['"]selamlaBtn['"]\s*\)|querySelector\s*\(\s*['"]#selamlaBtn['"]\s*\)/.test(code) && /addEventListener\s*\(\s*['"]click['"]/.test(code) },
      { label: "Canlı Test: 'Ahmet' yazılıp tıklanınca #cikti 'Merhaba Ahmet!' olmalı", test: (code, res) => Boolean(res.domReport && res.domReport.greetOk) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: Boş Giriş Uyarısı + Kırmızı/Yeşil Renk",
        desc: "Input boş bırakılıp tıklanınca kırmızı renkli uyarı yaz; doluysa yeşil renk ver.",
        test: (code, res) => Boolean(res.domReport && res.domReport.emptyWarnOk)
      },
      {
        id: "e2",
        title: "Ek Görev 2: input Olayıyla Canlı Karakter Sayacı",
        desc: "adInput üzerinde 'input' olayıyla #karakterSayisi içeriğini canlı uzunlukla güncelle.",
        test: (code, res) => Boolean(res.domReport && res.domReport.charCountOk)
      }
    ],
    domTest(doc) {
      const inp = doc.getElementById("adInput");
      const btn = doc.getElementById("selamlaBtn");
      const out = doc.getElementById("cikti");
      const cnt = doc.getElementById("karakterSayisi");
      const rep = { greetOk: false, emptyWarnOk: false, charCountOk: false };
      if (!inp || !btn || !out) return rep;
      inp.value = "Ahmet";
      btn.click();
      rep.greetOk = /Merhaba\s+Ahmet/i.test(out.textContent || "");
      inp.value = "   ";
      btn.click();
      rep.emptyWarnOk = /girin|boş|bos|uyarı|hata/i.test(out.textContent || "") && (out.style.color === "red" || /rgb\(255,\s*0,\s*0\)/.test(out.style.color));
      inp.value = "Canakkale";
      inp.dispatchEvent(new doc.defaultView.Event("input", { bubbles: true }));
      rep.charCountOk = cnt && String(cnt.textContent).trim() === "9";
      // Reset nice display state
      inp.value = "Ahmet";
      inp.dispatchEvent(new doc.defaultView.Event("input", { bubbles: true }));
      btn.click();
      return rep;
    }
  },

  {
    id: "ip2-exp-08",
    num: 8,
    kind: "dom",
    langLabel: "JavaScript (DOM)",
    fileName: "deney08_final_js_sayac.js",
    title: "⭐ Final Provası S2 (60p): Canlı Sayaç & Renk Mantığı",
    shortTitle: "⭐ Final JS Sayaç (60p)",
    weekTag: "⭐ Final 60p",
    examWeight: "FİNAL PROVASI S2",
    isFinalCore: true,
    goal: "Murat Sarı'nın kapsamlı IP2 final provasındaki 60 PUANLIK 2. sorusu! Hazır HTML üzerinde (+1 / -1) sayaç yaz: sayı > 0 yeşil (green), < 0 kırmızı (red), === 0 siyah (black) olsun!",
    steps: [
      "let sayac = 0; tanımla; #sayi, #arttir ve #azalt elementlerini seç.",
      "guncelle() fonksiyonu yaz: sayiEl.textContent = sayac; ardından >0 green, <0 red, ===0 black rengi ata.",
      "#arttir tıklanınca sayac++ + guncelle(), #azalt tıklanınca sayac-- + guncelle() çağır!"
    ],
    trap: "Hoca Tuzağı (Final Provası S2 — 60 Puan!): HTML zaten sınav kâğıdında hazır veriliyor, SIFIR HTML yazıyorsun! Renk güncellerken her tıklamada 3 durumu (pozitif/negatif/sıfır) tek guncelle() fonksiyonunda toplamak hem temizdir hem 0'a dönünce rengin takılı kalmasını önler.",
    htmlPreview: `<div class="demo-box counter-box">
  <div class="counter-label">Final Provası · Hazır HTML Sayacı</div>
  <h1 id="sayi" class="counter-num" style="color: black;">0</h1>
  <div class="demo-row center">
    <button id="azalt" type="button" class="btn-neg">− Azalt</button>
    <button id="sifirla" type="button" class="btn-neu">↺ Sıfırla</button>
    <button id="arttir" type="button" class="btn-pos">+ Artır</button>
  </div>
</div>`,
    starterCode: `// Deney 8: IP2 Final Provasi Soru 2 (60 Puan!)
// Hazir HTML ID'leri: sayi, azalt, arttir, sifirla
// Pozitif -> green | Negatif -> red | Sifir -> black

let sayac = 0;
const sayiEl = document.getElementById("sayi");
const arttirBtn = document.getElementById("arttir");
const azaltBtn = document.getElementById("azalt");

// guncelle() fonksiyonunu ve click olaylarini yaz:
`,
    basicCode: `let sayac = 0;
const sayiEl = document.getElementById("sayi");
const arttirBtn = document.getElementById("arttir");
const azaltBtn = document.getElementById("azalt");

function guncelle() {
  sayiEl.textContent = sayac;
  if (sayac > 0) {
    sayiEl.style.color = "green";
  } else if (sayac < 0) {
    sayiEl.style.color = "red";
  } else {
    sayiEl.style.color = "black";
  }
}

arttirBtn.addEventListener("click", () => {
  sayac++;
  guncelle();
});

azaltBtn.addEventListener("click", () => {
  sayac--;
  guncelle();
});`,
    fullSolution: `let sayac = 0;
const sayiEl = document.getElementById("sayi");
const arttirBtn = document.getElementById("arttir");
const azaltBtn = document.getElementById("azalt");
const sifirlaBtn = document.getElementById("sifirla");

function guncelle() {
  sayiEl.textContent = sayac;
  if (sayac > 0) {
    sayiEl.style.color = "green";
  } else if (sayac < 0) {
    sayiEl.style.color = "red";
  } else {
    sayiEl.style.color = "black";
  }
}

arttirBtn.addEventListener("click", () => {
  if (sayac < 5) {
    sayac++;
    guncelle();
  }
});

azaltBtn.addEventListener("click", () => {
  if (sayac > -5) {
    sayac--;
    guncelle();
  }
});

sifirlaBtn.addEventListener("click", () => {
  sayac = 0;
  guncelle();
});`,
    hint: "Sıfırla butonu için sifirlaBtn.addEventListener('click', () => { sayac = 0; guncelle(); }); ekle. Limit koruması için if (sayac < 5) ve if (sayac > -5) kullan.",
    basicChecks: [
      { label: "Canlı Tıklama: 2 kez '+' basınca değer '2' ve renk 'green' olmalı", test: (code, res) => Boolean(res.domReport && res.domReport.posOk) },
      { label: "Canlı Tıklama: 3 kez '−' basınca değer '-1' ve renk 'red' olmalı", test: (code, res) => Boolean(res.domReport && res.domReport.negOk) },
      { label: "Canlı Tıklama: Tekrar '+' basıp 0'a dönünce değer '0' ve renk 'black' olmalı", test: (code, res) => Boolean(res.domReport && res.domReport.zeroOk) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: Sıfırla Butonu (#sifirla -> 0 ve black)",
        desc: "#sifirla tıklanınca sayacı 0 yap ve rengi black olarak güncelle.",
        test: (code, res) => Boolean(res.domReport && res.domReport.resetOk)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Alt/Üst Limit Koruması (-5 ile +5 arası)",
        desc: "Sayaç +5'i geçemesin ve -5'in altına inemesin.",
        test: (code, res) => Boolean(res.domReport && res.domReport.limitOk)
      }
    ],
    domTest(doc) {
      const num = doc.getElementById("sayi");
      const inc = doc.getElementById("arttir");
      const dec = doc.getElementById("azalt");
      const rst = doc.getElementById("sifirla");
      const rep = { posOk: false, negOk: false, zeroOk: false, resetOk: false, limitOk: false };
      if (!num || !inc || !dec) return rep;
      const isCol = (el, name) => (el.style.color || "").toLowerCase() === name;

      inc.click(); inc.click();
      rep.posOk = String(num.textContent).trim() === "2" && isCol(num, "green");

      dec.click(); dec.click(); dec.click();
      rep.negOk = String(num.textContent).trim() === "-1" && isCol(num, "red");

      inc.click();
      rep.zeroOk = String(num.textContent).trim() === "0" && isCol(num, "black");

      inc.click(); inc.click();
      if (rst) rst.click();
      rep.resetOk = String(num.textContent).trim() === "0" && isCol(num, "black");

      for (let k = 0; k < 8; k++) inc.click();
      const maxVal = Number(num.textContent);
      for (let k = 0; k < 15; k++) dec.click();
      const minVal = Number(num.textContent);
      rep.limitOk = maxVal === 5 && minVal === -5;

      // Leave counter at clean +1 green for nice preview
      if (rst) rst.click();
      else { for (let k = 0; k < 6; k++) inc.click(); }
      if (Number(num.textContent) === 0) inc.click();
      return rep;
    }
  },

  {
    id: "ip2-exp-09",
    num: 9,
    kind: "dom",
    langLabel: "JavaScript (DOM)",
    fileName: "deney09_js_liste.js",
    title: "Form preventDefault(), createElement & Eleman Silme",
    shortTitle: "JS Form & Liste",
    weekTag: "H13 · Dinamik DOM",
    examWeight: "Yüksek",
    isFinalCore: true,
    goal: "Hazır HTML formunda sayfanın yenilenmesini e.preventDefault() ile durdur, yeni görevi document.createElement('li') ile listeye ekle ve her satıra silme butonu bağla!",
    steps: [
      "gorevForm.addEventListener('submit', (e) => { e.preventDefault(); ... }) yaz.",
      "Metin boş değilse const li = document.createElement('li'); li.textContent = metin; gorevListe.appendChild(li); yap ve input'u temizle."
    ],
    trap: "Hoca Tuzağı (JS Form): Formun submit olayında e.preventDefault() yazmazsan tarayıcı sayfayı yeniden yükler ve eklediğin liste elemanı anında kaybolur!",
    htmlPreview: `<div class="demo-box">
  <form id="gorevForm" class="demo-row">
    <input id="gorevInput" type="text" placeholder="Yeni görev yaz..." />
    <button type="submit">Ekle</button>
  </form>
  <p id="hataMesaji" class="demo-err"></p>
  <ul id="gorevListe" class="demo-list"></ul>
</div>`,
    starterCode: `// Deney 9: Form preventDefault() + createElement + Silme
// Hazir ID'ler: gorevForm, gorevInput, gorevListe, hataMesaji

const form = document.getElementById("gorevForm");
const input = document.getElementById("gorevInput");
const liste = document.getElementById("gorevListe");
const hata = document.getElementById("hataMesaji");

form.addEventListener("submit", (e) => {
  // e.preventDefault() ve yeni <li> ekleme kodunu yaz:
});
`,
    basicCode: `const form = document.getElementById("gorevForm");
const input = document.getElementById("gorevInput");
const liste = document.getElementById("gorevListe");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const metin = input.value.trim();
  if (metin === "") return;

  const li = document.createElement("li");
  li.textContent = metin;
  liste.appendChild(li);
  input.value = "";
});`,
    fullSolution: `const form = document.getElementById("gorevForm");
const input = document.getElementById("gorevInput");
const liste = document.getElementById("gorevListe");
const hata = document.getElementById("hataMesaji");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const metin = input.value.trim();
  if (metin === "") {
    hata.textContent = "Görev boş olamaz!";
    return;
  }
  hata.textContent = "";

  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = metin;

  const silBtn = document.createElement("button");
  silBtn.textContent = "Sil";
  silBtn.type = "button";
  silBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(silBtn);
  liste.appendChild(li);
  input.value = "";
});`,
    hint: "Her <li> içine const silBtn = document.createElement('button'); silBtn.textContent = 'Sil'; silBtn.addEventListener('click', () => li.remove()); ekleyip li.appendChild(silBtn) yap.",
    basicChecks: [
      { label: "submit olayında e.preventDefault() çağrılmalı", test: (code) => /preventDefault\s*\(\s*\)/.test(code) },
      { label: "Canlı Test: Yeni görev gönderilince #gorevListe içinde <li> oluşmalı ve input temizlenmeli", test: (code, res) => Boolean(res.domReport && res.domReport.addOk) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: Boş Gönderimde #hataMesaji Uyarısı",
        desc: "Boş metinle gönderilince #hataMesaji içine uyarı yaz, geçerli görevde temizle.",
        test: (code, res) => Boolean(res.domReport && res.domReport.emptyErrOk)
      },
      {
        id: "e2",
        title: "Ek Görev 2: Satır İçi 'Sil' Butonu (li.remove())",
        desc: "Eklenen her <li> içine 'Sil' butonu koy; tıklanınca o görev listeden silinsin.",
        test: (code, res) => Boolean(res.domReport && res.domReport.deleteOk)
      }
    ],
    domTest(doc) {
      const form = doc.getElementById("gorevForm");
      const inp = doc.getElementById("gorevInput");
      const ul = doc.getElementById("gorevListe");
      const err = doc.getElementById("hataMesaji");
      const rep = { addOk: false, emptyErrOk: false, deleteOk: false };
      if (!form || !inp || !ul) return rep;

      const submitForm = () => {
        const ev = new doc.defaultView.Event("submit", { bubbles: true, cancelable: true });
        form.dispatchEvent(ev);
      };

      // Test empty error
      inp.value = "  ";
      submitForm();
      rep.emptyErrOk = err && (err.textContent || "").trim().length > 0 && ul.children.length === 0;

      // Test add
      inp.value = "OOP tekrar yap";
      submitForm();
      rep.addOk = ul.children.length === 1 && /OOP tekrar yap/.test(ul.children[0].textContent || "") && inp.value === "";

      // Test delete button
      const delBtn = ul.children[0] && ul.children[0].querySelector("button");
      if (delBtn) {
        delBtn.click();
        rep.deleteOk = ul.children.length === 0;
      }

      // Leave 1 sample item visible
      inp.value = "IP2 Final Çalış";
      submitForm();
      return rep;
    }
  },

  {
    id: "ip2-exp-10",
    num: 10,
    kind: "dom",
    langLabel: "JavaScript (async/fetch)",
    fileName: "deney10_js_fetch.js",
    title: "async / await, fetch() & JSON API Kartları",
    shortTitle: "JS fetch & JSON API",
    weekTag: "H14 · REST & fetch",
    examWeight: "Yüksek",
    isFinalCore: true,
    goal: "Çevrimdışı sanal REST API'den (/api/dersler) async/await ve fetch() ile JSON verisi çek, response.ok kontrolü yap ve dersleri canlı DOM listesine bas!",
    steps: [
      "yukleBtn tıklanınca async () => { ... } içinde const res = await fetch('/api/dersler'); yaz.",
      "const dersler = await res.json(); ile gelen diziyi dönüp #dersListe içine <li> olarak ekle."
    ],
    trap: "Hoca Tuzağı (Hafta 14): fetch() doğrudan veriyi değil bir Promise<Response> döndürür! İki kez await gerekir: (1) const res = await fetch(...), (2) const veri = await res.json(). Ayrıca HTTP 404/500 hatalarında fetch hata fırlatmaz; if (!res.ok) kontrolü şarttır!",
    htmlPreview: `<div class="demo-box">
  <div class="demo-row">
    <button id="yukleBtn" type="button">📡 /api/dersler Verisini Çek</button>
    <span id="durum" class="demo-meta">Hazır</span>
  </div>
  <ul id="dersListe" class="demo-list"></ul>
</div>`,
    starterCode: `// Deney 10: async / await + fetch("/api/dersler") + JSON DOM
// Mock API donusu: [{ kod: "BLG-2105", ad: "IP2", akts: 5 }, { kod: "BLG-2107", ad: "OOP I", akts: 6 }, { kod: "BLG-21019", ad: "Python", akts: 2 }]

const yukleBtn = document.getElementById("yukleBtn");
const dersListe = document.getElementById("dersListe");
const durum = document.getElementById("durum");

yukleBtn.addEventListener("click", async () => {
  // await fetch("/api/dersler") -> await res.json() -> <li> ekle
});
`,
    basicCode: `const yukleBtn = document.getElementById("yukleBtn");
const dersListe = document.getElementById("dersListe");

yukleBtn.addEventListener("click", async () => {
  const res = await fetch("/api/dersler");
  const dersler = await res.json();

  dersListe.innerHTML = "";
  for (const d of dersler) {
    const li = document.createElement("li");
    li.textContent = d.kod + " - " + d.ad + " (" + d.akts + " AKTS)";
    dersListe.appendChild(li);
  }
});`,
    fullSolution: `const yukleBtn = document.getElementById("yukleBtn");
const dersListe = document.getElementById("dersListe");
const durum = document.getElementById("durum");

yukleBtn.addEventListener("click", async () => {
  try {
    const res = await fetch("/api/dersler");
    if (!res.ok) {
      throw new Error("HTTP Hatası: " + res.status);
    }
    const dersler = await res.json();
    const agirDersler = dersler.filter((d) => d.akts >= 4);

    dersListe.innerHTML = "";
    for (const d of agirDersler) {
      const li = document.createElement("li");
      li.textContent = d.kod + " - " + d.ad + " (" + d.akts + " AKTS)";
      dersListe.appendChild(li);
    }
    durum.textContent = agirDersler.length + " ders yüklendi";
  } catch (err) {
    durum.textContent = "Hata: " + err.message;
  }
});`,
    hint: "if (!res.ok) throw new Error(...) ile HTTP hatasını yakala, dersler.filter(d => d.akts >= 4) ile 4+ AKTS'li dersleri süz ve durum.textContent güncelle.",
    basicChecks: [
      { label: "async/await ile fetch('/api/dersler') ve res.json() kullanılmalı", test: (code) => /async/.test(code) && /await\s+fetch\s*\(/.test(code) && /await\s+\w+\.json\s*\(\s*\)/.test(code) },
      { label: "Canlı Test: Butona basınca #dersListe içinde API dersleri görünmeli", test: (code, res) => Boolean(res.domReport && res.domReport.fetchOk) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: res.ok Kontrolü + try/catch + #durum Mesajı",
        desc: "if (!res.ok) kontrolü, try/catch ve #durum içine 'yüklendi' durum mesajı ekle.",
        test: (code, res) => /!\s*\w+\.ok/.test(code) && /try\s*\{[\s\S]*catch\s*\(/.test(code) && Boolean(res.domReport && res.domReport.statusOk)
      },
      {
        id: "e2",
        title: "Ek Görev 2: .filter(d => d.akts >= 4) ile Ağır Dersleri Süz",
        desc: "Sadece 4 ve üzeri AKTS'li 2 dersi (IP2, OOP I) listele.",
        test: (code, res) => /\.filter\s*\(/.test(code) && Boolean(res.domReport && res.domReport.filterOk)
      }
    ],
    async domTest(doc) {
      const btn = doc.getElementById("yukleBtn");
      const ul = doc.getElementById("dersListe");
      const st = doc.getElementById("durum");
      const rep = { fetchOk: false, statusOk: false, filterOk: false };
      if (!btn || !ul) return rep;
      btn.click();
      await new Promise((r) => setTimeout(r, 40));
      const items = Array.from(ul.children).map((li) => li.textContent || "");
      rep.fetchOk = items.length >= 2 && items.some((t) => /IP2|OOP/i.test(t));
      rep.statusOk = st && /yüklendi|yuklendi|ders/i.test(st.textContent || "");
      rep.filterOk = items.length === 2 && !items.some((t) => /Python/i.test(t));
      return rep;
    }
  },

  {
    id: "ip2-exp-11",
    num: 11,
    kind: "laravel",
    langLabel: "Artisan / Blade / JSON",
    fileName: "deney11_artisan_blade_json.php",
    title: "🔥 Ders Vurgusu: Artisan + Blade Layout + hasOne + unique + JSON",
    shortTitle: "🔥 Artisan, Blade & JSON",
    weekTag: "⭐ 25.12 Vurgu",
    examWeight: "Hoca Bugün Sordu!",
    isFinalCore: true,
    goal: "Murat Hoca'nın son derste özellikle vurguladığı 5 parçayı tek yerde kodla: temel Artisan komutları, Blade layout (<head>, @yield, @extends, @section), 1:1 hasOne/belongsTo, unique validasyonu ve return response()->json(...)!",
    steps: [
      "Temel komutları yaz: composer create-project laravel/laravel okul, php artisan make:model Profile -m, php artisan make:controller ProfileController, php artisan migrate.",
      "Blade layout şablonunu (<head><title>@yield('title')</title></head><body>@yield('content')</body>) ve alt sayfayı (@extends('layouts.app'), @section('content')...@endsection) yaz.",
      "User::profile() içinde $this->hasOne(Profile::class) ve Profile::user() içinde $this->belongsTo(User::class) tanımla."
    ],
    trap: "Hoca Tuzağı (25.12 Dersi): Ana layout'ta @yield('content'), alt sayfada @extends('layouts.app') + @section('content')...@endsection yazılır (yerleri karıştırılmaz!). Validasyonda benzersizlik kuralı unique:tablo,sutun biçimindedir (ör. unique:users,email). JSON dönüşü return response()->json(..., 200); ile yapılır!",
    starterCode: `// Deney 11: Artisan Komutlari + Blade Layout + hasOne + unique + JSON
// 1) Artisan komutlari: composer create-project, make:model, make:controller, migrate
// 2) Blade Layout: @yield('title'), @yield('content') ve @extends / @section / @endsection
// 3) User (hasOne) & Profile (belongsTo)

`,
    basicCode: `// 1) Temel Artisan Komutlari
// composer create-project laravel/laravel okul
// php artisan make:model Profile -m
// php artisan make:controller ProfileController --resource
// php artisan migrate

// 2) resources/views/layouts/app.blade.php
<head>
  <title>@yield('title')</title>
</head>
<body>
  @yield('content')
</body>

// resources/views/home.blade.php
@extends('layouts.app')
@section('title', 'Ana Sayfa')
@section('content')
  <h1>Hoş Geldiniz</h1>
@endsection

// 3) Eloquent 1:1 (hasOne / belongsTo)
class User extends Model {
  public function profile() {
    return $this->hasOne(Profile::class);
  }
}

class Profile extends Model {
  public function user() {
    return $this->belongsTo(User::class);
  }
}`,
    fullSolution: `// 1) Temel Artisan Komutlari
// composer create-project laravel/laravel okul
// php artisan make:model Profile -m
// php artisan make:controller ProfileController --resource
// php artisan migrate

// 2) resources/views/layouts/app.blade.php
<head>
  <title>@yield('title')</title>
  @stack('styles')
</head>
<body>
  @yield('content')
  @stack('scripts')
</body>

// resources/views/home.blade.php
@extends('layouts.app')
@section('title', 'Ana Sayfa')
@section('content')
  <h1>Hoş Geldiniz</h1>
@endsection

// 3) Eloquent 1:1 (hasOne / belongsTo)
class User extends Model {
  public function profile() {
    return $this->hasOne(Profile::class);
  }
}

class Profile extends Model {
  public function user() {
    return $this->belongsTo(User::class);
  }
}

// 4) unique + required Validation & JSON Response
public function store(Request $request) {
  $validated = $request->validate([
    'name' => 'required|min:3',
    'email' => 'required|email|unique:users,email'
  ]);
  $user = User::create($validated);
  return response()->json([
    'status' => 'ok',
    'data' => $user
  ], 201);
}`,
    hint: "Ek Görev 1 için 'email' => 'required|email|unique:users,email' yaz. Ek Görev 2 için return response()->json(['status' => 'ok', 'data' => $user], 201); ekle.",
    basicChecks: [
      { label: "Temel Artisan komutları (create-project, make:model, make:controller, migrate) yazılmalı", test: (code) => /composer\s+create-project\s+laravel\/laravel/i.test(code) && /php\s+artisan\s+make:model/i.test(code) && /php\s+artisan\s+make:controller/i.test(code) && /php\s+artisan\s+migrate/i.test(code) },
      { label: "Blade layout (<head>, @yield, @extends, @section, @endsection) yazılmalı", test: (code) => /<head>[\s\S]*@yield\s*\(/i.test(code) && /@extends\s*\(\s*['"]layouts\.app['"]\s*\)/.test(code) && /@section\s*\(\s*['"]content['"]\s*\)/.test(code) && /@endsection/.test(code) },
      { label: "Eloquent 1:1 için hasOne(Profile::class) ve belongsTo(User::class) yazılmalı", test: (code) => /\$this->hasOne\s*\(\s*Profile::class\s*\)/.test(code) && /\$this->belongsTo\s*\(\s*User::class\s*\)/.test(code) }
    ],
    extraTasks: [
      {
        id: "e1",
        title: "Ek Görev 1: required + email + unique:users,email Validasyonu",
        desc: "$request->validate içinde 'email' için required, email ve unique:users,email kurallarını yaz.",
        test: (code) => /\$request->validate\s*\(/.test(code) && /unique:users,email/.test(code) && /required/.test(code)
      },
      {
        id: "e2",
        title: "Ek Görev 2: JSON Yanıtı (return response()->json(...))",
        desc: "Controller metodundan return response()->json([...]) döndür.",
        test: (code) => /return\s+response\s*\(\s*\)->json\s*\(/.test(code)
      }
    ]
  }
];
