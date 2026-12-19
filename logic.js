// Herní logika: posouzení řady (sloučenina nebo slovo). Převzato z Do-Mi-Oh-YEAH! (netlify/lib/chem.mts),
// upraveno pro samostatnou hru: bez peněz, bez limitu pokusů, násobek správného vzorce se uzná (P4O10 = P2O5).
(function (G) {
  const SYM = "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og".split(" ");
  const MAX = 60;

  // prvky: z, značka, český název, skupina (barva)
  const ELEMS = G.ELNAMES.split("|").map((s, i) => { const [sym, ...n] = s.split(" "); return { z: i + 1, sym, name: n.join(" ") }; });
  const R = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const EL_GROUPS = [
    ["Alkalické kovy", "alk", [3, 11, 19, 37, 55, 87]],
    ["Kovy alkalických zemin", "zem", [4, 12, 20, 38, 56, 88]],
    ["Přechodné kovy", "pre", [...R(21, 30), ...R(39, 48), ...R(72, 80), ...R(104, 112)]],
    ["Nepřechodné kovy", "nep", [13, 31, 49, 50, 81, 82, 83, 84, 113, 114, 115, 116]],
    ["Polokovy", "pol", [5, 14, 32, 33, 51, 52]],
    ["Nekovy", "nek", [1, 6, 7, 8, 15, 16, 34]],
    ["Halogeny", "hal", [9, 17, 35, 53, 85, 117]],
    ["Vzácné plyny", "vzp", [2, 10, 18, 36, 54, 86, 118]],
    ["Lanthanoidy", "lan", R(57, 71)],
    ["Aktinoidy", "akt", R(89, 103)],
  ];
  const grpOf = z => (EL_GROUPS.find(g => g[2].includes(z)) || EL_GROUPS[2])[1];
  // vzácnost prvku (z Do-Mi-Oh-YEAH!): 1 běžný na Zemi … 6 jen uměle vyrobený
  const TIER = z => {
    if (z >= 95) return 6;
    if ([43, 61, 84, 85, 86, 87, 88, 89, 91, 93, 94, 79].includes(z)) return 5;
    if ([44, 45, 46, 75, 76, 77, 78, 90, 92].includes(z)) return 4;
    if ([1, 6, 7, 8, 11, 12, 13, 14, 15, 16, 17, 19, 20, 26].includes(z)) return 1;
    if ([2, 3, 4, 5, 9, 10, 18, 22, 23, 24, 25, 27, 28, 29, 30, 35, 38, 40, 50, 53, 56, 82].includes(z)) return 2;
    return 3;
  };
  const TIERN = ["", "Běžný", "Méně běžný", "Vzácný", "Velmi vzácný", "Radioaktivní", "Umělý"];
  // start: všechny jednopísmenné prvky
  const START = SYM.filter(s => s.length === 1);
  const BY_SYM = Object.fromEntries(ELEMS.map(e => [e.sym, e]));

  const count = f => { const o = {}; for (const m of f.matchAll(/([A-Z][a-z]?)(\d*)/g)) o[m[1]] = (o[m[1]] || 0) + (Number(m[2]) || 1); return o; };
  const sigOf = o => Object.keys(o).sort().map(k => k + o[k]).join(".");
  const setOf = o => Object.keys(o).sort().join(".");
  const wkey = s => s.replace(/-/g, "").toLowerCase();
  const wKey = lm => lm.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]/g, "");

  // sbírka: police, kategorie, položky
  const CHEM = [], GROUPS = [];
  { let sh = "", g = ""; for (const l of (G.DATA + (G.DATA2 ? "\n" + G.DATA2 : "")).split("\n")) {
      if (!l) continue;
      if (l[0] === "#") { const q = l.slice(1).split(" "); sh = q[0]; g = q[1]; GROUPS.push({ g, sh, nm: q.slice(2).join(" "), n: 0 }); continue; }
      const [f0, cs, tx] = l.split("|"), wd = sh === "D" || sh === "E", [f, show] = f0.split("="), o = count(wd ? "" : f);
      CHEM.push({ f, show: show || f, cs, tx, sh, g, sig: wd ? "-" : sigOf(o), set: wd ? "-" : setOf(o), key: (sh === "D" || sh === "E" ? "s_" + wkey(f) : "c_" + f) });
      GROUPS[GROUPS.length - 1].n++; } }
  const REAL = CHEM.filter(c => c.sh === "A" || c.sh === "B");
  const WORD = new Map(CHEM.filter(c => c.sh === "D" || c.sh === "E").map(c => [wkey(c.f), c]));
  const LONE = new Map(CHEM.filter(c => c.sh === "C").map(c => [c.f, c]));
  const BYKEY = new Map(CHEM.map(c => [c.key, c]));
  const ALSOS = new Set(G.ALSO.map(f => sigOf(count(f))));
  // běžné soli, oxidy, kyseliny… podle nábojů: existují, jen nejsou ve sbírce
  { const M = [["H", 1, "F Cl Br I"], ["Li", 1, ""], ["Na", 1, ""], ["K", 1, ""], ["Rb", 1, ""], ["Cs", 1, ""], ["Ag", 1, "F Cl Br I O S NO3 CO3 SO4 PO4"], ["NH4", 1, "F Cl Br I NO3 CO3 SO4 PO4"],
      ["Be", 2, "F Cl Br I O S OH NO3 SO4"], ["Mg", 2, ""], ["Ca", 2, ""], ["Sr", 2, ""], ["Ba", 2, ""], ["Zn", 2, ""], ["Cd", 2, ""], ["Mn", 2, ""], ["Fe", 2, ""], ["Co", 2, ""], ["Ni", 2, ""], ["Cu", 2, "F Cl Br O S OH NO3 CO3 SO4 PO4"], ["Pb", 2, ""], ["Sn", 2, "F Cl Br I O S OH SO4"], ["Hg", 2, "F Cl Br I O S NO3 SO4"], ["Ra", 2, "F Cl Br I O CO3 SO4"],
      ["Al", 3, "F Cl Br I O S OH NO3 SO4 PO4"], ["Fe", 3, "F Cl Br O S OH NO3 SO4 PO4"], ["Cr", 3, "F Cl Br I O S OH NO3 SO4 PO4"], ["Ga", 3, "F Cl Br I O S"], ["In", 3, "F Cl Br I O S"], ["Bi", 3, "F Cl Br I O S OH NO3 PO4"], ["B", 3, "F Cl Br I O"], ["Au", 3, "F Cl Br O"]];
    for (const s of "Sc Y La Ce Pr Nd Sm Eu Gd Tb Dy Ho Er Tm Yb Lu".split(" ")) M.push([s, 3, "F Cl Br I O OH NO3 SO4 PO4"]);
    for (const s of "Ti Zr Hf Th U Sn Si Ge".split(" ")) M.push([s, 4, "F Cl Br I O"]);
    const X = { F: 1, Cl: 1, Br: 1, I: 1, OH: 1, NO3: 1, O: 2, S: 2, CO3: 2, SO4: 2, PO4: 3 }, gcd = (a, b) => b ? gcd(b, a % b) : a;
    for (const [m, q, xs] of M) for (const x of xs ? xs.split(" ") : Object.keys(X)) { const g = gcd(q, X[x]), a = X[x] / g, b = q / g, o = {};
      for (const [f, n] of [[m, a], [x, b]]) for (const [s, k] of Object.entries(count(f))) o[s] = (o[s] || 0) + k * n; ALSOS.add(sigOf(o)); } }
  const ALSOSETS = new Set([...ALSOS].map(s => s.split(".").map(x => x.replace(/\d+$/, "")).join(".")));

  // sloučenina: r = new | old | lone | many | two | also | ratio | all | out | none
  function judge(L, found) {
    const ln = [...new Set(L)].map(s => LONE.get(s)).filter(Boolean);
    if (ln.length > 2) return { r: "many" };
    if (ln.length) return { r: "lone", L: ln };
    const o = {}; for (const s of L) o[s] = (o[s] || 0) + 1;
    const sig = sigOf(o), set = setOf(o), c = REAL.find(x => x.sig === sig);
    if (c) return { r: found[c.key] ? "old" : "new", c };
    // násobek správného vzorce (P4O10 = P2O5): hra ho uzná
    const vals = Object.values(o), mx = Math.max(...vals);
    for (let k = 2; k <= mx; k++) if (vals.every(n => n % k === 0)) {
      const s2 = sigOf(Object.fromEntries(Object.entries(o).map(([a, n]) => [a, n / k]))), c2 = REAL.find(x => x.sig === s2);
      if (c2) return { r: found[c2.key] ? "old" : "new", c: c2, mult: k }; }
    if (Object.keys(o).length < 2) return { r: "two" };
    if (ALSOS.has(sig)) return { r: "also" };
    if (REAL.some(x => x.set === set && !found[x.key])) return { r: "ratio" };
    return { r: REAL.some(x => x.set === set) ? "all" : ALSOSETS.has(set) ? "out" : "none" };
  }

  // slovník: forma bez diakritiky -> lemmata
  let DICT = null;
  function setDict(text) { DICT = new Map(); for (const l of text.split("\n")) { const i = l.indexOf("\t"); if (i < 0) continue; const lm = l.slice(0, i);
      for (const f of l.slice(i + 1).split(" ")) if (f) { const a = DICT.get(f); if (a) a.push(lm); else DICT.set(f, [lm]); } } }
  const hasDict = () => !!DICT;
  // slovo: r = word | wold | dict | dold | noword | nodict
  function judgeWord(L, found) {
    const sp = WORD.get(wkey(L.join("-")));
    if (sp) return { r: found[sp.key] ? "wold" : "word", c: sp };
    const s = L.join("").toLowerCase();
    if (s.length < 3) return { r: "noword" };
    if (!DICT) return { r: "nodict" };
    const lms = DICT.get(s); if (!lms) return { r: "noword" };
    const lm = lms.find(l => found["w_" + wKey(l)]) || lms.find(l => wKey(l) === s) || lms[0];
    const sw = WORD.get(wKey(lm));   // jiný tvar slova s příběhem (piva = pivo)
    if (sw && sw.sh === "D") return { r: found[sw.key] ? "wold" : "word", c: sw };
    const key = "w_" + wKey(lm);
    return { r: found[key] ? "dold" : "dict", lm, key, form: s };
  }

  // kolik slov (lemmat) jde složit z odemčených prvků
  function countSpellable(syms) {
    if (!DICT) return null;
    const one = new Set(), two = new Set();
    for (const x of syms) (x.length === 1 ? one : two).add(x.toLowerCase());
    const ok = f => { const n = f.length, d = new Uint8Array(n + 1); d[0] = 1;
      for (let i = 0; i < n; i++) if (d[i]) { if (one.has(f[i])) d[i + 1] = 1; if (i + 1 < n && two.has(f.slice(i, i + 2))) d[i + 2] = 1; } return d[n] === 1; };
    const L = new Set();
    for (const [f, lms] of DICT) { if (lms.every(l => L.has(l))) continue; if (ok(f)) for (const l of lms) L.add(l); }
    return L;
  }
  const API = { countSpellable, SYM, MAX, ELEMS, EL_GROUPS, grpOf, TIER, TIERN, START, BY_SYM, CHEM, GROUPS, BYKEY, judge, judgeWord, setDict, hasDict, wKey, wkey };
  if (typeof module !== "undefined") module.exports = API; else G.CH = API;
})(typeof window !== "undefined" ? window : globalThis);
