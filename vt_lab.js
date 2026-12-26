/* ============================================================================
   BLG-2101 · VERİ TABANI I (MYSQL 8 & 3NF) SANAL LABORATUVAR MOTORU
   - Synced SQL IDE (Satır No + Canlı Sözdizimi + Hata Vurgusu)
   - MySQL Statik Analizör + Murat Hoca Sınav Tuzağı Yakalayıcısı
   - Gerçek Bellek-İçi SQL Yürütücüsü (DDL, DML, JOIN, LEFT JOIN, GROUP BY,
     HAVING, CASE WHEN, IN, NOT EXISTS, Scalar Subquery, 3NF Şema Görselleştirici)
   ============================================================================ */

(function (globalScope) {
  "use strict";

  const STORAGE_KEY = "final_study_vt_lab_v1";

  // =========================================================================
  // 1. SQL LINTER & MURAT HOCA TRAP DETECTOR
  // =========================================================================
  function stripSqlCommentsAndStringsKeepLines(sql) {
    let out = "";
    let i = 0;
    while (i < sql.length) {
      if (sql[i] === "-" && sql[i + 1] === "-") {
        while (i < sql.length && sql[i] !== "\n") { out += " "; i++; }
      } else if (sql[i] === "/" && sql[i + 1] === "*") {
        out += "  "; i += 2;
        while (i < sql.length && !(sql[i] === "*" && sql[i + 1] === "/")) {
          out += sql[i] === "\n" ? "\n" : " ";
          i++;
        }
        if (i < sql.length) { out += "  "; i += 2; }
      } else if (sql[i] === "'") {
        out += "'"; i++;
        while (i < sql.length && sql[i] !== "'" && sql[i] !== "\n") {
          out += " "; i++;
        }
        if (i < sql.length && sql[i] === "'") { out += "'"; i++; }
      } else {
        out += sql[i]; i++;
      }
    }
    return out;
  }

  function lintSqlCode(rawSql) {
    const errors = [];
    const warnings = [];
    const lines = rawSql.split("\n");
    const clean = stripSqlCommentsAndStringsKeepLines(rawSql);
    const cleanLines = clean.split("\n");

    let parenStack = [];
    for (let i = 0; i < lines.length; i++) {
      const raw = lines[i];
      const cl = cleanLines[i];
      const ln = i + 1;

      // Unclosed single quote check (ignore -- comments)
      let inStr = false;
      for (let j = 0; j < raw.length; j++) {
        if (!inStr && raw[j] === "-" && raw[j + 1] === "-") break;
        if (raw[j] === "'") inStr = !inStr;
      }
      if (inStr) errors.push({ line: ln, msg: "Kapatılmamış tek tırnak (') bulundu." });

      for (const ch of cl) {
        if (ch === "(") parenStack.push(ln);
        else if (ch === ")") {
          if (!parenStack.length) errors.push({ line: ln, msg: "Fazladan kapanan ')' parantezi." });
          else parenStack.pop();
        }
      }

      // Common SQL typos
      if (/\bSLECT\b/i.test(cl)) errors.push({ line: ln, msg: "Yazım hatası: 'SLECT' yerine 'SELECT' yazmalısın." });
      if (/\bFORM\b/i.test(cl)) errors.push({ line: ln, msg: "Yazım hatası: 'FORM' yerine 'FROM' yazmalısın." });
      if (/\bWERE\b/i.test(cl)) errors.push({ line: ln, msg: "Yazım hatası: 'WERE' yerine 'WHERE' yazmalısın." });
      if (/\bGROP\b/i.test(cl)) errors.push({ line: ln, msg: "Yazım hatası: 'GROP BY' yerine 'GROUP BY' yazmalısın." });
      if (/\bHAVNG\b/i.test(cl)) errors.push({ line: ln, msg: "Yazım hatası: 'HAVNG' yerine 'HAVING' yazmalısın." });
      if (/\bFOREGIN\b/i.test(cl)) errors.push({ line: ln, msg: "Yazım hatası: 'FOREGIN KEY' yerine 'FOREIGN KEY' yazmalısın." });
      if (/\bCREAT\s+TABLE\b/i.test(cl)) errors.push({ line: ln, msg: "Yazım hatası: 'CREAT TABLE' yerine 'CREATE TABLE' yazmalısın." });

      // MURAT HOCA TRAP 1: = NULL / != NULL / <> NULL
      if (/(?:=|!=|<>)\s*NULL\b/i.test(cl)) {
        errors.push({ line: ln, msg: "Murat Hoca Tuzağı: NULL değerleri '=' ile karşılaştırılmaz! 'IS NULL' veya 'IS NOT NULL' kullan." });
      }

      // MURAT HOCA TRAP 2: FLOAT / DOUBLE in CREATE TABLE (04.12.2026 Defter)
      if (/\b(FLOAT|DOUBLE)\b/i.test(cl)) {
        warnings.push({ line: ln, msg: "Murat Hoca Tuzağı (04.12): FLOAT/DOUBLE yaklaşık sonuç verir; para ve kesin ondalıkta DECIMAL(10,2) kullan!" });
      }
    }

    if (parenStack.length) {
      errors.push({ line: parenStack[parenStack.length - 1], msg: "Açılan '(' parantezi kapatılmamış." });
    }

    // Statement-level traps
    const stmts = splitSqlStatementsWithLines(clean);
    for (const st of stmts) {
      const s = st.text.trim();
      if (!s) continue;

      // CASE without END
      const caseCount = (s.match(/\bCASE\b/gi) || []).length;
      const endCount = (s.match(/\bEND\b/gi) || []).length;
      if (caseCount > endCount) {
        errors.push({ line: st.startLine, msg: "CASE ifadesi 'END' ile kapatılmamış!" });
      }

      // MURAT HOCA TRAP 3: SELECT alias used inside WHERE (Logical Processing Order!)
      if (/^SELECT\b/i.test(s) && /\bWHERE\b/i.test(s)) {
        const fromIdx = s.search(/\bFROM\b/i);
        const whereIdx = s.search(/\bWHERE\b/i);
        if (fromIdx > 0 && whereIdx > fromIdx) {
          const selectPart = s.slice(0, fromIdx);
          const restAfterWhere = s.slice(whereIdx);
          const whereEnd = restAfterWhere.search(/\b(GROUP\s+BY|HAVING|ORDER\s+BY|LIMIT)\b/i);
          const wherePart = whereEnd >= 0 ? restAfterWhere.slice(0, whereEnd) : restAfterWhere;

          const aliases = [...selectPart.matchAll(/\bAS\s+([A-Za-z_]\w*)/gi)].map((m) => m[1]);
          for (const al of aliases) {
            if (new RegExp(`\\b${al}\\b`, "i").test(wherePart)) {
              errors.push({
                line: st.startLine,
                msg: `Murat Hoca Tuzağı (Yürütme Sırası): WHERE, SELECT'ten önce çalışır! '${al}' takma adı WHERE içinde kullanılamaz; gerçek ifadeyi (ör. akts * 25) yaz.`
              });
            }
          }

          // MURAT HOCA TRAP 4: Aggregate directly inside WHERE (outside subquery)
          const whereNoSub = wherePart.replace(/\(\s*SELECT[\s\S]*?\)/gi, "");
          if (/\b(SUM|COUNT|AVG|MIN|MAX)\s*\(/i.test(whereNoSub)) {
            errors.push({
              line: st.startLine,
              msg: "Murat Hoca Tuzağı: SUM/COUNT/AVG gibi toplulaştırma fonksiyonları WHERE içinde kullanılmaz! GROUP BY sonrası HAVING (veya alt sorgu) kullan."
            });
          }
        }
      }

      // MURAT HOCA TRAP 5: UPDATE or DELETE without WHERE
      if (/^(UPDATE|DELETE)\b/i.test(s) && !/\bWHERE\b/i.test(s)) {
        warnings.push({
          line: st.startLine,
          msg: "Güvenlik Uyarısı: WHERE koşulu olmayan UPDATE/DELETE tablodaki TÜM satırları etkiler!"
        });
      }
    }

    return { ok: errors.length === 0, errors, warnings };
  }

  function splitSqlStatementsWithLines(sql) {
    const out = [];
    let cur = "";
    let startLine = 1;
    let curLine = 1;
    let inStr = false;
    let paren = 0;
    for (let i = 0; i < sql.length; i++) {
      const ch = sql[i];
      if (ch === "\n") curLine++;
      if (ch === "'") inStr = !inStr;
      if (!inStr) {
        if (ch === "(") paren++;
        else if (ch === ")") paren = Math.max(0, paren - 1);
      }
      if (ch === ";" && !inStr && paren === 0) {
        if (cur.trim()) out.push({ text: cur.trim(), startLine });
        cur = "";
        startLine = curLine;
      } else {
        if (!cur.trim() && !/\s/.test(ch)) startLine = curLine;
        cur += ch;
      }
    }
    if (cur.trim()) out.push({ text: cur.trim(), startLine });
    return out;
  }

  function stripCommentsForExec(sql) {
    let out = "";
    let i = 0;
    let inStr = false;
    while (i < sql.length) {
      if (!inStr && sql[i] === "-" && sql[i + 1] === "-") {
        while (i < sql.length && sql[i] !== "\n") i++;
      } else if (!inStr && sql[i] === "/" && sql[i + 1] === "*") {
        i += 2;
        while (i < sql.length && !(sql[i] === "*" && sql[i + 1] === "/")) i++;
        i += 2;
      } else {
        if (sql[i] === "'") inStr = !inStr;
        out += sql[i];
        i++;
      }
    }
    return out;
  }

  function splitTopLevel(str, delimChar = ",") {
    const parts = [];
    let cur = "";
    let inStr = false;
    let paren = 0;
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      if (ch === "'") inStr = !inStr;
      if (!inStr) {
        if (ch === "(") paren++;
        else if (ch === ")") paren = Math.max(0, paren - 1);
      }
      if (ch === delimChar && !inStr && paren === 0) {
        parts.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  }

  function splitByKeywordTopLevel(str, kwRegex) {
    const tokens = [];
    let cur = "";
    let i = 0;
    let inStr = false;
    let paren = 0;
    while (i < str.length) {
      const ch = str[i];
      if (ch === "'") inStr = !inStr;
      if (!inStr) {
        if (ch === "(") paren++;
        else if (ch === ")") paren = Math.max(0, paren - 1);
        if (paren === 0) {
          const rest = str.slice(i);
          const m = rest.match(kwRegex);
          if (m && m.index === 0) {
            tokens.push(cur.trim());
            cur = "";
            i += m[0].length;
            continue;
          }
        }
      }
      cur += ch;
      i++;
    }
    tokens.push(cur.trim());
    return tokens;
  }

  // =========================================================================
  // 2. REAL IN-MEMORY MYSQL EXECUTION ENGINE
  // =========================================================================
  function cloneSeedDb() {
    const seed = globalScope.VT_LAB_SEED_DB || {};
    return JSON.parse(JSON.stringify(seed));
  }

  function findTableCaseInsensitive(db, name) {
    const target = name.toLowerCase();
    for (const k of Object.keys(db)) {
      if (k.toLowerCase() === target) return { key: k, tbl: db[k] };
    }
    return null;
  }

  function parseLiteral(tok) {
    const t = tok.trim();
    if (/^NULL$/i.test(t)) return null;
    if (/^'(.*)'$/s.test(t)) return t.slice(1, -1).replace(/''/g, "'");
    if (/^-?\d+(?:\.\d+)?$/.test(t)) return Number(t);
    return t;
  }

  function resolveValue(expr, row, db, outerRow) {
    const e = expr.trim();
    if (!e) return null;
    if (/^NULL$/i.test(e)) return null;
    if (/^'(.*)'$/s.test(e)) return e.slice(1, -1).replace(/''/g, "'");
    if (/^-?\d+(?:\.\d+)?$/.test(e)) return Number(e);

    // Parenthesized expression or scalar subquery
    if (e.startsWith("(") && e.endsWith(")")) {
      const inner = e.slice(1, -1).trim();
      if (/^SELECT\b/i.test(inner)) {
        const subRes = executeSelect(inner, db, row);
        if (!subRes.rows.length) return null;
        const firstCol = subRes.columns[0];
        return subRes.rows[0][firstCol];
      }
      return resolveValue(inner, row, db, outerRow);
    }

    // CASE WHEN ... THEN ... [ELSE ...] END
    if (/^CASE\b/i.test(e) && /\bEND$/i.test(e)) {
      const inner = e.replace(/^CASE\b/i, "").replace(/\bEND$/i, "").trim();
      const whenParts = splitByKeywordTopLevel(inner, /\bWHEN\b/i).filter(Boolean);
      for (let wi = 0; wi < whenParts.length; wi++) {
        let wp = whenParts[wi];
        let elsePart = null;
        if (wi === whenParts.length - 1 && /\bELSE\b/i.test(wp)) {
          const splitElse = splitByKeywordTopLevel(wp, /\bELSE\b/i);
          wp = splitElse[0];
          elsePart = splitElse[1];
        }
        const thenSplit = splitByKeywordTopLevel(wp, /\bTHEN\b/i);
        if (thenSplit.length >= 2) {
          if (evalCondition(thenSplit[0], row, db, outerRow)) {
            return resolveValue(thenSplit[1], row, db, outerRow);
          }
        }
        if (elsePart !== null && wi === whenParts.length - 1) {
          return resolveValue(elsePart, row, db, outerRow);
        }
      }
      return null;
    }

    // Simple binary arithmetic: a * b, a / b, a + b, a - b (outside quotes/parens)
    const addSplit = splitByOperatorTopLevel(e, /[+-]/);
    if (addSplit) {
      const l = Number(resolveValue(addSplit.left, row, db, outerRow));
      const r = Number(resolveValue(addSplit.right, row, db, outerRow));
      return addSplit.op === "+" ? l + r : l - r;
    }
    const mulSplit = splitByOperatorTopLevel(e, /[*/]/);
    if (mulSplit) {
      const l = Number(resolveValue(mulSplit.left, row, db, outerRow));
      const r = Number(resolveValue(mulSplit.right, row, db, outerRow));
      return mulSplit.op === "*" ? l * r : r === 0 ? null : l / r;
    }

    // Column lookup: check exact/qualified in row AND outerRow first before bare fallback!
    const lookupExact = (obj) => {
      if (!obj) return { found: false, val: null };
      if (Object.prototype.hasOwnProperty.call(obj, e)) return { found: true, val: obj[e] };
      const low = e.toLowerCase();
      for (const k of Object.keys(obj)) {
        if (k.toLowerCase() === low) return { found: true, val: obj[k] };
      }
      if (!e.includes(".")) {
        for (const k of Object.keys(obj)) {
          const dot = k.indexOf(".");
          if (dot >= 0 && k.slice(dot + 1).toLowerCase() === low) return { found: true, val: obj[k] };
        }
      }
      return { found: false, val: null };
    };

    const r1 = lookupExact(row);
    if (r1.found) return r1.val;
    const r2 = lookupExact(outerRow);
    if (r2.found) return r2.val;
    if (e.includes(".")) {
      const bare = e.slice(e.indexOf(".") + 1).toLowerCase();
      for (const obj of [row, outerRow]) {
        if (!obj) continue;
        for (const k of Object.keys(obj)) {
          if (k.toLowerCase() === bare) return obj[k];
        }
      }
    }
    return null;
  }

  function splitByOperatorTopLevel(str, opCharRe) {
    let inStr = false;
    let paren = 0;
    // Scan right-to-left for left-associativity
    for (let i = str.length - 1; i >= 0; i--) {
      const ch = str[i];
      if (ch === "'") inStr = !inStr;
      if (!inStr) {
        if (ch === ")") paren++;
        else if (ch === "(") paren--;
        else if (paren === 0 && opCharRe.test(ch)) {
          const left = str.slice(0, i).trim();
          const right = str.slice(i + 1).trim();
          if (left && right) return { left, op: ch, right };
        }
      }
    }
    return null;
  }

  function evalAggregate(expr, groupRows, db) {
    const m = expr.trim().match(/^(COUNT|SUM|AVG|MIN|MAX)\s*\(\s*([^)]+)\s*\)$/i);
    if (!m) return null;
    const fn = m[1].toUpperCase();
    const arg = m[2].trim();
    if (fn === "COUNT" && arg === "*") return groupRows.length;
    const vals = groupRows.map((r) => resolveValue(arg, r, db)).filter((v) => v !== null && v !== undefined);
    if (fn === "COUNT") return vals.length;
    const nums = vals.map(Number).filter((n) => !Number.isNaN(n));
    if (!nums.length) return 0;
    if (fn === "SUM") return nums.reduce((a, b) => a + b, 0);
    if (fn === "AVG") return nums.reduce((a, b) => a + b, 0) / nums.length;
    if (fn === "MIN") return Math.min(...nums);
    if (fn === "MAX") return Math.max(...nums);
    return null;
  }

  function evalCondition(cond, row, db, outerRow, groupRows) {
    const c = cond.trim();
    if (!c) return true;

    // OR (lowest precedence)
    const orParts = splitByKeywordTopLevel(c, /\bOR\b/i);
    if (orParts.length > 1) {
      return orParts.some((p) => evalCondition(p, row, db, outerRow, groupRows));
    }

    // AND
    const andParts = splitByKeywordTopLevel(c, /\bAND\b/i);
    if (andParts.length > 1) {
      return andParts.every((p) => evalCondition(p, row, db, outerRow, groupRows));
    }

    // Parenthesized condition
    if (c.startsWith("(") && c.endsWith(")")) {
      // ensure outer parens match each other
      let depth = 0;
      let wrapsWhole = true;
      for (let i = 0; i < c.length - 1; i++) {
        if (c[i] === "(") depth++;
        else if (c[i] === ")") { depth--; if (depth === 0) { wrapsWhole = false; break; } }
      }
      if (wrapsWhole) return evalCondition(c.slice(1, -1), row, db, outerRow, groupRows);
    }

    // NOT EXISTS (SELECT ...) / EXISTS (SELECT ...)
    const notExistsM = c.match(/^NOT\s+EXISTS\s*\(([\s\S]+)\)$/i);
    if (notExistsM) {
      const sub = executeSelect(notExistsM[1].trim(), db, row);
      return sub.rows.length === 0;
    }
    const existsM = c.match(/^EXISTS\s*\(([\s\S]+)\)$/i);
    if (existsM) {
      const sub = executeSelect(existsM[1].trim(), db, row);
      return sub.rows.length > 0;
    }

    // IS NOT NULL / IS NULL
    const isNotNullM = c.match(/^([\s\S]+?)\s+IS\s+NOT\s+NULL$/i);
    if (isNotNullM) {
      const v = resolveExprOrAgg(isNotNullM[1], row, db, outerRow, groupRows);
      return v !== null && v !== undefined;
    }
    const isNullM = c.match(/^([\s\S]+?)\s+IS\s+NULL$/i);
    if (isNullM) {
      const v = resolveExprOrAgg(isNullM[1], row, db, outerRow, groupRows);
      return v === null || v === undefined;
    }

    // col [NOT] IN (SELECT ... or list)
    const inM = c.match(/^([\s\S]+?)\s+(NOT\s+)?IN\s*\(([\s\S]+)\)$/i);
    if (inM) {
      const lhs = resolveExprOrAgg(inM[1], row, db, outerRow, groupRows);
      const isNot = Boolean(inM[2]);
      const inner = inM[3].trim();
      let setVals = [];
      if (/^SELECT\b/i.test(inner)) {
        const sub = executeSelect(inner, db, row);
        const col0 = sub.columns[0];
        setVals = sub.rows.map((r) => r[col0]);
      } else {
        setVals = splitTopLevel(inner, ",").map(parseLiteral);
      }
      const found = setVals.some((v) => v == lhs);
      return isNot ? !found : found;
    }

    // LIKE
    const likeM = c.match(/^([\s\S]+?)\s+(NOT\s+)?LIKE\s+'([\s\S]*)'$/i);
    if (likeM) {
      const lhs = String(resolveExprOrAgg(likeM[1], row, db, outerRow, groupRows) ?? "");
      const isNot = Boolean(likeM[2]);
      const pat = likeM[3].replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/%/g, ".*").replace(/_/g, ".");
      const ok = new RegExp(`^${pat}$`, "i").test(lhs);
      return isNot ? !ok : ok;
    }

    // Comparison operators: >=, <=, <>, !=, =, >, <
    const cmpM = c.match(/^([\s\S]+?)\s*(>=|<=|<>|!=|=|>|<)\s*([\s\S]+)$/);
    if (cmpM) {
      const l = resolveExprOrAgg(cmpM[1], row, db, outerRow, groupRows);
      const op = cmpM[2];
      const r = resolveExprOrAgg(cmpM[3], row, db, outerRow, groupRows);
      if (l === null || l === undefined || r === null || r === undefined) return false;
      const bothNum = typeof l === "number" && typeof r === "number";
      const lv = bothNum ? l : String(l);
      const rv = bothNum ? r : String(r);
      if (op === "=") return lv === rv;
      if (op === "!=" || op === "<>") return lv !== rv;
      if (op === ">=") return lv >= rv;
      if (op === "<=") return lv <= rv;
      if (op === ">") return lv > rv;
      if (op === "<") return lv < rv;
    }

    return true;
  }

  function resolveExprOrAgg(expr, row, db, outerRow, groupRows) {
    const e = expr.trim();
    if (groupRows && /^(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(e)) {
      return evalAggregate(e, groupRows, db);
    }
    return resolveValue(e, row, db, outerRow);
  }

  function executeSelect(stmt, db, outerRow = null) {
    const pipeline = [];
    // Parse major clauses cleanly at top level
    let body = stmt.trim().replace(/^SELECT\s+/i, "");
    let distinct = false;
    if (/^DISTINCT\s+/i.test(body)) {
      distinct = true;
      body = body.replace(/^DISTINCT\s+/i, "");
    }

    const fromSplit = splitByKeywordTopLevel(body, /\bFROM\b/i);
    const selectClause = fromSplit[0].trim();
    const afterFrom = fromSplit.slice(1).join(" FROM ").trim();

    // Extract LIMIT, ORDER BY, HAVING, GROUP BY, WHERE from end to start
    let rest = afterFrom;
    let limitN = null;
    const limSplit = splitByKeywordTopLevel(rest, /\bLIMIT\b/i);
    if (limSplit.length > 1) {
      rest = limSplit[0].trim();
      limitN = Number(limSplit[1].trim());
    }
    let orderClause = "";
    const ordSplit = splitByKeywordTopLevel(rest, /\bORDER\s+BY\b/i);
    if (ordSplit.length > 1) {
      rest = ordSplit[0].trim();
      orderClause = ordSplit[1].trim();
    }
    let havingClause = "";
    const havSplit = splitByKeywordTopLevel(rest, /\bHAVING\b/i);
    if (havSplit.length > 1) {
      rest = havSplit[0].trim();
      havingClause = havSplit[1].trim();
    }
    let groupClause = "";
    const grpSplit = splitByKeywordTopLevel(rest, /\bGROUP\s+BY\b/i);
    if (grpSplit.length > 1) {
      rest = grpSplit[0].trim();
      groupClause = grpSplit[1].trim();
    }
    let whereClause = "";
    const whrSplit = splitByKeywordTopLevel(rest, /\bWHERE\b/i);
    if (whrSplit.length > 1) {
      rest = whrSplit[0].trim();
      whereClause = whrSplit[1].trim();
    }

    // Parse FROM table + JOIN chain
    const joinTokens = rest.split(/\b((?:INNER\s+|LEFT\s+(?:OUTER\s+)?)?JOIN)\b/i);
    const baseSpec = joinTokens[0].trim().split(/\s+/);
    const baseName = baseSpec[0];
    const baseAlias = baseSpec[1] && !/^ON$/i.test(baseSpec[1]) ? baseSpec[1] : baseName;
    const baseFound = findTableCaseInsensitive(db, baseName);
    if (!baseFound) throw new Error(`'${baseName}' tablosu bulunamadı!`);

    let workingRows = baseFound.tbl.rows.map((r) => {
      const obj = {};
      for (const [k, v] of Object.entries(r)) {
        obj[k] = v;
        obj[`${baseAlias}.${k}`] = v;
        obj[`${baseName}.${k}`] = v;
      }
      return obj;
    });
    pipeline.push(`1. FROM ${baseName} (${workingRows.length} satır)`);

    // Process JOINs
    for (let j = 1; j < joinTokens.length; j += 2) {
      const joinKind = joinTokens[j].toUpperCase();
      const isLeft = joinKind.includes("LEFT");
      const jBody = joinTokens[j + 1].trim();
      const onSplit = splitByKeywordTopLevel(jBody, /\bON\b/i);
      const tSpec = onSplit[0].trim().split(/\s+/);
      const tName = tSpec[0];
      const tAlias = tSpec[1] || tName;
      const onCond = onSplit[1] ? onSplit[1].trim() : "";
      const tFound = findTableCaseInsensitive(db, tName);
      if (!tFound) throw new Error(`JOIN tablosu '${tName}' bulunamadı!`);

      const nextRows = [];
      for (const lRow of workingRows) {
        let matched = false;
        for (const rRaw of tFound.tbl.rows) {
          const merged = { ...lRow };
          for (const [k, v] of Object.entries(rRaw)) {
            if (!Object.prototype.hasOwnProperty.call(merged, k)) merged[k] = v;
            merged[`${tAlias}.${k}`] = v;
            merged[`${tName}.${k}`] = v;
          }
          if (!onCond || evalCondition(onCond, merged, db, outerRow)) {
            matched = true;
            nextRows.push(merged);
          }
        }
        if (!matched && isLeft) {
          const nullMerged = { ...lRow };
          for (const col of tFound.tbl.columns) {
            if (!Object.prototype.hasOwnProperty.call(nullMerged, col)) nullMerged[col] = null;
            nullMerged[`${tAlias}.${col}`] = null;
            nullMerged[`${tName}.${col}`] = null;
          }
          nextRows.push(nullMerged);
        }
      }
      workingRows = nextRows;
      pipeline.push(`${isLeft ? "LEFT" : "INNER"} JOIN ${tName} (${workingRows.length} satır)`);
    }

    // 2. WHERE
    if (whereClause) {
      workingRows = workingRows.filter((r) => evalCondition(whereClause, r, db, outerRow));
      pipeline.push(`2. WHERE (${workingRows.length} satır)`);
    }

    // Parse SELECT items
    const rawItems = splitTopLevel(selectClause, ",");
    const hasAggInSelect = rawItems.some((it) => /\b(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(it));

    // 3. GROUP BY & 4. HAVING
    let finalRows = [];
    let finalCols = [];

    if (groupClause || hasAggInSelect) {
      const groupKeys = groupClause ? splitTopLevel(groupClause, ",") : [];
      const groupMap = new Map();
      for (const r of workingRows) {
        const keyStr = groupKeys.map((gk) => String(resolveValue(gk, r, db, outerRow))).join("||");
        if (!groupMap.has(keyStr)) groupMap.set(keyStr, []);
        groupMap.get(keyStr).push(r);
      }
      let groups = Array.from(groupMap.values());
      if (groupClause) pipeline.push(`3. GROUP BY (${groups.length} grup)`);

      if (havingClause) {
        groups = groups.filter((g) => evalCondition(havingClause, g[0], db, outerRow, g));
        pipeline.push(`4. HAVING (${groups.length} grup)`);
      }

      const itemSpecs = rawItems.map(parseSelectItem);
      finalCols = itemSpecs.map((sp) => sp.alias);
      finalRows = groups.map((g) => {
        const out = {};
        for (const sp of itemSpecs) {
          const val = /^(COUNT|SUM|AVG|MIN|MAX)\s*\(/i.test(sp.expr)
            ? evalAggregate(sp.expr, g, db)
            : resolveValue(sp.expr, g[0], db, outerRow);
          out[sp.alias] = val;
        }
        return out;
      });
    } else {
      if (rawItems.length === 1 && rawItems[0] === "*") {
        finalCols = baseFound.tbl.columns.slice();
        finalRows = workingRows.map((r) => {
          const out = {};
          for (const c of finalCols) out[c] = r[c];
          return out;
        });
      } else {
        const itemSpecs = rawItems.map(parseSelectItem);
        finalCols = itemSpecs.map((sp) => sp.alias);
        finalRows = workingRows.map((r) => {
          const out = {};
          for (const sp of itemSpecs) {
            out[sp.alias] = resolveValue(sp.expr, r, db, outerRow);
          }
          return out;
        });
      }
    }

    if (distinct) {
      const seen = new Set();
      finalRows = finalRows.filter((r) => {
        const k = JSON.stringify(r);
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      });
    }
    pipeline.push(`SELECT (${finalRows.length} satır)`);

    // 6. ORDER BY
    if (orderClause) {
      const ordSpecs = splitTopLevel(orderClause, ",").map((p) => {
        const m = p.trim().match(/^([\s\S]+?)(?:\s+(ASC|DESC))?$/i);
        return { col: m[1].trim(), dir: (m[2] || "ASC").toUpperCase() === "DESC" ? -1 : 1 };
      });
      finalRows.sort((a, b) => {
        for (const os of ordSpecs) {
          const bare = os.col.includes(".") ? os.col.slice(os.col.indexOf(".") + 1) : os.col;
          const va = a[os.col] !== undefined ? a[os.col] : a[bare];
          const vb = b[os.col] !== undefined ? b[os.col] : b[bare];
          if (va === vb) continue;
          if (va === null || va === undefined) return 1;
          if (vb === null || vb === undefined) return -1;
          if (typeof va === "number" && typeof vb === "number") return (va - vb) * os.dir;
          return String(va).localeCompare(String(vb), "tr") * os.dir;
        }
        return 0;
      });
      pipeline.push("ORDER BY ✓");
    }

    if (limitN !== null && !Number.isNaN(limitN)) {
      finalRows = finalRows.slice(0, limitN);
    }

    return { columns: finalCols, rows: finalRows, pipeline };
  }

  function parseSelectItem(raw) {
    const trimmed = raw.trim();
    const asM = trimmed.match(/^([\s\S]+?)\s+AS\s+([A-Za-z_]\w*)$/i);
    if (asM) return { expr: asM[1].trim(), alias: asM[2].trim() };
    const bare = trimmed.includes(".") && !trimmed.includes("(") && !trimmed.includes(" ")
      ? trimmed.slice(trimmed.indexOf(".") + 1)
      : trimmed;
    return { expr: trimmed, alias: bare };
  }

  function runSqlScript(rawSql) {
    const lint = lintSqlCode(rawSql);
    const db = cloneSeedDb();
    const createdTables = {};
    const messages = [];
    const results = [];
    const stats = { inserted: 0, updated: 0, deleted: 0, tablesCreated: 0 };
    let activeDbName = "universite_db";

    if (!lint.ok) {
      return { ok: false, lint, db, createdTables, messages, results, lastResult: null, stats, activeDbName, runtimeError: null };
    }

    const cleanExec = stripCommentsForExec(rawSql);
    const stmts = splitSqlStatementsWithLines(cleanExec);

    try {
      for (const st of stmts) {
        const s = st.text.trim();
        if (!s) continue;

        // CREATE DATABASE / USE / SET NAMES
        const createDbM = s.match(/^CREATE\s+DATABASE\s+(?:IF\s+NOT\s+EXISTS\s+)?([A-Za-z_]\w*)/i);
        if (createDbM) {
          activeDbName = createDbM[1];
          messages.push(`✓ Veritabanı oluşturuldu: ${activeDbName}`);
          continue;
        }
        const useM = s.match(/^USE\s+([A-Za-z_]\w*)/i);
        if (useM) {
          activeDbName = useM[1];
          messages.push(`✓ Aktif veritabanı: ${activeDbName}`);
          continue;
        }
        if (/^SET\s+NAMES\b/i.test(s)) {
          messages.push("✓ Karakter seti ayarlandı (utf8mb4).");
          continue;
        }

        // CREATE TABLE
        const createTblM = s.match(/^CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?([A-Za-z_]\w*)\s*\(([\s\S]+)\)$/i);
        if (createTblM) {
          const tName = createTblM[1];
          const body = createTblM[2];
          const defs = splitTopLevel(body, ",");
          const cols = [];
          const colTypes = {};
          const pk = [];
          const fks = [];
          for (const d of defs) {
            const dt = d.trim();
            const pkM = dt.match(/^PRIMARY\s+KEY\s*\(([^)]+)\)/i);
            if (pkM) {
              pkM[1].split(",").forEach((c) => pk.push(c.trim()));
              continue;
            }
            const fkM = dt.match(/^(?:CONSTRAINT\s+\w+\s+)?FOREIGN\s+KEY\s*\(([^)]+)\)\s+REFERENCES\s+([A-Za-z_]\w*)\s*\(([^)]+)\)/i);
            if (fkM) {
              fks.push({ col: fkM[1].trim(), refTable: fkM[2].trim(), refCol: fkM[3].trim(), cascade: /ON\s+DELETE\s+CASCADE/i.test(dt) });
              continue;
            }
            const colM = dt.match(/^([A-Za-z_]\w*)\s+([A-Za-z_]\w*(?:\s*\([^)]*\))?)/);
            if (colM) {
              const cName = colM[1];
              const cType = colM[2].toUpperCase();
              cols.push(cName);
              colTypes[cName] = cType;
              if (/\bPRIMARY\s+KEY\b/i.test(dt)) pk.push(cName);
            }
          }
          const schema = { name: tName, columns: cols, colTypes, pk, fks, rows: [] };
          db[tName] = schema;
          createdTables[tName] = schema;
          stats.tablesCreated++;
          messages.push(`✓ Tablo oluşturuldu: ${tName} (PK: ${pk.join(", ") || "yok"}${fks.length ? ` · FK: ${fks.length}` : ""})`);
          continue;
        }

        // INSERT INTO
        const insM = s.match(/^INSERT\s+INTO\s+([A-Za-z_]\w*)(?:\s*\(([^)]+)\))?\s+VALUES\s+([\s\S]+)$/i);
        if (insM) {
          const found = findTableCaseInsensitive(db, insM[1]);
          if (!found) throw new Error(`INSERT hedef tablosu '${insM[1]}' bulunamadı!`);
          const targetCols = insM[2] ? insM[2].split(",").map((c) => c.trim()) : found.tbl.columns;
          const tupleMatches = [...insM[3].matchAll(/\(([^)]+)\)/g)];
          let added = 0;
          for (const tm of tupleMatches) {
            const vals = splitTopLevel(tm[1], ",").map(parseLiteral);
            const row = {};
            found.tbl.columns.forEach((c) => { row[c] = null; });
            targetCols.forEach((c, idx) => { row[c] = vals[idx] !== undefined ? vals[idx] : null; });
            found.tbl.rows.push(row);
            added++;
          }
          stats.inserted += added;
          messages.push(`✓ ${found.key} tablosuna ${added} satır eklendi.`);
          continue;
        }

        // UPDATE
        const updM = s.match(/^UPDATE\s+([A-Za-z_]\w*)\s+SET\s+([\s\S]+?)(?:\s+WHERE\s+([\s\S]+))?$/i);
        if (updM) {
          const found = findTableCaseInsensitive(db, updM[1]);
          if (!found) throw new Error(`UPDATE hedef tablosu '${updM[1]}' bulunamadı!`);
          const assigns = splitTopLevel(updM[2], ",").map((a) => {
            const eq = a.indexOf("=");
            return { col: a.slice(0, eq).trim(), expr: a.slice(eq + 1).trim() };
          });
          const wh = updM[3] ? updM[3].trim() : "";
          let count = 0;
          for (const row of found.tbl.rows) {
            if (!wh || evalCondition(wh, row, db)) {
              for (const asg of assigns) {
                const v = resolveValue(asg.expr, row, db);
                row[asg.col] = typeof v === "number" ? Math.round(v * 100) / 100 : v;
              }
              count++;
            }
          }
          stats.updated += count;
          messages.push(`✓ ${found.key} tablosunda ${count} satır güncellendi.`);
          continue;
        }

        // DELETE
        const delM = s.match(/^DELETE\s+FROM\s+([A-Za-z_]\w*)(?:\s+WHERE\s+([\s\S]+))?$/i);
        if (delM) {
          const found = findTableCaseInsensitive(db, delM[1]);
          if (!found) throw new Error(`DELETE hedef tablosu '${delM[1]}' bulunamadı!`);
          const wh = delM[2] ? delM[2].trim() : "";
          const before = found.tbl.rows.length;
          found.tbl.rows = wh ? found.tbl.rows.filter((r) => !evalCondition(wh, r, db)) : [];
          const removed = before - found.tbl.rows.length;
          stats.deleted += removed;
          messages.push(`✓ ${found.key} tablosundan ${removed} satır silindi.`);
          continue;
        }

        // SELECT
        if (/^SELECT\b/i.test(s)) {
          const res = executeSelect(s, db);
          results.push(res);
          continue;
        }

        throw new Error(`Desteklenmeyen veya hatalı SQL ifadesi: '${s.slice(0, 42)}...'`);
      }

      return {
        ok: true,
        lint,
        db,
        createdTables,
        messages,
        results,
        lastResult: results.length ? results[results.length - 1] : null,
        stats,
        activeDbName,
        runtimeError: null
      };
    } catch (err) {
      return {
        ok: false,
        lint,
        db,
        createdTables,
        messages,
        results,
        lastResult: results.length ? results[results.length - 1] : null,
        stats,
        activeDbName,
        runtimeError: err.message || String(err)
      };
    }
  }

  // Export engine for automated V8 verification
  globalScope.__VT_LAB_ENGINE__ = { lintSqlCode, runSqlScript };
  if (typeof module !== "undefined" && module.exports) {
    module.exports = globalScope.__VT_LAB_ENGINE__;
    return;
  }
  if (!document.getElementById("expList")) return;

  // =========================================================================
  // 3. BROWSER UI & INTERACTIVE SQL IDE CONTROLLER
  // =========================================================================
  const EXPS = globalScope.VT_LAB_EXPERIMENTS || [];
  let state = { activeId: EXPS[0]?.id || "vt-exp-01", mode: "guided", done: {}, bonusDone: {}, drafts: {}, repeatCounts: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
    if (saved) state = Object.assign(state, saved);
  } catch { /* ignore */ }
  state.repeatCounts = state.repeatCounts || {};
  const CRITICAL_NUMS = new Set([3, 4, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]); // Deney 5 (GROUP BY) muaf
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
  const elActiveDb = document.getElementById("activeDbBadge");
  const elSimStatus = document.getElementById("simStatusBadge");
  const elPipeline = document.getElementById("sqlPipelineBar");
  const elSqlArea = document.getElementById("sqlResultArea");
  const elTestSuite = document.getElementById("testSuiteBox");
  const elTestScore = document.getElementById("testScorePill");
  const elSeedPicker = document.getElementById("seedTablePicker");
  const elSeedPreview = document.getElementById("seedTablePreview");

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
  }
  function esc(str) {
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function getActiveExp() {
    return EXPS.find((e) => e.id === state.activeId) || EXPS[0];
  }

  // Single-pass SQL Syntax Highlighter
  function highlightSqlLine(line) {
    const re = /(--[^\n]*)|('(?:''|[^'\n])*')|\b(SELECT|DISTINCT|FROM|WHERE|INNER|LEFT|RIGHT|OUTER|JOIN|ON|GROUP|BY|HAVING|ORDER|ASC|DESC|LIMIT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|DATABASE|TABLE|USE|PRIMARY|FOREIGN|KEY|REFERENCES|NOT|NULL|DEFAULT|CHECK|CASE|WHEN|THEN|ELSE|END|AS|AND|OR|IN|EXISTS|IS|LIKE|CASCADE|CHARACTER|COLLATE|NAMES)\b|\b(INT|INTEGER|VARCHAR|CHAR|DECIMAL|NUMERIC|FLOAT|DOUBLE|DATE|BOOLEAN|TEXT)\b|\b(COUNT|SUM|AVG|MIN|MAX)\b|\b(\d+(?:\.\d+)?)\b/gi;
    let out = "";
    let last = 0;
    let m;
    while ((m = re.exec(line)) !== null) {
      if (m.index > last) out += esc(line.slice(last, m.index));
      const cls = m[1] ? "tok-com"
        : m[2] ? "tok-str"
        : m[3] ? "tok-kw"
        : m[4] ? "tok-type"
        : m[5] ? "tok-fn"
        : "tok-num";
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = re.lastIndex;
    }
    if (last < line.length) out += esc(line.slice(last));
    return out || " ";
  }

  function highlightSqlBlock(code) {
    return code.split("\n").map(highlightSqlLine).join("\n");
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
      return `<span class="code-line ${cls}">${highlightSqlLine(line)}</span>`;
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

  function renderHtmlTable(columns, rows) {
    if (!rows.length) return `<div class="msg-pill">0 satır döndü.</div>`;
    return `
      <div class="sql-table-wrap">
        <table class="sql-table">
          <thead><tr>${columns.map((c) => `<th>${esc(c)}</th>`).join("")}</tr></thead>
          <tbody>
            ${rows.map((r) => `<tr>${columns.map((c) => {
              const v = r[c];
              return v === null || v === undefined
                ? `<td class="null-cell">NULL</td>`
                : `<td>${esc(v)}</td>`;
            }).join("")}</tr>`).join("")}
          </tbody>
        </table>
      </div>`;
  }

  function renderSeedTablePreview(tableName) {
    const db = globalScope.VT_LAB_SEED_DB || {};
    const tbl = db[tableName];
    if (!tbl) return;
    elSeedPreview.innerHTML = renderHtmlTable(tbl.columns, tbl.rows);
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
      rows.push(`<div class="c-line err">💥 MySQL Hatası: ${esc(runtimeError)}</div>`);
    }
    if (!rows.length) {
      elConsoleBadge.className = "console-badge ok";
      elConsoleBadge.textContent = "Sorgu Geçerli ✓";
      elConsoleBody.innerHTML = `<div class="c-line ok">✓ MySQL sözdizimi temiz! 0 hata, 0 sınav tuzağı uyarısı.</div>`;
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

  function renderSqlResults(res) {
    elActiveDb.textContent = `MYSQL 8 · localhost:3306 · ${res.activeDbName}`;

    if (!res.lint.ok || res.runtimeError) {
      elSimStatus.className = "sim-status err";
      elSimStatus.textContent = "● HATA";
      elPipeline.classList.add("hidden");
      const msg = res.runtimeError || res.lint.errors.map((e) => `[Satır ${e.line}] ${e.msg}`).join(" · ");
      elSqlArea.innerHTML = `<div class="msg-pill err">❌ ${esc(msg)}</div>`;
      return;
    }

    elSimStatus.className = "sim-status ok";
    elSimStatus.textContent = "● ÇALIŞTI ✓";

    // Execution pipeline of the last SELECT query
    if (res.lastResult && res.lastResult.pipeline && res.lastResult.pipeline.length) {
      elPipeline.classList.remove("hidden");
      elPipeline.innerHTML = res.lastResult.pipeline
        .map((st) => `<span class="pipe-step">${esc(st)}</span>`)
        .join(`<span class="pipe-arrow">→</span>`);
    } else {
      elPipeline.classList.add("hidden");
    }

    const blocks = [];
    // Created Tables (DDL / 2NF / 3NF Visual Schema Cards!)
    const createdList = Object.values(res.createdTables);
    if (createdList.length) {
      createdList.forEach((t) => {
        const fkCols = new Set(t.fks.map((f) => f.col));
        const colBadges = t.columns.map((c) => {
          const isPk = t.pk.includes(c);
          const isFk = fkCols.has(c);
          const cls = isPk ? "pk" : isFk ? "fk" : "";
          const tag = isPk && isFk ? "🔑🔗 " : isPk ? "🔑 " : isFk ? "🔗 " : "";
          return `<span class="schema-col ${cls}">${tag}${esc(c)} <small>${esc(t.colTypes[c] || "")}</small></span>`;
        }).join("");
        const fkNotes = t.fks.length
          ? `<div class="schema-fk-note">${t.fks.map((f) => `🔗 ${esc(f.col)} → ${esc(f.refTable)}(${esc(f.refCol)})${f.cascade ? " [CASCADE]" : ""}`).join(" · ")}</div>`
          : "";
        blocks.push(`
          <div class="schema-card">
            <div class="schema-card-head">
              <span>📦 ${esc(t.name)}</span>
              <span>${t.pk.length > 1 ? "Bileşik PK" : t.pk.length === 1 ? "PK ✓" : "PK Yok"}</span>
            </div>
            <div class="schema-cols">${colBadges}</div>
            ${fkNotes}
          </div>`);
      });
    }

    // DML / DDL status messages
    res.messages.forEach((m) => {
      blocks.push(`<div class="msg-pill">${esc(m)}</div>`);
    });

    // SELECT result tables
    res.results.forEach((r, idx) => {
      const title = res.results.length > 1 ? `<div class="res-block-title">Sorgu #${idx + 1} (${r.rows.length} satır)</div>` : `<div class="res-block-title">Sonuç Tablosu (${r.rows.length} satır)</div>`;
      blocks.push(`<div>${title}${renderHtmlTable(r.columns, r.rows)}</div>`);
    });

    elSqlArea.innerHTML = blocks.length ? blocks.join("") : `<div class="viz-empty">Komut çalıştırıldı ancak görüntülenecek tablo yok.</div>`;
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
      ? `<div class="exam-mode-banner">📝 Kör Sınav Modu Aktif: Referans SQL ve ipuçları gizlendi. Kâğıt sınav gibi sıfırdan yaz!</div>`
      : `<details class="ref-code-details" open>
           <summary>
             <span>📄 Başlangıç Temel SQL (Bakıp Elle Yaz)</span>
             <span class="ref-note">Kopyalama kapalı · Elini SQL'e alıştır</span>
           </summary>
           <pre class="ref-code-pre">${highlightSqlBlock(exp.basicCode)}</pre>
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
      <div class="tables-hint">📋 İlgili Tablo(lar): ${esc(exp.tablesHint.join(" · "))}</div>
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

    elConsoleBadge.className = "console-badge ok";
    elConsoleBadge.textContent = "Hazır";
    elConsoleBody.innerHTML = `<div class="c-line info">SQL kodunu yazıp <strong>✓ Doğrula</strong> veya <strong>▶ Sorguyu Çalıştır</strong> butonuna bas.</div>`;
    elPipeline.classList.add("hidden");
    elSqlArea.innerHTML = `<div class="viz-empty">Henüz sorgu çalıştırılmadı. ▶ Sorguyu Çalıştır butonuna bas.</div>`;
    elSimStatus.className = "sim-status idle";
    elSimStatus.textContent = "● HAZIR";
    elTestScore.textContent = `0 / ${exp.basicChecks.length + exp.extraTasks.length}`;
    elTestSuite.innerHTML = `<div class="viz-empty">Test sonuçları sorguyu çalıştırdığında otomatik güncellenir.</div>`;

    // Auto-select relevant seed table in preview dropdown
    const firstHint = (exp.tablesHint[0] || "").split(/\s+/)[0].toLowerCase();
    if (globalScope.VT_LAB_SEED_DB && globalScope.VT_LAB_SEED_DB[firstHint]) {
      elSeedPicker.value = firstHint;
      renderSeedTablePreview(firstHint);
    }

    renderRail();
    renderBrief();
    syncIdeHighlight();
  }

  function handleRun(runTestsToo) {
    const exp = getActiveExp();
    const code = elEditor.value;
    state.drafts[exp.id] = code;
    saveState();

    const res = runSqlScript(code);
    renderConsoleDiagnostics(res.lint, res.runtimeError);
    renderSqlResults(res);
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

  elSeedPicker.addEventListener("change", () => renderSeedTablePreview(elSeedPicker.value));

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
    const lint = lintSqlCode(elEditor.value);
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

  // Boot (support optional ?exp=vt-exp-10 deep link)
  const urlParams = new URLSearchParams(window.location.search);
  const reqExp = urlParams.get("exp");
  if (reqExp && EXPS.some((e) => e.id === reqExp)) state.activeId = reqExp;
  document.querySelectorAll("[data-lab-mode]").forEach((b) => b.classList.toggle("active", b.dataset.labMode === state.mode));
  renderSeedTablePreview(elSeedPicker.value);
  renderProgress();
  selectExperiment(state.activeId);
})(typeof window !== "undefined" ? window : globalThis);
