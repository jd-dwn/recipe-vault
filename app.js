const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- words ---------- */
const CATS = { breakfast: ["Breakfast & brunch", "Ontbijt & brunch"], starters: ["Starters & dips", "Voorgerechten & dips"], salads: ["Soups & salads", "Soepen & salades"], mains: ["Mains", "Hoofdgerechten"], sides: ["Sides & sauces", "Bijgerechten & sauzen"], desserts: ["Desserts & baking", "Desserts & gebak"], drinks: ["Drinks", "Drankjes"] };
const CUISINES = { american: ["American", "Amerikaans"], belgian: ["Belgian", "Belgisch"], filipino: ["Filipino", "Filipijns"], french: ["French", "Frans"], italian: ["Italian", "Italiaans"], japanese: ["Japanese", "Japans"], korean: ["Korean", "Koreaans"], mexican: ["Mexican", "Mexicaans"], thai: ["Thai", "Thais"], other: ["Other", "Andere"] };
const MAINS = { beef: ["Beef", "Rund"], biscuits: ["Biscuits", "Koekjes"], cheese: ["Cheese", "Kaas"], chicken: ["Chicken", "Kip"], chocolate: ["Chocolate", "Chocolade"], egg: ["Egg", "Ei"], fish: ["Fish & seafood", "Vis & zeevruchten"], fruit: ["Fruit", "Fruit"], noodles: ["Noodles & pasta", "Noedels & pasta"], pork: ["Pork", "Varken"], rice: ["Rice", "Rijst"], veggie: ["Veggie", "Veggie"], other: ["Other", "Andere"] };
const AISLES = { produce: ["Produce", "Groenten & fruit"], bakery: ["Bakery", "Bakkerij"], meat: ["Meat & fish", "Vlees & vis"], dairy: ["Dairy & eggs", "Zuivel & eieren"], pantry: ["Pantry", "Voorraadkast"], spices: ["Spices & sauces", "Kruiden & sauzen"], frozen: ["Frozen", "Diepvries"], drinks: ["Drinks", "Dranken"], household: ["Household & other", "Huishouden & andere"] };
const W = {
  recipes: ["Recipes", "Recepten"], groceries: ["Groceries", "Boodschappen"], backup: ["Backup", "Back-up"],
  search: ["Dish or ingredient", "Gerecht of ingrediënt"], all: ["All", "Alles"], filters: ["Filters", "Filters"],
  st_all: ["All", "Alles"], st_no: ["Not tried yet", "Nog niet geprobeerd"], st_yes: ["Tried", "Geprobeerd"], st_fav: ["Favorites", "Favorieten"],
  cuisine: ["Cuisine", "Keuken"], time: ["Time", "Tijd"], main: ["Main ingredient", "Hoofdingrediënt"], any: ["Any", "Maakt niet uit"],
  t30: ["Up to 30 min", "Tot 30 min"], t60: ["Up to 1 hour", "Tot 1 uur"], t61: ["Longer than 1 hour", "Langer dan 1 uur"],
  reset: ["Clear filters", "Filters wissen"], none: ["No recipes match. Try fewer filters, or send Claude a new recipe to add.", "Geen recepten gevonden. Probeer minder filters, of stuur Claude een nieuw recept."],
  made: ["Made it today", "Vandaag gemaakt"], madeS: ["Made it", "Gemaakt"], logged: ["Saved: made today", "Bewaard: vandaag gemaakt"], already: ["Today is already in your log", "Vandaag staat al in je log"], undo: ["Undo", "Ongedaan maken"],
  notyet: ["Not tried yet", "Nog niet geprobeerd"], history: ["When you made it", "Wanneer je het maakte"], hhint: ["Tap a date to change it.", "Tik op een datum om hem te wijzigen."], hnone: ["Nothing here yet. Tap \"Made it today\" the first time you cook this.", "Nog niets. Tik op \"Vandaag gemaakt\" als je dit voor het eerst maakt."],
  fav: ["Favorite", "Favoriet"], back: ["All recipes", "Alle recepten"], ing: ["Ingredients", "Ingrediënten"], steps: ["Steps", "Bereiding"], servew: ["Serve with", "Serveer met"], notes: ["Your notes", "Jouw notities"], nph: ["Less sugar next time?", "Volgende keer minder suiker?"], source: ["From", "Uit"],
  how: ["How much are you making?", "Hoeveel maak je?"], people: ["people", "personen"], person: ["person", "persoon"], cookies: ["cookies", "koekjes"], less: ["Less", "Minder"], more: ["More", "Meer"],
  scaled: ["Only the amounts change. Check the oven time and pan size yourself.", "Enkel de hoeveelheden veranderen. Kijk zelf de oventijd en de grootte van je vorm na."],
  usnote: ["Cup amounts are close estimates. For baking, use the grams.", "Cups zijn een goede schatting. Gebruik voor gebak de grammen."],
  addg: ["Add to groceries", "Op boodschappenlijst"], updg: ["Update groceries", "Boodschappen aanpassen"], ing_on: ["On your grocery list", "Op je boodschappenlijst"], remg: ["Remove from groceries", "Van boodschappenlijst halen"], added: ["Added to groceries", "Op je boodschappenlijst gezet"], removed: ["Removed from groceries", "Van je boodschappenlijst gehaald"],
  forrec: ["Recipes on this list", "Recepten op deze lijst"], gadd: ["Add something yourself", "Zelf iets toevoegen"], gph: ["Milk, 2 eggs, paper towel...", "Melk, 2 eieren, keukenpapier..."], add: ["Add", "Toevoegen"], aisle: ["Aisle", "Afdeling"], auto: ["Choose for me", "Kies voor mij"],
  gempty: ["Your list is empty. Add a recipe with the basket button, or type an item above.", "Je lijst is leeg. Voeg een recept toe met het mandje, of typ hierboven iets."], share: ["Share list", "Lijst delen"], copied: ["List copied", "Lijst gekopieerd"], copyfail: ["Your browser blocked copying", "Je browser blokkeerde het kopiëren"], clear: ["Clear list", "Lijst wissen"], cleared: ["List cleared", "Lijst gewist"], left: ["left to get", "te halen"], alldone: ["You have everything", "Je hebt alles"], self: ["you", "jij"], remove: ["Remove", "Verwijderen"], itemgone: ["Item removed", "Item verwijderd"],
  bintro: ["Your tried log, favorites, notes and grocery list are saved on this device only. Make a backup now and then, or use one to move everything to another phone or laptop.", "Je log, favorieten, notities en boodschappenlijst staan alleen op dit toestel. Maak af en toe een back-up, of gebruik er een om alles naar een andere telefoon of laptop te verhuizen."],
  bsave: ["Save a backup", "Back-up bewaren"], bload: ["Restore a backup", "Back-up terugzetten"], bwarn: ["Restoring replaces what is on this device now.", "Terugzetten vervangt wat nu op dit toestel staat."], bdone: ["Backup restored", "Back-up teruggezet"], bbad: ["That file isn't a Recipe Vault backup", "Dat bestand is geen back-up van Recipe Vault"], blast: ["Last backup", "Laatste back-up"], bnever: ["No backup made yet", "Nog geen back-up gemaakt"],
  nosave: ["This browser isn't saving your changes", "Deze browser bewaart je wijzigingen niet"], fresh: ["The app has been updated", "De app is bijgewerkt"], reload: ["Refresh", "Vernieuwen"], units: ["Units", "Eenheden"], fridge: ["wait", "wachten"], days: ["", ""]
};

/* ---------- saved on this device ---------- */
const KEY = "recipe-vault";
const blank = () => ({ v: 1, lang: 0, us: 0, log: {}, fav: {}, notes: {}, plan: [], own: [], done: {}, backup: null });
const isObj = o => o && typeof o === "object" && !Array.isArray(o);
function clean(d) {
  const s = blank();
  if (!isObj(d)) return s;
  s.lang = d.lang ? 1 : 0; s.us = d.us ? 1 : 0;
  if (isObj(d.log)) for (const k in d.log) if (Array.isArray(d.log[k])) { const x = d.log[k].filter(t => /^\d{4}-\d\d-\d\d$/.test(t)); if (x.length) s.log[k] = x; }
  if (isObj(d.fav)) for (const k in d.fav) if (d.fav[k]) s.fav[k] = 1;
  for (const f of ["notes", "done"]) if (isObj(d[f])) for (const k in d[f]) if (typeof d[f][k] === "string") s[f][k] = d[f][k];
  if (Array.isArray(d.plan)) s.plan = d.plan.filter(p => isObj(p) && typeof p.id === "string" && p.n > 0).map(p => ({ id: p.id, n: +p.n }));
  if (Array.isArray(d.own)) s.own = d.own.filter(o => isObj(o) && typeof o.text === "string").map((o, k) => ({ id: "m" + Date.now() + k, text: o.text, a: AISLES[o.a] ? o.a : "household", p: Units.parse(o.text) }));
  if (typeof d.backup === "string") s.backup = d.backup;
  return s;
}
let S = blank(), warned = false;
try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { }
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { if (!warned) { warned = true; setTimeout(() => toast(t("nosave")), 50); } } }

/* ---------- helpers ---------- */
const L = p => p[S.lang], t = k => W[k][S.lang];
const byId = id => RECIPES.find(r => r.id === id);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const nice = s => { const [y, m, d] = s.split("-"); return new Date(y, m - 1, d).toLocaleDateString(S.lang ? "nl-BE" : S.us ? "en-US" : "en-GB", { day: "numeric", month: "short", year: "numeric" }); };
const log = id => S.log[id] || [];
const mins = (a, b) => (b ? b + (S.lang ? " tot " : " to ") : "") + a + " min";
const timeText = r => mins(r.act, r.actFrom) + (r.wait ? ` + ${r.wait >= 60 && r.wait % 60 === 0 ? r.wait / 60 + (S.lang ? " u" : " h") : r.wait + " min"} ${t("fridge")}` : "");
const unitName = (r, n) => r.per ? t(r.per) : t(n === 1 ? "person" : "people");
function logText(id) {
  const x = log(id);
  if (!x.length) return t("notyet");
  return S.lang ? `${x.length}x gemaakt, laatst op ${nice(x[0])}` : `Made ${x.length === 1 ? "once" : x.length + " times"}, last on ${nice(x[0])}`;
}
const I = {
  basket: '<path d="M4 10h16l-1.6 9.2a1 1 0 0 1-1 .8H6.6a1 1 0 0 1-1-.8zM8 10l4-6 4 6"/>', check: '<path d="M5 12.5l4.5 4.5L19 7"/>', heart: '<path d="M12 20S4 15 4 9.3A4.2 4.2 0 0 1 12 7.500 4.200 4.200 0 0 1 20 9.300C20 15 12 20 12 20z"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', back: '<path d="M14.500 5l-7 7 7 7"/>', book: '<path d="M12 6.500C10 5 7 4.500 4 4.500v14c3 0 6 .5 8 2 2-1.500 5-2 8-2v-14c-3 0-6 .5-8 2zM12 6.500v14"/>', safe: '<path d="M5 4h14v15H5zM8 19v2M16 19v2"/><circle cx="12" cy="11.500" r="3.200"/>'
};
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

let undoFn = null, toastT;
function toast(msg, undo, label) {
  undoFn = undo || null;
  $("#toast").innerHTML = `<div><span>${esc(msg)}</span>${undo ? `<button type="button" data-do="undo">${esc(label || t("undo"))}</button>` : ""}</div>`;
  clearTimeout(toastT);
  if (label) return;
  toastT = setTimeout(() => { $("#toast").innerHTML = ""; }, undo ? 7000 : 3500);
}

/* ---------- actions ---------- */
function madeIt(id) {
  const d = today(), before = log(id);
  if (before.includes(d)) return toast(t("already"));
  S.log[id] = [d, ...before].sort().reverse(); save(); render(true);
  toast(t("logged"), () => { S.log[id] = before; if (!before.length) delete S.log[id]; });
}
function setPlan(id, n) {
  const before = JSON.stringify(S.plan), p = S.plan.find(x => x.id === id);
  if (!n) S.plan = S.plan.filter(x => x.id !== id); else if (p) p.n = n; else S.plan.push({ id, n });
  save(); render(true);
  return before;
}
function guessAisle(s) {
  const k = Units.find(s); if (k) return INGREDIENTS[k].a;
  const words = {
    frozen: "frozen|diepvries|ice cream|ijsjes|roomijs", household: "paper|papier|soap|zeep|detergent|wasmiddel|foil|folie|trash|vuilniszak|sponge|spons|shampoo|toothpaste|tandpasta|tissue|toilet",
    drinks: "juice|sap|water|wine|wijn|beer|bier|soda|cola|coffee|koffie|tea|thee|prosecco|cava",
    dairy: "milk|melk|egg|ei|eieren|butter|boter|cheese|kaas|cream|room|yog|mozzarella|feta|ricotta|mascarpone|skyr|tofu",
    meat: "chicken|kip|beef|rund|pork|varken|bacon|spek|ham|sausage|worst|fish|vis|salmon|zalm|shrimp|garnalen|scampi|tuna|tonijn|mince|gehakt|steak|turkey|kalkoen",
    bakery: "bread|brood|bun|bagel|croissant|baguette|wrap|naan|focaccia|toast", spices: "spice|kruiden|cumin|komijn|paprikapoeder|curry|cinnamon|kaneel|sauce|saus|ketchup|sriracha|gochujang",
    produce: "apple|appel|banan|tomat|onion|ajuin|ui|uien|potato|aardappel|carrot|wortel|lettuce|sla|salad|avocado|cucumber|komkommer|berr|bessen|aardbei|orange|sinaas|lime|limoen|ginger|gember|mushroom|champignon|spinach|spinazie|paprika|pepper|broccoli|herb|garlic|cabbage|kool|grape|druif|druiven|mango|leek|prei|scallion|lente",
    pantry: "rice|rijst|pasta|noodle|noedel|sugar|suiker|flour|bloem|oil|olie|vinegar|azijn|beans|bonen|chocolate|chocolade|cookie|koek|chips|cereal|granola|nuts|noten|honey|honing|jam|choco"
  };
  const low = s.toLowerCase();
  for (const a in words) if (words[a].split("|").some(w => w.length < 4 ? new RegExp(`(^|[^a-z])${w}([^a-z]|$)`).test(low) : low.includes(w))) return a;
  return "household";
}

/* ---------- recipes overview ---------- */
let F = { q: "", cat: "", st: "all", cuisine: "", time: "", main: "" }, filtersOpen = false;
const seg = (list, cur, act) => list.map(([v, label]) => `<button type="button" data-do="${act}" data-v="${v}" aria-pressed="${v === cur}">${label}</button>`).join("");
const total = r => r.act + (r.wait || 0);
function matches(r) {
  const q = F.q.trim().toLowerCase();
  if (F.cat && r.cat !== F.cat) return false;
  if (F.st === "no" && log(r.id).length || F.st === "yes" && !log(r.id).length || F.st === "fav" && !S.fav[r.id]) return false;
  if (F.cuisine && r.cuisine !== F.cuisine || F.main && r.main !== F.main) return false;
  if (F.time === "30" && total(r) > 30 || F.time === "60" && total(r) > 60 || F.time === "61" && total(r) <= 60) return false;
  if (!q) return true;
  const hay = (r.name.join(" ") + " " + r.ing.filter(x => x.i).map(x => INGREDIENTS[x.i].n.join(" ")).join(" ")).toLowerCase().replace(/\|/g, " ");
  return q.split(/\s+/).every(w => hay.includes(w));
}
function pick(id, label, map, used, cur) {
  return `<label>${label}<select data-f="${id}"><option value="">${t("any")}</option>${used.map(k => `<option value="${k}"${k === cur ? " selected" : ""}>${esc(L(map[k]))}</option>`).join("")}</select></label>`;
}
const used = f => [...new Set(RECIPES.map(r => r[f]))].sort();
function cards() {
  const list = RECIPES.filter(matches).sort((a, b) => L(a.name).localeCompare(L(b.name)));
  $("#count").textContent = S.lang ? `${list.length} ${list.length === 1 ? "recept" : "recepten"}` : `${list.length} ${list.length === 1 ? "recipe" : "recipes"}`;
  $("#cards").innerHTML = list.map(r => {
    const on = S.plan.some(p => p.id === r.id);
    return `<li>${ART(r)}${S.fav[r.id] ? `<span class="favmark">${icon("heart")}<span class="sr">${t("fav")}</span></span>` : ""}
    <div class="ct"><h2><a href="#/r/${r.id}">${esc(L(r.name))}</a></h2><p>${timeText(r)}</p><p class="tr${log(r.id).length ? " yes" : ""}">${logText(r.id)}</p></div>
    <div class="ca"><button type="button" data-do="made" data-id="${r.id}" aria-label="${t("made")}: ${esc(L(r.name))}">${icon("check")}${t("madeS")}</button><button type="button" class="sq" data-do="cart" data-id="${r.id}" aria-pressed="${on}" aria-label="${t(on ? "remg" : "addg")}: ${esc(L(r.name))}" title="${t(on ? "remg" : "addg")}">${icon("basket")}</button></div></li>`;
  }).join("");
  $("#none").hidden = !!list.length;
}
function home() {
  const n = c => RECIPES.filter(r => r.cat === c).length, extra = [F.cuisine, F.time, F.main].filter(Boolean).length;
  const times = { 30: W.t30, 60: W.t60, 61: W.t61 };
  return `<h1 class="sr">${t("recipes")}</h1>
  <div class="find"><input type="search" id="q" value="${esc(F.q)}" placeholder="${t("search")}" aria-label="${t("search")}" autocomplete="off" enterkeyhint="search">
  <button type="button" data-do="filters" aria-expanded="${filtersOpen}" aria-controls="more">${t("filters")}${extra ? ` (${extra})` : ""}</button></div>
  <div class="chips scroll" role="group" aria-label="${S.lang ? "Categorie" : "Category"}">${seg([["", `${t("all")} <i>${RECIPES.length}</i>`], ...Object.keys(CATS).map(c => [c, `${esc(L(CATS[c]))} <i>${n(c)}</i>`])], F.cat, "cat")}</div>
  <div class="chips small" role="group" aria-label="Status">${seg([["all", t("st_all")], ["no", t("st_no")], ["yes", t("st_yes")], ["fav", t("st_fav")]], F.st, "st")}</div>
  <div id="more" class="more"${filtersOpen ? "" : " hidden"}>${pick("cuisine", t("cuisine"), CUISINES, used("cuisine"), F.cuisine)}${pick("time", t("time"), times, ["30", "60", "61"], F.time)}${pick("main", t("main"), MAINS, used("main"), F.main)}</div>
  <p id="count" class="count" aria-live="polite"></p><ul id="cards"></ul>
  <div id="none" class="empty" hidden><p>${t("none")}</p><button type="button" data-do="reset">${t("reset")}</button></div>`;
}

/* ---------- one recipe ---------- */
let N = {};
const amount = r => N[r.id] || (S.plan.find(p => p.id === r.id) || {}).n || r.serves;
function ingList(r) {
  const f = amount(r) / r.serves;
  let html = "", open = false;
  for (const x of r.ing) {
    if (x.g) { html += (open ? "</ul>" : "") + `<h3>${esc(L(x.g))}</h3>`; open = false; continue; }
    if (!open) { html += "<ul>"; open = true; }
    const q = Units.scale(x.q, x.u, f), s = Units.show(q, x.u, INGREDIENTS[x.i], S.us, S.lang);
    html += `<li><b>${s.main}${s.sub ? `<small>${s.sub}</small>` : ""}</b><span>${esc(Units.name(x.i, S.lang, q, x.u))}${x.x ? `, ${esc(L(x.x))}` : ""}</span></li>`;
  }
  return html + "</ul>";
}
function recipe(r) {
  const n = amount(r), plan = S.plan.find(p => p.id === r.id), f = n / r.serves, fs = [[.5, "½x"], [1, "1x"], [2, "2x"], [3, "3x"]];
  const base = r.servesTo ? `${r.serves}${S.lang ? " tot " : " to "}${r.servesTo}` : r.serves;
  return `<a class="backlink" href="#/">${icon("back")}${t("back")}</a>
  <article><div class="hero"><div class="pic">${ART(r)}</div><div>
    <h1>${esc(L(r.name))}</h1>
    <p class="facts">${timeText(r)}<br>${base} ${unitName(r, r.serves)}<br>${esc(L(CATS[r.cat]))}, ${esc(L(CUISINES[r.cuisine]))}</p>
    <p class="tr${log(r.id).length ? " yes" : ""}">${logText(r.id)}</p>
    <div class="acts"><button type="button" class="hot" data-do="made" data-id="${r.id}">${icon("check")}${t("made")}</button><button type="button" data-do="fav" data-id="${r.id}" aria-pressed="${!!S.fav[r.id]}">${icon("heart")}${t("fav")}</button></div>
  </div></div>
  <div class="cols"><section class="ings"><h2>${t("ing")}</h2>
    <div class="calc" role="group" aria-label="${t("how")}"><p>${t("how")}</p>
      <div class="chips small">${fs.map(([x, l]) => `<button type="button" data-do="mult" data-id="${r.id}" data-v="${x}" aria-pressed="${Math.abs(f - x) < .001}">${l}</button>`).join("")}</div>
      <div class="step"><button type="button" class="sq" data-do="less" data-id="${r.id}" aria-label="${t("less")}">−</button><input type="number" inputmode="numeric" min="1" max="200" id="n" data-id="${r.id}" value="${n}" aria-label="${t("how")}"><button type="button" class="sq" data-do="plus" data-id="${r.id}" aria-label="${t("more")}">+</button><span>${unitName(r, n)}</span></div>
      ${Math.abs(f - 1) > .001 ? `<p class="hint">${t("scaled")}</p>` : ""}
    </div>
    ${ingList(r)}
    ${S.us ? `<p class="hint">${t("usnote")}</p>` : ""}
    <div class="acts">${plan ? `<button type="button" ${plan.n !== n ? `class="hot" data-do="toplan"` : `data-do="cart" aria-pressed="true"`} data-id="${r.id}">${icon("basket")}${plan.n !== n ? t("updg") : t("ing_on")}</button>${plan.n !== n ? "" : `<button type="button" class="plain" data-do="cart" data-id="${r.id}">${t("remove")}</button>`}` : `<button type="button" class="hot" data-do="toplan" data-id="${r.id}">${icon("basket")}${t("addg")}</button>`}</div>
  </section>
  <section class="steps"><h2>${t("steps")}</h2><ol>${r.steps.map(s => `<li>${esc(Units.text(L(s), S.us))}</li>`).join("")}</ol>
    ${r.serve ? `<p class="with"><b>${t("servew")}:</b> ${esc(L(r.serve))}</p>` : ""}
    <h2>${t("notes")}</h2><textarea id="note" data-id="${r.id}" rows="3" placeholder="${t("nph")}" aria-label="${t("notes")}">${esc(S.notes[r.id] || "")}</textarea>
    <h2>${t("history")}</h2>${log(r.id).length ? `<p class="hint">${t("hhint")}</p><ul class="hist">${log(r.id).map((d, k) => `<li><input type="date" max="${today()}" value="${d}" data-id="${r.id}" data-k="${k}" aria-label="${nice(d)}"><button type="button" class="sq plain" data-do="unlog" data-id="${r.id}" data-k="${k}" aria-label="${t("remove")}: ${nice(d)}">${icon("x")}</button></li>`).join("")}</ul>` : `<p>${t("hnone")}</p>`}
    <p class="src">${t("source")}: ${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(L(r.src))}</a>` : esc(L(r.src))}</p>
  </section></div></article>`;
}

/* ---------- groceries ---------- */
function groceryRows() {
  const rows = [];
  for (const p of S.plan) { const r = byId(p.id); if (r) for (const x of r.ing) if (x.i) rows.push({ i: x.i, q: Units.scale(x.q, x.u, p.n / r.serves), u: x.u, from: r.id }); }
  for (const o of S.own) if (o.p) rows.push({ ...o.p, from: "own" });
  const out = [...Units.total(rows).values()].map(e => {
    const pc = e.n.pc ? Math.ceil(e.n.pc - 1e-6) : 0, many = pc ? pc : (e.g || e.ml || Object.keys(e.n).length ? 2 : 1);
    return { key: e.i, a: INGREDIENTS[e.i].a, name: Units.name(e.i, S.lang, many, "pc"), qty: Units.showTotal(e, S.us, S.lang), sig: Units.showTotal(e, 0, 0) || "-", from: [...e.from], own: e.from.has("own") };
  });
  for (const o of S.own) if (!o.p) out.push({ key: o.id, a: o.a, name: o.text, qty: "", sig: "-", from: ["own"], own: true });
  for (const e of out) e.done = S.done[e.key] === e.sig;
  return out;
}
let gAisle = "";
function groceries() {
  const rows = groceryRows(), left = rows.filter(e => !e.done).length, plan = S.plan.filter(p => byId(p.id));
  const who = e => e.from.map(f => f === "own" ? t("self") : L(byId(f).name)).join(", ");
  const list = Object.keys(AISLES).map(a => {
    const x = rows.filter(e => e.a === a).sort((p, q) => p.done - q.done || p.name.localeCompare(q.name));
    return x.length ? `<section><h2>${esc(L(AISLES[a]))}</h2><ul>${x.map(e => `<li class="${e.done ? "done" : ""}"><label><input type="checkbox" data-key="${esc(e.key)}" data-sig="${esc(e.sig)}"${e.done ? " checked" : ""}><span><b>${esc(e.name)}</b>${plan.length ? `<small>${esc(who(e))}</small>` : ""}</span>${e.qty ? `<em>${esc(e.qty)}</em>` : ""}</label>${e.own ? `<button type="button" class="sq plain" data-do="delown" data-key="${esc(e.key)}" aria-label="${t("remove")}: ${esc(e.name)}">${icon("x")}</button>` : ""}</li>`).join("")}</ul></section>` : "";
  }).join("");
  return `<h1>${t("groceries")}</h1><div class="gcols"><div>
  <form id="gform"><label for="gi">${t("gadd")}</label><div class="gf"><input id="gi" type="text" maxlength="80" autocomplete="off" placeholder="${t("gph")}" enterkeyhint="done"><select id="ga" aria-label="${t("aisle")}"><option value="">${t("aisle")}: ${t("auto").toLowerCase()}</option>${Object.keys(AISLES).map(a => `<option value="${a}"${a === gAisle ? " selected" : ""}>${esc(L(AISLES[a]))}</option>`).join("")}</select><button class="hot">${t("add")}</button></div></form>
  ${plan.length ? `<div class="pl"><h2>${t("forrec")}</h2><ul class="plan">${plan.map(p => { const r = byId(p.id); return `<li><a href="#/r/${r.id}">${esc(L(r.name))}</a><div class="step"><button type="button" class="sq" data-do="pless" data-id="${r.id}" aria-label="${t("less")}: ${esc(L(r.name))}">−</button><b>${p.n}</b><button type="button" class="sq" data-do="pplus" data-id="${r.id}" aria-label="${t("more")}: ${esc(L(r.name))}">+</button><span>${unitName(r, p.n)}</span></div><button type="button" class="sq plain" data-do="cart" data-id="${r.id}" aria-label="${t("remg")}: ${esc(L(r.name))}">${icon("x")}</button></li>`; }).join("")}</ul></div>` : ""}
  </div><div>${rows.length ? `<div class="gtop"><p class="count">${left ? `${left} ${t("left")}` : t("alldone")}</p><div class="acts"><button type="button" data-do="share">${t("share")}</button><button type="button" class="plain" data-do="clear">${t("clear")}</button></div></div><div class="aisles">${list}</div>` : `<div class="empty"><p>${t("gempty")}</p></div>`}</div></div>`;
}
function shareText() {
  const rows = groceryRows().filter(e => !e.done);
  return t("groceries") + "\n" + Object.keys(AISLES).map(a => { const x = rows.filter(e => e.a === a); return x.length ? "\n" + L(AISLES[a]) + "\n" + x.map(e => `- ${e.name}${e.qty ? ` (${e.qty})` : ""}`).join("\n") + "\n" : ""; }).join("");
}
function backup() {
  return `<h1>${t("backup")}</h1><div class="bk"><p>${t("bintro")}</p><p class="count">${S.backup ? `${t("blast")}: ${nice(S.backup)}` : t("bnever")}</p><div class="acts"><button type="button" class="hot" data-do="bsave">${t("bsave")}</button><button type="button" data-do="bload">${t("bload")}</button></div><p class="hint">${t("bwarn")}</p><input type="file" id="bfile" accept=".json,application/json" hidden></div>`;
}

/* ---------- drawing the page ---------- */
let lastHash = null, homeY = 0;
function render(keep) {
  const h = location.hash.replace(/^#\/?/, ""), r = h.startsWith("r/") ? byId(h.slice(2)) : null;
  const view = r ? "recipe" : h === "groceries" ? "groceries" : h === "backup" ? "backup" : "recipes";
  const a = keep && document.activeElement, foc = a && a !== document.body ? { id: a.id, d: { ...a.dataset }, cls: a.className } : null;
  const sx = keep && $(".chips.scroll") ? $(".chips.scroll").scrollLeft : 0;
  document.documentElement.lang = S.lang ? "nl" : "en";
  document.body.dataset.view = view;
  document.title = (r ? L(r.name) + ", " : "") + "Recipe Vault";
  $$("#langs button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.lang === S.lang));
  $$("#units button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.us === S.us));
  $("#units").setAttribute("aria-label", t("units"));
  const n = groceryRows().filter(e => !e.done).length;
  $("#nav").setAttribute("aria-label", "Recipe Vault");
  $("#nav").innerHTML = [["", "recipes", "book"], ["groceries", "groceries", "basket"], ["backup", "backup", "safe"]].map(([p, k, ic]) => `<a href="#/${p}"${(view === "recipe" ? "recipes" : view) === k ? ' aria-current="page"' : ""}>${icon(ic)}<span>${t(k)}</span>${k === "groceries" && n ? `<i>${n}</i>` : ""}</a>`).join("");
  $("#view").innerHTML = r ? recipe(r) : view === "groceries" ? groceries() : view === "backup" ? backup() : home();
  if (view === "recipes") cards();
  if ($(".chips.scroll")) $(".chips.scroll").scrollLeft = sx;
  if (foc) {
    const el = foc.id ? document.getElementById(foc.id) : foc.d.do && $$(`[data-do="${foc.d.do}"]`).find(b => ["id", "v", "key", "k"].every(k => b.dataset[k] === foc.d[k]));
    if (el) el.focus({ preventScroll: true });
  }
}
function route() {
  const old = lastHash; lastHash = location.hash;
  if (old !== null && document.body.dataset.view === "recipes") homeY = scrollY;
  const from = document.body.dataset.view;
  render();
  if (old === null) return;
  scrollTo(0, document.body.dataset.view === "recipes" && from === "recipe" ? homeY : 0);
  $("#view").focus({ preventScroll: true });
}

/* ---------- taps and typing ---------- */
const own = () => JSON.stringify({ plan: S.plan, own: S.own, done: S.done });
const restore = b => () => Object.assign(S, JSON.parse(b));
const DO = {
  undo() { const f = undoFn; undoFn = null; $("#toast").innerHTML = ""; if (f) { f(); save(); render(true); } },
  made: b => madeIt(b.dataset.id),
  fav(b) { const i = b.dataset.id; if (S.fav[i]) delete S.fav[i]; else S.fav[i] = 1; save(); render(true); },
  cart(b) { const i = b.dataset.id, b4 = own(), on = S.plan.some(p => p.id === i); setPlan(i, on ? 0 : amount(byId(i))); toast(t(on ? "removed" : "added"), restore(b4)); },
  toplan(b) { const i = b.dataset.id, b4 = own(); setPlan(i, amount(byId(i))); toast(t("added"), restore(b4)); },
  mult(b) { const r = byId(b.dataset.id); N[r.id] = r.serves * +b.dataset.v; render(true); },
  less(b) { const r = byId(b.dataset.id); N[r.id] = Math.max(1, Math.ceil(amount(r)) - 1); render(true); },
  plus(b) { const r = byId(b.dataset.id); N[r.id] = Math.min(200, Math.floor(amount(r)) + 1); render(true); },
  pless(b) { const p = S.plan.find(x => x.id === b.dataset.id); delete N[p.id]; setPlan(p.id, Math.max(1, Math.ceil(p.n) - 1)); },
  pplus(b) { const p = S.plan.find(x => x.id === b.dataset.id); delete N[p.id]; setPlan(p.id, Math.min(200, Math.floor(p.n) + 1)); },
  unlog(b) { const i = b.dataset.id, b4 = log(i), x = b4.filter((_, k) => k !== +b.dataset.k); if (x.length) S.log[i] = x; else delete S.log[i]; save(); render(true); toast(t("itemgone"), () => { S.log[i] = b4; }); },
  cat(b) { F.cat = b.dataset.v; render(true); }, st(b) { F.st = b.dataset.v; render(true); },
  filters() { filtersOpen = !filtersOpen; render(true); },
  reset() { F = { q: "", cat: "", st: "all", cuisine: "", time: "", main: "" }; render(); },
  delown(b) { const k = b.dataset.key, b4 = own(); S.own = S.own.filter(o => o.id !== k && !(o.p && o.p.i === k)); save(); render(true); toast(t("itemgone"), restore(b4)); },
  clear() { const b4 = own(); S.plan = []; S.own = []; S.done = {}; N = {}; save(); render(true); toast(t("cleared"), restore(b4)); },
  async share() {
    const text = shareText();
    if (navigator.share && matchMedia("(pointer:coarse)").matches) { try { return await navigator.share({ text }); } catch (e) { if (e.name === "AbortError") return; } }
    try { await navigator.clipboard.writeText(text); toast(t("copied")); } catch (e) { toast(t("copyfail")); }
  },
  async bsave() {
    const prev = S.backup; S.backup = today();
    const file = new File([JSON.stringify({ app: KEY, ...S }, null, 1)], `recipe-vault-${today()}.json`, { type: "application/json" });
    if (matchMedia("(pointer:coarse)").matches && navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file] }); save(); return render(true); } catch (e) { if (e.name === "AbortError") { S.backup = prev; return; } }
    }
    const a = document.createElement("a"); a.href = URL.createObjectURL(file); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
    save(); render(true);
  },
  bload() { $("#bfile").click(); }
};
document.addEventListener("click", e => {
  const l = e.target.closest("[data-lang]"), u = e.target.closest("[data-us]"), b = e.target.closest("[data-do]");
  if (l) { S.lang = +l.dataset.lang; save(); render(true); } else if (u) { S.us = +u.dataset.us; save(); render(true); } else if (b) DO[b.dataset.do](b);
});
document.addEventListener("input", e => {
  if (e.target.id === "q") { F.q = e.target.value; cards(); }
  if (e.target.id === "note") { const v = e.target.value; if (v.trim()) S.notes[e.target.dataset.id] = v; else delete S.notes[e.target.dataset.id]; save(); }
});
document.addEventListener("change", async e => {
  const x = e.target;
  if (x.dataset.f) { F[x.dataset.f] = x.value; render(true); }
  else if (x.id === "n") { const v = Math.round(+x.value); N[x.dataset.id] = v > 0 ? Math.min(200, v) : byId(x.dataset.id).serves; render(true); }
  else if (x.type === "date" && x.value) { const a = [...log(x.dataset.id)]; a[+x.dataset.k] = x.value > today() ? today() : x.value; S.log[x.dataset.id] = [...new Set(a)].sort().reverse(); save(); render(true); }
  else if (x.type === "checkbox") { if (x.checked) S.done[x.dataset.key] = x.dataset.sig; else delete S.done[x.dataset.key]; save(); render(true); }
  else if (x.id === "ga") gAisle = x.value;
  else if (x.id === "bfile" && x.files[0]) {
    try { const d = JSON.parse(await x.files[0].text()); if (!isObj(d) || d.app !== KEY) throw 0; const b4 = JSON.stringify(S); S = clean(d); save(); render(); toast(t("bdone"), () => { S = clean(JSON.parse(b4)); }); } catch (err) { x.value = ""; toast(t("bbad")); }
  }
});
document.addEventListener("submit", e => {
  e.preventDefault();
  const v = $("#gi").value.trim(); if (!v) return $("#gi").focus();
  const p = gAisle ? null : Units.parse(v) || (Units.find(v) ? { i: Units.find(v) } : null);
  S.own.push({ id: "m" + Date.now(), text: v, a: gAisle || guessAisle(v), p });
  gAisle = ""; save(); render(); $("#gi").focus();
});
addEventListener("hashchange", route);
route();

/* ---------- offline and updates ---------- */
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").then(reg => document.addEventListener("visibilitychange", () => { if (!document.hidden) reg.update().catch(() => { }); })).catch(() => { });
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (had) toast(t("fresh"), () => location.reload(), t("reload")); });
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
}
