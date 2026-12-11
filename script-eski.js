const baseWords = [
  { word: "KÜTÜPHANE", category: "Mekan", clue: "Sessizlik ve kitap kokusuyla dolu yer." },
  { word: "YILDIZ", category: "Uzay", clue: "Gökyüzünde geceleri parlayan gök cismi." },
  { word: "PUSULA", category: "Keşif", clue: "Yön bulmaya yarayan iğneli alet." },
  { word: "MELODİ", category: "Müzik", clue: "Kulağa hoş gelen ezgi dizisi." },
  { word: "BİLMECE", category: "Eğlence", clue: "Cevabı akıl yürütme ile bulunan soru." },
  { word: "KAHVE", category: "İçecek", clue: "Sabah uyanmak için sıkça tercih edilen sıcak içecek." },
  { word: "ORMAN", category: "Doğa", clue: "Çok sayıda ağaç ve canlıyı barındıran yeşil alan." },
  { word: "ANAHTAR", category: "Günlük", clue: "Kapıyı veya kilidi açmaya yarayan metal parça." },
  { word: "ALGORİTMA", category: "Teknoloji", clue: "Bir problemi çözmek için izlenen adım adım yol." },
  { word: "VOLKAN", category: "Coğrafya", clue: "Magmanın yeryüzüne çıktığı dağ biçimi." },
  { word: "MÜZE", category: "Kültür", clue: "Tarihi ve sanatsal eserlerin sergilendiği yer." },
  { word: "GÖKKUŞAĞI", category: "Doğa", clue: "Yağmurdan sonra güneşle beliren renk kemeri." },
  { word: "KLAVYE", category: "Teknoloji", clue: "Bilgisayara harf ve komut girmeye yarayan araç." },
  { word: "PERDE", category: "Ev", clue: "Pencereyi kapatmak veya sahneyi ayırmak için kullanılan örtü." },
  { word: "KÖPRÜ", category: "Mimari", clue: "İki yakayı veya iki noktayı birbirine bağlayan yapı." },
  { word: "BULUT", category: "Hava Durumu", clue: "Gökyüzünde su damlacıklarından oluşan kütle." }
];

const alphabet = [
  "A","B","C","Ç","D","E","F","G","Ğ","H","I","İ","J","K","L","M",
  "N","O","Ö","P","R","S","Ş","T","U","Ü","V","Y","Z"
];

const ROUND_TIME = 60;

let deck = [];
let currentIndex = 0;
let score = 0;
let streak = 0;
let lives = 5;
let timeLeft = ROUND_TIME;
let timerId = null;
let revealedLetters = [];
let triedLetters = [];
let roundOver = false;

const scoreEl = document.getElementById("score");
const streakEl = document.getElementById("streak");
const timerEl = document.getElementById("timer");
const livesEl = document.getElementById("lives");
const roundCounterEl = document.getElementById("round-counter");
const progressFillEl = document.getElementById("progress-fill");
const categoryEl = document.getElementById("category");
const clueEl = document.getElementById("clue");
const wordSlotsEl = document.getElementById("word-slots");
const keyboardEl = document.getElementById("keyboard");
const guessInput = document.getElementById("guess-input");
const guessBtn = document.getElementById("guess-btn");
const hintBtn = document.getElementById("hint-btn");
const messageEl = document.getElementById("message");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const containerEl = document.querySelector(".game-container");

function shuffleArray(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeTR(text) {
  return text.trim().toLocaleUpperCase("tr-TR");
}

function updateStats() {
  scoreEl.textContent = `Puan: ${score}`;
  streakEl.textContent = `Seri: ${streak}`;
  timerEl.textContent = `${timeLeft}s`;
  livesEl.textContent = lives > 0 ? "❤️".repeat(lives) : "0 Can";
  timerEl.classList.toggle("urgent", timeLeft <= 10 && !roundOver);

  const total = deck.length || 1;
  roundCounterEl.textContent = `Kelime ${Math.min(currentIndex + 1, total)} / ${total}`;
  const pct = ((currentIndex + (roundOver ? 1 : 0)) / total) * 100;
  progressFillEl.style.width = `${Math.min(100, Math.max(0, pct))}%`;
}

function stopTimer() {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
}

function startTimer() {
  stopTimer();
  timerId = setInterval(() => {
    if (roundOver) {
      stopTimer();
      return;
    }
    timeLeft -= 1;
    updateStats();
    if (timeLeft <= 0) {
      finishRound(false, "Süre doldu!");
    }
  }, 1000);
}

function renderKeyboard() {
  const target = deck[currentIndex].word;
  keyboardEl.innerHTML = "";

  alphabet.forEach((letter) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "key-btn";
    btn.textContent = letter;

    const isTried = triedLetters.includes(letter);
    const isInWord = [...target].includes(letter);

    if (isTried && isInWord) {
      btn.classList.add("used-hit");
    } else if (isTried && !isInWord) {
      btn.classList.add("used-miss");
    }

    if (roundOver || isTried) {
      btn.disabled = true;
    }

    btn.addEventListener("click", () => processGuess(letter));
    keyboardEl.appendChild(btn);
  });
}

function renderWord() {
  const target = deck[currentIndex].word;
  wordSlotsEl.innerHTML = "";

  [...target].forEach((char, idx) => {
    const box = document.createElement("div");
    box.className = "letter-box";
    if (revealedLetters.includes(idx) || roundOver) {
      box.textContent = char;
      box.classList.add("revealed");
    }
    wordSlotsEl.appendChild(box);
  });
}

function triggerShake() {
  containerEl.classList.remove("shake");
  void containerEl.offsetWidth;
  containerEl.classList.add("shake");
}

function loadRound() {
  const current = deck[currentIndex];
  revealedLetters = [];
  triedLetters = [];
  timeLeft = ROUND_TIME;
  roundOver = false;
  categoryEl.textContent = current.category;
  clueEl.textContent = current.clue;
  messageEl.textContent = "";
  guessInput.value = "";
  guessInput.disabled = false;
  nextBtn.classList.add("hidden");
  restartBtn.classList.add("hidden");
  updateStats();
  renderWord();
  renderKeyboard();
  startTimer();
  guessInput.focus();
}

function finishRound(won, customFailReason = "") {
  if (roundOver) return;
  roundOver = true;
  stopTimer();
  guessInput.disabled = true;
  renderWord();
  renderKeyboard();

  if (won) {
    streak += 1;
    const streakBonus = (streak - 1) * 15;
    const gained = 50 + lives * 10 + Math.floor(timeLeft / 2) + streakBonus;
    score += gained;
    messageEl.textContent = `Harika! +${gained} puan kazandın (Seri: ${streak}) 🎉`;
  } else {
    streak = 0;
    const reasonPrefix = customFailReason ? `${customFailReason} ` : "";
    messageEl.textContent = `${reasonPrefix}Doğru kelime: ${deck[currentIndex].word}`;
  }

  updateStats();

  if (currentIndex < deck.length - 1) {
    nextBtn.classList.remove("hidden");
  } else {
    messageEl.textContent += ` — Oyun bitti! Toplam puanın: ${score}`;
    restartBtn.classList.remove("hidden");
  }
}

function processGuess(rawGuess) {
  if (roundOver) return;
  const guess = normalizeTR(rawGuess);

  if (!guess) {
    messageEl.textContent = "Önce bir harf veya kelime yaz.";
    return;
  }

  const target = deck[currentIndex].word;

  if (guess.length > 1) {
    if (guess === target) {
      revealedLetters = [...target].map((_, i) => i);
      finishRound(true);
    } else {
      lives -= 1;
      triggerShake();
      messageEl.textContent = "Tam kelime tahmini yanlış!";
      updateStats();
      if (lives <= 0) finishRound(false, "Hakların bitti!");
    }
    return;
  }

  if (triedLetters.includes(guess)) {
    messageEl.textContent = `"${guess}" harfini zaten denedin.`;
    return;
  }

  triedLetters.push(guess);

  let foundAny = false;
  [...target].forEach((char, idx) => {
    if (char === guess && !revealedLetters.includes(idx)) {
      revealedLetters.push(idx);
      foundAny = true;
    }
  });

  if (foundAny) {
    messageEl.textContent = `"${guess}" harfi doğru!`;
    renderWord();
    renderKeyboard();
    if (revealedLetters.length === target.length) {
      finishRound(true);
    }
  } else {
    lives -= 1;
    triggerShake();
    messageEl.textContent = `"${guess}" kelimede yok.`;
    updateStats();
    renderKeyboard();
    if (lives <= 0) finishRound(false, "Hakların bitti!");
  }
}

function handleInputSubmit() {
  const val = guessInput.value;
  guessInput.value = "";
  guessInput.focus();
  processGuess(val);
}

function revealHint() {
  if (roundOver) return;
  const target = deck[currentIndex].word;
  const hiddenIndices = [...target]
    .map((_, idx) => idx)
    .filter((idx) => !revealedLetters.includes(idx));

  if (hiddenIndices.length <= 1) {
    messageEl.textContent = "Zaten neredeyse tüm harfler açık!";
    return;
  }

  if (score < 20) {
    messageEl.textContent = "Harf açmak için en az 20 puanın olmalı.";
    return;
  }

  score -= 20;
  const randomIdx = hiddenIndices[Math.floor(Math.random() * hiddenIndices.length)];
  revealedLetters.push(randomIdx);
  messageEl.textContent = "Bir ipucu harfi açıldı!";
  updateStats();
  renderWord();

  if (revealedLetters.length === target.length) {
    finishRound(true);
  }
}

function startNewGame() {
  deck = shuffleArray(baseWords);
  currentIndex = 0;
  score = 0;
  streak = 0;
  lives = 5;
  loadRound();
}

guessBtn.addEventListener("click", handleInputSubmit);
hintBtn.addEventListener("click", revealHint);

guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleInputSubmit();
});

nextBtn.addEventListener("click", () => {
  currentIndex += 1;
  lives = 5;
  loadRound();
});

restartBtn.addEventListener("click", startNewGame);

startNewGame();