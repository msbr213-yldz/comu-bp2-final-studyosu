/* ============================================================================
   BLG-2107 · OOP I (JAVA) SANAL DENEY LABORATUVARI ENGINE
   - Synced Java IDE (Satır No + Canlı Sözdizimi + Hata Vurgusu)
   - javac Statik Analizör + Murat Hoca Sınav Tuzağı Yakalayıcısı
   - Java-Alt-Küme -> JS Çevirici + Canlı JVM & Stack/Heap/Dinamik Bağlama İzleyici
   ============================================================================ */

(function (globalScope) {
  "use strict";

  const STORAGE_KEY = "final_study_oop_lab_v1";

  // =========================================================================
  // 1. LEVENSHTEIN & JAVA VOCABULARY (TYPO SUGGESTER)
  // =========================================================================
  const JAVA_KEYWORDS = [
    "public", "private", "protected", "class", "interface", "abstract", "extends",
    "implements", "static", "final", "void", "return", "new", "this", "super",
    "if", "else", "for", "while", "switch", "case", "default", "break", "continue",
    "try", "catch", "finally", "throw", "throws", "instanceof", "true", "false", "null",
    "int", "double", "float", "long", "short", "byte", "char", "boolean", "String",
    "System", "List", "ArrayList", "Integer", "Math", "Override",
    "IllegalArgumentException", "ClassCastException", "Exception"
  ];

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    for (let i = 1; i <= m; i++) {
      for (let j = 1; j <= n; j++) {
        dp[i][j] = a[i - 1] === b[j - 1]
          ? dp[i - 1][j - 1]
          : 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
      }
    }
    return dp[m][n];
  }

  function suggestWord(word) {
    if (!word || word.length < 3) return null;
    let best = null;
    let bestDist = 3;
    for (const kw of JAVA_KEYWORDS) {
      if (kw === word) return null;
      const d = levenshtein(word.toLowerCase(), kw.toLowerCase());
      if (d > 0 && d < bestDist && Math.abs(word.length - kw.length) <= 2) {
        bestDist = d;
        best = kw;
      }
    }
    return best;
  }

  // =========================================================================
  // 2. JAVAC STATIC LINTER + MURAT HOCA TRAP DETECTOR
  // =========================================================================
  function stripStringsAndCommentsKeepLines(code) {
    let out = "";
    let i = 0;
    let inBlock = false;
    while (i < code.length) {
      const ch = code[i];
      const next = code[i + 1];
      if (inBlock) {
        if (ch === "*" && next === "/") {
          inBlock = false;
          out += "  ";
          i += 2;
        } else {
          out += ch === "\n" ? "\n" : " ";
          i++;
        }
      } else if (ch === "/" && next === "*") {
        inBlock = true;
        out += "  ";
        i += 2;
      } else if (ch === "/" && next === "/") {
        while (i < code.length && code[i] !== "\n") {
          out += " ";
          i++;
        }
      } else if (ch === '"' || ch === "'") {
        const quote = ch;
        out += quote;
        i++;
        while (i < code.length && code[i] !== quote && code[i] !== "\n") {
          if (code[i] === "\\") {
            out += "  ";
            i += 2;
          } else {
            out += " ";
            i++;
          }
        }
        if (i < code.length && code[i] === quote) {
          out += quote;
          i++;
        }
      } else {
        out += ch;
        i++;
      }
    }
    return out;
  }

  function lintJavaCode(rawCode) {
    const errors = [];
    const warnings = [];
    const lines = rawCode.split("\n");
    const clean = stripStringsAndCommentsKeepLines(rawCode);
    const cleanLines = clean.split("\n");

    // Collect declared classes & interfaces
    const declaredInterfaces = new Set();
    const declaredAbstract = new Set();
    const declaredClasses = new Set();
    for (let i = 0; i < cleanLines.length; i++) {
      const l = cleanLines[i];
      const im = l.match(/\binterface\s+([A-Za-z_]\w*)/);
      if (im) declaredInterfaces.add(im[1]);
      const am = l.match(/\babstract\s+class\s+([A-Za-z_]\w*)/);
      if (am) { declaredAbstract.add(am[1]); declaredClasses.add(am[1]); }
      const cm = l.match(/\bclass\s+([A-Za-z_]\w*)/);
      if (cm) declaredClasses.add(cm[1]);
    }

    // Check unbalanced brackets/braces/parens & unclosed strings
    let braceStack = [];
    let parenStack = [];
    let bracketStack = [];
    for (let i = 0; i < lines.length; i++) {
      const rawLine = lines[i];
      const cl = cleanLines[i];
      const ln = i + 1;

      // Unclosed double quote check (ignore comments)
      let inStr = false;
      for (let j = 0; j < rawLine.length; j++) {
        if (!inStr && rawLine[j] === "/" && rawLine[j + 1] === "/") break;
        if (rawLine[j] === "\\" && inStr) { j++; continue; }
        if (rawLine[j] === '"') inStr = !inStr;
      }
      if (inStr) {
        errors.push({ line: ln, msg: 'Kapatılmamış metin tırnağı (") bulundu.' });
      }

      for (let j = 0; j < cl.length; j++) {
        const c = cl[j];
        if (c === "{") braceStack.push(ln);
        else if (c === "}") {
          if (!braceStack.length) errors.push({ line: ln, msg: "Fazladan kapanan '}' süslü parantezi." });
          else braceStack.pop();
        } else if (c === "(") parenStack.push(ln);
        else if (c === ")") {
          if (!parenStack.length) errors.push({ line: ln, msg: "Fazladan kapanan ')' parantezi." });
          else parenStack.pop();
        } else if (c === "[") bracketStack.push(ln);
        else if (c === "]") {
          if (!bracketStack.length) errors.push({ line: ln, msg: "Fazladan kapanan ']' köşeli parantezi." });
          else bracketStack.pop();
        }
      }

      const trimmed = cl.trim();
      if (!trimmed) continue;

      // Common Java typos (Levenshtein + exact traps)
      if (/\bSystem\.out\.print(?:ln|f)?\b/.test(trimmed) === false && /\bSyst\w*\.out\./.test(trimmed)) {
        errors.push({ line: ln, msg: "Yazım hatası: 'System.out.println' şeklinde yazmalısın." });
      }
      if (/\bimplaments\b|\bimplemets\b|\bimplement\b(?!s)/.test(trimmed)) {
        errors.push({ line: ln, msg: "Yazım hatası: Arayüz uygularken 'implements' anahtar sözcüğü kullanılır." });
      }
      if (/\bextands\b|\bextend\b(?!s)/.test(trimmed)) {
        errors.push({ line: ln, msg: "Yazım hatası: Kalıtım için 'extends' anahtar sözcüğü kullanılır." });
      }
      if (/\bbool\s+[a-zA-Z_]/.test(trimmed)) {
        errors.push({ line: ln, msg: "Java'da 'bool' değil 'boolean' kullanılır!" });
      }
      if (/\bpubilc\b|\bpulbic\b|\bprivte\b|\bretrun\b|\bStrnig\b/.test(trimmed)) {
        const bad = trimmed.match(/\b(pubilc|pulbic|privte|retrun|Strnig)\b/)[1];
        const sug = suggestWord(bad) || "doğru anahtar kelime";
        errors.push({ line: ln, msg: `Yazım hatası: '${bad}' yerine '${sug}' yazmalısın.` });
      }

      // MURAT HOCA TRAP 1: String == comparison
      if (/==\s*"[^"]*"|"[^"]*"\s*==|!=\s*"[^"]*"|"[^"]*"\s*!=/.test(rawLine.replace(/\/\/.*$/, ""))) {
        warnings.push({ line: ln, msg: "Murat Hoca Tuzağı: String karşılaştırmasında '==' yerine '.equals()' kullan! (== adres karşılaştırır.)" });
      }

      // MURAT HOCA TRAP 2: Assignment inside if condition: if (x = true) or if (stok = 0)
      if (/\bif\s*\([^)]*[^=!<>]=(?!=)[^)]*\)/.test(trimmed)) {
        errors.push({ line: ln, msg: "Murat Hoca Tuzağı: if koşulunda '=' (atama) yerine '==' (karşılaştırma) kullanmalısın!" });
      }

      // MURAT HOCA TRAP 3: new Interface() or new AbstractClass()
      const newMatch = trimmed.match(/\bnew\s+([A-Za-z_]\w*)\s*\(/);
      if (newMatch) {
        if (declaredInterfaces.has(newMatch[1])) {
          errors.push({ line: ln, msg: `Derleme Hatası: '${newMatch[1]}' bir interface'tir, 'new ${newMatch[1]}()' ile nesne oluşturulamaz!` });
        } else if (declaredAbstract.has(newMatch[1])) {
          errors.push({ line: ln, msg: `Derleme Hatası: '${newMatch[1]}' soyut (abstract) sınıftır, doğrudan 'new' ile üretilemez!` });
        }
      }

      // MURAT HOCA TRAP 4: void Constructor (public void Urun(...))
      for (const cls of declaredClasses) {
        const ctorVoidRe = new RegExp(`\\bvoid\\s+${cls}\\s*\\(`);
        if (ctorVoidRe.test(trimmed)) {
          warnings.push({ line: ln, msg: `Murat Hoca Tuzağı: '${cls}' kurucusuna (constructor) 'void' dönüş türü yazılmaz!` });
        }
      }

      // Missing semicolon check (conservative, zero false positives)
      const looksLikeStatement =
        !/^(@|class\b|public\b|private\b|protected\b|abstract\b|interface\b|if\b|else\b|for\b|while\b|switch\b|try\b|catch\b|finally\b|case\b|default\b|\}|\{)/.test(trimmed) &&
        !/[;{},:]$/.test(trimmed) &&
        !/^\s*\)/.test(trimmed) &&
        !(i + 1 < cleanLines.length && /^\s*[{.]/.test(cleanLines[i + 1]));

      // Also catch return/throw/System.out/assignment lines missing ';'
      const mustEndSemi =
        /^(return\b|throw\b|System\.out\.|super\(|this\.|\w+\s*=\s*)/.test(trimmed) &&
        !/[;{},]$/.test(trimmed) &&
        !(i + 1 < cleanLines.length && /^\s*[{.]/.test(cleanLines[i + 1]));

      if (looksLikeStatement || mustEndSemi) {
        // Skip multi-line array initializer lines like: new Urun("...", ...),
        const isArrayElem = /^\s*new\s+\w+\(/.test(trimmed) && i + 1 < cleanLines.length && /^\s*\}/.test(cleanLines[i + 1]);
        if (!isArrayElem) {
          errors.push({ line: ln, msg: "Satır sonunda ';' (noktalı virgül) eksik olabilir." });
        }
      }
    }

    if (braceStack.length) {
      errors.push({ line: braceStack[braceStack.length - 1], msg: "Açılan '{' süslü parantezi kapatılmamış." });
    }
    if (parenStack.length) {
      errors.push({ line: parenStack[parenStack.length - 1], msg: "Açılan '(' parantezi kapatılmamış." });
    }
    if (bracketStack.length) {
      errors.push({ line: bracketStack[bracketStack.length - 1], msg: "Açılan '[' köşeli parantezi kapatılmamış." });
    }

    // MURAT HOCA TRAP 5: implements class method without public modifier
    const implBlocks = [...clean.matchAll(/class\s+(\w+)\s+implements\s+([A-Za-z_,\s]+)\{/g)];
    for (const m of implBlocks) {
      const startIdx = m.index;
      // find matching closing brace
      let depth = 0;
      let endIdx = startIdx;
      for (let k = startIdx; k < clean.length; k++) {
        if (clean[k] === "{") depth++;
        else if (clean[k] === "}") {
          depth--;
          if (depth === 0) { endIdx = k; break; }
        }
      }
      const body = clean.slice(startIdx, endIdx);
      const bodyLines = body.split("\n");
      const startLine = clean.slice(0, startIdx).split("\n").length;
      for (let bi = 0; bi < bodyLines.length; bi++) {
        const bl = bodyLines[bi].trim();
        if (/^(void|int|double|boolean|String)\s+\w+\s*\([^)]*\)\s*(\{.*)?$/.test(bl)) {
          errors.push({
            line: startLine + bi,
            msg: `Murat Hoca Tuzağı: '${m[1]}' bir arayüzü uyguluyor (implements); metot mutlaka 'public' yazılmalıdır!`
          });
        }
      }
    }

    // MURAT HOCA TRAP 6: Duplicate method signature (only return type differs -> NOT Overloading!)
    const clsMatches = [...clean.matchAll(/\bclass\s+([A-Za-z_]\w*)[^{]*\{/g)];
    for (const cm of clsMatches) {
      const openIdx = clean.indexOf("{", cm.index);
      const closeIdx = findMatchingBrace(clean, openIdx);
      if (closeIdx < 0) continue;
      const body = clean.slice(openIdx + 1, closeIdx);
      const startLine = clean.slice(0, openIdx).split("\n").length;
      const seenSigs = new Map();
      const bodyLines = body.split("\n");
      let depth = 0;
      for (let bi = 0; bi < bodyLines.length; bi++) {
        const line = bodyLines[bi];
        if (depth === 0) {
          const mm = line.trim().match(/^(?:(?:public|private|protected|static|final|abstract)\s+)*[A-Za-z_]\w*(?:<[^>]+>)?(?:\[\])?\s+([A-Za-z_]\w*)\s*\(([^)]*)\)\s*[\{;]/);
          if (mm && mm[1] !== cm[1]) {
            const pSig = mm[2].trim()
              ? mm[2].split(",").map((p) => p.trim().split(/\s+/)[0]).join(",")
              : "";
            const sigKey = `${mm[1]}(${pSig})`;
            if (seenSigs.has(sigKey)) {
              errors.push({
                line: startLine + bi,
                msg: `Derleme Hatası (Overloading Tuzağı): '${sigKey}' imzası bu sınıfta zaten tanımlı! Yalnız dönüş türünü değiştirmek Overloading DEĞİLDİR.`
              });
            } else {
              seenSigs.set(sigKey, startLine + bi);
            }
          }
        }
        for (const ch of line) {
          if (ch === "{") depth++;
          else if (ch === "}") depth--;
        }
      }
    }

    return { ok: errors.length === 0, errors, warnings };
  }

  // =========================================================================
  // 3. JAVA-TO-JS TRANSPILER & LIVE JVM + STACK/HEAP/DYNAMIC BINDING RUNNER
  // =========================================================================
  function findMatchingBrace(src, openIdx) {
    let depth = 0;
    for (let i = openIdx; i < src.length; i++) {
      if (src[i] === "{") depth++;
      else if (src[i] === "}") {
        depth--;
        if (depth === 0) return i;
      }
    }
    return -1;
  }

  function extractMethodNamesAndFields(src) {
    const classInfo = {};
    const classRe = /\b(?:public\s+|abstract\s+)*class\s+([A-Za-z_]\w*)(?:\s+extends\s+([A-Za-z_]\w*))?(?:\s+implements\s+([A-Za-z0-9_,\s]+))?\s*\{/g;
    let m;
    while ((m = classRe.exec(src)) !== null) {
      const name = m[1];
      const parent = m[2] || null;
      const ifaces = m[3] ? m[3].split(",").map((s) => s.trim()).filter(Boolean) : [];
      const openIdx = src.indexOf("{", m.index);
      const closeIdx = findMatchingBrace(src, openIdx);
      if (closeIdx < 0) continue;
      const body = src.slice(openIdx + 1, closeIdx);
      classInfo[name] = { name, parent, ifaces, body, start: m.index, openIdx, closeIdx, fields: new Set(), methods: new Set(), staticMethods: new Set() };
    }
    return classInfo;
  }

  function parseClassMembers(cls) {
    const body = cls.body;
    const members = [];
    let i = 0;
    while (i < body.length) {
      // skip whitespace
      while (i < body.length && /\s/.test(body[i])) i++;
      if (i >= body.length) break;

      // skip annotations like @Override
      let hasOverride = false;
      while (body.slice(i).startsWith("@")) {
        const am = body.slice(i).match(/^@(\w+)\s*/);
        if (!am) break;
        if (am[1] === "Override") hasOverride = true;
        i += am[0].length;
      }
      while (i < body.length && /\s/.test(body[i])) i++;
      if (i >= body.length) break;

      // scan until ';' or '{'
      let j = i;
      let parenDepth = 0;
      while (j < body.length) {
        const ch = body[j];
        if (ch === "(") parenDepth++;
        else if (ch === ")") parenDepth--;
        else if (parenDepth === 0 && (ch === ";" || ch === "{")) break;
        j++;
      }
      if (j >= body.length) break;

      if (body[j] === ";") {
        const header = body.slice(i, j).trim();
        members.push({ kind: "field", raw: header });
        i = j + 1;
      } else {
        const header = body.slice(i, j).trim();
        const endBrace = findMatchingBrace(body, j);
        if (endBrace < 0) break;
        const mBody = body.slice(j + 1, endBrace);
        members.push({ kind: "method", raw: header, body: mBody, hasOverride });
        i = endBrace + 1;
      }
    }
    return members;
  }

  function transpileStatements(src, knownTypes, fieldSet, methodSet, staticCallNames, staticVarDecls) {
    let s = src;

    // Arrow switch: case X -> stmt;  and  default -> stmt;
    s = s.replace(/\b(case\s+[^:\n-]+?|default)\s*->\s*([^;\n{}]+;)/g, "$1: $2 break;");
    s = s.replace(/\b(case\s+[^:\n-]+?|default)\s*->\s*\{/g, "$1: {");

    // Enhanced for-each: for (Type item : collection)
    s = s.replace(/\bfor\s*\(\s*(?:final\s+)?[A-Za-z_]\w*(?:<[^>{}()]+>)?(?:\[\])?\s+([A-Za-z_]\w*)\s*:\s*([^)]+)\)/g, "for (let $1 of $2)");

    // Standard for loop init: for (int i = 0; ...)
    s = s.replace(/\bfor\s*\(\s*(?:int|long|double|float)\s+/g, "for (let ");

    // try / catch (ExceptionType e) -> catch (e) with type check if specific
    s = s.replace(/\bcatch\s*\(\s*([A-Za-z_]\w*)\s+([A-Za-z_]\w*)\s*\)\s*\{/g, (_, exType, exVar) => {
      if (exType === "Exception" || exType === "RuntimeException") {
        return `catch (${exVar}) {`;
      }
      return `catch (${exVar}) { if (${exVar} && ${exVar}.name !== "${exType}") throw ${exVar};`;
    });

    // Record variable static type declarations (e.g. Urun u; or Urun u = ...; or List<Urun> sepet = ...)
    // Handle `Type[] arr = { ... };`
    s = s.replace(/\b(?:final\s+)?([A-Za-z_]\w*)\s*\[\s*\]\s+([A-Za-z_]\w*)\s*=\s*\{([^}]*)\}\s*;/g, (_, t, v, items) => {
      return `let ${v} = [${items}];`;
    });
    // Handle `Type[] arr = new Type[n];`
    s = s.replace(/\b(?:final\s+)?([A-Za-z_]\w*)\s*\[\s*\]\s+([A-Za-z_]\w*)\s*=\s*new\s+[A-Za-z_]\w*\s*\[([^\]]+)\]\s*;/g, "let $2 = new Array($3).fill(null);");

    // Handle `List<T> v = new ArrayList<>();` or `ArrayList<T> v = new ArrayList<>();`
    s = s.replace(/\b(?:final\s+)?(?:List|ArrayList)\s*<([^>]+)>\s+([A-Za-z_]\w*)\s*=\s*new\s+ArrayList\s*<[^>]*>\s*\(\s*\)\s*;/g, (_, innerT, v) => {
      if (staticVarDecls) staticVarDecls.push({ name: v, staticType: `List<${innerT.trim()}>` });
      return `let ${v} = new ArrayList(); __traceVar("${v}", "List<${innerT.trim()}>", ${v});`;
    });

    // Handle `int var = expr;` -> wrap with __toInt32 for authentic Java int division & 32-bit overflow!
    s = s.replace(/\b(?:final\s+)?int\s+([A-Za-z_]\w*)\s*=\s*([^;]+);/g, "let $1 = __toInt32($2);");

    // Handle `double/float/long/boolean/char/String var = expr;`
    s = s.replace(/\b(?:final\s+)?(?:double|float|long|short|byte|boolean|char|String)\s+([A-Za-z_]\w*)\s*=\s*([^;]+);/g, "let $1 = $2;");

    // Handle uninitialized primitive/String/Class declarations: `Urun u;` or `int x;`
    const typeAlt = Array.from(knownTypes).concat(["int", "double", "float", "long", "boolean", "char", "String"]).join("|");
    const uninitRe = new RegExp(`\\b(?:final\\s+)?(${typeAlt})\\s+([A-Za-z_]\\w*)\\s*;`, "g");
    s = s.replace(uninitRe, (_, t, v) => {
      if (knownTypes.has(t) && staticVarDecls) {
        staticVarDecls.push({ name: v, staticType: t });
        return `let ${v} = null; __declareStatic("${v}", "${t}");`;
      }
      return `let ${v};`;
    });

    // Handle initialized class/interface variable declarations: `Urun u = new FizikselUrun(...);` or `FizikselUrun f = (FizikselUrun) u;`
    if (knownTypes.size > 0) {
      const clsAlt = Array.from(knownTypes).join("|");
      const initClsRe = new RegExp(`\\b(?:final\\s+)?(${clsAlt})\\s+([A-Za-z_]\\w*)\\s*=\\s*([^;]+);`, "g");
      s = s.replace(initClsRe, (_, t, v, rhs) => {
        if (staticVarDecls) staticVarDecls.push({ name: v, staticType: t });
        return `let ${v} = ${rhs}; __traceVar("${v}", "${t}", ${v});`;
      });
    }

    // Track re-assignments of known static variables like `u = new DijitalUrun(...);`
    if (staticVarDecls && staticVarDecls.length > 0) {
      const trackedNames = new Set(staticVarDecls.map((d) => d.name));
      for (const vName of trackedNames) {
        const assignRe = new RegExp(`(^|[;{}\n])([ \\t]*)(${vName})\\s*=\\s*([^=;][^;]*);`, "g");
        s = s.replace(assignRe, (full, p1, p2, vn, rhs) => {
          if (/\blet\s+$/.test(p2)) return full;
          return `${p1}${p2}${vn} = ${rhs}; __traceAssign("${vn}", ${vn});`;
        });
      }
    }

    // Casts: (double) x -> Number(x), (int) x -> __toInt32(x), (ClassName) expr -> __cast(expr, ClassName, "ClassName")
    s = s.replace(/\(\s*(?:double|float)\s*\)\s*([A-Za-z_]\w*(?:\.[A-Za-z_]\w*(?:\([^)]*\))?|\([^)]*\))?)/g, "Number($1)");
    s = s.replace(/\(\s*int\s*\)\s*([A-Za-z_]\w*(?:\([^)]*\))?|\([^)]+\))/g, "__toInt32($1)");
    if (knownTypes.size > 0) {
      const clsAlt = Array.from(knownTypes).join("|");
      const castRe = new RegExp(`\\(\\s*(${clsAlt})\\s*\\)\\s*([A-Za-z_]\\w*)`, "g");
      s = s.replace(castRe, `__cast($2, $1, "$1")`);
    }

    // instanceof -> __instanceOf(lhs, Type)
    s = s.replace(/([A-Za-z_]\w*(?:\[[^\]]+\])?)\s+instanceof\s+([A-Za-z_]\w*)/g, "__instanceOf($1, $2)");

    // .getClass().getSimpleName() -> __getSimpleName(...)
    s = s.replace(/([A-Za-z_]\w*(?:\[[^\]]+\])?)\.getClass\s*\(\s*\)\.getSimpleName\s*\(\s*\)/g, "__getSimpleName($1)");

    // String .equals() and .equalsIgnoreCase()
    s = s.replace(/([A-Za-z_]\w*(?:\[[^\]]+\])?)\.equalsIgnoreCase\s*\(/g, "__strEqI($1, ");
    s = s.replace(/([A-Za-z_]\w*(?:\[[^\]]+\])?)\.equals\s*\(/g, "__strEq($1, ");

    // new String(x) -> String(x)
    s = s.replace(/\bnew\s+String\s*\(/g, "String(");

    // Qualify bare class fields with this.field when inside instance methods
    if (fieldSet && fieldSet.size > 0) {
      for (const f of fieldSet) {
        const re = new RegExp(`(?<!\\.)\\b${f}\\b(?!\\s*[:(])`, "g");
        s = s.replace(re, `this.${f}`);
      }
      // Fix any accidental `this.this.` or `let this.`
      s = s.replace(/\bthis\.this\./g, "this.");
      s = s.replace(/\blet\s+this\./g, "let ");
    }

    // Qualify bare instance method calls with this.method(...)
    if (methodSet && methodSet.size > 0) {
      for (const mn of methodSet) {
        const re = new RegExp(`(?<!\\.)(?<!\\bnew\\s)(?<!\\bfunction\\s)\\b${mn}\\s*\\(`, "g");
        s = s.replace(re, `this.${mn}(`);
      }
      s = s.replace(/\bthis\.this\./g, "this.");
      s = s.replace(/\bsuper\.this\./g, "super.");
    }

    // Qualify Main static helper calls if needed
    if (staticCallNames && staticCallNames.size > 0) {
      for (const sm of staticCallNames) {
        const re = new RegExp(`(?<!\\.)(?<!\\bstatic\\s)\\b${sm}\\s*\\(`, "g");
        s = s.replace(re, `Main.${sm}(`);
      }
    }

    return s;
  }

  function transpileJavaToJs(rawCode) {
    // 1. Protect string literals and strip comments
    const strings = [];
    let code = "";
    let i = 0;
    while (i < rawCode.length) {
      if (rawCode[i] === "/" && rawCode[i + 1] === "/") {
        while (i < rawCode.length && rawCode[i] !== "\n") i++;
      } else if (rawCode[i] === "/" && rawCode[i + 1] === "*") {
        i += 2;
        while (i < rawCode.length && !(rawCode[i] === "*" && rawCode[i + 1] === "/")) i++;
        i += 2;
      } else if (rawCode[i] === '"') {
        let j = i + 1;
        while (j < rawCode.length && rawCode[j] !== '"') {
          if (rawCode[j] === "\\") j += 2;
          else j++;
        }
        const lit = rawCode.slice(i, j + 1);
        const idx = strings.length;
        strings.push(lit);
        code += `__STR_${idx}__`;
        i = j + 1;
      } else {
        code += rawCode[i];
        i++;
      }
    }

    // 2. Collect interfaces
    const knownTypes = new Set();
    const ifaceJs = [];
    const ifaceRe = /\b(?:public\s+)?interface\s+([A-Za-z_]\w*)\s*\{/g;
    let im;
    while ((im = ifaceRe.exec(code)) !== null) {
      knownTypes.add(im[1]);
      ifaceJs.push(`const ${im[1]} = { __isInterface: true, name: "${im[1]}" };`);
    }

    // 3. Collect all classes
    const classes = extractMethodNamesAndFields(code);
    for (const name of Object.keys(classes)) knownTypes.add(name);

    // Pre-pass: gather fields & methods for each class
    const parsedMembers = {};
    for (const [name, cls] of Object.entries(classes)) {
      const mems = parseClassMembers(cls);
      parsedMembers[name] = mems;
      for (const mem of mems) {
        if (mem.kind === "field") {
          // Abstract method declaration like `public abstract void gonder(String mesaj);` (has '(' and NO '=')
          if (!mem.raw.includes("=") && mem.raw.includes("(")) {
            const am = mem.raw.match(/([A-Za-z_]\w*)\s*\(/);
            if (am && am[1] !== name) cls.methods.add(am[1]);
            continue;
          }
          // e.g. private String kod, ad;  or  private int toplamKomisyon = 0;
          const cleanF = mem.raw
            .replace(/\b(public|private|protected|static|final)\b/g, "")
            .trim();
          const eqIdx = cleanF.indexOf("=");
          const left = eqIdx >= 0 ? cleanF.slice(0, eqIdx).trim() : cleanF;
          // remove leading type (including generics List<Observer>)
          const afterType = left.replace(/^[A-Za-z_]\w*(?:\s*<[^>]+>)?(?:\s*\[\s*\])?\s+/, "");
          afterType.split(",").forEach((part) => {
            const fn = part.trim();
            if (/^[A-Za-z_]\w*$/.test(fn)) cls.fields.add(fn);
          });
        } else {
          const mm = mem.raw.match(/([A-Za-z_]\w*)\s*\(([^)]*)\)/);
          if (mm) {
            const mName = mm[1];
            if (mName !== name) {
              if (/\bstatic\b/.test(mem.raw)) cls.staticMethods.add(mName);
              else cls.methods.add(mName);
            }
          }
        }
      }
    }

    // Inherit fields & methods from parent classes
    function getAllFields(clsName, seen = new Set()) {
      const out = new Set();
      const c = classes[clsName];
      if (!c || seen.has(clsName)) return out;
      seen.add(clsName);
      c.fields.forEach((f) => out.add(f));
      if (c.parent && classes[c.parent]) {
        getAllFields(c.parent, seen).forEach((f) => out.add(f));
      }
      return out;
    }

    function getAllMethods(clsName, seen = new Set()) {
      const out = new Set();
      const c = classes[clsName];
      if (!c || seen.has(clsName)) return out;
      seen.add(clsName);
      c.methods.forEach((m) => out.add(m));
      if (c.parent && classes[c.parent]) {
        getAllMethods(c.parent, seen).forEach((m) => out.add(m));
      }
      return out;
    }

    function getAllIfaces(clsName, seen = new Set()) {
      const out = new Set();
      const c = classes[clsName];
      if (!c || seen.has(clsName)) return out;
      seen.add(clsName);
      c.ifaces.forEach((inf) => out.add(inf));
      if (c.parent && classes[c.parent]) {
        getAllIfaces(c.parent, seen).forEach((inf) => out.add(inf));
      }
      return out;
    }

    // 4. Emit JS classes in order
    const mainStaticMethods = classes["Main"] ? new Set([...classes["Main"].staticMethods].filter((n) => n !== "main")) : new Set();
    const classJsParts = [];

    for (const [name, cls] of Object.entries(classes)) {
      const mems = parsedMembers[name];
      const allFields = getAllFields(name);
      const allMethods = getAllMethods(name);
      const allIfaces = Array.from(getAllIfaces(name));
      const extendsPart = cls.parent ? ` extends ${cls.parent}` : "";
      const jsLines = [`class ${name}${extendsPart} {`];
      jsLines.push(`  static __interfaces = ${JSON.stringify(allIfaces)};`);

      let hasCtor = false;
      // Pre-count method names for authentic Java Method Overloading support!
      const methodBuckets = {};
      for (const mem of mems) {
        if (mem.kind === "field") {
          if (!mem.raw.includes("=") && mem.raw.includes("(")) continue; // skip abstract method declarations
          const cleanF = mem.raw.replace(/\b(public|private|protected|final)\b/g, "").trim();
          const isStatic = /\bstatic\b/.test(cleanF);
          const noStatic = cleanF.replace(/\bstatic\b/g, "").trim();
          const eqIdx = noStatic.indexOf("=");
          if (eqIdx >= 0) {
            const left = noStatic.slice(0, eqIdx).trim();
            let right = noStatic.slice(eqIdx + 1).trim();
            right = right.replace(/new\s+ArrayList\s*<[^>]*>\s*\(\s*\)/g, "new ArrayList()");
            const fn = left.replace(/^[A-Za-z_]\w*(?:\s*<[^>]+>)?(?:\s*\[\s*\])?\s+/, "").trim();
            jsLines.push(`  ${isStatic ? "static " : ""}${fn} = ${right};`);
          } else {
            const afterType = noStatic.replace(/^[A-Za-z_]\w*(?:\s*<[^>]+>)?(?:\s*\[\s*\])?\s+/, "");
            afterType.split(",").forEach((p) => {
              const fn = p.trim();
              if (/^[A-Za-z_]\w*$/.test(fn)) {
                jsLines.push(`  ${isStatic ? "static " : ""}${fn};`);
              }
            });
          }
        } else {
          const mm = mem.raw.match(/([A-Za-z_]\w*)\s*\(([^)]*)\)/);
          if (!mm) continue;
          const mName = mm[1];
          const rawParams = mm[2].trim();
          const paramPairs = rawParams
            ? rawParams.split(",").map((p) => {
                const toks = p.trim().split(/\s+/);
                const pName = toks[toks.length - 1].replace(/\[\]/g, "");
                const pType = toks.slice(0, -1).join(" ").replace(/<[^>]+>/g, "").replace(/\bfinal\b/g, "").trim();
                return { pName, pType };
              }).filter((x) => x.pName)
            : [];
          const paramNames = paramPairs.map((x) => x.pName);
          const paramTypes = paramPairs.map((x) => x.pType);
          const isStatic = /\bstatic\b/.test(mem.raw);

          // Exclude parameter names from bare-field qualification
          const effFields = new Set([...allFields].filter((f) => !paramNames.includes(f)));
          const staticVarDecls = [];
          const bodyJs = transpileStatements(
            mem.body,
            knownTypes,
            isStatic ? new Set() : effFields,
            isStatic ? new Set() : allMethods,
            name === "Main" ? mainStaticMethods : new Set(),
            staticVarDecls
          );

          if (mName === name) {
            hasCtor = true;
            jsLines.push(`  constructor(${paramNames.join(", ")}) {`);
            jsLines.push(bodyJs);
            jsLines.push(`    __traceAlloc(this, "${name}");`);
            jsLines.push(`  }`);
          } else {
            const bKey = (isStatic ? "S:" : "I:") + mName;
            if (!methodBuckets[bKey]) methodBuckets[bKey] = [];
            methodBuckets[bKey].push({
              mName,
              isStatic,
              paramNames,
              paramTypes,
              bodyJs,
              hasOverride: mem.hasOverride
            });
          }
        }
      }

      // Emit normal or overloaded methods cleanly
      for (const list of Object.values(methodBuckets)) {
        const first = list[0];
        if (list.length === 1) {
          const m = first;
          const shouldTrace = !m.isStatic && name !== "Main" && (m.hasOverride || /^(kargoKurus|ode|update|komisyonKurus|toplamTutarKurus|gonder|oncelikEtiketi)$/.test(m.mName));
          if (m.isStatic) {
            jsLines.push(`  static ${m.mName}(${m.paramNames.join(", ")}) {`);
            jsLines.push(m.bodyJs);
            jsLines.push(`  }`);
          } else if (shouldTrace) {
            jsLines.push(`  ${m.mName}(${m.paramNames.join(", ")}) {`);
            jsLines.push(`    const __res = (() => { ${m.bodyJs} })();`);
            jsLines.push(`    __traceCall(this, "${name}", "${m.mName}", __res);`);
            jsLines.push(`    return __res;`);
            jsLines.push(`  }`);
          } else {
            jsLines.push(`  ${m.mName}(${m.paramNames.join(", ")}) {`);
            jsLines.push(m.bodyJs);
            jsLines.push(`  }`);
          }
        } else {
          // Overloaded method group! Emit numbered implementations + smart type/arity dispatcher
          list.forEach((m, ovIdx) => {
            const ovName = `__ov_${m.mName}_${ovIdx}`;
            jsLines.push(`  ${m.isStatic ? "static " : ""}${ovName}(${m.paramNames.join(", ")}) {`);
            jsLines.push(m.bodyJs);
            jsLines.push(`  }`);
          });
          jsLines.push(`  ${first.isStatic ? "static " : ""}${first.mName}(...__args) {`);
          list.forEach((m, ovIdx) => {
            const ovName = `__ov_${m.mName}_${ovIdx}`;
            const typeConds = m.paramTypes.map((pt, pi) => {
              if (pt === "List" || pt === "ArrayList") return `(__args[${pi}] instanceof ArrayList)`;
              if (pt === "String") return `(typeof __args[${pi}] === "string")`;
              if (/^(int|double|float|long|short|byte)$/.test(pt)) return `(typeof __args[${pi}] === "number")`;
              if (pt === "boolean") return `(typeof __args[${pi}] === "boolean")`;
              if (knownTypes.has(pt)) return `__instanceOf(__args[${pi}], ${pt})`;
              return "true";
            });
            const cond = [`__args.length === ${m.paramTypes.length}`, ...typeConds].join(" && ");
            const target = m.isStatic ? `${name}.${ovName}` : `this.${ovName}`;
            jsLines.push(`    if (${cond}) return ${target}(...__args);`);
          });
          // Fallback by arity only
          list.forEach((m, ovIdx) => {
            const ovName = `__ov_${m.mName}_${ovIdx}`;
            const target = m.isStatic ? `${name}.${ovName}` : `this.${ovName}`;
            jsLines.push(`    if (__args.length === ${m.paramTypes.length}) return ${target}(...__args);`);
          });
          jsLines.push(`    throw new Error("Uygun overloaded metot bulunamadi: ${first.mName}");`);
          jsLines.push(`  }`);
        }
      }

      if (!hasCtor && name !== "Main") {
        jsLines.push(`  constructor(...args) { ${cls.parent ? "super(...args);" : ""} __traceAlloc(this, "${name}"); }`);
      }
      jsLines.push("}");
      classJsParts.push(jsLines.join("\n"));
    }

    let fullJs = [...ifaceJs, ...classJsParts, "if (typeof Main !== 'undefined' && typeof Main.main === 'function') { Main.main([]); }"].join("\n\n");

    // Restore protected string literals
    fullJs = fullJs.replace(/__STR_(\d+)__/g, (_, idx) => strings[Number(idx)]);
    return fullJs;
  }

  function formatPrintf(fmt, args) {
    let idx = 0;
    return String(fmt).replace(/%(-)?(0)?(\d+)?(?:\.(\d+))?([sdf%])/g, (match, left, zero, width, prec, spec) => {
      if (spec === "%") return "%";
      const val = args[idx++];
      let str = "";
      if (spec === "s") str = String(val ?? "null");
      else if (spec === "d") str = String(Math.trunc(Number(val) || 0));
      else if (spec === "f") {
        const p = prec !== undefined ? Number(prec) : 6;
        str = (Number(val) || 0).toFixed(p);
      }
      const w = width ? Number(width) : 0;
      if (w > str.length) {
        const padChar = zero && !left ? "0" : " ";
        const pad = padChar.repeat(w - str.length);
        str = left ? str + pad : pad + str;
      }
      return str;
    });
  }

  function runJavaCode(rawCode) {
    const lint = lintJavaCode(rawCode);
    if (!lint.ok) {
      return {
        ok: false,
        lint,
        stdout: "",
        runtimeError: null,
        allocs: [],
        bindings: [],
        calls: []
      };
    }

    const outLines = [];
    let currentBuf = "";
    const allocs = [];
    const staticTypeMap = {};
    const bindings = [];
    const calls = [];

    const System = {
      out: {
        println(v = "") {
          outLines.push(currentBuf + String(v));
          currentBuf = "";
        },
        print(v = "") {
          const text = String(v);
          const parts = text.split("\n");
          for (let k = 0; k < parts.length - 1; k++) {
            outLines.push(currentBuf + parts[k]);
            currentBuf = "";
          }
          currentBuf += parts[parts.length - 1];
        },
        printf(fmt, ...args) {
          this.print(formatPrintf(fmt, args));
        }
      }
    };

    const Integer = { MAX_VALUE: 2147483647, MIN_VALUE: -2147483648 };

    class IllegalArgumentException extends Error {
      constructor(msg) { super(msg || ""); this.name = "IllegalArgumentException"; }
      getMessage() { return this.message; }
    }
    class ClassCastException extends Error {
      constructor(msg) { super(msg || ""); this.name = "ClassCastException"; }
      getMessage() { return this.message; }
    }
    class ArrayList {
      constructor() { this._items = []; }
      add(x) { this._items.push(x); return true; }
      get(i) { return this._items[i]; }
      size() { return this._items.length; }
      remove(i) { return this._items.splice(i, 1)[0]; }
      contains(x) { return this._items.includes(x); }
      isEmpty() { return this._items.length === 0; }
      [Symbol.iterator]() { return this._items[Symbol.iterator](); }
    }

    function snapshotFields(obj) {
      if (!obj || typeof obj !== "object") return String(obj);
      if (obj instanceof ArrayList) {
        return `[${obj._items.map((x) => (x && x.constructor ? x.constructor.name : String(x))).join(", ")}] (${obj._items.length} eleman)`;
      }
      const pairs = [];
      for (const [k, v] of Object.entries(obj)) {
        if (k.startsWith("__")) continue;
        if (v instanceof ArrayList) pairs.push(`${k}: ArrayList(${v._items.length})`);
        else if (typeof v === "string") pairs.push(`${k}: "${v}"`);
        else if (v !== undefined) pairs.push(`${k}: ${v}`);
      }
      return pairs.join(", ") || "(alansız)";
    }

    function __toInt32(v) {
      return (Math.trunc(Number(v)) | 0);
    }
    function __strEq(a, b) {
      return String(a) === String(b);
    }
    function __strEqI(a, b) {
      return String(a).toLowerCase() === String(b).toLowerCase();
    }
    function __getSimpleName(obj) {
      if (obj === null || obj === undefined) return "null";
      return obj.constructor ? obj.constructor.name : typeof obj;
    }
    function __instanceOf(obj, Type) {
      if (obj === null || obj === undefined) return false;
      if (Type && Type.__isInterface) {
        const ifaces = obj.constructor && obj.constructor.__interfaces;
        return Array.isArray(ifaces) && ifaces.includes(Type.name);
      }
      return typeof Type === "function" && obj instanceof Type;
    }
    function __cast(obj, Type, typeName) {
      if (obj !== null && obj !== undefined && !__instanceOf(obj, Type)) {
        const actual = __getSimpleName(obj);
        throw new ClassCastException(`${actual} nesnesi ${typeName} turune donusturulemez!`);
      }
      return obj;
    }
    function __traceAlloc(inst, clsName) {
      // Only record leaf constructor (when inst.constructor.name === clsName)
      if (inst && inst.constructor && inst.constructor.name === clsName) {
        allocs.push({ cls: clsName, fields: snapshotFields(inst) });
      }
    }
    function __declareStatic(varName, staticType) {
      staticTypeMap[varName] = staticType;
    }
    function __traceVar(varName, staticType, val) {
      staticTypeMap[varName] = staticType;
      if (val && typeof val === "object") {
        bindings.push({
          varName,
          staticType,
          runtimeType: __getSimpleName(val),
          fields: snapshotFields(val)
        });
      }
    }
    function __traceAssign(varName, val) {
      const staticType = staticTypeMap[varName] || "?";
      if (val && typeof val === "object") {
        bindings.push({
          varName,
          staticType,
          runtimeType: __getSimpleName(val),
          fields: snapshotFields(val)
        });
      }
    }
    function __traceCall(inst, definedInClass, methodName, retVal) {
      if (calls.length < 18) {
        calls.push({
          runtimeClass: __getSimpleName(inst),
          definedInClass,
          methodName,
          retVal: retVal === undefined ? "void" : String(retVal)
        });
      }
    }

    let jsCode = "";
    try {
      jsCode = transpileJavaToJs(rawCode);
      const runner = new Function(
        "System", "Integer", "IllegalArgumentException", "ClassCastException", "ArrayList",
        "__toInt32", "__strEq", "__strEqI", "__getSimpleName", "__instanceOf", "__cast",
        "__traceAlloc", "__declareStatic", "__traceVar", "__traceAssign", "__traceCall",
        `"use strict";\n${jsCode}`
      );
      runner(
        System, Integer, IllegalArgumentException, ClassCastException, ArrayList,
        __toInt32, __strEq, __strEqI, __getSimpleName, __instanceOf, __cast,
        __traceAlloc, __declareStatic, __traceVar, __traceAssign, __traceCall
      );
      if (currentBuf) outLines.push(currentBuf);
      return {
        ok: true,
        lint,
        stdout: outLines.join("\n"),
        runtimeError: null,
        allocs,
        bindings,
        calls
      };
    } catch (err) {
      if (currentBuf) outLines.push(currentBuf);
      return {
        ok: false,
        lint,
        stdout: outLines.join("\n"),
        runtimeError: `${err.name || "RuntimeException"}: ${err.message || String(err)}`,
        allocs,
        bindings,
        calls
      };
    }
  }

  // Export engine for automated testing
  globalScope.__OOP_LAB_ENGINE__ = { lintJavaCode, transpileJavaToJs, runJavaCode };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = globalScope.__OOP_LAB_ENGINE__;
    return;
  }
  if (!document.getElementById("expList")) return;

  // =========================================================================
  // 4. BROWSER UI & INTERACTIVE JAVA IDE CONTROLLER
  // =========================================================================
  const EXPS = globalScope.OOP_LAB_EXPERIMENTS || [];
  let state = { activeId: EXPS[0]?.id || "oop-exp-01", mode: "guided", done: {}, bonusDone: {}, drafts: {}, repeatCounts: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved) state = Object.assign(state, saved);
  } catch { /* ignore */ }
  state.repeatCounts = state.repeatCounts || {};
  const CRITICAL_NUMS = new Set([5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16]);
  const isCriticalExp = (e) => CRITICAL_NUMS.has(e.num);
  let criticalOnly = false;
  let activeDrillId = null;

  let lastDiagnostics = { errors: [], warnings: [] };
  let lastRunResult = null;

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
  const elJvmOut = document.getElementById("jvmConsoleOut");
  const elSimStatus = document.getElementById("simStatusBadge");
  const elMemoryViz = document.getElementById("memoryViz");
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

  // Single-pass Java Syntax Highlighter
  function highlightJavaLine(line) {
    const re = /(\/\/[^\n]*)|("(?:\\.|[^"\\])*")|(@\w+)|\b(public|private|protected|class|interface|abstract|extends|implements|static|final|return|new|this|super|if|else|for|while|switch|case|default|break|continue|try|catch|finally|throw|throws|instanceof|true|false|null)\b|\b(void|int|double|float|long|short|byte|char|boolean|String|List|ArrayList|Integer|System|Math|IllegalArgumentException|ClassCastException)\b|\b(println|print|printf|equals|equalsIgnoreCase|add|get|size|getSimpleName|getClass|getMessage)\b|\b(\d+(?:\.\d+)?)\b/g;
    let out = "";
    let last = 0;
    let m;
    while ((m = re.exec(line)) !== null) {
      if (m.index > last) out += esc(line.slice(last, m.index));
      const cls = m[1] ? "tok-com"
        : m[2] ? "tok-str"
        : m[3] ? "tok-anno"
        : m[4] ? "tok-kw"
        : m[5] ? "tok-type"
        : m[6] ? "tok-fn"
        : "tok-num";
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    if (last < line.length) out += esc(line.slice(last));
    return out || " ";
  }

  function highlightJavaBlock(code) {
    return code.split("\n").map(highlightJavaLine).join("\n");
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
      return `<span class="code-line ${cls}">${highlightJavaLine(line)}</span>`;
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
      rows.push(`<div class="c-line err">💥 Çalışma Zamanı Hatası: ${esc(runtimeError)}</div>`);
    }
    if (!rows.length) {
      elConsoleBadge.className = "console-badge ok";
      elConsoleBadge.textContent = "Derleme Başarılı ✓";
      elConsoleBody.innerHTML = `<div class="c-line ok">✓ javac kontrolü temiz! 0 hata, 0 sınav tuzağı uyarısı.</div>`;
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

  function renderMemoryVisualizer(res) {
    if (!res || (!res.bindings.length && !res.allocs.length && !res.calls.length)) {
      elMemoryViz.innerHTML = `<div class="viz-empty">Bu deneyde yeni nesne tahsisi (new Class) yapıldığında Stack (Derleme Türü) ──▶ Heap (Çalışma Türü) diyagramı burada canlı çizilir.</div>`;
      return;
    }

    const parts = [];
    if (res.bindings.length) {
      res.bindings.slice(0, 8).forEach((b) => {
        const isPoly = b.staticType !== b.runtimeType && !b.staticType.startsWith("List<");
        parts.push(`
          <div class="mem-row">
            <div class="stack-box">
              <span class="box-kicker">Derleme Türü (Stack)</span>
              <strong>${esc(b.staticType)}</strong> ${esc(b.varName)}
            </div>
            <div class="mem-arrow" title="${isPoly ? "Çok Biçimli Atama (Upcasting)" : "Referans"}">──▶</div>
            <div class="heap-box">
              <span class="box-kicker">Çalışma Türü (Heap)${isPoly ? " · ⚡ UPCAST" : ""}</span>
              <strong>new ${esc(b.runtimeType)}</strong>
              <div class="heap-fields">${esc(b.fields)}</div>
            </div>
          </div>`);
      });
    } else if (res.allocs.length) {
      res.allocs.slice(0, 6).forEach((a, idx) => {
        parts.push(`
          <div class="mem-row">
            <div class="stack-box">
              <span class="box-kicker">Heap Nesnesi #${idx + 1}</span>
              <strong>${esc(a.cls)}</strong>
            </div>
            <div class="mem-arrow">──▶</div>
            <div class="heap-box">
              <span class="box-kicker">Alan Değerleri</span>
              <div class="heap-fields">${esc(a.fields)}</div>
            </div>
          </div>`);
      });
    }

    if (res.calls.length) {
      const items = res.calls.slice(0, 8).map((c) => `
        <div class="bind-trace-item">
          ⚡ <span class="bind-cls">${esc(c.runtimeClass)}.${esc(c.methodName)}()</span>
          → <span class="bind-ret">${esc(c.retVal)}</span>
        </div>`).join("");
      parts.push(`
        <div class="bind-trace-box">
          <div class="bind-trace-title">🔁 DİNAMİK BAĞLAMA (JVM METOT SEÇİMİ)</div>
          ${items}
        </div>`);
    }

    elMemoryViz.innerHTML = parts.join("");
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

    const allBasicPass = basicResults.every((r) => r.pass);
    if (allBasicPass) {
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
      const fin = e.isFinalCore ? "final" : "";
      const crit = isCriticalExp(e);
      const rc = state.repeatCounts[e.id] || 0;
      const repBadge = rc > 0 ? `<span class="repeat-chip">🔁×${rc}</span>` : "";
      const dots = e.extraTasks.map((t) => {
        const on = state.bonusDone[`${e.id}:${t.id}`] ? "on" : "";
        return `<span class="b-dot ${on}" title="${esc(t.title)}"></span>`;
      }).join("");
      return `
        <button type="button" class="exp-item ${active} ${done} ${fin}" data-exp-id="${e.id}">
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
      ? `<div class="exam-mode-banner">📝 Kör Sınav Modu Aktif: Başlangıç referans kodu ve ipuçları gizlendi. Tıpkı kâğıt sınav gibi sıfırdan yaz!</div>`
      : `<details class="ref-code-details" open>
           <summary>
             <span>📄 Başlangıç Temel Kodu (Bakıp Elle Yaz)</span>
             <span class="ref-note">Kopyalama kapalı · Elini sözdizimine alıştır</span>
           </summary>
           <pre class="ref-code-pre">${highlightJavaBlock(exp.basicCode)}</pre>
         </details>`;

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
        <span class="pill">Deney ${exp.num} / ${EXPS.length}</span>
        <span class="pill hot">${esc(exp.examWeight)}</span>
        <span class="pill file">${esc(exp.fileName)}</span>
      </div>
      <h2>${esc(exp.title)}</h2>
      <p class="brief-goal">${esc(exp.goal)}</p>
      <ol class="brief-steps">${exp.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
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
    lastRunResult = null;

    elConsoleBadge.className = "console-badge ok";
    elConsoleBadge.textContent = "Hazır";
    elConsoleBody.innerHTML = `<div class="c-line info">Kodu yazıp <strong>✓ Derle (javac)</strong> veya <strong>▶ Çalıştır &amp; Test Et</strong> butonuna bas.</div>`;
    elJvmOut.className = "jvm-console-out";
    elJvmOut.textContent = "Henüz çalıştırılmadı. ▶ Çalıştır & Test Et butonuna bas.";
    elSimStatus.className = "sim-status idle";
    elSimStatus.textContent = "● HAZIR";
    elMemoryViz.innerHTML = `<div class="viz-empty">Kodu çalıştırdığında Stack ──▶ Heap ve Dinamik Bağlama akışı burada görünür.</div>`;
    elTestScore.textContent = `0 / ${exp.basicChecks.length + exp.extraTasks.length}`;
    elTestSuite.innerHTML = `<div class="viz-empty">Test sonuçları kodu çalıştırdığında otomatik güncellenir.</div>`;

    renderRail();
    renderBrief();
    syncIdeHighlight();
  }

  function handleRun(runTestsToo) {
    const exp = getActiveExp();
    const code = elEditor.value;
    state.drafts[exp.id] = code;
    saveState();

    const res = runJavaCode(code);
    lastRunResult = res;
    renderConsoleDiagnostics(res.lint, res.runtimeError);

    if (!res.lint.ok) {
      elSimStatus.className = "sim-status err";
      elSimStatus.textContent = "● DERLEME HATASI";
      elJvmOut.className = "jvm-console-out has-err";
      elJvmOut.textContent = res.lint.errors.map((e) => `[Satır ${e.line}] ${e.msg}`).join("\n");
      renderMemoryVisualizer(null);
      if (runTestsToo) evaluateTests(exp, code, res);
      return;
    }

    if (res.runtimeError) {
      elSimStatus.className = "sim-status err";
      elSimStatus.textContent = "● EXCEPTION";
      elJvmOut.className = "jvm-console-out has-err";
      elJvmOut.textContent = (res.stdout ? res.stdout + "\n\n" : "") + "💥 " + res.runtimeError;
    } else {
      elSimStatus.className = "sim-status ok";
      elSimStatus.textContent = "● ÇALIŞTI ✓";
      elJvmOut.className = "jvm-console-out";
      elJvmOut.textContent = res.stdout || "(Konsola hiçbir çıktı yazdırılmadı.)";
    }

    renderMemoryVisualizer(res);
    if (runTestsToo) evaluateTests(exp, code, res);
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
    const lint = lintJavaCode(elEditor.value);
    renderConsoleDiagnostics(lint, null);
  });
  document.getElementById("runBtn").addEventListener("click", () => handleRun(true));
  document.getElementById("checkBtn").addEventListener("click", () => handleRun(true));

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

  // Boot (support optional ?exp=oop-exp-06 deep link)
  const urlParams = new URLSearchParams(window.location.search);
  const reqExp = urlParams.get("exp");
  if (reqExp && EXPS.some((e) => e.id === reqExp)) state.activeId = reqExp;
  document.querySelectorAll("[data-lab-mode]").forEach((b) => b.classList.toggle("active", b.dataset.labMode === state.mode));
  renderProgress();
  selectExperiment(state.activeId);
})(typeof window !== "undefined" ? window : globalThis);
