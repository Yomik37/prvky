// PrVKY – obrazovka, kostky, sbírka, slovník, hlášky, žebříček.
{
const $ = id => document.getElementById(id);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const { ELEMS, BY_SYM, grpOf, CHEM, GROUPS, BYKEY, MAX, TIER, TIERN, START } = CH;
const MOTION = !matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = ms => new Promise(r => setTimeout(r, MOTION ? ms : 0));
const SUB = "₀₁₂₃₄₅₆₇₈₉", nice = f => String(f).replace(/\d/g, d => SUB[d]);
const dateCz = t => t ? new Date(t).toLocaleDateString("cs-CZ", { day: "numeric", month: "numeric", year: "numeric" }) : "";
// obrázky kostek (vzhled z Do-Mi-Oh-YEAH!): celá kostka na výšku, a čtverec na klávesnici
// kostka prvku: pryskyřicová kostka v barvě skupiny, číslo, značka, obrázek a název (obrázky z Gemini)
function tileHTML(z, cls) { const e = ELEMS[z - 1];
  return `<span class="dk ${grpOf(z)}${e.sym.length > 1 ? " l" : ""}${cls ? " " + cls : ""}"><i>${z}</i><b>${e.sym}</b><img src="ic/${z}.webp" alt="" loading="lazy"><em>${esc(e.name)}</em></span>`; }
const SHELF = { A: ["🧪", "Běžné"], B: ["💎", "Vzácnosti"], C: ["🫧", "Nereagující"], D: ["🔤", "Slova"], E: ["🔒", "Tajné"] };

// ---------- stav ----------
let mode = "w", tray = [], busy = false;
// found: key -> {t, w?, f?}; unl: odemčené značky; p: částice ⚛️; u: kolikrát běžel Urychlovač
const S = { found: {}, log: [], unl: START.slice(), p: 0, u: 0 };
try { const o = JSON.parse(localStorage.getItem("alch1") || "{}"); Object.assign(S.found, o.found || {}); S.log = Array.isArray(o.log) ? o.log : [];
  if (Array.isArray(o.unl)) S.unl = [...new Set([...START, ...o.unl.filter(x => BY_SYM[x])])]; S.p = Number(o.p) || 0; S.u = Number(o.u) || 0; } catch (e) {}
const saveLocal = () => { try { localStorage.setItem("alch1", JSON.stringify({ found: S.found, log: S.log.slice(0, 200), unl: S.unl, p: S.p, u: S.u })); } catch (e) {} };
const isUnl = s => S.unl.includes(s);
const cost = () => 5 + S.u;

// ---------- společná databáze (objevitelé, hlášky, palce, žebříček) ----------
let db = null, user = null, me = null, owner = false, canWrite = true;
const FIRST = new Map(), BOARD = new Map(), NAMES = new Map();
async function names(ids) {
  ids = [...new Set(ids.filter(Boolean))].filter(i => !NAMES.has(i));
  if (!ids.length || !user) return;
  try { const ps = await user.profiles(ids); for (const i of ids) NAMES.set(i, (ps[i] && ps[i].name) || "Někdo"); } catch (e) {}
}
const nameOf = id => id === me ? "ty" : NAMES.get(id) || "Někdo";
// mimo artefakt (GitHub Pages) hra běží jen pro jednoho hráče: bez žebříčku a společných hlášek
function solo() { $("bTop").hidden = true; for (const el of document.querySelectorAll(".shared")) el.hidden = true; }
if (!window.claude) setTimeout(solo);
(async () => {
  try {
    user = await window.claude?.use("user");
    db = await window.claude?.use("db");
    if (!db) { solo(); return; }
    try { me = user ? await user.id() : null; } catch (e) { me = null; }
    try { owner = user ? !!(await user.isOwner()) : false; } catch (e) {}
    try { const cw = user && user.can ? await user.can("data.write") : null; if (cw === false) canWrite = false; } catch (e) {}
    if (me) {   // moje objevy: spojit místní a uložené
      const snap = await db.collection("data/users/" + me).get();
      for (const d of snap.docs) { const v = d.data();
        if (d.id === "_st") { if ((Number(v.u) || 0) > S.u || ((Number(v.u) || 0) === S.u && (Number(v.p) || 0) > S.p)) { S.u = Number(v.u) || 0; S.p = Number(v.p) || 0; }
          if (Array.isArray(v.unl)) S.unl = [...new Set([...S.unl, ...v.unl.filter(x => BY_SYM[x])])]; continue; }
        if (!S.found[d.id]) S.found[d.id] = { t: v.t || Date.now(), w: v.w, f: v.f }; }
      paintEls(); paintAcc(); recount();
      const have = new Set(snap.docs.map(d => d.id).filter(i => i !== "_st"));
      for (const k of Object.keys(S.found)) if (!have.has(k) && canWrite) await putMine(k);
      saveLocal(); paintCount();
      if (canWrite) { await pushBoard(); await saveState(); }
    }
    db.collection("first").onSnapshot(async q => {
      FIRST.clear(); for (const d of q.docs) FIRST.set(d.id, d.data());
      await names([...FIRST.values()].map(v => v.by));
      refreshOpen();
    }, () => {});
    db.collection("board").onSnapshot(async q => {
      BOARD.clear(); for (const d of q.docs) BOARD.set(d.id, d.data());
      await names([...BOARD.keys()]);
      refreshOpen();
    }, () => {});
  } catch (e) { db = null; solo(); }
})();
async function putMine(k) {
  if (!db || !me || !canWrite) return;
  const v = S.found[k]; try { await db.doc("data/users/" + me + "/" + k).set({ t: v.t, w: v.w || "", f: v.f || "" }); } catch (e) {}
}
let stBusy = false, stAgain = false;
async function saveState() {
  saveLocal(); if (!db || !me || !canWrite) return;
  if (stBusy) { stAgain = true; return; } stBusy = true;
  try { await db.doc("data/users/" + me + "/_st").set({ unl: S.unl, p: S.p, u: S.u }); } catch (e) {}
  stBusy = false; if (stAgain) { stAgain = false; saveState(); }
}
let boardBusy = false;
async function pushBoard() {
  if (!db || !me || !canWrite || boardBusy) return; boardBusy = true;
  try { await db.doc("board/" + me).set({ n: Object.keys(S.found).length, at: Date.now() }); } catch (e) {}
  boardBusy = false;
}
// kdo byl první: zámek na dokumentu, ať se dva hráči nepřepíšou
async function claimFirst(key, body) {
  if (!db || !me || !canWrite) return null;
  const ref = db.doc("first/" + key);
  try {
    const l = await ref.acquire({ holder: me, ttlMs: 4000 });
    if (!l.acquired) { await wait(1200); }
    const s = await ref.get();
    if (s.exists && s.data().by) return s.data();
    const v = Object.assign({ by: me, at: Date.now(), h: "", like: {}, rep: {} }, body);
    await ref.set(v); FIRST.set(key, v); return v;
  } catch (e) { return null; }
}

// ---------- periodická tabulka ----------
const pos = z => z === 1 ? [1, 1] : z === 2 ? [1, 18] : z <= 10 ? [2, z <= 4 ? z - 2 : z + 8] : z <= 18 ? [3, z <= 12 ? z - 10 : z]
  : z <= 36 ? [4, z - 18] : z <= 54 ? [5, z - 36] : z <= 56 ? [6, z - 54] : z <= 71 ? [9, z - 54] : z <= 86 ? [6, z - 68]
  : z <= 88 ? [7, z - 86] : z <= 103 ? [10, z - 86] : [7, z - 100];
$("pt").innerHTML = ELEMS.map(e => { const [r, c] = pos(e.z); return `<button class="${grpOf(e.z)}" data-s="${e.sym}" style="grid-row:${r};grid-column:${c}" aria-label="${esc(e.name)}" title="${esc(e.name)}"><i>${e.z}</i>${e.sym}</button>`; }).join("")
  + `<span class="gap lan" style="grid-row:6">57–71</span><span class="gap akt" style="grid-row:7">89–103</span><span class="sp" style="grid-row:8"></span>`;
// lupa nad prstem: drž prst na tabulce, posouvej, pusť na prvku
const PT = $("pt"), LU = $("lupa");
let drag = null;
const cellAt = (x, y) => { const el = document.elementFromPoint(x, y); return el && el.closest ? el.closest("#pt button[data-s]") : null; };
function showLupa(b, x, y) {
  if (!b) { LU.hidden = true; return; }
  const e = BY_SYM[b.dataset.s], lk = !isUnl(e.sym);
  LU.className = "lupa " + grpOf(e.z) + (lk ? " lk" : ""); LU.innerHTML = `<b>${lk ? "🔒" : e.sym}</b><small>${esc(e.name)}</small>`;
  LU.style.left = Math.min(innerWidth - 46, Math.max(46, x)) + "px"; LU.style.top = Math.max(100, y - 34) + "px"; LU.hidden = false;
}
PT.addEventListener("pointerdown", e => { const b = cellAt(e.clientX, e.clientY); if (!b) return; e.preventDefault(); drag = e.pointerId; try { PT.setPointerCapture(e.pointerId); } catch (x) {} showLupa(b, e.clientX, e.clientY); });
PT.addEventListener("pointermove", e => { if (drag !== e.pointerId) return; showLupa(cellAt(e.clientX, e.clientY), e.clientX, e.clientY); });
PT.addEventListener("pointerup", e => { if (drag !== e.pointerId) return; drag = null; LU.hidden = true; const b = cellAt(e.clientX, e.clientY); if (b) tapEl(b.dataset.s, b); });
PT.addEventListener("pointercancel", () => { drag = null; LU.hidden = true; });
PT.addEventListener("click", e => { if (e.detail !== 0) return; const b = e.target.closest("button[data-s]"); if (b) tapEl(b.dataset.s, b); });   // klávesnice počítače
function tapEl(s, from) {
  if (!isUnl(s)) { say("🔒 " + BY_SYM[s].name + " je zamčený.", "Odemkne ho Urychlovač."); return; }
  add(s, from);
}
// klávesnice odemčených prvků
function paintEls() {
  for (const b of PT.querySelectorAll("button[data-s]")) b.classList.toggle("lk", !isUnl(b.dataset.s));
  const L = ELEMS.filter(e => isUnl(e.sym)); if (srt === "a") L.sort((a, b) => a.name.localeCompare(b.name, "cs"));
  $("kb").innerHTML = L.map(e => `<button data-s="${e.sym}" aria-label="${esc(e.name)}">${tileHTML(e.z, "s")}</button>`).join("");
  $("bSrt").textContent = srt === "a" ? "A–Z" : "1–118";
}
let srt = "n"; try { srt = localStorage.getItem("alchS") || "n"; } catch (e) {}
$("bSrt").onclick = () => { srt = srt === "a" ? "n" : "a"; try { localStorage.setItem("alchS", srt); } catch (e) {} paintEls(); };
$("kb").onclick = e => { const b = e.target.closest("button[data-s]"); if (b) add(b.dataset.s, b); };
function setView(v) { const t = v === "t"; PT.hidden = !t; $("kb").hidden = t; $("vT").setAttribute("aria-pressed", t); $("vK").setAttribute("aria-pressed", !t); try { localStorage.setItem("alchV", v); } catch (e) {} }
$("vK").onclick = () => setView("k"); $("vT").onclick = () => setView("t");
try { setView(localStorage.getItem("alchV") || "k"); } catch (e) { setView("k"); }
// částice a Urychlovač
function paintAcc() { $("nP").textContent = S.p; $("cost").textContent = cost(); $("bAcc").classList.toggle("ok", S.p >= cost() && S.unl.length < ELEMS.length); }
const TW = [0, 8, 5, 3, 2, 1, .5];
$("bAcc").onclick = async () => {
  if (busy) return;
  const locked = ELEMS.filter(e => !isUnl(e.sym));
  if (!locked.length) { say("Máš odemčené všechny prvky!", ""); return; }
  if (S.p < cost()) { say("Na Urychlovač ti chybí " + (cost() - S.p) + " ⚛️.", "Částice dostaneš za nová slova a sloučeniny."); return; }
  let x = Math.random() * locked.reduce((a, e) => a + TW[TIER(e.z)], 0), pick = locked[locked.length - 1];
  for (const e of locked) { x -= TW[TIER(e.z)]; if (x <= 0) { pick = e; break; } }
  S.p -= cost(); S.u++; S.unl.push(pick.sym); saveState(); paintAcc(); say("", ""); recount();
  openDlg(`<h3>⚛️ Urychlovač</h3><div class="spin" id="spin"></div><div id="accR"></div>`, "acc");
  const sp = $("spin"); let n = 0;
  if (MOTION) await new Promise(ok => { const t = setInterval(() => { const r = locked[Math.floor(Math.random() * locked.length)]; if (sp) { sp.textContent = r.sym; sp.style.color = getComputedStyle(PT.querySelector(`[data-s="${r.sym}"]`)).backgroundColor; } if (++n > 16) { clearInterval(t); ok(); } }, 70 + n * 6); });
  if (!$("spin")) { paintEls(); return; }
  $("spin").style.height = "auto"; $("spin").innerHTML = `<div class="big">${tileHTML(pick.z)}</div>`;
  $("spin").firstChild.animate([{ transform: "scale(.3) rotate(-20deg)" }, { transform: "scale(1.15)" }, { transform: "none" }], { duration: 450, easing: "ease-out" });
  $("accR").innerHTML = `<p><b>Nový prvek: ${esc(pick.name)}!</b></p><p class="who">${TIERN[TIER(pick.z)]}</p><p>${esc(KOSTKA.desc(pick.z))}</p><p><button class="btn pri" data-x>Super</button></p>`;
  paintEls();
};

// ---------- tác a kostky ----------
const tile = s => tileHTML(BY_SYM[s].z, "s");
function paintTray() {
  $("tray").innerHTML = tray.map((s, i) => { const z = BY_SYM[s].z; return `<button class="dk s ${grpOf(z)}${s.length > 1 ? " l" : ""}" data-i="${i}" aria-label="Odebrat ${esc(BY_SYM[s].name)}"><i>${z}</i><b>${s}</b><img src="ic/${z}.webp" alt=""></button>`; }).join("");
  $("cnt").textContent = tray.length + " / " + MAX;
  $("bGo").disabled = !tray.length || busy;
}
function add(s, from) {
  if (busy) return;
  if (tray.length >= MAX) { say("Tác je plný.", ""); return; }
  tray.push(s); paintTray(); say("", "");
  const T = $("tray"), k = T.lastElementChild; T.scrollLeft = T.scrollWidth;
  if (MOTION && from && k) {
    const a = from.getBoundingClientRect(), b = k.getBoundingClientRect();
    k.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(${a.width / b.width})`, opacity: .6 }, { transform: "none", opacity: 1 }],
      { duration: 320, easing: "cubic-bezier(.2,.9,.3,1.25)" });
  }
  hotSave();
}
$("tray").onclick = e => { const b = e.target.closest("button[data-i]"); if (!b || busy) return; tray.splice(+b.dataset.i, 1); paintTray(); hotSave(); };
$("bClr").onclick = () => { if (busy) return; tray = []; paintTray(); say("", ""); hotSave(); };
$("bBack").onclick = () => { if (busy) return; tray.pop(); paintTray(); hotSave(); };
function setMode(m) { mode = m; $("mC").setAttribute("aria-pressed", m === "c"); $("mW").setAttribute("aria-pressed", m === "w"); say("", ""); if (m === "w") loadDict(); paintTg(); hotSave(); }
$("mC").onclick = () => setMode("c"); $("mW").onclick = () => setMode("w");
function say(h, sub, key) {
  $("msg").innerHTML = h ? (key ? `<button data-k="${esc(key)}">${esc(h)}</button>` : esc(h)) + (sub ? `<small>${esc(sub)}</small>` : "") : "";
}
function blinkLog() { const b = $("bWc"), l = $("bLog"); for (const x of [b, l]) { x.classList.remove("bl"); void x.offsetWidth; x.classList.add("bl"); } }
// ukazatel: moje slova / slova, která jdou složit z odemčených prvků
let spell = null;
function recount() { const L = CH.countSpellable(S.unl); if (L) spell = L; paintWc(); }
function paintWc() {
  $("wc").textContent = myWords().length + CHEM.filter(c => c.sh === "D" && S.found[c.key]).length;
  $("wt").textContent = spell ? spell.size.toLocaleString("cs-CZ") : "…";
}
$("bWc").onclick = () => openCol("W");
$("msg").onclick = e => { const b = e.target.closest("button[data-k]"); if (b) openCard(b.dataset.k); };


// ---------- Hádej vzorec: úkol v režimu Sloučenina ----------
const REALC = CHEM.filter(c => c.sh === "A" || c.sh === "B");
const elsOf = c => c.set.split(".");
const today = () => new Date().toISOString().slice(0, 10);
const HINTS = 3;
let Q = { k: null, h: [], s: 0, d: "", n: 0 };   // úkol, odkryté prvky, série, den a počet nápověd
try { Object.assign(Q, JSON.parse(localStorage.getItem("alchQ") || "{}")); } catch (e) {}
const saveQ = () => { try { localStorage.setItem("alchQ", JSON.stringify(Q)); } catch (e) {} };
const hintsLeft = () => Q.d === today() ? Math.max(0, HINTS - Q.n) : HINTS;
function pickTg(skip) {
  const ok = c => !S.found[c.key] && c.key !== skip && elsOf(c).every(isUnl);
  const tiers = [REALC.filter(c => c.sh === "A" && c.g !== "da"), REALC.filter(c => c.sh === "A" && c.g === "da"), REALC.filter(c => c.sh === "B")];
  for (const t of tiers) { const L = t.filter(ok); if (L.length) { Q.k = L[Math.floor(Math.random() * L.length)].key; Q.h = []; saveQ(); return; } }
  if (skip && BYKEY.get(skip) && !S.found[skip]) { Q.k = skip; saveQ(); return; }
  Q.k = null; Q.h = []; saveQ();
}
function paintTg() {
  const box = $("tg"); box.hidden = mode !== "c"; if (box.hidden) return;
  if (!Q.k || S.found[Q.k] || !BYKEY.get(Q.k) || !elsOf(BYKEY.get(Q.k)).every(isUnl)) pickTg();
  const c = Q.k && BYKEY.get(Q.k);
  $("tgN").textContent = c ? c.cs : "Z tvých prvků už máš všechno!";
  $("tgH").textContent = c && Q.h.length ? "Patří tam: " + Q.h.join(", ") : c ? "" : "Odemkni další prvky v Urychlovači.";
  const left = hintsLeft();
  $("bHint").disabled = !c || !left || Q.h.length >= elsOf(c).length; $("hN").textContent = "(" + left + ")";
  $("bSkip").disabled = !c;
  $("tgS").textContent = Q.s > 0 ? "🔥 Série: " + Q.s : "";
}
$("bSkip").onclick = () => { pickTg(Q.k); say("", ""); paintTg(); };
$("bHint").onclick = () => {
  const c = Q.k && BYKEY.get(Q.k); if (!c) return;
  if (!hintsLeft()) { say("Dnešní nápovědy došly.", "Zítra budou nové."); return; }
  const rest = elsOf(c).filter(s => !Q.h.includes(s)); if (!rest.length) return;
  if (Q.d !== today()) { Q.d = today(); Q.n = 0; }
  Q.n++; Q.h.push(rest[Math.floor(Math.random() * rest.length)]); saveQ(); paintTg();
};
function paintCc() { $("cc").textContent = REALC.filter(c => S.found[c.key]).length; $("ct").textContent = REALC.length; }
$("bCc").onclick = () => openCol("A");

// ---------- slovník (načte se, až je potřeba) ----------
let dictP = null;
function loadDict() {
  if (dictP || CH.hasDict()) return dictP;
  dictP = new Promise((ok, no) => { const s = document.createElement("script"); s.src = "slovnik.js"; s.onload = ok; s.onerror = no; document.body.appendChild(s); })
    .then(async () => { const bin = Uint8Array.from(atob(window.SLOVNIK_GZ), c => c.charCodeAt(0));
      const txt = await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream("gzip"))).text(); CH.setDict(txt); window.SLOVNIK_GZ = null; recount(); })
    .catch(() => { dictP = null; });
  return dictP;
}
setTimeout(loadDict, 2500);

// ---------- pokus ----------
$("bGo").onclick = async () => {
  if (busy || !tray.length) return;
  const L = tray.slice();
  let r;
  if (mode === "w") { if (!CH.hasDict()) { say("Načítám slovník…", ""); busy = true; paintTray(); await loadDict(); busy = false; paintTray(); } r = CH.judgeWord(L, S.found); }
  else r = CH.judge(L, S.found);
  const row = L.join("-");
  let key = null, name = "", disc = false;
  if (r.c) { key = r.c.key; name = r.c.cs; disc = r.r === "new" || r.r === "word"; }
  else if (r.r === "dict" || r.r === "dold") { key = r.key; name = r.lm; disc = r.r === "dict"; }
  else if (r.r === "lone") { const nw = r.L.filter(c => !S.found[c.key]); key = r.L[0].key; name = r.L.map(c => c.cs).join(", "); disc = nw.length > 0; r.nw = nw; }
  const icon = disc ? "✅" : key ? "🔁" : ["none", "noword", "nodict"].includes(r.r) ? "❌" : "⚠️";
  S.log.unshift({ L: row, m: mode, r: r.r, n: name, k: key, i: icon, t: Date.now() }); S.log = S.log.slice(0, 200);
  if (!disc) {
    saveLocal(); paintLog();
    if (key) { say(r.r === "lone" ? cap(name) + ": zatím bez stálé sloučeniny." : "Tohle už znáš: " + name + ".", "Klepni a podívej se do sbírky.", key); glow(); return; }
    const F = { ratio: ["Něco to dělá… ale poměr nesedí.", "Prvky máš správně. Zkus jiný počet."], none: ["Nic se nestalo.", ""],
      all: ["Spolu reagují, ale takhle ne.", "Všechno, co z nich ve sbírce je, už máš."], out: ["Spolu reagují, ale takhle ne.", "Do sbírky ale od nich nic nepatří."],
      many: ["Na rande se chodí ve dvou.", "Najednou se počítají nejvýš dva prvky bez stálé sloučeniny."], two: ["Na rande se chodí ve dvou.", ""],
      also: ["Tahle sloučenina opravdu existuje!", "Do sbírky ale nepatří."], noword: ["Tohle slovo neznáme.", "Jména, zkratky a slang se nepočítají."], nodict: ["Slovník se nepodařilo načíst.", "Zkus to znovu."] }[r.r] || ["Nic se nestalo.", ""];
    say(F[0], F[1]); shake(); return;
  }
  // objev
  const now = Date.now(), keys = r.r === "lone" ? r.nw.map(c => c.key) : [key];
  for (const k of keys) S.found[k] = { t: now, w: r.r === "dict" ? r.lm : "", f: r.r === "dict" ? r.form : "" };
  const len = L.join("").length, isW0 = r.r === "dict" || (r.c && (r.c.sh === "D" || r.c.sh === "E"));
  const pts = r.r === "lone" ? 3 * keys.length : r.r === "dict" ? Math.max(1, len - 2) : isW0 ? 2 * Math.max(1, len - 2) : r.c.sh === "B" ? 5 : r.c.g === "da" ? 1 : 2;
  S.p += pts; saveState(); paintAcc();
  saveLocal(); paintLog(); paintCount(); say("", "");
  busy = true; paintTray();
  await domino(L, r);
  busy = false;
  if (r.r === "dict") {   // obyčejné slovo: bez okna, jen zpráva a bliknutí deníku
    tray = []; paintTray(); hotSave(); paintWc(); blinkLog();
    const sub = r.form !== CH.wKey(r.lm) ? "složeno jako „" + r.form + "“" : "";
    $("msg").innerHTML = `${esc("Nové slovo: " + r.lm + "!")} <span class="pts">+${pts} ⚛️</span>${sub ? `<small>${esc(sub)}</small>` : ""}<span id="mFirst"></span>`;
    const fv = await claimFirst(key, { t: "w", w: r.lm, f: r.form }); await putMine(key); pushBoard(); refreshOpen();
    const mf = $("mFirst"); if (mf && fv && fv.by === me && !fv.h) mf.innerHTML = `<br><button class="fb" data-k="${esc(key)}">✍️ Jsi první – napiš hlášku</button>`;
    return;
  }
  const isWord = r.r === "dict" || (r.c && (r.c.sh === "D" || r.c.sh === "E"));
  const body = r.r === "dict" ? { t: "w", w: r.lm, f: r.form } : { t: isWord ? "s" : r.r === "lone" ? "l" : "c", w: name, f: row };
  if (popup) showResult(r, key, name, L, pts);
  else {   // bez okna: zpráva pod tácem a tlačítko Přečíst
    const sec = r.c && r.c.sh === "E", hd = sec ? r.c.cs : isWord ? "Nové slovo: " + name + "!" : "Objev: " + name + "!";
    const hit = mode === "c" && Q.k && keys.includes(Q.k), qc = hit && BYKEY.get(Q.k);
    const hd2 = hit ? "Správně! " + qc.show.replace(/\d/g, d => "₀₁₂₃₄₅₆₇₈₉"[d]) + " je " + qc.cs + "." : hd;
    $("msg").innerHTML = `${esc(hd2)} <span class="pts">+${pts} ⚛️</span><br><button class="fb" data-k="${esc(key)}">📖 Přečíst</button>`;
    blinkLog();
  }
  if (mode === "c" && Q.k && keys.includes(Q.k)) { Q.s = Q.h.length ? 0 : Q.s + 1; Q.k = null; Q.h = []; saveQ(); }
  paintTg(); paintCc();
  tray = []; paintTray(); hotSave(); paintWc();
  for (const k of keys) { const fv = await claimFirst(k, Object.assign({}, body, k !== key ? { w: BYKEY.get(k).cs } : {})); if (k === key) firstNow = fv; await putMine(k); }
  if (keys.length) { pushBoard(); refreshOpen(); }
};
let firstNow = null;
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
function shake() { if (MOTION) $("tray").animate([{ transform: "translateX(0)" }, { transform: "translateX(-9px)" }, { transform: "translateX(8px)" }, { transform: "translateX(-5px)" }, { transform: "translateX(4px)" }, { transform: "none" }], { duration: 380 }); }
function glow() { if (MOTION) for (const k of $("tray").children) k.animate([{ filter: "brightness(1)" }, { filter: "brightness(1.5)" }, { filter: "brightness(1)" }], { duration: 500 }); }
// kostky se sjedou, u slova se otočí na písmena, a padnou jako domino
async function domino(L, r) {
  const ks = [...$("tray").children]; if (!MOTION || !ks.length) return;
  const n = ks.length, step = n > 14 ? 45 : n > 8 ? 70 : 110, g = 6;
  ks.forEach((k, i) => k.animate([{ transform: "none" }, { transform: `translateX(${-i * g}px)` }], { duration: 260, fill: "forwards", easing: "ease-out" }));
  await wait(280);
  let word = r.r === "dict" ? r.lm : r.c && (r.c.sh === "D") ? r.c.cs : "";
  if (word && CH.wKey(word) !== L.join("").toLowerCase()) word = r.r === "dict" ? r.form : "";
  if (word && [...word].length === L.join("").length) {
    let p = 0; const ch = [...word];
    for (let i = 0; i < n; i++) { const part = ch.slice(p, p + L[i].length).join(""); p += L[i].length; const k = ks[i];
      k.animate([{ transform: `translateX(${-i * g}px) rotateY(0)` }, { transform: `translateX(${-i * g}px) rotateY(90deg)` }], { duration: 120, delay: i * 50, fill: "forwards" });
      setTimeout(() => { k.innerHTML = `<span class="lt">${esc(part)}</span>`; k.animate([{ transform: `translateX(${-i * g}px) rotateY(90deg)` }, { transform: `translateX(${-i * g}px) rotateY(0)` }], { duration: 140, fill: "forwards" }); }, i * 50 + 120); }
    await wait(n * 50 + 600);
  }
  ks.forEach((k, i) => k.animate([{ transform: `translateX(${-i * g}px) rotate(0)` }, { transform: `translateX(${-i * g}px) rotate(80deg)` }],
    { duration: 240, delay: i * step, fill: "forwards", easing: "cubic-bezier(.5,0,.9,.6)" }));
  await wait((n - 1) * step + 450);
}

// ---------- okénko s objevem ----------
function flask(col, bubbles) {
  return `<div class="fl" aria-hidden="true"><svg viewBox="0 0 96 112"><path d="M38 8h20M41 8v34L14 92a10 10 0 0 0 9 15h50a10 10 0 0 0 9-15L55 42V8" fill="#ffffff14" stroke="currentColor" stroke-opacity=".6" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 72h40l10 20a7 7 0 0 1-6 11H24a7 7 0 0 1-6-11z" fill="${col}"/></svg>${bubbles ? [30, 44, 58, 37, 52].map((x, i) => `<s style="left:${x}px;animation-delay:${i * .27}s"></s>`).join("") : ""}</div>`;
}
const colOfSym = s => getComputedStyle(document.querySelector(`#pt [data-s="${s}"]`)).backgroundColor;
function showResult(r, key, name, L, pts) {
  const c = r.c, col = colOfSym(L[0]), sec = c && c.sh === "E", word = r.r === "dict" || (c && c.sh === "D");
  let h, top, txt;
  if (r.r === "lone") { h = cap(r.L.map(x => x.cs).join(", ")) + ": zatím bez stálé sloučeniny."; top = `<div class="row">${L.map(tile).join("")}</div>`; txt = r.L.map(x => esc(x.tx)).join("<br>"); }
  else if (r.r === "dict") { h = "Nové slovo: " + r.lm + "!"; top = `<div class="row">${L.map(tile).join("")}</div>`; txt = r.form !== CH.wKey(r.lm) ? `<span class="who">složeno jako „${esc(r.form)}“</span>` : ""; }
  else if (word || sec) { h = sec ? c.cs : "Složil/a jsi slovo: " + c.cs + "!"; top = `<div class="row">${L.map(tile).join("")}</div>`; txt = esc(c.tx); }
  else { h = "Objevil/a jsi: " + c.cs + "!"; top = `<div class="fml">${nice(c.show)}</div>`; txt = esc(c.tx); }
  openDlg(`${flask(col, true)}${top}<h3>${esc(h)}</h3><p>${txt}</p><p><span class="pts">+${pts} ⚛️</span></p><div id="rFirst"></div>
    <p><button class="btn pri" id="rOk">${sec ? "Super" : "Ukázat ve sbírce"}</button></p>`, "res");
  $("rOk").onclick = () => { closeOv(); if (!sec) openCol(c ? c.sh : r.r === "lone" ? "C" : "W", key); };
  resKey = key; firstNow = null; paintFirst();
}
let resKey = null;
// objevitel a hláška pod objevem (doplní se, až odpoví databáze)
function paintFirst() {
  const el = $("rFirst"); if (!el || !resKey) return;
  const ta = el.querySelector("textarea"); if (ta && ta.value) return;
  el.innerHTML = firstBlock(resKey, true);
  bindFirst(el, resKey);
}

// ---------- objevitel, hláška, palec, nahlášení ----------
function firstBlock(key, fresh) {
  const v = FIRST.get(key), isW = key.startsWith("w_");
  if (!db) return "";
  if (!v) return fresh ? `<p class="who">…</p>` : "";
  const mine = v.by === me;
  let s = `<p class="who">${mine ? "✍️ Jsi první ze všech!" : "Poprvé: " + esc(nameOf(v.by)) + " · " + dateCz(v.at)}</p>`;
  if (!isW) return s;
  if (v.h) {
    const likes = Object.entries(v.like || {}).filter(([, x]) => x).length, liked = !!(v.like || {})[me], rep = Object.values(v.rep || {}).filter(Boolean).length;
    s += `<div class="hl"><q>${esc(v.h)}</q><div class="who">— ${esc(nameOf(v.by))}</div><div class="acts">
      <button data-a="like" aria-pressed="${liked}"${mine || !canWrite ? " disabled" : ""}>👍 ${likes}</button>
      ${!mine && canWrite ? `<button data-a="rep"${(v.rep || {})[me] ? " disabled" : ""}>${(v.rep || {})[me] ? "Nahlášeno" : "⚑ Nahlásit"}</button>` : ""}
      ${owner ? `<button data-a="ed">✎ Upravit</button><button data-a="del">🗑 Smazat</button>${rep ? `<span class="who">⚑ ${rep}×</span>` : ""}` : ""}</div></div>`;
  }
  if ((mine && !v.h) || editing === key) s += `<div class="hl"><label for="hIn"><b>${editing === key ? "Uprav hlášku" : "Napiš ke slovu vlastní hlášku"}</b></label>
    <textarea id="hIn" maxlength="140" rows="2">${esc(editing === key ? v.h : "")}</textarea><div class="cc"><span id="hN">0</span> / 140</div>
    <div class="acts"><button data-a="save" class="btn pri">Uložit hlášku</button></div></div>`;
  return s;
}
let editing = null;
function bindFirst(el, key) {
  const t = el.querySelector("#hIn"); if (t) { const n = () => el.querySelector("#hN").textContent = [...t.value].length; t.oninput = n; n(); }
  el.onclick = async e => {
    const b = e.target.closest("button[data-a]"); if (!b || !db) return; const a = b.dataset.a, ref = db.doc("first/" + key); b.disabled = true;
    try {
      if (a === "like") { const v = FIRST.get(key); await ref.update({ like: { [me]: !(v.like || {})[me] } }); }
      if (a === "rep") await ref.update({ rep: { [me]: true } });
      if (a === "ed") { editing = key; }
      if (a === "del") { const v = Object.assign({}, FIRST.get(key)); v.h = ""; v.like = {}; v.rep = {}; await ref.set(v); }
      if (a === "save") { const h = t.value.trim().slice(0, 140); if (h) { const v = Object.assign({}, FIRST.get(key)); if (v.h !== h && editing !== key) v.like = {}; v.h = h; v.hAt = Date.now(); if (editing === key) v.rep = {}; await ref.set(v); FIRST.set(key, v); editing = null; } }
    } catch (err) { b.disabled = false; }
    el.innerHTML = firstBlock(key); bindFirst(el, key);
  };
}

// ---------- překryvná okna ----------
let ovKind = "", ovArg = null;
function openOv(html, kind) { const o = $("ov"); o.innerHTML = html; o.hidden = false; ovKind = kind; document.body.style.overflow = "hidden"; }
function openDlg(html, kind) { openOv(`<div class="dlg" role="dialog" aria-modal="true"><button class="ib dx" data-x aria-label="Zavřít">✕</button>${html}</div>`, kind); }
// volba: okno při objevu (výchozí vypnuto)
let popup = false; try { popup = localStorage.getItem("alchP") === "1"; } catch (e) {}
function closeOv() { $("ov").hidden = true; $("ov").innerHTML = ""; ovKind = ""; editing = null; document.body.style.overflow = ""; }
$("ov").addEventListener("click", e => { if (e.target === $("ov") || e.target.closest("[data-x]")) closeOv(); });
addEventListener("keydown", e => { if (e.key === "Escape" && !$("ov").hidden) closeOv(); });
function refreshOpen() {
  if (ovKind === "res") paintFirst();
  else if (ovKind === "col") paintCol();
  else if (ovKind === "top") paintTop();
  else if (ovKind === "card") { const el = $("cFirst"); if (el && !el.querySelector("textarea")) { el.innerHTML = firstBlock(ovArg); bindFirst(el, ovArg); } }
  else if (ovKind === "info") paintInfo();
}
const sheet = (title, tabs, body) => `<div class="sh" role="dialog" aria-modal="true"><header><h2>${title}</h2><button class="ib" data-x aria-label="Zavřít">✕</button></header>${tabs}<div class="bd" id="shB">${body}</div></div>`;

// ---------- sbírka ----------
let colTab = "A", wv = "me", wsort = "new";
const fcount = sh => CHEM.filter(c => c.sh === sh && S.found[c.key]).length, acount = sh => CHEM.filter(c => c.sh === sh).length;
const myWords = () => Object.keys(S.found).filter(k => k.startsWith("w_"));
function paintCount() { $("nCol").textContent = Object.keys(S.found).length; }
function openCol(tab, focus) { colTab = tab || colTab; openOv(sheet("Sbírka", `<div class="tabs" role="tablist" id="cTabs"></div>`, ""), "col"); paintCol(); if (focus) setTimeout(() => { const el = document.querySelector(`#shB [data-k="${CSS.escape(focus)}"]`); if (el) { el.scrollIntoView({ block: "center" }); el.animate([{ transform: "scale(1.12)" }, { transform: "none" }], { duration: 600 }); } }, 50); }
$("bCol").onclick = () => openCol();
function paintCol() {
  const T = $("cTabs"); if (!T) return;
  T.innerHTML = [..."ABCDE"].map(s => `<button role="tab" data-t="${s}" aria-selected="${colTab === s}">${SHELF[s][0]} ${s === "E" ? fcount("E") : fcount(s) + "/" + acount(s)}</button>`).join("")
    + `<button role="tab" data-t="W" aria-selected="${colTab === "W"}">📖 ${myWords().length}</button>`
    + `<button role="tab" data-t="P" aria-selected="${colTab === "P"}">⚛️ ${S.unl.length}/118</button>`;
  T.onclick = e => { const b = e.target.closest("[data-t]"); if (b) { colTab = b.dataset.t; paintCol(); $("shB").scrollTop = 0; } };
  const B = $("shB");
  if (colTab === "W") { paintDict(B); return; }
  if (colTab === "P") {
    B.innerHTML = `<p class="who">Prvky. Klepni na kostku a přečti si zajímavost.</p><div class="eg">${ELEMS.map(e => isUnl(e.sym)
      ? `<button data-z="${e.z}">${tileHTML(e.z)}</button>`
      : `<button class="lk" disabled><span class="dk">🔒</span>${e.z}</button>`).join("")}</div>`;
    B.onclick = e => { const b = e.target.closest("[data-z]"); if (b) openEl(+b.dataset.z); };
    return;
  }
  const gs = GROUPS.filter(g => g.sh === colTab);
  B.innerHTML = `<p class="who">${SHELF[colTab][1]}${colTab === "D" ? " s příběhem" : ""}</p>` + gs.map(g => {
    const items = CHEM.filter(c => c.g === g.g && c.sh === g.sh), ok = items.filter(c => S.found[c.key]), no = items.length - ok.length;
    return `<h3 class="gh">${esc(g.nm)}${colTab === "E" ? "" : `<span>${ok.length} / ${items.length}</span>`}</h3>${colTab === "E" ? "" : `<div class="pr"><i style="width:${ok.length / items.length * 100}%"></i></div>`}
      <div class="grid">${ok.map(c => { const s0 = /[A-Z][a-z]?/.exec(c.f)[0]; return `<button class="card ${grpOf(BY_SYM[s0].z)}" data-k="${c.key}"><b>${c.sh === "D" || c.sh === "E" ? esc(c.cs) : nice(c.show)}</b><small>${c.sh === "D" || c.sh === "E" ? esc(c.f) : esc(c.cs)}</small></button>`; }).join("")}
      ${"AB".includes(colTab) ? items.filter(c => !S.found[c.key]).map(c => `<div class="card q"><b>?</b><small>${esc(c.cs)}</small></div>`).join("") : no ? `<div class="card hid">${colTab === "E" ? "🔒 ?" : "+ " + no + " ?"}</div>` : ""}</div>`;
  }).join("");
  B.onclick = e => { const b = e.target.closest("[data-k]"); if (b) openCard(b.dataset.k); };
}
function mask(w) { return [...w].map((ch, i) => i ? "_" : ch).join(" "); }
function paintDict(B) {
  const mine = myWords().map(k => [k, S.found[k]]), wn = x => x[1].w || x[0].slice(2);
  mine.sort(wsort === "len" ? (a, b) => [...wn(b)].length - [...wn(a)].length || wn(a).localeCompare(wn(b), "cs") : wsort === "abc" ? (a, b) => wn(a).localeCompare(wn(b), "cs") : (a, b) => b[1].t - a[1].t);
  const all = [...FIRST.entries()].filter(([, v]) => v.t === "w").sort((a, b) => b[1].at - a[1].at);
  const list = wv === "me" ? mine.map(([k, v]) => { const f = FIRST.get(k); return { k, w: v.w || (f && f.w) || k.slice(2), by: f && f.by, h: f && f.h, like: f ? Object.values(f.like || {}).filter(Boolean).length : 0 }; })
    : all.map(([k, v]) => ({ k, w: S.found[k] ? v.w : mask(v.w || ""), hid: !S.found[k], by: v.by, h: S.found[k] ? v.h : "", like: Object.values(v.like || {}).filter(Boolean).length }));
  B.innerHTML = `<div class="seg" role="group"><button data-v="me" aria-pressed="${wv === "me"}">Moje slova</button>${db ? `<button data-v="all" aria-pressed="${wv === "all"}">Všech hráčů</button>` : ""}</div>
    ${wv === "me" ? `<div class="seg" role="group" aria-label="Řazení" style="margin-top:8px"><button data-o="new" aria-pressed="${wsort === "new"}">Nejnovější</button><button data-o="len" aria-pressed="${wsort === "len"}">Nejdelší</button><button data-o="abc" aria-pressed="${wsort === "abc"}">A–Z</button></div>` : ""}
    <p class="who">${wv === "me" ? mine.length + " " + pl(mine.length, "slovo", "slova", "slov") + " bez příběhu." : all.length + " " + pl(all.length, "slovo", "slova", "slov") + " všech hráčů. Každé patří tomu, kdo ho složil první."}</p>
    <ul class="wl">${list.map(x => `<li><button data-k="${esc(x.k)}"${x.hid ? " disabled" : ""}><b>${esc(x.w)}</b>${x.h ? `<q>${esc(x.h)}</q>` : ""}<small>${x.by ? (x.by === me ? "✍️ Tvoje první" : "Poprvé " + esc(nameOf(x.by))) : ""}${x.like ? " · 👍 " + x.like : ""}</small></button></li>`).join("") || `<li class="who">📖 …</li>`}</ul>`;
  B.onclick = e => { const o = e.target.closest("[data-o]"); if (o) { wsort = o.dataset.o; paintDict(B); return; } const v = e.target.closest("[data-v]"); if (v) { wv = v.dataset.v; paintDict(B); return; } const b = e.target.closest("[data-k]"); if (b && !b.disabled) openCard(b.dataset.k); };
}
const pl = (n, a, b, c) => n === 1 ? a : n >= 2 && n <= 4 ? b : c;


$("logo").innerHTML = [59, 23, 19, 39].map(z => tileHTML(z)).join("");
paintTg(); paintCc();

// ---------- prohlídka periodické tabulky ----------
let prSt = [];
const num = (x, d) => (+x).toLocaleString("cs-CZ", { maximumFractionDigits: d });
function prFacts(z) { const p = PROH[z], f = [];
  f.push(p.m.includes(".") ? "hmotnost " + num(p.m, p.m.split(".")[0].length > 1 ? 2 : 3) : "hmotnost asi " + p.m);
  if (p.st) f.push(p.st);
  if (p.de !== "" && p.de != null) f.push(p.st === "plyn" ? num(p.de * 1000, 2) + " g/l" : num(p.de, p.de < 10 ? 2 : 1) + " g/cm³");
  if (p.mp != null) f.push("tání " + num(p.mp, 0) + " °C");
  if (p.bp != null) f.push("var " + num(p.bp, 0) + " °C");
  return f.map(x => `<span>${esc(x.replace(/-(?=\d)/g, "−"))}</span>`).join(""); }
const prLink = t => esc(t).replace(/\[([^|\]]+)\|(\d+)\]/g, (m, w, z) => `<a data-z="${z}">${w}</a>`);
function paintPr() {
  const B = $("shB"); if (!B) return;
  if (!prSt.length) {
    B.innerHTML = `<p class="who">Klepni na prvek a přečti si o něm. 🔒 = ve hře ho ještě nemáš.</p><div class="pt ptx">${ELEMS.map(e => { const [r, c] = pos(e.z);
      return `<button class="${grpOf(e.z)}${isUnl(e.sym) ? "" : " lkd"}" data-z="${e.z}" style="grid-row:${r};grid-column:${c}" aria-label="${esc(e.name)}"><i>${e.z}</i>${e.sym}</button>`; }).join("")}
      <span class="gap lan" style="grid-row:6">57–71</span><span class="gap akt" style="grid-row:7">89–103</span><span class="sp" style="grid-row:8"></span></div>`;
  } else {
    const z = prSt[prSt.length - 1], e = ELEMS[z - 1], p = PROH[z];
    const nm = [p.en, p.l].filter((x, i, a) => x && a.indexOf(x) === i).join(" · ");
    B.innerHTML = `<div class="pnav"><button data-b>← ${prSt.length > 1 ? "Zpět na " + esc(ELEMS[prSt[prSt.length - 2] - 1].name) : "Tabulka"}</button>${prSt.length > 1 ? `<button data-t>Tabulka</button>` : ""}</div>
      <div class="pc"><div class="top">${tileHTML(z)}<div><h3>${z} · ${e.sym} · ${esc(e.name)}</h3><div class="en">${esc(nm)}</div><div class="en"><i>${esc(p.o || "")}</i></div></div></div>
      <div class="fx">${prFacts(z)}<span>objev: ${esc(p.d)}</span></div>
      ${p.p.map(([k, v]) => `<p><b>${esc(k)}</b>${prLink(v)}</p>`).join("")}
      ${isUnl(e.sym) ? "" : `<p class="lkn">🔒 Ve hře tenhle prvek ještě nemáš. Odemkne ho Urychlovač.</p>`}</div>`;
  }
  B.scrollTop = 0;
}
$("bPt").onclick = () => { prSt = []; openOv(sheet("Prohlídka tabulky", "", ""), "pr"); paintPr();
  $("shB").onclick = ev => { const a = ev.target.closest("[data-z]"); if (a) { prSt.push(+a.dataset.z); paintPr(); return; }
    if (ev.target.closest("[data-b]")) { prSt.pop(); paintPr(); return; } if (ev.target.closest("[data-t]")) { prSt = []; paintPr(); } }; };

// ---------- karta prvku ----------
function openEl(z) { const e = ELEMS[z - 1];
  openDlg(`<div class="big">${tileHTML(z)}</div><h3>${esc(e.name)}</h3><p class="who">${z} · ${TIERN[TIER(z)]}</p><p>${esc(KOSTKA.desc(z))}</p><p><button class="btn" data-x>Zavřít</button></p>`, "el");
}

// ---------- karta položky ----------
const rowOf = f => (f.match(/[A-Z][a-z]?/g) || []);
function openCard(key) {
  const c = BYKEY.get(key), my = S.found[key], fv = FIRST.get(key);
  let top, h, txt = "";
  if (c) {
    const wd = c.sh === "D" || c.sh === "E";
    top = wd ? `<div class="row">${c.f.split("-").map(tile).join("")}</div>` : c.sh === "C" ? `<div class="row">${tile(c.f)}</div>` : `<div class="fml">${nice(c.show)}</div>`;
    h = c.cs; txt = esc(c.tx);
  } else {
    const w = (my && my.w) || (fv && fv.w) || key.slice(2), f = (my && my.f) || (fv && fv.f) || "";
    const L = splitRow(f); top = L ? `<div class="row">${L.map(tile).join("")}</div>` : ""; h = w; txt = f && f !== CH.wKey(w) ? `<span class="who">složeno jako „${esc(f)}“</span>` : "";
  }
  const s0 = c ? (c.sh === "D" || c.sh === "E" ? c.f.split("-")[0] : rowOf(c.f)[0]) : null;
  openDlg(`${c ? flask(colOfSym(s0), false) : ""}${top}<h3>${esc(h)}</h3><p>${txt}</p>${my ? `<p class="who">Máš od ${dateCz(my.t)}</p>` : ""}<div id="cFirst">${firstBlock(key)}</div><p><button class="btn" data-x>Zavřít</button></p>`, "card");
  ovArg = key; bindFirst($("cFirst"), key);
}
// slovo bez příběhu: najdi rozklad na značky (pro kostky na kartě)
function splitRow(f) { if (!f) return null; const out = []; let i = 0; const s = f.toLowerCase();
  const go = i => { if (i === s.length) return true; for (const n of [2, 1]) { const p = s.slice(i, i + n); const sym = p.charAt(0).toUpperCase() + p.slice(1); if (p.length === n && BY_SYM[sym]) { out.push(sym); if (go(i + n)) return true; out.pop(); } } return false; };
  return go(0) ? out : null; }

// ---------- žebříček ----------
$("bTop").onclick = () => { openOv(sheet("Žebříček", "", ""), "top"); paintTop(); };
function paintTop() {
  const B = $("shB"); if (!B) return;
  if (!db) { B.innerHTML = `<p>Žebříček funguje ve sdílené hře.</p>`; return; }
  const firsts = {}, likes = {};
  for (const v of FIRST.values()) { if (!v.by) continue; firsts[v.by] = (firsts[v.by] || 0) + 1; likes[v.by] = (likes[v.by] || 0) + Object.values(v.like || {}).filter(Boolean).length; }
  const ids = [...new Set([...BOARD.keys(), ...Object.keys(firsts)])];
  const rows = ids.map(id => ({ id, n: (BOARD.get(id) || {}).n || 0, f: firsts[id] || 0, l: likes[id] || 0 })).sort((a, b) => b.n - a.n || b.f - a.f);
  B.innerHTML = `<table class="top"><thead><tr><th>#</th><th>Hráč</th><th title="Objevů">🧪</th><th title="Prvních objevů">✍️</th><th title="Palců za hlášky">👍</th></tr></thead><tbody>
    ${rows.map((r, i) => `<tr class="${r.id === me ? "me" : ""}"><td>${i + 1}</td><td>${esc(r.id === me ? (NAMES.get(r.id) || "ty") : nameOf(r.id))}</td><td>${r.n}</td><td>${r.f}</td><td>${r.l}</td></tr>`).join("") || `<tr><td colspan="5">…</td></tr>`}</tbody></table>
    <p class="who">🧪 objevů · ✍️ prvních ze všech · 👍 palců za hlášky</p>`;
}

// ---------- o hře (a pro správce nahlášené hlášky) ----------
$("bInfo").onclick = () => { openOv(sheet("O hře", "", ""), "info"); paintInfo(); };
function paintInfo() {
  const B = $("shB"); if (!B) return;
  const reps = owner ? [...FIRST.entries()].filter(([, v]) => v.h && Object.values(v.rep || {}).some(Boolean)) : [];
  B.innerHTML = `<div class="info">
    <label class="opt"><input type="checkbox" id="optP"${popup ? " checked" : ""}> Ukázat okno při objevu</label>
    <p>Skládej ze značek prvků sloučeniny a česká slova.</p>
    <p><b>⚗️ Sloučenina:</b> počty prvků musí sedět se vzorcem, na pořadí nezáleží (H, H, O = voda).</p>
    <p><b>🔤 Slovo:</b> značky za sebou dají české slovo (P-I-V-O = pivo). Háčky a čárky se doplní samy, platí všechny tvary.</p>
    ${db ? `<p>Kdo složí nové slovo první, je jeho objevitel a může k němu napsat hlášku.</p>` : ""}
    <p class="who">Slovník: český Hunspell (LibreOffice cs_CZ), licence GPL. Sloučeniny a slova s příběhem: Do-Mi-Oh-YEAH!</p>
    ${owner ? `<h3 class="gh">⚑ Nahlášené hlášky<span>${reps.length}</span></h3><ul class="wl">${reps.map(([k, v]) => `<li><button data-k="${esc(k)}"><b>${esc(v.w)}</b><q>${esc(v.h)}</q><small>${esc(nameOf(v.by))} · ⚑ ${Object.values(v.rep).filter(Boolean).length}×</small></button></li>`).join("") || `<li class="who">Nic.</li>`}</ul>` : ""}
  </div>`;
  B.onclick = e => { const b = e.target.closest("[data-k]"); if (b) openCard(b.dataset.k); };
  $("optP").onchange = e => { popup = e.target.checked; try { localStorage.setItem("alchP", popup ? "1" : "0"); } catch (x) {} };
}

// ---------- deník ----------
function paintLog() {
  $("nLog").textContent = S.log.length ? "(" + S.log.length + ")" : "";
  $("logL").innerHTML = S.log.slice(0, 100).map((x, i) => `<li><button data-i="${i}"><em aria-hidden="true">${x.i}</em><b>${esc(x.m === "w" ? x.L : x.L.split("-").join(" "))}</b><span>${esc(x.n || logTxt(x.r))}</span></button></li>`).join("") || `<li class="who" style="padding:8px">Zatím nic.</li>`;
}
const logTxt = r => ({ ratio: "poměr nesedí", none: "nic se nestalo", all: "takhle ne", out: "takhle ne", many: "moc na rande", two: "na rande ve dvou", also: "existuje, mimo sbírku", noword: "slovo neznáme", nodict: "bez slovníku" }[r] || "");
$("bLog").onclick = () => { const L = $("logL"), o = L.hidden; L.hidden = !o; $("bLog").setAttribute("aria-expanded", o); $("aLog").textContent = o ? "▼" : "▲"; };
$("logL").onclick = e => { const b = e.target.closest("button[data-i]"); if (!b || busy) return; const x = S.log[+b.dataset.i]; tray = x.L.split("-").filter(isUnl); setMode(x.m); paintTray(); $("logL").hidden = true; $("aLog").textContent = "▲"; scrollTo({ top: 0, behavior: "smooth" }); };

// ---------- obnova po nové verzi ----------
function hotSave() { try { window.claude?.hot?.snapshot(() => ({ tray, mode })); } catch (e) {} }
function start(d) { if (d && Array.isArray(d.tray)) tray = d.tray.filter(s => BY_SYM[s] && isUnl(s)).slice(0, MAX); if (d && d.mode) setMode(d.mode); paintTray(); }
paintTray(); paintLog(); paintCount(); paintEls(); paintAcc(); paintWc(); loadDict();
try { window.claude?.hot?.ready ? window.claude.hot.ready(start) : start(window.claude?.hot?.data ?? {}); } catch (e) {}
// ---------- nová verze na webu (GitHub Pages) ----------
(() => {
  if (!/github\.io$|yomikgames\.cz$|^localhost$/.test(location.hostname)) return;
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
  const mine = (document.querySelector('meta[name="build"]') || {}).content || "0";
  let shown = false;
  async function check() {
    if (shown || document.hidden) return;
    try {
      const r = await fetch("version.json?t=" + Date.now(), { cache: "no-store" }); if (!r.ok) return;
      const v = String((await r.json()).v || "");
      if (!v || v === mine) return;
      if (!$("ov").hidden) return;           // něco je otevřené, zkusí se příště
      shown = true;
      openDlg(`<div class="big">✨</div><h3>Hra je upravená</h3><p>Na webu je nová verze. Načti ji znovu, tvůj postup zůstane.</p>
        <p><button class="btn" id="bRel">🔄 Načíst znovu</button></p><p><button class="btn" style="opacity:.7" data-x>Teď ne</button></p>`, "upd");
      $("bRel").onclick = () => { location.href = location.pathname + "?v=" + encodeURIComponent(v); };
    } catch (e) {}
  }
  setTimeout(check, 3000); setInterval(check, 5 * 60 * 1000);
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
})();
}
