(() => {
  "use strict";

  const STORAGE_KEY = "comu_bp2_public_podcast_v1";
  const SPEEDS = [0.85, 1, 1.25, 1.5];

  const EPISODES = [
    {
      id: "oop1",
      title: "OOP I (NTP) · Java Final Rehberi",
      subtitle: "super, abstract, interface, Override/Overload, Polimorfizm & 16 Soru",
      courseTag: "BLG-2107 · 6 AKTS",
      badge: "OOP I",
      c1: "#5B4FE9",
      c2: "#1A1640",
      src: "audio/oop1_ntp_sesli_calisma.mp3"
    },
    {
      id: "ip2",
      title: "IP2 · Laravel, JS/DOM & Eklenti",
      subtitle: "Artisan, Blade, CSRF 419/405, Eloquent, # vs ., Manifest V3 & 16 Soru",
      courseTag: "BLG-2105 · 5 AKTS",
      badge: "IP2",
      c1: "#0EA5A4",
      c2: "#0A2E36",
      src: "audio/ip2_laravel_js_sesli_calisma.mp3"
    }
  ];

  let state = {
    currentId: EPISODES[0].id,
    speed: 1,
    positions: {},
    durations: {}
  };

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (EPISODES.some((e) => e.id === parsed.currentId)) state.currentId = parsed.currentId;
        if (SPEEDS.includes(Number(parsed.speed))) state.speed = Number(parsed.speed);
        if (parsed.positions && typeof parsed.positions === "object") state.positions = parsed.positions;
        if (parsed.durations && typeof parsed.durations === "object") state.durations = parsed.durations;
      }
    }
  } catch (_) {}

  let sessionActive = false;
  let isSeeking = false;
  let saveTimer = null;

  const audio = document.createElement("audio");
  audio.preload = "metadata";
  audio.setAttribute("aria-hidden", "true");

  function persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function throttledPersist() {
    if (saveTimer) return;
    saveTimer = setTimeout(() => {
      saveTimer = null;
      persist();
    }, 1500);
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmt(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function fmtSpeed(sp) {
    if (Math.abs(sp - 0.85) < 0.04) return "0.85x";
    if (Math.abs(sp - 1.25) < 0.04) return "1.25x";
    if (Math.abs(sp - 1.5) < 0.04) return "1.5x";
    return "1.0x";
  }

  function nextSpeed(cur) {
    const idx = SPEEDS.findIndex((s) => Math.abs(s - cur) < 0.04);
    return SPEEDS[(idx + 1) % SPEEDS.length];
  }

  function getCurrent() {
    return EPISODES.find((e) => e.id === state.currentId) || EPISODES[0];
  }

  function loadEpisodeSource(ep, restorePos = true) {
    const targetSrc = ep.src;
    if (audio.dataset.epId !== ep.id) {
      audio.dataset.epId = ep.id;
      audio.src = targetSrc;
      audio.load();
    }
    audio.playbackRate = state.speed;
    if (restorePos) {
      const saved = Number(state.positions[ep.id] || 0);
      const applySeek = () => {
        const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
        if (dur > 0) state.durations[ep.id] = dur;
        if (saved > 1 && (dur === 0 || saved < dur - 2)) {
          try { audio.currentTime = saved; } catch (_) {}
        }
        syncUI();
      };
      if (audio.readyState >= 1) applySeek();
      else audio.addEventListener("loadedmetadata", applySeek, { once: true });
    }
    updateMediaSession();
  }

  function updateMediaSession() {
    if (!("mediaSession" in navigator)) return;
    const ep = getCurrent();
    try {
      if (typeof MediaMetadata === "function") {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: ep.title,
          artist: `${ep.courseTag} · Sesli Final Rehberi`,
          album: "Final Çalışma Stüdyosu"
        });
      }
      navigator.mediaSession.playbackState = audio.paused ? "paused" : "playing";
    } catch (_) {}
  }

  function setupMediaSessionHandlers() {
    if (!("mediaSession" in navigator)) return;
    const safeSet = (action, fn) => {
      try { navigator.mediaSession.setActionHandler(action, fn); } catch (_) {}
    };
    safeSet("play", () => play());
    safeSet("pause", () => pause());
    safeSet("seekbackward", () => seekBy(-15));
    safeSet("seekforward", () => seekBy(15));
    safeSet("previoustrack", () => skip(-1));
    safeSet("nexttrack", () => skip(1));
    safeSet("seekto", (d) => {
      if (d && typeof d.seekTime === "number" && Number.isFinite(d.seekTime)) {
        seekTo(d.seekTime);
      }
    });
  }

  function play() {
    const ep = getCurrent();
    loadEpisodeSource(ep, true);
    sessionActive = true;
    audio.playbackRate = state.speed;
    audio.play().catch(() => {});
    updateMediaSession();
    syncUI();
  }

  function pause() {
    audio.pause();
    persist();
    updateMediaSession();
    syncUI();
  }

  function toggle() {
    if (audio.paused) play();
    else pause();
  }

  function playCourse(id) {
    if (!EPISODES.some((e) => e.id === id)) return;
    if (state.currentId === id) {
      toggle();
      return;
    }
    state.currentId = id;
    persist();
    loadEpisodeSource(getCurrent(), true);
    renderSidebar();
    play();
  }

  function skip(dir) {
    const idx = EPISODES.findIndex((e) => e.id === state.currentId);
    const nextIdx = (idx + dir + EPISODES.length) % EPISODES.length;
    playCourse(EPISODES[nextIdx].id);
  }

  function seekBy(deltaSec) {
    const ep = getCurrent();
    loadEpisodeSource(ep, false);
    const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : Number(state.positions[ep.id] || 0);
    const dur = Number.isFinite(audio.duration) ? audio.duration : Number(state.durations[ep.id] || 0);
    const target = Math.max(0, dur > 0 ? Math.min(dur, cur + deltaSec) : cur + deltaSec);
    seekTo(target);
  }

  function seekTo(targetSec) {
    const ep = getCurrent();
    const t = Math.max(0, Number(targetSec) || 0);
    state.positions[ep.id] = t;
    try {
      if (audio.readyState >= 1) audio.currentTime = t;
    } catch (_) {}
    persist();
    syncUI();
  }

  function cycleSpeed() {
    state.speed = nextSpeed(state.speed);
    audio.playbackRate = state.speed;
    persist();
    syncUI();
  }

  function closeSession() {
    audio.pause();
    sessionActive = false;
    persist();
    updateMediaSession();
    syncUI();
  }

  function eqBarsHtml() {
    return `<span class="podcast-eq" aria-hidden="true"><i></i><i></i><i></i></span>`;
  }

  function renderSidebar() {
    const host = document.getElementById("podcastSidebarWidget");
    if (!host) return;
    const ep = getCurrent();
    const isPlaying = !audio.paused && sessionActive;
    const cur = Number(state.positions[ep.id] || 0);
    const dur = Number(state.durations[ep.id] || 0);
    const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;

    host.innerHTML = `
      <div class="podcast-card" style="--pc1:${ep.c1};--pc2:${ep.c2}">
        <div class="podcast-top-row">
          <span class="podcast-kicker">🎧 PODCAST · ÇEVRİMDIŞI</span>
          <span class="podcast-live-pill" id="podLivePill" ${isPlaying ? "" : "hidden"}>● ÇALIYOR</span>
        </div>

        <div class="podcast-hero">
          <div class="podcast-cover ${isPlaying ? "playing" : ""}" id="podHeroCover" style="--pc1:${ep.c1};--pc2:${ep.c2}">
            <span>${esc(ep.badge)}</span>
            ${eqBarsHtml()}
          </div>
          <div class="podcast-meta">
            <div class="podcast-course-tag">${esc(ep.courseTag)}</div>
            <div class="podcast-title">${esc(ep.title)}</div>
            <div class="podcast-sub">${esc(ep.subtitle)}</div>
          </div>
        </div>

        <div class="podcast-progress-wrap">
          <input type="range" id="podSeekSlider" class="podcast-slider" min="0" max="1000" value="${Math.round(pct * 10)}" aria-label="Podcast ilerleme çubuğu" style="--p-pct:${pct}%" />
          <div class="podcast-times">
            <span id="podCurTime">${fmt(cur)}</span>
            <span id="podRemTime">${dur > 0 ? "-" + fmt(Math.max(0, dur - cur)) : "Hazır"}</span>
          </div>
        </div>

        <div class="podcast-controls">
          <button type="button" class="pod-ctl-btn pod-speed-btn" id="podSpeedBtn" title="Oynatma hızını değiştir">${fmtSpeed(state.speed)}</button>
          <button type="button" class="pod-ctl-btn" id="podRewBtn" aria-label="15 saniye geri">↺15</button>
          <button type="button" class="pod-play-btn" id="podPlayBtn" aria-label="${isPlaying ? "Duraklat" : "Oynat"}">${isPlaying ? "❚❚" : "▶"}</button>
          <button type="button" class="pod-ctl-btn" id="podFwdBtn" aria-label="15 saniye ileri">15↻</button>
          <button type="button" class="pod-ctl-btn" id="podResetBtn" title="${sessionActive ? "Oynatıcıyı kapat" : "Başa al"}" aria-label="${sessionActive ? "Kapat" : "Başa al"}">${sessionActive ? "✕" : "⏮"}</button>
        </div>

        <div class="podcast-episodes">
          <div class="podcast-ep-head">Bölümler · ${EPISODES.length}</div>
          ${EPISODES.map((item) => {
            const active = item.id === ep.id;
            const epPlaying = active && isPlaying;
            const pos = Number(state.positions[item.id] || 0);
            const sub = epPlaying
              ? `Çalıyor... · ${fmtSpeed(state.speed)}`
              : pos > 1
              ? `Kaldığın yer ${fmt(pos)}`
              : item.courseTag;
            return `
              <button type="button" class="podcast-ep-row ${active ? "active" : ""}" data-pod-ep="${item.id}" style="--pc1:${item.c1};--pc2:${item.c2}">
                <span class="podcast-ep-cover ${epPlaying ? "playing" : ""}">${esc(item.badge)}</span>
                <span class="podcast-ep-info">
                  <strong>${esc(item.title)}</strong>
                  <small>${esc(sub)}</small>
                </span>
                <span class="podcast-ep-action" aria-hidden="true">${epPlaying ? "❚❚" : "▶"}</span>
              </button>`;
          }).join("")}
        </div>
      </div>`;

    bindSidebarEvents();
  }

  function renderMiniBar() {
    const bar = document.getElementById("podcastMiniBar");
    if (!bar) return;
    if (!sessionActive) {
      bar.hidden = true;
      document.body.classList.remove("has-podcast-bar");
      return;
    }
    const ep = getCurrent();
    const isPlaying = !audio.paused;
    const cur = Number.isFinite(audio.currentTime) && audio.dataset.epId === ep.id ? audio.currentTime : Number(state.positions[ep.id] || 0);
    const dur = Number.isFinite(audio.duration) && audio.dataset.epId === ep.id ? audio.duration : Number(state.durations[ep.id] || 0);
    const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;

    bar.hidden = false;
    document.body.classList.add("has-podcast-bar");
    bar.style.setProperty("--pc1", ep.c1);
    bar.style.setProperty("--pc2", ep.c2);
    bar.innerHTML = `
      <div class="pm-inner">
        <div class="podcast-cover pm-cover ${isPlaying ? "playing" : ""}" style="--pc1:${ep.c1};--pc2:${ep.c2}">
          <span>${esc(ep.badge)}</span>
          ${eqBarsHtml()}
        </div>
        <div class="pm-info">
          <strong>${esc(ep.title)}</strong>
          <small id="pmTimeText">${fmt(cur)} / ${dur > 0 ? fmt(dur) : "--:--"} · ${fmtSpeed(state.speed)}</small>
        </div>
        <div class="pm-actions">
          <button type="button" class="pm-btn" data-pm-act="rew" aria-label="15 saniye geri">-15s</button>
          <button type="button" class="pm-play-btn" data-pm-act="toggle" aria-label="${isPlaying ? "Duraklat" : "Oynat"}">${isPlaying ? "❚❚" : "▶"}</button>
          <button type="button" class="pm-btn" data-pm-act="fwd" aria-label="15 saniye ileri">+15s</button>
          <button type="button" class="pm-btn pm-close" data-pm-act="close" aria-label="Oynatıcıyı kapat">✕</button>
        </div>
      </div>
      <div class="pm-progress"><span id="pmProgressFill" style="width:${pct}%"></span></div>`;
  }

  function syncHeroButtons() {
    document.querySelectorAll("[data-play-podcast]").forEach((btn) => {
      const id = btn.dataset.playPodcast;
      const playingThis = sessionActive && !audio.paused && state.currentId === id;
      btn.classList.toggle("is-playing", playingThis);
      btn.setAttribute("aria-pressed", String(playingThis));
      const label = id === "oop1" ? "OOP I" : "IP2";
      btn.textContent = playingThis ? `⏸ ${label} Podcast Çalıyor` : `🎧 ${label} Sesli Podcast'i Dinle`;
    });
  }

  function syncProgressOnly() {
    const ep = getCurrent();
    const cur = Number.isFinite(audio.currentTime) && audio.dataset.epId === ep.id ? audio.currentTime : Number(state.positions[ep.id] || 0);
    const dur = Number.isFinite(audio.duration) && audio.dataset.epId === ep.id ? audio.duration : Number(state.durations[ep.id] || 0);
    const pct = dur > 0 ? Math.min(100, Math.max(0, (cur / dur) * 100)) : 0;

    const slider = document.getElementById("podSeekSlider");
    if (slider && !isSeeking) {
      slider.value = String(Math.round(pct * 10));
      slider.style.setProperty("--p-pct", `${pct}%`);
    }
    const curEl = document.getElementById("podCurTime");
    if (curEl) curEl.textContent = fmt(cur);
    const remEl = document.getElementById("podRemTime");
    if (remEl) remEl.textContent = dur > 0 ? `-${fmt(Math.max(0, dur - cur))}` : "Hazır";

    const pmTime = document.getElementById("pmTimeText");
    if (pmTime) pmTime.textContent = `${fmt(cur)} / ${dur > 0 ? fmt(dur) : "--:--"} · ${fmtSpeed(state.speed)}`;
    const pmFill = document.getElementById("pmProgressFill");
    if (pmFill) pmFill.style.width = `${pct}%`;
  }

  function syncUI() {
    renderSidebar();
    renderMiniBar();
    syncHeroButtons();
  }

  function bindSidebarEvents() {
    document.getElementById("podPlayBtn")?.addEventListener("click", toggle);
    document.getElementById("podRewBtn")?.addEventListener("click", () => seekBy(-15));
    document.getElementById("podFwdBtn")?.addEventListener("click", () => seekBy(15));
    document.getElementById("podSpeedBtn")?.addEventListener("click", cycleSpeed);
    document.getElementById("podResetBtn")?.addEventListener("click", () => {
      if (sessionActive) closeSession();
      else seekTo(0);
    });

    const slider = document.getElementById("podSeekSlider");
    if (slider) {
      slider.addEventListener("input", () => {
        isSeeking = true;
        const pct = Number(slider.value) / 10;
        slider.style.setProperty("--p-pct", `${pct}%`);
        const ep = getCurrent();
        const dur = Number(state.durations[ep.id] || audio.duration || 0);
        if (dur > 0) {
          const previewSec = (pct / 100) * dur;
          const curEl = document.getElementById("podCurTime");
          const remEl = document.getElementById("podRemTime");
          if (curEl) curEl.textContent = fmt(previewSec);
          if (remEl) remEl.textContent = `-${fmt(Math.max(0, dur - previewSec))}`;
        }
      });
      slider.addEventListener("change", () => {
        const ep = getCurrent();
        const dur = Number(state.durations[ep.id] || audio.duration || 0);
        if (dur > 0) seekTo((Number(slider.value) / 1000) * dur);
        isSeeking = false;
      });
    }

    document.querySelectorAll("[data-pod-ep]").forEach((btn) => {
      btn.addEventListener("click", () => playCourse(btn.dataset.podEp));
    });
  }

  document.addEventListener("click", (e) => {
    const heroBtn = e.target.closest("[data-play-podcast]");
    if (heroBtn) {
      playCourse(heroBtn.dataset.playPodcast);
      return;
    }
    const pmBtn = e.target.closest("[data-pm-act]");
    if (pmBtn) {
      const act = pmBtn.dataset.pmAct;
      if (act === "toggle") toggle();
      else if (act === "rew") seekBy(-15);
      else if (act === "fwd") seekBy(15);
      else if (act === "close") closeSession();
    }
  });

  const banner = document.getElementById("courseBanner");
  if (banner && typeof MutationObserver === "function") {
    new MutationObserver(() => syncHeroButtons()).observe(banner, { childList: true });
  }

  audio.addEventListener("timeupdate", () => {
    const ep = getCurrent();
    if (audio.dataset.epId === ep.id && Number.isFinite(audio.currentTime)) {
      state.positions[ep.id] = audio.currentTime;
      if (Number.isFinite(audio.duration) && audio.duration > 0) {
        state.durations[ep.id] = audio.duration;
      }
      throttledPersist();
      syncProgressOnly();
    }
  });
  audio.addEventListener("loadedmetadata", () => {
    const ep = getCurrent();
    if (audio.dataset.epId === ep.id && Number.isFinite(audio.duration) && audio.duration > 0) {
      state.durations[ep.id] = audio.duration;
      persist();
      syncProgressOnly();
    }
  });
  audio.addEventListener("play", () => {
    updateMediaSession();
    syncUI();
  });
  audio.addEventListener("pause", () => {
    updateMediaSession();
    persist();
    syncUI();
  });
  audio.addEventListener("ended", () => {
    const ep = getCurrent();
    state.positions[ep.id] = 0;
    persist();
    updateMediaSession();
    syncUI();
  });

  window.StudyPodcastPlayer = {
    playCourse,
    play,
    pause,
    toggle,
    seekBy,
    seekTo,
    cycleSpeed,
    closeSession,
    getState: () => ({ ...state, playing: !audio.paused && sessionActive, sessionActive })
  };

  loadEpisodeSource(getCurrent(), true);
  setupMediaSessionHandlers();
  syncUI();
})();
