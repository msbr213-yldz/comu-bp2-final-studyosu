(() => {
  "use strict";

  const STORAGE_KEY = "comu_bp2_public_study_v1";
  const courses = window.STUDY_DATA.courses;

  // Merge expanded question bank, code labs, and cheat sheets seamlessly
  function mergeExtraData() {
    const extra = window.STUDY_EXTRA;
    if (!extra) return;
    courses.forEach((c) => {
      const addUnique = (targetArr, additions) => {
        if (!Array.isArray(additions)) return;
        const seen = new Set(targetArr.map((x) => x.id));
        additions.forEach((item) => {
          if (!seen.has(item.id)) {
            targetArr.push(item);
            seen.add(item.id);
          }
        });
      };
      c.quizzes = c.quizzes || [];
      c.traps = c.traps || [];
      c.flashcards = c.flashcards || [];
      c.codeLab = c.codeLab || [];
      c.tryIt = c.tryIt || [];
      c.cheatSheets = c.cheatSheets || [];

      addUnique(c.quizzes, extra.quizzes?.[c.id]);
      addUnique(c.traps, extra.traps?.[c.id]);
      addUnique(c.flashcards, extra.flashcards?.[c.id]);
      addUnique(c.codeLab, extra.codeLab?.[c.id]);
      addUnique(c.tryIt, extra.tryIt?.[c.id]);
      if (Array.isArray(extra.cheatSheets?.[c.id])) {
        c.cheatSheets = extra.cheatSheets[c.id];
      }
    });

    // Merge individual pre-final / midterm weeks (H1-7 / H1-9) chronologically
    const mid = window.STUDY_MIDTERM;
    if (mid) {
      window.STUDY_DEEP_NOTES = Object.assign(window.STUDY_DEEP_NOTES || {}, mid.deepNotes || {});
      courses.forEach((c) => {
        const addUnique = (targetArr, additions) => {
          if (!Array.isArray(additions)) return;
          const seen = new Set(targetArr.map((x) => x.id));
          additions.forEach((item) => {
            if (!seen.has(item.id)) {
              targetArr.push(item);
              seen.add(item.id);
            }
          });
        };
        const midNotes = mid.notes?.[c.id];
        if (Array.isArray(midNotes) && midNotes.length) {
          // Replace legacy compressed summary card with full week-by-week H1..H7 / H1..H9 cards
          const finalNotes = (c.notes || []).filter(
            (n) => n.id !== "ip2-h1-7" && n.id !== "oop-h1-7" && n.id !== "vt-h7-9"
          );
          const seenIds = new Set();
          c.notes = [...midNotes, ...finalNotes].filter((n) => {
            if (seenIds.has(n.id)) return false;
            seenIds.add(n.id);
            return true;
          });
        }
        addUnique(c.quizzes, mid.quizzes?.[c.id]);
        addUnique(c.traps, mid.traps?.[c.id]);
        addUnique(c.flashcards, mid.flashcards?.[c.id]);
      });
    }

    // Add 5th course: BLG-2109 Gömülü Sistemler (Arduino / dnyARDUINO v4)
    if (window.STUDY_GOMULU?.course && !courses.some((c) => c.id === "gomulu")) {
      courses.unshift(window.STUDY_GOMULU.course);
      window.STUDY_DEEP_NOTES = Object.assign(
        window.STUDY_DEEP_NOTES || {},
        window.STUDY_GOMULU.deepNotes || {}
      );
    }

    // Add 6th course: BLG-21015 Yazılım Kurulumu ve Yönetimi
    if (window.STUDY_YAZILIM?.course && !courses.some((c) => c.id === "yazilim")) {
      const insertIdx = courses.some((c) => c.id === "gomulu") ? 1 : 0;
      courses.splice(insertIdx, 0, window.STUDY_YAZILIM.course);
      window.STUDY_DEEP_NOTES = Object.assign(
        window.STUDY_DEEP_NOTES || {},
        window.STUDY_YAZILIM.deepNotes || {}
      );
    }

    // Merge Murat Hoca classroom notebook quizzes, traps & flashcards
    const cn = window.STUDY_CLASS_NOTES;
    if (cn) {
      courses.forEach((c) => {
        const addUnique = (targetArr, additions) => {
          if (!Array.isArray(additions)) return;
          const seen = new Set(targetArr.map((x) => x.id));
          additions.forEach((item) => {
            if (!seen.has(item.id)) {
              targetArr.push(item);
              seen.add(item.id);
            }
          });
        };
        addUnique(c.quizzes, cn.quizzes?.[c.id]);
        addUnique(c.traps, cn.traps?.[c.id]);
        addUnique(c.flashcards, cn.flashcards?.[c.id]);
      });
    }

    // Merge final practice papers (prepend practices/tryIt so they shine at top!)
    const ck = window.STUDY_PROVA;
    if (ck) {
      courses.forEach((c) => {
        const prependUnique = (targetArr, additions) => {
          if (!Array.isArray(additions) || !additions.length) return;
          const seen = new Set(targetArr.map((x) => x.id));
          const fresh = additions.filter((item) => !seen.has(item.id));
          if (fresh.length) targetArr.unshift(...fresh);
        };
        const addUnique = (targetArr, additions) => {
          if (!Array.isArray(additions)) return;
          const seen = new Set(targetArr.map((x) => x.id));
          additions.forEach((item) => {
            if (!seen.has(item.id)) {
              targetArr.push(item);
              seen.add(item.id);
            }
          });
        };
        c.practices = c.practices || [];
        c.tryIt = c.tryIt || [];
        c.quizzes = c.quizzes || [];
        prependUnique(c.practices, ck.practices?.[c.id]);
        prependUnique(c.tryIt, ck.tryIt?.[c.id]);
        addUnique(c.quizzes, ck.quizzes?.[c.id]);
      });
    }
    // Merge critical final drill bank (+151 high-yield questions)
    const cd = window.STUDY_CRITICAL_DRILL;
    if (cd) {
      courses.forEach((c) => {
        const addUnique = (targetArr, additions) => {
          if (!Array.isArray(additions)) return;
          const seen = new Set(targetArr.map((x) => x.id));
          additions.forEach((item) => {
            if (!seen.has(item.id)) {
              targetArr.push(item);
              seen.add(item.id);
            }
          });
        };
        c.quizzes = c.quizzes || [];
        c.traps = c.traps || [];
        c.codeLab = c.codeLab || [];
        c.tryIt = c.tryIt || [];
        addUnique(c.quizzes, cd.quizzes?.[c.id]);
        addUnique(c.traps, cd.traps?.[c.id]);
        addUnique(c.codeLab, cd.codeLab?.[c.id]);
        addUnique(c.tryIt, cd.tryIt?.[c.id]);
      });
    }
  }
  mergeExtraData();

  const COURSE_THEMES = {
    gomulu: { c1: "#f43f5e", c2: "#fb923c", glow: "rgba(244, 63, 94, 0.22)", lang: "Arduino C++ (dnyARDUINO v4)", examIso: "2026-12-29T11:30:00" },
    yazilim: { c1: "#06b6d4", c2: "#3b82f6", glow: "rgba(6, 182, 212, 0.22)", lang: "Test · Sistem & Kurulum", examIso: "2026-12-29T13:30:00" },
    ip2: { c1: "#38bdf8", c2: "#8b7cf6", glow: "rgba(56, 189, 248, 0.2)", lang: "PHP / Laravel / JS", examIso: "2026-12-30T14:00:00" },
    oop1: { c1: "#a855f7", c2: "#ec4899", glow: "rgba(168, 85, 247, 0.22)", lang: "Java 21", examIso: "2026-12-30T15:00:00" },
    vt1: { c1: "#10b981", c2: "#14b8a6", glow: "rgba(16, 185, 129, 0.2)", lang: "MySQL 8.4", examIso: "2026-12-31T11:00:00" },
    py: { c1: "#f59e0b", c2: "#fb923c", glow: "rgba(245, 158, 11, 0.2)", lang: "Python 3", examIso: "2026-12-28T14:30:00" }
  };

  const defaultProgress = () => ({
    theme: "dark",
    soundEnabled: true,
    activeCourseId: "ip2",
    activeMode: "notes",
    notesDepth: "deep",
    finalOnly: false,
    criticalOnly: false,
    wrongOnly: false,
    xp: 0,
    streak: 0,
    readNotes: {},
    personalNotes: {},
    solvedPractice: {},
    trapAnswers: {},
    quizAnswers: {},
    codeLabAnswers: {},
    tryItCode: {},
    tryItResults: {},
    wrongBank: {},
    knownFlash: {},
    simTargets: { gomulu: 75, yazilim: 75, ip2: 75, oop1: 75, vt1: 75, py: 75 },
    userMidterms: { gomulu: 60, yazilim: 60, ip2: 60, oop1: 60, vt1: 60, py: 60 }
  });

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultProgress(), parsed, {
        simTargets: Object.assign(defaultProgress().simTargets, parsed.simTargets || {}),
        userMidterms: Object.assign(defaultProgress().userMidterms, parsed.userMidterms || {})
      });
    } catch {
      return defaultProgress();
    }
  }

  let state = loadProgress();
  let searchQuery = "";
  let selectedWeek = "ALL";
  let flashIndex = 0;
  let flashFlipped = false;
  let flashOrder = null;

  // Pomodoro state
  let pomoDurationMin = 50;
  let pomoRemainingSec = 50 * 60;
  let pomoTimerId = null;

  // Exam Simulator runtime state
  let examSession = null;
  let examTimerId = null;

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota
    }
  }

  function esc(str) {
    const div = document.createElement("div");
    div.textContent = str ?? "";
    return div.innerHTML;
  }

  function getActiveCourse() {
    return courses.find((c) => c.id === state.activeCourseId) || courses[0];
  }

  function matchesSearch(text) {
    if (!searchQuery) return true;
    return String(text || "")
      .toLocaleLowerCase("tr-TR")
      .includes(searchQuery.toLocaleLowerCase("tr-TR"));
  }

  function computeComuGrade(midterm, finalScore) {
    const avg = midterm * 0.4 + finalScore * 0.6;
    if (finalScore < 50) {
      return { avg, letter: "FF", status: "Final barajı (<50) altı!", cls: "fail" };
    }
    if (avg >= 88) return { avg, letter: "AA", status: "Mükemmel (4.00)", cls: "ok" };
    if (avg >= 80) return { avg, letter: "BA", status: "Çok İyi (3.50)", cls: "ok" };
    if (avg >= 73) return { avg, letter: "BB", status: "İyi (3.00)", cls: "ok" };
    if (avg >= 66) return { avg, letter: "CB", status: "Orta Üstü (2.50)", cls: "ok" };
    if (avg >= 60) return { avg, letter: "CC", status: "Net Geçer (2.00)", cls: "ok" };
    if (avg >= 55) return { avg, letter: "DC", status: "Koşullu (1.50)", cls: "warn" };
    if (avg >= 50) return { avg, letter: "DD", status: "Sınırda (1.00)", cls: "warn" };
    return { avg, letter: "FF", status: "Ortalama 50 altı!", cls: "fail" };
  }

  function daysLeftLabel(courseId) {
    const iso = COURSE_THEMES[courseId]?.examIso;
    if (!iso) return "";
    const diffMs = new Date(iso).getTime() - Date.now();
    const days = Math.ceil(diffMs / 86400000);
    if (days > 1) return `${days} gün`;
    if (days === 1) return "Yarın!";
    if (days === 0) return "Bugün!";
    return "Tamamlandı";
  }

  // =========================================================================
  // WEB AUDIO API SOFT SOUND EFFECTS (OFFLINE, ZERO DEPENDENCIES)
  // =========================================================================
  let audioCtx = null;
  function playSfx(type) {
    if (!state.soundEnabled) return;
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;

      const beep = (freq, start, dur, wave = "sine", vol = 0.06) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(vol, start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + dur + 0.02);
      };

      if (type === "correct") {
        beep(587.33, now, 0.13, "triangle", 0.06);
        beep(880, now + 0.07, 0.2, "triangle", 0.065);
      } else if (type === "wrong") {
        beep(210, now, 0.16, "sawtooth", 0.035);
        beep(165, now + 0.08, 0.2, "sawtooth", 0.03);
      } else if (type === "levelup") {
        [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => beep(f, now + i * 0.075, 0.25, "triangle", 0.065));
      } else if (type === "flip") {
        beep(420, now, 0.06, "sine", 0.03);
      }
    } catch {
      // audio optional
    }
  }

  // =========================================================================
  // SINGLE-PASS SAFE SYNTAX HIGHLIGHTER (ZERO PLACEHOLDER BUGS)
  // =========================================================================
  function highlightCode(rawCode) {
    const tokenRegex =
      /(\/\/[^\n]*|--[^\n]*|#(?!include|define)[^\n]*)|('[^'\n]*'|"[^"\n]*"|`[^`\n]*`)|(#include|#define)|\b(public|private|protected|class|interface|abstract|extends|implements|static|final|void|int|long|float|double|bool|boolean|String|Servo|LiquidCrystal|Adafruit_NeoPixel|setup|loop|pinMode|digitalWrite|digitalRead|analogRead|analogWrite|delay|delayMicroseconds|pulseIn|tone|noTone|map|Serial|HIGH|LOW|INPUT|OUTPUT|return|new|try|catch|finally|throw|throws|if|else|for|while|switch|case|break|continue|const|let|var|function|async|await|def|import|from|as|lambda|SELECT|FROM|WHERE|JOIN|LEFT|RIGHT|INNER|OUTER|ON|GROUP|BY|HAVING|ORDER|ASC|DESC|LIMIT|INSERT|INTO|VALUES|UPDATE|SET|DELETE|CREATE|TABLE|VIEW|CONSTRAINT|PRIMARY|FOREIGN|KEY|REFERENCES|CHECK|NOT|NULL|AND|OR|IN|EXISTS|IS|AS|GRANT|REVOKE|TO|CASCADE|DISTINCT|COUNT|SUM|AVG|MIN|MAX|INTERSECT|UNION|EXCEPT|DATE_ADD|INTERVAL|DAY|MONTH|true|false|null|None|True|False)\b|\b(\d+(?:\.\d+)?L?)\b/g;

    let out = "";
    let lastIndex = 0;
    let m;
    while ((m = tokenRegex.exec(rawCode)) !== null) {
      if (m.index > lastIndex) out += esc(rawCode.slice(lastIndex, m.index));
      const cls = m[1] ? "syn-com" : m[2] ? "syn-str" : (m[3] || m[4]) ? "syn-kw" : "syn-num";
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      lastIndex = tokenRegex.lastIndex;
    }
    if (lastIndex < rawCode.length) out += esc(rawCode.slice(lastIndex));
    return out;
  }

  function renderCodeWindow(rawCode, langLabel) {
    if (!rawCode) return "";
    const id = "code_" + Math.random().toString(36).slice(2, 9);
    return `
      <div class="code-window">
        <div class="code-header">
          <div class="code-dots">
            <i></i><i></i><i></i>
            <span class="code-lang">${esc(langLabel)}</span>
          </div>
          <button type="button" class="copy-code-btn" data-copy-target="${id}">Kopyala</button>
        </div>
        <pre class="code-block"><code id="${id}">${highlightCode(rawCode)}</code></pre>
      </div>`;
  }

  // =========================================================================
  // BRYVEIL LIVE STARFIELD + SHOOTING STARS CANVAS
  // =========================================================================
  function initStarfield() {
    const canvas = document.getElementById("starfieldCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let stars = [];
    let shooter = null;
    let mouseX = 0.5;
    let mouseY = 0.5;

    function resize() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      const count = Math.min(115, Math.max(48, Math.floor((w * h) / 15000)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.45 + 0.35,
        depth: Math.random() * 0.8 + 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.018,
        hue: Math.random() > 0.72 ? "#b8adff" : Math.random() > 0.5 ? "#bae6fd" : "#ffffff"
      }));
    }

    function drawStatic() {
      ctx.clearRect(0, 0, w, h);
      stars.forEach((s) => {
        ctx.globalAlpha = 0.45;
        ctx.fillStyle = s.hue;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;
    }

    resize();
    window.addEventListener("resize", resize);

    if (reduced) {
      drawStatic();
      return;
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        mouseX = e.clientX / Math.max(1, w);
        mouseY = e.clientY / Math.max(1, h);
      },
      { passive: true }
    );

    let lastShoot = performance.now();
    function tick(now) {
      if (!document.hidden) {
        ctx.clearRect(0, 0, w, h);
        const px = (mouseX - 0.5) * 18;
        const py = (mouseY - 0.5) * 18;

        for (const s of stars) {
          s.phase += s.speed;
          const alpha = 0.22 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase));
          const sx = (s.x + px * s.depth + w) % w;
          const sy = (s.y + py * s.depth + h) % h;
          ctx.globalAlpha = alpha;
          ctx.fillStyle = s.hue;
          ctx.beginPath();
          ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Occasional subtle shooting star
        if (!shooter && now - lastShoot > 9500 && Math.random() < 0.025) {
          lastShoot = now;
          shooter = {
            x: w * (0.2 + Math.random() * 0.65),
            y: h * (0.05 + Math.random() * 0.25),
            vx: -7 - Math.random() * 4,
            vy: 3.5 + Math.random() * 2.5,
            life: 1
          };
        }
        if (shooter) {
          shooter.x += shooter.vx;
          shooter.y += shooter.vy;
          shooter.life -= 0.028;
          if (shooter.life <= 0) {
            shooter = null;
          } else {
            const grad = ctx.createLinearGradient(
              shooter.x,
              shooter.y,
              shooter.x - shooter.vx * 11,
              shooter.y - shooter.vy * 11
            );
            grad.addColorStop(0, `rgba(255,255,255,${shooter.life * 0.9})`);
            grad.addColorStop(0.5, `rgba(157,143,255,${shooter.life * 0.45})`);
            grad.addColorStop(1, "rgba(157,143,255,0)");
            ctx.globalAlpha = 1;
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            ctx.moveTo(shooter.x, shooter.y);
            ctx.lineTo(shooter.x - shooter.vx * 11, shooter.y - shooter.vy * 11);
            ctx.stroke();
          }
        }
        ctx.globalAlpha = 1;
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // =========================================================================
  // CONFETTI BURST FX
  // =========================================================================
  const fxCanvas = document.getElementById("fxCanvas");
  const fxCtx = fxCanvas.getContext("2d");
  let particles = [];
  let fxAnimating = false;

  function resizeFx() {
    fxCanvas.width = window.innerWidth;
    fxCanvas.height = window.innerHeight;
  }
  resizeFx();
  window.addEventListener("resize", resizeFx);

  function spawnConfetti(x, y, count = 24) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const theme = COURSE_THEMES[state.activeCourseId] || COURSE_THEMES.ip2;
    const palette = [theme.c1, theme.c2, "#10b981", "#f59e0b", "#ffffff"];
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 2.6 + Math.random() * 5.2;
      particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 2.6,
        size: 3.5 + Math.random() * 4.5,
        color: palette[i % palette.length],
        life: 1,
        rot: Math.random() * 6,
        vrot: (Math.random() - 0.5) * 0.28
      });
    }
    if (!fxAnimating) {
      fxAnimating = true;
      requestAnimationFrame(stepFx);
    }
  }

  function stepFx() {
    fxCtx.clearRect(0, 0, fxCanvas.width, fxCanvas.height);
    particles = particles.filter((p) => p.life > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.17;
      p.life -= 0.022;
      p.rot += p.vrot;
      fxCtx.save();
      fxCtx.globalAlpha = Math.max(0, p.life);
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rot);
      fxCtx.fillStyle = p.color;
      fxCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      fxCtx.restore();
    }
    if (particles.length > 0) requestAnimationFrame(stepFx);
    else fxAnimating = false;
  }

  // =========================================================================
  // TOAST, XP & STREAK
  // =========================================================================
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function awardXP(amount, x, y, message) {
    const oldLv = Math.floor(state.xp / 200) + 1;
    state.xp += amount;
    const newLv = Math.floor(state.xp / 200) + 1;
    saveProgress();
    updateHud();
    if (x && y) spawnConfetti(x, y, newLv > oldLv ? 46 : 20);
    if (newLv > oldLv) {
      playSfx("levelup");
      showToast(`🚀 Seviye Atladın! Lv.${newLv} (+${amount} XP)`);
    } else {
      playSfx("correct");
      if (message) showToast(message);
    }
  }

  function updateHud() {
    const lv = Math.floor(state.xp / 200) + 1;
    const pct = Math.round(((state.xp % 200) / 200) * 100);
    document.getElementById("levelBadge").textContent = `Lv.${lv}`;
    document.getElementById("xpText").textContent = `${state.xp} XP`;
    document.getElementById("streakText").textContent = `🔥 ${state.streak}`;
    document.getElementById("xpBarFill").style.width = `${pct}%`;

    const wrongTotal = Object.keys(state.wrongBank || {}).length;
    document.getElementById("wrongCount").textContent = String(wrongTotal);
  }

  // =========================================================================
  // THEME & ACCENT
  // =========================================================================
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggle");
    btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
    const snd = document.getElementById("soundToggle");
    snd.textContent = state.soundEnabled ? "🔊" : "🔇";
    snd.setAttribute("aria-pressed", String(state.soundEnabled));
  }

  function applyCourseAccent(courseId) {
    const t = COURSE_THEMES[courseId] || COURSE_THEMES.ip2;
    const root = document.documentElement.style;
    root.setProperty("--accent-1", t.c1);
    root.setProperty("--accent-2", t.c2);
    root.setProperty("--accent-glow", t.glow);
  }

  // =========================================================================
  // MASTERY & STATS CALCULATIONS
  // =========================================================================
  function getCourseMastery(course) {
    const notesTotal = course.notes.length;
    const notesDone = course.notes.filter((n) => state.readNotes[n.id]).length;

    const quizTotal = course.quizzes.length;
    const quizCorrect = course.quizzes.filter((q) => state.quizAnswers[q.id] === q.ans).length;

    const trapTotal = course.traps.length;
    const trapCorrect = course.traps.filter((t) => state.trapAnswers[t.id] === t.isTrue).length;

    const labTotal = (course.codeLab || []).length;
    const labCorrect = (course.codeLab || []).filter((l) => state.codeLabAnswers[l.id]?.correct).length;

    const tryTotal = (course.tryIt || []).length;
    const tryDone = (course.tryIt || []).filter((t) => state.tryItResults?.[t.id]?.perfect).length;

    const flashTotal = course.flashcards.length;
    const flashDone = course.flashcards.filter((f) => state.knownFlash[f.id]).length;

    const total = notesTotal + quizTotal + trapTotal + labTotal + tryTotal + flashTotal;
    const done = notesDone + quizCorrect + trapCorrect + labCorrect + tryDone + flashDone;
    return {
      pct: total ? Math.round((done / total) * 100) : 0,
      done,
      total,
      notesDone,
      notesTotal,
      quizCorrect,
      quizTotal,
      labCorrect,
      labTotal,
      tryDone,
      tryTotal
    };
  }

  function renderPoolStats() {
    const totals = courses.reduce(
      (acc, c) => {
        acc.notes += c.notes.length;
        acc.quizzes += c.quizzes.length;
        acc.traps += c.traps.length;
        acc.labs += (c.codeLab || []).length;
        acc.flash += c.flashcards.length;
        acc.practice += c.practices.length;
        return acc;
      },
      { notes: 0, quizzes: 0, traps: 0, labs: 0, flash: 0, practice: 0 }
    );
    document.getElementById("poolStats").innerHTML = `
      <div class="pool-chip"><strong>${totals.quizzes}</strong><span>Test Sorusu</span></div>
      <div class="pool-chip"><strong>${totals.traps}</strong><span>Hoca Tuzağı</span></div>
      <div class="pool-chip"><strong>${totals.labs}</strong><span>Kod Labı</span></div>
      <div class="pool-chip"><strong>${totals.flash}</strong><span>Flashcard</span></div>
    `;
  }

  // =========================================================================
  // SIDEBAR: COURSES & LIVE ÇOMÜ GRADE SIMULATOR
  // =========================================================================
  function renderCourseTabs() {
    const nav = document.getElementById("courseTabs");
    nav.innerHTML = courses
      .map((c) => {
        const t = COURSE_THEMES[c.id] || COURSE_THEMES.ip2;
        const m = getCourseMastery(c);
        const active = c.id === state.activeCourseId ? "active" : "";
        return `
          <button type="button" class="course-nav-item ${active}" data-course="${c.id}" style="--c1:${t.c1};--c2:${t.c2}">
            <div class="cn-top">
              <span class="cn-code">${esc(c.code)}</span>
              <span class="cn-days">${esc(daysLeftLabel(c.id))}</span>
            </div>
            <div class="cn-title">${esc(c.shortName)}</div>
            <div class="cn-meta">
              <span>Vize: ${state.userMidterms?.[c.id] ?? c.midterm}</span>
              <span>%${m.pct} (${m.done}/${m.total})</span>
            </div>
            <div class="cn-bar"><span style="width:${m.pct}%"></span></div>
          </button>`;
      })
      .join("");
  }

  function renderGradeSimulator() {
    const c = getActiveCourse();
    const midterm = state.userMidterms?.[c.id] ?? c.midterm;
    const target = state.simTargets[c.id] ?? 75;
    const res = computeComuGrade(midterm, target);

    const midInput = document.getElementById("simMidtermInput");
    if (midInput && Number(midInput.value) !== midterm) midInput.value = String(midterm);
    document.getElementById("simFinalVal").textContent = String(target);
    document.getElementById("simFinalSlider").value = String(target);
    document.getElementById("simAvgVal").textContent = res.avg.toFixed(1);
    document.getElementById("simStatusText").textContent = res.status;

    const badge = document.getElementById("simLetterBadge");
    badge.textContent = res.letter;
    badge.className = `grade-badge ${res.cls}`;
  }

  // =========================================================================
  // HERO BANNER & 8-MODE DOCK
  // =========================================================================
  function renderCourseBanner() {
    const c = getActiveCourse();
    const m = getCourseMastery(c);
    const t = COURSE_THEMES[c.id];
    document.getElementById("courseBanner").innerHTML = `
      <div class="hero-left">
        <div class="hero-kicker">
          <span class="hero-pill accent">${esc(c.code)} · ${c.ects} AKTS</span>
          <span class="hero-pill">📅 ${esc(c.examDate)}</span>
          <span class="hero-pill">💻 ${esc(t.lang)}</span>
        </div>
        <h2>${esc(c.name)}</h2>
        <p class="hero-strategy">${esc(c.strategy)}</p>
        <div class="hero-meta-bar">
          <span class="meta-tag">Vize: <strong>${state.userMidterms?.[c.id] ?? c.midterm}</strong></span>
          <span class="meta-tag">🎯 ${esc(c.targetText)}</span>
          <span class="meta-tag">📚 Konu: ${m.notesDone}/${m.notesTotal}</span>
          <span class="meta-tag">🎯 Test: ${m.quizCorrect}/${m.quizTotal}</span>
          ${m.labTotal > 0 ? `<span class="meta-tag">💻 Lab: ${m.labCorrect}/${m.labTotal}</span>` : ""}
        </div>
        ${
          c.id === "gomulu"
            ? `<div class="arduino-lab-cta-row">
                 <a href="arduino_lab.html" class="arduino-lab-cta">🔌 dnyARDUINO v4 Sanal Lab'ı Aç · Deney 1–18 Canlı Simülatör →</a>
               </div>`
            : c.id === "ip2"
            ? `<div class="arduino-lab-cta-row">
                 <a href="ip2_lab.html" class="arduino-lab-cta">🌐 IP2 (Laravel & Canlı JS) Sanal Lab'ı Aç · Deney 1–16 →</a>
                 <button type="button" class="arduino-lab-cta podcast-hero-cta" data-play-podcast="ip2">🎧 IP2 Sesli Podcast'i Dinle</button>
               </div>`
            : c.id === "oop1"
            ? `<div class="arduino-lab-cta-row">
                 <a href="oop_lab.html" class="arduino-lab-cta">☕ OOP I (Java) Sanal Deney Lab'ı Aç · Deney 1–16 Canlı JVM →</a>
                 <button type="button" class="arduino-lab-cta podcast-hero-cta" data-play-podcast="oop1">🎧 OOP I Sesli Podcast'i Dinle</button>
               </div>`
            : c.id === "vt1"
            ? `<div class="arduino-lab-cta-row">
                 <a href="vt_lab.html" class="arduino-lab-cta">🗄️ VT I (MySQL & 3NF) Sanal Lab'ı Aç · Deney 1–15 Canlı SQL →</a>
               </div>`
            : ""
        }
      </div>
      <div class="hero-right">
        <div class="mastery-ring" style="--pct:${m.pct}">
          <div class="mastery-ring-inner">
            <strong>%${m.pct}</strong>
            <span>Hakimiyet</span>
          </div>
        </div>
      </div>`;
  }

  function isCriticalItem(item) {
    if (!item) return false;
    if (item.isCritical) return true;
    const w = String(item.week || "");
    if (w.includes("⭐") || w.includes("🔥") || w.includes("🏆")) return true;
    if (/Deney\s*(7|8|9|10|11|12)\b/i.test(w)) return true;
    return false;
  }

  function filterItems(list, textFn) {
    const canFilterWrong = state.activeMode === "quiz" || state.activeMode === "traps" || state.activeMode === "codelab";
    const canFilterCritical = canFilterWrong || state.activeMode === "tryit";
    return (list || []).filter((item) => {
      if (state.finalOnly && item.isFinal === false) return false;
      if (state.criticalOnly && canFilterCritical && !isCriticalItem(item)) return false;
      if (state.wrongOnly && canFilterWrong && !state.wrongBank[item.id]) return false;
      if (selectedWeek !== "ALL" && item.week && !item.week.includes(selectedWeek)) return false;
      return matchesSearch(textFn(item));
    });
  }

  function renderModeTabs() {
    const c = getActiveCourse();
    const modes = [
      { id: "notes", label: "📚 Konular", count: c.notes.length, title: "Konu Özeti & Kişisel Ders Notları" }
    ];
    if ((c.practices || []).length > 0) {
      modes.push({ id: "practice", label: "🛠 Uygulama", count: c.practices.length });
    }
    modes.push(
      { id: "traps", label: "⚡ Tuzaklar", count: c.traps.length },
      { id: "quiz", label: "🎯 Test", count: c.quizzes.length }
    );
    if ((c.codeLab || []).length > 0) {
      modes.push({ id: "codelab", label: "💻 Kod Labı", count: c.codeLab.length });
    }
    if ((c.tryIt || []).length > 0) {
      modes.push({ id: "tryit", label: "✍️ Kendin Dene", count: c.tryIt.length, title: "Klasik Sınav Kod Yazma Atölyesi" });
    }
    modes.push(
      { id: "exam", label: "⏱ Sınav", count: "PRO", title: "Gerçek Süreli Sınav Simülatörü" },
      { id: "flashcards", label: "🃏 Kartlar", count: c.flashcards.length },
      { id: "cheatsheet", label: "📌 Atlas", count: (c.cheatSheets || []).length, title: "Sınav Sabahı Kopya Kağıdı Atlası" }
    );
    document.getElementById("modeTabs").innerHTML = modes
      .map(
        (m) => `
        <button type="button" class="mode-tab ${state.activeMode === m.id ? "active" : ""}" data-mode="${m.id}" title="${esc(m.title || m.label)}">
          <span>${m.label}</span>
          <span class="mode-count">${m.count}</span>
        </button>`
      )
      .join("");
  }

  function renderWeekFilterBar(items, subtitle, extraActionHtml = "") {
    const weeks = Array.from(new Set(items.map((x) => x.week).filter(Boolean)));
    const pills = [
      `<button type="button" class="week-pill ${selectedWeek === "ALL" ? "active" : ""}" data-week="ALL">Tümü (${items.length})</button>`,
      ...weeks.map(
        (w) =>
          `<button type="button" class="week-pill ${selectedWeek === w ? "active" : ""}" data-week="${esc(w)}">${esc(w)}</button>`
      )
    ].join("");
    return `
      <div class="section-bar">
        <p>${subtitle}</p>
        <div class="week-pills">${pills}${extraActionHtml}</div>
      </div>`;
  }

  // =========================================================================
  // WORKSPACE MODES RENDERING
  // =========================================================================
  function renderWorkspace() {
    const ws = document.getElementById("workspace");
    const c = getActiveCourse();
    const lang = COURSE_THEMES[c.id]?.lang || "Kod";

    // Stop exam countdown if user switches away from exam mode? Keep running gently in background!
    if (state.activeMode === "notes") return renderNotes(ws, c, lang);
    if (state.activeMode === "practice") return renderPractice(ws, c, lang);
    if (state.activeMode === "traps") return renderTraps(ws, c);
    if (state.activeMode === "quiz") return renderQuiz(ws, c);
    if (state.activeMode === "codelab") return renderCodeLab(ws, c, lang);
    if (state.activeMode === "tryit") return renderTryIt(ws, c, lang);
    if (state.activeMode === "exam") return renderExamSimulator(ws, c);
    if (state.activeMode === "flashcards") return renderFlashcards(ws, c);
    if (state.activeMode === "cheatsheet") return renderCheatSheet(ws, c);
  }

  // 1) NOTES + DEEP ZERO-TO-HERO LECTURES + CLASS HIGHLIGHTS + PERSONAL NOTES
  function renderNotes(ws, c, lang) {
    const deepMap = window.STUDY_DEEP_NOTES || {};
    const classMap = window.STUDY_CLASS_NOTES?.highlights || {};
    const isDeep = state.notesDepth !== "summary";
    const base = c.notes.filter((n) => (!state.finalOnly || n.isFinal !== false));
    const list = filterItems(c.notes, (n) => {
      const d = deepMap[n.id];
      const deepTxt = d
        ? `${d.intro || ""} ${(d.sections || []).map((s) => s.title + " " + s.text + " " + (s.points || []).join(" ")).join(" ")} ${(d.examAngles || []).join(" ")}`
        : "";
      const classTxt = (classMap[n.id] || []).join(" ");
      return `${n.week} ${n.title} ${n.bullets.join(" ")} ${n.trap || ""} ${n.code || ""} ${deepTxt} ${classTxt}`;
    });

    const depthControls = `
      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
        <div class="depth-toggle" role="group" aria-label="Dönem kapsamı">
          <button type="button" class="depth-btn ${!state.finalOnly ? "active" : ""}" data-scope-final="0">📚 Tüm Dönem (H1–14)</button>
          <button type="button" class="depth-btn ${state.finalOnly ? "active" : ""}" data-scope-final="1">🎯 Sadece Final</button>
        </div>
        <div class="depth-toggle" role="group" aria-label="Anlatım derinliği">
          <button type="button" class="depth-btn ${isDeep ? "active" : ""}" data-notes-depth="deep">📖 Detaylı Anlatım</button>
          <button type="button" class="depth-btn ${!isDeep ? "active" : ""}" data-notes-depth="summary">⚡ Hızlı Özet</button>
        </div>
      </div>`;

    // Build clean combined toolbar with week pills + depth toggle
    const weeks = Array.from(new Set(base.map((x) => x.week).filter(Boolean)));
    const weekPills = [
      `<button type="button" class="week-pill ${selectedWeek === "ALL" ? "active" : ""}" data-week="ALL">Tümü (${base.length})</button>`,
      ...weeks.map(
        (w) =>
          `<button type="button" class="week-pill ${selectedWeek === w ? "active" : ""}" data-week="${esc(w)}">${esc(w)}</button>`
      )
    ].join("");

    const toolbar = `
      <div class="section-bar">
        <div style="display:flex;align-items:center;justify-content:space-between;width:100%;gap:10px;flex-wrap:wrap">
          <p>Hocanın sunumlarından sıfırdan anlatımlı <strong>${list.length}</strong> hafta · Her konuya kendi notunu ekleyebilirsin.</p>
          ${depthControls}
        </div>
        <div class="week-pills" style="width:100%">${weekPills}</div>
      </div>`;

    if (!list.length) {
      ws.innerHTML = toolbar + `<div class="empty-state">Bu filtrede konu bulunamadı. Sol menüden "Sadece Final" veya arama kutusunu temizleyebilirsin.</div>`;
      return;
    }

    ws.innerHTML =
      toolbar +
      list
        .map((n) => {
          const isRead = !!state.readNotes[n.id];
          const pNote = state.personalNotes?.[n.id] || "";
          const deep = deepMap[n.id];
          const classHighlights = classMap[n.id] || [];
          const classBoxHtml = classHighlights.length
            ? `<div class="class-notes-box">
                 <div class="class-notes-title">🎓 Derste Hoca Vurguladı (Defter Notların)</div>
                 <ul class="bullet-list">${classHighlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
               </div>`
            : "";

          let bodyHtml = "";
          if (isDeep && deep) {
            bodyHtml = `
              <div class="deep-intro">📖 <strong>Büyük Resim:</strong> ${esc(deep.intro)}</div>
              <div class="deep-sections">
                ${(deep.sections || [])
                  .map(
                    (s) => `
                    <div class="deep-step">
                      <h4>${esc(s.title)}</h4>
                      <p>${esc(s.text)}</p>
                      ${
                        s.points?.length
                          ? `<ul class="bullet-list">${s.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>`
                          : ""
                      }
                    </div>`
                  )
                  .join("")}
              </div>
              ${n.code ? renderCodeWindow(n.code, lang) : ""}
              ${
                deep.codeWalkthrough?.length
                  ? `<div class="code-walkthrough">
                       <div class="code-walkthrough-title">🔍 Kodun Satır Satır Açıklaması</div>
                       <ul class="walkthrough-list">${deep.codeWalkthrough.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>
                     </div>`
                  : ""
              }
              ${
                deep.examAngles?.length
                  ? `<div class="exam-angles-box">
                       <div class="exam-angles-title">🎯 Sınavda Nasıl Çıkar?</div>
                       <ul class="bullet-list">${deep.examAngles.map((a) => `<li>${esc(a)}</li>`).join("")}</ul>
                     </div>`
                  : ""
              }`;
          } else {
            bodyHtml = `
              <ul class="bullet-list">
                ${n.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
              </ul>
              ${n.code ? renderCodeWindow(n.code, lang) : ""}`;
          }

          return `
            <article class="card">
              <div class="card-head">
                <div>
                  <div class="badge-row">
                    <span class="badge ${n.isFinal ? "final" : "midterm"}">${esc(n.week)}</span>
                    <span class="badge">${n.isFinal ? "Final Çekirdeği" : "Vize Temeli"}</span>
                    ${isDeep && deep ? `<span class="badge">${deep.sections.length} Alt Başlık</span>` : ""}
                    ${classHighlights.length ? `<span class="badge class-note">🎓 Ders Notu (${classHighlights.length})</span>` : ""}
                    ${isRead ? '<span class="badge ok">✓ Tamamlandı</span>' : ""}
                  </div>
                  <h3>${esc(n.title)}</h3>
                </div>
                <button type="button" class="check-btn ${isRead ? "done" : ""}" data-toggle-note="${n.id}">
                  ${isRead ? "✓ Anladım" : "○ Anladım Olarak İşaretle (+15 XP)"}
                </button>
              </div>
              ${bodyHtml}
              ${classBoxHtml}
              ${n.trap ? `<div class="trap-callout">⚡ ${esc(n.trap)}</div>` : ""}
              <details class="personal-note-box" ${pNote ? "open" : ""}>
                <summary class="${pNote ? "has-note" : ""}">📝 Kişisel Ders Notum ${pNote ? "(Kayıtlı)" : "(Tıkla ve kendi notunu ekle)"}</summary>
                <textarea class="personal-note-input" data-pnote="${n.id}" placeholder="Hocanın derste söylediği ekstra bir ipucu veya kendine hatırlatma yaz... (Otomatik kaydolur)">${esc(pNote)}</textarea>
              </details>
            </article>`;
        })
        .join("");
  }

  // 2) PRACTICE (WORKED + UNSOLVED)
  function renderPractice(ws, c, lang) {
    const list = filterItems(c.practices, (p) => `${p.week} ${p.title} ${p.workedPrompt} ${p.workedExplain} ${p.unsolvedPrompt}`);
    if (!list.length) {
      ws.innerHTML = `<div class="empty-state">Bu filtrede uygulama çifti bulunamadı.</div>`;
      return;
    }
    ws.innerHTML = list
      .map((p) => {
        const done = !!state.solvedPractice[p.id];
        return `
          <article class="card">
            <div class="card-head">
              <div>
                <div class="badge-row">
                  <span class="badge final">${esc(p.week)}</span>
                  <span class="badge">Çözümlü + Benzeri Sende</span>
                </div>
                <h3>${esc(p.title)}</h3>
              </div>
              <button type="button" class="check-btn ${done ? "done" : ""}" data-toggle-practice="${p.id}">
                ${done ? "✓ Kendim Çözdüm" : "○ Çözdüm (+20 XP)"}
              </button>
            </div>
            <div class="practice-grid">
              <div class="practice-pane">
                <h4>1) Çözümlü Örnek</h4>
                <p style="font-size:0.88rem;color:var(--text-soft)">${esc(p.workedPrompt)}</p>
                ${renderCodeWindow(p.workedCode, lang)}
                <p style="font-size:0.84rem;color:var(--muted);margin-top:9px">💡 ${esc(p.workedExplain)}</p>
              </div>
              <div class="practice-pane unsolved">
                <h4>2) Benzeri Sende!</h4>
                <p style="font-size:0.88rem;color:var(--text-soft)">${esc(p.unsolvedPrompt)}</p>
                ${
                  p.unsolvedHint
                    ? `<details class="reveal-details"><summary>💡 İpucu Göster</summary><div class="reveal-body">${esc(p.unsolvedHint)}</div></details>`
                    : ""
                }
                <details class="reveal-details">
                  <summary>🔓 Çözümü Gör</summary>
                  <div class="reveal-body">${renderCodeWindow(p.unsolvedSolution, lang)}</div>
                </details>
              </div>
            </div>
          </article>`;
      })
      .join("");
  }

  // 3) INSTRUCTOR TRAPS (60 D/Y)
  function renderTraps(ws, c) {
    const base = c.traps.filter((t) => (!state.finalOnly || t.isFinal !== false));
    const list = filterItems(c.traps, (t) => `${t.week} ${t.statement} ${t.reason}`);
    const solved = list.filter((t) => state.trapAnswers[t.id] !== undefined).length;
    const correct = list.filter((t) => state.trapAnswers[t.id] === t.isTrue).length;

    const retryBtn = solved > 0 ? `<button type="button" class="view-retry-btn" data-reset-view="traps">🔁 Bu Görünümü Tekrar Çöz (${solved})</button>` : "";
    const header = renderWeekFilterBar(base, `Hocanın slaytlarındaki birebir "Doğru mu, yanlış mı?" tuzakları · <strong>${correct}/${solved}</strong> doğru (Toplam ${list.length}).`, retryBtn);
    if (!list.length) {
      ws.innerHTML = header + `<div class="empty-state">Bu filtrede tuzak sorusu yok.</div>`;
      return;
    }

    ws.innerHTML =
      header +
      list
        .map((t, idx) => {
          const picked = state.trapAnswers[t.id];
          const answered = picked !== undefined;
          const isOk = picked === t.isTrue;
          return `
            <article class="card">
              <div class="badge-row">
                <span class="badge ${t.isFinal ? "final" : "midterm"}">${esc(t.week)}</span>
                <span class="badge">Tuzak #${idx + 1}</span>
                ${isCriticalItem(t) ? '<span class="badge final">🔥 Kritik</span>' : ""}
                ${t.fromClass ? '<span class="badge class-note">🎓 Ders Notu</span>' : ""}
                ${answered ? `<span class="badge ${isOk ? "ok" : "warn"}">${isOk ? "✓ Doğru Bildin" : "✗ Tuzağa Düştün"}</span>` : ""}
              </div>
              <p class="trap-statement">“${esc(t.statement)}”</p>
              <div class="trap-actions">
                <button type="button" class="choice-btn ${answered && picked === true ? (t.isTrue ? "correct" : "wrong") : ""}" data-trap="${t.id}" data-val="true">✓ DOĞRU</button>
                <button type="button" class="choice-btn ${answered && picked === false ? (!t.isTrue ? "correct" : "wrong") : ""}" data-trap="${t.id}" data-val="false">✗ YANLIŞ</button>
              </div>
              ${
                answered
                  ? `<div class="feedback-box ${isOk ? "ok" : "bad"}"><strong>${isOk ? "Aferin!" : "Dikkat!"}</strong> ${esc(t.reason)}</div>`
                  : ""
              }
            </article>`;
        })
        .join("");
  }

  // 4) MULTIPLE CHOICE QUIZ (106 QUESTIONS)
  function renderQuiz(ws, c) {
    const base = c.quizzes.filter((q) => (!state.finalOnly || q.isFinal !== false));
    const list = filterItems(c.quizzes, (q) => `${q.week} ${q.q} ${q.opts.join(" ")} ${q.exp}`);
    const answeredCount = list.filter((q) => state.quizAnswers[q.id] !== undefined).length;
    const correctCount = list.filter((q) => state.quizAnswers[q.id] === q.ans).length;

    const retryBtn = answeredCount > 0 ? `<button type="button" class="view-retry-btn" data-reset-view="quiz">🔁 Bu Görünümü Tekrar Çöz (${answeredCount})</button>` : "";
    const header = renderWeekFilterBar(base, `Bu derste filtrelenmiş <strong>${list.length}</strong> çoktan seçmeli soru · Çözülen: <strong>${answeredCount}</strong> · Doğru: <strong>${correctCount}</strong>`, retryBtn);
    if (!list.length) {
      ws.innerHTML = header + `<div class="empty-state">Bu filtrede soru bulunamadı. Sol panelden "Sadece Final", "Sadece Kritik Final" veya "Sadece Yanlışlarım" filtresini kapatabilirsin.</div>`;
      return;
    }

    const letters = ["A", "B", "C", "D", "E"];
    ws.innerHTML =
      header +
      list
        .map((q, idx) => {
          const picked = state.quizAnswers[q.id];
          const answered = picked !== undefined;
          const isOk = picked === q.ans;
          return `
            <article class="card">
              <div class="badge-row">
                <span class="badge ${q.isFinal ? "final" : "midterm"}">${esc(q.week)}</span>
                <span class="badge">Soru ${idx + 1} / ${list.length}</span>
                ${isCriticalItem(q) ? '<span class="badge final">🔥 Kritik</span>' : ""}
                ${q.fromClass ? '<span class="badge class-note">🎓 Ders Notu</span>' : ""}
                ${state.wrongBank[q.id] ? '<span class="badge warn">⚠️ Yanlışlarım</span>' : ""}
              </div>
              <p class="quiz-question">${esc(q.q)}</p>
              <div class="quiz-options">
                ${q.opts
                  .map((opt, i) => {
                    let cls = "";
                    if (answered) {
                      if (i === q.ans) cls = "correct";
                      else if (i === picked) cls = "wrong";
                    }
                    return `
                      <button type="button" class="quiz-opt ${cls}" data-quiz="${q.id}" data-opt="${i}">
                        <span class="opt-letter">${letters[i]}</span>
                        <span>${esc(opt)}</span>
                      </button>`;
                  })
                  .join("")}
              </div>
              ${
                answered
                  ? `<div class="feedback-box ${isOk ? "ok" : "bad"}"><strong>${isOk ? "✓ Doğru!" : "✗ Yanlış — Doğru şık " + letters[q.ans] + ":"}</strong> ${esc(q.exp)}</div>`
                  : ""
              }
            </article>`;
        })
        .join("");
  }

  // 5) NEW MODE: INTERACTIVE CODE & OUTPUT LAB (24 CHALLENGES)
  function renderCodeLab(ws, c, lang) {
    const list = filterItems(c.codeLab || [], (l) => `${l.week} ${l.type} ${l.prompt} ${l.code} ${l.explain}`);
    const solvedCount = list.filter((l) => state.codeLabAnswers[l.id]?.correct).length;

    const solvedAny = list.filter((l) => state.codeLabAnswers[l.id] !== undefined).length;
    const retryBtn = solvedAny > 0 ? `<button type="button" class="view-retry-btn" data-reset-view="codelab">🔁 Bu Görünümü Tekrar Çöz (${solvedAny})</button>` : "";
    const header = `
      <div class="section-bar">
        <p>💻 <strong>Kod & Çıktı Labı:</strong> Boşluk doldur, çıktı tahmin et veya MySQL hata kodunu yaz! Çözülen: <strong>${solvedCount}/${list.length}</strong> (+25 XP/görev)</p>
        ${retryBtn}
      </div>`;

    if (!list.length) {
      ws.innerHTML = header + `<div class="empty-state">Bu filtrede Kod Labı görevi bulunamadı.</div>`;
      return;
    }

    ws.innerHTML =
      header +
      list
        .map((l, idx) => {
          const rec = state.codeLabAnswers[l.id];
          const isOk = rec?.correct;
          return `
            <article class="lab-card" data-lab-card="${l.id}">
              <div class="card-head">
                <div>
                  <div class="badge-row">
                    <span class="badge final">${esc(l.week)}</span>
                    <span class="badge">${esc(l.type)}</span>
                    <span class="badge">Görev #${idx + 1}</span>
                    ${isCriticalItem(l) ? '<span class="badge final">🔥 Kritik</span>' : ""}
                    ${isOk ? '<span class="badge ok">✓ Çözüldü (+25 XP)</span>' : ""}
                  </div>
                  <h3>${esc(l.prompt)}</h3>
                </div>
              </div>
              ${renderCodeWindow(l.code, lang)}
              <div class="lab-input-row">
                <input
                  type="text"
                  class="lab-input"
                  id="labInput_${l.id}"
                  data-lab-input="${l.id}"
                  value="${esc(rec?.input || "")}"
                  placeholder="${esc(l.placeholder || "Cevabını yaz ve Enter'a bas...")}"
                  autocomplete="off"
                  spellcheck="false"
                />
                <button type="button" class="btn-primary" data-lab-check="${l.id}">Kontrol Et</button>
                <button type="button" class="btn-secondary" data-lab-hint="${l.id}">💡 İpucu</button>
                <button type="button" class="btn-secondary" data-lab-reveal="${l.id}">👁 Cevabı Gör</button>
              </div>
              <div class="lab-hint-box" id="labHint_${l.id}" style="display:none">💡 ${esc(l.hint)}</div>
              ${
                rec
                  ? `<div class="feedback-box ${isOk ? "ok" : "bad"}">
                       <strong>${isOk ? "✓ Harika, tam isabet!" : rec.revealed ? "👁 Doğru cevap: " + esc(l.answers[0]) : "✗ Tekrar dene!"}</strong>
                       ${isOk || rec.revealed ? " " + esc(l.explain) : " İpucu düğmesine bakıp tekrar deneyebilirsin."}
                     </div>`
                  : ""
              }
            </article>`;
        })
        .join("");
  }

  // 5B) NEW MODE: TRY IT YOURSELF — CLASSIC EXAM CODE WORKSHOP (IP2, OOP I, VT I)
  function renderTryIt(ws, c, lang) {
    const rawList = c.tryIt || [];
    if (!rawList.length) {
      ws.innerHTML = `<div class="empty-state">Bu dersin finali çoktan seçmeli (test) olacağı için <strong>Kendin Dene</strong> klasik kod atölyesi kapalıdır. <strong>Test</strong> veya <strong>Sınav</strong> modundan devam edebilirsin!</div>`;
      return;
    }

    const list = filterItems(rawList, (t) => `${t.week} ${t.title} ${t.scenario} ${t.requirements.join(" ")} ${t.context || ""}`);
    const solvedCount = rawList.filter((t) => state.tryItResults?.[t.id]?.perfect).length;
    const header = renderWeekFilterBar(
      rawList,
      `✍️ <strong>Kendin Dene (Klasik Sınav Atölyesi):</strong> Sunumlardaki ödevlere paralel ama özgün senaryolar! Kodunu sıfırdan yaz, otomatik rubrikle anında kontrol et · Tamamlanan: <strong>${solvedCount}/${rawList.length}</strong> (+35 XP)`
    );

    if (!list.length) {
      ws.innerHTML = header + `<div class="empty-state">Bu filtrede klasik görev bulunamadı.</div>`;
      return;
    }

    const labBanner =
      c.id === "gomulu"
        ? `<div class="arduino-lab-banner">
             <div>
               <strong>🔌 Sanal dnyARDUINO v4 Deney Laboratuvarı (Deney 1 → Deney 12)</strong>
               <p>Föydeki 12 deneyin tamamını sırayla kodlayıp canlı sanal kartta (LED, dnyBOT RGB, 4 Buton, LDR, POT, Servo, DHT11, HC-SR04, Buzzer, 16×2 LCD ve Seri Monitör) gerçek zamanlı çalıştır!</p>
             </div>
             <a href="arduino_lab.html" class="arduino-lab-cta">▶ Sanal Lab'ı Başlat</a>
           </div>`
        : c.id === "ip2"
        ? `<div class="arduino-lab-banner">
             <div>
               <strong>🌐 İnternet Programcılığı II (Laravel & Canlı JS/DOM) Sanal Lab (Deney 1 → Deney 11)</strong>
               <p>kapsamlı final provasındaki 40p M:N Pivot + 60p Canlı JS Sayacı dahil 6 Laravel + 4 tıklanabilir canlı JS/DOM deneyini sıfır HTML yazmadan 20 ek görevle çöz!</p>
             </div>
             <a href="ip2_lab.html" class="arduino-lab-cta">▶ IP2 Sanal Lab'ı Başlat</a>
           </div>`
        : c.id === "oop1"
        ? `<div class="arduino-lab-banner">
             <div>
               <strong>☕ OOP I (Java) Sanal Deney Laboratuvarı (Deney 1 → Deney 11)</strong>
               <p>Murat Sarı'nın sınavda sorduğu kritik konuları (Tipler, Switch, Paralel Dizi, Sınıf/Kurucu, Kalıtım, ★ Dinamik Bağlama, Polymorphism, Cast/instanceof, Interface Odeme, Observer + Exception Final Provası ve 🔥 Overloading + Abstract/Interface) canlı JVM + Stack/Heap görselleştiricisi ve 22 ek görevle kodla!</p>
             </div>
             <a href="oop_lab.html" class="arduino-lab-cta">▶ Java Sanal Lab'ı Başlat</a>
           </div>`
        : c.id === "vt1"
        ? `<div class="arduino-lab-banner">
             <div>
               <strong>🗄️ Veri Tabanı I (MySQL & 1NF→2NF→3NF) Sanal Laboratuvarı (Deney 1 → Deney 10)</strong>
               <p>Gerçek örnek tablolar üzerinde çalışan canlı SQL motoru, yürütme sırası izleyici ve Murat Sarı'nın 20p CASE WHEN, 20p HAVING, 20p LEFT JOIN (0 sipariş) ve 30p 3NF normalizasyon deneylerini 20 ek görevle çöz!</p>
             </div>
             <a href="vt_lab.html" class="arduino-lab-cta">▶ SQL Sanal Lab'ı Başlat</a>
           </div>`
        : "";

    ws.innerHTML =
      labBanner +
      header +
      list
        .map((t, idx) => {
          const codeVal = state.tryItCode?.[t.id] !== undefined ? state.tryItCode[t.id] : (t.starter || "");
          const res = state.tryItResults?.[t.id];
          const lineCount = codeVal.split("\n").length;

          const rubricHtml = res
            ? `
              <div class="rubric-box ${res.perfect ? "perfect" : ""}">
                <div class="rubric-head">
                  <span>${res.perfect ? "🏆 Tam Puan! Tüm sınav kriterleri sağlandı." : `📊 Rubrik Sonucu: ${res.passed}/${res.total} kriter tuttu`}</span>
                  <span class="badge ${res.perfect ? "ok" : "warn"}">${res.passed}/${res.total}</span>
                </div>
                <ul class="rubric-list">
                  ${res.details
                    .map(
                      (d) => `
                      <li class="rubric-item ${d.ok ? "pass" : "miss"}">
                        <span>${d.ok ? "✓" : "✗"}</span>
                        <span>${esc(d.label)}</span>
                      </li>`
                    )
                    .join("")}
                </ul>
              </div>`
            : "";

          return `
            <article class="try-card" data-try-card="${t.id}">
              <div class="card-head">
                <div>
                  <div class="badge-row">
                    <span class="badge final">${esc(t.week)}</span>
                    <span class="badge">${esc(t.difficulty)}</span>
                    <span class="badge warn">${esc(t.points)}</span>
                    <span class="badge">Görev #${idx + 1}</span>
                    ${res?.perfect ? '<span class="badge ok">✓ Tam Puan (+35 XP)</span>' : ""}
                  </div>
                  <h3>${esc(t.title)}</h3>
                </div>
              </div>

              <p class="try-scenario">${esc(t.scenario)}</p>
              ${t.context ? `<div class="try-context">${esc(t.context)}</div>` : ""}

              <ol class="try-reqs">
                ${t.requirements.map((r) => `<li>${esc(r)}</li>`).join("")}
              </ol>

              <div class="try-editor-wrap">
                <div class="code-header">
                  <div class="code-dots">
                    <i></i><i></i><i></i>
                    <span class="code-lang">${esc(lang)} · Editör (<span id="tryLines_${t.id}">${lineCount}</span> satır · Tab destekli)</span>
                  </div>
                  <button type="button" class="copy-code-btn" data-try-reset="${t.id}">↺ Şablona Sıfırla</button>
                </div>
                <textarea
                  class="try-editor"
                  id="tryEditor_${t.id}"
                  data-try-editor="${t.id}"
                  spellcheck="false"
                  autocomplete="off"
                >${esc(codeVal)}</textarea>
              </div>

              <div class="try-actions">
                <button type="button" class="btn-primary" data-try-check="${t.id}">▶ Kodumu Kontrol Et</button>
                <button type="button" class="btn-secondary" data-try-hint="${t.id}">💡 İpucu</button>
                <button type="button" class="btn-secondary" data-try-sol="${t.id}">🔓 Örnek Çözümü Gör</button>
              </div>

              <div class="lab-hint-box" id="tryHint_${t.id}" style="display:none">💡 ${esc(t.hint)}</div>
              ${rubricHtml}
              <div id="trySol_${t.id}" style="display:none;margin-top:12px">
                <div style="font-size:0.8rem;font-weight:700;color:var(--accent-1);margin-bottom:4px">📋 Örnek Tam Çözüm (Kendi kodunla karşılaştır):</div>
                ${renderCodeWindow(t.solution, lang + " · Referans Çözüm")}
              </div>
            </article>`;
        })
        .join("");
  }

  // 6) NEW MODE: REAL TIMED EXAM SIMULATOR + ÇOMÜ GRADE REPORT
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startExam(kind) {
    const c = getActiveCourse();
    let pool = [];
    let title = "";
    let durationSec = 15 * 60;
    let simCourse = c;

    if (kind === "course") {
      pool = shuffle(c.quizzes).slice(0, 15).map((q) => ({ ...q, courseName: c.shortName, courseId: c.id }));
      title = `${c.name} — Final Provası`;
      durationSec = 15 * 60;
    } else if (kind === "critical") {
      const crit = shuffle(c.quizzes.filter(isCriticalItem));
      const extras = shuffle(c.quizzes.filter((q) => !isCriticalItem(q) && q.isFinal !== false));
      pool = [...crit, ...extras].slice(0, 20).map((q) => ({ ...q, courseName: c.shortName, courseId: c.id }));
      title = `${c.name} — Kritik Final Kampı`;
      durationSec = 20 * 60;
    } else if (kind === "marathon") {
      const perCourse = Math.max(4, Math.floor(20 / courses.length));
      courses.forEach((cr) => {
        shuffle(cr.quizzes)
          .slice(0, perCourse)
          .forEach((q) => pool.push({ ...q, courseName: cr.shortName, courseId: cr.id }));
      });
      pool = shuffle(pool);
      title = `${courses.length} Ders Karma Final Maratonu`;
      durationSec = pool.length * 60;
      simCourse = null;
    } else if (kind === "wrong") {
      courses.forEach((cr) => {
        cr.quizzes
          .filter((q) => state.wrongBank[q.id])
          .forEach((q) => pool.push({ ...q, courseName: cr.shortName, courseId: cr.id }));
      });
      pool = shuffle(pool);
      if (!pool.length) {
        showToast("🎉 Yanlışlarım havuzunda hiç test sorusu yok!");
        return;
      }
      title = "Yanlışlarım Kurtarma Sınavı";
      durationSec = Math.max(5, pool.length) * 60;
      simCourse = null;
    }

    clearInterval(examTimerId);
    examSession = {
      kind,
      title,
      simCourse,
      questions: pool,
      answers: {},
      index: 0,
      remainingSec: durationSec,
      totalSec: durationSec,
      finished: false
    };

    examTimerId = setInterval(() => {
      if (!examSession || examSession.finished) {
        clearInterval(examTimerId);
        return;
      }
      examSession.remainingSec--;
      const timerEl = document.getElementById("examTimerEl");
      if (timerEl) {
        timerEl.textContent = formatSec(examSession.remainingSec);
        if (examSession.remainingSec <= 120) timerEl.classList.add("urgent");
      }
      if (examSession.remainingSec <= 0) {
        finishExam();
      }
    }, 1000);

    renderWorkspace();
  }

  function finishExam() {
    if (!examSession || examSession.finished) return;
    examSession.finished = true;
    clearInterval(examTimerId);

    let correct = 0;
    examSession.questions.forEach((q) => {
      const picked = examSession.answers[q.id];
      if (picked === q.ans) {
        correct++;
        delete state.wrongBank[q.id];
      } else {
        state.wrongBank[q.id] = true;
      }
    });

    const score = Math.round((correct / Math.max(1, examSession.questions.length)) * 100);
    const earnedXp = correct * 15 + (score >= 70 ? 50 : 15);
    awardXP(earnedXp, window.innerWidth / 2, window.innerHeight / 3, `🏁 Sınav tamamlandı! Puan: ${score} (+${earnedXp} XP)`);
    renderCourseTabs();
    renderCourseBanner();
    renderWorkspace();
  }

  function formatSec(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function renderExamSimulator(ws, c) {
    if (!examSession) {
      const wrongQuizCount = courses.reduce((sum, cr) => sum + cr.quizzes.filter((q) => state.wrongBank[q.id]).length, 0);
      ws.innerHTML = `
        <div class="section-bar">
          <p>⏱ <strong>Gerçek Sınav Simülatörü:</strong> Süreli deneme çöz, sonunda ÇOMÜ (%40 Vize + %60 Final, 50 barajlı) harf notunu anında gör!</p>
        </div>
        <div class="exam-launcher">
          <div class="exam-mode-card">
            <div>
              <span class="badge final">ÖNERİLEN</span>
              <h3 style="margin-top:8px">${esc(c.shortName)} Final Provası</h3>
              <p style="margin-top:6px">Seçili dersten rastgele <strong>15 soru</strong> · <strong>15 dakika</strong>. Sonunda vize notun (${c.midterm}) ile ÇOMÜ harf notunu hesaplar.</p>
            </div>
            <button type="button" class="btn-primary" data-exam-start="course">▶ Sınava Başla</button>
          </div>
          <div class="exam-mode-card">
            <div>
              <span class="badge final">🔥 KRİTİK KAMP</span>
              <h3 style="margin-top:8px">${esc(c.shortName)} Kritik Final Kampı</h3>
              <p style="margin-top:6px">En yüksek puanlı kritik havuzdan (${c.quizzes.filter(isCriticalItem).length} soru) <strong>20 soru</strong> · <strong>20 dakika</strong> yoğun tekrar!</p>
            </div>
            <button type="button" class="btn-primary" data-exam-start="critical">🔥 Kampı Başlat</button>
          </div>
          <div class="exam-mode-card">
            <div>
              <span class="badge">KARMA MARATON</span>
              <h3 style="margin-top:8px">${courses.length} Ders Karma Final Maratonu</h3>
              <p style="margin-top:6px">Tüm ${courses.length} dersten 4'er soru · Toplam <strong>${courses.length * 4} soru</strong> · <strong>${courses.length * 4} dakika</strong>. Gerçek final haftası kondisyonu!</p>
            </div>
            <button type="button" class="btn-primary" data-exam-start="marathon">🚀 Maratonu Başlat</button>
          </div>
          <div class="exam-mode-card">
            <div>
              <span class="badge warn">KURTARMA</span>
              <h3 style="margin-top:8px">Sadece Yanlışlarım Sınavı</h3>
              <p style="margin-top:6px">Daha önce yanlış yaptığın <strong>${wrongQuizCount} test sorusu</strong> üzerinden hedef odaklı kurtarma provası.</p>
            </div>
            <button type="button" class="btn-secondary" data-exam-start="wrong">⚠️ Yanlışları Temizle</button>
          </div>
        </div>`;
      return;
    }

    if (examSession.finished) {
      const total = examSession.questions.length;
      const correct = examSession.questions.filter((q) => examSession.answers[q.id] === q.ans).length;
      const score = Math.round((correct / Math.max(1, total)) * 100);
      const elapsed = formatSec(examSession.totalSec - examSession.remainingSec);

      let comuHtml = "";
      if (examSession.simCourse) {
        const g = computeComuGrade(examSession.simCourse.midterm, score);
        comuHtml = `
          <div style="text-align:right">
            <span class="grade-badge ${g.cls}" style="font-size:1.2rem;padding:7px 16px">${g.letter}</span>
            <p style="font-size:0.84rem;margin-top:8px;color:var(--text-soft)">
              Vize ${examSession.simCourse.midterm} (%40) + Final ${score} (%60) = <strong>${g.avg.toFixed(1)}</strong> · ${g.status}
            </p>
          </div>`;
      }

      const letters = ["A", "B", "C", "D", "E"];
      const reviewCards = examSession.questions
        .map((q, idx) => {
          const picked = examSession.answers[q.id];
          const isOk = picked === q.ans;
          return `
            <article class="card">
              <div class="badge-row">
                <span class="badge">${esc(q.courseName)} · ${esc(q.week)}</span>
                <span class="badge ${isOk ? "ok" : "warn"}">${isOk ? "✓ Doğru" : picked === undefined ? "○ Boş" : "✗ Yanlış"}</span>
              </div>
              <p class="quiz-question">${idx + 1}. ${esc(q.q)}</p>
              <p style="font-size:0.86rem;color:var(--text-soft)">
                Senin cevabın: <strong>${picked === undefined ? "Boş" : letters[picked] + ") " + esc(q.opts[picked])}</strong>
                ${!isOk ? `<br>Doğru cevap: <strong style="color:var(--green)">${letters[q.ans]}) ${esc(q.opts[q.ans])}</strong>` : ""}
              </p>
              <div class="feedback-box ${isOk ? "ok" : "bad"}">${esc(q.exp)}</div>
            </article>`;
        })
        .join("");

      ws.innerHTML = `
        <div class="exam-result-hero">
          <div>
            <span class="badge final">SINAV SONUCU</span>
            <h2 style="margin-top:6px">${esc(examSession.title)}</h2>
            <div class="exam-score-big" style="margin-top:8px">${score} <span style="font-size:1rem;color:var(--muted)">/ 100</span></div>
            <p style="color:var(--text-soft);margin-top:6px">Doğru: <strong>${correct}/${total}</strong> · Süre: <strong>${elapsed}</strong></p>
          </div>
          ${comuHtml}
          <div style="width:100%;display:flex;gap:10px;flex-wrap:wrap">
            <button type="button" class="btn-primary" data-exam-reset="1">🔄 Yeni Sınav Başlat</button>
            <button type="button" class="btn-secondary" data-mode="notes">📚 Konu Tekrarına Dön</button>
          </div>
        </div>
        ${reviewCards}`;
      return;
    }

    // Active exam view
    const q = examSession.questions[examSession.index];
    const answeredTotal = Object.keys(examSession.answers).length;
    const letters = ["A", "B", "C", "D", "E"];

    ws.innerHTML = `
      <div class="exam-panel">
        <div class="exam-hud">
          <div>
            <strong>${esc(examSession.title)}</strong>
            <div style="font-size:0.78rem;color:var(--muted)">Soru ${examSession.index + 1} / ${examSession.questions.length} · İşaretlenen: ${answeredTotal}</div>
          </div>
          <div style="display:flex;align-items:center;gap:12px">
            <span class="exam-timer ${examSession.remainingSec <= 120 ? "urgent" : ""}" id="examTimerEl">${formatSec(examSession.remainingSec)}</span>
            <button type="button" class="btn-primary" data-exam-finish="1">✓ Sınavı Bitir</button>
            <button type="button" class="btn-secondary" data-exam-reset="1">İptal</button>
          </div>
        </div>

        <div class="exam-nav-pills">
          ${examSession.questions
            .map((item, idx) => {
              const cls = idx === examSession.index ? "current" : examSession.answers[item.id] !== undefined ? "answered" : "";
              return `<button type="button" class="exam-q-pill ${cls}" data-exam-jump="${idx}">${idx + 1}</button>`;
            })
            .join("")}
        </div>

        <div class="badge-row">
          <span class="badge final">${esc(q.courseName)}</span>
          <span class="badge">${esc(q.week)}</span>
        </div>
        <p class="quiz-question" style="font-size:1.06rem">${examSession.index + 1}. ${esc(q.q)}</p>

        <div class="quiz-options">
          ${q.opts
            .map((opt, i) => {
              const selected = examSession.answers[q.id] === i ? "correct" : "";
              return `
                <button type="button" class="quiz-opt ${selected}" data-exam-ans="${q.id}" data-opt="${i}">
                  <span class="opt-letter">${letters[i]}</span>
                  <span>${esc(opt)}</span>
                </button>`;
            })
            .join("")}
        </div>

        <div style="display:flex;justify-content:space-between;margin-top:18px;gap:10px">
          <button type="button" class="btn-secondary" data-exam-step="-1" ${examSession.index === 0 ? "disabled" : ""}>← Önceki</button>
          ${
            examSession.index < examSession.questions.length - 1
              ? `<button type="button" class="btn-primary" data-exam-step="1">Sonraki →</button>`
              : `<button type="button" class="btn-primary" data-exam-finish="1">🏁 Sınavı Tamamla & Notumu Gör</button>`
          }
        </div>
      </div>`;
  }

  // 7) 3D FLASHCARDS (62 CARDS)
  function getActiveFlashList(c) {
    let list = filterItems(c.flashcards, (f) => `${f.week} ${f.front} ${f.back}`);
    if (flashOrder && flashOrder.courseId === c.id) {
      const byId = new Map(list.map((f) => [f.id, f]));
      const ordered = flashOrder.ids.map((id) => byId.get(id)).filter(Boolean);
      if (ordered.length === list.length) return ordered;
    }
    return list;
  }

  function renderFlashcards(ws, c) {
    const list = getActiveFlashList(c);
    if (!list.length) {
      ws.innerHTML = `<div class="empty-state">Bu filtrede flashcard yok.</div>`;
      return;
    }
    if (flashIndex >= list.length) flashIndex = 0;
    if (flashIndex < 0) flashIndex = list.length - 1;
    const card = list[flashIndex];
    const known = !!state.knownFlash[card.id];
    const knownCount = list.filter((f) => state.knownFlash[f.id]).length;

    ws.innerHTML = `
      <div class="section-bar">
        <p>🃏 Kart <strong>${flashIndex + 1} / ${list.length}</strong> · Öğrenilen: <strong>${knownCount}/${list.length}</strong> · <kbd style="font-size:0.75rem">Space</kbd> çevir · <kbd style="font-size:0.75rem">←</kbd><kbd style="font-size:0.75rem">→</kbd> geç</p>
        <button type="button" class="btn-secondary" data-flash-shuffle="1">🔀 Kartları Karıştır</button>
      </div>
      <div class="flash-stage">
        <div class="flashcard-3d ${flashFlipped ? "flipped" : ""}" id="flashCardBox">
          <div class="flashcard-inner">
            <div class="flash-face flash-front">
              <div class="badge-row">
                <span class="badge final">${esc(card.week)}</span>
                <span class="badge">SORU / KAVRAM</span>
                ${card.fromClass ? '<span class="badge class-note">🎓 Ders Notu</span>' : ""}
                ${known ? '<span class="badge ok">✓ Biliyorum</span>' : ""}
              </div>
              <div class="flash-content">${esc(card.front)}</div>
              <div style="font-size:0.78rem;color:var(--muted)">Cevabı görmek için karta tıkla veya Space'e bas ↻</div>
            </div>
            <div class="flash-face flash-back">
              <div class="badge-row">
                <span class="badge ok">CEVAP</span>
                <span class="badge">${esc(card.week)}</span>
              </div>
              <div class="flash-content">${esc(card.back)}</div>
              <div style="font-size:0.78rem;color:var(--muted)">Ön yüze dönmek için tıkla ↻</div>
            </div>
          </div>
        </div>
        <div class="flash-controls">
          <button type="button" class="btn-secondary" data-flash-nav="-1">← Önceki</button>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn-secondary" data-flash-known="${card.id}" data-val="0">🔁 Tekrar Et</button>
            <button type="button" class="btn-primary" data-flash-known="${card.id}" data-val="1">${known ? "✓ Öğrenildi" : "✓ Biliyorum (+10 XP)"}</button>
          </div>
          <button type="button" class="btn-secondary" data-flash-nav="1">Sonraki →</button>
        </div>
      </div>`;
  }

  // 8) NEW MODE: CHEAT SHEET ATLAS
  function renderCheatSheet(ws, c) {
    const sheets = (c.cheatSheets || []).map((s) => ({
      title: s.title,
      rows: s.rows.filter((r) => matchesSearch(s.title + " " + r[0] + " " + r[1]))
    })).filter((s) => s.rows.length > 0);

    const header = `
      <div class="section-bar">
        <p>📌 <strong>Sınav Sabahı Kopya Kağıdı Atlası:</strong> Hata kodları, yürütme sıraları ve kritik kıyaslar tek bakışta. Üst arama kutusundan anında filtreleyebilirsin.</p>
      </div>`;

    if (!sheets.length) {
      ws.innerHTML = header + `<div class="empty-state">Aramanla eşleşen kopya kağıdı satırı bulunamadı.</div>`;
      return;
    }

    ws.innerHTML =
      header +
      sheets
        .map(
          (s) => `
          <article class="sheet-card">
            <div class="badge-row"><span class="badge final">${esc(c.code)}</span><span class="badge">Hızlı Referans</span></div>
            <h3 style="margin-top:7px">${esc(s.title)}</h3>
            <table class="sheet-table">
              <tbody>
                ${s.rows
                  .map(
                    (r) => `
                    <tr>
                      <td>${esc(r[0])}</td>
                      <td>${esc(r[1])}</td>
                    </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </article>`
        )
        .join("");
  }

  // =========================================================================
  // FULL RENDER & POMODORO
  // =========================================================================
  function renderAll() {
    applyTheme();
    applyCourseAccent(state.activeCourseId);
    updateHud();
    renderCourseTabs();
    renderGradeSimulator();
    renderPoolStats();
    renderCourseBanner();
    renderModeTabs();
    renderWorkspace();

    const fo = document.getElementById("finalOnlyToggle");
    fo.classList.toggle("active", state.finalOnly);
    fo.setAttribute("aria-pressed", String(state.finalOnly));

    const co = document.getElementById("criticalOnlyToggle");
    if (co) {
      co.classList.toggle("active", state.criticalOnly);
      co.setAttribute("aria-pressed", String(state.criticalOnly));
    }

    const wo = document.getElementById("wrongOnlyToggle");
    wo.classList.toggle("active", state.wrongOnly);
    wo.setAttribute("aria-pressed", String(state.wrongOnly));
  }

  function updatePomoUI() {
    document.getElementById("pomoDisplay").textContent = formatSec(pomoRemainingSec);
    document.getElementById("pomoToggleBtn").textContent = pomoTimerId ? "⏸" : "▶";
    document.getElementById("pomoModeBtn").textContent = `${pomoDurationMin}d`;
  }

  // =========================================================================
  // EVENT DELEGATION & INTERACTIONS
  // =========================================================================

  // Mouse-tracking radial spotlight on cards
  document.addEventListener(
    "pointermove",
    (e) => {
      const card = e.target.closest?.(".card, .lab-card, .try-card, .sheet-card, .course-nav-item");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    },
    { passive: true }
  );

  // Course switch
  document.getElementById("courseTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-course]");
    if (!btn) return;
    state.activeCourseId = btn.dataset.course;
    const nextCourse = getActiveCourse();
    if (
      (state.activeMode === "tryit" && !(nextCourse.tryIt || []).length) ||
      (state.activeMode === "practice" && !(nextCourse.practices || []).length) ||
      (state.activeMode === "codelab" && !(nextCourse.codeLab || []).length)
    ) {
      state.activeMode = "quiz";
    }
    selectedWeek = "ALL";
    flashIndex = 0;
    flashFlipped = false;
    flashOrder = null;
    saveProgress();
    renderAll();
  });

  // Live ÇOMÜ Grade Simulator slider + editable user midterm input
  document.getElementById("simFinalSlider").addEventListener("input", (e) => {
    const c = getActiveCourse();
    state.simTargets[c.id] = Number(e.target.value);
    saveProgress();
    renderGradeSimulator();
  });

  document.getElementById("simMidtermInput").addEventListener("input", (e) => {
    const c = getActiveCourse();
    const val = Math.max(0, Math.min(100, Number(e.target.value) || 0));
    state.userMidterms = state.userMidterms || {};
    state.userMidterms[c.id] = val;
    saveProgress();
    renderGradeSimulator();
    renderCourseTabs();
    renderCourseBanner();
  });

  // Mode switch
  document.getElementById("modeTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-mode]");
    if (!btn) return;
    state.activeMode = btn.dataset.mode;
    selectedWeek = "ALL";
    flashIndex = 0;
    flashFlipped = false;
    saveProgress();
    renderModeTabs();
    renderWorkspace();
  });

  // Search
  document.getElementById("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value.trim();
    flashIndex = 0;
    renderWorkspace();
  });

  // Scope filters
  document.getElementById("finalOnlyToggle").addEventListener("click", () => {
    state.finalOnly = !state.finalOnly;
    selectedWeek = "ALL";
    saveProgress();
    renderAll();
  });

  document.getElementById("criticalOnlyToggle")?.addEventListener("click", () => {
    state.criticalOnly = !state.criticalOnly;
    selectedWeek = "ALL";
    saveProgress();
    renderAll();
  });

  document.getElementById("wrongOnlyToggle").addEventListener("click", () => {
    state.wrongOnly = !state.wrongOnly;
    selectedWeek = "ALL";
    saveProgress();
    renderAll();
  });

  // Topbar toggles
  document.getElementById("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveProgress();
    applyTheme();
  });

  document.getElementById("soundToggle").addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    saveProgress();
    applyTheme();
    showToast(state.soundEnabled ? "🔊 Ses efektleri açık" : "🔇 Ses efektleri sessizde");
  });

  // Pomodoro buttons
  document.getElementById("pomoToggleBtn").addEventListener("click", () => {
    if (pomoTimerId) {
      clearInterval(pomoTimerId);
      pomoTimerId = null;
    } else {
      pomoTimerId = setInterval(() => {
        pomoRemainingSec--;
        if (pomoRemainingSec <= 0) {
          clearInterval(pomoTimerId);
          pomoTimerId = null;
          pomoRemainingSec = pomoDurationMin * 60;
          awardXP(50, window.innerWidth - 120, 60, "⏱ Odak bloğu tamamlandı! (+50 XP)");
        }
        updatePomoUI();
      }, 1000);
    }
    updatePomoUI();
  });

  document.getElementById("pomoResetBtn").addEventListener("click", () => {
    clearInterval(pomoTimerId);
    pomoTimerId = null;
    pomoRemainingSec = pomoDurationMin * 60;
    updatePomoUI();
  });

  document.getElementById("pomoModeBtn").addEventListener("click", () => {
    clearInterval(pomoTimerId);
    pomoTimerId = null;
    pomoDurationMin = pomoDurationMin === 50 ? 25 : 50;
    pomoRemainingSec = pomoDurationMin * 60;
    updatePomoUI();
    showToast(`⏱ Odak süresi ${pomoDurationMin} dk olarak ayarlandı`);
  });

  // Reset dialog
  const resetDialog = document.getElementById("resetDialog");
  document.getElementById("resetBtn").addEventListener("click", () => resetDialog.showModal());
  document.getElementById("cancelResetBtn").addEventListener("click", () => resetDialog.close());
  document.getElementById("confirmResetBtn").addEventListener("click", () => {
    localStorage.removeItem(STORAGE_KEY);
    state = defaultProgress();
    examSession = null;
    clearInterval(examTimerId);
    resetDialog.close();
    renderAll();
    showToast("↺ Tüm ilerleme temizlendi.");
  });

  // Workspace click delegation
  const workspaceEl = document.getElementById("workspace");

  workspaceEl.addEventListener("input", (e) => {
    const ta = e.target.closest("[data-pnote]");
    if (ta) {
      state.personalNotes = state.personalNotes || {};
      state.personalNotes[ta.dataset.pnote] = ta.value;
      saveProgress();
      return;
    }
    const tryEd = e.target.closest("[data-try-editor]");
    if (tryEd) {
      const id = tryEd.dataset.tryEditor;
      state.tryItCode = state.tryItCode || {};
      state.tryItCode[id] = tryEd.value;
      const lineBadge = document.getElementById(`tryLines_${id}`);
      if (lineBadge) lineBadge.textContent = String(tryEd.value.split("\n").length);
      saveProgress();
    }
  });

  workspaceEl.addEventListener("keydown", (e) => {
    const inp = e.target.closest("[data-lab-input]");
    if (inp && e.key === "Enter") {
      e.preventDefault();
      handleCodeLabCheck(inp.dataset.labInput, e.target);
      return;
    }
    const tryEd = e.target.closest("[data-try-editor]");
    if (tryEd && e.key === "Tab") {
      e.preventDefault();
      const start = tryEd.selectionStart;
      const end = tryEd.selectionEnd;
      tryEd.value = tryEd.value.slice(0, start) + "  " + tryEd.value.slice(end);
      tryEd.selectionStart = tryEd.selectionEnd = start + 2;
      state.tryItCode = state.tryItCode || {};
      state.tryItCode[tryEd.dataset.tryEditor] = tryEd.value;
      saveProgress();
    }
  });

  function normalizeLabAnswer(str) {
    return String(str || "")
      .trim()
      .toLowerCase()
      .replace(/\s+/g, " ");
  }

  function handleCodeLabCheck(labId, anchorEl) {
    const c = getActiveCourse();
    const item = (c.codeLab || []).find((x) => x.id === labId);
    const inputEl = document.getElementById(`labInput_${labId}`);
    if (!item || !inputEl) return;

    const raw = inputEl.value;
    const norm = normalizeLabAnswer(raw);
    if (!norm) {
      showToast("Önce cevabını yaz!");
      return;
    }

    const wasCorrect = !!state.codeLabAnswers[labId]?.correct;
    const isOk = item.answers.some((a) => normalizeLabAnswer(a) === norm);

    state.codeLabAnswers[labId] = { input: raw, correct: isOk, revealed: false };
    if (isOk) {
      state.streak++;
      delete state.wrongBank[labId];
      const rect = anchorEl?.getBoundingClientRect();
      if (!wasCorrect) {
        awardXP(25, rect ? rect.left + 40 : undefined, rect ? rect.top : undefined, "💻 Doğru kod! (+25 XP)");
      } else {
        playSfx("correct");
      }
    } else {
      state.streak = 0;
      state.wrongBank[labId] = true;
      playSfx("wrong");
    }
    saveProgress();
    renderCourseTabs();
    renderCourseBanner();
    updateHud();
    renderWorkspace();
  }

  workspaceEl.addEventListener("click", (e) => {
    // Switch mode link inside exam results
    const modeJump = e.target.closest("[data-mode]");
    if (modeJump) {
      state.activeMode = modeJump.dataset.mode;
      saveProgress();
      renderModeTabs();
      renderWorkspace();
      return;
    }

    // Inline scope switch (Tüm Dönem H1-14 vs Sadece Final)
    const scopeFinalBtn = e.target.closest("[data-scope-final]");
    if (scopeFinalBtn) {
      state.finalOnly = scopeFinalBtn.dataset.scopeFinal === "1";
      selectedWeek = "ALL";
      saveProgress();
      renderAll();
      return;
    }

    // Notes depth toggle (Detaylı Anlatım vs Hızlı Özet)
    const depthBtn = e.target.closest("[data-notes-depth]");
    if (depthBtn) {
      state.notesDepth = depthBtn.dataset.notesDepth;
      saveProgress();
      renderWorkspace();
      return;
    }

    // Week filter pill
    const weekBtn = e.target.closest("[data-week]");
    if (weekBtn) {
      selectedWeek = weekBtn.dataset.week;
      renderWorkspace();
      return;
    }

    // Reset current filtered view for clean retry without touching XP/notes
    const resetViewBtn = e.target.closest("[data-reset-view]");
    if (resetViewBtn) {
      const kind = resetViewBtn.dataset.resetView;
      const c = getActiveCourse();
      let items = [];
      let store = null;
      if (kind === "quiz") {
        items = filterItems(c.quizzes, (q) => `${q.week} ${q.q} ${q.opts.join(" ")} ${q.exp}`);
        store = state.quizAnswers;
      } else if (kind === "traps") {
        items = filterItems(c.traps, (t) => `${t.week} ${t.statement} ${t.reason}`);
        store = state.trapAnswers;
      } else if (kind === "codelab") {
        items = filterItems(c.codeLab || [], (l) => `${l.week} ${l.type} ${l.prompt} ${l.code} ${l.explain}`);
        store = state.codeLabAnswers;
      }
      if (store && items.length) {
        let cleared = 0;
        items.forEach((it) => {
          if (store[it.id] !== undefined) {
            delete store[it.id];
            cleared++;
          }
        });
        saveProgress();
        renderAll();
        showToast(`🔁 ${cleared} soru tekrar çözüm için sıfırlandı!`);
      }
      return;
    }

    // Copy code
    const copyBtn = e.target.closest("[data-copy-target]");
    if (copyBtn) {
      const codeEl = document.getElementById(copyBtn.dataset.copyTarget);
      if (codeEl && navigator.clipboard) {
        navigator.clipboard.writeText(codeEl.textContent).then(() => {
          copyBtn.textContent = "✓ Kopyalandı";
          setTimeout(() => (copyBtn.textContent = "Kopyala"), 1400);
        });
      }
      return;
    }

    // Note understood toggle
    const noteBtn = e.target.closest("[data-toggle-note]");
    if (noteBtn) {
      const id = noteBtn.dataset.toggleNote;
      const nowDone = !state.readNotes[id];
      state.readNotes[id] = nowDone;
      saveProgress();
      if (nowDone) {
        const r = noteBtn.getBoundingClientRect();
        awardXP(15, r.left + r.width / 2, r.top, "📚 Konu tamamlandı! (+15 XP)");
      }
      renderCourseTabs();
      renderCourseBanner();
      renderWorkspace();
      return;
    }

    // Practice solved toggle
    const pracBtn = e.target.closest("[data-toggle-practice]");
    if (pracBtn) {
      const id = pracBtn.dataset.togglePractice;
      const nowDone = !state.solvedPractice[id];
      state.solvedPractice[id] = nowDone;
      saveProgress();
      if (nowDone) {
        const r = pracBtn.getBoundingClientRect();
        awardXP(20, r.left + r.width / 2, r.top, "🛠 Uygulama çözüldü! (+20 XP)");
      }
      renderWorkspace();
      return;
    }

    // Trap answer
    const trapBtn = e.target.closest("[data-trap]");
    if (trapBtn) {
      const id = trapBtn.dataset.trap;
      const val = trapBtn.dataset.val === "true";
      const c = getActiveCourse();
      const item = c.traps.find((t) => t.id === id);
      if (!item) return;

      const wasCorrect = state.trapAnswers[id] === item.isTrue;
      state.trapAnswers[id] = val;
      const isOk = val === item.isTrue;
      if (isOk) {
        state.streak++;
        delete state.wrongBank[id];
        const r = trapBtn.getBoundingClientRect();
        if (!wasCorrect) awardXP(15, r.left + r.width / 2, r.top, "⚡ Tuzağı bozdun! (+15 XP)");
        else playSfx("correct");
      } else {
        state.streak = 0;
        state.wrongBank[id] = true;
        playSfx("wrong");
      }
      saveProgress();
      renderCourseTabs();
      renderCourseBanner();
      updateHud();
      renderWorkspace();
      return;
    }

    // Quiz answer
    const quizBtn = e.target.closest("[data-quiz]");
    if (quizBtn) {
      const id = quizBtn.dataset.quiz;
      const opt = Number(quizBtn.dataset.opt);
      const c = getActiveCourse();
      const item = c.quizzes.find((q) => q.id === id);
      if (!item) return;

      const wasCorrect = state.quizAnswers[id] === item.ans;
      state.quizAnswers[id] = opt;
      const isOk = opt === item.ans;
      if (isOk) {
        state.streak++;
        delete state.wrongBank[id];
        const r = quizBtn.getBoundingClientRect();
        if (!wasCorrect) awardXP(20, r.left + r.width / 2, r.top, "🎯 Doğru cevap! (+20 XP)");
        else playSfx("correct");
      } else {
        state.streak = 0;
        state.wrongBank[id] = true;
        playSfx("wrong");
      }
      saveProgress();
      renderCourseTabs();
      renderCourseBanner();
      updateHud();
      renderWorkspace();
      return;
    }

    // Code Lab check / hint / reveal
    const labCheck = e.target.closest("[data-lab-check]");
    if (labCheck) {
      handleCodeLabCheck(labCheck.dataset.labCheck, labCheck);
      return;
    }
    const labHint = e.target.closest("[data-lab-hint]");
    if (labHint) {
      const box = document.getElementById(`labHint_${labHint.dataset.labHint}`);
      if (box) box.style.display = box.style.display === "none" ? "block" : "none";
      return;
    }
    const labReveal = e.target.closest("[data-lab-reveal]");
    if (labReveal) {
      const id = labReveal.dataset.labReveal;
      const c = getActiveCourse();
      const item = (c.codeLab || []).find((x) => x.id === id);
      if (!item) return;
      state.codeLabAnswers[id] = { input: item.answers[0], correct: false, revealed: true };
      saveProgress();
      renderWorkspace();
      return;
    }

    // Try It Yourself controls
    const tryCheck = e.target.closest("[data-try-check]");
    if (tryCheck) {
      const id = tryCheck.dataset.tryCheck;
      const c = getActiveCourse();
      const item = (c.tryIt || []).find((x) => x.id === id);
      const ed = document.getElementById(`tryEditor_${id}`);
      if (!item || !ed) return;
      const code = ed.value || "";
      if (!code.trim()) {
        showToast("Önce kod editörüne çözümünü yaz!");
        return;
      }
      state.tryItCode = state.tryItCode || {};
      state.tryItResults = state.tryItResults || {};
      state.tryItCode[id] = code;

      const wasPerfect = !!state.tryItResults[id]?.perfect;
      const details = item.checks.map((chk) => {
        let ok = false;
        try {
          ok = new RegExp(chk.pattern, "i").test(code);
        } catch {
          ok = false;
        }
        return { label: chk.label, ok };
      });
      const passed = details.filter((d) => d.ok).length;
      const perfect = passed === details.length;

      state.tryItResults[id] = { passed, total: details.length, perfect, details };
      if (perfect) {
        state.streak++;
        delete state.wrongBank[id];
        const r = tryCheck.getBoundingClientRect();
        if (!wasPerfect) {
          awardXP(35, r.left + 50, r.top, "✍️ Tam puan! Klasik görev çözüldü (+35 XP)");
        } else {
          playSfx("correct");
          showToast("🏆 Tam puan! Tüm kriterler sağlandı.");
        }
      } else {
        playSfx("wrong");
        showToast(`📊 ${passed}/${details.length} kriter tuttu — eksik maddelere bak!`);
      }
      saveProgress();
      renderCourseTabs();
      renderCourseBanner();
      updateHud();
      renderWorkspace();
      return;
    }

    const tryHint = e.target.closest("[data-try-hint]");
    if (tryHint) {
      const box = document.getElementById(`tryHint_${tryHint.dataset.tryHint}`);
      if (box) box.style.display = box.style.display === "none" ? "block" : "none";
      return;
    }

    const trySol = e.target.closest("[data-try-sol]");
    if (trySol) {
      const box = document.getElementById(`trySol_${trySol.dataset.trySol}`);
      if (box) box.style.display = box.style.display === "none" ? "block" : "none";
      return;
    }

    const tryReset = e.target.closest("[data-try-reset]");
    if (tryReset) {
      const id = tryReset.dataset.tryReset;
      const c = getActiveCourse();
      const item = (c.tryIt || []).find((x) => x.id === id);
      if (!item) return;
      state.tryItCode = state.tryItCode || {};
      state.tryItResults = state.tryItResults || {};
      state.tryItCode[id] = item.starter || "";
      delete state.tryItResults[id];
      saveProgress();
      renderWorkspace();
      showToast("↺ Editör başlangıç şablonuna döndü");
      return;
    }

    // Exam simulator controls
    const exStart = e.target.closest("[data-exam-start]");
    if (exStart) {
      startExam(exStart.dataset.examStart);
      return;
    }
    const exReset = e.target.closest("[data-exam-reset]");
    if (exReset) {
      clearInterval(examTimerId);
      examSession = null;
      renderWorkspace();
      return;
    }
    const exJump = e.target.closest("[data-exam-jump]");
    if (exJump && examSession) {
      examSession.index = Number(exJump.dataset.examJump);
      renderWorkspace();
      return;
    }
    const exStep = e.target.closest("[data-exam-step]");
    if (exStep && examSession) {
      const next = examSession.index + Number(exStep.dataset.examStep);
      if (next >= 0 && next < examSession.questions.length) {
        examSession.index = next;
        renderWorkspace();
      }
      return;
    }
    const exAns = e.target.closest("[data-exam-ans]");
    if (exAns && examSession) {
      examSession.answers[exAns.dataset.examAns] = Number(exAns.dataset.opt);
      playSfx("flip");
      renderWorkspace();
      return;
    }
    const exFinish = e.target.closest("[data-exam-finish]");
    if (exFinish) {
      finishExam();
      return;
    }

    // Flashcards
    if (e.target.closest("#flashCardBox")) {
      flashFlipped = !flashFlipped;
      playSfx("flip");
      document.getElementById("flashCardBox")?.classList.toggle("flipped", flashFlipped);
      return;
    }
    const flNav = e.target.closest("[data-flash-nav]");
    if (flNav) {
      flashIndex += Number(flNav.dataset.flashNav);
      flashFlipped = false;
      renderWorkspace();
      return;
    }
    const flShuffle = e.target.closest("[data-flash-shuffle]");
    if (flShuffle) {
      const c = getActiveCourse();
      flashOrder = { courseId: c.id, ids: shuffle(c.flashcards.map((f) => f.id)) };
      flashIndex = 0;
      flashFlipped = false;
      showToast("🔀 Kartlar karıştırıldı");
      renderWorkspace();
      return;
    }
    const flKnown = e.target.closest("[data-flash-known]");
    if (flKnown) {
      const id = flKnown.dataset.flashKnown;
      const val = flKnown.dataset.val === "1";
      const prev = !!state.knownFlash[id];
      state.knownFlash[id] = val;
      saveProgress();
      if (val && !prev) {
        const r = flKnown.getBoundingClientRect();
        awardXP(10, r.left + r.width / 2, r.top, "🃏 Kart öğrenildi! (+10 XP)");
      }
      flashIndex++;
      flashFlipped = false;
      renderCourseTabs();
      renderCourseBanner();
      renderWorkspace();
    }
  });

  // Global keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
      e.preventDefault();
      document.getElementById("searchInput").focus();
      return;
    }
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (state.activeMode === "flashcards") {
      if (e.code === "Space") {
        e.preventDefault();
        flashFlipped = !flashFlipped;
        playSfx("flip");
        document.getElementById("flashCardBox")?.classList.toggle("flipped", flashFlipped);
      } else if (e.key === "ArrowRight") {
        flashIndex++;
        flashFlipped = false;
        renderWorkspace();
      } else if (e.key === "ArrowLeft") {
        flashIndex--;
        flashFlipped = false;
        renderWorkspace();
      }
    }
  });

  // Optional URL query preview (?mode=tryit&course=oop1)
  try {
    const qp = new URLSearchParams(window.location.search);
    if (qp.get("course")) state.activeCourseId = qp.get("course");
    if (qp.get("mode")) state.activeMode = qp.get("mode");
  } catch {
    // ignore
  }

  // Boot
  initStarfield();
  updatePomoUI();
  renderAll();
})();
