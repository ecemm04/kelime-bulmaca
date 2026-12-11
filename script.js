const ALPHABET_TR = ["A","B","C","Ç","D","E","F","G","Ğ","H","I","İ","J","K","L","M","N","O","Ö","P","R","S","Ş","T","U","Ü","V","Y","Z"];
const ALPHABET_EN = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"];
const EXTRA_MILESTONE_STEP = 4;

const UI_TEXTS = {
  tr: {
    brandTitle: "Kelime Bulmaca",
    brandSubtitle: "Harfleri birleştir, bulmacayı tamamla.",
    startGame: "Oyuna Başla",
    dailyEntryBtn: "📅 Günün Bulmacasını Çöz",
    settingsBtn: "⚙️ Ayarlar",
    backBtn: "← Geri",
    menuBtn: "← Menü",
    settingsTitle: "⚙️ Ayarlar",
    langLabel: "Dil / Language",
    themeLabel: "Görünüm Modu",
    soundLabel: "Ses Efekti",
    resetLabel: "İlerleme ve Rekorlar",
    resetBtn: "🗑️ Rekor ve İstatistikleri Sıfırla",
    resetConfirmBtn: "⚠️ Emin misin? Tekrar basarak onayla",
    resetDoneMsg: "Rekorlar, seviye ve istatistikler sıfırlandı.",
    statLevels: "Tamamlanan Seviye",
    statFoundWords: "Bulunan Kelime",
    statExtraWords: "Ekstra Kelime",
    recordsSummary: (rec, lvl, doneLvl, foundW, extraW) =>
      `Rekorlar → Klasik: ${rec.classic} • Hızlı: ${rec.rush} • Seri: ${rec.hardcore} • Günlük: ${rec.daily}\nKayıtlı Seviye: ${lvl} • Tamamlanan Tur: ${doneLvl} • Kelime: ${foundW} (+${extraW} ekstra)`,
    darkBtn: "🌙 Karanlık",
    lightBtn: "☀️ Aydınlık",
    soundOnBtn: "🔊 Açık",
    soundOffBtn: "🔇 Kapalı",
    soundOnTop: "🔊 Ses Açık",
    soundOffTop: "🔇 Ses Kapalı",
    themeToLight: "☀️ Aydınlık Mod",
    themeToDark: "🌙 Karanlık Mod",
    modeClassic: "Klasik",
    modeRush: "Hızlı",
    modeHardcore: "Seri",
    modeLabelClassic: "Sonsuz Klasik",
    modeLabelRush: "Zamana Karşı",
    modeLabelHardcore: "Serbest Seri",
    modeLabelDaily: (dateKey) => `Günün Bulmacası • ${dateKey}`,
    dailyTag: "GÜNLÜK ÖZEL",
    dailySubNote: "Günde tek bulmaca • Sade mod",
    levelPrefix: "Seviye",
    progressLabel: "İlerleme",
    wordsUnit: "Kelime",
    scoreLabel: "Puan",
    streakLabel: "Seri",
    bestLabel: "Rekor",
    shuffleBtn: "↻ Karıştır",
    hintBtn: (c) => `Harf Aç (-${c}p)`,
    freeHintBtn: (n) => `Ücretsiz Harf (${n})`,
    eliminateBtn: (c) => `Yanlış Ele (-${c}p)`,
    freeEliminateBtn: (n) => `Ücretsiz Ele (${n})`,
    nextLevelBtn: "Sonraki Seviye",
    restartBtn: "Baştan Başla",
    extraBtnCycle: (inC, step) => `Ekstra Kelimeler (${inC}/${step})`,
    extraBtnDone: (tot, cyc) => `✓ Ekstra Kelimeler (${tot} • ${cyc}x4 Hak)`,
    extraEmpty: (step) => `Her ${step} ekstra kelimede 1 kapalı kutucuk açma hakkı kazanırsın.`,
    extraMilestoneAlert: (n, rem) => `★ ${n}. Ekstra Kelime! (${rem} kutucuk açma hakkın var — kutucuğa tıkla)`,
    alreadyFound: (w) => `"${w}" zaten listede!`,
    foundTarget: (w, g, d, t, timeGain) =>
      `"${w}" bulundu! +${g}p${timeGain > 0 ? ` (+${timeGain}sn)` : ""} (${d}/${t})`,
    foundExtra: (w, g, timeGain) =>
      `Ekstra kelime "${w}" eklendi! +${g}p${timeGain > 0 ? ` (+${timeGain}sn)` : ""}`,
    invalidWord: (w) => `"${w}" geçerli bir kelime değil.`,
    cellOpened: (ch) => `"${ch}" kutucuğu açıldı!`,
    allCellsOpen: "Tüm kutucuklar zaten açık!",
    needScore: (c) => `En az ${c} puan gerekli.`,
    hintOpened: (ch) => `1 kutucuk açıldı: "${ch}"!`,
    noEliminateLeft: "Elenecek harf kalmadı!",
    eliminatedLetters: (l) => `${l} harfleri elendi!`,
    timeUp: "Süre doldu!",
    levelDoneTitle: (lvl) => `Seviye ${lvl} Tamamlandı!`,
    levelDoneSub: (g, nxt) => `+${g}p • Sıradaki: Seviye ${nxt}`,
    dailyDoneTitle: (dateKey) => `Günün Bulmacası (${dateKey}) Tamamlandı!`,
    dailyDoneSub: (g) => `Günlük puanın: +${g}p • 5 sn sonra giriş ekranına dönülüyor...`,
    levelFailTitle: "Tur Tamamlanamadı",
    levelFailSub: (pre, tgt) => `${pre}Ana kelime "${tgt}" idi.`,
    monthVisits: (n) => `Bu ay ${n} gün giriş`,
    locale: "tr-TR"
  },
  en: {
    brandTitle: "Word Puzzle",
    brandSubtitle: "Connect the letters, complete the grid.",
    startGame: "Start Game",
    dailyEntryBtn: "📅 Solve Daily Puzzle",
    settingsBtn: "⚙️ Settings",
    backBtn: "← Back",
    menuBtn: "← Menu",
    settingsTitle: "⚙️ Settings",
    langLabel: "Language / Dil",
    themeLabel: "Theme Mode",
    soundLabel: "Sound Effects",
    resetLabel: "Progress & Records",
    resetBtn: "🗑️ Reset Records & Stats",
    resetConfirmBtn: "⚠️ Are you sure? Tap again to confirm",
    resetDoneMsg: "Records, level, and statistics were reset.",
    statLevels: "Levels Cleared",
    statFoundWords: "Words Found",
    statExtraWords: "Bonus Words",
    recordsSummary: (rec, lvl, doneLvl, foundW, extraW) =>
      `Bests → Classic: ${rec.classic} • Rush: ${rec.rush} • Streak: ${rec.hardcore} • Daily: ${rec.daily}\nSaved Level: ${lvl} • Cleared Rounds: ${doneLvl} • Words: ${foundW} (+${extraW} bonus)`,
    darkBtn: "🌙 Dark",
    lightBtn: "☀️ Light",
    soundOnBtn: "🔊 On",
    soundOffBtn: "🔇 Off",
    soundOnTop: "🔊 Sound On",
    soundOffTop: "🔇 Sound Off",
    themeToLight: "☀️ Light Mode",
    themeToDark: "🌙 Dark Mode",
    modeClassic: "Classic",
    modeRush: "Rush",
    modeHardcore: "Streak",
    modeLabelClassic: "Endless Classic",
    modeLabelRush: "Time Attack",
    modeLabelHardcore: "Streak Mode",
    modeLabelDaily: (dateKey) => `Daily Puzzle • ${dateKey}`,
    dailyTag: "DAILY EDITION",
    dailySubNote: "One puzzle per day • Clean mode",
    levelPrefix: "Level",
    progressLabel: "Progress",
    wordsUnit: "Words",
    scoreLabel: "Score",
    streakLabel: "Streak",
    bestLabel: "Best",
    shuffleBtn: "↻ Shuffle",
    hintBtn: (c) => `Reveal (-${c}p)`,
    freeHintBtn: (n) => `Free Reveal (${n})`,
    eliminateBtn: (c) => `Eliminate (-${c}p)`,
    freeEliminateBtn: (n) => `Free Eliminate (${n})`,
    nextLevelBtn: "Next Level",
    restartBtn: "Restart",
    extraBtnCycle: (inC, step) => `Bonus Words (${inC}/${step})`,
    extraBtnDone: (tot, cyc) => `✓ Bonus Words (${tot} • ${cyc}x4 Unlock)`,
    extraEmpty: (step) => `Every ${step} bonus words grants 1 tile pick.`,
    extraMilestoneAlert: (n, rem) => `★ Bonus #${n} Reached! (${rem} tile pick left — tap a tile)`,
    alreadyFound: (w) => `"${w}" already found!`,
    foundTarget: (w, g, d, t, timeGain) =>
      `"${w}" found! +${g}p${timeGain > 0 ? ` (+${timeGain}s)` : ""} (${d}/${t})`,
    foundExtra: (w, g, timeGain) =>
      `Bonus word "${w}" added! +${g}p${timeGain > 0 ? ` (+${timeGain}s)` : ""}`,
    invalidWord: (w) => `"${w}" is not a valid word.`,
    cellOpened: (ch) => `"${ch}" tile revealed!`,
    allCellsOpen: "All tiles are already revealed!",
    needScore: (c) => `Need at least ${c} points.`,
    hintOpened: (ch) => `1 tile revealed: "${ch}"!`,
    noEliminateLeft: "No letters left to eliminate!",
    eliminatedLetters: (l) => `Eliminated: ${l}!`,
    timeUp: "Time is up!",
    levelDoneTitle: (lvl) => `Level ${lvl} Complete!`,
    levelDoneSub: (g, nxt) => `+${g}p • Next: Level ${nxt}`,
    dailyDoneTitle: (dateKey) => `Daily Puzzle (${dateKey}) Complete!`,
    dailyDoneSub: (g) => `Daily points: +${g}p • Returning to menu in 5s...`,
    levelFailTitle: "Round Incomplete",
    levelFailSub: (pre, tgt) => `${pre}Main word was "${tgt}".`,
    monthVisits: (n) => `${n} visit days this month`,
    locale: "en-US"
  }
};

const MODES = {
  classic: { mult: 1, speedBonus: 0, timed: false, duration: 0, timeGain: 0 },
  rush: { mult: 1.2, speedBonus: 15, timed: true, duration: 60, timeGain: 3 },
  hardcore: { mult: 1.5, speedBonus: 10, timed: false, duration: 0, timeGain: 0 },
  daily: { mult: 1.25, speedBonus: 10, timed: false, duration: 0, timeGain: 0 }
};

const BEST_KEY = "kelimeBulmaca_modRekorlari_v1";
const STATS_KEY = "kelimeBulmaca_genelIstatistik_v1";
const VISIT_DAYS_KEY = "kelimeBulmaca_girisGunleri_v1";
const LEVEL_KEY = "kelimeBulmaca_aktifSeviye_v1";
const THEME_KEY = "kelimeBulmaca_tema_v1";
const SOUND_KEY = "kelimeBulmaca_ses_v1";
const LANG_KEY = "kelimeBulmaca_dil_v1";
const DAILY_STATE_KEY = "kelimeBulmaca_gunlukDurum_v1";

const HINT_COST = 20;
const ELIMINATE_COST = 15;
const TOTAL_LEVEL_WORDS = 5;
const MAX_WHEEL_LETTERS = 8;

const NON_WORDS_BLOCKLIST_TR = new Set(["PS", "SP", "TS", "ST", "KS", "SK", "PT", "TP"]);
const NON_WORDS_BLOCKLIST_EN = new Set(["PS", "SP", "TS", "ST", "KS", "SK", "PT", "TP"]);

let currentLang = loadLangPref();
let currentMode = "classic";
let soundEnabled = loadSoundPref();
let audioCtx = null;
let deck = [];
let level = loadSavedLevel();
let lastWord = "";
let score = 0;
let streak = 0;
let freeHints = 0;
let timeLeft = 0;
let countdownTimer = null;
let dailyReturnTimer = null;
let resetArmed = false;
let resetArmTimer = null;

let revealedLetters = [];
let revealedCharsSet = new Set();
let hintOpenedCellKeys = new Set();
let openedCellKeys = new Set();
let manualCellPicksRemaining = 0;
let eliminatedWheelIndices = [];
let roundOver = false;
let modeRecords = loadModeRecords();
let statsData = loadStatsData();

let targetWordsList = [];
let foundSubwords = [];
let lastFoundWord = "";
let extraFoundWords = [];
let isExtraPopoverOpen = true;
let crosswordPlacements = [];
let crosswordBounds = { minR: 0, maxR: 0, minC: 0, maxC: 0 };
let wheelLetters = [];
let wheelCoords = [];
let selectedPath = [];
let isDraggingWheel = false;

const startScreenEl = document.getElementById("start-screen");
const settingsScreenEl = document.getElementById("settings-screen");
const gameScreenEl = document.getElementById("game-screen");
const startGameBtn = document.getElementById("start-game-btn");
const openSettingsBtn = document.getElementById("open-settings-btn");
const closeSettingsBtn = document.getElementById("close-settings-btn");
const backToMenuBtn = document.getElementById("back-to-menu-btn");
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const soundToggleBtn = document.getElementById("sound-toggle-btn");
const gameThemeBtn = document.getElementById("game-theme-btn");
const gameSoundBtn = document.getElementById("game-sound-btn");
const resetStatsBtn = document.getElementById("reset-stats-btn");
const resetFeedbackEl = document.getElementById("reset-feedback-msg");
const settingsStatsPreviewEl = document.getElementById("settings-stats-preview");
const careerSummaryBarEl = document.getElementById("career-summary-bar");

const scoreEl = document.getElementById("score");
const streakEl = document.getElementById("streak");
const bestEl = document.getElementById("best");
const timerEl = document.getElementById("timer");
const roundCounterEl = document.getElementById("round-counter");
const foundCounterEl = document.getElementById("found-counter");
const progressFillEl = document.getElementById("progress-fill");
const categoryEl = document.getElementById("category");
const clueEl = document.getElementById("clue");
const wordSlotsEl = document.getElementById("word-slots");
const subwordsBoardEl = document.getElementById("subwords-board");
const bonusWordsBoxEl = document.getElementById("bonus-words-box");
const hintBtn = document.getElementById("hint-btn");
const eliminateBtn = document.getElementById("eliminate-btn");
const messageEl = document.getElementById("message");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const containerEl = document.querySelector(".game-container");

const tracePreviewEl = document.getElementById("trace-preview");
const letterWheelEl = document.getElementById("letter-wheel");
const wheelNodesEl = document.getElementById("wheel-nodes");
const wheelLinesEl = document.getElementById("wheel-lines");
const wheelActiveLineEl = document.getElementById("wheel-active-line");
const shuffleWheelBtn = document.getElementById("shuffle-wheel-btn");

let dailyEntryBtn = null;
let dailyHeaderCardEl = null;
let dailyTagEl = null;
let dailySubNoteEl = null;

function clearDailyReturnTimer() {
  if (dailyReturnTimer) {
    clearTimeout(dailyReturnTimer);
    dailyReturnTimer = null;
  }
}

function scheduleDailyReturnToMenu(delayMs = 5000) {
  clearDailyReturnTimer();
  dailyReturnTimer = setTimeout(() => {
    dailyReturnTimer = null;
    if (currentMode === "daily" && gameScreenEl && !gameScreenEl.classList.contains("hidden")) {
      openStartScreen();
    }
  }, delayMs);
}

function t() {
  return UI_TEXTS[currentLang] || UI_TEXTS.tr;
}

function normalizeTR(text) {
  const raw = String(text || "").trim();
  if (currentLang === "en") return raw.toUpperCase();
  return raw.replace(/i/g, "İ").replace(/ı/g, "I").toLocaleUpperCase("tr-TR");
}

function isBlockedNonWord(word) {
  const blockset = currentLang === "en" ? NON_WORDS_BLOCKLIST_EN : NON_WORDS_BLOCKLIST_TR;
  return blockset.has(word);
}

function loadLangPref() {
  try {
    return localStorage.getItem(LANG_KEY) === "en" ? "en" : "tr";
  } catch (e) {
    return "tr";
  }
}

function loadSoundPref() {
  try {
    const v = localStorage.getItem(SOUND_KEY);
    return v === null ? true : v === "true";
  } catch (e) {
    return true;
  }
}

function saveSoundPref() {
  try {
    localStorage.setItem(SOUND_KEY, String(soundEnabled));
  } catch (e) {}
  syncSoundButtons();
}

function syncSoundButtons() {
  const loc = t();
  if (soundToggleBtn) soundToggleBtn.textContent = soundEnabled ? loc.soundOnTop : loc.soundOffTop;
  if (gameSoundBtn) gameSoundBtn.textContent = soundEnabled ? "🔊" : "🔇";
  document.querySelectorAll("[data-sound-choice]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.soundChoice === String(soundEnabled));
  });
}

function playSfx(freq, duration = 0.12, type = "sine", targetFreq = null) {
  if (!soundEnabled) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    if (targetFreq) osc.frequency.exponentialRampToValueAtTime(targetFreq, audioCtx.currentTime + duration);
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (e) {}
}

function styleDailyEntryButton() {
  if (!dailyEntryBtn) return;
  const isLight = document.body.classList.contains("light-theme");

  if (startGameBtn) {
    dailyEntryBtn.className = `${startGameBtn.className} daily-entry-btn`.trim();
  }

  dailyEntryBtn.style.width = "100%";
  dailyEntryBtn.style.marginTop = "10px";
  dailyEntryBtn.style.padding = "14px 20px";
  dailyEntryBtn.style.borderRadius = "14px";
  dailyEntryBtn.style.fontSize = "1rem";
  dailyEntryBtn.style.fontWeight = "600";
  dailyEntryBtn.style.letterSpacing = "0.2px";
  dailyEntryBtn.style.cursor = "pointer";
  dailyEntryBtn.style.transition = "transform 0.16s ease, box-shadow 0.2s ease, background 0.2s ease, border-color 0.2s ease";

  if (isLight) {
    dailyEntryBtn.style.background = "rgba(124, 58, 237, 0.08)";
    dailyEntryBtn.style.color = "#4c1d95";
    dailyEntryBtn.style.border = "1.5px solid rgba(124, 58, 237, 0.32)";
    dailyEntryBtn.style.boxShadow = "0 6px 18px rgba(124, 58, 237, 0.10)";
  } else {
    dailyEntryBtn.style.background = "rgba(255, 255, 255, 0.06)";
    dailyEntryBtn.style.color = "#f5f3ff";
    dailyEntryBtn.style.border = "1.5px solid rgba(236, 72, 153, 0.42)";
    dailyEntryBtn.style.boxShadow = "0 8px 22px rgba(15, 7, 36, 0.35)";
  }
}

function ensureDailyHeaderCard() {
  if (!containerEl) return;
  if (!dailyHeaderCardEl) {
    dailyHeaderCardEl = document.createElement("div");
    dailyHeaderCardEl.className = "daily-edition-banner";

    dailyTagEl = document.createElement("span");
    dailyTagEl.className = "daily-edition-tag";

    dailySubNoteEl = document.createElement("span");
    dailySubNoteEl.className = "daily-edition-note";

    dailyHeaderCardEl.appendChild(dailyTagEl);
    dailyHeaderCardEl.appendChild(dailySubNoteEl);

    const anchor = roundCounterEl ? roundCounterEl.parentNode : containerEl.firstChild;
    if (anchor && anchor.parentNode === containerEl) {
      containerEl.insertBefore(dailyHeaderCardEl, anchor);
    } else {
      containerEl.prepend(dailyHeaderCardEl);
    }
  }
}

function applyDailyEditionDesign() {
  ensureDailyHeaderCard();
  const loc = t();
  const isDaily = currentMode === "daily";
  const isLight = document.body.classList.contains("light-theme");
  document.body.classList.toggle("daily-edition-mode", isDaily);

  if (dailyTagEl) dailyTagEl.textContent = loc.dailyTag;
  if (dailySubNoteEl) dailySubNoteEl.textContent = loc.dailySubNote;

  if (dailyHeaderCardEl) {
    dailyHeaderCardEl.style.display = isDaily ? "flex" : "none";
    dailyHeaderCardEl.style.alignItems = "center";
    dailyHeaderCardEl.style.justifyContent = "space-between";
    dailyHeaderCardEl.style.gap = "10px";
    dailyHeaderCardEl.style.padding = "10px 14px";
    dailyHeaderCardEl.style.marginBottom = "12px";
    dailyHeaderCardEl.style.borderRadius = "16px";
    dailyHeaderCardEl.style.background = isLight
      ? "linear-gradient(135deg, rgba(124, 58, 237, 0.11), rgba(236, 72, 153, 0.08))"
      : "linear-gradient(135deg, rgba(139, 92, 246, 0.18), rgba(236, 72, 153, 0.14))";
    dailyHeaderCardEl.style.border = isLight
      ? "1px solid rgba(124, 58, 237, 0.24)"
      : "1px solid rgba(244, 114, 182, 0.32)";
  }

  if (dailyTagEl) {
    dailyTagEl.style.fontSize = "0.72rem";
    dailyTagEl.style.fontWeight = "700";
    dailyTagEl.style.letterSpacing = "0.08em";
    dailyTagEl.style.padding = "4px 9px";
    dailyTagEl.style.borderRadius = "999px";
    dailyTagEl.style.background = isLight ? "rgba(124, 58, 237, 0.15)" : "rgba(244, 114, 182, 0.22)";
    dailyTagEl.style.color = isLight ? "#5b21b6" : "#fbcfe8";
  }

  if (dailySubNoteEl) {
    dailySubNoteEl.style.fontSize = "0.78rem";
    dailySubNoteEl.style.opacity = "0.85";
  }

  const modeGroup = document.querySelector(".mode-selector") || document.querySelector(".mode-bar");
  if (modeGroup) modeGroup.style.display = isDaily ? "none" : "";

  if (streakEl) streakEl.style.display = isDaily ? "none" : "";

  const extraPanel = containerEl ? containerEl.querySelector(".extra-words-panel") : null;
  if (extraPanel) extraPanel.style.display = isDaily ? "none" : "";

  if (containerEl) {
    if (isDaily) {
      containerEl.style.borderRadius = "26px";
      containerEl.style.paddingBottom = "24px";
      containerEl.style.border = isLight
        ? "1.5px solid rgba(124, 58, 237, 0.22)"
        : "1.5px solid rgba(236, 72, 153, 0.28)";
      containerEl.style.boxShadow = isLight
        ? "0 20px 44px rgba(109, 40, 217, 0.12)"
        : "0 24px 54px rgba(7, 2, 20, 0.62)";
    } else {
      containerEl.style.borderRadius = "";
      containerEl.style.paddingBottom = "";
      containerEl.style.border = "";
      containerEl.style.boxShadow = "";
    }
  }

  if (letterWheelEl) {
    if (isDaily) {
      letterWheelEl.style.marginTop = "14px";
      letterWheelEl.style.padding = "8px";
      letterWheelEl.style.borderRadius = "999px";
      letterWheelEl.style.boxShadow = isLight
        ? "inset 0 0 0 1px rgba(124, 58, 237, 0.18)"
        : "inset 0 0 0 1px rgba(244, 114, 182, 0.22)";
    } else {
      letterWheelEl.style.marginTop = "";
      letterWheelEl.style.padding = "";
      letterWheelEl.style.borderRadius = "";
      letterWheelEl.style.boxShadow = "";
    }
  }
}

function applyTheme(theme) {
  const isLight = theme === "light";
  const loc = t();
  document.body.classList.toggle("light-theme", isLight);
  document.body.classList.toggle("dark-theme", !isLight);
  if (themeToggleBtn) themeToggleBtn.textContent = isLight ? loc.themeToDark : loc.themeToLight;
  document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.themeChoice === (isLight ? "light" : "dark"));
  });
  styleDailyEntryButton();
  applyDailyEditionDesign();
  try {
    localStorage.setItem(THEME_KEY, isLight ? "light" : "dark");
  } catch (e) {}
}

function initTheme() {
  let saved = "dark";
  try {
    saved = localStorage.getItem(THEME_KEY) || "dark";
  } catch (e) {}
  applyTheme(saved);
}

function loadStatsData() {
  try {
    const raw = JSON.parse(localStorage.getItem(STATS_KEY) || "{}");
    return {
      completedLevels: Number(raw.completedLevels || 0),
      foundWords: Number(raw.foundWords || 0),
      extraWords: Number(raw.extraWords || 0)
    };
  } catch (e) {
    return { completedLevels: 0, foundWords: 0, extraWords: 0 };
  }
}

function saveStatsData() {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(statsData));
  } catch (e) {}
}

function renderCareerAndSettingsStats() {
  const loc = t();
  if (careerSummaryBarEl) {
    careerSummaryBarEl.innerHTML = `
      <div class="career-chip">
        <span class="career-chip-val">${statsData.completedLevels}</span>
        <span class="career-chip-lbl">${loc.statLevels}</span>
      </div>
      <div class="career-chip">
        <span class="career-chip-val">${statsData.foundWords}</span>
        <span class="career-chip-lbl">${loc.statFoundWords}</span>
      </div>
      <div class="career-chip">
        <span class="career-chip-val">${statsData.extraWords}</span>
        <span class="career-chip-lbl">${loc.statExtraWords}</span>
      </div>
    `;
  }

  if (settingsStatsPreviewEl) {
    settingsStatsPreviewEl.textContent = loc.recordsSummary(
      modeRecords,
      level,
      statsData.completedLevels,
      statsData.foundWords,
      statsData.extraWords
    );
  }

  if (resetStatsBtn) {
    resetStatsBtn.classList.toggle("armed", resetArmed);
    resetStatsBtn.textContent = resetArmed ? loc.resetConfirmBtn : loc.resetBtn;
  }
}

function disarmResetButton() {
  resetArmed = false;
  if (resetArmTimer) {
    clearTimeout(resetArmTimer);
    resetArmTimer = null;
  }
  renderCareerAndSettingsStats();
}

function handleResetStatsClick() {
  const loc = t();
  if (!resetArmed) {
    resetArmed = true;
    renderCareerAndSettingsStats();
    playSfx(420, 0.08, "sine");
    if (resetArmTimer) clearTimeout(resetArmTimer);
    resetArmTimer = setTimeout(() => {
      resetArmed = false;
      renderCareerAndSettingsStats();
    }, 4500);
    return;
  }

  resetArmed = false;
  if (resetArmTimer) {
    clearTimeout(resetArmTimer);
    resetArmTimer = null;
  }

  modeRecords = { classic: 0, rush: 0, hardcore: 0, daily: 0 };
  statsData = { completedLevels: 0, foundWords: 0, extraWords: 0 };
  level = 1;
  score = 0;
  streak = 0;
  freeHints = 0;

  try {
    localStorage.setItem(BEST_KEY, JSON.stringify(modeRecords));
    localStorage.setItem(STATS_KEY, JSON.stringify(statsData));
    localStorage.setItem(LEVEL_KEY, "1");
    localStorage.removeItem(DAILY_STATE_KEY);
  } catch (e) {}

  playSfx(320, 0.14, "triangle", 220);
  if (resetFeedbackEl) resetFeedbackEl.textContent = loc.resetDoneMsg;
  updateStats();
  renderCareerAndSettingsStats();
}

function cleanupOldInjectedControls() {
  document.querySelectorAll(".wheel-action-bar, .last-word-badge, .mode-btn[data-mode='daily']").forEach((el) => el.remove());
}

function ensureStartScreenDailyButton() {
  if (!startScreenEl) return;
  if (!dailyEntryBtn) {
    dailyEntryBtn = document.createElement("button");
    dailyEntryBtn.type = "button";
    dailyEntryBtn.id = "daily-puzzle-btn";
    dailyEntryBtn.addEventListener("click", openDailyPuzzleScreen);
    dailyEntryBtn.addEventListener("mouseenter", () => {
      dailyEntryBtn.style.transform = "translateY(-1px)";
      dailyEntryBtn.style.borderColor = "rgba(236, 72, 153, 0.85)";
    });
    dailyEntryBtn.addEventListener("mouseleave", () => {
      dailyEntryBtn.style.transform = "translateY(0)";
      styleDailyEntryButton();
    });
  }

  if (startGameBtn && startGameBtn.parentNode) {
    startGameBtn.insertAdjacentElement("afterend", dailyEntryBtn);
  } else if (!dailyEntryBtn.parentNode) {
    startScreenEl.appendChild(dailyEntryBtn);
  }

  styleDailyEntryButton();
}

function applyLocalizedTexts() {
  cleanupOldInjectedControls();
  ensureStartScreenDailyButton();
  const loc = t();
  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText("brand-title", loc.brandTitle);
  setText("brand-subtitle", loc.brandSubtitle);
  setText("start-game-btn", loc.startGame);
  if (dailyEntryBtn) dailyEntryBtn.textContent = loc.dailyEntryBtn;
  setText("open-settings-btn", loc.settingsBtn);
  setText("close-settings-btn", loc.backBtn);
  setText("back-to-menu-btn", loc.menuBtn);
  setText("settings-title-badge", loc.settingsTitle);
  setText("lang-label", loc.langLabel);
  setText("theme-setting-label", loc.themeLabel);
  setText("sound-setting-label", loc.soundLabel);
  setText("reset-setting-label", loc.resetLabel);
  setText("theme-dark-btn", loc.darkBtn);
  setText("theme-light-btn", loc.lightBtn);
  setText("sound-on-btn", loc.soundOnBtn);
  setText("sound-off-btn", loc.soundOffBtn);
  setText("progress-label", loc.progressLabel);
  if (shuffleWheelBtn) shuffleWheelBtn.textContent = loc.shuffleBtn;
  if (nextBtn) nextBtn.textContent = loc.nextLevelBtn;
  if (restartBtn) restartBtn.textContent = loc.restartBtn;

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    if (btn.dataset.mode === "classic") btn.textContent = loc.modeClassic;
    if (btn.dataset.mode === "rush") btn.textContent = loc.modeRush;
    if (btn.dataset.mode === "hardcore") btn.textContent = loc.modeHardcore;
  });

  const isLight = document.body.classList.contains("light-theme");
  if (themeToggleBtn) themeToggleBtn.textContent = isLight ? loc.themeToDark : loc.themeToLight;
  syncSoundButtons();
  updateStats();
  renderExtraWordsBox();
  renderCareerAndSettingsStats();
  applyDailyEditionDesign();
}

function setLanguage(langKey) {
  if (!UI_TEXTS[langKey]) return;
  currentLang = langKey;
  document.documentElement.lang = langKey;
  try {
    localStorage.setItem(LANG_KEY, langKey);
  } catch (e) {}
  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === langKey);
  });
  applyLocalizedTexts();
  recordTodayVisit();
  if (gameScreenEl && !gameScreenEl.classList.contains("hidden")) {
    loadRound();
  }
}

function formatDateKey(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, "0");
  const d = String(dateObj.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function getTodayDateKey() {
  return formatDateKey(new Date());
}

function getDailySeedIndex(dateKey, totalCount) {
  if (totalCount <= 0) return 0;
  let hash = 0;
  for (let i = 0; i < dateKey.length; i++) {
    hash = (hash * 31 + dateKey.charCodeAt(i)) >>> 0;
  }
  return hash % totalCount;
}

function loadDailyProgressForKey(dateKey) {
  try {
    const raw = JSON.parse(localStorage.getItem(DAILY_STATE_KEY) || "{}");
    if (raw && raw.dateKey === dateKey) return raw;
    return null;
  } catch (e) {
    return null;
  }
}

function saveDailyProgress() {
  if (currentMode !== "daily") return;
  const dateKey = getTodayDateKey();
  try {
    localStorage.setItem(
      DAILY_STATE_KEY,
      JSON.stringify({
        dateKey,
        score,
        streak,
        freeHints,
        foundSubwords,
        lastFoundWord,
        extraFoundWords,
        hintOpenedCellKeys: [...hintOpenedCellKeys],
        openedCellKeys: [...openedCellKeys],
        manualCellPicksRemaining,
        eliminatedWheelIndices,
        roundOver
      })
    );
  } catch (e) {}
}

function recordTodayVisit() {
  const todayKey = formatDateKey(new Date());
  let list = [];
  try {
    list = JSON.parse(localStorage.getItem(VISIT_DAYS_KEY) || "[]");
  } catch (e) {
    list = [];
  }
  if (!list.includes(todayKey)) {
    list.push(todayKey);
    try {
      localStorage.setItem(VISIT_DAYS_KEY, JSON.stringify(list));
    } catch (e) {}
  }
  renderVisitCalendar(new Set(list), todayKey);
}

function renderVisitCalendar(visitedSet, todayKey) {
  const grid = document.getElementById("visit-calendar-grid");
  const monthLabel = document.getElementById("calendar-month-label");
  const summaryLabel = document.getElementById("visit-summary-label");
  if (!grid) return;

  const loc = t();
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startOffset = (firstDay.getDay() + 6) % 7;

  if (monthLabel) monthLabel.textContent = now.toLocaleDateString(loc.locale, { month: "long", year: "numeric" });
  let monthVisits = 0;
  grid.innerHTML = "";

  for (let i = 0; i < startOffset; i++) {
    const emptyEl = document.createElement("div");
    emptyEl.className = "cal-day empty";
    grid.appendChild(emptyEl);
  }
  for (let day = 1; day <= lastDay.getDate(); day++) {
    const dObj = new Date(year, month, day);
    const key = formatDateKey(dObj);
    const isVisited = visitedSet.has(key);
    if (isVisited) monthVisits += 1;
    const cell = document.createElement("div");
    cell.className = "cal-day";
    if (isVisited) cell.classList.add("visited");
    if (key === todayKey) cell.classList.add("today");
    cell.textContent = String(day);
    grid.appendChild(cell);
  }
  if (summaryLabel) summaryLabel.textContent = loc.monthVisits(monthVisits);
}

function loadSavedLevel() {
  try {
    const n = Number(localStorage.getItem(LEVEL_KEY) || "1");
    return Number.isFinite(n) && n >= 1 ? n : 1;
  } catch (e) {
    return 1;
  }
}

function saveLevel() {
  try {
    localStorage.setItem(LEVEL_KEY, String(level));
  } catch (e) {}
}

function loadModeRecords() {
  try {
    const raw = JSON.parse(localStorage.getItem(BEST_KEY) || "{}");
    return {
      classic: Number(raw.classic || 0),
      rush: Number(raw.rush || 0),
      hardcore: Number(raw.hardcore || 0),
      daily: Number(raw.daily || 0)
    };
  } catch (e) {
    return { classic: 0, rush: 0, hardcore: 0, daily: 0 };
  }
}

function saveBest() {
  if (!Object.prototype.hasOwnProperty.call(modeRecords, currentMode)) {
    modeRecords[currentMode] = 0;
  }
  if (score > modeRecords[currentMode]) {
    modeRecords[currentMode] = score;
    try {
      localStorage.setItem(BEST_KEY, JSON.stringify(modeRecords));
    } catch (e) {}
  }
}

function stopCountdown() {
  if (countdownTimer) {
    clearInterval(countdownTimer);
    countdownTimer = null;
  }
}

function startCountdown() {
  stopCountdown();
  const cfg = MODES[currentMode];
  if (!cfg || !cfg.timed) {
    if (timerEl) timerEl.style.display = "none";
    return;
  }
  timeLeft = cfg.duration;
  if (timerEl) {
    timerEl.style.display = "";
    timerEl.textContent = `${timeLeft}s`;
  }
  countdownTimer = setInterval(() => {
    if (roundOver) return stopCountdown();
    timeLeft -= 1;
    if (timerEl) timerEl.textContent = `${Math.max(0, timeLeft)}s`;
    if (timeLeft <= 0) {
      stopCountdown();
      finishRound(false, t().timeUp);
    }
  }, 1000);
}

let extraTriggerBtn = null;
let extraPopoverEl = null;
let extraChipsWrapEl = null;
let extraAlertEl = null;
let levelBannerEl = null;
let levelBannerTitleEl = null;
let levelBannerSubEl = null;

function initUIExtras() {
  const host = containerEl || document.body;
  if (bonusWordsBoxEl) bonusWordsBoxEl.classList.add("hidden");

  if (!host.querySelector(".extra-words-panel")) {
    const panel = document.createElement("div");
    panel.className = "extra-words-panel";

    extraTriggerBtn = document.createElement("button");
    extraTriggerBtn.type = "button";
    extraTriggerBtn.className = "extra-words-trigger";

    extraPopoverEl = document.createElement("div");
    extraPopoverEl.className = "extra-words-popover";

    extraChipsWrapEl = document.createElement("div");
    extraChipsWrapEl.className = "extra-words-chips";

    extraPopoverEl.appendChild(extraChipsWrapEl);
    panel.appendChild(extraTriggerBtn);
    panel.appendChild(extraPopoverEl);

    const anchor = subwordsBoardEl || wordSlotsEl;
    if (anchor && anchor.parentNode === host) host.insertBefore(panel, anchor);
    else host.appendChild(panel);

    extraTriggerBtn.addEventListener("click", () => {
      isExtraPopoverOpen = !isExtraPopoverOpen;
      renderExtraWordsBox();
    });
  }

  if (!levelBannerEl) {
    levelBannerEl = document.createElement("div");
    levelBannerEl.className = "level-complete-banner hidden";
    levelBannerTitleEl = document.createElement("div");
    levelBannerTitleEl.className = "level-complete-title";
    levelBannerSubEl = document.createElement("div");
    levelBannerSubEl.className = "level-complete-subtitle";
    levelBannerEl.appendChild(levelBannerTitleEl);
    levelBannerEl.appendChild(levelBannerSubEl);

    if (nextBtn && nextBtn.parentNode) nextBtn.parentNode.insertBefore(levelBannerEl, nextBtn);
    else host.appendChild(levelBannerEl);
  }
}

function renderExtraWordsBox() {
  initUIExtras();
  if (!extraTriggerBtn || !extraPopoverEl || !extraChipsWrapEl) return;
  const loc = t();
  const count = extraFoundWords.length;
  const cycles = Math.floor(count / EXTRA_MILESTONE_STEP);
  const inCycle = count % EXTRA_MILESTONE_STEP;

  extraTriggerBtn.textContent = cycles > 0 ? loc.extraBtnDone(count, cycles) : loc.extraBtnCycle(inCycle, EXTRA_MILESTONE_STEP);
  extraPopoverEl.classList.toggle("hidden", !isExtraPopoverOpen);
  extraChipsWrapEl.innerHTML = "";

  if (count === 0) {
    const empty = document.createElement("span");
    empty.className = "extra-words-empty";
    empty.textContent = loc.extraEmpty(EXTRA_MILESTONE_STEP);
    extraChipsWrapEl.appendChild(empty);
  } else {
    extraFoundWords.forEach((w) => {
      const chip = document.createElement("span");
      chip.className = "extra-word-chip";
      chip.textContent = w;
      extraChipsWrapEl.appendChild(chip);
    });
  }

  if (!extraAlertEl && extraPopoverEl.parentNode) {
    extraAlertEl = document.createElement("div");
    extraAlertEl.className = "extra-complete-alert hidden";
    extraPopoverEl.parentNode.insertBefore(extraAlertEl, extraPopoverEl.nextSibling);
  }
  if (extraAlertEl) {
    if (!roundOver && manualCellPicksRemaining > 0) {
      extraAlertEl.textContent = loc.extraMilestoneAlert(cycles * EXTRA_MILESTONE_STEP, manualCellPicksRemaining);
      extraAlertEl.classList.remove("hidden");
    } else {
      extraAlertEl.classList.add("hidden");
    }
  }
  applyDailyEditionDesign();
}

function setLevelBanner(visible, title = "", subtitle = "") {
  initUIExtras();
  if (!levelBannerEl) return;
  if (!visible) return levelBannerEl.classList.add("hidden");
  if (levelBannerTitleEl) levelBannerTitleEl.textContent = title;
  if (levelBannerSubEl) levelBannerSubEl.textContent = subtitle;
  levelBannerEl.classList.remove("hidden");
}

function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function canBuildFromLetters(candidateWord, availableLetters) {
  const counts = {};
  for (const ch of availableLetters) counts[ch] = (counts[ch] || 0) + 1;
  for (const ch of candidateWord) {
    if (!counts[ch]) return false;
    counts[ch] -= 1;
  }
  return true;
}

function mergeLetterCounts(wordsList) {
  const maxCounts = {};
  for (const w of wordsList) {
    const local = {};
    for (const ch of w) local[ch] = (local[ch] || 0) + 1;
    for (const [ch, cnt] of Object.entries(local)) maxCounts[ch] = Math.max(maxCounts[ch] || 0, cnt);
  }
  const out = [];
  for (const [ch, cnt] of Object.entries(maxCounts)) {
    for (let i = 0; i < cnt; i++) out.push(ch);
  }
  return out;
}

function generateCrosswordPlacements(words) {
  const cleanWords = words
    .map(normalizeTR)
    .filter((w) => w && !isBlockedNonWord(w))
    .slice(0, TOTAL_LEVEL_WORDS);
  const gridMap = new Map();
  const placements = [];
  const keyOf = (r, c) => `${r},${c}`;

  function placeWordAt(word, r, c, dir) {
    for (let i = 0; i < word.length; i++) {
      const rr = dir === "V" ? r + i : r;
      const cc = dir === "H" ? c + i : c;
      const k = keyOf(rr, cc);
      const ex = gridMap.get(k);
      if (ex) ex.words.push(word);
      else gridMap.set(k, { char: word[i], words: [word] });
    }
    placements.push({ word, r, c, dir });
  }

  function canPlaceAt(word, r, c, dir, requireIntersection) {
    let intersections = 0;
    for (let i = 0; i < word.length; i++) {
      const rr = dir === "V" ? r + i : r;
      const cc = dir === "H" ? c + i : c;
      const ch = word[i];
      const ex = gridMap.get(keyOf(rr, cc));
      if (ex) {
        if (ex.char !== ch) return false;
        intersections += 1;
      } else {
        const adj = dir === "H"
          ? [gridMap.get(keyOf(rr - 1, cc)), gridMap.get(keyOf(rr + 1, cc))]
          : [gridMap.get(keyOf(rr, cc - 1)), gridMap.get(keyOf(rr, cc + 1))];
        if (adj.some(Boolean)) return false;
      }
      if (i === 0) {
        const before = dir === "H" ? gridMap.get(keyOf(rr, cc - 1)) : gridMap.get(keyOf(rr - 1, cc));
        if (before) return false;
      }
      if (i === word.length - 1) {
        const after = dir === "H" ? gridMap.get(keyOf(rr, cc + 1)) : gridMap.get(keyOf(rr + 1, cc));
        if (after) return false;
      }
    }
    return !requireIntersection || intersections > 0;
  }

  if (cleanWords.length > 0) placeWordAt(cleanWords[0], 0, 0, "H");

  for (let wIdx = 1; wIdx < cleanWords.length; wIdx++) {
    const word = cleanWords[wIdx];
    let placed = false;

    for (let i = 0; i < word.length && !placed; i++) {
      const ch = word[i];
      for (const [k, cell] of [...gridMap.entries()]) {
        if (cell.char !== ch) continue;
        const [er, ec] = k.split(",").map(Number);
        const hasHoriz = placements.some((p) => p.dir === "H" && p.r === er && ec >= p.c && ec < p.c + p.word.length);
        const dir = hasHoriz ? "V" : "H";
        const sr = dir === "V" ? er - i : er;
        const sc = dir === "H" ? ec - i : ec;
        if (canPlaceAt(word, sr, sc, dir, true)) {
          placeWordAt(word, sr, sc, dir);
          placed = true;
          break;
        }
      }
    }

    if (!placed) {
      let maxRow = 0;
      for (const k of gridMap.keys()) {
        const rr = Number(k.split(",")[0]);
        if (rr > maxRow) maxRow = rr;
      }
      placeWordAt(word, maxRow + 1, 0, "H");
    }
  }

  let minR = 0, maxR = 0, minC = 0, maxC = 0;
  if (gridMap.size > 0) {
    minR = Infinity; maxR = -Infinity; minC = Infinity; maxC = -Infinity;
    for (const k of gridMap.keys()) {
      const [rr, cc] = k.split(",").map(Number);
      if (rr < minR) minR = rr;
      if (rr > maxR) maxR = rr;
      if (cc < minC) minC = cc;
      if (cc > maxC) maxC = cc;
    }
  }
  return { placements, bounds: { minR, maxR, minC, maxC } };
}

function getSets() {
  if (currentLang === "en" && typeof CROSSWORD_SETS_EN !== "undefined") return CROSSWORD_SETS_EN;
  if (typeof CROSSWORD_SETS_TR !== "undefined") return CROSSWORD_SETS_TR;
  return [{ category: "GENEL", clue: "Zamanı ölçmeye yarayan alet.", mainWord: "SAAT", words: ["SAAT", "AT", "TAS", "PAS", "SAP"] }];
}

function getRandomSet() {
  if (currentMode === "daily") {
    const sets = getSets();
    const dateKey = getTodayDateKey();
    const idx = getDailySeedIndex(`${dateKey}:${currentLang}`, sets.length);
    return sets[idx];
  }
  if (typeof getLevelPuzzleSet === "function") {
    return getLevelPuzzleSet(level, currentLang, lastWord);
  }
  const sets = getSets();
  const filtered = sets.filter((s) => normalizeTR(s.mainWord) !== lastWord);
  const pool = filtered.length > 0 ? filtered : sets;
  return pool[Math.floor(Math.random() * pool.length)];
}

function computeWheelPositions(count) {
  const size = 240;
  const center = size / 2;
  const radius = 82;
  const coords = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 - Math.PI / 2;
    const x = center + Math.cos(angle) * radius;
    const y = center + Math.sin(angle) * radius;
    coords.push({ x, y, leftPct: `${(x / size) * 100}%`, topPct: `${(y / size) * 100}%` });
  }
  return coords;
}

function updateTracePreview() {
  if (!tracePreviewEl) return;
  const w = selectedPath.map((idx) => wheelLetters[idx]).join("");
  tracePreviewEl.textContent = w || "···";
}

function renderWheelArrows() {
  if (!wheelLinesEl) return;
  wheelLinesEl.innerHTML = "";
  const ns = "http://www.w3.org/2000/svg";
  for (let i = 0; i < selectedPath.length - 1; i++) {
    const a = wheelCoords[selectedPath[i]];
    const b = wheelCoords[selectedPath[i + 1]];
    if (!a || !b) continue;
    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", a.x.toFixed(1));
    line.setAttribute("y1", a.y.toFixed(1));
    line.setAttribute("x2", b.x.toFixed(1));
    line.setAttribute("y2", b.y.toFixed(1));
    line.setAttribute("stroke", "url(#traceGrad)");
    line.setAttribute("stroke-width", "5");
    line.setAttribute("stroke-linecap", "round");
    line.setAttribute("marker-end", "url(#arrowHead)");
    wheelLinesEl.appendChild(line);
  }
}

function syncWheelNodeStates() {
  if (!wheelNodesEl) return;
  wheelNodesEl.querySelectorAll(".wheel-node").forEach((node) => {
    const idx = Number(node.dataset.index);
    node.classList.toggle("selected", selectedPath.includes(idx));
    node.classList.toggle("eliminated", eliminatedWheelIndices.includes(idx));
  });
  renderWheelArrows();
  updateTracePreview();
}

function renderWheel() {
  if (!wheelNodesEl) return;
  selectedPath = [];
  if (wheelActiveLineEl) wheelActiveLineEl.setAttribute("opacity", "0");
  wheelCoords = computeWheelPositions(wheelLetters.length);
  wheelNodesEl.innerHTML = "";
  wheelLetters.forEach((letter, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "wheel-node";
    btn.dataset.index = String(idx);
    btn.style.left = wheelCoords[idx].leftPct;
    btn.style.top = wheelCoords[idx].topPct;
    btn.textContent = letter;
    wheelNodesEl.appendChild(btn);
  });
  syncWheelNodeStates();
}

function shuffleWheelLetters() {
  if (roundOver || wheelLetters.length <= 1) return;

  const prevOrder = wheelLetters.join("|");
  let nextLetters = shuffleArray(wheelLetters);
  let guard = 0;
  while (nextLetters.join("|") === prevOrder && guard < 10) {
    nextLetters = shuffleArray(wheelLetters);
    guard += 1;
  }

  const nextEliminated = [];
  eliminatedWheelIndices.forEach((oldIdx) => {
    const oldChar = wheelLetters[oldIdx];
    const targetIdx = nextLetters.findIndex((ch, i) => ch === oldChar && !nextEliminated.includes(i));
    if (targetIdx !== -1) nextEliminated.push(targetIdx);
  });

  wheelLetters = nextLetters;
  eliminatedWheelIndices = nextEliminated;
  selectedPath = [];
  playSfx(480, 0.09, "triangle", 720);
  renderWheel();
}

function getWheelPointFromClient(clientX, clientY) {
  if (!letterWheelEl) return null;
  const rect = letterWheelEl.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;
  return { x: ((clientX - rect.left) / rect.width) * 240, y: ((clientY - rect.top) / rect.height) * 240 };
}

function findNodeAtPoint(pt) {
  if (!pt) return -1;
  for (let i = 0; i < wheelCoords.length; i++) {
    if (eliminatedWheelIndices.includes(i)) continue;
    if (Math.hypot(pt.x - wheelCoords[i].x, pt.y - wheelCoords[i].y) <= 30) return i;
  }
  return -1;
}

function updateActivePointerLine(pt) {
  if (!wheelActiveLineEl) return;
  if (!isDraggingWheel || selectedPath.length === 0 || !pt) {
    wheelActiveLineEl.setAttribute("opacity", "0");
    return;
  }
  const last = wheelCoords[selectedPath[selectedPath.length - 1]];
  if (!last) return;
  wheelActiveLineEl.setAttribute("x1", last.x.toFixed(1));
  wheelActiveLineEl.setAttribute("y1", last.y.toFixed(1));
  wheelActiveLineEl.setAttribute("x2", pt.x.toFixed(1));
  wheelActiveLineEl.setAttribute("y2", pt.y.toFixed(1));
  wheelActiveLineEl.setAttribute("opacity", "0.85");
}

function finishWheelTrace() {
  if (!isDraggingWheel) return;
  isDraggingWheel = false;
  if (wheelActiveLineEl) wheelActiveLineEl.setAttribute("opacity", "0");
  const formedWord = selectedPath.map((idx) => wheelLetters[idx]).join("");
  selectedPath = [];
  syncWheelNodeStates();
  if (formedWord && !roundOver) processGuess(formedWord);
}

function updateStats() {
  saveBest();
  saveLevel();
  const loc = t();
  if (scoreEl) scoreEl.textContent = `${loc.scoreLabel}: ${score}`;
  if (streakEl) streakEl.textContent = `${loc.streakLabel}: ${streak} (x${(1 + streak * 0.1).toFixed(1)})`;
  if (bestEl) bestEl.textContent = `${loc.bestLabel}: ${modeRecords[currentMode] || 0}`;

  const dateKey = getTodayDateKey();
  const modeTitle =
    currentMode === "daily"
      ? loc.modeLabelDaily(dateKey)
      : currentMode === "rush"
        ? loc.modeLabelRush
        : currentMode === "hardcore"
          ? loc.modeLabelHardcore
          : loc.modeLabelClassic;
  if (roundCounterEl) {
    roundCounterEl.textContent =
      currentMode === "daily" ? modeTitle : `${loc.levelPrefix} ${level} • ${modeTitle}`;
  }

  const totalTargets = targetWordsList.length || TOTAL_LEVEL_WORDS;
  const doneCount = foundSubwords.length;
  if (foundCounterEl) foundCounterEl.textContent = `${doneCount} / ${totalTargets} ${loc.wordsUnit}`;
  if (progressFillEl) progressFillEl.style.width = `${Math.min(100, Math.round((doneCount / totalTargets) * 100))}%`;

  if (hintBtn) {
    hintBtn.disabled = roundOver;
    hintBtn.textContent = freeHints > 0 ? loc.freeHintBtn(freeHints) : loc.hintBtn(HINT_COST);
  }
  if (eliminateBtn) {
    eliminateBtn.disabled = roundOver;
    eliminateBtn.textContent = freeHints > 0 ? loc.freeEliminateBtn(freeHints) : loc.eliminateBtn(ELIMINATE_COST);
  }
  renderCareerAndSettingsStats();
  applyDailyEditionDesign();
}

function isCellCurrentlyOpen(cellKey, info) {
  if (roundOver) return true;
  if (openedCellKeys.has(cellKey) || hintOpenedCellKeys.has(cellKey)) return true;
  if (revealedCharsSet.has(info.char)) return true;
  return info.items.some((it) => foundSubwords.includes(it.word) || (it.isMain && revealedLetters.includes(it.index)));
}

function handleManualCellPick(cellKey, info) {
  if (roundOver || manualCellPicksRemaining <= 0 || openedCellKeys.has(cellKey)) return;
  openedCellKeys.add(cellKey);
  hintOpenedCellKeys.add(cellKey);
  manualCellPicksRemaining -= 1;
  playSfx(659.25, 0.14, "triangle", 987.77);
  setMessage(t().cellOpened(info.char));
  renderExtraWordsBox();
  renderCrosswordBoard();
  saveDailyProgress();
}

function renderCrosswordBoard() {
  const host = subwordsBoardEl || wordSlotsEl;
  if (!host) return;
  host.innerHTML = "";

  const grid = document.createElement("div");
  grid.className = "crossword-grid";
  const { minR, maxR, minC, maxC } = crosswordBounds;
  const cols = Math.max(1, maxC - minC + 1);
  grid.style.gridTemplateColumns = `repeat(${cols}, 34px)`;

  const cellData = new Map();
  crosswordPlacements.forEach((p, pIdx) => {
    for (let i = 0; i < p.word.length; i++) {
      const rr = p.dir === "V" ? p.r + i : p.r;
      const cc = p.dir === "H" ? p.c + i : p.c;
      const k = `${rr},${cc}`;
      if (!cellData.has(k)) cellData.set(k, { char: p.word[i], items: [] });
      cellData.get(k).items.push({ word: p.word, index: i, isMain: pIdx === 0 });
    }
  });

  const canPickNow = !roundOver && manualCellPicksRemaining > 0;
  for (let r = minR; r <= maxR; r++) {
    for (let c = minC; c <= maxC; c++) {
      const cellKey = `${r},${c}`;
      const cellEl = document.createElement("div");
      const info = cellData.get(cellKey);
      if (!info) {
        cellEl.className = "cw-cell empty";
      } else {
        cellEl.className = "cw-cell slot";
        if (isCellCurrentlyOpen(cellKey, info)) {
          cellEl.textContent = info.char;
          cellEl.classList.add("revealed");
          if (lastFoundWord && info.items.some((it) => it.word === lastFoundWord)) {
            cellEl.classList.add("just-found");
          }
          if (!roundOver && hintOpenedCellKeys.has(cellKey)) cellEl.classList.add("hint-opened");
        } else if (canPickNow) {
          cellEl.classList.add("pickable");
          cellEl.addEventListener("click", () => handleManualCellPick(cellKey, info));
        }
      }
      grid.appendChild(cellEl);
    }
  }
  host.appendChild(grid);
}

function setMessage(text) {
  if (messageEl) messageEl.textContent = text;
}

function triggerShake() {
  if (!containerEl) return;
  containerEl.classList.remove("shake");
  void containerEl.offsetWidth;
  containerEl.classList.add("shake");
}

function applyComboAndTimeBonus(basePoints) {
  const cfg = MODES[currentMode] || MODES.classic;
  streak += 1;
  const comboFactor = 1 + Math.min(streak, 10) * 0.1;
  const gained = Math.round(basePoints * cfg.mult * comboFactor);
  score += gained;

  let addedSeconds = 0;
  if (cfg.timed && cfg.timeGain > 0 && !roundOver) {
    addedSeconds = cfg.timeGain + (streak >= 3 ? 2 : 0);
    timeLeft += addedSeconds;
    if (timerEl) timerEl.textContent = `${Math.max(0, timeLeft)}s`;
  }

  return { gained, addedSeconds };
}

function loadRound() {
  clearDailyReturnTimer();
  const chosen = getRandomSet();
  const words = (chosen.words || [])
    .map(normalizeTR)
    .filter((w) => w && !isBlockedNonWord(w))
    .slice(0, TOTAL_LEVEL_WORDS);
  const mainWord = normalizeTR(chosen.mainWord || words[0] || "SAAT");
  lastWord = mainWord;
  deck = [chosen];

  revealedLetters = [];
  revealedCharsSet = new Set();
  hintOpenedCellKeys = new Set();
  openedCellKeys = new Set();
  manualCellPicksRemaining = 0;
  eliminatedWheelIndices = [];
  foundSubwords = [];
  lastFoundWord = "";
  extraFoundWords = [];
  isExtraPopoverOpen = true;
  roundOver = false;
  targetWordsList = words;

  let pool = shuffleArray(mergeLetterCounts(words).slice(0, MAX_WHEEL_LETTERS));
  if (pool.join("") === mainWord && pool.length > 1) pool = [...pool.slice(1), pool[0]];
  wheelLetters = pool;

  const layout = generateCrosswordPlacements(targetWordsList);
  crosswordPlacements = layout.placements;
  crosswordBounds = layout.bounds;

  if (categoryEl) categoryEl.textContent = chosen.category || "GENERAL";
  if (clueEl) clueEl.textContent = chosen.clue || "";
  setMessage("");
  setLevelBanner(false);
  if (nextBtn) nextBtn.classList.add("hidden");
  if (restartBtn) restartBtn.classList.add("hidden");

  if (currentMode === "daily") {
    const savedDaily = loadDailyProgressForKey(getTodayDateKey());
    if (savedDaily) {
      score = Number(savedDaily.score || 0);
      streak = Number(savedDaily.streak || 0);
      freeHints = Number(savedDaily.freeHints || 0);
      foundSubwords = Array.isArray(savedDaily.foundSubwords)
        ? savedDaily.foundSubwords.filter((w) => !isBlockedNonWord(normalizeTR(w)))
        : [];
      lastFoundWord = String(savedDaily.lastFoundWord || "");
      extraFoundWords = Array.isArray(savedDaily.extraFoundWords)
        ? savedDaily.extraFoundWords.filter((w) => !isBlockedNonWord(normalizeTR(w)))
        : [];
      hintOpenedCellKeys = new Set(Array.isArray(savedDaily.hintOpenedCellKeys) ? savedDaily.hintOpenedCellKeys : []);
      openedCellKeys = new Set(Array.isArray(savedDaily.openedCellKeys) ? savedDaily.openedCellKeys : []);
      manualCellPicksRemaining = Number(savedDaily.manualCellPicksRemaining || 0);
      eliminatedWheelIndices = Array.isArray(savedDaily.eliminatedWheelIndices) ? savedDaily.eliminatedWheelIndices : [];
      roundOver = Boolean(savedDaily.roundOver);
      if (roundOver) {
        const loc = t();
        setLevelBanner(true, loc.dailyDoneTitle(getTodayDateKey()), loc.dailyDoneSub(score));
        scheduleDailyReturnToMenu(5000);
      }
    }
  }

  startCountdown();
  updateStats();
  renderExtraWordsBox();
  renderCrosswordBoard();
  renderWheel();
  applyDailyEditionDesign();
}

function goToNextLevel() {
  stopCountdown();
  clearDailyReturnTimer();
  deck = [];
  loadRound();
}

function finishRound(won, customFailReason = "") {
  if (roundOver || !deck[0]) return;
  roundOver = true;
  manualCellPicksRemaining = 0;
  stopCountdown();

  const loc = t();
  const target = normalizeTR(deck[0].mainWord);
  if (won) {
    const doneLvl = level;
    const nxtLvl = doneLvl + 1;
    streak += 1;
    if (currentMode !== "daily") {
      level = nxtLvl;
      saveLevel();
    }
    statsData.completedLevels += 1;
    saveStatsData();

    if (streak % 3 === 0) freeHints += 1;
    const cfg = MODES[currentMode] || MODES.classic;
    const gained = Math.round((80 + (streak - 1) * 15 + cfg.speedBonus) * cfg.mult);
    score += gained;
    saveBest();
    revealedLetters = [...target].map((_, i) => i);
    [...target].forEach((ch) => revealedCharsSet.add(ch));
    renderCrosswordBoard();
    playSfx(523.25, 0.14, "triangle", 783.99);
    if (currentMode === "daily") {
      setLevelBanner(true, loc.dailyDoneTitle(getTodayDateKey()), loc.dailyDoneSub(score));
      if (restartBtn) restartBtn.classList.add("hidden");
      saveDailyProgress();
      updateStats();
      scheduleDailyReturnToMenu(5000);
      return;
    } else {
      setLevelBanner(true, loc.levelDoneTitle(doneLvl), loc.levelDoneSub(gained, nxtLvl));
      if (nextBtn) nextBtn.classList.remove("hidden");
    }
  } else {
    streak = 0;
    triggerShake();
    renderCrosswordBoard();
    playSfx(260, 0.22, "sawtooth", 145);
    const pre = customFailReason ? `${customFailReason} ` : "";
    setLevelBanner(true, loc.levelFailTitle, loc.levelFailSub(pre, target));
    if (currentMode !== "daily" && nextBtn) nextBtn.classList.remove("hidden");
    saveDailyProgress();
  }
  updateStats();
  if (restartBtn) restartBtn.classList.remove("hidden");
}

function getAllValidExtraSet() {
  const sourceList = currentLang === "en"
    ? (typeof EXTRA_WORDS_EN !== "undefined" ? EXTRA_WORDS_EN : [])
    : (typeof EXTRA_WORDS_TR !== "undefined" ? EXTRA_WORDS_TR : []);
  const set = new Set(
    sourceList
      .map(normalizeTR)
      .filter((w) => w && !isBlockedNonWord(w))
  );
  const sets = getSets();
  sets.forEach((s) => {
    (s.words || []).forEach((w) => {
      const nw = normalizeTR(w);
      if (nw && !isBlockedNonWord(nw)) set.add(nw);
    });
  });
  return set;
}

function processGuess(rawGuess) {
  if (roundOver || !deck[0]) return;
  const guess = normalizeTR(rawGuess);
  if (!guess) return;
  const loc = t();

  if (isBlockedNonWord(guess)) {
    streak = 0;
    triggerShake();
    playSfx(250, 0.16, "sawtooth", 160);
    updateStats();
    saveDailyProgress();
    setMessage(loc.invalidWord(guess));
    return;
  }

  if (foundSubwords.includes(guess) || extraFoundWords.includes(guess)) {
    setMessage(loc.alreadyFound(guess));
    return;
  }
  if (targetWordsList.includes(guess)) {
    foundSubwords.push(guess);
    lastFoundWord = guess;
    statsData.foundWords += 1;
    saveStatsData();

    const { gained, addedSeconds } = applyComboAndTimeBonus(30 + guess.length * 8);
    saveBest();
    playSfx(587.33, 0.12, "triangle", 880);
    renderCrosswordBoard();
    updateStats();
    saveDailyProgress();
    if (foundSubwords.length >= targetWordsList.length) finishRound(true);
    else setMessage(loc.foundTarget(guess, gained, foundSubwords.length, targetWordsList.length, addedSeconds));
    return;
  }

  const validExtras = getAllValidExtraSet();
  if (guess.length >= 2 && canBuildFromLetters(guess, wheelLetters) && validExtras.has(guess)) {
    extraFoundWords.push(guess);
    lastFoundWord = "";
    statsData.extraWords += 1;
    saveStatsData();

    const { gained, addedSeconds } = applyComboAndTimeBonus(15 + guess.length * 5);
    saveBest();
    playSfx(660, 0.12, "sine", 980);
    if (extraFoundWords.length % EXTRA_MILESTONE_STEP === 0) manualCellPicksRemaining += 1;
    renderExtraWordsBox();
    renderCrosswordBoard();
    updateStats();
    saveDailyProgress();
    setMessage(loc.foundExtra(guess, gained, addedSeconds));
    return;
  }

  streak = 0;
  triggerShake();
  playSfx(250, 0.16, "sawtooth", 160);
  updateStats();
  saveDailyProgress();
  setMessage(loc.invalidWord(guess));
}

function revealHint() {
  if (roundOver) return;
  const loc = t();
  const cellData = new Map();
  crosswordPlacements.forEach((p, pIdx) => {
    for (let i = 0; i < p.word.length; i++) {
      const rr = p.dir === "V" ? p.r + i : p.r;
      const cc = p.dir === "H" ? p.c + i : p.c;
      const k = `${rr},${cc}`;
      if (!cellData.has(k)) cellData.set(k, { char: p.word[i], items: [] });
      cellData.get(k).items.push({ word: p.word, index: i, isMain: pIdx === 0 });
    }
  });
  const closed = [...cellData.entries()].filter(([k, info]) => !isCellCurrentlyOpen(k, info));
  if (closed.length === 0) return setMessage(loc.allCellsOpen);

  if (freeHints > 0) freeHints -= 1;
  else {
    if (score < HINT_COST) return setMessage(loc.needScore(HINT_COST));
    score -= HINT_COST;
  }
  const [pickedKey, pickedInfo] = closed[Math.floor(Math.random() * closed.length)];
  hintOpenedCellKeys.add(pickedKey);
  playSfx(493.88, 0.14, "triangle", 739.99);
  setMessage(loc.hintOpened(pickedInfo.char));
  updateStats();
  renderCrosswordBoard();
  saveDailyProgress();
}

function eliminateWrongLetters() {
  if (roundOver) return;
  const loc = t();
  const needed = new Set(targetWordsList.join(""));
  const candidates = wheelLetters
    .map((letter, idx) => ({ letter, idx }))
    .filter((item) => !needed.has(item.letter) && !eliminatedWheelIndices.includes(item.idx) && !selectedPath.includes(item.idx));
  if (candidates.length === 0) return setMessage(loc.noEliminateLeft);

  if (freeHints > 0) freeHints -= 1;
  else {
    if (score < ELIMINATE_COST) return setMessage(loc.needScore(ELIMINATE_COST));
    score -= ELIMINATE_COST;
  }
  const picked = shuffleArray(candidates).slice(0, 2);
  picked.forEach((item) => eliminatedWheelIndices.push(item.idx));
  playSfx(440, 0.12, "sine", 622.25);
  setMessage(loc.eliminatedLetters(picked.map((p) => p.letter).join(", ")));
  updateStats();
  syncWheelNodeStates();
  saveDailyProgress();
}

function openSettingsScreen() {
  clearDailyReturnTimer();
  disarmResetButton();
  if (resetFeedbackEl) resetFeedbackEl.textContent = "";
  startScreenEl?.classList.add("hidden");
  gameScreenEl?.classList.add("hidden");
  settingsScreenEl?.classList.remove("hidden");
  renderCareerAndSettingsStats();
}

function closeSettingsScreen() {
  clearDailyReturnTimer();
  disarmResetButton();
  settingsScreenEl?.classList.add("hidden");
  gameScreenEl?.classList.add("hidden");
  startScreenEl?.classList.remove("hidden");
  recordTodayVisit();
  renderCareerAndSettingsStats();
}

function openGameScreen() {
  clearDailyReturnTimer();
  disarmResetButton();
  if (currentMode === "daily") {
    currentMode = "classic";
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.mode === currentMode));
  }
  applyDailyEditionDesign();
  startScreenEl?.classList.add("hidden");
  settingsScreenEl?.classList.add("hidden");
  gameScreenEl?.classList.remove("hidden");
  loadRound();
}

function openDailyPuzzleScreen() {
  clearDailyReturnTimer();
  disarmResetButton();
  currentMode = "daily";
  document.querySelectorAll(".mode-btn").forEach((b) => b.classList.remove("active"));
  applyDailyEditionDesign();
  startScreenEl?.classList.add("hidden");
  settingsScreenEl?.classList.add("hidden");
  gameScreenEl?.classList.remove("hidden");
  loadRound();
}

function openStartScreen() {
  stopCountdown();
  clearDailyReturnTimer();
  if (currentMode === "daily") {
    currentMode = "classic";
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.mode === currentMode));
  }
  applyDailyEditionDesign();
  gameScreenEl?.classList.add("hidden");
  settingsScreenEl?.classList.add("hidden");
  startScreenEl?.classList.remove("hidden");
  recordTodayVisit();
  renderCareerAndSettingsStats();
}

if (letterWheelEl) {
  letterWheelEl.addEventListener("pointerdown", (e) => {
    if (roundOver) return;
    const pt = getWheelPointFromClient(e.clientX, e.clientY);
    const hitIdx = findNodeAtPoint(pt);
    if (hitIdx === -1) return;
    letterWheelEl.setPointerCapture(e.pointerId);
    isDraggingWheel = true;
    selectedPath = [hitIdx];
    playSfx(520 + hitIdx * 35, 0.07, "sine");
    syncWheelNodeStates();
    updateActivePointerLine(pt);
  });

  letterWheelEl.addEventListener("pointermove", (e) => {
    if (!isDraggingWheel || roundOver) return;
    const pt = getWheelPointFromClient(e.clientX, e.clientY);
    updateActivePointerLine(pt);
    const hitIdx = findNodeAtPoint(pt);
    if (hitIdx === -1) return;
    const lastIdx = selectedPath[selectedPath.length - 1];
    if (hitIdx === lastIdx) return;
    if (selectedPath.length >= 2 && selectedPath[selectedPath.length - 2] === hitIdx) {
      selectedPath.pop();
      syncWheelNodeStates();
      return;
    }
    if (!selectedPath.includes(hitIdx)) {
      selectedPath.push(hitIdx);
      playSfx(520 + selectedPath.length * 42, 0.07, "sine");
      syncWheelNodeStates();
    }
  });

  letterWheelEl.addEventListener("pointerup", finishWheelTrace);
  letterWheelEl.addEventListener("pointercancel", finishWheelTrace);
}

document.addEventListener("keydown", (e) => {
  if (!gameScreenEl || gameScreenEl.classList.contains("hidden") || roundOver) return;
  const activeTag = document.activeElement ? document.activeElement.tagName : "";
  if (activeTag === "INPUT" || activeTag === "TEXTAREA") return;

  if (e.key === "Backspace") {
    if (selectedPath.length > 0) {
      e.preventDefault();
      selectedPath.pop();
      playSfx(420, 0.06, "sine");
      syncWheelNodeStates();
    }
    return;
  }

  if (e.key === "Escape") {
    if (selectedPath.length > 0) {
      selectedPath = [];
      syncWheelNodeStates();
    }
    return;
  }

  if (e.key === "Enter") {
    if (selectedPath.length > 0) {
      e.preventDefault();
      const formedWord = selectedPath.map((idx) => wheelLetters[idx]).join("");
      selectedPath = [];
      syncWheelNodeStates();
      processGuess(formedWord);
    }
    return;
  }

  if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const ch = normalizeTR(e.key);
    const candidateIdx = wheelLetters.findIndex(
      (letter, idx) =>
        letter === ch &&
        !selectedPath.includes(idx) &&
        !eliminatedWheelIndices.includes(idx)
    );
    if (candidateIdx !== -1) {
      e.preventDefault();
      selectedPath.push(candidateIdx);
      playSfx(520 + selectedPath.length * 42, 0.07, "sine");
      syncWheelNodeStates();
    }
  }
});

startGameBtn?.addEventListener("click", openGameScreen);
openSettingsBtn?.addEventListener("click", openSettingsScreen);
closeSettingsBtn?.addEventListener("click", closeSettingsScreen);
backToMenuBtn?.addEventListener("click", openStartScreen);
resetStatsBtn?.addEventListener("click", handleResetStatsClick);

const toggleTheme = () => applyTheme(document.body.classList.contains("light-theme") ? "dark" : "light");
themeToggleBtn?.addEventListener("click", toggleTheme);
gameThemeBtn?.addEventListener("click", toggleTheme);
document.querySelectorAll("[data-theme-choice]").forEach((btn) => btn.addEventListener("click", () => applyTheme(btn.dataset.themeChoice)));

const toggleSound = () => {
  soundEnabled = !soundEnabled;
  saveSoundPref();
  if (soundEnabled) playSfx(660, 0.1, "sine");
};
soundToggleBtn?.addEventListener("click", toggleSound);
gameSoundBtn?.addEventListener("click", toggleSound);
document.querySelectorAll("[data-sound-choice]").forEach((btn) => {
  btn.addEventListener("click", () => {
    soundEnabled = btn.dataset.soundChoice === "true";
    saveSoundPref();
    if (soundEnabled) playSfx(660, 0.1, "sine");
  });
});

document.querySelectorAll("[data-lang]").forEach((btn) => btn.addEventListener("click", () => setLanguage(btn.dataset.lang)));
shuffleWheelBtn?.addEventListener("click", shuffleWheelLetters);
hintBtn?.addEventListener("click", revealHint);
eliminateBtn?.addEventListener("click", eliminateWrongLetters);
nextBtn?.addEventListener("click", goToNextLevel);
restartBtn?.addEventListener("click", () => {
  stopCountdown();
  clearDailyReturnTimer();
  if (currentMode === "daily") {
    try {
      localStorage.removeItem(DAILY_STATE_KEY);
    } catch (e) {}
    score = 0;
    streak = 0;
    freeHints = 0;
  } else {
    level = 1;
    score = 0;
    streak = 0;
    freeHints = 0;
  }
  loadRound();
});

document.querySelectorAll(".mode-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    clearDailyReturnTimer();
    currentMode = btn.dataset.mode;
    document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b.dataset.mode === currentMode));
    loadRound();
  });
});

initTheme();
cleanupOldInjectedControls();
ensureStartScreenDailyButton();
setLanguage(currentLang);
syncSoundButtons();
recordTodayVisit();
renderCareerAndSettingsStats();
applyDailyEditionDesign();