/* Ayra Maryam's World: main app logic. Data stays on this iPad (localStorage + IndexedDB for recordings). */
(function(){
"use strict";
const D = window.SCHOOL, KEY = "ira-world-v1";
const HUDHUD_URL = "https://claude.ai/artifact/PcBV6M9QnJCm42M9bxgrfX";

// ---------- helpers ----------
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const pad = n => (n < 10 ? "0" : "") + n;
const ymd = d => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const parse = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const today = () => ymd(new Date());
const DAYN = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const MON = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const nice = s => { const d = parse(s); return DAYN[d.getDay()].slice(0,3) + " " + d.getDate() + " " + MON[d.getMonth()].slice(0,3); };
const daysBetween = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- state ----------
const DEF = {
  name: "Ayra Maryam", mascot: "🦉", mascotName: "Luna", theme: "",
  stars: 0, hearts: 0, rainbows: 0, cakes: 0, days: {},
  hifdh: { learn: [90, 91, 92], revise: [89, 93, 94, 95, 96], read: [85], chunk: 1, parts: {}, v2: true },
  hw: { done: {}, custom: [] },
  bag: { notes: [], items: {} },
  quiz: { played: 0, best: {} },
  ft: { product: "", steps: {} },
  pin: "", lastPopup: "", books: []
};
let S;
try { S = Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { S = Object.assign({}, DEF); }
if (S.name === "Ira") S.name = "Ayra Maryam";
for (const k of ["hifdh", "hw", "bag", "quiz", "ft"]) S[k] = Object.assign({}, DEF[k], S[k] || {});
if (!S.hifdh.v2) { S.hifdh.chunk = 1; S.hifdh.v2 = true; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Storage is full"); } };
const day = (k = today()) => (S.days[k] = S.days[k] || { t: {}, bag: {} });

const ICON = { stars: "⭐", hearts: "❤️", rainbows: "🌈", cakes: "🎂" };
function reward(kind, n, msg) {
  S[kind] = Math.max(0, (S[kind] || 0) + n); save();
  if (n > 0) { toast((msg || "Well done!") + " +" + n + " " + ICON[kind]); cheer(ICON[kind]); }
}
function star(n, msg) { reward("stars", n, msg); }
function toast(t) {
  const el = document.createElement("div"); el.className = "toast"; el.textContent = t;
  document.body.appendChild(el); setTimeout(() => el.remove(), 1900);
}
function cheer(icon) {
  for (let i = 0; i < 14; i++) {
    const s = document.createElement("div");
    s.textContent = icon && i % 2 ? icon : ["⭐","✨","🌟","💜"][i % 4];
    s.style.cssText = "position:fixed;z-index:30;pointer-events:none;font-size:" + (18 + Math.random() * 20) + "px;left:" + (Math.random() * 100) + "vw;top:-30px;transition:transform 1.4s ease-in,opacity 1.4s";
    document.body.appendChild(s);
    requestAnimationFrame(() => { s.style.transform = "translateY(" + (60 + Math.random() * 40) + "vh) rotate(" + (Math.random() * 360) + "deg)"; s.style.opacity = "0"; });
    setTimeout(() => s.remove(), 1500);
  }
}

// ---------- school calendar ----------
function eventsOn(ds) {
  return D.calendar.filter(e => ds >= e.d && ds <= (e.to || e.d));
}
function isHoliday(ds) {
  const w = parse(ds).getDay();
  if (w === 0 || w === 6) return true;
  return eventsOn(ds).some(e => e.type === "holiday");
}
function nextSchoolDay(from) {
  let d = addDays(parse(from), 1);
  for (let i = 0; i < 120; i++) { const s = ymd(d); if (!isHoliday(s)) return s; d = addDays(d, 1); }
  return null;
}
function upcoming(n, types) {
  const t = today();
  return D.calendar.filter(e => (e.to || e.d) >= t && (!types || types.includes(e.type))).sort((a, b) => a.d < b.d ? -1 : 1).slice(0, n);
}

// ---------- bag planner ----------
function bagFor(ds) {
  const w = parse(ds).getDay();
  const subjects = [...new Set((D.timetable[w] || []))];
  const items = Object.assign({}, D.bagItems, S.bag.items || {});
  const notes = D.bagNotes.concat(S.bag.notes || []).filter(n => ds >= n.from && ds <= (n.to || n.from));
  const groups = [];
  const leave = [];
  groups.push({ title: "Every day", items: (D.everyday || []).slice() });
  const exams = eventsOn(ds).filter(e => e.type === "exam");
  if (exams.length) groups.push({ title: "📝 Test day: " + exams.map(e => e.t).join(", "), items: ["Check your pencils are sharp ✏️", "A calm heart and a Bismillah 🤲"] });
  for (const sub of subjects) {
    const base = sub.replace(/ (LB|WB)$/, "");
    const subNotes = notes.filter(n => n.subject === base || n.subject === sub);
    let list = (items[sub] || []).slice();
    let note = "";
    for (const n of subNotes) {
      if (n.replace) list = []; list = list.concat(n.bring || []);
      (n.leave || []).forEach(x => leave.push(x));
      note = n.text || note;
    }
    if (sub === "English" && !list.length) note = note || "English books stay in your school cubicle.";
    if (sub === "PE") note = note || "PE today 🏃";
    if (list.length || note) groups.push({ title: base, items: [...new Set(list)], note });
  }
  return { ds, subjects, groups, leave };
}
function bagPopup(auto) {
  const ds = nextSchoolDay(today());
  if (!ds) return;
  const b = bagFor(ds), st = day();
  const key = it => ds + "|" + it;
  const all = b.groups.flatMap(g => g.items);
  const done = all.filter(it => st.bag[key(it)]).length;
  let h = `<div class="row"><div class="big">🎒</div><div class="grow"><h3>Pack your bag for ${esc(nice(ds))}</h3><div class="sub">${done} of ${all.length} packed</div></div><button class="btn alt sm" data-close>✕</button></div>
  <div class="bar" style="margin:10px 0"><i style="width:${all.length ? Math.round(done / all.length * 100) : 0}%"></i></div>
  <div class="sub">Classes: ${esc(b.subjects.join(" · "))}</div>`;
  for (const g of b.groups) {
    h += `<h3 style="margin-top:16px">${esc(g.title)}</h3>`;
    if (g.note) h += `<div class="sub" style="margin-bottom:6px">💬 ${esc(g.note)}</div>`;
    for (const it of g.items) {
      const on = st.bag[key(it)];
      h += `<button class="tick ${on ? "" : ""}" data-bag="${esc(it)}" style="margin:6px 0"><span class="chk ${on ? "on" : ""}">${on ? "✓" : ""}</span><span>${esc(it)}</span></button>`;
    }
  }
  if (b.leave.length) h += `<h3 style="margin-top:16px">🏠 Leave at home</h3><div>${b.leave.map(x => `<span class="pill" style="margin:3px">${esc(x)}</span>`).join("")}</div>`;
  h += `<div style="margin-top:18px"><button class="btn" data-bagdone style="width:100%">${done === all.length ? "All packed! ⭐" : "I packed everything!"}</button></div>`;
  sheet(h, el => {
    el.querySelectorAll("[data-bag]").forEach(x => x.onclick = () => { const k = key(x.dataset.bag); st.bag[k] = !st.bag[k]; save(); bagPopup(); });
    el.querySelector("[data-bagdone]").onclick = () => {
      all.forEach(it => st.bag[key(it)] = true);
      if (!st.t.bag) { st.t.bag = 1; star(1, "Bag packed!"); } else save();
      closeSheet(); render();
    };
  });
  if (auto) { S.lastPopup = today(); save(); }
}

// ---------- modal ----------
function sheet(html, bind) {
  closeSheet();
  const m = document.createElement("div"); m.className = "modal"; m.id = "modal";
  m.innerHTML = `<div class="sheet">${html}</div>`;
  m.onclick = e => { if (e.target === m || e.target.closest("[data-close]")) closeSheet(); };
  document.body.appendChild(m);
  bind && bind(m);
}
function closeSheet() { const m = $("#modal"); if (m) m.remove(); }

// ---------- Hifdh ----------
function chunksOf(s) {
  const n = window.SURAHS[s][2], c = Math.max(1, S.hifdh.chunk || 3), out = [];
  for (let a = 1; a <= n; a += c) out.push({ s, a, b: Math.min(n, a + c - 1), k: s + ":" + a + "-" + Math.min(n, a + c - 1) });
  return out;
}
const part = k => (S.hifdh.parts[k] = S.hifdh.parts[k] || { l: 0, r: 0, m: 0, done: false });
const qurl = c => "https://quran.com/" + c.s + "/" + c.a + "-" + c.b;
function nextChunk() {
  for (const s of S.hifdh.learn) for (const c of chunksOf(s)) if (!part(c.k).done) return c;
  return null;
}
function wordOfDay(ds) {
  const n = window.WORDS.length, i = ((daysBetween("2026-12-10", ds || today()) % n) + n) % n;
  return window.WORDS[i];
}
function learntToday() { const t = today(); return Object.values(S.hifdh.parts).filter(p => p.done && p.on === t).length; }
function setKnown(s, n) {
  for (const c of chunksOf(s)) { const p = part(c.k); if (c.b <= n) { if (!p.done) { p.done = true; p.on = "known"; } } else if (p.on === "known") { p.done = false; delete p.on; } }
  save();
}
function knownUpTo(s) { let n = 0; for (const c of chunksOf(s)) { if (part(c.k).done) n = c.b; else break; } return n; }
function chunksDone() { return Object.values(S.hifdh.parts).filter(p => p.done).length; }
function sname(s) { const x = window.SURAHS[s]; return x ? "Surah " + x[0] : "Surah " + s; }

function ayahBox(s, a, b) {
  const T = (window.QTEXT || {})[s]; if (!T) return "";
  let h = "";
  for (let i = a; i <= b; i++) { const v = T[i - 1]; if (!v) continue;
    h += `<div class="ayah"><div class="ar" dir="rtl" lang="ar">${esc(v[0])} <span class="an">﴿${i}﴾</span></div><div class="tr">${esc(v[1])}</div><div class="mn">💡 ${esc(v[2])}</div></div>`; }
  return h;
}
function surahWords(s) {
  const T = (window.QTEXT || {})[s]; if (!T) return;
  sheet(`<div class="row"><div class="big">📜</div><div class="grow"><h3>${esc(sname(s))}</h3><div class="sub">Arabic, how to say it, and what it means</div></div><button class="btn alt sm" data-close>✕</button></div>${ayahBox(s, 1, T.length)}`, () => {});
}

function hifdhPractice(c) {
  const p = part(c.k);
  if (day().t.heard && p.l < 1) { p.l = 1; save(); }
  const need = { l: 1, r: 3, m: 3 };
  const stepRow = (id, label, help, val) => `<div class="step"><div class="row"><div class="grow"><b>${label}</b><div class="sub">${help}</div></div>
    <div class="dots">${Array.from({ length: need[id] }, (_, i) => `<i class="${val > i ? "on" : ""}"></i>`).join("")}</div></div>
    <div class="row" style="margin-top:10px;gap:8px">${id === "l" ? `<a class="btn sm" href="https://quran.com/${c.s}" target="_blank" rel="noopener">🔊 Listen to the whole surah</a>` : `<a class="btn alt sm" href="${qurl(c)}" target="_blank" rel="noopener">🔊 Hear this ayah</a>`}<button class="btn sm ${val >= need[id] ? "alt" : ""}" data-inc="${id}">${val >= need[id] ? "Done ✓" : id === "l" ? "I listened!" : "+1 time"}</button></div></div>`;
  const ready = p.l >= 1 && p.r >= 3 && p.m >= 3;
  const ayahTxt = c.a === c.b ? "Ayah " + c.a : "Ayah " + c.a + " to " + c.b;
  const h = `<div class="row"><div class="big">📖</div><div class="grow"><h3>${esc(sname(c.s))}</h3><div class="sub">${ayahTxt} · just one small line today, you can do it!</div></div><button class="btn alt sm" data-close>✕</button></div>
  <div class="step"><b>📜 Today's line</b>${ayahBox(c.s, c.a, c.b)}</div>
  ${stepRow("l", "1. Listen to the whole surah once", "Tap Listen, hear the full surah, then come back.", p.l)}
  ${stepRow("r", "2. Read today's line 3 times", "Read " + ayahTxt.toLowerCase() + " from your Qur'an slowly.", p.r)}
  ${stepRow("m", "3. Say it 3 times without looking", "Close the book and try. Mistakes are okay!", p.m)}
  <div class="step"><b>🎙️ Record yourself</b><div class="sub">Say it once and listen back.</div>
   <div class="row" style="margin-top:10px;gap:8px"><button class="btn sm" id="recBtn">● Record</button><button class="btn sm alt" id="playBtn">▶ Play mine</button></div><div class="sub" id="recMsg"></div></div>
  <button class="btn" style="width:100%;margin-top:8px" data-learnt ${ready ? "" : "disabled style=\"width:100%;margin-top:8px;opacity:.5\""}>${ready ? "I know it! ⭐⭐⭐" : "Finish the 3 steps first"}</button>`;
  sheet(h, el => {
    el.querySelectorAll("[data-inc]").forEach(b => b.onclick = () => {
      const id = b.dataset.inc; if (id === "l") day().t.heard = 1; if (p[id] < need[id]) { p[id]++; save(); if (p[id] === need[id]) toast("Great job! 🌟"); }
      const d = day(); if (!d.t.hifdh) { d.t.hifdh = 1; star(1, "Hifdh practice!"); }
      hifdhPractice(c);
    });
    const L = el.querySelector("[data-learnt]");
    if (ready) L.onclick = () => { const bonus = learntToday() >= 1; p.done = true; p.on = today(); save(); if (bonus) reward("rainbows", 1, "Bonus line! A rainbow for you"); else star(3, "MashaAllah! You learnt today's line"); closeSheet(); render(); };
    recorder(el, c.k);
  });
}

// recordings in IndexedDB
let idb;
function db() {
  return idb || (idb = new Promise((res, rej) => { const r = indexedDB.open("ira-rec", 1); r.onupgradeneeded = () => r.result.createObjectStore("rec"); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }));
}
async function recPut(k, blob) { const d = await db(); return new Promise(r => { const t = d.transaction("rec", "readwrite"); t.objectStore("rec").put(blob, k); t.oncomplete = r; }); }
async function recGet(k) { const d = await db(); return new Promise(r => { const q = d.transaction("rec").objectStore("rec").get(k); q.onsuccess = () => r(q.result); q.onerror = () => r(null); }); }
function recorder(el, k) {
  const btn = el.querySelector("#recBtn"), play = el.querySelector("#playBtn"), msg = el.querySelector("#recMsg");
  let mr = null, chunks = [];
  btn.onclick = async () => {
    if (mr && mr.state === "recording") { mr.stop(); return; }
    if (!navigator.mediaDevices || !window.MediaRecorder) { msg.textContent = "Recording doesn't work here. Ask Mama to use the phone recorder."; return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const type = ["audio/mp4", "audio/webm", ""].find(t => !t || MediaRecorder.isTypeSupported(t));
      mr = new MediaRecorder(stream, type ? { mimeType: type } : undefined); chunks = [];
      mr.ondataavailable = e => e.data.size && chunks.push(e.data);
      mr.onstop = async () => { stream.getTracks().forEach(t => t.stop()); const blob = new Blob(chunks, { type: mr.mimeType || "audio/mp4" }); await recPut(k, blob); btn.textContent = "● Record again"; msg.textContent = "Saved! Tap Play mine to listen 🎧"; };
      mr.start(); btn.textContent = "■ Stop"; msg.textContent = "Recording… say it beautifully 🌸";
    } catch (e) { msg.textContent = "Please allow the microphone (Settings › Safari › Microphone)."; }
  };
  play.onclick = async () => { const b = await recGet(k); if (!b) { msg.textContent = "No recording yet."; return; } new Audio(URL.createObjectURL(b)).play(); };
}

// ---------- quiz ----------
function makeQuiz(subj) {
  const bank = window.QUIZ[subj];
  let qs = bank.gen ? window[bank.gen]() : shuffle(bank.q).slice(0, 8);
  if (bank.tables) {
    const tq = [];
    for (let i = 0; i < 2; i++) { const a = 2 + Math.floor(Math.random() * 11), b = 2 + Math.floor(Math.random() * 11), r = a * b;
      const opts = shuffle([...new Set([r, r + a, r - b, r + 1, a + b])].filter(x => x > 0)).slice(0, 3); if (!opts.includes(r)) opts[0] = r;
      const o = shuffle(opts.map(String)); tq.push([a + " × " + b + " = ?", o, o.indexOf(String(r))]); }
    qs = shuffle(qs.slice(0, 6).concat(tq));
  }
  return qs.map(q => { const order = shuffle(q[1].map((t, i) => i)); return [q[0], order.map(i => q[1][i]), order.indexOf(q[2])]; });
}
function runQuiz(subj) {
  const qs = makeQuiz(subj); let i = 0, score = 0;
  const show = () => {
    if (i >= qs.length) {
      const st = score >= qs.length - 1 ? 3 : score >= qs.length / 2 ? 2 : 1;
      S.quiz.played = (S.quiz.played || 0) + 1; S.quiz.best[subj] = Math.max(S.quiz.best[subj] || 0, score); save();
      star(st, score === qs.length ? "Perfect score!" : "Quiz done!");
      const msg = score === qs.length ? "MashaAllah! Every answer right! 🏆" : score >= qs.length / 2 ? "Great work! Keep going 💪" : "Good try! Practice makes you stronger 🌱";
      sheet(`<div style="text-align:center"><div class="big">${S.mascot}</div><h3>${esc(msg)}</h3><div class="count">${score} / ${qs.length}</div><div style="margin-top:16px" class="row"><button class="btn grow" data-again>Play again</button><button class="btn alt grow" data-close>Close</button></div></div>`, el => el.querySelector("[data-again]").onclick = () => runQuiz(subj));
      return;
    }
    const q = qs[i];
    sheet(`<div class="row"><div class="grow"><span class="pill">${esc(window.QUIZ[subj].emoji + " " + subj)}</span> <span class="sub">Question ${i + 1} of ${qs.length}</span></div><button class="btn alt sm" data-close>✕</button></div>
      <div class="bar" style="margin:10px 0"><i style="width:${i / qs.length * 100}%"></i></div>
      <h3 style="font-size:22px;margin:14px 0">${esc(q[0])}</h3>${q[1].map((o, j) => `<button class="qopt" data-o="${j}">${esc(o)}</button>`).join("")}<div id="fb" class="sub" style="min-height:28px;margin-top:6px"></div>`, el => {
      el.querySelectorAll("[data-o]").forEach(b => b.onclick = () => {
        if (el.dataset.answered) return; el.dataset.answered = 1;
        const j = +b.dataset.o, ok = j === q[2];
        if (ok) score++;
        b.classList.add(ok ? "right" : "wrong");
        el.querySelector(`[data-o="${q[2]}"]`).classList.add("right");
        el.querySelector("#fb").textContent = ok ? ["Yay! Correct! 🎉","Super! ⭐","You got it! 💜"][Math.floor(Math.random() * 3)] : "Almost! The right answer is green 💚";
        setTimeout(() => { i++; show(); }, ok ? 900 : 1700);
      });
    });
  };
  show();
}

// ---------- computed stats for badges ----------
function stats() {
  const s = Object.assign({}, S);
  const days = Object.entries(S.days);
  s._salahFull = days.filter(([k, d]) => ["fajr","dhuhr","asr","maghrib","isha"].every(x => d.t[x])).length;
  s._readDays = days.filter(([k, d]) => d.t.quran).length;
  s._bagDays = days.filter(([k, d]) => d.t.bag).length;
  s._chunksDone = chunksDone();
  const now = new Date(), mon = addDays(now, -((now.getDay() + 6) % 7));
  s._weekMissions = days.filter(([k, d]) => k >= ymd(mon) && (d.t.mission || Object.keys(d.t).some(x => x.startsWith("y-")))).length;
  return s;
}
function streak(key) {
  let n = 0, d = new Date();
  if (!(S.days[ymd(d)] || { t: {} }).t[key]) d = addDays(d, -1);
  while ((S.days[ymd(d)] || { t: {} }).t[key]) { n++; d = addDays(d, -1); }
  return n;
}

// ---------- homework ----------
function homework() {
  return D.homework.concat(S.hw.custom || []).map(h => Object.assign({ done: !!S.hw.done[h.id] }, h));
}

// ---------- views ----------
let tab = "today", schoolTab = "bag";
const TABS = [["today","🏠","Today"],["quran","📖","Qur'an"],["school","🎒","School"],["help","💖","Helper"],["quiz","🧠","Quiz"],["me","⭐","Me"]];
function renderTabs() {
  $("#tabs").innerHTML = TABS.map(([k, e, l]) => `<button class="${tab === k ? "on" : ""}" data-tab="${k}"><span>${e}</span>${l}</button>`).join("");
  $("#tabs").querySelectorAll("[data-tab]").forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); scrollTo(0, 0); });
}
function render() {
  document.body.className = S.theme ? "t-" + S.theme : "";
  renderTabs();
  const v = { today: vToday, quran: vQuran, school: vSchool, help: vHelp, quiz: vQuiz, me: vMe }[tab]();
  $("#app").innerHTML = v.html; v.bind && v.bind($("#app"));
}
function greet() {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}
function head(sub) {
  return `<header class="top"><div class="mascot">${S.mascot}</div><div class="grow"><h1>Assalamu alaikum, ${esc(S.name)}!</h1><div class="sub">${sub}</div></div><div class="row" style="gap:6px;flex-wrap:wrap;justify-content:flex-end;max-width:170px"><span class="pill">⭐ ${S.stars}</span><span class="pill">❤️ ${S.hearts}</span><span class="pill">🌈 ${S.rainbows}</span><span class="pill">🎂 ${S.cakes}</span></div></header>`;
}

function vToday() {
  const t = today(), d = day(t), nd = nextSchoolDay(t);
  const exams = upcoming(6, ["exam"]);
  const nextEx = exams.find(e => e.d >= t) || exams[0];
  const holi = upcoming(1, ["holiday"])[0];
  const c = nextChunk();
  const mi = (S.days[t] && S.days[t].mi != null) ? S.days[t].mi : (d.mi = Math.floor(Math.random() * window.MISSIONS.length));
  save();
  const hw = homework().filter(h => !h.done);
  const doneN = window.DAILY.filter(x => d.t[x.k]).length;
  let h = head(`${greet()}! ${S.mascotName} says: "${esc(["You are amazing!","Bismillah, let's begin!","Small steps every day 🌱","Allah loves those who try their best"][new Date().getDate() % 4])}"`);
  if (nextEx) {
    const dd = daysBetween(t, nextEx.d);
    h += `<div class="card hl"><div class="row"><div class="big">📝</div><div class="grow"><div class="sub">Next test</div><h3 style="margin:2px 0">${esc(nextEx.t)}</h3><div>${dd <= 0 ? "Today! You can do it 💪" : dd === 1 ? "Tomorrow" : "In " + dd + " days"} · ${esc(nice(nextEx.d < t ? t : nextEx.d))}</div></div></div></div>`;
  }
  h += `<div class="card"><div class="row"><div class="big">🎒</div><div class="grow"><h3>Pack for ${nd ? esc(nice(nd)) : "next school day"}</h3><div class="sub">${d.t.bag ? "Packed! ✓" : "Check what to bring"}</div></div><button class="btn" data-bag>${d.t.bag ? "Check again" : "Open"}</button></div></div>`;
  h += `<div class="card"><div class="row"><h3 class="grow">My stars today</h3><span class="pill">${doneN} / ${window.DAILY.length}</span></div><div class="bar" style="margin:6px 0 12px"><i style="width:${doneN / window.DAILY.length * 100}%"></i></div><div class="grid">`;
  for (const x of window.DAILY) h += `<button class="tick ${d.t[x.k] ? "on" : ""}" data-t="${x.k}"><span class="e">${x.e}</span><span>${esc(x.l)}</span></button>`;
  h += `</div></div>`;
  const tidyN = window.TIDY.filter(x => d.t[x.k]).length;
  h += `<div class="card"><div class="row"><h3 class="grow">🧺 Tidy &amp; ready</h3><span class="pill">${tidyN} / ${window.TIDY.length}</span></div><div class="grid" style="margin-top:10px">`;
  for (const x of window.TIDY) h += `<button class="tick ${d.t[x.k] ? "on" : ""}" data-t="${x.k}"><span class="e">${x.e}</span><span>${esc(x.l)}</span></button>`;
  h += `</div></div>`;
  h += `<div class="card"><h3>💪 Healthy me</h3><div class="grid" style="margin-top:10px">`;
  for (const x of window.HEALTH) h += `<button class="tick ${d.t[x.k] ? "on" : ""}" data-t="${x.k}"><span class="e">${x.e}</span><span>${esc(x.l)}</span></button>`;
  h += `</div></div>`;
  const wd = wordOfDay();
  h += `<div class="card"><div class="row"><div class="big" style="font-size:38px">${esc(wd[0])}</div><div class="grow"><h3>Qur'an word of the day</h3><div class="sub">${esc(wd[1])}: ${esc(wd[2])}</div></div><button class="btn ${d.t.word ? "alt" : ""}" data-word>${d.t.word ? "Learnt ✓" : "Learn it"}</button></div></div>`;
  const lt = learntToday(), at = c ? (c.a === c.b ? "ayah " + c.a : "ayah " + c.a + " to " + c.b) : "";
  h += `<div class="card"><div class="row"><div class="big">📖</div><div class="grow"><h3>${lt ? "Today's line is done! 🌸" : "Today's Hifdh: 1 line"}</h3><div class="sub">${!c ? "All learnt! MashaAllah 🌸 Time to revise." : lt ? "Want a bonus line? " + esc(sname(c.s)) + ", " + at + " (+2 ⭐)" : "Listen to " + esc(sname(c.s)) + " once, then learn " + at}</div></div><button class="btn ${lt ? "alt" : ""}" data-hifdh>${!c ? "Revise" : lt ? "Bonus" : "Start"}</button></div></div>`;
  h += `<div class="card"><div class="row"><div class="big">👶</div><div class="grow"><h3>Big Sister mission ❤️</h3><div>${esc(window.MISSIONS[mi])}</div></div><button class="btn ${d.t.mission ? "alt" : ""}" data-t2="mission">${d.t.mission ? "Done ✓" : "I did it!"}</button></div></div>`;
  if (hw.length) h += `<div class="card"><h3>✏️ Homework to do</h3><div class="list">${hw.slice(0, 4).map(x => `<div class="row"><button class="chk" data-hw="${esc(x.id)}"></button><div class="grow"><b>${esc(x.subject)}</b> · ${esc(x.text)}${x.due ? ` <span class="pill exam">by ${esc(nice(x.due))}</span>` : ""}</div></div>`).join("")}</div></div>`;
  if (holi) { const dd = daysBetween(t, holi.d); h += `<div class="card"><div class="row"><div class="big">🏖️</div><div class="grow"><h3>${esc(holi.t)}</h3><div class="sub">${dd <= 0 ? "Enjoy your holiday!" : "In " + dd + " days · " + esc(nice(holi.d))}</div></div></div></div>`; }
  h += `<div class="card"><div class="row"><div class="big">🐦</div><div class="grow"><h3>Ask Hudhud</h3><div class="sub">Your study buddy, with Mama</div></div><button class="btn" data-hud>Open</button></div></div>`;
  return { html: h, bind: el => {
    el.querySelectorAll("[data-t],[data-t2]").forEach(b => b.onclick = () => {
      const k = b.dataset.t || b.dataset.t2;
      if (k === "bag" && !d.t.bag) { bagPopup(); return; }
      const kind = k === "mission" ? "hearts" : "stars";
      if (d.t[k]) { delete d.t[k]; reward(kind, -1); } else { d.t[k] = 1; reward(kind, 1, k === "mission" ? "Super Sister!" : "Well done!"); }
      render();
    });
    el.querySelector("[data-bag]").onclick = () => bagPopup();
    el.querySelector("[data-word]").onclick = () => { tab = "quran"; quranTab = "word"; render(); };
    el.querySelector("[data-hifdh]").onclick = () => { if (c) hifdhPractice(c); else { tab = "quran"; render(); } };
    el.querySelectorAll("[data-hw]").forEach(b => b.onclick = () => { S.hw.done[b.dataset.hw] = today(); if (!d.t.homework) d.t.homework = 1; star(2, "Homework done!"); render(); });
    el.querySelector("[data-hud]").onclick = openHudhud;
  } };
}

let quranTab = "hifdh";
function vQuran() {
  const d = day();
  let h = head("Qur'an and Deen 📖 a little every day");
  h += `<div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:6px">${[["hifdh","📖 Hifdh"],["word","🔤 Word of the day"],["salah","🧎 Wudu & Salah"],["ie","🕌 IE lessons"]].map(([k, l]) => `<button class="btn sm ${quranTab === k ? "" : "alt"}" data-qt="${k}">${l}</button>`).join("")}</div>`;
  const tabs = el => el.querySelectorAll("[data-qt]").forEach(b => b.onclick = () => { quranTab = b.dataset.qt; render(); });
  if (quranTab === "word") return vWord(h, d, tabs);
  if (quranTab === "salah") return vSalah(h, tabs);
  if (quranTab === "ie") return vIE(h, tabs);
  const total = S.hifdh.learn.reduce((n, s) => n + chunksOf(s).length, 0);
  const done = S.hifdh.learn.reduce((n, s) => n + chunksOf(s).filter(c => part(c.k).done).length, 0);
  h += `<div class="card hl"><div class="row"><div class="big">🌸</div><div class="grow"><h3>My Hifdh</h3><div>${done} of ${total} lines learnt</div><div class="bar" style="margin-top:8px;background:rgba(255,255,255,.35)"><i style="width:${total ? done / total * 100 : 0}%;background:#fff"></i></div></div></div></div>`;
  for (const s of S.hifdh.learn) {
    const sr = window.SURAHS[s];
    const kn = knownUpTo(s);
    h += `<div class="card"><div class="row"><h3 class="grow">${esc(sname(s))} <span class="sub">· ${esc(sr[1])} · ${sr[2]} ayahs</span></h3><button class="btn alt sm" data-words="${s}">📜 Words</button></div>
      <label class="row sub" style="margin-bottom:8px">I already know up to ayah <select data-known="${s}" style="width:auto">${Array.from({ length: sr[2] + 1 }, (_, i) => `<option value="${i}" ${i === kn ? "selected" : ""}>${i === 0 ? "none yet" : i}</option>`).join("")}</select></label>`;
    for (const c of chunksOf(s)) {
      const p = part(c.k);
      h += `<div class="chunk ${p.done ? "done" : ""}"><span class="big" style="font-size:24px">${p.done ? "✅" : "🔹"}</span><div class="grow">Ayah ${c.a === c.b ? c.a : c.a + "–" + c.b}<div class="sub">${p.done ? "Learnt" : "Listen " + Math.min(p.l, 1) + "/1 · Read " + p.r + "/3 · Say " + p.m + "/3"}</div></div><button class="btn sm ${p.done ? "alt" : ""}" data-c="${c.k}">${p.done ? "Practise" : "Learn"}</button></div>`;
    }
    h += `</div>`;
  }
  const rev = S.hifdh.revise;
  if (rev.length) {
    h += `<div class="card"><h3>🔁 Revise (say to Mama)</h3><div class="sub">Pick one or two a day to keep them strong.</div><div class="grid" style="margin-top:10px">`;
    for (const s of rev) { const k = "rev-" + s; h += `<button class="tick ${d.t[k] ? "on" : ""}" data-rev="${s}"><span class="e">📗</span><span>${esc(window.SURAHS[s][0])}</span></button>`; }
    h += `</div></div>`;
  }
  const rs = streak("quran");
  h += `<div class="card"><div class="row"><div class="big">🕋</div><div class="grow"><h3>Daily Qur'an reading</h3><div class="sub">Reading: ${S.hifdh.read.map(s => esc(sname(s))).join(", ")}${rs ? " · 🔥 " + rs + " day streak" : ""}</div></div></div>
    <div class="row" style="margin-top:10px;gap:8px">${S.hifdh.read.map(s => `<a class="btn alt sm" target="_blank" rel="noopener" href="https://quran.com/${s}">🔊 Listen to ${esc(window.SURAHS[s][0])}</a>`).join("")}<button class="btn sm ${d.t.quran ? "alt" : ""}" data-read>${d.t.quran ? "Read today ✓" : "I read today!"}</button></div></div>`;
  h += `<div class="card"><div class="row"><div class="big">🧠</div><div class="grow"><h3>Qur'an quiz</h3><div class="sub">Surah names and order</div></div><button class="btn" data-qq>Play</button></div></div>`;
  return { html: h, bind: el => {
    tabs(el);
    el.querySelectorAll("[data-words]").forEach(b => b.onclick = () => surahWords(+b.dataset.words));
    el.querySelectorAll("[data-c]").forEach(b => b.onclick = () => { const [s, r] = b.dataset.c.split(":"); const [a, bb] = r.split("-").map(Number); hifdhPractice({ s: +s, a, b: bb, k: b.dataset.c }); });
    el.querySelectorAll("[data-known]").forEach(x => x.onchange = () => { setKnown(+x.dataset.known, +x.value); toast("Saved! 🌸"); render(); });
    el.querySelectorAll("[data-rev]").forEach(b => b.onclick = () => { const k = "rev-" + b.dataset.rev; if (d.t[k]) { delete d.t[k]; star(-1); } else { d.t[k] = 1; star(1, "Revision done!"); } render(); });
    el.querySelector("[data-read]").onclick = () => { if (!d.t.quran) { d.t.quran = 1; star(2, "Qur'an reading!"); render(); } };
    el.querySelector("[data-qq]").onclick = () => runQuiz("Qur'an");
  } };
}

function vWord(h, d, tabs) {
  const w = wordOfDay();
  const known = Object.keys(S.days).filter(k => S.days[k].t.word).sort().reverse();
  h += `<div class="card hl" style="text-align:center"><div class="sub">Today's Qur'an word</div><div style="font-size:72px;line-height:1.3;margin:6px 0" dir="rtl" lang="ar">${esc(w[0])}</div><h2 style="margin:4px 0">${esc(w[1])}</h2><div style="font-size:20px">${esc(w[2])}</div>${w[3] ? `<div class="sub" style="margin-top:8px">📍 ${esc(w[3])}</div>` : ""}</div>`;
  h += `<div class="card"><div class="sub">Say it 3 times, then tell Mama what it means.</div><button class="btn" style="width:100%;margin-top:10px" data-learn ${d.t.word ? "disabled" : ""}>${d.t.word ? "Learnt today ✓ MashaAllah!" : "I learnt it! ⭐"}</button></div>`;
  h += `<div class="card"><h3>🔤 My Qur'an words (${known.length})</h3><div class="row" style="flex-wrap:wrap;gap:8px">${known.map(k => { const x = wordOfDay(k); return `<span class="pill" style="font-size:16px"><span dir="rtl" lang="ar">${esc(x[0])}</span> ${esc(x[1])}</span>`; }).join("") || "<span class='sub'>Your words will collect here.</span>"}</div></div>`;
  return { html: h, bind: el => { tabs(el); const b = el.querySelector("[data-learn]"); if (b && !d.t.word) b.onclick = () => { d.t.word = 1; star(1, "New Qur'an word!"); render(); }; } };
}
function vSalah(h, tabs) {
  const I = window.IE, P = S.ieSteps || (S.ieSteps = {});
  const steps = (key, title, list) => `<div class="card"><h3>${title}</h3>${list.map((s, i) => `<div class="chunk"><span style="font-size:26px">${s[0]}</span><div class="grow"><b>Step ${i + 1}</b><div>${esc(s[1])}</div></div></div>`).join("")}<button class="btn" style="width:100%;margin-top:8px" data-ie="${key}">${day().t["ie-" + key] ? "Practised today ✓" : "I practised it today ⭐"}</button></div>`;
  h += `<div class="card"><div class="sub">💡 Always follow the way your teacher shows you in class.</div></div>`;
  h += steps("wudu", "💧 How to make wudu", I.wudu);
  h += steps("salah", "🧎 How to pray Salah", I.salah);
  h += `<div class="card"><h3>🔢 How many rak'ahs (fard)?</h3><div class="grid">${I.rakahs.map(r => `<div class="badge"><b>${r[0]}</b><div class="count">${r[1]}</div></div>`).join("")}</div></div>`;
  h += `<div class="card"><h3>🤲 Salah and masjid duas</h3>${I.duas.map(x => `<div class="step"><b>${esc(x[0])}</b><div style="margin-top:6px;font-style:italic">${esc(x[1])}</div><div class="sub" style="margin-top:6px">Meaning: ${esc(x[2])}</div></div>`).join("")}</div>`;
  return { html: h, bind: el => { tabs(el); el.querySelectorAll("[data-ie]").forEach(b => b.onclick = () => { const k = "ie-" + b.dataset.ie, d = day(); if (!d.t[k]) { d.t[k] = 1; star(1, "Great practice!"); render(); } }); } };
}
function vIE(h, tabs) {
  h += `<div class="card"><div class="row"><div class="grow"><h3>🕌 What we learn in Islamic Education</h3><div class="sub">Short notes from this term. Worksheets are in Google Classroom.</div></div><a class="btn sm" target="_blank" rel="noopener" href="https://classroom.google.com/c/ODYyNjA3NTM0ODEx">Open IE class</a></div></div>`;
  h += window.IE.lessons.map(l => `<div class="card"><h3>${esc(l[0])}</h3><div>${esc(l[1])}</div></div>`).join("");
  h += `<div class="card"><div class="row"><div class="big">🧠</div><div class="grow"><h3>IE quiz</h3></div><button class="btn" data-ieq>Play</button></div></div>`;
  return { html: h, bind: el => { tabs(el); el.querySelector("[data-ieq]").onclick = () => runQuiz("Islamic Education"); } };
}

function vSchool() {
  const sub = [["bag","🎒 Bag"],["hw","✏️ Homework"],["books","📚 My Books"],["cal","📅 Calendar"],["tt","🕘 Timetable"],["news","📣 News"],["proj","🌍 Project"],["kn","ಕ Kannada"],["ar","ع Arabic"]];
  let h = head("School planner");
  h += `<div class="row" style="flex-wrap:wrap;gap:8px;margin-bottom:6px">${sub.map(([k, l]) => `<button class="btn sm ${schoolTab === k ? "" : "alt"}" data-st="${k}">${l}</button>`).join("")}</div>`;
  const t = today();
  if (schoolTab === "bag") {
    const nd = nextSchoolDay(t), b = bagFor(nd);
    h += `<div class="card"><div class="row"><div class="big">🎒</div><div class="grow"><h3>Next school day: ${esc(nice(nd))}</h3><div class="sub">${esc(b.subjects.join(" · "))}</div></div><button class="btn" data-bag>Pack now</button></div></div>`;
    h += `<div class="card"><h3>What to bring</h3>${b.groups.map(g => `<div style="margin:10px 0"><b>${esc(g.title)}</b>${g.note ? `<div class="sub">💬 ${esc(g.note)}</div>` : ""}<div>${g.items.map(i => `<span class="pill" style="margin:3px">${esc(i)}</span>`).join("")}</div></div>`).join("")}${b.leave.length ? `<b>🏠 Leave at home</b><div>${b.leave.map(i => `<span class="pill" style="margin:3px">${esc(i)}</span>`).join("")}</div>` : ""}</div>`;
  }
  if (schoolTab === "hw") {
    const all = homework();
    h += `<div class="card"><h3>✏️ Homework</h3><div class="list">${all.map(x => `<div class="row"><button class="chk ${x.done ? "on" : ""}" data-hw="${esc(x.id)}">${x.done ? "✓" : ""}</button><div class="grow"><b>${esc(x.subject)}</b> · ${esc(x.text)}${x.due ? ` <span class="pill exam">by ${esc(nice(x.due))}</span>` : ""}${x.link ? ` <a href="${esc(x.link)}" target="_blank" rel="noopener">Open</a>` : ""}</div></div>`).join("") || "<div>No homework. Yay! 🎉</div>"}</div></div>
    <div class="card"><h3>➕ Add homework</h3><div class="row" style="gap:8px;flex-wrap:wrap"><select id="hwS" style="flex:1;min-width:150px">${Object.values(D.courses).map(c => `<option>${esc(c.name)}</option>`).join("")}</select><input id="hwD" type="date" style="flex:1;min-width:150px"></div><input id="hwT" placeholder="What to do?" style="margin-top:8px"><button class="btn" style="margin-top:8px;width:100%" data-addhw>Add</button></div>`;
  }
  if (schoolTab === "cal") {
    h += `<div class="card"><h3>Coming up</h3><div class="list">${upcoming(12).map(e => `<div class="row"><span class="pill ${e.type}">${e.type === "exam" ? "📝 Test" : e.type === "holiday" ? "🏖️ Holiday" : "📌 Event"}</span><div class="grow">${esc(e.t)}<div class="sub">${esc(nice(e.d))}${e.to ? " to " + esc(nice(e.to)) : ""}</div></div></div>`).join("")}</div></div>`;
    h += calMonth(calOffset);
  }
  if (schoolTab === "tt") {
    h += `<div class="card"><h3>My week</h3>${[1,2,3,4,5].map(w => `<div style="margin:10px 0"><b>${DAYN[w]}</b><div>${D.timetable[w].map(s => `<span class="pill" style="margin:3px">${esc(s)}</span>`).join("")}</div></div>`).join("")}<div class="sub">School: 7:20 AM arrive · 8:00 first class · 2:10 PM home time</div></div>`;
  }
  if (schoolTab === "news") {
    h += `<div class="card"><div class="row"><div class="grow"><h3>📣 From Google Classroom</h3><div class="sub">Updated ${esc(nice(D.updated))}</div></div><a class="btn sm" href="${D.classroomHome}" target="_blank" rel="noopener">Open Classroom</a></div></div>`;
    h += D.news.map(n => { const c = D.courses[n.c] || { name: "School", emoji: "🏫" }; return `<div class="card news"><div class="row"><span class="pill">${c.emoji} ${esc(c.name)}</span><span class="sub grow">${esc(nice(n.d))}</span><a href="${esc(n.l)}" target="_blank" rel="noopener">Open</a></div><div style="margin-top:8px">${esc(n.t)}</div></div>`; }).join("");
  }
  if (schoolTab === "proj") h += projectView();
  if (schoolTab === "kn") h += kannadaView();
  if (schoolTab === "ar") h += arabicView();
  if (schoolTab === "books") {
    const B = S.books || (S.books = []);
    const col = ["#ff7eb6","#7c5cff","#22b07d","#ff9f43","#3d8bfd","#e84393","#00b894"];
    h += `<div class="card hl"><div class="row"><div class="big">📚</div><div class="grow"><h3>My Bookshelf</h3><div>${B.length} book${B.length === 1 ? "" : "s"} read · 1 ⭐ for each book</div></div><a class="btn white sm" target="_blank" rel="noopener" href="https://www.kidsa-z.com/main/Login">Open Raz-Kids 📖</a></div></div>`;
    h += `<div class="card"><h3>➕ I finished a book!</h3><input id="bkT" placeholder="Book name" maxlength="80"><input id="bkA" placeholder="Writer (if you know)" maxlength="60" style="margin-top:8px"><label class="row" style="margin-top:8px"><input id="bkZ" type="checkbox" style="width:auto"> From Raz-Kids</label><button class="btn" style="width:100%;margin-top:8px" data-addbk>Put it on my shelf ⭐</button></div>`;
    if (B.length) h += `<div class="card"><div style="display:flex;flex-wrap:wrap;gap:6px;align-items:flex-end;border-bottom:8px solid #c79a6b;padding-bottom:4px">${B.map((b, i) => `<div title="${esc(b.t)}" style="background:${col[i % col.length]};color:#fff;width:46px;height:${130 + (i * 37) % 40}px;border-radius:6px 6px 2px 2px;writing-mode:vertical-rl;padding:8px 4px;font-weight:700;font-size:14px;overflow:hidden">${esc(b.t)}</div>`).join("")}</div>
      <div class="list" style="margin-top:10px">${B.slice().reverse().map(b => `<div class="row"><div class="grow"><b>${esc(b.t)}</b>${b.a ? " · " + esc(b.a) : ""}${b.z ? ' <span class="pill">Raz-Kids</span>' : ""}<div class="sub">${esc(nice(b.d))}</div></div><button class="btn alt sm" data-delbk="${esc(b.id)}">Remove</button></div>`).join("")}</div></div>`;
  }
  return { html: h, bind: el => {
    el.querySelectorAll("[data-st]").forEach(b => b.onclick = () => { schoolTab = b.dataset.st; render(); });
    el.querySelectorAll("[data-knc]").forEach(b => b.onclick = () => { window.knC = +b.dataset.knc; render(); });
    el.querySelectorAll("[data-knq]").forEach(b => b.onclick = () => runQuiz("Kannada"));
    el.querySelectorAll("[data-arq]").forEach(b => b.onclick = () => runQuiz("Arabic"));
    const bb = el.querySelector("[data-bag]"); if (bb) bb.onclick = () => bagPopup();
    el.querySelectorAll("[data-hw]").forEach(b => b.onclick = () => { const id = b.dataset.hw; if (S.hw.done[id]) { delete S.hw.done[id]; star(-2); } else { S.hw.done[id] = today(); day().t.homework = 1; star(2, "Homework done!"); } render(); });
    const ah = el.querySelector("[data-addhw]"); if (ah) ah.onclick = () => { const tx = $("#hwT").value.trim(); if (!tx) return; S.hw.custom.push({ id: "c" + Date.now(), subject: $("#hwS").value, text: tx, due: $("#hwD").value }); save(); toast("Added!"); render(); };
    el.querySelectorAll("[data-cal]").forEach(b => b.onclick = () => { calOffset += +b.dataset.cal; render(); });
    bindProject(el);
    const ab = el.querySelector("[data-addbk]"); if (ab) ab.onclick = () => { const t = $("#bkT").value.trim(); if (!t) { toast("Write the book name"); return; } S.books.push({ id: "b" + Date.now(), t, a: $("#bkA").value.trim(), z: $("#bkZ").checked, d: today() }); star(1, "Another book read!"); render(); };
    el.querySelectorAll("[data-delbk]").forEach(b => b.onclick = () => { const i = S.books.findIndex(x => x.id === b.dataset.delbk); if (i >= 0) { S.books.splice(i, 1); star(-1); render(); } });
  } };
}
let calOffset = 0;
function calMonth(off) {
  const n = new Date(), m = new Date(n.getFullYear(), n.getMonth() + off, 1), t = today();
  let h = `<div class="card"><div class="row"><button class="btn alt sm" data-cal="-1">‹</button><h3 class="grow" style="text-align:center;margin:0">${MON[m.getMonth()]} ${m.getFullYear()}</h3><button class="btn alt sm" data-cal="1">›</button></div><div class="cal" style="margin-top:10px">${["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(x => `<b>${x}</b>`).join("")}`;
  for (let i = 0; i < m.getDay(); i++) h += `<div></div>`;
  const last = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
  for (let dd = 1; dd <= last; dd++) {
    const ds = ymd(new Date(m.getFullYear(), m.getMonth(), dd)), ev = eventsOn(ds), w = parse(ds).getDay();
    const ty = ev.find(e => e.type === "exam") ? "exam" : ev.find(e => e.type === "holiday") ? "holiday" : ev.length ? "event" : (w === 0 || w === 6 ? "we" : "");
    h += `<div class="${ty} ${ds === t ? "today" : ""}" title="${esc(ev.map(e => e.t).join(", "))}">${dd}</div>`;
  }
  h += `</div><div class="row" style="gap:6px;margin-top:10px;flex-wrap:wrap"><span class="pill exam">Test</span><span class="pill holiday">Holiday</span><span class="pill event">Event</span></div>`;
  const evs = D.calendar.filter(e => { const a = e.d.slice(0, 7), b = (e.to || e.d).slice(0, 7), k = ymd(m).slice(0, 7); return a <= k && b >= k; });
  if (evs.length) h += `<div class="list" style="margin-top:8px">${evs.map(e => `<div>${esc(nice(e.d))}${e.to ? "–" + esc(nice(e.to)) : ""}: ${esc(e.t)}</div>`).join("")}</div>`;
  return h + `</div>`;
}

function arabicView() {
  const A = window.AR; if (!A) return "";
  let h = `<div class="card hl"><div class="row"><div class="big">ع</div><div class="grow"><h3>العَرَبِيَّة Arabic</h3><div class="sub">Words from your Arabic class. FA-2 is Units 3 and 4.</div></div><button class="btn white sm" data-arq>Quiz me ⭐</button></div></div>`;
  for (const u of A.units) h += `<div class="card"><h3>${esc(u.t)}</h3><div class="kn-grid">${u.w.map(w => `<div class="kn wide"><b class="arw" dir="rtl" lang="ar">${esc(w[0])}</b><span><i>${esc(w[1])}</i><br>${esc(w[2])}</span></div>`).join("")}</div></div>`;
  h += `<div class="card"><h3>🎨 Colours: boy word and girl word</h3><div class="list">${A.colours.map(c => `<div class="row"><span class="big" style="font-size:24px">${c[0]}</span><div class="grow">${c[3]}</div><b class="arw" dir="rtl" lang="ar">${c[1]}</b><span class="sub">👦</span><b class="arw" dir="rtl" lang="ar">${c[2]}</b><span class="sub">👧</span></div>`).join("")}</div></div>`;
  h += `<div class="card"><a class="btn alt" href="${A.classroom}" target="_blank" rel="noopener">Open Arabic class</a></div>`;
  return h;
}
function kannadaView() {
  const K = window.KN; if (!K) return "";
  const ci = window.knC || 0, cons = K.consonants.flat(), say = K.consSay.flat();
  const c = cons[ci];
  let h = `<div class="card hl"><div class="row"><div class="big">ಕ</div><div class="grow"><h3>ಕನ್ನಡ Kannada</h3><div class="sub">Letters, numbers, words and Kagunitha from your Kannada class</div></div><button class="btn white sm" data-knq>Quiz me ⭐</button></div></div>`;
  h += `<div class="card"><h3>ಸ್ವರಗಳು Vowels</h3><div class="kn-grid">${K.vowels.map((v, i) => `<div class="kn"><b>${v}</b><span>${K.vowelSay[i]}</span></div>`).join("")}${K.yoga.map(y => `<div class="kn"><b>${y[0]}</b><span>${y[1]}</span></div>`).join("")}</div></div>`;
  h += `<div class="card"><h3>ವ್ಯಂಜನಗಳು Consonants</h3><div class="sub">Tap a letter to see its Kagunitha below</div>${K.consonants.map((row, r) => `<div class="kn-grid">${row.map((x, j) => { const n = K.consonants.slice(0, r).flat().length + j; return `<button class="kn ${n === ci ? "on" : ""}" data-knc="${n}"><b>${x}</b><span>${say[n]}</span></button>`; }).join("")}</div>`).join("")}</div>`;
  h += `<div class="card"><h3>ಕಾಗುಣಿತ Kagunitha: ${c}</h3><div class="sub">The signs you learnt: ಅ to ಋ</div><div class="kn-grid">${K.signs.map(s => `<div class="kn"><b>${c + s[0]}</b><span>${say[ci].replace(/a$/, "") + s[1]}</span></div>`).join("")}</div></div>`;
  h += `<div class="card"><h3>ಸಂಖ್ಯೆಗಳು Numbers 1 to 20</h3><div class="kn-grid">${K.numbers.map((n, i) => `<div class="kn wide"><b>${n[0]}</b><span>${i + 1} · ${n[1]}<br><i>${n[2]}</i></span></div>`).join("")}</div></div>`;
  for (const [cat, o] of Object.entries(K.words)) h += `<div class="card"><h3>${o.e} ${cat}</h3><div class="kn-grid">${o.w.map(w => `<div class="kn wide"><b style="font-size:26px">${w[0]}</b><span>${w[1]}<br><i>${w[2]}</i> · ${w[3]}</span></div>`).join("")}</div></div>`;
  h += `<div class="card"><a class="btn alt" href="${K.classroom}" target="_blank" rel="noopener">Open Kannada class</a></div>`;
  return h;
}
function projectView() {
  const F = window.FAIRTRADE, P = S.ft;
  let h = `<div class="card hl"><h3>🌍 Journey of a Fair-Trade Product</h3><div>Global Perspectives project · 25 marks</div></div>`;
  h += `<div class="card"><h3>1. Pick your product</h3><div class="grid">${Object.keys(F.products).map(p => `<button class="tick ${P.product === p ? "on" : ""}" data-prod="${esc(p)}">${esc(p)}</button>`).join("")}</div></div>`;
  if (P.product) h += `<div class="card"><h3>The journey of ${esc(P.product)}</h3>${F.products[P.product].map((s, i) => `<div class="step"><b>Step ${i + 1}</b> ${i < F.products[P.product].length - 1 ? "➡️" : "🎉"}<div>${esc(s)}</div></div>`).join("")}<div class="sub">Draw each step in a box with an arrow to the next one.</div></div>`;
  h += `<div class="card"><h3>💡 Fair-trade facts to add</h3><div class="list">${F.facts.map(f => `<div>✔️ ${esc(f)}</div>`).join("")}</div></div>`;
  h += `<div class="card"><h3>✅ My project checklist</h3><div class="list">${F.steps.map((s, i) => `<div class="row"><button class="chk ${P.steps[i] ? "on" : ""}" data-fs="${i}">${P.steps[i] ? "✓" : ""}</button><div class="grow">${esc(s)}</div></div>`).join("")}</div></div>`;
  h += `<div class="card"><h3>🎨 Ways to show it</h3><div class="list"><div>🗺️ A poster map with arrows from the farm to you</div><div>📒 A zig-zag book: "Hi, I'm a cocoa bean!"</div><div>🎲 A board game: each square is one step of the journey</div></div></div>`;
  return h;
}
function bindProject(el) {
  el.querySelectorAll("[data-prod]").forEach(b => b.onclick = () => { S.ft.product = b.dataset.prod; save(); render(); });
  el.querySelectorAll("[data-fs]").forEach(b => b.onclick = () => { const i = b.dataset.fs; if (S.ft.steps[i]) { delete S.ft.steps[i]; star(-1); } else { S.ft.steps[i] = 1; star(1, "Project step done!"); } render(); });
}

function vHelp() {
  const d = day();
  let h = head("Helping is a big deal! 💖");
  h += `<div class="grid"><div class="card hl" style="text-align:center;margin:0"><div class="big">❤️</div><div class="count">${S.hearts}</div><div>hearts for Yusuf</div></div><div class="card hl" style="text-align:center;margin:0"><div class="big">🎂</div><div class="count">${S.cakes}</div><div>cakes for Mama</div></div></div>`;
  const mi = d.mi != null ? d.mi : 0;
  h += `<div class="card"><h3>👶 Big Sister for Yusuf</h3><div class="sub">Each one gives a ❤️</div><div class="grid" style="margin-top:10px"><button class="tick hrt ${d.t.mission ? "on" : ""}" data-y="mission"><span class="e">🎯</span><span>Today's mission: ${esc(window.MISSIONS[mi])}</span></button>`;
  window.YUSUF.forEach((x, i) => { const k = "y-" + i; h += `<button class="tick hrt ${d.t[k] ? "on" : ""}" data-y="${k}"><span class="e">${x[0]}</span><span>${esc(x[1])}</span></button>`; });
  h += `</div></div>`;
  h += `<div class="card"><h3>👩 Help Mama</h3><div class="sub">Each one gives a 🎂</div><div class="grid" style="margin-top:10px">`;
  window.MAMA.forEach((x, i) => { const k = "m-" + i; h += `<button class="tick cake ${d.t[k] ? "on" : ""}" data-mm="${k}"><span class="e">${x[0]}</span><span>${esc(x[1])}</span></button>`; });
  h += `</div></div>`;
  return { html: h, bind: el => {
    el.querySelectorAll("[data-y]").forEach(b => b.onclick = () => { const k = b.dataset.y; if (d.t[k]) { delete d.t[k]; reward("hearts", -1); } else { d.t[k] = 1; reward("hearts", 1, "Super Sister!"); } render(); });
    el.querySelectorAll("[data-mm]").forEach(b => b.onclick = () => { const k = b.dataset.mm; if (d.t[k]) { delete d.t[k]; reward("cakes", -1); } else { d.t[k] = 1; reward("cakes", 1, "Mama's helper!"); } render(); });
  } };
}

function vQuiz() {
  let h = head("Quiz time! Pick a subject 🧠");
  h += `<div class="grid">${Object.entries(window.QUIZ).map(([k, q]) => `<button class="card" style="text-align:center;margin:0" data-q="${esc(k)}"><div class="big">${q.emoji}</div><b>${esc(k)}</b><div class="sub">${S.quiz.best[k] != null ? "Best: " + S.quiz.best[k] : "New!"}</div></button>`).join("")}</div>`;
  h += `<div class="card" style="margin-top:16px"><div class="row"><div class="big">🐦</div><div class="grow"><h3>Want a quiz on any chapter?</h3><div class="sub">Ask Hudhud with Mama</div></div><button class="btn" data-hud>Ask</button></div></div>`;
  return { html: h, bind: el => { el.querySelectorAll("[data-q]").forEach(b => b.onclick = () => runQuiz(b.dataset.q)); el.querySelector("[data-hud]").onclick = openHudhud; } };
}

function vMe() {
  const st = stats();
  let h = head("My stars and badges");
  h += `<div class="grid">${[["⭐", S.stars, "stars"], ["❤️", S.hearts, "hearts for Yusuf"], ["🌈", S.rainbows, "bonus rainbows"], ["🎂", S.cakes, "cakes for Mama"]].map(([e, n, l]) => `<div class="card hl" style="text-align:center;margin:0"><div class="big">${e}</div><div class="count">${n}</div><div>${l}</div></div>`).join("")}</div>`;
  h += `<h2>Badges</h2><div class="grid">${window.BADGES.map(b => { const ok = b.t(st); return `<div class="badge ${ok ? "" : "lock"}"><div class="big">${b.e}</div><b>${esc(b.n)}</b><div class="sub">${esc(b.d)}</div></div>`; }).join("")}</div>`;
  h += `<div class="card" style="margin-top:16px"><div class="row"><div class="big">👑</div><div class="grow"><h3>Super Sister certificate</h3><div class="sub">${st._weekMissions} of 5 days helping Yusuf this week</div></div><button class="btn" data-cert ${st._weekMissions >= 5 ? "" : "disabled style=\"opacity:.5\""}>${st._weekMissions >= 5 ? "Open" : "Keep going"}</button></div></div>`;
  h += `<h2>Make it mine</h2><div class="card"><label>My name<input id="nm" value="${esc(S.name)}"></label>
    <div style="margin-top:12px">My buddy</div><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:6px">${["🦉","🐱","🐰","🦋","🐢","🦄","🐼","🐦"].map(m => `<button class="btn ${S.mascot === m ? "" : "alt"}" style="font-size:28px" data-m="${m}">${m}</button>`).join("")}</div>
    <label style="display:block;margin-top:12px">My buddy's name<input id="mn" value="${esc(S.mascotName)}"></label>
    <div style="margin-top:12px">My colours</div><div class="row" style="flex-wrap:wrap;gap:8px;margin-top:6px">${[["","💜 Purple"],["mint","💚 Mint"],["peach","🧡 Peach"],["sky","💙 Sky"]].map(([k, l]) => `<button class="btn ${S.theme === k ? "" : "alt"}" data-th="${k}">${l}</button>`).join("")}</div></div>`;
  h += `<div class="card"><div class="row"><div class="big">🔐</div><div class="grow"><h3>Grown-ups</h3><div class="sub">For Mama: settings, Hifdh portion, backup</div></div><button class="btn alt" data-parent>Open</button></div></div>`;
  return { html: h, bind: el => {
    el.querySelector("#nm").onchange = e => { S.name = e.target.value.trim() || "Ayra Maryam"; save(); render(); };
    el.querySelector("#mn").onchange = e => { S.mascotName = e.target.value.trim() || "Luna"; save(); };
    el.querySelectorAll("[data-m]").forEach(b => b.onclick = () => { S.mascot = b.dataset.m; save(); render(); });
    el.querySelectorAll("[data-th]").forEach(b => b.onclick = () => { S.theme = b.dataset.th; save(); render(); });
    const c = el.querySelector("[data-cert]"); if (c && st._weekMissions >= 5) c.onclick = cert;
    el.querySelector("[data-parent]").onclick = parentGate;
  } };
}
function cert() {
  sheet(`<div class="cert"><div class="big">👑</div><h2 style="margin:6px 0">Super Sister Certificate</h2><div>This is to certify that</div><h1 style="font-size:34px;margin:10px 0;color:var(--a)">${esc(S.name)}</h1><div>was a wonderful, kind and caring big sister to <b>Yusuf</b> this week.</div><div style="margin-top:10px">MashaAllah! 🌸</div><div class="sub" style="margin-top:14px">${esc(nice(today()))}</div></div><div class="row noprint" style="margin-top:14px;gap:8px"><button class="btn grow" onclick="window.print()">🖨️ Print</button><button class="btn alt grow" data-close>Close</button></div>`);
}

// ---------- grown-ups ----------
function parentGate() {
  if (!S.pin) {
    sheet(`<h3>🔐 Set a grown-up PIN</h3><div class="sub">4 numbers only Mama knows.</div><input id="p1" inputmode="numeric" maxlength="6" placeholder="New PIN" style="margin-top:10px"><button class="btn" style="width:100%;margin-top:10px" id="pok">Save</button>`, el => el.querySelector("#pok").onclick = () => { const v = $("#p1").value.trim(); if (v.length < 4) { toast("At least 4 numbers"); return; } S.pin = v; save(); parent(); });
    return;
  }
  sheet(`<h3>🔐 Grown-ups only</h3><input id="p1" type="password" inputmode="numeric" placeholder="PIN" style="margin-top:10px"><button class="btn" style="width:100%;margin-top:10px" id="pok">Open</button>`, el => el.querySelector("#pok").onclick = () => { if ($("#p1").value === S.pin) parent(); else toast("Not quite!"); });
}
function surahPicker(id, sel) {
  return `<div class="row" style="flex-wrap:wrap;gap:6px" id="${id}">${Object.keys(window.SURAHS).map(Number).map(s => `<button class="btn sm ${sel.includes(s) ? "" : "alt"}" data-s="${s}">${s} ${esc(window.SURAHS[s][0])}</button>`).join("")}</div>`;
}
function parent() {
  const H = S.hifdh;
  const notes = (S.bag.notes || []).map((n, i) => `<div class="row"><div class="grow"><b>${esc(nice(n.from))}${n.to && n.to !== n.from ? " to " + esc(nice(n.to)) : ""} · ${esc(n.subject)}</b><div class="sub">Bring: ${esc((n.bring || []).join(", "))}${n.leave && n.leave.length ? " · Leave: " + esc(n.leave.join(", ")) : ""}</div></div><button class="btn alt sm" data-dn="${i}">Delete</button></div>`).join("");
  sheet(`<div class="row"><h3 class="grow">Grown-ups</h3><button class="btn alt sm" data-close>✕</button></div>
  <div class="step"><b>📖 Hifdh: surahs to learn now</b><div class="sub">Tap to choose (from her teacher's portion).</div>${surahPicker("pl", H.learn)}
   <div style="margin-top:10px"><b>Revise</b></div>${surahPicker("pr", H.revise)}
   <div style="margin-top:10px"><b>Daily reading</b></div>${surahPicker("pd", H.read)}
   <label style="display:block;margin-top:10px">Lines (ayahs) to learn each day<select id="ch">${[1,2,3,4,5].map(n => `<option ${H.chunk === n ? "selected" : ""}>${n}</option>`).join("")}</select></label></div>
  <div class="step"><b>🎒 Teacher note for the bag</b><div class="sub">For example: Maths, bring only notebook, glue, scissors.</div>
   <div class="row" style="gap:6px;margin-top:8px"><input id="nf" type="date"><input id="nt" type="date"></div>
   <select id="ns" style="margin-top:6px">${[...new Set(Object.values(D.timetable).flat().map(s => s.replace(/ (LB|WB)$/, "")))].map(s => `<option>${esc(s)}</option>`).join("")}</select>
   <input id="nb" placeholder="Bring (comma separated)" style="margin-top:6px"><input id="nl" placeholder="Leave at home (comma separated)" style="margin-top:6px">
   <label class="row" style="margin-top:6px"><input id="nr" type="checkbox" style="width:auto"> Bring ONLY these for this subject</label>
   <button class="btn" style="width:100%;margin-top:8px" id="addn">Add note</button><div class="list" style="margin-top:8px">${notes}</div></div>
  <div class="step"><b>📚 Kids A-Z (Raz-Kids) on the iPad</b><div class="sub">1. Install the free <a href="https://apps.apple.com/app/id474207297" target="_blank" rel="noopener">Kids A-Z app</a> from the App Store.<br>2. Open it once and log in with Ayra Maryam's school class login. It stays logged in after that.<br>3. Offline books: when you have Wi-Fi, open the Kids A-Z app and look for a download (arrow or cloud) icon on the books. Tap it, and the book stays on the iPad to read without internet.<br>4. The "Open Raz-Kids" button on the bookshelf goes to the Kids A-Z login. If it opens Safari instead of the app, Ayra Maryam can just use the Kids A-Z app icon on the home screen.</div></div>
  <div class="step"><b>💾 Backup</b><div class="sub">Save Ayra Maryam's stars and progress to a file (for a new iPad). Recordings are not included.</div>
   <div class="row" style="gap:8px;margin-top:8px"><button class="btn" id="bk">Save backup</button><label class="btn alt" style="display:inline-flex;align-items:center">Restore<input id="rs" type="file" accept=".json,application/json" style="display:none"></label></div></div>
  <div class="step"><b>PIN</b><button class="btn alt sm" id="cp" style="margin-left:8px">Change PIN</button></div>`, el => {
    const pick = (id, arr) => el.querySelectorAll("#" + id + " [data-s]").forEach(b => b.onclick = () => { const s = +b.dataset.s, i = arr.indexOf(s); if (i >= 0) arr.splice(i, 1); else { arr.push(s); arr.sort((a, b) => a - b); } save(); b.classList.toggle("alt"); });
    pick("pl", H.learn); pick("pr", H.revise); pick("pd", H.read);
    el.querySelector("#ch").onchange = e => { H.chunk = +e.target.value; save(); toast("Saved"); };
    el.querySelector("#addn").onclick = () => {
      const f = $("#nf").value; if (!f) { toast("Pick a date"); return; }
      const sp = v => v.split(",").map(x => x.trim()).filter(Boolean);
      S.bag.notes.push({ from: f, to: $("#nt").value || f, subject: $("#ns").value, bring: sp($("#nb").value), leave: sp($("#nl").value), replace: $("#nr").checked, text: "" }); save(); toast("Note added"); parent();
    };
    el.querySelectorAll("[data-dn]").forEach(b => b.onclick = () => { S.bag.notes.splice(+b.dataset.dn, 1); save(); parent(); });
    el.querySelector("#bk").onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([JSON.stringify(S)], { type: "application/json" })); a.download = "ira-world-backup-" + today() + ".json"; document.body.appendChild(a); a.click(); a.remove(); };
    el.querySelector("#rs").onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const o = JSON.parse(t); if (!o || typeof o !== "object" || !o.days) throw 0; localStorage.setItem(KEY, JSON.stringify(o)); location.reload(); } catch (x) { toast("That file doesn't look right"); } }); };
    el.querySelector("#cp").onclick = () => { S.pin = ""; save(); parentGate(); };
  });
  const onClose = () => render(); const m = $("#modal"); if (m) m.addEventListener("click", e => { if (e.target === m || e.target.closest("[data-close]")) onClose(); });
}

// ---------- Hudhud ----------
function openHudhud() {
  if (HUDHUD_URL) { window.open(HUDHUD_URL, "_blank", "noopener"); return; }
  sheet(`<div style="text-align:center"><div class="big">🐦</div><h3>Hudhud is coming soon!</h3><div class="sub">Your study buddy is still learning to fly. In sha Allah very soon.</div><button class="btn" style="margin-top:14px" data-close>Okay</button></div>`);
}

// ---------- start ----------
render();
if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
const h = new Date().getHours();
if (h >= 15 && S.lastPopup !== today() && !day().t.bag && nextSchoolDay(today())) setTimeout(() => bagPopup(true), 700);
})();
