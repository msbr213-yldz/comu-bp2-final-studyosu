/* ============================================================================
   BLG-2105 · İNTERNET PROGRAMCILIĞI II (LARAVEL & CANLI JS/DOM) LAB MOTORU
   - Synced PHP/Blade/JS IDE (Satır No + Canlı Sözdizimi + Hata Vurgusu)
   - Laravel Tuzak Analizörü + HTTP/İlişki/N+1 Simülatörü (Deney 1–6)
   - Canlı Tıklanabilir JS/DOM Sandbox + Otomatik Tıklama Testleri (Deney 7–10)
   ============================================================================ */

(function (globalScope) {
  "use strict";

  const STORAGE_KEY = "final_study_ip2_lab_v1";

  // =========================================================================
  // 1. LARAVEL & JS LINTERS (MURAT HOCA TRAP DETECTORS)
  // =========================================================================
  function stripCommentsAndStrings(code) {
    let out = "";
    let i = 0;
    while (i < code.length) {
      if (code[i] === "/" && code[i + 1] === "/") {
        while (i < code.length && code[i] !== "\n") { out += " "; i++; }
      } else if (code[i] === "/" && code[i + 1] === "*") {
        out += "  "; i += 2;
        while (i < code.length && !(code[i] === "*" && code[i + 1] === "/")) {
          out += code[i] === "\n" ? "\n" : " "; i++;
        }
        if (i < code.length) { out += "  "; i += 2; }
      } else if (code[i] === "<" && code.slice(i, i + 4) === "<!--") {
        while (i < code.length && code.slice(i, i + 3) !== "-->") {
          out += code[i] === "\n" ? "\n" : " "; i++;
        }
        if (i < code.length) { out += "   "; i += 3; }
      } else if (code[i] === '"' || code[i] === "'" || code[i] === "`") {
        const q = code[i];
        out += q; i++;
        while (i < code.length && code[i] !== q && (q === "`" || code[i] !== "\n")) {
          if (code[i] === "\\") { out += "  "; i += 2; }
          else { out += code[i] === "\n" ? "\n" : " "; i++; }
        }
        if (i < code.length && code[i] === q) { out += q; i++; }
      } else {
        out += code[i]; i++;
      }
    }
    return out;
  }

  function checkBrackets(cleanLines, errors) {
    const braces = [];
    const parens = [];
    const brackets = [];
    for (let i = 0; i < cleanLines.length; i++) {
      const ln = i + 1;
      for (const ch of cleanLines[i]) {
        if (ch === "{") braces.push(ln);
        else if (ch === "}") {
          if (!braces.length) errors.push({ line: ln, msg: "Fazladan kapanan '}' süslü parantezi." });
          else braces.pop();
        } else if (ch === "(") parens.push(ln);
        else if (ch === ")") {
          if (!parens.length) errors.push({ line: ln, msg: "Fazladan kapanan ')' parantezi." });
          else parens.pop();
        } else if (ch === "[") brackets.push(ln);
        else if (ch === "]") {
          if (!brackets.length) errors.push({ line: ln, msg: "Fazladan kapanan ']' köşeli parantezi." });
          else brackets.pop();
        }
      }
    }
    if (braces.length) errors.push({ line: braces[braces.length - 1], msg: "Açılan '{' kapatılmamış." });
    if (parens.length) errors.push({ line: parens[parens.length - 1], msg: "Açılan '(' kapatılmamış." });
    if (brackets.length) errors.push({ line: brackets[brackets.length - 1], msg: "Açılan '[' kapatılmamış." });
  }

  function lintLaravelCode(rawCode) {
    const errors = [];
    const warnings = [];
    const lines = rawCode.split("\n");
    const clean = stripCommentsAndStrings(rawCode);
    const cleanLines = clean.split("\n");

    checkBrackets(cleanLines, errors);

    // Form without @csrf -> HTTP 419!
    if (/<form[^>]*method\s*=\s*["']POST["']/i.test(rawCode) && !/@csrf/.test(rawCode)) {
      const formLn = lines.findIndex((l) => /<form/i.test(l)) + 1 || 1;
      errors.push({ line: formLn, msg: "Murat Hoca Tuzağı (HTTP 419): POST formunda '@csrf' eksik! Laravel isteği 419 Page Expired ile reddeder." });
    }

    // Pivot table naming trap: student_course instead of course_student
    const pivotWrong = rawCode.match(/Schema::create\s*\(\s*['"]student_course['"]/);
    if (pivotWrong) {
      const ln = rawCode.slice(0, pivotWrong.index).split("\n").length;
      warnings.push({ line: ln, msg: "Murat Hoca Tuzağı (Laravel Standardı): Pivot tablo adı alfabetik olmalıdır → 'student_course' yerine 'course_student'!" });
    }

    // foreignId without cascade warning
    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i];
      const cl = cleanLines[i];
      const ln = i + 1;

      if (/foreignId\s*\(/.test(raw) && !/(onDelete\s*\(\s*['"]cascade['"]\s*\)|cascadeOnDelete\s*\(\s*\))/.test(raw)) {
        warnings.push({ line: ln, msg: "Tutarlılık Uyarısı: foreignId() sonuna ->onDelete('cascade') (veya ->cascadeOnDelete()) eklemeyi unutma!" });
      }
      // Missing $ before request/table/this in PHP
      if (/(?<!\$)\b(request|table|this)->/.test(cl)) {
        const bad = cl.match(/(?<!\$)\b(request|table|this)->/)[1];
        errors.push({ line: ln, msg: `PHP Yazım Hatası: '${bad}->' değil '$${bad}->' şeklinde '$' ile yazmalısın!` });
      }
      // Typo checks
      if (/\bbelongToMany\b/.test(cl)) {
        errors.push({ line: ln, msg: "Yazım Hatası: 'belongToMany' değil 'belongsToMany' ('s' harfi var!)." });
      }
      if (/\bbelongTo\b(?!Many)/.test(cl)) {
        errors.push({ line: ln, msg: "Yazım Hatası: 'belongTo' değil 'belongsTo' ('s' harfi var!)." });
      }
    }

    return { ok: errors.length === 0, errors, warnings };
  }

  function lintJsCode(rawCode) {
    const errors = [];
    const warnings = [];
    const lines = rawCode.split("\n");
    const clean = stripCommentsAndStrings(rawCode);
    const cleanLines = clean.split("\n");

    checkBrackets(cleanLines, errors);

    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i].replace(/\/\/.*$/, "");
      const cl = cleanLines[i];
      const ln = i + 1;

      // MURAT HOCA TRAP 1: getElementById("#sayi")
      if (/getElementById\s*\(\s*['"]#/.test(raw)) {
        errors.push({ line: ln, msg: "Murat Hoca Tuzağı (JS DOM): getElementById() içine '#' KONULMAZ! getElementById('sayi') yaz ('#' yalnız querySelector içindir)." });
      }
      // MURAT HOCA TRAP 2: addEventListener("onclick", ...)
      if (/addEventListener\s*\(\s*['"]on(click|submit|input|change)['"]/.test(raw)) {
        errors.push({ line: ln, msg: "Murat Hoca Tuzağı (JS DOM): addEventListener içinde 'onclick' değil 'click' (ön ek 'on' olmadan) yazılır!" });
      }
      // MURAT HOCA TRAP 3: Assignment inside if (sayac = 0)
      if (/\bif\s*\([^)]*[^=!<>]=(?!=)[^)]*\)/.test(cl)) {
        errors.push({ line: ln, msg: "JS Tuzağı: if koşulunda '=' (atama) yerine '===' (karşılaştırma) kullan!" });
      }
    }

    // Real JS syntax check via Function constructor
    if (errors.length === 0) {
      try {
        // Wrap in async function so await / top-level code parses cleanly
        new Function(rawCode);
      } catch (syntaxErr) {
        errors.push({ line: 1, msg: `JS Sözdizimi Hatası: ${syntaxErr.message}` });
      }
    }

    return { ok: errors.length === 0, errors, warnings };
  }

  // =========================================================================
  // 2. LARAVEL VISUAL SIMULATOR (HTTP STATUS + SCHEMA/RELATIONS + N+1)
  // =========================================================================
  function analyzeLaravelCode(exp, code, lint) {
    const cards = [];
    if (!lint.ok) {
      cards.push({ kind: "http", level: "err", code: "419 / ERR", title: "Derleme veya Güvenlik Engeli", detail: lint.errors[0].msg });
      return { ok: false, lint, cards };
    }

    // Detect Routes
    const routes = [...code.matchAll(/Route::(get|post|put|patch|delete)\s*\(\s*['"]([^'"]+)['"]/gi)];
    if (routes.length) {
      const hasAuth = /Route::middleware\s*\(\s*['"]auth['"]\s*\)/.test(code);
      cards.push({
        kind: "http",
        level: "ok",
        code: hasAuth ? "200 · AUTH" : "200 OK",
        title: `${routes.length} Rota Kaydedildi`,
        detail: routes.map((r) => `${r[1].toUpperCase()} ${r[2]}`).join(" · ")
      });
    }

    // Detect Validation + CSRF + Auth 403
    if (/@csrf/.test(code)) {
      cards.push({ kind: "http", level: "ok", code: "CSRF ✓", title: "Token Doğrulaması Aktif", detail: "POST/DELETE istekleri 419 hatasına karşı korundu." });
    }
    if (/\$request->validate/.test(code)) {
      cards.push({ kind: "http", level: "ok", code: "302 / 422", title: "Validation Kuralı Aktif", detail: "Geçerli veri -> 302 Redirect · Hatalı veri -> 422 / old() geri dönüş." });
    }
    if (/response\s*\(\s*\)->json\s*\(/.test(code)) {
      cards.push({ kind: "http", level: "ok", code: "JSON · 200", title: "JSON API Yanıtı Hazır", detail: "Content-Type: application/json · JS tarafında await res.json() ile okunur." });
    }
    if (/@extends\s*\(/.test(code) && /@yield\s*\(/.test(code)) {
      cards.push({ kind: "http", level: "ok", code: "BLADE ✓", title: "Blade Layout Mirası Aktif", detail: "@yield (<head>/<body>) yer tutucuları @extends + @section ile dolduruldu." });
    }
    if (/abort\s*\(\s*403\s*\)/.test(code)) {
      cards.push({ kind: "http", level: "ok", code: "403 GUARD", title: "Sahiplik Yetki Koruması", detail: "Başkasının kaydına erişimde 403 Forbidden fırlatılır." });
    }

    // Detect Migration & Eloquent Relations
    const tables = [...code.matchAll(/Schema::create\s*\(\s*['"]([^'"]+)['"]/g)].map((m) => m[1]);
    const hasCascade = /(onDelete\s*\(\s*['"]cascade['"]\s*\)|cascadeOnDelete\s*\(\s*\))/.test(code);
    const hasMany = /hasMany\s*\(\s*(\w+)::class/.exec(code);
    const belongsTo = /belongsTo\s*\(\s*(\w+)::class/.exec(code);
    const btm = [...code.matchAll(/belongsToMany\s*\(\s*(\w+)::class/g)].map((m) => m[1]);

    if (tables.length || hasMany || btm.length) {
      const lines = [];
      if (tables.length) lines.push(`Tablo: ${tables.join(", ")}${hasCascade ? " [ON DELETE CASCADE ✓]" : ""}`);
      if (btm.length) lines.push(`M:N İlişki: Student ──< course_student >── Course (${btm.join(" ↔ ")})`);
      else if (hasMany || belongsTo) lines.push(`1:N İlişki: Webtoon (hasMany) ──< Chapter (belongsTo)`);
      if (/->unique\s*\(/.test(code)) lines.push("Bileşik UNIQUE Kısıtı ✓ (Çift kayıt engelli)");
      cards.push({ kind: "rel", title: "Veritabanı & Eloquent Şeması", lines });
    }

    // Detect N+1 vs Eager Loading + Pagination
    if (/::with\s*\(/.test(code)) {
      const hasQS = /withQueryString\s*\(\s*\)/.test(code);
      cards.push({
        kind: "http",
        level: "ok",
        code: "2 SQL ✓",
        title: "Eager Loading Aktif (N+1 Çözüldü!)",
        detail: hasQS ? "paginate() + withQueryString() ile arama parametresi korunuyor." : "İpucu: ->withQueryString() ekleyerek sayfa geçişinde aramayı koru."
      });
    } else if (/::all\s*\(\s*\)/.test(code) && exp.num === 5) {
      cards.push({
        kind: "http",
        level: "warn",
        code: "N+1 UYARI",
        title: "Lazy Loading Riski (101 Sorgu!)",
        detail: "Döngüde ilişki okunurken her kayıt için ekstra sorgu atar — with('chapters') kullan!"
      });
    }

    if (!cards.length) {
      cards.push({ kind: "http", level: "ok", code: "LARAVEL ✓", title: "Kod Analiz Edildi", detail: "Görev kontrolleri aşağıda güncellendi." });
    }

    return { ok: true, lint, cards };
  }

  // =========================================================================
  // 3. LIVE INTERACTIVE DOM SANDBOX RUNNER (DENEY 7–10)
  // =========================================================================
  const IFRAME_STYLE = `
    body { margin: 0; padding: 14px; font-family: system-ui, -apple-system, sans-serif; background: #f8fafc; color: #0f172a; }
    .demo-box { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; padding: 14px; box-shadow: 0 4px 14px rgba(15,23,42,0.06); }
    .demo-label { display: block; font-size: 12px; font-weight: 700; color: #475569; margin-bottom: 6px; }
    .demo-row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
    .demo-row.center { justify-content: center; }
    input[type="text"] { flex: 1; min-width: 140px; padding: 8px 10px; border: 1px solid #94a3b8; border-radius: 8px; font-size: 13.5px; }
    button { padding: 8px 14px; border: 0; border-radius: 8px; background: #2563eb; color: #fff; font-weight: 700; font-size: 13px; cursor: pointer; }
    button:hover { filter: brightness(1.08); }
    .btn-pos { background: #16a34a; }
    .btn-neg { background: #dc2626; }
    .btn-neu { background: #475569; }
    .counter-box { text-align: center; }
    .counter-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #64748b; }
    .counter-num { font-size: 46px; margin: 10px 0 14px; font-weight: 900; }
    .demo-meta { font-size: 12px; color: #475569; margin-top: 8px; }
    .demo-out { margin: 10px 0 0; font-size: 15px; font-weight: 700; }
    .demo-err { margin: 6px 0 0; font-size: 12.5px; font-weight: 700; color: #dc2626; min-height: 16px; }
    .demo-list { margin: 10px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 6px; }
    .demo-list li { display: flex; justify-content: space-between; align-items: center; padding: 7px 10px; border-radius: 8px; background: #f1f5f9; border: 1px solid #e2e8f0; font-size: 13px; font-weight: 600; }
    .demo-list li button { padding: 3px 9px; font-size: 11.5px; background: #ef4444; }
  `;

  const MOCK_FETCH_SCRIPT = `
    window.__ip2RuntimeErr = null;
    window.fetch = async function(url) {
      if (String(url).includes("/api/dersler")) {
        const data = [
          { kod: "BLG-2105", ad: "İnternet Prog. II (IP2)", akts: 5 },
          { kod: "BLG-2107", ad: "Nesne Tabanlı Prog. I (OOP I)", akts: 6 },
          { kod: "BLG-21019", ad: "Python Programlama", akts: 2 }
        ];
        return { ok: true, status: 200, json: async () => data };
      }
      return { ok: false, status: 404, json: async () => ({ error: "Not Found" }) };
    };
  `;

  async function runDomExperiment(exp, userJs, iframeEl) {
    const lint = lintJsCode(userJs);
    if (!lint.ok) {
      return { ok: false, lint, runtimeError: null, domReport: null };
    }

    const doc = iframeEl.contentDocument || iframeEl.contentWindow.document;
    const htmlDoc = `<!DOCTYPE html>
<html lang="tr">
<head><meta charset="utf-8"><style>${IFRAME_STYLE}</style></head>
<body>
${exp.htmlPreview || ""}
<script>${MOCK_FETCH_SCRIPT}<\/script>
<script>
try {
${userJs}
} catch (err) {
  window.__ip2RuntimeErr = err.name + ": " + err.message;
}
<\/script>
</body>
</html>`;

    doc.open();
    doc.write(htmlDoc);
    doc.close();

    const rtErr = iframeEl.contentWindow.__ip2RuntimeErr || null;
    if (rtErr) {
      return { ok: false, lint, runtimeError: rtErr, domReport: null };
    }

    let domReport = null;
    if (typeof exp.domTest === "function") {
      try {
        domReport = await exp.domTest(doc);
      } catch (testErr) {
        return { ok: false, lint, runtimeError: testErr.message || String(testErr), domReport: null };
      }
    }

    return { ok: true, lint, runtimeError: null, domReport };
  }

  // Export engine for automated V8 verification
  globalScope.__IP2_LAB_ENGINE__ = { lintLaravelCode, lintJsCode, analyzeLaravelCode, runDomExperiment };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = globalScope.__IP2_LAB_ENGINE__;
    return;
  }
  if (!document.getElementById("expList")) return;

  // =========================================================================
  // 4. BROWSER UI & INTERACTIVE IDE CONTROLLER
  // =========================================================================
  const EXPS = globalScope.IP2_LAB_EXPERIMENTS || [];
  let state = { activeId: EXPS[0]?.id || "ip2-exp-01", mode: "guided", done: {}, bonusDone: {}, drafts: {}, repeatCounts: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved) state = Object.assign(state, saved);
  } catch { /* ignore */ }
  state.repeatCounts = state.repeatCounts || {};
  const CRITICAL_NUMS = new Set([2, 3, 4, 7, 8, 10, 11, 12, 13, 14, 15, 16]);
  const isCriticalExp = (e) => CRITICAL_NUMS.has(e.num);
  let criticalOnly = false;
  let activeDrillId = null;

  let lastDiagnostics = { errors: [], warnings: [] };

  const elExpList = document.getElementById("expList");
  const elExpBrief = document.getElementById("expBrief");
  const elEditorFile = document.getElementById("editorFileName");
  const elCursorPos = document.getElementById("cursorPos");
  const elGutter = document.getElementById("ideGutter");
  const elHighlight = document.getElementById("ideHighlight");
  const elEditor = document.getElementById("codeEditor");
  const elConsoleBadge = document.getElementById("consoleBadge");
  const elConsoleBody = document.getElementById("ideConsoleBody");
  const elHintBox = document.getElementById("hintBox");
  const elLiveChip = document.getElementById("liveModeChip");
  const elLiveTitle = document.getElementById("livePanelTitle");
  const elSimStatus = document.getElementById("simStatusBadge");
  const elLaravelViz = document.getElementById("laravelVizArea");
  const elDomWrap = document.getElementById("domSandboxWrap");
  const elDomIframe = document.getElementById("domIframe");
  const elDomLog = document.getElementById("domConsoleLog");
  const elTestSuite = document.getElementById("testSuiteBox");
  const elTestScore = document.getElementById("testScorePill");

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }
  function esc(str) {
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function getActiveExp() {
    return EXPS.find((e) => e.id === state.activeId) || EXPS[0];
  }

  // Single-pass PHP/Blade/JS Syntax Highlighter
  function highlightLine(line) {
    const re = /(\/\/[^\n]*|<!--[\s\S]*?-->)|('(?:\\.|[^'\n])*'|"(?:\\.|[^"\n])*")|(@csrf|@method|@extends|@yield|@section|@endsection|@stack|@foreach|@endforeach|@if|@endif|@error)|(\$[A-Za-z_]\w*)|\b(class|extends|public|protected|private|function|return|new|if|else|for|while|const|let|var|async|await|try|catch|throw|true|false|null)\b|\b(Route|Schema|Blueprint|Request|Model|Controller|Auth|document|window|fetch|console|view|redirect|response|json|compact|abort|old|route|getElementById|querySelector|querySelectorAll|addEventListener|createElement|appendChild|preventDefault|hasOne|hasMany|belongsTo|belongsToMany|foreignId|constrained|onDelete|cascadeOnDelete|validate|paginate|withQueryString|withCount|with)\b|\b(\d+(?:\.\d+)?)\b/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = re.exec(line)) !== null) {
      if (m.index > last) out += esc(line.slice(last, m.index));
      const cls = m[1] ? "tok-com"
        : m[2] ? "tok-str"
        : m[3] ? "tok-dir"
        : m[4] ? "tok-var"
        : m[5] ? "tok-kw"
        : m[6] ? "tok-fn"
        : "tok-num";
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    if (last < line.length) out += esc(line.slice(last));
    return out || " ";
  }

  function highlightBlock(code) {
    return code.split("\n").map(highlightLine).join("\n");
  }

  function getActiveLineNumber() {
    const pos = elEditor.selectionStart || 0;
    return elEditor.value.slice(0, pos).split("\n").length;
  }

  function syncIdeHighlight() {
    const code = elEditor.value;
    const lines = code.split("\n");
    const activeLn = getActiveLineNumber();
    const errSet = new Set(lastDiagnostics.errors.map((e) => e.line));
    const warnSet = new Set(lastDiagnostics.warnings.map((w) => w.line));

    elGutter.innerHTML = lines.map((_, idx) => {
      const ln = idx + 1;
      const cls = errSet.has(ln) ? "err-ln" : warnSet.has(ln) ? "warn-ln" : ln === activeLn ? "active-ln" : "";
      return `<span class="ide-ln ${cls}">${ln}</span>`;
    }).join("");

    elHighlight.innerHTML = lines.map((line, idx) => {
      const ln = idx + 1;
      const cls = errSet.has(ln) ? "err-line" : warnSet.has(ln) ? "warn-line" : ln === activeLn ? "active-line" : "";
      return `<span class="code-line ${cls}">${highlightLine(line)}</span>`;
    }).join("");

    const pos = elEditor.selectionStart || 0;
    const before = code.slice(0, pos);
    const col = before.length - before.lastIndexOf("\n");
    elCursorPos.textContent = `Satır ${activeLn}, Sütun ${col}`;
    syncScroll();
    requestAnimationFrame(syncScroll);
  }

  function syncScroll() {
    elGutter.scrollTop = elEditor.scrollTop;
    elHighlight.scrollTop = elEditor.scrollTop;
    elHighlight.scrollLeft = elEditor.scrollLeft;
  }

  function jumpToLine(lineNum) {
    const lines = elEditor.value.split("\n");
    const target = Math.max(1, Math.min(lineNum, lines.length));
    let idx = 0;
    for (let i = 0; i < target - 1; i++) idx += lines[i].length + 1;
    elEditor.focus();
    elEditor.setSelectionRange(idx, idx + (lines[target - 1]?.length || 0));
    elEditor.scrollTop = Math.max(0, (target - 5) * 22);
    syncScroll();
    syncIdeHighlight();
  }

  function renderConsoleDiagnostics(lint, runtimeError) {
    lastDiagnostics = { errors: lint.errors || [], warnings: lint.warnings || [] };
    syncIdeHighlight();

    const rows = [];
    for (const e of lint.errors) {
      rows.push(`<div class="c-line err" data-jump="${e.line}"><span class="c-ln-tag">Satır ${e.line}</span>❌ ${esc(e.msg)}</div>`);
    }
    for (const w of lint.warnings) {
      rows.push(`<div class="c-line warn" data-jump="${w.line}"><span class="c-ln-tag">Satır ${w.line}</span>⚠️ ${esc(w.msg)}</div>`);
    }
    if (runtimeError) {
      rows.push(`<div class="c-line err">💥 Çalışma Hatası: ${esc(runtimeError)}</div>`);
    }
    if (!rows.length) {
      elConsoleBadge.className = "console-badge ok";
      elConsoleBadge.textContent = "Temiz ✓";
      elConsoleBody.innerHTML = `<div class="c-line ok">✓ Sözdizimi temiz! 0 hata, 0 Murat Hoca tuzağı uyarısı.</div>`;
    } else if (lint.errors.length || runtimeError) {
      elConsoleBadge.className = "console-badge err";
      elConsoleBadge.textContent = `${lint.errors.length + (runtimeError ? 1 : 0)} Hata`;
      elConsoleBody.innerHTML = rows.join("");
    } else {
      elConsoleBadge.className = "console-badge warn";
      elConsoleBadge.textContent = `${lint.warnings.length} Tuzak Uyarısı`;
      elConsoleBody.innerHTML = rows.join("");
    }
  }

  function renderLaravelCards(cards) {
    elLaravelViz.innerHTML = cards.map((c) => {
      if (c.kind === "rel") {
        return `
          <div class="rel-diagram">
            <div class="rel-title">🗄️ ${esc(c.title)}</div>
            ${c.lines.map((l) => `<div>${esc(l)}</div>`).join("")}
          </div>`;
      }
      return `
        <div class="http-card ${c.level === "warn" ? "warn" : c.level === "err" ? "err" : ""}">
          <div>
            <strong>${esc(c.title)}</strong>
            <div style="font-size:11.2px;opacity:.88;margin-top:2px">${esc(c.detail)}</div>
          </div>
          <span class="http-code">${esc(c.code)}</span>
        </div>`;
    }).join("");
  }

  function evaluateTests(exp, code, res) {
    const basicResults = exp.basicChecks.map((chk) => {
      let pass = false;
      try { pass = Boolean(res.ok && chk.test(code, res)); } catch { pass = false; }
      return { label: chk.label, pass };
    });

    const extraResults = exp.extraTasks.map((t) => {
      let pass = false;
      try { pass = Boolean(res.ok && t.test(code, res)); } catch { pass = false; }
      return { id: t.id, title: t.title, pass };
    });

    if (basicResults.every((r) => r.pass)) {
      state.done[exp.id] = true;
      if (activeDrillId === exp.id) {
        state.repeatCounts[exp.id] = (state.repeatCounts[exp.id] || 0) + 1;
        const n = state.repeatCounts[exp.id];
        activeDrillId = null;
        elConsoleBadge.className = "console-badge ok";
        elConsoleBadge.textContent = `Tekrar #${n} ✓`;
        elConsoleBody.innerHTML = `<div class="c-line ok">🏆 Tekrar #${n} tamamlandı! İstersen '🎲 Sıradaki Kritik' ile diğer kritik deneye geç.</div>`;
      }
    }
    extraResults.forEach((er) => {
      if (er.pass) state.bonusDone[`${exp.id}:${er.id}`] = true;
    });
    saveState();

    const totalPassed = basicResults.filter((r) => r.pass).length + extraResults.filter((r) => r.pass).length;
    const totalCount = basicResults.length + extraResults.length;
    elTestScore.textContent = `${totalPassed} / ${totalCount}`;

    elTestSuite.innerHTML = `
      <div class="test-group-title">TEMEL DENEY KONTROLLERİ (${basicResults.filter((r) => r.pass).length}/${basicResults.length})</div>
      ${basicResults.map((r) => `<div class="test-row ${r.pass ? "pass" : "fail"}"><span>${r.pass ? "✅" : "⬜"}</span><span>${esc(r.label)}</span></div>`).join("")}
      <div class="test-group-title">EK GÖREVLER (${extraResults.filter((r) => r.pass).length}/${extraResults.length})</div>
      ${extraResults.map((r) => `<div class="test-row ${r.pass ? "pass" : "fail"}"><span>${r.pass ? "🏆" : "⬜"}</span><span>${esc(r.title)}</span></div>`).join("")}
    `;

    renderProgress();
    renderRail();
    renderBrief();
  }

  function updateDrillBanner() {
    const banner = document.getElementById("drillBanner");
    if (!banner) return;
    const active = getActiveExp();
    if (activeDrillId === active.id) {
      const cnt = state.repeatCounts[active.id] || 0;
      banner.textContent = `🔁 TEKRAR TURU AKTİF (Kör Sınav) · Hedef: Şablondan sıfırdan yazıp tüm temel kontrolleri geç · Mevcut tekrar: ×${cnt}`;
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  function renderProgress() {
    const basicDone = EXPS.filter((e) => state.done[e.id]).length;
    const totalRepeats = Object.values(state.repeatCounts || {}).reduce((s, n) => s + (Number(n) || 0), 0);
    let bonusDone = 0;
    let bonusTotal = 0;
    EXPS.forEach((e) => {
      e.extraTasks.forEach((t) => {
        bonusTotal++;
        if (state.bonusDone[`${e.id}:${t.id}`]) bonusDone++;
      });
    });
    document.getElementById("labDoneCount").textContent = `${basicDone} / ${EXPS.length}`;
    document.getElementById("labBonusCount").textContent = `${bonusDone} / ${bonusTotal}`;
    const repEl = document.getElementById("labRepeatCount");
    if (repEl) repEl.textContent = String(totalRepeats);
    const pct = Math.round(((basicDone + bonusDone) / (EXPS.length + bonusTotal)) * 100);
    document.getElementById("labProgressFill").style.width = `${pct}%`;
  }

  function renderRail() {
    const shown = criticalOnly ? EXPS.filter(isCriticalExp) : EXPS;
    elExpList.innerHTML = shown.map((e) => {
      const active = e.id === state.activeId ? "active" : "";
      const done = state.done[e.id] ? "done" : "";
      const kindCls = e.weekTag.includes("⭐") ? "hot-exam" : e.kind === "dom" ? "dom-kind" : "";
      const crit = isCriticalExp(e);
      const rc = state.repeatCounts[e.id] || 0;
      const repBadge = rc > 0 ? `<span class="repeat-chip">🔁×${rc}</span>` : "";
      const dots = e.extraTasks.map((t) => {
        const on = state.bonusDone[`${e.id}:${t.id}`] ? "on" : "";
        return `<span class="b-dot ${on}" title="${esc(t.title)}"></span>`;
      }).join("");
      return `
        <button type="button" class="exp-item ${active} ${done} ${kindCls}" data-exp-id="${e.id}">
          <span class="exp-num">${done ? "✓" : e.num}</span>
          <span class="exp-meta">
            <span class="exp-name">${crit ? "🔥 " : ""}${esc(e.shortTitle)}</span>
            <span class="exp-subrow">
              <span class="exp-tag">${esc(e.weekTag)}${repBadge}</span>
              <span class="bonus-dots">${dots}</span>
            </span>
          </span>
        </button>`;
    }).join("");
    updateDrillBanner();
  }

  function renderBrief() {
    const exp = getActiveExp();
    const isExam = state.mode === "exam";
    const refHtml = isExam
      ? `<div class="exam-mode-banner">📝 Kör Sınav Modu Aktif: Referans kod ve ipuçları gizlendi. Sınav kâğıdı gibi sıfırdan yaz!</div>`
      : `<details class="ref-code-details" open>
           <summary>
             <span>📄 Başlangıç Temel Kodu (Bakıp Elle Yaz)</span>
             <span class="ref-note">Kopyalama kapalı · Elini sözdizimine alıştır</span>
           </summary>
           <pre class="ref-code-pre">${highlightBlock(exp.basicCode)}</pre>
         </details>`;

    const givenHtml = exp.htmlPreview
      ? `<details class="html-given-details">
           <summary>🏷️ Sınavda Hazır Verilen HTML'i Gör (HTML yazmana gerek yok!)</summary>
           <pre class="html-given-pre">${esc(exp.htmlPreview)}</pre>
         </details>`
      : "";

    const extrasHtml = exp.extraTasks.map((t) => {
      const passed = Boolean(state.bonusDone[`${exp.id}:${t.id}`]);
      return `
        <div class="extra-task-card ${passed ? "passed" : ""}">
          <div class="extra-task-head">
            <span>${passed ? "🏆" : "🚀"} ${esc(t.title)}</span>
            <span class="extra-badge">${passed ? "TAMAMLANDI" : "EK GÖREV"}</span>
          </div>
          <div class="extra-task-desc">${esc(t.desc)}</div>
        </div>`;
    }).join("");

    elExpBrief.innerHTML = `
      <div class="brief-top">
        <span class="pill ${exp.kind === "dom" ? "dom" : ""}">Deney ${exp.num} / ${EXPS.length} · ${esc(exp.langLabel)}</span>
        <span class="pill hot">${esc(exp.examWeight)}</span>
        <span class="pill file">${esc(exp.fileName)}</span>
      </div>
      <h2>${esc(exp.title)}</h2>
      <p class="brief-goal">${esc(exp.goal)}</p>
      <ol class="brief-steps">${exp.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
      ${givenHtml}
      ${refHtml}
      <div class="brief-trap"><strong>⚠️ Sınav Tuzağı:</strong> ${esc(exp.trap)}</div>
      <div class="extra-tasks-wrap">${extrasHtml}</div>
    `;
  }

  function selectExperiment(expId) {
    state.activeId = expId;
    saveState();
    const exp = getActiveExp();
    elEditorFile.textContent = exp.fileName;
    elEditor.value = state.drafts[exp.id] !== undefined ? state.drafts[exp.id] : exp.starterCode;
    elHintBox.classList.add("hidden");
    lastDiagnostics = { errors: [], warnings: [] };

    elConsoleBadge.className = "console-badge ok";
    elConsoleBadge.textContent = "Hazır";
    elConsoleBody.innerHTML = `<div class="c-line info">Kodu yazıp <strong>✓ Doğrula</strong> veya <strong>▶ Çalıştır &amp; Test Et</strong> butonuna bas.</div>`;
    elSimStatus.className = "sim-status idle";
    elSimStatus.textContent = "● HAZIR";
    elTestScore.textContent = `0 / ${exp.basicChecks.length + exp.extraTasks.length}`;
    elTestSuite.innerHTML = `<div class="viz-empty">Test sonuçları kodu çalıştırdığında otomatik güncellenir.</div>`;

    if (exp.kind === "dom") {
      elLiveChip.textContent = "CANLI TIKLANABİLİR DOM SANDBOX · SIFIR HTML YAZIMI";
      elLiveTitle.textContent = "🖱️ Canlı Mini Sayfa (Tıkla & Dene!)";
      elLaravelViz.classList.add("hidden");
      elDomWrap.classList.remove("hidden");
      elDomLog.classList.add("hidden");
      // Render initial HTML preview without user JS yet
      const doc = elDomIframe.contentDocument || elDomIframe.contentWindow.document;
      doc.open();
      doc.write(`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><style>${IFRAME_STYLE}</style></head><body>${exp.htmlPreview}</body></html>`);
      doc.close();
    } else {
      elLiveChip.textContent = "LARAVEL 12 · HTTP, ELOQUENT & N+1 SİMÜLATÖRÜ";
      elLiveTitle.textContent = "⚡ Laravel Şema & HTTP Analizi";
      elLaravelViz.classList.remove("hidden");
      elDomWrap.classList.add("hidden");
      elLaravelViz.innerHTML = `<div class="viz-empty">▶ Çalıştır &amp; Test Et butonuna bastığında HTTP durumu, Eloquent ilişki diyagramı ve güvenlik kontrolleri burada görünür.</div>`;
    }

    renderRail();
    renderBrief();
    syncIdeHighlight();
  }

  async function handleRun(runTestsToo) {
    const exp = getActiveExp();
    const code = elEditor.value;
    state.drafts[exp.id] = code;
    saveState();

    if (exp.kind === "laravel") {
      const lint = lintLaravelCode(code);
      const res = analyzeLaravelCode(exp, code, lint);
      renderConsoleDiagnostics(lint, null);
      renderLaravelCards(res.cards);
      elSimStatus.className = res.ok ? "sim-status ok" : "sim-status err";
      elSimStatus.textContent = res.ok ? "● DOĞRULANDI ✓" : "● HATA";
      if (runTestsToo) evaluateTests(exp, code, res);
    } else {
      const res = await runDomExperiment(exp, code, elDomIframe);
      renderConsoleDiagnostics(res.lint, res.runtimeError);
      if (res.runtimeError) {
        elDomLog.classList.remove("hidden");
        elDomLog.textContent = "💥 " + res.runtimeError;
      } else {
        elDomLog.classList.add("hidden");
      }
      elSimStatus.className = res.ok ? "sim-status ok" : "sim-status err";
      elSimStatus.textContent = res.ok ? "● CANLI AKTİF ✓" : "● HATA";
      if (runTestsToo) evaluateTests(exp, code, res);
    }
  }

  // Event bindings
  elExpList.addEventListener("click", (ev) => {
    const btn = ev.target.closest("[data-exp-id]");
    if (btn) selectExperiment(btn.dataset.expId);
  });

  document.querySelectorAll("[data-lab-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = btn.dataset.labMode;
      saveState();
      document.querySelectorAll("[data-lab-mode]").forEach((b) => b.classList.toggle("active", b.dataset.labMode === state.mode));
      document.getElementById("loadBasicBtn").classList.toggle("hidden", state.mode === "exam");
      document.getElementById("hintBtn").classList.toggle("hidden", state.mode === "exam");
      if (state.mode === "exam") elHintBox.classList.add("hidden");
      renderBrief();
    });
  });

  elEditor.addEventListener("input", () => {
    const exp = getActiveExp();
    state.drafts[exp.id] = elEditor.value;
    saveState();
    syncIdeHighlight();
  });
  elEditor.addEventListener("click", syncIdeHighlight);
  elEditor.addEventListener("keyup", syncIdeHighlight);
  elEditor.addEventListener("select", syncIdeHighlight);
  elEditor.addEventListener("scroll", syncScroll);
  elEditor.addEventListener("keydown", (ev) => {
    if (ev.key === "Tab") {
      ev.preventDefault();
      const s = elEditor.selectionStart;
      const e = elEditor.selectionEnd;
      elEditor.value = elEditor.value.slice(0, s) + "  " + elEditor.value.slice(e);
      elEditor.selectionStart = elEditor.selectionEnd = s + 2;
      syncIdeHighlight();
    } else if ((ev.ctrlKey || ev.metaKey) && ev.key === "Enter") {
      ev.preventDefault();
      handleRun(true);
    }
  });

  elConsoleBody.addEventListener("click", (ev) => {
    const row = ev.target.closest("[data-jump]");
    if (row) jumpToLine(Number(row.dataset.jump));
  });

  document.getElementById("verifyBtn").addEventListener("click", () => {
    const exp = getActiveExp();
    const lint = exp.kind === "laravel" ? lintLaravelCode(elEditor.value) : lintJsCode(elEditor.value);
    renderConsoleDiagnostics(lint, null);
  });
  document.getElementById("runBtn").addEventListener("click", () => handleRun(true));
  document.getElementById("checkBtn").addEventListener("click", () => handleRun(true));
  document.getElementById("reloadDomBtn").addEventListener("click", () => handleRun(false));

  document.getElementById("hintBtn").addEventListener("click", () => {
    const exp = getActiveExp();
    elHintBox.innerHTML = `<strong>💡 İpucu:</strong> ${esc(exp.hint)}`;
    elHintBox.classList.toggle("hidden");
  });

  document.getElementById("loadBasicBtn").addEventListener("click", () => {
    const exp = getActiveExp();
    elEditor.value = exp.basicCode;
    state.drafts[exp.id] = exp.basicCode;
    saveState();
    syncIdeHighlight();
    handleRun(true);
  });

  document.getElementById("solutionBtn").addEventListener("click", () => {
    const exp = getActiveExp();
    elEditor.value = exp.fullSolution;
    state.drafts[exp.id] = exp.fullSolution;
    saveState();
    syncIdeHighlight();
    handleRun(true);
  });

  document.getElementById("resetCodeBtn").addEventListener("click", () => {
    const exp = getActiveExp();
    elEditor.value = exp.starterCode;
    delete state.drafts[exp.id];
    saveState();
    syncIdeHighlight();
  });

  // Critical Repeat Drill Camp Controls
  const critBtn = document.getElementById("criticalFilterBtn");
  if (critBtn) {
    critBtn.addEventListener("click", () => {
      criticalOnly = !criticalOnly;
      critBtn.classList.toggle("active", criticalOnly);
      critBtn.setAttribute("aria-pressed", String(criticalOnly));
      renderRail();
    });
  }
  const nextCritBtn = document.getElementById("nextCriticalBtn");
  if (nextCritBtn) {
    nextCritBtn.addEventListener("click", () => {
      const active = getActiveExp();
      const pool = EXPS.filter((e) => isCriticalExp(e) && e.id !== active.id);
      if (!pool.length) return;
      pool.sort((a, b) => (state.repeatCounts[a.id] || 0) - (state.repeatCounts[b.id] || 0) || a.num - b.num);
      activeDrillId = null;
      selectExperiment(pool[0].id);
    });
  }
  const repeatBtn = document.getElementById("repeatDrillBtn");
  if (repeatBtn) {
    repeatBtn.addEventListener("click", () => {
      const exp = getActiveExp();
      activeDrillId = exp.id;
      state.mode = "exam";
      document.querySelectorAll("[data-lab-mode]").forEach((b) => b.classList.toggle("active", b.dataset.labMode === "exam"));
      document.getElementById("loadBasicBtn").classList.add("hidden");
      document.getElementById("hintBtn").classList.add("hidden");
      elHintBox.classList.add("hidden");
      elEditor.value = exp.starterCode;
      state.drafts[exp.id] = exp.starterCode;
      saveState();
      renderBrief();
      syncIdeHighlight();
      elConsoleBadge.className = "console-badge warn";
      elConsoleBadge.textContent = "Tekrar Turu";
      elConsoleBody.innerHTML = `<div class="c-line info">🔁 Tekrar Turu Başladı! Şablondan sıfırdan yazıp tüm temel kontrolleri geçerek tekrar sayacını artır.</div>`;
      updateDrillBanner();
      elEditor.focus();
    });
  }

  // Boot (support optional ?exp=ip2-exp-08 deep link)
  const urlParams = new URLSearchParams(window.location.search);
  const reqExp = urlParams.get("exp");
  if (reqExp && EXPS.some((e) => e.id === reqExp)) state.activeId = reqExp;
  document.querySelectorAll("[data-lab-mode]").forEach((b) => b.classList.toggle("active", b.dataset.labMode === state.mode));
  renderProgress();
  selectExperiment(state.activeId);
})(typeof window !== "undefined" ? window : globalThis);
