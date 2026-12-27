const DEFAULT_CITY = localStorage.getItem("city") || "Diyarb Negm";
document.getElementById("cityInput").value = DEFAULT_CITY;

const ADHAN_URL = "https://cdn.aladhan.com/audio/adhans/a1.mp3";
const quranPlayer = new Audio();
const adhanPlayer = new Audio();

const DEFAULT_AZKAR = {
  ramadan: [
    { title: "دعاء الإفطار", text: "ذهب الظمأ وابتلت العروق وثبت الأجر إن شاء الله", repeat: 1 },
    { title: "دعاء السحور", text: "اللهم لك صمت وعلى رزقك أفطرت", repeat: 1 },
    { title: "أذكار الصباح والمساء", text: "آية الكرسي، سبحان الله وبحمده (100 مرة)، أستغفر الله", repeat: 1 },
    { title: "دعاء ليلة القدر", text: "اللهم إنك عفو تحب العفو فاعف عني", repeat: 3 },
    { title: "بعد الوتر", text: "سبحان الملك القدوس (3 مرات)", repeat: 3 }
  ],
  morning: [
    { title: "التوكل", text: "بسم الله، توكلت على الله، ولا حول ولا قوة إلا بالله", repeat: 1 },
    { title: "آية الكرسي", text: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...", repeat: 1 },
    { title: "قل هو الله أحد", text: "قُلْ هُوَ اللَّهُ أَحَدٌ...", repeat: 3 },
    { title: "قل أعوذ برب الفلق", text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ...", repeat: 3 },
    { title: "قل أعوذ برب الناس", text: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ...", repeat: 3 },
    { title: "سيد الاستغفار", text: "اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك...", repeat: 1 },
    { title: "التسبيح", text: "سبحان الله وبحمده", repeat: 100 }
  ],
  evening: [
    { title: "التوكل", text: "بسم الله، توكلت على الله، ولا حول ولا قوة إلا بالله", repeat: 1 },
    { title: "آية الكرسي", text: "اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...", repeat: 1 },
    { title: "قل هو الله أحد", text: "قُلْ هُوَ اللَّهُ أَحَدٌ...", repeat: 3 },
    { title: "قل أعوذ برب الفلق", text: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ...", repeat: 3 },
    { title: "قل أعوذ برب الناس", text: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ...", repeat: 3 },
    { title: "أمسينا", text: "أمسينا وأمسى الملك لله، والحمد لله، لا إله إلا الله وحده لا شريك له", repeat: 1 },
    { title: "الاستعاذة", text: "أعوذ بكلمات الله التامات من شر ما خلق", repeat: 3 }
  ]
};

const DEFAULT_TASBEEH = [
  "سبحان الله",
  "الحمد لله",
  "لا إله إلا الله",
  "الله أكبر",
  "لا حول ولا قوة إلا بالله"
];

const DEFAULT_DUAS = [
  { title: "للرزق والهداية", text: "اللهم اغفر لي وارحمني واهدني وعافني وارزقني" },
  { title: "للوالدين", text: "رب اغفر لي ولوالدي وارحمهما كما ربواني صغيراً" },
  { title: "للنجاة", text: "لا إله إلا أنت سبحانك إني كنت من الظالمين" },
  { title: "تقبل الطاعات", text: "تقبل الله طاعتكم وصالح أعمالكم" }
];

const AZKAR = JSON.parse(localStorage.getItem("azkarData") || "null") || DEFAULT_AZKAR;
const TASBEEH_PHRASES = JSON.parse(localStorage.getItem("tasbeehPhrases") || "null") || DEFAULT_TASBEEH;
const DUAS = JSON.parse(localStorage.getItem("duasData") || "null") || DEFAULT_DUAS;

// التنقل
document.querySelectorAll(".tile").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tile").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

// الأذكار + إضافة ذكر جديد
const azkarProgress = JSON.parse(localStorage.getItem("azkarProgress") || "{}");
let activeAzkarKey = "ramadan";

function saveAzkar() {
  localStorage.setItem("azkarData", JSON.stringify(AZKAR));
}

function renderAzkar(key) {
  activeAzkarKey = key;
  const box = document.getElementById("azkarContainer");
  box.innerHTML = (AZKAR[key] || [])
    .map((item, idx) => {
      const id = `${key}_${idx}`;
      const done = azkarProgress[id] || 0;
      return `
        <div class="card">
          <div class="card-head">
            <small>${item.title}</small>
            <button type="button" class="primary" onclick="incAzkar('${id}', ${item.repeat || 1})">
              ${done} / ${item.repeat || 1}
            </button>
          </div>
          <p>${item.text}</p>
        </div>
      `;
    })
    .join("");
}

window.incAzkar = function (id, max) {
  const cur = azkarProgress[id] || 0;
  azkarProgress[id] = cur >= max ? 0 : cur + 1;
  localStorage.setItem("azkarProgress", JSON.stringify(azkarProgress));
  renderAzkar(activeAzkarKey);
};

document.getElementById("addAzkarForm").onsubmit = (e) => {
  e.preventDefault();
  const title = document.getElementById("newAzkarTitle").value.trim();
  const text = document.getElementById("newAzkarText").value.trim();
  const repeat = Math.max(1, parseInt(document.getElementById("newAzkarRepeat").value || "1", 10));
  if (!title || !text) return;
  AZKAR[activeAzkarKey].unshift({ title, text, repeat });
  saveAzkar();
  renderAzkar(activeAzkarKey);
  e.target.reset();
  document.getElementById("newAzkarRepeat").value = "3";
};

document.querySelectorAll(".sub-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".sub-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderAzkar(btn.dataset.azkar);
  });
});
renderAzkar("ramadan");

// السبحة + إضافة ذكر للسبحة
let currentPhrase = TASBEEH_PHRASES[0] || "سبحان الله";
const counts = JSON.parse(localStorage.getItem("tasbeehCounts") || "{}");
const presetsBox = document.getElementById("tasbeehPresets");
const phraseEl = document.getElementById("tasbeehPhrase");
const countEl = document.getElementById("tasbeehCount");

function updateTasbeehUI() {
  phraseEl.textContent = currentPhrase;
  countEl.textContent = counts[currentPhrase] || 0;
  localStorage.setItem("tasbeehCounts", JSON.stringify(counts));
}

function renderTasbeehPresets() {
  presetsBox.innerHTML = "";
  TASBEEH_PHRASES.forEach((p) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = p;
    b.onclick = () => {
      currentPhrase = p;
      updateTasbeehUI();
    };
    presetsBox.appendChild(b);
  });
}

document.getElementById("addTasbeehForm").onsubmit = (e) => {
  e.preventDefault();
  const val = document.getElementById("newTasbeehInput").value.trim();
  if (!val) return;
  if (!TASBEEH_PHRASES.includes(val)) {
    TASBEEH_PHRASES.push(val);
    localStorage.setItem("tasbeehPhrases", JSON.stringify(TASBEEH_PHRASES));
  }
  currentPhrase = val;
  renderTasbeehPresets();
  updateTasbeehUI();
  e.target.reset();
};

document.getElementById("tasbeehInc").onclick = () => {
  counts[currentPhrase] = (counts[currentPhrase] || 0) + 1;
  updateTasbeehUI();
};
document.getElementById("tasbeehReset").onclick = () => {
  counts[currentPhrase] = 0;
  updateTasbeehUI();
};
renderTasbeehPresets();
updateTasbeehUI();

// الأدعية + إضافة دعاء
function renderDuas() {
  document.getElementById("duaContainer").innerHTML = DUAS
    .map((d) => `<div class="card"><small>${d.title}</small><p>${d.text}</p></div>`)
    .join("");
}
document.getElementById("addDuaForm").onsubmit = (e) => {
  e.preventDefault();
  const title = document.getElementById("newDuaTitle").value.trim();
  const text = document.getElementById("newDuaText").value.trim();
  if (!title || !text) return;
  DUAS.unshift({ title, text });
  localStorage.setItem("duasData", JSON.stringify(DUAS));
  renderDuas();
  e.target.reset();
};
renderDuas();

// الختمة
const juzDone = JSON.parse(localStorage.getItem("khatmaDone") || "[]");
const khatmaGrid = document.getElementById("khatmaGrid");
function renderKhatma() {
  document.getElementById("khatmaCount").textContent = juzDone.length;
  khatmaGrid.innerHTML = "";
  for (let i = 1; i <= 30; i++) {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = `جزء ${i}`;
    b.className = `juz-btn ${juzDone.includes(i) ? "done" : ""}`;
    b.onclick = () => {
      const idx = juzDone.indexOf(i);
      if (idx > -1) juzDone.splice(idx, 1);
      else juzDone.push(i);
      localStorage.setItem("khatmaDone", JSON.stringify(juzDone));
      renderKhatma();
    };
    khatmaGrid.appendChild(b);
  }
}
renderKhatma();

// مواقيت الصلاة + كاش محلي للعمل بدون نت
let latestTimings = null;
let lastTriggeredSlot = "";

function applyTimingsUI(data, city, offlineNote = "") {
  const t = data.timings;
  latestTimings = t;
  const h = data.date.hijri;
  const g = data.date.readable;
  document.getElementById("dateLine").textContent = `${g} — ${h.day} ${h.month.ar} ${h.year} هـ (${city})${offlineNote}`;
  const items = [
    ["الفجر", t.Fajr],
    ["الشروق", t.Sunrise],
    ["الظهر", t.Dhuhr],
    ["العصر", t.Asr],
    ["المغرب", t.Maghrib],
    ["العشاء", t.Isha]
  ];
  document.getElementById("prayerGrid").innerHTML = items
    .map(([n, v]) => `<div class="prayer-item"><strong>${n}</strong><span>${v}</span></div>`)
    .join("");
  document.getElementById("nightBar").textContent =
    `منتصف الليل: ${t.Midnight} | الثلث الأخير: ${t.Lastthird}`;
}

function playAdhan() {
  adhanPlayer.src = ADHAN_URL;
  adhanPlayer.play().catch(() => {
    document.getElementById("notifyStatus").textContent = "تعذر تشغيل الأذان؛ تحقق من الاتصال بالإنترنت.";
  });
}

async function loadTimings(city) {
  const cacheKey = `timings_${city}`;
  try {
    const res = await fetch(
      `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(city)}&country=Egypt&method=5`
    );
    const json = await res.json();
    localStorage.setItem(cacheKey, JSON.stringify(json.data));
    applyTimingsUI(json.data, city);
  } catch {
    const cached = localStorage.getItem(cacheKey);
    if (cached) applyTimingsUI(JSON.parse(cached), city, " — محفوظ بدون نت");
    else document.getElementById("dateLine").textContent = "تعذر تحديث المواقيت حالياً";
  }
}

setInterval(() => {
  if (!latestTimings || !document.getElementById("autoAdhanCheck").checked) return;
  const now = new Date();
  const current = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  const prayers = [
    ["الفجر", latestTimings.Fajr],
    ["الظهر", latestTimings.Dhuhr],
    ["العصر", latestTimings.Asr],
    ["المغرب", latestTimings.Maghrib],
    ["العشاء", latestTimings.Isha]
  ];
  for (const [name, time] of prayers) {
    const clean = (time || "").slice(0, 5);
    const slot = `${name}-${current}`;
    if (clean === current && lastTriggeredSlot !== slot) {
      lastTriggeredSlot = slot;
      playAdhan();
      if (Notification.permission === "granted") {
        new Notification("رفيق رمضان", { body: `حان الآن موعد أذان ${name}` });
      }
    }
  }
}, 30000);

document.getElementById("saveCityBtn").onclick = () => {
  const c = document.getElementById("cityInput").value.trim() || "Diyarb Negm";
  localStorage.setItem("city", c);
  loadTimings(c);
};
loadTimings(DEFAULT_CITY);

// المصحف لوحده + التفسير لوحده + حفظ بدون نت
const quranSurahSelect = document.getElementById("quranSurahSelect");
const tafsirSurahSelect = document.getElementById("tafsirSurahSelect");
const tafsirSelect = document.getElementById("tafsirSelect");
const reciterSelect = document.getElementById("reciterSelect");

const FALLBACK_SURAHS = Array.from({ length: 114 }, (_, i) => ({ number: i + 1, name: `سورة ${i + 1}` }));

async function loadSurahLists() {
  let list = FALLBACK_SURAHS;
  try {
    const res = await fetch("https://api.alquran.cloud/v1/surah");
    const json = await res.json();
    list = json.data;
    localStorage.setItem("surahList", JSON.stringify(list));
  } catch {
    const cached = localStorage.getItem("surahList");
    if (cached) list = JSON.parse(cached);
  }
  const options = list.map((s) => `<option value="${s.number}">${s.number}. ${s.name}</option>`).join("");
  quranSurahSelect.innerHTML = options;
  tafsirSurahSelect.innerHTML = options;
  quranSurahSelect.value = "2";
  tafsirSurahSelect.value = "2";
  loadQuranSurah(2);
  loadTafsirSurah(2, tafsirSelect.value);
}

function renderQuranText(ayahs) {
  document.getElementById("quranContainer").innerHTML = ayahs
    .map((a) => `<span class="ayah-inline">${a.text} <span class="ayah-num">﴿${a.numberInSurah}﴾</span> </span>`)
    .join("");
}

async function loadQuranSurah(num) {
  const key = `quran_${num}`;
  const container = document.getElementById("quranContainer");
  container.textContent = "جاري تحميل السورة...";
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${num}/quran-uthmani`);
    const json = await res.json();
    localStorage.setItem(key, JSON.stringify(json.data.ayahs));
    renderQuranText(json.data.ayahs);
  } catch {
    const cached = localStorage.getItem(key);
    if (cached) renderQuranText(JSON.parse(cached));
    else container.textContent = "السورة غير متوفرة بدون نت بعد؛ افتحها مرة بالإنترنت لحفظها.";
  }
}

function renderTafsirCards(ayahs) {
  document.getElementById("tafsirContainer").innerHTML = ayahs
    .map((a) => `<div class="card"><small>آية ${a.numberInSurah}</small><p class="tafsir-text">${a.text}</p></div>`)
    .join("");
}

async function loadTafsirSurah(num, tafsirEdition) {
  const key = `tafsir_${num}_${tafsirEdition}`;
  const container = document.getElementById("tafsirContainer");
  container.textContent = "جاري تحميل التفسير...";
  try {
    const res = await fetch(`https://api.alquran.cloud/v1/surah/${num}/${tafsirEdition}`);
    const json = await res.json();
    localStorage.setItem(key, JSON.stringify(json.data.ayahs));
    renderTafsirCards(json.data.ayahs);
  } catch {
    const cached = localStorage.getItem(key);
    if (cached) renderTafsirCards(JSON.parse(cached));
    else container.textContent = "التفسير غير متوفر بدون نت بعد.";
  }
}

document.getElementById("cacheSurahBtn").onclick = async () => {
  const num = quranSurahSelect.value || "2";
  await Promise.all([loadQuranSurah(num), loadTafsirSurah(num, tafsirSelect.value)]);
  alert(`تم حفظ سورة ${num} وتفسيرها للعمل بدون نت.`);
};

async function playSelectedSurah() {
  const num = quranSurahSelect.value || "2";
  const reciter = reciterSelect.value || "ar.alafasy";
  const res = await fetch(`https://api.alquran.cloud/v1/surah/${num}/${reciter}`);
  const data = await res.json();
  const list = (data.data?.ayahs || []).map((a) => a.audio).filter(Boolean);
  if (!list.length) return;
  let i = 0;
  const playNext = () => {
    quranPlayer.src = list[i];
    quranPlayer.play().catch(() => {});
  };
  quranPlayer.onended = () => {
    i += 1;
    if (i < list.length) playNext();
  };
  playNext();
}

document.getElementById("playSurahBtn").onclick = playSelectedSurah;
document.getElementById("stopAudioBtn").onclick = () => {
  quranPlayer.pause();
  quranPlayer.currentTime = 0;
};
quranSurahSelect.onchange = () => loadQuranSurah(quranSurahSelect.value);
tafsirSurahSelect.onchange = () => loadTafsirSurah(tafsirSurahSelect.value, tafsirSelect.value);
tafsirSelect.onchange = () => loadTafsirSurah(tafsirSurahSelect.value, tafsirSelect.value);
loadSurahLists();

// القبلة
document.getElementById("qiblaBtn").onclick = () => {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const { latitude, longitude } = pos.coords;
    const res = await fetch(`https://api.aladhan.com/v1/qibla/${latitude}/${longitude}`);
    const data = await res.json();
    document.getElementById("qiblaInfo").textContent =
      `اتجاه القبلة: ${data.data.direction.toFixed(1)}° من الشمال`;
  });
};

// الزكاة
document.getElementById("calcZakatBtn").onclick = () => {
  const val = parseFloat(document.getElementById("wealthInput").value || "0");
  document.getElementById("zakatResult").textContent = `قيمة الزكاة المستحقة: ${(val * 0.025).toFixed(2)}`;
};

// الأذان والإشعارات
document.getElementById("playAdhanBtn").onclick = playAdhan;
document.getElementById("stopAdhanBtn").onclick = () => {
  adhanPlayer.pause();
  adhanPlayer.currentTime = 0;
};
document.getElementById("notifyBtn").onclick = async () => {
  if (!("Notification" in window)) return;
  const p = await Notification.requestPermission();
  document.getElementById("notifyStatus").textContent = `حالة الإشعارات: ${p}`;
};
document.getElementById("testNotifyBtn").onclick = () => {
  if (Notification.permission === "granted") {
    new Notification("رفيق رمضان", { body: "تذكير بالصلاة والأذكار." });
  }
};

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("./sw.js");
}let deferredPrompt = null;
const installBanner = document.getElementById("installBanner");
const installAppBtn = document.getElementById("installAppBtn");

window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  deferredPrompt = e;
  if (installBanner) installBanner.style.display = "flex";
});

installAppBtn?.addEventListener("click", async () => {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    if (installBanner) installBanner.style.display = "none";
  } else {
    alert("افتح القائمة (⋮) في Chrome واختر Install app أو Add to Home screen.");
  }
});

window.addEventListener("appinstalled", () => {
  if (installBanner) installBanner.style.display = "none";
});