(() => {
  "use strict";

  const STORAGE_KEY = "comu_arduino_lab_v1";
  const experiments = window.ARDUINO_LAB_EXPERIMENTS || [];

  // Persistent state (saved user code + completed experiments + critical repeat counts)
  let saved = { activeId: "exp1", codeByExp: {}, doneByExp: {}, repeatCounts: {}, speed: 1, muted: false };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) saved = Object.assign(saved, JSON.parse(raw));
  } catch (_) {}
  saved.repeatCounts = saved.repeatCounts || {};
  let criticalOnly = false;
  let activeDrillId = null;
  const isCriticalExp = (e) => e.num >= 7;

  function persist() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(saved)); } catch (_) {}
  }

  // URL param support: ?exp=exp7
  const params = new URLSearchParams(window.location.search);
  const urlExp = params.get("exp");
  if (urlExp && experiments.some((e) => e.id === urlExp)) {
    saved.activeId = urlExp;
  }

  // Virtual Hardware State
  const hwState = {
    running: false,
    runId: 0,
    startTime: 0,
    pinsMode: {},       // pin -> 0 INPUT, 1 OUTPUT
    digitalOut: {},     // pin -> 0 or 1
    pwmOut: {},         // pin -> 0..255
    switchA1: 0,        // 0 LOW, 1 HIGH
    buttons: { 6: 1, 5: 1, 4: 1, 3: 1 }, // Active-LOW (1=released, 0=pressed)
    lockedButtons: { 6: false, 5: false, 4: false, 3: false },
    ldr: 680,           // 0..1023
    pot: 512,           // 0..1023
    dhtTemp: 24,        // 0..50
    dhtHum: 48,         // 20..95
    dhtReadCalled: false,
    distanceCm: 28,     // 2..100
    trigPulseReady: false,
    servoPin: null,
    servoAngle: 90,
    buzzerFreq: 0,
    buzzerActive: false,
    neoPending: [[0, 0, 0], [0, 0, 0]],
    neoShown: [[0, 0, 0], [0, 0, 0]],
    neoBrightness: 255,
    neoShowCalled: false,
    neoSetCalled: false,
    lcdReady: false,
    lcdLines: ["                ", "                "],
    lcdCol: 0,
    lcdRow: 0,
    serialOpen: false,
    serialBaud: 9600,
    serialRxQueue: [],
    serialLog: "",
    warnings: new Set()
  };

  // Web Audio API Buzzer
  let audioCtx = null;
  let osc = null;
  let gainNode = null;
  let toneTimeout = null;

  function playToneAudio(freq, durationMs) {
    if (saved.muted || !freq || freq <= 0) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      stopToneAudio();
      osc = audioCtx.createOscillator();
      gainNode = audioCtx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime);
      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      osc.start();
      if (durationMs && durationMs > 0) {
        const scaled = Math.max(40, durationMs / saved.speed);
        toneTimeout = setTimeout(() => {
          stopToneAudio();
          hwState.buzzerActive = false;
          hwState.buzzerFreq = 0;
          updateBoardLive();
        }, scaled);
      }
    } catch (_) {}
  }

  function stopToneAudio() {
    if (toneTimeout) { clearTimeout(toneTimeout); toneTimeout = null; }
    try { if (osc) { osc.stop(); osc.disconnect(); } } catch (_) {}
    try { if (gainNode) gainNode.disconnect(); } catch (_) {}
    osc = null;
    gainNode = null;
  }

  // DOM References
  const el = {
    expList: document.getElementById("expList"),
    expBrief: document.getElementById("expBrief"),
    editorFileName: document.getElementById("editorFileName"),
    cursorPos: document.getElementById("cursorPos"),
    ideGutter: document.getElementById("ideGutter"),
    ideHighlight: document.getElementById("ideHighlight"),
    ideConsoleBody: document.getElementById("ideConsoleBody"),
    consoleBadge: document.getElementById("consoleBadge"),
    codeEditor: document.getElementById("codeEditor"),
    verifyBtn: document.getElementById("verifyBtn"),
    runBtn: document.getElementById("runBtn"),
    stopBtn: document.getElementById("stopBtn"),
    checkBtn: document.getElementById("checkBtn"),
    hintBtn: document.getElementById("hintBtn"),
    solutionBtn: document.getElementById("solutionBtn"),
    resetCodeBtn: document.getElementById("resetCodeBtn"),
    runtimeAlert: document.getElementById("runtimeAlert"),
    hintBox: document.getElementById("hintBox"),
    rubricBox: document.getElementById("rubricBox"),
    boardWidgets: document.getElementById("boardWidgets"),
    pinStrip: document.getElementById("pinStrip"),
    simStatusBadge: document.getElementById("simStatusBadge"),
    serialOutput: document.getElementById("serialOutput"),
    serialBaud: document.getElementById("serialBaud"),
    serialForm: document.getElementById("serialForm"),
    serialInput: document.getElementById("serialInput"),
    clearSerialBtn: document.getElementById("clearSerialBtn"),
    labDoneCount: document.getElementById("labDoneCount"),
    labProgressFill: document.getElementById("labProgressFill"),
    muteBtn: document.getElementById("muteBtn")
  };

  // =========================================================================
  // ARDUINO IDE: SYNTAX HIGHLIGHTER, LINE NUMBERS & COMPILER DIAGNOSTICS
  // =========================================================================
  const KNOWN_ARDUINO_FNS = [
    "setup", "loop", "pinMode", "digitalWrite", "digitalRead",
    "analogRead", "analogWrite", "delay", "delayMicroseconds",
    "pulseIn", "tone", "noTone", "map", "constrain", "abs", "min", "max", "millis"
  ];
  const KNOWN_ARDUINO_METHODS = [
    "begin", "print", "println", "available", "parseInt", "readString",
    "attach", "write", "read", "setBrightness", "setPixelColor", "Color",
    "show", "clear", "setCursor"
  ];
  const KNOWN_CONSTS = ["HIGH", "LOW", "INPUT", "OUTPUT", "INPUT_PULLUP", "A0", "A1", "A2", "A3", "A4", "A5", "NEO_GRB", "NEO_KHZ800"];
  const IDE_TOKEN_RE = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#\s*(?:include|define)\b|\b(?:void|int|long|float|double|bool|boolean|byte|char|const|unsigned|signed|static|String|Servo|dht11|LiquidCrystal|Adafruit_NeoPixel)\b|\b(?:if|else|for|while|return|switch|case|break|continue|default|true|false)\b|\b(?:setup|loop|pinMode|digitalWrite|digitalRead|analogRead|analogWrite|delay|delayMicroseconds|pulseIn|tone|noTone|map|constrain|abs|min|max|millis|Serial|begin|print|println|available|parseInt|readString|attach|write|read|humidity|temperature|setBrightness|setPixelColor|Color|show|clear|setCursor)\b|\b(?:HIGH|LOW|INPUT|OUTPUT|INPUT_PULLUP|A0|A1|A2|A3|A4|A5|NEO_GRB|NEO_KHZ800)\b|\b\d+(?:\.\d+)?\b)/g;

  let currentDiag = { errors: [], warnings: [] };
  let liveDiagTimer = null;

  function highlightArduinoLine(line) {
    if (!line) return " ";
    let out = "";
    let last = 0;
    IDE_TOKEN_RE.lastIndex = 0;
    let m;
    while ((m = IDE_TOKEN_RE.exec(line)) !== null) {
      if (m.index > last) out += esc(line.slice(last, m.index));
      const tok = m[0];
      let cls = "";
      if (tok.startsWith("//") || tok.startsWith("/*")) cls = "tok-com";
      else if (tok.startsWith('"') || tok.startsWith("'")) cls = "tok-str";
      else if (tok.startsWith("#")) cls = "tok-pre";
      else if (/^\d/.test(tok)) cls = "tok-num";
      else if (/^(?:HIGH|LOW|INPUT|OUTPUT|INPUT_PULLUP|A[0-5]|NEO_GRB|NEO_KHZ800)$/.test(tok)) cls = "tok-const";
      else if (/^(?:void|int|long|float|double|bool|boolean|byte|char|const|unsigned|signed|static|String|Servo|dht11|LiquidCrystal|Adafruit_NeoPixel)$/.test(tok)) cls = "tok-type";
      else if (/^(?:if|else|for|while|return|switch|case|break|continue|default|true|false)$/.test(tok)) cls = "tok-kw";
      else cls = "tok-fn";
      out += `<span class="${cls}">${esc(tok)}</span>`;
      last = m.index + tok.length;
    }
    if (last < line.length) out += esc(line.slice(last));
    return out;
  }

  function levenshtein(a, b) {
    const al = a.toLowerCase();
    const bl = b.toLowerCase();
    const dp = Array.from({ length: al.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= bl.length; j++) dp[0][j] = j;
    for (let i = 1; i <= al.length; i++) {
      for (let j = 1; j <= bl.length; j++) {
        const cost = al[i - 1] === bl[j - 1] ? 0 : 1;
        dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
      }
    }
    return dp[al.length][bl.length];
  }

  function suggestWord(word, candidates) {
    let best = null;
    let bestD = 99;
    for (const c of candidates) {
      const d = levenshtein(word, c);
      if (d < bestD) { bestD = d; best = c; }
    }
    const maxAllowed = word.length <= 4 ? 1 : (word.length <= 7 ? 2 : 3);
    return bestD <= maxAllowed ? best : null;
  }

  function analyzeArduinoCode(rawCode) {
    const errors = [];
    const warnings = [];
    const lines = rawCode.split("\n");

    // Gather declared helper functions & library objects
    const declaredFns = new Set(KNOWN_ARDUINO_FNS);
    const typePat = "(?:(?:unsigned|signed|const|static)\\s+)*(?:void|int|long|float|double|bool|boolean|byte|char|String)";
    const fnDeclRe = new RegExp(`^\\s*${typePat}\\s+([A-Za-z_]\\w*)\\s*\\(`);
    const skipCallWords = new Set(["if", "else", "for", "while", "switch", "return", "sizeof", "Adafruit_NeoPixel", "LiquidCrystal", "Servo", "dht11", "float", "int", "long", "double", "String"]);

    lines.forEach((ln) => {
      const m = ln.match(fnDeclRe);
      if (m) declaredFns.add(m[1]);
    });

    // Track braces and parens across lines
    const braceStack = [];
    const parenStack = [];
    let inBlockComment = false;

    lines.forEach((rawLine, idx) => {
      const lineNo = idx + 1;
      // Strip comments & strings from this line for safe structural inspection
      let clean = "";
      let inStr = null;
      for (let i = 0; i < rawLine.length; i++) {
        const ch = rawLine[i];
        const nx = rawLine[i + 1];
        if (inBlockComment) {
          if (ch === "*" && nx === "/") { inBlockComment = false; i++; }
          continue;
        }
        if (inStr) {
          if (ch === "\\" && i + 1 < rawLine.length) { i++; continue; }
          if (ch === inStr) inStr = null;
          continue;
        }
        if (ch === "/" && nx === "/") break;
        if (ch === "/" && nx === "*") { inBlockComment = true; i++; continue; }
        if (ch === '"' || ch === "'") { inStr = ch; clean += '""'; continue; }
        clean += ch;
      }

      const trimmed = clean.trim();
      if (!trimmed) return;

      // 1) #define trailing semicolon trap
      if (/^#define\b/.test(trimmed)) {
        if (trimmed.endsWith(";")) {
          errors.push({ line: lineNo, msg: "#define satırının sonuna noktalı virgül (;) konmaz! (Deney 3 Tuzağı)" });
        }
        return;
      }
      if (/^#include\b/.test(trimmed)) return;

      // 2) Brace & paren matching
      for (const ch of clean) {
        if (ch === "{") braceStack.push(lineNo);
        else if (ch === "}") {
          if (!braceStack.length) errors.push({ line: lineNo, msg: "Fazladan kapatma parantezi '}' var!" });
          else braceStack.pop();
        } else if (ch === "(") parenStack.push(lineNo);
        else if (ch === ")") {
          if (!parenStack.length) errors.push({ line: lineNo, msg: "Fazladan kapatma parantezi ')' var!" });
          else parenStack.pop();
        }
      }

      // 3) Single '=' inside if (...) warning
      const ifCond = clean.match(/\bif\s*\(([^)]+)\)/);
      if (ifCond && /(^|[^=!<>])=([^=]|$)/.test(ifCond[1])) {
        warnings.push({ line: lineNo, msg: "if koşulunda tek '=' atama yapar! Karşılaştırma için '==' mı demek istedin?" });
      }

      // 4) Standalone function call typo check (e.g. digitaklWrite -> digitalWrite)
      const isFnDecl = fnDeclRe.test(clean);
      const isObjCtor = /^\s*(?:LiquidCrystal|Adafruit_NeoPixel)\s+[A-Za-z_]\w*\s*\(/.test(clean);
      if (!isFnDecl && !isObjCtor) {
        const callRe = /(?<![.\w])([A-Za-z_]\w*)\s*\(/g;
        let cm;
        while ((cm = callRe.exec(clean)) !== null) {
          const name = cm[1];
          if (skipCallWords.has(name) || declaredFns.has(name)) continue;
          const sug = suggestWord(name, Array.from(declaredFns));
          if (sug) {
            errors.push({ line: lineNo, msg: `'${name}' tanımlı değil — bunu mu demek istedin: '${sug}'?` });
          } else {
            errors.push({ line: lineNo, msg: `'${name}(...)' fonksiyonu tanımlı değil! Yazımını kontrol et.` });
          }
        }
      }

      // 5) Dot method typo check (e.g. Serial.printl -> Serial.println, lcd.setcursor -> setCursor)
      const dotRe = /\.([A-Za-z_]\w*)\s*\(/g;
      let dm;
      while ((dm = dotRe.exec(clean)) !== null) {
        const mName = dm[1];
        if (KNOWN_ARDUINO_METHODS.includes(mName)) continue;
        const sug = suggestWord(mName, KNOWN_ARDUINO_METHODS);
        if (sug) {
          errors.push({ line: lineNo, msg: `'.${mName}()' bulunamadı — bunu mu demek istedin: '.${sug}()'?` });
        }
      }

      // 6) Case / typo check on HIGH / LOW / INPUT / OUTPUT
      const constRe = /\b(high|low|output|input|hgih|ouput|outpt|inpt|serail|seria|digtalWrite|pinmode)\b/gi;
      let km;
      while ((km = constRe.exec(clean)) !== null) {
        const w = km[1];
        if (KNOWN_CONSTS.includes(w) || KNOWN_ARDUINO_FNS.includes(w) || w === "Serial") continue;
        const sug = suggestWord(w, [...KNOWN_CONSTS, "Serial", "digitalWrite", "pinMode"]);
        if (sug && sug !== w) {
          errors.push({ line: lineNo, msg: `Büyük/küçük harf veya yazım hatası: '${w}' → doğrusu '${sug}'!` });
        }
      }

      // 7) Missing semicolon check at end of statement line
      const endsOk = /[;{},:]$/.test(trimmed);
      const isControlHeader = /^(?:if|else\s+if|else|for|while|switch)\b/.test(trimmed) || isFnDecl;
      if (!endsOk && !isControlHeader && !/\b(?:&&|\|\||\+|-|\*|\/|=)\s*$/.test(trimmed)) {
        errors.push({ line: lineNo, msg: "Satır sonunda noktalı virgül ';' eksik olabilir!" });
      }
    });

    if (braceStack.length) {
      errors.push({ line: braceStack[braceStack.length - 1], msg: `Satır ${braceStack[braceStack.length - 1]}'deki '{' süslü parantezi kapatılmamış!` });
    }
    if (parenStack.length) {
      errors.push({ line: parenStack[parenStack.length - 1], msg: `Satır ${parenStack[parenStack.length - 1]}'deki '(' parantezi kapatılmamış!` });
    }
    if (!/\bvoid\s+setup\s*\(/.test(rawCode)) {
      errors.push({ line: 1, msg: "Kodda 'void setup()' fonksiyonu eksik!" });
    }
    if (!/\bvoid\s+loop\s*\(/.test(rawCode)) {
      errors.push({ line: 1, msg: "Kodda 'void loop()' fonksiyonu eksik!" });
    }

    return { errors, warnings };
  }

  function getCursorLineCol() {
    const pos = el.codeEditor.selectionStart || 0;
    const before = el.codeEditor.value.slice(0, pos);
    const lines = before.split("\n");
    return { line: lines.length, col: lines[lines.length - 1].length + 1 };
  }

  function jumpToLine(lineNo) {
    const lines = el.codeEditor.value.split("\n");
    const target = Math.max(1, Math.min(lines.length, lineNo));
    let offset = 0;
    for (let i = 0; i < target - 1; i++) offset += lines[i].length + 1;
    el.codeEditor.focus();
    el.codeEditor.setSelectionRange(offset, offset + lines[target - 1].length);
    const lineHeight = 22;
    el.codeEditor.scrollTop = Math.max(0, (target - 4) * lineHeight);
    syncEditorScroll();
    renderIdeView();
  }

  function syncEditorScroll() {
    el.ideHighlight.scrollTop = el.codeEditor.scrollTop;
    el.ideHighlight.scrollLeft = el.codeEditor.scrollLeft;
    el.ideGutter.scrollTop = el.codeEditor.scrollTop;
  }

  function renderIdeView() {
    const code = el.codeEditor.value;
    const lines = code.split("\n");
    const cur = getCursorLineCol();
    el.cursorPos.textContent = `Satır ${cur.line}, Sütun ${cur.col}`;

    const errSet = new Set(currentDiag.errors.map((e) => e.line));
    const warnSet = new Set(currentDiag.warnings.map((w) => w.line));

    el.ideGutter.innerHTML = lines
      .map((_, i) => {
        const ln = i + 1;
        const cls = errSet.has(ln) ? "err-ln" : (warnSet.has(ln) ? "warn-ln" : (ln === cur.line ? "active-ln" : ""));
        return `<span class="ide-ln ${cls}">${ln}</span>`;
      })
      .join("");

    el.ideHighlight.innerHTML =
      lines
        .map((line, i) => {
          const ln = i + 1;
          const cls = errSet.has(ln) ? "err-line" : (warnSet.has(ln) ? "warn-line" : (ln === cur.line ? "active-line" : ""));
          return `<span class="code-line ${cls}">${highlightArduinoLine(line)}</span>`;
        })
        .join("") + "\n";

    syncEditorScroll();
    requestAnimationFrame(syncEditorScroll);
  }

  function renderConsole(diag, successMsg = null) {
    currentDiag = diag;
    renderIdeView();

    const rows = [];
    diag.errors.forEach((e) => {
      rows.push(`<div class="c-line err" data-jump-line="${e.line}"><span class="c-ln-tag">Satır ${e.line}</span>❌ ${esc(e.msg)}</div>`);
    });
    diag.warnings.forEach((w) => {
      rows.push(`<div class="c-line warn" data-jump-line="${w.line}"><span class="c-ln-tag">Satır ${w.line}</span>⚠️ ${esc(w.msg)}</div>`);
    });

    if (diag.errors.length > 0) {
      el.consoleBadge.textContent = `${diag.errors.length} Hata`;
      el.consoleBadge.className = "console-badge err";
    } else if (diag.warnings.length > 0) {
      el.consoleBadge.textContent = `${diag.warnings.length} Uyarı`;
      el.consoleBadge.className = "console-badge warn";
      if (successMsg) rows.unshift(`<div class="c-line ok">✅ ${esc(successMsg)}</div>`);
    } else {
      el.consoleBadge.textContent = "0 Hata · Temiz";
      el.consoleBadge.className = "console-badge ok";
      rows.push(`<div class="c-line ok">✅ ${esc(successMsg || "Derleme başarılı! Kodda yazım/sözdizimi hatası bulunmadı.")}</div>`);
    }

    el.ideConsoleBody.innerHTML = rows.join("");
    el.ideConsoleBody.querySelectorAll("[data-jump-line]").forEach((node) => {
      node.addEventListener("click", () => jumpToLine(Number(node.dataset.jumpLine)));
    });
  }

  function verifyCode() {
    const rawCode = el.codeEditor.value;
    const diag = analyzeArduinoCode(rawCode);
    if (diag.errors.length === 0) {
      try {
        const jsBody = transpileArduino(rawCode);
        const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
        new AsyncFunction("__hw", jsBody);
      } catch (err) {
        diag.errors.push({ line: 1, msg: err.message });
      }
    }
    renderConsole(diag, "Derleme tamamlandı — sanal karta yüklemeye hazır!");
    return diag.errors.length === 0;
  }

  function getActiveExp() {
    return experiments.find((e) => e.id === saved.activeId) || experiments[0];
  }

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showAlert(msg, isWarn = false) {
    el.runtimeAlert.textContent = msg;
    el.runtimeAlert.classList.remove("hidden", "warn");
    if (isWarn) el.runtimeAlert.classList.add("warn");
  }

  function hideAlert() {
    el.runtimeAlert.classList.add("hidden");
  }

  function resetHardwareOutputs() {
    stopToneAudio();
    hwState.pinsMode = {};
    hwState.digitalOut = {};
    hwState.pwmOut = {};
    hwState.dhtReadCalled = false;
    hwState.trigPulseReady = false;
    hwState.servoPin = null;
    hwState.servoAngle = 90;
    hwState.buzzerFreq = 0;
    hwState.buzzerActive = false;
    hwState.neoPending = [[0, 0, 0], [0, 0, 0]];
    hwState.neoShown = [[0, 0, 0], [0, 0, 0]];
    hwState.neoBrightness = 255;
    hwState.neoShowCalled = false;
    hwState.neoSetCalled = false;
    hwState.lcdReady = false;
    hwState.lcdLines = ["                ", "                "];
    hwState.lcdCol = 0;
    hwState.lcdRow = 0;
    hwState.serialOpen = false;
    hwState.serialRxQueue = [];
    hwState.serialLog = "";
    hwState.warnings.clear();
    el.serialOutput.textContent = "";
    el.serialBaud.textContent = "9600 baud (kapalı)";
  }

  function stopSimulation(statusText = "● DURDURULDU", statusClass = "idle") {
    hwState.running = false;
    hwState.runId += 1;
    stopToneAudio();
    hwState.buzzerActive = false;
    hwState.buzzerFreq = 0;
    el.runBtn.disabled = false;
    el.stopBtn.disabled = true;
    el.simStatusBadge.textContent = statusText;
    el.simStatusBadge.className = "sim-status " + statusClass;
    updateBoardLive();
  }

  // =========================================================================
  // ARDUINO C++ -> ASYNC JAVASCRIPT TRANSPILER
  // =========================================================================
  function stripCommentsPreserveStrings(src) {
    let out = "";
    let i = 0;
    let inStr = null;
    while (i < src.length) {
      const ch = src[i];
      const next = src[i + 1];
      if (inStr) {
        out += ch;
        if (ch === "\\" && i + 1 < src.length) { out += next; i += 2; continue; }
        if (ch === inStr) inStr = null;
        i++;
      } else if (ch === '"' || ch === "'") {
        inStr = ch;
        out += ch;
        i++;
      } else if (ch === "/" && next === "/") {
        while (i < src.length && src[i] !== "\n") i++;
      } else if (ch === "/" && next === "*") {
        i += 2;
        while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++;
        i += 2;
      } else {
        out += ch;
        i++;
      }
    }
    return out;
  }

  function transpileArduino(rawCode) {
    let code = stripCommentsPreserveStrings(rawCode);

    // 1) Parse #define macros (and catch classic Deney 3 trailing semicolon trap!)
    const defines = [];
    code = code.replace(/^\s*#define\s+([A-Za-z_]\w*)\s+(.+)$/gm, (_, name, val) => {
      const trimmed = val.trim();
      if (trimmed.endsWith(";")) {
        throw new Error(`Derleme Hatası (Deney 3 Tuzağı!): "#define ${name} ${trimmed}" satırının sonuna noktalı virgül (;) konmaz!`);
      }
      defines.push([name, trimmed]);
      return "";
    });

    // 2) Strip #include directives
    code = code.replace(/^\s*#include\s+[<"][^>"]+[>"]/gm, "");

    // Apply #define substitutions (longest names first)
    defines.sort((a, b) => b[0].length - a[0].length);
    for (const [name, val] of defines) {
      code = code.replace(new RegExp(`\\b${name}\\b`, "g"), `(${val})`);
    }

    // 3) Library object instantiations
    code = code.replace(
      /Adafruit_NeoPixel\s+(\w+)\s*=\s*Adafruit_NeoPixel\s*\(([^)]*)\)\s*;/g,
      "let $1 = __hw.createNeoPixel($2);"
    );
    code = code.replace(
      /Adafruit_NeoPixel\s+(\w+)\s*\(([^)]*)\)\s*;/g,
      "let $1 = __hw.createNeoPixel($2);"
    );
    code = code.replace(/Servo\s+(\w+)\s*;/g, "let $1 = __hw.createServo();");
    code = code.replace(/dht11\s+(\w+)\s*;/g, "let $1 = __hw.createDht11();");
    code = code.replace(/LiquidCrystal\s+(\w+)\s*\(([^)]*)\)\s*;/g, "let $1 = __hw.createLcd($2);");

    // 4) Collect and transform function definitions (void setup(), int mesafe(...), etc.)
    const helperNames = new Set();
    const typePat = "(?:(?:unsigned|signed|const|static)\\s+)*(?:void|int|long|float|double|bool|boolean|byte|char|String)";
    const fnRegex = new RegExp(`(^|\\n)\\s*(${typePat})\\s+([A-Za-z_]\\w*)\\s*\\(([^)]*)\\)\\s*\\{`, "g");
    code = code.replace(fnRegex, (_, lead, _ret, fnName, paramsStr) => {
      if (fnName !== "setup" && fnName !== "loop") helperNames.add(fnName);
      const cleanParams = paramsStr
        .split(",")
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => p.replace(new RegExp(`^${typePat}\\s+`), "").trim())
        .join(", ");
      return `${lead}async function ${fnName}(${cleanParams}) {`;
    });

    // 5) Transform C++ variable declarations (const / let), including inside for(...)
    const varTypePat = "(?:(?:unsigned|signed)\\s+)?(?:int|long|float|double|bool|boolean|byte|char|String)";
    code = code.replace(new RegExp(`\\bconst\\s+${varTypePat}\\s+`, "g"), "const ");
    code = code.replace(new RegExp(`\\b${varTypePat}\\s+(?=[A-Za-z_]\\w*\\s*(=|,|;))`, "g"), "let ");

    // 6) C-style casts: (float)x, (int)x, (long)x
    code = code.replace(/\(\s*(?:float|double)\s*\)\s*([A-Za-z_][\w.]*)/g, "Number($1)");
    code = code.replace(/\(\s*(?:int|long)\s*\)\s*([A-Za-z_][\w.]*)/g, "Math.trunc($1)");

    // 7) Async delay & delayMicroseconds
    code = code.replace(/\bdelay\s*\(/g, "await __hw.delay(");
    code = code.replace(/\bdelayMicroseconds\s*\(/g, "await __hw.delayMicros(");

    // 8) Await calls to user helper functions (e.g., mesafe(...), duduk(...))
    for (const hName of helperNames) {
      code = code.replace(
        new RegExp(`(?<!function\\s)(?<!await\\s)\\b${hName}\\s*\\(`, "g"),
        `await ${hName}(`
      );
    }

    // 9) Cooperative yield inside while/for loops so browser never freezes
    code = code.replace(/(while\s*\([^)]*\)\s*\{)/g, "$1 await __hw.tick();");
    code = code.replace(/(for\s*\([^)]*\)\s*\{)/g, "$1 await __hw.tick();");

    if (!/async function setup\s*\(/.test(code)) {
      throw new Error("Derleme Hatası: Kodda 'void setup()' fonksiyonu bulunamadı!");
    }
    if (!/async function loop\s*\(/.test(code)) {
      throw new Error("Derleme Hatası: Kodda 'void loop()' fonksiyonu bulunamadı!");
    }

    const wrapped = `
      const {
        HIGH, LOW, INPUT, OUTPUT, INPUT_PULLUP,
        A0, A1, A2, A3, A4, A5, NEO_GRB, NEO_KHZ800,
        pinMode, digitalWrite, digitalRead, analogRead, analogWrite,
        pulseIn, tone, noTone, map, constrain, abs, min, max, millis,
        Serial
      } = __hw.api;

      ${code}

      await setup();
      while (__hw.isRunning()) {
        await loop();
        await __hw.tick();
      }
    `;
    return wrapped;
  }

  // =========================================================================
  // VIRTUAL HARDWARE RUNTIME BRIDGE
  // =========================================================================
  function createRuntimeBridge(runId) {
    const checkCancelled = () => {
      if (!hwState.running || hwState.runId !== runId) {
        throw { __simStopped: true };
      }
    };

    const warnOnce = (key, message) => {
      if (!hwState.warnings.has(key)) {
        hwState.warnings.add(key);
        showAlert("⚠️ Sınav/Donanım Uyarısı: " + message, true);
      }
    };

    const appendSerial = (text) => {
      if (!hwState.serialOpen) {
        warnOnce("serial_begin", "Serial.begin(9600) çağrılmadan Seri Monitöre yazmaya çalışıyorsun!");
        return;
      }
      hwState.serialLog += text;
      if (hwState.serialLog.length > 5000) {
        hwState.serialLog = hwState.serialLog.slice(-4000);
      }
      el.serialOutput.textContent = hwState.serialLog;
      el.serialOutput.scrollTop = el.serialOutput.scrollHeight;
    };

    const formatVal = (v, dec) => {
      if (typeof v === "number" && typeof dec === "number") return v.toFixed(dec);
      if (typeof v === "number" && !Number.isInteger(v)) return v.toFixed(2);
      return String(v);
    };

    const exp = getActiveExp();

    const api = {
      HIGH: 1, LOW: 0, INPUT: 0, OUTPUT: 1, INPUT_PULLUP: 2,
      A0: 14, A1: 15, A2: 16, A3: 17, A4: 18, A5: 19,
      NEO_GRB: 0, NEO_KHZ800: 0,

      pinMode(pin, mode) {
        hwState.pinsMode[pin] = mode;
        updateBoardLive();
      },

      digitalWrite(pin, val) {
        const v = val ? 1 : 0;
        const prev = hwState.digitalOut[pin] || 0;
        hwState.digitalOut[pin] = v;
        hwState.pwmOut[pin] = v ? 255 : 0;
        // Detect HC-SR04 TRIG pulse (HIGH -> LOW)
        if (exp.hardware.hcsr04 && pin === exp.hardware.hcsr04.trigPin && prev === 1 && v === 0) {
          hwState.trigPulseReady = true;
        }
        updateBoardLive();
      },

      digitalRead(pin) {
        if (exp.hardware.switchA1 && pin === exp.hardware.switchA1.pin) {
          return hwState.switchA1;
        }
        if (exp.hardware.buttons && Object.prototype.hasOwnProperty.call(hwState.buttons, pin)) {
          return hwState.buttons[pin];
        }
        return hwState.digitalOut[pin] ? 1 : 0;
      },

      analogRead(pin) {
        // Arduino accepts both A0 (14) and 0
        if (pin === 0 || pin === 14) {
          if (exp.hardware.ldr) return hwState.ldr;
          if (exp.hardware.pot) return hwState.pot;
        }
        return 0;
      },

      analogWrite(pin, val) {
        const n = Math.trunc(Number(val) || 0);
        if (n > 255 || n < 0) {
          warnOnce("pwm_overflow", `analogWrite(${pin}, ${n}) 0–255 sınırını aştı! map(deger, 0, 1023, 0, 255) unutulduğu için mod-256 taşması oluştu!`);
        }
        const wrapped = ((n % 256) + 256) % 256;
        hwState.pwmOut[pin] = wrapped;
        hwState.digitalOut[pin] = wrapped > 0 ? 1 : 0;
        updateBoardLive();
      },

      pulseIn(pin, state) {
        if (exp.hardware.hcsr04 && pin === exp.hardware.hcsr04.echoPin && state === 1) {
          if (!hwState.trigPulseReady) {
            warnOnce("trig_missing", "HC-SR04 TRIG pinine 10 µs HIGH darbesi gönderilmeden pulseIn() çağrıldı!");
            return 0;
          }
          hwState.trigPulseReady = false;
          return Math.round(hwState.distanceCm * 58.2);
        }
        return 0;
      },

      tone(pin, freq, duration) {
        hwState.buzzerActive = true;
        hwState.buzzerFreq = Math.round(Number(freq) || 0);
        hwState.digitalOut[pin] = 1;
        playToneAudio(hwState.buzzerFreq, duration);
        updateBoardLive();
      },

      noTone(pin) {
        hwState.buzzerActive = false;
        hwState.buzzerFreq = 0;
        hwState.digitalOut[pin] = 0;
        stopToneAudio();
        updateBoardLive();
      },

      map(x, inMin, inMax, outMin, outMax) {
        return Math.trunc(((x - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin);
      },

      constrain(x, a, b) {
        return Math.min(Math.max(x, a), b);
      },

      abs: Math.abs,
      min: Math.min,
      max: Math.max,
      millis() {
        return Math.round(performance.now() - hwState.startTime);
      },

      Serial: {
        begin(baud) {
          hwState.serialOpen = true;
          hwState.serialBaud = baud || 9600;
          el.serialBaud.textContent = `${hwState.serialBaud} baud · AÇIK`;
        },
        print(v, dec) { appendSerial(formatVal(v, dec)); },
        println(v = "", dec) { appendSerial(formatVal(v, dec) + "\n"); },
        available() { return hwState.serialRxQueue.length; },
        parseInt() {
          if (!hwState.serialRxQueue.length) return 0;
          const next = hwState.serialRxQueue.shift();
          const parsed = parseInt(next, 10);
          return Number.isNaN(parsed) ? 0 : parsed;
        },
        readString() {
          if (!hwState.serialRxQueue.length) return "";
          return hwState.serialRxQueue.shift();
        }
      }
    };

    return {
      api,
      isRunning: () => hwState.running && hwState.runId === runId,
      async delay(ms) {
        checkCancelled();
        // Check neoPixel missing show() warning
        if (hwState.neoSetCalled && !hwState.neoShowCalled) {
          warnOnce("neo_show", "pixels.setPixelColor(...) çağrıldı ama pixels.show() unutuldu — dnyBOT gözleri güncellenmez!");
        }
        const scaled = Math.max(15, (Number(ms) || 0) / saved.speed);
        const start = performance.now();
        while (performance.now() - start < scaled) {
          checkCancelled();
          await new Promise((r) => setTimeout(r, Math.min(30, scaled)));
        }
        checkCancelled();
      },
      async delayMicros(_us) {
        checkCancelled();
      },
      async tick() {
        checkCancelled();
        await new Promise((r) => setTimeout(r, 16));
        checkCancelled();
      },
      createNeoPixel(count, pin) {
        hwState.pinsMode[pin] = 1;
        return {
          begin() {},
          setBrightness(b) { hwState.neoBrightness = Math.min(255, Math.max(0, Number(b) || 0)); },
          Color(r, g, b) { return [r & 255, g & 255, b & 255]; },
          setPixelColor(idx, rgb) {
            if (idx === 0 || idx === 1) {
              hwState.neoPending[idx] = Array.isArray(rgb) ? rgb : [0, 0, 0];
              hwState.neoSetCalled = true;
            }
          },
          clear() {
            hwState.neoPending = [[0, 0, 0], [0, 0, 0]];
          },
          show() {
            hwState.neoShowCalled = true;
            const scale = hwState.neoBrightness / 255;
            hwState.neoShown = hwState.neoPending.map(([r, g, b]) => [
              Math.round(r * scale),
              Math.round(g * scale),
              Math.round(b * scale)
            ]);
            updateBoardLive();
          }
        };
      },
      createServo() {
        return {
          attach(pin) {
            hwState.servoPin = pin;
            hwState.pinsMode[pin] = 1;
            updateBoardLive();
          },
          write(angle) {
            if (hwState.servoPin === null) {
              warnOnce("servo_attach", "setup() içinde myservo.attach(2) çağrılmadan write() çalıştırıldı!");
            }
            hwState.servoAngle = Math.min(180, Math.max(0, Math.round(Number(angle) || 0)));
            updateBoardLive();
          }
        };
      },
      createDht11() {
        const obj = {
          humidity: 0,
          temperature: 0,
          read(_pin) {
            hwState.dhtReadCalled = true;
            obj.humidity = hwState.dhtHum;
            obj.temperature = hwState.dhtTemp;
            return 0;
          }
        };
        return new Proxy(obj, {
          get(target, prop) {
            if ((prop === "temperature" || prop === "humidity") && !hwState.dhtReadCalled) {
              warnOnce("dht_read", "DHT11.read(DHT11PIN) çağrılmadan değer okundu — gerçek kartta 0.00 döner!");
            }
            return target[prop];
          }
        });
      },
      createLcd(rs, e, d4, d5, d6, d7) {
        [rs, e, d4, d5, d6, d7].forEach((p) => { hwState.pinsMode[p] = 1; });
        return {
          begin(_cols, _rows) {
            hwState.lcdReady = true;
            hwState.lcdLines = ["                ", "                "];
            hwState.lcdCol = 0;
            hwState.lcdRow = 0;
            updateBoardLive();
          },
          clear() {
            hwState.lcdLines = ["                ", "                "];
            hwState.lcdCol = 0;
            hwState.lcdRow = 0;
            updateBoardLive();
          },
          setCursor(col, row) {
            hwState.lcdCol = Math.max(0, Math.min(15, Math.trunc(Number(col) || 0)));
            hwState.lcdRow = Math.max(0, Math.min(1, Math.trunc(Number(row) || 0)));
          },
          print(val) {
            if (!hwState.lcdReady) {
              warnOnce("lcd_begin", "setup() içinde lcd.begin(16, 2) çağrılmadan lcd.print() kullanıldı!");
            }
            const str = String(val);
            const chars = hwState.lcdLines[hwState.lcdRow].split("");
            for (let i = 0; i < str.length && hwState.lcdCol < 16; i++) {
              chars[hwState.lcdCol] = str[i];
              hwState.lcdCol++;
            }
            hwState.lcdLines[hwState.lcdRow] = chars.join("");
            updateBoardLive();
          }
        };
      }
    };
  }

  async function runSketch() {
    stopSimulation("● ÇALIŞIYOR", "running");
    hideAlert();
    resetHardwareOutputs();

    const rawCode = el.codeEditor.value;
    const diag = analyzeArduinoCode(rawCode);
    if (diag.errors.length > 0) {
      renderConsole(diag);
      stopSimulation("● DERLEME HATASI", "error");
      showAlert(`❌ ${diag.errors.length} derleme hatası bulundu! Aşağıdaki Çıktı Konsolundaki satır numarasına tıkla ve düzelt.`, false);
      jumpToLine(diag.errors[0].line);
      return;
    }

    let jsBody;
    try {
      jsBody = transpileArduino(rawCode);
    } catch (err) {
      renderConsole({ errors: [{ line: 1, msg: err.message }], warnings: diag.warnings });
      stopSimulation("● DERLEME HATASI", "error");
      showAlert("❌ " + err.message, false);
      return;
    }

    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    let runner;
    try {
      runner = new AsyncFunction("__hw", jsBody);
    } catch (err) {
      renderConsole({ errors: [{ line: 1, msg: "Sözdizimi Hatası: " + err.message }], warnings: diag.warnings });
      stopSimulation("● SÖZDİZİMİ HATASI", "error");
      showAlert("❌ Sözdizimi Hatası: " + err.message + " (Noktalı virgül, süslü parantez veya değişken adını kontrol et.)", false);
      return;
    }

    renderConsole(diag, "Kod derlendi ve sanal dnyARDUINO v4 kartına yüklendi!");

    hwState.running = true;
    hwState.runId += 1;
    hwState.startTime = performance.now();
    const myRunId = hwState.runId;
    el.runBtn.disabled = true;
    el.stopBtn.disabled = false;
    el.simStatusBadge.textContent = "● ÇALIŞIYOR";
    el.simStatusBadge.className = "sim-status running";

    const bridge = createRuntimeBridge(myRunId);
    try {
      await runner(bridge);
    } catch (err) {
      if (err && err.__simStopped) return;
      stopSimulation("● ÇALIŞMA HATASI", "error");
      showAlert("❌ Çalışma Zamanı Hatası: " + (err?.message || String(err)), false);
    }
  }

  // =========================================================================
  // UI RENDERING: RAIL, BRIEF, VIRTUAL BOARD & PIN MONITOR
  // =========================================================================
  function renderProgress() {
    const done = experiments.filter((e) => saved.doneByExp[e.id]).length;
    const totalRepeats = Object.values(saved.repeatCounts || {}).reduce((s, n) => s + (Number(n) || 0), 0);
    el.labDoneCount.textContent = `${done} / ${experiments.length}`;
    const repEl = document.getElementById("labRepeatCount");
    if (repEl) repEl.textContent = String(totalRepeats);
    el.labProgressFill.style.width = `${Math.round((done / experiments.length) * 100)}%`;
  }

  function updateDrillBanner() {
    const banner = document.getElementById("drillBanner");
    if (!banner) return;
    const active = getActiveExp();
    if (activeDrillId === active.id) {
      const cnt = saved.repeatCounts[active.id] || 0;
      banner.textContent = `🔁 TEKRAR TURU AKTİF · Hedef: Şablondan sıfırdan yazıp tüm rubrik kontrollerini geç · Mevcut tekrar: ×${cnt}`;
      banner.classList.remove("hidden");
    } else {
      banner.classList.add("hidden");
    }
  }

  function renderRail() {
    const active = getActiveExp();
    const shown = criticalOnly ? experiments.filter(isCriticalExp) : experiments;
    el.expList.innerHTML = shown
      .map((e) => {
        const isDone = Boolean(saved.doneByExp[e.id]);
        const isActive = e.id === active.id;
        const crit = isCriticalExp(e);
        const rc = saved.repeatCounts[e.id] || 0;
        const repBadge = rc > 0 ? `<span class="repeat-chip">🔁×${rc}</span>` : "";
        return `
          <button type="button" class="exp-item ${isActive ? "active" : ""} ${isDone ? "done" : ""} ${e.isFinal ? "final" : ""}" data-exp-id="${e.id}">
            <span class="exp-num">${isDone ? "✓" : e.num}</span>
            <div class="exp-meta">
              <div class="exp-name">${crit ? "🔥 " : ""}Deney ${e.num}: ${esc(e.title)}</div>
              <div class="exp-tag">${esc(e.badge)}${repBadge}</div>
            </div>
          </button>`;
      })
      .join("");

    el.expList.querySelectorAll(".exp-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSimulation("● HAZIR", "idle");
        activeDrillId = null;
        saved.activeId = btn.dataset.expId;
        persist();
        renderActiveExperiment();
        updateDrillBanner();
      });
    });
    updateDrillBanner();
  }

  function renderBrief(exp) {
    el.expBrief.innerHTML = `
      <div class="brief-top">
        <span class="pill">Deney ${exp.num} / ${experiments.length} · ${esc(exp.badge)}</span>
        ${exp.pins.map((p) => `<span class="pill pin">${esc(p)}</span>`).join("")}
      </div>
      <h2>${esc(exp.title)}</h2>
      <p class="brief-goal">${esc(exp.goal)}</p>
      <ol class="brief-steps">
        ${exp.steps.map((s) => `<li>${esc(s)}</li>`).join("")}
      </ol>
      <div class="brief-trap"><strong>⚡ Sınav Tuzağı:</strong> ${esc(exp.trap)}</div>
      ${exp.bonusTasks?.length ? `<div class="brief-bonus"><strong>🎯 Föy Ek Görevleri (Çalıştıktan Sonra Dene):</strong><br>${exp.bonusTasks.map(esc).join("<br>")}</div>` : ""}
    `;
  }

  function renderBoardWidgets(exp) {
    const hw = exp.hardware;
    const parts = [];

    if (hw.leds) {
      parts.push(`
        <div class="hw-module">
          <div class="hw-title"><span>💡 LED Bankı</span><span>Dijital / PWM Çıkış</span></div>
          <div class="led-bank">
            ${hw.leds.map((l) => `
              <div class="led-unit">
                <div class="led-bulb" id="led-bulb-${l.pin}" data-color="${l.color}" data-pwm="${l.pwm ? "1" : "0"}"></div>
                <div class="led-label">${esc(l.label)}</div>
                <div class="led-val" id="led-val-${l.pin}">LOW (0)</div>
              </div>
            `).join("")}
          </div>
        </div>
      `);
    }

    if (hw.dnybot) {
      parts.push(`
        <div class="hw-module">
          <div class="hw-title"><span>🤖 dnyBOT RGB Gözler</span><span>Pin ${hw.dnybot.pin} · NeoPixel</span></div>
          <div class="dnybot-face">
            <div class="dnybot-eyes">
              <div class="bot-eye-wrap">
                <div class="bot-eye" id="botEye0"></div>
                <span class="led-val">Sol (0)</span>
              </div>
              <div class="bot-eye-wrap">
                <div class="bot-eye" id="botEye1"></div>
                <span class="led-val">Sağ (1)</span>
              </div>
            </div>
            <div class="bot-mouth"></div>
          </div>
        </div>
      `);
    }

    if (hw.switchA1) {
      parts.push(`
        <div class="hw-module">
          <div class="hw-title"><span>🔀 A1 Anahtar (Toggle)</span><span>Pin ${hw.switchA1.pin} · INPUT</span></div>
          <div class="switch-row">
            <span class="led-label">${esc(hw.switchA1.label)}</span>
            <button type="button" id="switchA1Btn" class="toggle-switch ${hwState.switchA1 ? "on" : ""}">
              ${hwState.switchA1 ? "AÇIK (HIGH)" : "KAPALI (LOW)"}
            </button>
          </div>
        </div>
      `);
    }

    if (hw.buttons) {
      parts.push(`
        <div class="hw-module">
          <div class="hw-title"><span>🔘 4 Buton (Active-LOW)</span><span>Basılı = LOW (0)</span></div>
          <div class="btn-grid">
            ${hw.buttons.map((b) => `
              <div class="tact-card" style="--btn-c:${b.color}">
                <button type="button" class="tact-press ${hwState.buttons[b.pin] === 0 ? "pressed" : ""}" data-bpin="${b.pin}">
                  ${esc(b.label)}
                </button>
                <label class="tact-lock">
                  <span>Basılı Tut (Kilitle)</span>
                  <input type="checkbox" class="tact-lock-cb" data-bpin="${b.pin}" ${hwState.lockedButtons[b.pin] ? "checked" : ""} />
                </label>
              </div>
            `).join("")}
          </div>
        </div>
      `);
    }

    if (hw.ldr) {
      parts.push(`
        <div class="hw-module">
          <div class="hw-title"><span>☀️ LDR Işık Sensörü</span><span>Pin A0 · 0–1023</span></div>
          <div class="sensor-row">
            <div class="sensor-head"><span>🌑 Karanlık ↔ Aydınlık ☀️</span><strong id="ldrValText">${hwState.ldr}</strong></div>
            <input type="range" id="ldrSlider" class="sensor-slider" min="0" max="1023" value="${hwState.ldr}" />
          </div>
        </div>
      `);
    }

    if (hw.pot) {
      parts.push(`
        <div class="hw-module">
          <div class="hw-title"><span>🎛️ Radyo POT (Potansiyometre)</span><span>Pin A0 · 0–1023</span></div>
          <div class="sensor-row">
            <div class="sensor-head"><span>Döndürme Değeri</span><strong id="potValText">${hwState.pot}</strong></div>
            <input type="range" id="potSlider" class="sensor-slider" min="0" max="1023" value="${hwState.pot}" />
          </div>
        </div>
      `);
    }

    if (hw.servo) {
      parts.push(`
        <div class="hw-module">
          <div class="hw-title"><span>⚙️ Servo Motor (SG90)</span><span>Pin ${hw.servo.pin} · 0°–180°</span></div>
          <div class="servo-wrap">
            <svg width="136" height="84" viewBox="0 0 140 86" aria-label="Servo açı göstergesi">
              <path d="M 16 74 A 54 54 0 0 1 124 74" fill="none" stroke="#334155" stroke-width="8" stroke-linecap="round"/>
              <text x="10" y="84" fill="#94a3b8" font-size="10">0°</text>
              <text x="62" y="14" fill="#94a3b8" font-size="10">90°</text>
              <text x="116" y="84" fill="#94a3b8" font-size="10">180°</text>
              <g id="servoArm" transform="rotate(0 70 74)">
                <line x1="70" y1="74" x2="70" y2="24" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
                <circle cx="70" cy="74" r="8" fill="#f43f5e" stroke="#fff" stroke-width="2"/>
              </g>
            </svg>
            <div>
              <div class="servo-readout" id="servoAngleText">90°</div>
              <div class="led-val">myservo.write()</div>
            </div>
          </div>
        </div>
      `);
    }

    if (hw.dht11) {
      parts.push(`
        <div class="hw-module">
          <div class="hw-title"><span>🌡️ DHT11 Sıcaklık & Nem</span><span>Pin ${hw.dht11.pin}</span></div>
          <div class="sensor-row">
            <div class="sensor-head"><span>Sıcaklık (°C)</span><strong id="dhtTempText">${hwState.dhtTemp} °C</strong></div>
            <input type="range" id="dhtTempSlider" class="sensor-slider" min="0" max="50" value="${hwState.dhtTemp}" />
          </div>
          <div class="sensor-row">
            <div class="sensor-head"><span>Nem (%)</span><strong id="dhtHumText">%${hwState.dhtHum}</strong></div>
            <input type="range" id="dhtHumSlider" class="sensor-slider" min="20" max="95" value="${hwState.dhtHum}" />
          </div>
        </div>
      `);
    }

    if (hw.hcsr04) {
      parts.push(`
        <div class="hw-module">
          <div class="hw-title"><span>📡 HC-SR04 Ultrasonik</span><span>TRIG:${hw.hcsr04.trigPin} · ECHO:${hw.hcsr04.echoPin}</span></div>
          <div class="sensor-row">
            <div class="sensor-head"><span>Engel Mesafesi</span><strong id="distValText">${hwState.distanceCm} cm</strong></div>
            <input type="range" id="distSlider" class="sensor-slider" min="2" max="100" value="${hwState.distanceCm}" />
            <div class="radar-bar"><div class="radar-fill" id="radarFill" style="width:${hwState.distanceCm}%"></div></div>
          </div>
        </div>
      `);
    }

    if (hw.buzzer) {
      parts.push(`
        <div class="hw-module">
          <div class="hw-title"><span>🔊 Düdük / Buzzer</span><span>Pin ${hw.buzzer.pin}</span></div>
          <div class="buzzer-wrap">
            <div class="buzzer-disc" id="buzzerDisc">🔔</div>
            <div>
              <div class="led-label" id="buzzerLabel">Sessiz (0 Hz)</div>
              <div class="led-val">tone() / noTone()</div>
            </div>
          </div>
        </div>
      `);
    }

    if (hw.lcd) {
      parts.push(`
        <div class="hw-module">
          <div class="hw-title"><span>🖥️ 16×2 Karakter LCD</span><span>RS:2 E:3 D4..7:4..7</span></div>
          <div class="lcd-bezel">
            <div class="lcd-screen" id="lcdScreen">                \n                </div>
          </div>
        </div>
      `);
    }

    el.boardWidgets.innerHTML = parts.join("");
    bindHardwareControls();
    updateBoardLive();
  }

  function bindHardwareControls() {
    const sw = document.getElementById("switchA1Btn");
    if (sw) {
      sw.addEventListener("click", () => {
        hwState.switchA1 = hwState.switchA1 ? 0 : 1;
        sw.textContent = hwState.switchA1 ? "AÇIK (HIGH)" : "KAPALI (LOW)";
        sw.classList.toggle("on", Boolean(hwState.switchA1));
        updatePinStrip();
      });
    }

    el.boardWidgets.querySelectorAll(".tact-press").forEach((btn) => {
      const pin = Number(btn.dataset.bpin);
      const press = () => { hwState.buttons[pin] = 0; btn.classList.add("pressed"); updatePinStrip(); };
      const release = () => {
        if (!hwState.lockedButtons[pin]) {
          hwState.buttons[pin] = 1;
          btn.classList.remove("pressed");
          updatePinStrip();
        }
      };
      btn.addEventListener("mousedown", press);
      btn.addEventListener("mouseup", release);
      btn.addEventListener("mouseleave", release);
      btn.addEventListener("touchstart", (e) => { e.preventDefault(); press(); });
      btn.addEventListener("touchend", release);
    });

    el.boardWidgets.querySelectorAll(".tact-lock-cb").forEach((cb) => {
      const pin = Number(cb.dataset.bpin);
      cb.addEventListener("change", () => {
        hwState.lockedButtons[pin] = cb.checked;
        hwState.buttons[pin] = cb.checked ? 0 : 1;
        const btn = el.boardWidgets.querySelector(`.tact-press[data-bpin="${pin}"]`);
        if (btn) btn.classList.toggle("pressed", cb.checked);
        updatePinStrip();
      });
    });

    const ldr = document.getElementById("ldrSlider");
    if (ldr) ldr.addEventListener("input", () => {
      hwState.ldr = Number(ldr.value);
      document.getElementById("ldrValText").textContent = String(hwState.ldr);
      updatePinStrip();
    });

    const pot = document.getElementById("potSlider");
    if (pot) pot.addEventListener("input", () => {
      hwState.pot = Number(pot.value);
      document.getElementById("potValText").textContent = String(hwState.pot);
      updatePinStrip();
    });

    const dhtT = document.getElementById("dhtTempSlider");
    if (dhtT) dhtT.addEventListener("input", () => {
      hwState.dhtTemp = Number(dhtT.value);
      document.getElementById("dhtTempText").textContent = `${hwState.dhtTemp} °C`;
    });

    const dhtH = document.getElementById("dhtHumSlider");
    if (dhtH) dhtH.addEventListener("input", () => {
      hwState.dhtHum = Number(dhtH.value);
      document.getElementById("dhtHumText").textContent = `%${hwState.dhtHum}`;
    });

    const dist = document.getElementById("distSlider");
    if (dist) dist.addEventListener("input", () => {
      hwState.distanceCm = Number(dist.value);
      document.getElementById("distValText").textContent = `${hwState.distanceCm} cm`;
      document.getElementById("radarFill").style.width = `${hwState.distanceCm}%`;
    });
  }

  function updatePinStrip() {
    const pins = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    const exp = getActiveExp();
    const analogVal = exp.hardware.ldr ? hwState.ldr : (exp.hardware.pot ? hwState.pot : 0);
    const chips = pins.map((p) => {
      const pwm = hwState.pwmOut[p] || 0;
      const dig = hwState.digitalOut[p] ? 1 : 0;
      const isPwm = pwm > 0 && pwm < 255;
      const cls = isPwm ? "pwm" : (dig ? "high" : "");
      const txt = isPwm ? `D${p}:${pwm}` : `D${p}:${dig ? "H" : "L"}`;
      return `<div class="pin-chip ${cls}">${txt}</div>`;
    });
    chips.push(`<div class="pin-chip ${analogVal > 0 ? "pwm" : ""}">A0:${analogVal}</div>`);
    el.pinStrip.innerHTML = chips.join("");
  }

  function updateBoardLive() {
    const exp = getActiveExp();
    const hw = exp.hardware;

    if (hw.leds) {
      hw.leds.forEach((l) => {
        const bulb = document.getElementById(`led-bulb-${l.pin}`);
        const valEl = document.getElementById(`led-val-${l.pin}`);
        if (!bulb || !valEl) return;
        const pwm = hwState.pwmOut[l.pin] || 0;
        const ratio = pwm / 255;
        if (ratio > 0) {
          bulb.style.background = l.color;
          bulb.style.opacity = String(0.25 + ratio * 0.75);
          bulb.style.boxShadow = `0 0 ${Math.round(8 + ratio * 22)}px ${l.color}`;
          valEl.textContent = l.pwm ? `PWM (${pwm}/255)` : "HIGH (5V)";
        } else {
          bulb.style.background = "#1e293b";
          bulb.style.opacity = "1";
          bulb.style.boxShadow = "none";
          valEl.textContent = l.pwm ? "PWM (0/255)" : "LOW (0V)";
        }
      });
    }

    if (hw.dnybot) {
      [0, 1].forEach((idx) => {
        const eye = document.getElementById(`botEye${idx}`);
        if (!eye) return;
        const [r, g, b] = hwState.neoShown[idx] || [0, 0, 0];
        if (r + g + b > 0) {
          eye.style.background = `rgb(${r},${g},${b})`;
          eye.style.boxShadow = `0 0 22px rgb(${r},${g},${b})`;
          eye.style.borderColor = "#fff";
        } else {
          eye.style.background = "#1e293b";
          eye.style.boxShadow = "none";
          eye.style.borderColor = "#334155";
        }
      });
    }

    if (hw.servo) {
      const arm = document.getElementById("servoArm");
      const txt = document.getElementById("servoAngleText");
      if (arm && txt) {
        const rot = hwState.servoAngle - 90; // 0° -> -90, 90° -> 0, 180° -> +90
        arm.setAttribute("transform", `rotate(${rot} 70 74)`);
        txt.textContent = `${hwState.servoAngle}°`;
      }
    }

    if (hw.buzzer) {
      const disc = document.getElementById("buzzerDisc");
      const lbl = document.getElementById("buzzerLabel");
      if (disc && lbl) {
        disc.classList.toggle("active", hwState.buzzerActive);
        lbl.textContent = hwState.buzzerActive ? `ÖTÜYOR · ${hwState.buzzerFreq} Hz` : "Sessiz (0 Hz)";
      }
    }

    if (hw.lcd) {
      const scr = document.getElementById("lcdScreen");
      if (scr) {
        scr.textContent = `${hwState.lcdLines[0]}\n${hwState.lcdLines[1]}`;
      }
    }

    updatePinStrip();
  }

  function renderActiveExperiment() {
    const exp = getActiveExp();
    renderProgress();
    renderRail();
    renderBrief(exp);
    resetHardwareOutputs();
    renderBoardWidgets(exp);

    el.editorFileName.textContent = `deney_${String(exp.num).padStart(2, "0")}.ino`;
    el.codeEditor.value = saved.codeByExp[exp.id] ?? exp.starterCode;
    currentDiag = { errors: [], warnings: [] };
    el.consoleBadge.textContent = "Hazır";
    el.consoleBadge.className = "console-badge ok";
    el.ideConsoleBody.innerHTML = `<div class="c-line info">Deney ${exp.num} yüklendi. Kodu yazıp <strong>✓ Doğrula</strong> veya <strong>▶ Yükle &amp; Çalıştır</strong> butonuna bas.</div>`;
    renderIdeView();
    el.hintBox.classList.add("hidden");
    el.rubricBox.classList.add("hidden");
    hideAlert();
    el.simStatusBadge.textContent = "● HAZIR";
    el.simStatusBadge.className = "sim-status idle";
  }

  // =========================================================================
  // EXAM RUBRIC CHECKER
  // =========================================================================
  function runRubricCheck() {
    const exp = getActiveExp();
    const code = el.codeEditor.value;
    let passed = 0;
    const rows = exp.checks.map((c) => {
      const ok = new RegExp(c.pattern, "i").test(code);
      if (ok) passed++;
      return `<div class="rubric-row ${ok ? "pass" : "fail"}"><span>${ok ? "✅" : "❌"}</span><span>${esc(c.label)}</span></div>`;
    });

    const allOk = passed === exp.checks.length;
    let drillMsg = "";
    if (allOk) {
      saved.doneByExp[exp.id] = true;
      if (activeDrillId === exp.id) {
        saved.repeatCounts[exp.id] = (saved.repeatCounts[exp.id] || 0) + 1;
        const n = saved.repeatCounts[exp.id];
        activeDrillId = null;
        drillMsg = `<div class="rubric-row pass"><span>🏆</span><span><strong>Tekrar #${n} tamamlandı!</strong> İstersen '🎲 Sıradaki Kritik' ile diğer kritik deneye geç.</span></div>`;
        el.consoleBadge.className = "console-badge ok";
        el.consoleBadge.textContent = `Tekrar #${n} ✓`;
        el.ideConsoleBody.innerHTML = `<div class="c-line ok">🏆 Tekrar #${n} tamamlandı! İstersen '🎲 Sıradaki Kritik' ile diğer kritik deneye geç.</div>`;
      }
      persist();
      renderProgress();
      renderRail();
    }

    el.rubricBox.innerHTML = `
      <div class="rubric-head">
        <span>${allOk ? "🎉 Tebrikler! Deney " + exp.num + " sınav rubriğinden tam puan aldı!" : "📋 Sınav Rubriği Kontrolü"}</span>
        <span>${passed} / ${exp.checks.length}</span>
      </div>
      ${drillMsg}
      ${rows.join("")}
    `;
    el.rubricBox.classList.remove("hidden");
  }

  // =========================================================================
  // EVENT WIRING
  // =========================================================================
  el.codeEditor.addEventListener("input", () => {
    saved.codeByExp[getActiveExp().id] = el.codeEditor.value;
    persist();
    renderIdeView();
    clearTimeout(liveDiagTimer);
    liveDiagTimer = setTimeout(() => {
      const d = analyzeArduinoCode(el.codeEditor.value);
      if (d.errors.length || d.warnings.length) {
        renderConsole(d);
      } else {
        currentDiag = { errors: [], warnings: [] };
        renderIdeView();
        el.consoleBadge.textContent = "0 Hata · Temiz";
        el.consoleBadge.className = "console-badge ok";
        el.ideConsoleBody.innerHTML = `<div class="c-line ok">✅ Canlı kontrol temiz — çalıştırmaya hazır!</div>`;
      }
    }, 450);
  });

  el.codeEditor.addEventListener("scroll", syncEditorScroll);
  el.codeEditor.addEventListener("click", renderIdeView);
  el.codeEditor.addEventListener("keyup", renderIdeView);
  el.codeEditor.addEventListener("select", renderIdeView);

  el.codeEditor.addEventListener("keydown", (e) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const s = el.codeEditor.selectionStart;
      const end = el.codeEditor.selectionEnd;
      el.codeEditor.value = el.codeEditor.value.slice(0, s) + "  " + el.codeEditor.value.slice(end);
      el.codeEditor.selectionStart = el.codeEditor.selectionEnd = s + 2;
      saved.codeByExp[getActiveExp().id] = el.codeEditor.value;
      persist();
      renderIdeView();
    } else if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      runSketch();
    } else if (e.key === "Enter") {
      // Arduino IDE auto-indent on Enter
      const s = el.codeEditor.selectionStart;
      const end = el.codeEditor.selectionEnd;
      const before = el.codeEditor.value.slice(0, s);
      const currentLine = before.split("\n").pop() || "";
      const indentMatch = currentLine.match(/^(\s*)/);
      let indent = indentMatch ? indentMatch[1] : "";
      if (currentLine.trimEnd().endsWith("{")) indent += "  ";
      e.preventDefault();
      el.codeEditor.value = el.codeEditor.value.slice(0, s) + "\n" + indent + el.codeEditor.value.slice(end);
      el.codeEditor.selectionStart = el.codeEditor.selectionEnd = s + 1 + indent.length;
      saved.codeByExp[getActiveExp().id] = el.codeEditor.value;
      persist();
      renderIdeView();
    }
  });

  el.verifyBtn.addEventListener("click", verifyCode);
  el.runBtn.addEventListener("click", runSketch);
  el.stopBtn.addEventListener("click", () => stopSimulation("● DURDURULDU", "idle"));
  el.checkBtn.addEventListener("click", runRubricCheck);

  el.hintBtn.addEventListener("click", () => {
    const exp = getActiveExp();
    el.hintBox.innerHTML = `<strong>💡 İpucu:</strong> ${esc(exp.hint)}`;
    el.hintBox.classList.toggle("hidden");
  });

  el.solutionBtn.addEventListener("click", () => {
    const exp = getActiveExp();
    el.codeEditor.value = exp.solutionCode;
    saved.codeByExp[exp.id] = exp.solutionCode;
    persist();
    hideAlert();
    verifyCode();
  });

  el.resetCodeBtn.addEventListener("click", () => {
    stopSimulation("● HAZIR", "idle");
    const exp = getActiveExp();
    el.codeEditor.value = exp.starterCode;
    saved.codeByExp[exp.id] = exp.starterCode;
    persist();
    currentDiag = { errors: [], warnings: [] };
    renderIdeView();
    el.rubricBox.classList.add("hidden");
    hideAlert();
  });

  el.serialForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = el.serialInput.value.trim();
    if (!val) return;
    hwState.serialRxQueue.push(val);
    el.serialInput.value = "";
    if (hwState.serialOpen) {
      hwState.serialLog += `> [Gönderildi]: ${val}\n`;
      el.serialOutput.textContent = hwState.serialLog;
      el.serialOutput.scrollTop = el.serialOutput.scrollHeight;
    }
  });

  el.clearSerialBtn.addEventListener("click", () => {
    hwState.serialLog = "";
    el.serialOutput.textContent = "";
  });

  document.querySelectorAll(".speed-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.speed) === saved.speed);
    btn.addEventListener("click", () => {
      saved.speed = Number(btn.dataset.speed);
      persist();
      document.querySelectorAll(".speed-btn").forEach((b) => b.classList.toggle("active", b === btn));
    });
  });

  function updateMuteUI() {
    el.muteBtn.textContent = saved.muted ? "🔇 Ses Kapalı" : "🔊 Ses Açık";
    el.muteBtn.classList.toggle("muted", saved.muted);
  }
  el.muteBtn.addEventListener("click", () => {
    saved.muted = !saved.muted;
    if (saved.muted) stopToneAudio();
    persist();
    updateMuteUI();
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
      const pool = experiments.filter((e) => isCriticalExp(e) && e.id !== active.id);
      if (!pool.length) return;
      pool.sort((a, b) => (saved.repeatCounts[a.id] || 0) - (saved.repeatCounts[b.id] || 0) || a.num - b.num);
      stopSimulation("● HAZIR", "idle");
      activeDrillId = null;
      saved.activeId = pool[0].id;
      persist();
      renderActiveExperiment();
      updateDrillBanner();
    });
  }
  const repeatBtn = document.getElementById("repeatDrillBtn");
  if (repeatBtn) {
    repeatBtn.addEventListener("click", () => {
      const exp = getActiveExp();
      activeDrillId = exp.id;
      stopSimulation("● HAZIR", "idle");
      el.codeEditor.value = exp.starterCode;
      saved.codeByExp[exp.id] = exp.starterCode;
      persist();
      currentDiag = { errors: [], warnings: [] };
      renderIdeView();
      el.rubricBox.classList.add("hidden");
      el.consoleBadge.className = "console-badge warn";
      el.consoleBadge.textContent = "Tekrar Turu";
      el.ideConsoleBody.innerHTML = `<div class="c-line info">🔁 Tekrar Turu Başladı! Şablondan sıfırdan yazıp tüm rubrik kontrollerini geçerek tekrar sayacını artır.</div>`;
      updateDrillBanner();
      el.codeEditor.focus();
    });
  }

  // Boot!
  updateMuteUI();
  renderActiveExperiment();
})();
