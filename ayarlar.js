const Ayarlar = (() => {
  const KEY = "kelimeBulmaca_ayarlar";
  const durum = { tema: "koyu", muzik: false };

  try {
    const kayit = JSON.parse(localStorage.getItem(KEY) || "{}");
    if (kayit.tema === "acik" || kayit.tema === "koyu") durum.tema = kayit.tema;
    if (typeof kayit.muzik === "boolean") durum.muzik = kayit.muzik;
  } catch (e) {
    // Kayıt okunamazsa varsayılan ayarlarla devam edilir
  }

  function kaydet() {
    try {
      localStorage.setItem(KEY, JSON.stringify(durum));
    } catch (e) {
      // Kayıt yapılamazsa ayarlar sadece bu oturumda geçerli olur
    }
  }

  const temaBtn = document.getElementById("theme-btn");
  const muzikBtn = document.getElementById("music-btn");

  /* ---------- Tema ---------- */
  function temaGoster() {
    const acik = durum.tema === "acik";
    document.documentElement.setAttribute("data-theme", acik ? "light" : "dark");
    if (!temaBtn) return;
    temaBtn.textContent = acik ? "☀️" : "🌙";
    temaBtn.title = acik ? "Karanlık moda geç" : "Açık moda geç";
  }

  function temaDegistir() {
    durum.tema = durum.tema === "acik" ? "koyu" : "acik";
    temaGoster();
    kaydet();
  }

  /* ---------- Müzik ve Ses Efektleri (tarayıcıda üretilir) ---------- */
  let ctx = null;
  let master = null;
  let tickId = null;
  let adim = 0;

  const akorlar = [
    [220.0, 261.63, 329.63],
    [174.61, 220.0, 261.63],
    [261.63, 329.63, 392.0],
    [196.0, 246.94, 293.66]
  ];
  const desen = [0, 1, 2, 1, 2, 1, 0, 2];

  function nota(frekans, baslangic, sure, seviye, tip, atak) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = tip;
    osc.frequency.value = frekans;
    g.gain.setValueAtTime(0.0001, baslangic);
    g.gain.linearRampToValueAtTime(seviye, baslangic + atak);
    g.gain.exponentialRampToValueAtTime(0.0001, baslangic + sure);
    osc.connect(g);
    g.connect(master);
    osc.start(baslangic);
    osc.stop(baslangic + sure + 0.05);
  }

  function tik() {
    if (!ctx) return;
    const t = ctx.currentTime + 0.05;
    const akor = akorlar[Math.floor(adim / 8) % akorlar.length];
    if (adim % 8 === 0) {
      akor.forEach((f) => nota(f / 2, t, 5.2, 0.05, "triangle", 1.2));
    }
    const oktav = adim % 16 >= 8 ? 2 : 1;
    nota(akor[desen[adim % desen.length]] * oktav, t, 2.2, 0.09, "sine", 0.03);
    adim += 1;
  }

  function motoruHazirla() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = durum.muzik ? 0.6 : 0.0001;
    const filtre = ctx.createBiquadFilter();
    filtre.type = "lowpass";
    filtre.frequency.value = 1800;
    master.connect(filtre);
    filtre.connect(ctx.destination);
    return true;
  }

  function muzikCal() {
    if (!motoruHazirla()) return;
    if (ctx.state === "suspended") ctx.resume();
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.6, ctx.currentTime + 1.2);
    if (!tickId) {
      tik();
      tickId = setInterval(tik, 650);
    }
  }

  function muzikDurdur() {
    if (tickId) {
      clearInterval(tickId);
      tickId = null;
    }
    if (!ctx) return;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.5);
  }

  function muzikGoster() {
    if (!muzikBtn) return;
    muzikBtn.textContent = durum.muzik ? "🔊" : "🔇";
    muzikBtn.classList.toggle("on", durum.muzik);
    muzikBtn.title = durum.muzik ? "Müziği kapat" : "Müziği aç";
    muzikBtn.setAttribute("aria-pressed", String(durum.muzik));
  }

  function muzikDegistir() {
    durum.muzik = !durum.muzik;
    if (durum.muzik) muzikCal();
    else muzikDurdur();
    muzikGoster();
    kaydet();
  }

  function sesCal(frekans = 520, sure = 0.12, tip = "sine", hedefFrekans = null) {
    if (!durum.muzik) return;
    if (!motoruHazirla()) return;
    if (ctx.state === "suspended") ctx.resume();
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = tip;
    osc.frequency.setValueAtTime(frekans, t);
    if (hedefFrekans) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(60, hedefFrekans), t + sure);
    }
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.14, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + sure);
    osc.connect(g);
    g.connect(master);
    osc.start(t);
    osc.stop(t + sure + 0.03);
  }

  function ilkDokunusta() {
    const baslat = () => {
      document.removeEventListener("pointerdown", baslat);
      document.removeEventListener("keydown", baslat);
      if (durum.muzik) muzikCal();
    };
    document.addEventListener("pointerdown", baslat);
    document.addEventListener("keydown", baslat);
  }

  document.addEventListener("visibilitychange", () => {
    if (!ctx) return;
    if (document.hidden) {
      if (tickId) {
        clearInterval(tickId);
        tickId = null;
      }
      ctx.suspend();
    } else if (durum.muzik) {
      ctx.resume();
      if (!tickId) tickId = setInterval(tik, 650);
    }
  });

  if (temaBtn) temaBtn.addEventListener("click", temaDegistir);
  if (muzikBtn) muzikBtn.addEventListener("click", muzikDegistir);

  temaGoster();
  muzikGoster();
  ilkDokunusta();

  return { durum, sesCal };
})();