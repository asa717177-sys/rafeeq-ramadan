const AZKAR = {
  ramadan: [
    { text: "اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي", target: 33 },
    { text: "اللَّهُمَّ تَقَبَّلْ مِنَّا صِيَامَنَا وَقِيَامَنَا", target: 10 },
    { text: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ", target: 3 }
  ],
  morning: [
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ", target: 1 },
    { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", target: 100 }
  ],
  evening: [
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ وَالْحَمْدُ لِلَّهِ", target: 1 },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ", target: 3 }
  ],
  tasbeeh: [
    { text: "سُبْحَانَ اللَّهِ", target: 33 },
    { text: "الْحَمْدُ لِلَّهِ", target: 33 },
    { text: "اللَّهُ أَكْبَرُ", target: 34 }
  ]
};

const DUAS = {
  ramadan: [
    { text: "اللَّهُمَّ بَلِّغْنَا رَمَضَانَ وَأَعِنَّا فِيهِ عَلَى الصِّيَامِ وَالْقِيَامِ وَغَضِّ الْبَصَرِ وَحِفْظِ اللِّسَانِ.", note: "دعاء عام" },
    { text: "اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي.", note: "ليلة القدر" }
  ],
  iftar: [
    { text: "ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ.", note: "عند الإفطار" },
    { text: "اللَّهُمَّ لَكَ صُمْتُ وَعَلَى رِزْقِكَ أَفْطَرْتُ.", note: "الإفطار" },
    { text: "اللَّهُمَّ بَارِكْ لَنَا فِي سَحُورِنَا وَاجْعَلْهُ عَوْنًا عَلَى طَاعَتِكَ.", note: "السحور" }
  ],
  rizq: [
    { text: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ.", note: "الرزق" },
    { text: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي.", note: "تيسير الأمور" }
  ]
};

const SURAHS = [
  [1, "الفاتحة"], [2, "البقرة"], [18, "الكهف"], [36, "يس"], [55, "الرحمن"],
  [56, "الواقعة"], [67, "الملك"], [93, "الضحى"], [97, "القدر"], [112, "الإخلاص"],
  [113, "الفلق"], [114, "الناس"]
];

const STORAGE_KEY = "rafeeq_ramadan_state_v4";
const todayKey = new Date().toISOString().slice(0, 10);

const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
let state = Object.assign(
  {
    cat: "ramadan",
    index: 0,
    count: 0,
    city: "Diyarb Negm",
    surah: 1,
    surahName: "الفاتحة",
    werdDays: 0,
    lastWerdDate: "",
    duaCat: "ramadan",
    remindersEnabled: false,
    lastNotifiedKey: ""
  },
  saved || {}
);

let latestTimings = null;

const el = {
  zekrText: document.getElementById("zekr-text"),
  count: document.getElementById("count"),
  target: document.getElementById("target"),
  indexLabel: document.getElementById("index-label"),
  counterBtn: document.getElementById("counter-btn"),
  nextBtn: document.getElementById("next-btn"),
  resetBtn: document.getElementById("reset-btn"),
  cityForm: document.getElementById("city-form"),
  cityInput: document.getElementById("city-input"),
  prayerList: document.getElementById("prayer-list"),
  hijriDate: document.getElementById("hijri-date"),
  installBtn: document.getElementById("install-btn"),
  surahSelect: document.getElementById("surah-select"),
  loadSurahBtn: document.getElementById("load-surah-btn"),
  quranVerses: document.getElementById("quran-verses"),
  werdDoneBtn: document.getElementById("werd-done-btn"),
  werdStatus: document.getElementById("werd-status"),
  werdDays: document.getElementById("werd-days"),
  lastSurah: document.getElementById("last-surah"),
  tafsirSurah: document.getElementById("tafsir-surah"),
  tafsirAyah: document.getElementById("tafsir-ayah"),
  loadTafsirBtn: document.getElementById("load-tafsir-btn"),
  tafsirBox: document.getElementById("tafsir-box"),
  duasList: document.getElementById("duas-list"),
  enableReminderBtn: document.getElementById("enable-reminder-btn"),
  testReminderBtn: document.getElementById("test-reminder-btn"),
  reminderStatus: document.getElementById("reminder-status")
};

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function playChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 528;
    gain.gain.value = 0.08;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.6);
  } catch {}
}

function triggerPrayerReminder(label) {
  playChime();
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("رفيق رمضان - تذكير الصلاة", {
      body: `حان الآن موعد صلاة ${label}`,
      icon: "https://cdn-icons-png.flaticon.com/512/4358/4358667.png"
    });
  }
  el.reminderStatus.textContent = `آخر تذكير: ${label}`;
}

function updateReminderUI() {
  if (!("Notification" in window)) {
    el.reminderStatus.textContent = "المتصفح لا يدعم الإشعارات؛ سيعمل التنبيه الصوتي داخله.";
    return;
  }
  if (state.remindersEnabled && Notification.permission === "granted") {
    el.enableReminderBtn.textContent = "مفعّل";
    el.reminderStatus.textContent = "التذكير مفعّل لمواقيت الصلاة اليومية.";
  } else {
    el.enableReminderBtn.textContent = "تفعيل";
  }
}

function renderAzkar() {
  const list = AZKAR[state.cat];
  const item = list[state.index] || list[0];
  el.zekrText.textContent = item.text;
  el.target.textContent = item.target;
  el.count.textContent = state.count;
  el.indexLabel.textContent = `${state.index + 1}/${list.length}`;

  document.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.cat === state.cat);
  });
}

function renderWerd() {
  el.werdDays.textContent = state.werdDays;
  el.lastSurah.textContent = state.surahName;
  const doneToday = state.lastWerdDate === todayKey;
  el.werdStatus.textContent = doneToday
    ? "تم إنجاز ورد اليوم بنجاح"
    : "لم يتم تسجيل ورد اليوم بعد";
  el.werdDoneBtn.disabled = doneToday;
}

function renderDuas() {
  const items = DUAS[state.duaCat] || DUAS.ramadan;
  el.duasList.innerHTML = items
    .map(
      (d, i) => `
      <article class="dua-card">
        <p class="dua-text">${d.text}</p>
        <div class="dua-footer">
          <span>${d.note}</span>
          <button class="copy-btn" type="button" data-copy-idx="${i}">نسخ</button>
        </div>
      </article>`
    )
    .join("");

  el.duasList.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = items[Number(btn.dataset.copyIdx)].text;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "تم النسخ";
        setTimeout(() => (btn.textContent = "نسخ"), 1200);
      } catch {
        btn.textContent = "تعذر";
      }
    });
  });
}

async function loadSurah(num) {
  el.quranVerses.textContent = "جاري تحميل السورة...";
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${num}/quran-uthmani`);
    const json = await res.json();
    if (json.code !== 200) throw new Error("Quran API error");

    state.surah = num;
    state.surahName = json.data.name.replace("سورة ", "");
    saveState();
    renderWerd();

    el.quranVerses.innerHTML = json.data.ayahs
      .map((a) => `${a.text}<span class="ayah-num">${a.numberInSurah}</span>`)
      .join(" ");
  } catch {
    el.quranVerses.textContent = "تعذر تحميل المصحف، تحقق من الاتصال بالإنترنت.";
  }
}

async function loadTafsir(surahNum, ayahNum) {
  el.tafsirBox.textContent = "جاري تحميل التفسير...";
  try {
    const [ayahRes, tafsirRes] = await Promise.all([
      fetch(`https://api.alquran.cloud/v1/ayah/${surahNum}:${ayahNum}/quran-uthmani`),
      fetch(`https://api.alquran.cloud/v1/ayah/${surahNum}:${ayahNum}/ar.muyassar`)
    ]);
    const ayahJson = await ayahRes.json();
    const tafsirJson = await tafsirRes.json();
    if (ayahJson.code !== 200 || tafsirJson.code !== 200) throw new Error("Tafsir API error");

    el.tafsirBox.innerHTML = `
      <div class="tafsir-ayah">${ayahJson.data.text} (${ayahNum})</div>
      <div>${tafsirJson.data.text}</div>
    `;
  } catch {
    el.tafsirBox.textContent = "تعذر جلب التفسير؛ تأكد من رقم الآية أو الاتصال بالإنترنت.";
  }
}

async function loadPrayers(city) {
  el.prayerList.innerHTML = "<li>جاري التحميل...</li>";
  try {
    const res = await fetch(`https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=Egypt&method=5`);
    const data = await res.json();
    if (data.code !== 200) throw new Error("API error");

    const t = data.data.timings;
    latestTimings = t;
    const h = data.data.date.hijri;
    el.hijriDate.textContent = `${h.weekday.ar} • ${h.day} ${h.month.ar} ${h.year} هـ`;

    const rows = [
      ["الفجر", t.Fajr],
      ["الشروق", t.Sunrise],
      ["الظهر", t.Dhuhr],
      ["العصر", t.Asr],
      ["المغرب (الإفطار)", t.Maghrib],
      ["العشاء", t.Isha]
    ];

    el.prayerList.innerHTML = rows
      .map(([name, time]) => `<li><span>${name}</span><span>${time}</span></li>`)
      .join("");
  } catch {
    el.prayerList.innerHTML = "<li>تعذر جلب المواقيت، تحقق من المدينة أو الإنترنت</li>";
  }
}

function checkPrayerReminders() {
  if (!state.remindersEnabled || !latestTimings) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  const currentHHMM = `${hh}:${mm}`;

  const watched = [
    ["Fajr", "الفجر"],
    ["Dhuhr", "الظهر"],
    ["Asr", "العصر"],
    ["Maghrib", "المغرب"],
    ["Isha", "العشاء"]
  ];

  for (const [key, label] of watched) {
    const time = (latestTimings[key] || "").slice(0, 5);
    const keyId = `${todayKey}-${key}`;
    if (time === currentHHMM && state.lastNotifiedKey !== keyId) {
      state.lastNotifiedKey = keyId;
      saveState();
      triggerPrayerReminder(label);
    }
  }
}

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const tab = btn.dataset.tab;
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.toggle("active", b === btn));
    document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `${tab}-tab`));
  });
});

document.querySelectorAll(".cat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.cat = btn.dataset.cat;
    state.index = 0;
    state.count = 0;
    saveState();
    renderAzkar();
  });
});

document.querySelectorAll(".dua-cat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    state.duaCat = btn.dataset.duaCat;
    document.querySelectorAll(".dua-cat-btn").forEach((b) => b.classList.toggle("active", b === btn));
    saveState();
    renderDuas();
  });
});

el.counterBtn.addEventListener("click", () => {
  const list = AZKAR[state.cat];
  const item = list[state.index];
  state.count += 1;
  if (state.count >= item.target) {
    state.count = 0;
    state.index = (state.index + 1) % list.length;
  }
  saveState();
  renderAzkar();
});

el.nextBtn.addEventListener("click", () => {
  const list = AZKAR[state.cat];
  state.count = 0;
  state.index = (state.index + 1) % list.length;
  saveState();
  renderAzkar();
});

el.resetBtn.addEventListener("click", () => {
  state.count = 0;
  saveState();
  renderAzkar();
});

el.werdDoneBtn.addEventListener("click", () => {
  if (state.lastWerdDate === todayKey) return;
  state.lastWerdDate = todayKey;
  state.werdDays += 1;
  saveState();
  renderWerd();
});

el.loadSurahBtn.addEventListener("click", () => {
  loadSurah(Number(el.surahSelect.value));
});

el.loadTafsirBtn.addEventListener("click", () => {
  const s = Number(el.tafsirSurah.value);
  const a = Math.max(1, Number(el.tafsirAyah.value) || 1);
  loadTafsir(s, a);
});

el.cityForm.addEventListener("submit", (e) => {
  e.preventDefault();
  state.city = el.cityInput.value.trim() || "Diyarb Negm";
  saveState();
  loadPrayers(state.city);
});

el.enableReminderBtn.addEventListener("click", async () => {
  if ("Notification" in window && Notification.permission !== "granted") {
    const perm = await Notification.requestPermission();
    state.remindersEnabled = perm === "granted";
  } else {
    state.remindersEnabled = true;
  }
  saveState();
  updateReminderUI();
  playChime();
});

el.testReminderBtn.addEventListener("click", () => {
  triggerPrayerReminder("تجريبي");
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

let deferredPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  el.installBtn.hidden = false;
});

el.installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  el.installBtn.hidden = true;
});

const surahOptions = SURAHS.map(([num, name]) => `<option value="${num}">${num}. ${name}</option>`).join("");
el.surahSelect.innerHTML = surahOptions;
el.tafsirSurah.innerHTML = surahOptions;
el.surahSelect.value = String(state.surah || 1);
el.tafsirSurah.value = String(state.surah || 1);
el.cityInput.value = state.city;

renderAzkar();
renderWerd();
renderDuas();
updateReminderUI();
loadSurah(state.surah || 1);
loadTafsir(state.surah || 1, 1);
loadPrayers(state.city);
setInterval(checkPrayerReminders, 30000);