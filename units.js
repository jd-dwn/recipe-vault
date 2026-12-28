/* Amounts: scaling, EU/US display and adding up. No page code in here. */
const Units = (() => {
  const CUP = 240, ML = { ml: 1, tsp: 5, tbsp: 15, cup: CUP };
  const FR = [[0, ""], [.25, "¼"], [1 / 3, "⅓"], [.5, "½"], [2 / 3, "⅔"], [.75, "¾"], [1, ""]];
  const WORDS = {
    tsp: ["tsp", "tl"], tbsp: ["tbsp", "el"], cup: ["cup|cups", "cup|cups"], can: ["can|cans", "blik|blikken"],
    clove: ["clove|cloves", "teentje|teentjes"], slice: ["slice|slices", "snee|sneden"], handful: ["handful|handfuls", "handvol|handenvol"],
    mug: ["mug|mugs", "mok|mokken"], shot: ["shot|shots", "shot|shots"], pack: ["packet|packets", "zakje|zakjes"], sprig: ["sprig|sprigs", "takje|takjes"],
    splash: ["a splash", "een scheutje"], pinch: ["a pinch", "een snufje"], few: ["a few sprigs", "enkele takjes"]
  };
  const VAGUE = ["splash", "pinch", "few"];
  const one = (pair, l, n) => { const p = pair[l].split("|"); return n > 1 && p[1] ? p[1] : p[0]; };
  const word = (u, l, n = 1) => WORDS[u] ? one(WORDS[u], l, n) : u;
  const dec = (n, l) => String(n).replace(".", l ? "," : ".");
  const round = (n, d) => Math.round(n / d) * d;

  /* 1.5 -> 1½. Falls back to the nearest measurable fraction. */
  function frac(n) {
    let w = Math.floor(n + 1e-6), r = n - w, best = FR[0];
    for (const f of FR) if (Math.abs(f[0] - r) < Math.abs(best[0] - r)) best = f;
    if (best[0] === 1) { w++; best = FR[0]; }
    if (!w && !best[1]) return "¼";
    return (w || "") + best[1];
  }
  const near = n => { const w = Math.floor(n + 1e-6); return w + FR.reduce((b, f) => Math.abs(f[0] - (n - w)) < Math.abs(b - (n - w)) ? f[0] : b, 0); };

  function metric(n, u, l) {
    if (n >= 1000) return dec(+(n / 1000).toFixed(2), l) + (u === "g" ? " kg" : " l");
    return dec(n < 10 ? round(n, .5) || .5 : Math.round(n), l) + " " + u;
  }
  function spoons(ml, l) {
    if (ml >= 14) { const t = round(ml / 15, .5); return frac(t) + " " + word("tbsp", l); }
    return frac(Math.max(.25, near(ml / 5))) + " " + word("tsp", l);
  }
  /* Millilitres as cups you can really measure: 1¾ cups, or ⅓ cup + 2 tbsp when a plain fraction would be off. */
  function cups(ml, l) {
    const c = ml / CUP;
    if (c < .24) return spoons(ml, l);
    const n = near(c);
    if (n && Math.abs(n - c) / c < .045) return frac(n) + " " + word("cup", l, n);
    const w = Math.floor(c), low = w + FR.filter(f => f[0] < 1 && w + f[0] <= c).pop()[0], rest = Math.round((c - low) * 16);
    return frac(low) + " " + word("cup", l, low) + (rest ? ` + ${rest} ${word("tbsp", l)}` : "");
  }
  function pounds(g) {
    const oz = g / 28.3495;
    if (oz >= 16) { const lb = round(oz / 16, .25); return frac(lb) + " lb"; }
    return (oz < 1 ? frac(near(oz)) : dec(oz < 10 ? round(oz, .5) : Math.round(oz), 0)) + " oz";
  }

  /* One recipe amount as text: { main, sub }. `sub` is the metric weight shown next to US amounts. */
  function show(q, u, ing, us, l) {
    if (!u) return { main: "" };
    if (VAGUE.includes(u)) return { main: word(u, l) };
    if (Array.isArray(q)) {
      if (u === "g" || u === "ml") return { main: show(q[0], u, ing, us, l).main + (l ? " tot " : " to ") + show(q[1], u, ing, us, l).main };
      return { main: frac(q[0]) + (l ? " tot " : " to ") + frac(q[1]) + (u === "pc" ? "" : " " + word(u, l, q[1])) };
    }
    if (u === "g") {
      if (!us) return { main: metric(q, "g", l) };
      if (ing.by === "cup") return { main: "≈ " + cups(q / ing.cup * CUP, l), sub: metric(q, "g", l) };
      return { main: pounds(q), sub: metric(q, "g", l) };
    }
    if (u === "ml") return us ? { main: cups(q, l), sub: metric(q, "ml", l) } : { main: metric(q, "ml", l) };
    if (u === "cup" && !us) return { main: ing.cup ? "≈ " + metric(q * ing.cup, "g", l) : metric(q * CUP, "ml", l) };
    if (u === "tsp" && q >= 3) return { main: spoons(q * 5, l) };
    if (u === "tbsp" && us && q >= 4) return { main: cups(q * 15, l) };
    if (u === "pc") return { main: frac(q) };
    return { main: frac(q) + " " + word(u, l, q) };
  }
  const scale = (q, u, f) => q == null || !u || VAGUE.includes(u) ? q : Array.isArray(q) ? q.map(x => x * f) : q * f;

  /* Adds up rows of { i, q, u, from } into one entry per ingredient. */
  function total(rows) {
    const out = new Map();
    for (const r of rows) {
      const ing = INGREDIENTS[r.i];
      if (!out.has(r.i)) out.set(r.i, { i: r.i, g: 0, ml: 0, n: {}, vague: new Set(), from: new Set(), approx: false, spoon: true });
      const t = out.get(r.i), q = Array.isArray(r.q) ? r.q[1] : r.q;
      t.from.add(r.from);
      if (!r.u || q == null) { if (r.u) t.vague.add(r.u); }
      else if (r.u === "g") t.g += q;
      else if (ML[r.u]) { t.ml += q * ML[r.u]; if (r.u === "ml" || r.u === "cup") t.spoon = false; }
      else t.n[r.u] = (t.n[r.u] || 0) + q;
    }
    for (const t of out.values()) {
      const ing = INGREDIENTS[t.i];
      if (t.g && t.ml && ing.cup) { t.g += t.ml / CUP * ing.cup; t.ml = 0; t.approx = true; }
    }
    return out;
  }
  /* A grocery entry as text. Shops sell by weight, so US mode uses oz and lb. Whole things round up. */
  function showTotal(t, us, l) {
    const p = [], ap = t.approx ? "≈ " : "";
    for (const u in t.n) p.push(u === "handful" ? frac(t.n[u]) + " " + word(u, l, t.n[u]) : u === "pc" ? String(Math.ceil(t.n[u] - 1e-6)) : Math.ceil(t.n[u] - 1e-6) + " " + word(u, l, Math.ceil(t.n[u] - 1e-6)));
    if (t.g) p.push(ap + (us ? pounds(t.g) : metric(t.g, "g", l)));
    if (t.ml) p.push(us ? cups(t.ml, l) : t.spoon && t.ml < 60 ? spoons(t.ml, l) : metric(t.ml, "ml", l));
    if (!p.length) for (const v of t.vague) p.push(word(v, l));
    else if (t.vague.size) p.push(l ? "een beetje extra" : "a little extra");
    return p.join(" + ");
  }
  const text = (s, us) => s
    .replace(/\{C(\d+)\}/g, (_, c) => us ? round(c * 1.8 + 32, 25) + "°F" : c + "°C")
    .replace(/\{cm([\d.]+)\}/g, (_, c) => us ? frac(Math.max(.25, round(c / 2.54, .25))) + " inch" : c + " cm");
  const name = (i, l, q, u) => { const p = INGREDIENTS[i].n[l].split("|"); const many = !u || !VAGUE.includes(u) ? u !== "pc" || (Array.isArray(q) ? q[1] : q) > 1 : false; return many && p[1] ? p[1] : p[0]; };

  /* "3 eggs", "200 g flour", "1 cup bloem" -> { i, q, u }, or null when it isn't an ingredient we know. */
  const PARSE = { g: ["g", 1], gr: ["g", 1], gram: ["g", 1], grams: ["g", 1], kg: ["g", 1000], ml: ["ml", 1], cl: ["ml", 10], dl: ["ml", 100], l: ["ml", 1000], liter: ["ml", 1000], oz: ["g", 28.3495], lb: ["g", 453.592], lbs: ["g", 453.592], cup: ["cup", 1], cups: ["cup", 1], tsp: ["tsp", 1], tl: ["tsp", 1], tbsp: ["tbsp", 1], el: ["tbsp", 1], can: ["can", 1], cans: ["can", 1], blik: ["can", 1], blikken: ["can", 1], clove: ["clove", 1], cloves: ["clove", 1], teentje: ["clove", 1], teentjes: ["clove", 1] };
  const plain = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
  const ALL = Object.keys(INGREDIENTS).map(k => ({ k, n: INGREDIENTS[k].n.map(n => n.split("|").map(plain)), alt: (INGREDIENTS[k].alt || []).map(plain) }));
  /* Exact match, in the language of the app first: "paprika" is a vegetable in Dutch and a spice in English. */
  function find(s, l = 0) {
    s = plain(s); if (!s) return;
    const e = ALL.find(e => e.n[l].includes(s)) || ALL.find(e => e.alt.includes(s)) || ALL.find(e => e.n[1 - l].includes(s));
    return e && e.k;
  }
  function typos(a, b) {
    let p = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; }
    return p[b.length];
  }
  /* What someone may be typing, best first. Finds both languages and forgives a typo. */
  function suggest(s, l, max = 7) {
    s = plain(s); if (!s) return [];
    const rate = (x, extra, other) => {
      if (x === s) return extra; if (x.startsWith(s)) return 1 + extra;
      if (x.split(/[ -]/).some(w => w.startsWith(s))) return 2 + extra;
      if (s.length > 2 && !other && x.includes(s)) return 3 + extra;
      return s.length > 3 && typos(s, x.slice(0, s.length + 1)) <= (s.length > 6 ? 2 : 1) ? 4 + extra : 99;
    };
    return ALL.map(e => ({ k: e.k, p: Math.min(...e.n[l].map(x => rate(x, 0)), ...e.alt.map(x => rate(x, .2)), ...e.n[1 - l].map(x => rate(x, .5, 1))) + (e.k.startsWith("x-") ? .1 : 0), len: e.n[l][0].length }))
      .filter(e => e.p < 9).sort((a, b) => a.p - b.p || a.len - b.len).slice(0, max).map(e => e.k);
  }
  /* "2 cups flo" -> { q: 2, u: "cup", rest: "flo" } */
  function split(s) {
    const m = s.trim().match(/^(\d+(?:[.,]\d+)?)\s*(?:x\s+)?(.*)$/i);
    if (!m || !(+m[1].replace(",", ".") > 0)) return { rest: s.trim() };
    const q = +m[1].replace(",", "."), w = m[2].trim().split(/\s+/), u = w.length > 1 && PARSE[w[0].toLowerCase()];
    return u ? { q: q * u[1], u: u[0], rest: w.slice(1).join(" ").replace(/^of /i, "") } : { q, u: "pc", rest: m[2].trim() };
  }
  function parse(s, l) {
    const p = split(s), i = find(p.rest, l);
    return i ? { i, q: p.q, u: p.u } : null;
  }
  return { show, scale, total, showTotal, text, name, parse, find, split, suggest, plain, frac };
})();
