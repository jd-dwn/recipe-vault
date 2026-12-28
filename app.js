const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- words ---------- */
const CATS = { breakfast: ["Breakfast & brunch", "Ontbijt & brunch"], starters: ["Starters & dips", "Voorgerechten & dips"], salads: ["Soups & salads", "Soepen & salades"], mains: ["Mains", "Hoofdgerechten"], sides: ["Sides & sauces", "Bijgerechten & sauzen"], desserts: ["Desserts & baking", "Desserts & gebak"], drinks: ["Drinks", "Drankjes"] };
const CUISINES = { american: ["American", "Amerikaans"], belgian: ["Belgian", "Belgisch"], filipino: ["Filipino", "Filipijns"], french: ["French", "Frans"], italian: ["Italian", "Italiaans"], japanese: ["Japanese", "Japans"], korean: ["Korean", "Koreaans"], mexican: ["Mexican", "Mexicaans"], thai: ["Thai", "Thais"], other: ["Other", "Andere"] };
const MAINS = { beef: ["Beef", "Rund"], biscuits: ["Biscuits", "Koekjes"], cheese: ["Cheese", "Kaas"], chicken: ["Chicken", "Kip"], chocolate: ["Chocolate", "Chocolade"], egg: ["Egg", "Ei"], fish: ["Fish & seafood", "Vis & zeevruchten"], fruit: ["Fruit", "Fruit"], noodles: ["Noodles & pasta", "Noedels & pasta"], pork: ["Pork", "Varken"], rice: ["Rice", "Rijst"], veggie: ["Veggie", "Veggie"], other: ["Other", "Andere"] };
const AISLES = { produce: ["Produce", "Groenten & fruit"], bakery: ["Bakery", "Bakkerij"], meat: ["Meat & fish", "Vlees & vis"], dairy: ["Dairy & eggs", "Zuivel & eieren"], pantry: ["Pantry", "Voorraadkast"], spices: ["Spices & sauces", "Kruiden & sauzen"], frozen: ["Frozen", "Diepvries"], drinks: ["Drinks", "Dranken"], household: ["Household & other", "Huishouden & andere"] };
const W = {
  kitchen: ["My kitchen", "Mijn keuken"], surprise: ["Surprise me", "Verras me"], another: ["Another one", "Een andere"], surprised: ["How about this one?", "Wat dacht je hiervan?"], nosurp: ["No recipe fits these filters", "Geen recept past bij deze filters"],
  start: ["Start cooking", "Begin te koken"], resume: ["Keep cooking", "Verder koken"], stopc: ["Back to the recipe", "Terug naar het recept"], restart: ["Start over", "Opnieuw beginnen"], restarted: ["Started over", "Opnieuw begonnen"], ready: ["Get everything ready", "Leg alles klaar"], tapstep: ["Tap a step to cross it off.", "Tik op een stap om hem door te strepen."], awake: ["Your screen stays on while you cook.", "Je scherm blijft aan terwijl je kookt."], asleep: ["Your screen may turn off. Set an iPhone timer too for the oven.", "Je scherm kan uitgaan. Zet voor de oven ook een timer op je iPhone."],
  timer: ["min timer", "min timer"], running: ["Timer running", "Timer loopt"], pause: ["Pause", "Pauzeer"], go: ["Go on", "Ga verder"], stop: ["Stop", "Stop"], step: ["Step", "Stap"], timeup: ["Time's up!", "De tijd is om!"], timers: ["Timers", "Timers"],
  enjoy: ["Enjoy your meal!", "Smakelijk!"], howwas: ["How was it?", "Hoe was het?"], lnote: ["Too salty? Robbe loved it?", "Te zout? Robbe vond het top?"], savelog: ["Save as made today", "Bewaar als vandaag gemaakt"], nolog: ["Finish without saving", "Afronden zonder bewaren"], stars: ["stars", "sterren"], from: ["From the kitchen of", "Uit de keuken van"],
  make: ["What can I make?", "Wat kan ik maken?"], makei: ["Tap what's in your fridge. What you always have at home counts too.", "Tik aan wat er in je koelkast zit. Wat je altijd in huis hebt, telt ook mee."], fph: ["Add an ingredient", "Voeg een ingrediënt toe"], everything: ["You have everything", "Je hebt alles"], missing: ["Still need", "Nog nodig"], addmiss: ["Put on grocery list", "Op boodschappenlijst"], nomatch: ["Tap a few ingredients to see which of your recipes fit.", "Tik enkele ingrediënten aan om te zien welke recepten passen."], noneuse: ["None of your recipes use these yet.", "Geen enkel recept gebruikt dit al."], askc: ["Want ideas from the web?", "Zin in ideeën van het internet?"], askt: ["Copy this question and paste it to Claude. Found something you like? Ask to add it here.", "Kopieer deze vraag en plak ze bij Claude. Iets lekkers gevonden? Vraag om het hier toe te voegen."], askb: ["Copy the question", "Kopieer de vraag"], askd: ["Question copied", "Vraag gekopieerd"], clearf: ["Empty the fridge", "Koelkast leegmaken"], emptied: ["Fridge emptied", "Koelkast leeggemaakt"],
  home: ["Always at home", "Altijd in huis"], homei: ["These are skipped on your grocery list. Untick what you don't keep in.", "Deze komen niet op je boodschappenlijst. Vink uit wat je niet in huis hebt."], yours: ["Added by you", "Zelf toegevoegd"], hph: ["Fish sauce, kimchi, nori...", "Vissaus, kimchi, nori..."],
  skipped: ["Already at home", "Al in huis"], skiph: ["Running low? Put it on the list.", "Bijna op? Zet het op de lijst."], puton: ["Put on list", "Op de lijst"], framed: ["Backups only work in the real app, not in this preview.", "Back-ups werken enkel in de echte app, niet in deze preview."],
  stopcook: ["Stop cooking", "Stoppen met koken"], stopped: ["Stopped cooking", "Gestopt met koken"], del: ["Delete", "Verwijder"], gone: ["deleted", "verwijderd"], swipe: ["Swipe an item to the left to delete it.", "Veeg een item naar links om het te verwijderen."],
  recipes: ["Recipes", "Recepten"], groceries: ["Groceries", "Boodschappen"], backup: ["Backup", "Back-up"],
  search: ["Search a dish or ingredient", "Zoek een gerecht of ingrediënt"], all: ["All", "Alles"], filters: ["Filters", "Filters"],
  st_all: ["All", "Alles"], st_no: ["Not tried yet", "Nog niet geprobeerd"], st_yes: ["Tried", "Geprobeerd"], st_fav: ["Favorites", "Favorieten"],
  cuisine: ["Cuisine", "Keuken"], time: ["Time", "Tijd"], main: ["Main ingredient", "Hoofdingrediënt"], any: ["Any", "Maakt niet uit"],
  t30: ["Up to 30 min", "Tot 30 min"], t60: ["Up to 1 hour", "Tot 1 uur"], t61: ["Longer than 1 hour", "Langer dan 1 uur"],
  reset: ["Clear filters", "Filters wissen"], none: ["No recipes match. Try fewer filters, or send Claude a new recipe to add.", "Geen recepten gevonden. Probeer minder filters, of stuur Claude een nieuw recept."],
  made: ["Made it today", "Vandaag gemaakt"], madeS: ["Made it", "Gemaakt"], logged: ["Saved: made today", "Bewaard: vandaag gemaakt"], already: ["Today is already in your log", "Vandaag staat al in je log"], undo: ["Undo", "Ongedaan maken"],
  notyet: ["Not tried yet", "Nog niet geprobeerd"], history: ["When you made it", "Wanneer je het maakte"], hhint: ["Give it stars, add a note, or tap a date to change it.", "Geef sterren, schrijf een notitie of tik op een datum om hem te wijzigen."], hnone: ["Nothing here yet. Tap \"Made it today\" the first time you cook this.", "Nog niets. Tik op \"Vandaag gemaakt\" als je dit voor het eerst maakt."],
  fav: ["Favorite", "Favoriet"], back: ["All recipes", "Alle recepten"], ing: ["Ingredients", "Ingrediënten"], steps: ["Steps", "Bereiding"], servew: ["Serve with", "Serveer met"], notes: ["Your notes", "Jouw notities"], nph: ["Less sugar next time?", "Volgende keer minder suiker?"], source: ["From", "Uit"],
  how: ["How much are you making?", "Hoeveel maak je?"], pieces: ["pieces", "stuks"], rolls: ["rolls", "broodjes"], pancakes: ["pancakes", "pannenkoeken"], waffles: ["waffles", "wafels"], batch: ["batch", "keer het recept"], batches: ["batches", "keer het recept"], nosteps: ["Not written down yet.", "Nog niet opgeschreven."], tocheck: ["Still to check", "Nog na te vragen"], people: ["people", "personen"], person: ["person", "persoon"], cookies: ["cookies", "koekjes"], less: ["Less", "Minder"], more: ["More", "Meer"],
  scaled: ["Only the amounts change. Check the oven time and pan size yourself.", "Enkel de hoeveelheden veranderen. Kijk zelf de oventijd en de grootte van je vorm na."],
  usnote: ["Cup amounts are close estimates. For baking, use the grams.", "Cups zijn een goede schatting. Gebruik voor gebak de grammen."],
  addg: ["Add to groceries", "Op boodschappenlijst"], updg: ["Update groceries", "Boodschappen aanpassen"], ing_on: ["On your grocery list", "Op je boodschappenlijst"], remg: ["Remove from groceries", "Van boodschappenlijst halen"], added: ["Added to groceries", "Op je boodschappenlijst gezet"], removed: ["Removed from groceries", "Van je boodschappenlijst gehaald"],
  forrec: ["Recipes on this list", "Recepten op deze lijst"], gadd: ["Add something yourself", "Zelf iets toevoegen"], gph: ["Milk, 2 eggs, paper towels...", "Melk, 2 eieren, keukenpapier..."], asnew: ["Add as a new item", "Toevoegen als nieuw item"], newin: ["Not in the list yet. Which aisle?", "Staat nog niet in de lijst. Welke afdeling?"], sugg: ["Suggestions", "Suggesties"], onlist: ["on your list", "op je lijst"], add: ["Add", "Toevoegen"], aisle: ["Aisle", "Afdeling"], auto: ["Choose for me", "Kies voor mij"],
  gempty: ["Your list is empty. Add a recipe with the basket button, or type an item above.", "Je lijst is leeg. Voeg een recept toe met het mandje, of typ hierboven iets."], share: ["Share list", "Lijst delen"], copied: ["List copied", "Lijst gekopieerd"], copyfail: ["Your browser blocked copying", "Je browser blokkeerde het kopiëren"], clear: ["Clear list", "Lijst wissen"], cleared: ["List cleared", "Lijst gewist"], left: ["left to get", "te halen"], alldone: ["You have everything", "Je hebt alles"], self: ["you", "jij"], remove: ["Remove", "Verwijderen"], itemgone: ["Item removed", "Item verwijderd"],
  bintro: ["Your tried log, favorites, notes and grocery list are saved on this device only. Make a backup now and then, or use one to move everything to another phone or laptop.", "Je log, favorieten, notities en boodschappenlijst staan alleen op dit toestel. Maak af en toe een back-up, of gebruik er een om alles naar een andere telefoon of laptop te verhuizen."],
  bsave: ["Save a backup", "Back-up bewaren"], bload: ["Restore a backup", "Back-up terugzetten"], bwarn: ["Restoring replaces what is on this device now.", "Terugzetten vervangt wat nu op dit toestel staat."], bdone: ["Backup restored", "Back-up teruggezet"], bbad: ["That file isn't a Recipe Vault backup", "Dat bestand is geen back-up van Recipe Vault"], blast: ["Last backup", "Laatste back-up"], bnever: ["No backup made yet", "Nog geen back-up gemaakt"],
  nosave: ["This browser isn't saving your changes", "Deze browser bewaart je wijzigingen niet"], fresh: ["The app has been updated", "De app is bijgewerkt"], reload: ["Refresh", "Vernieuwen"], units: ["Measurements", "Maten"], lang: ["Language", "Taal"], status: ["Status", "Status"], about: ["About this book", "Over dit boek"], close: ["Close the book", "Sluit het boek"], paint: ["Paintings", "Schilderijen"], waterc: ["and watercolors by", "en aquarellen van"], herbs: ["Fruit and herbs", "Fruit en kruiden"], linen: ["Linen cover", "Linnen kaft"], edited: ["edited", "bewerkt"], turnh: ["Swipe sideways, or use the arrow keys, to turn the page.", "Veeg opzij, of gebruik de pijltjestoetsen, om te bladeren."], fridge: ["wait", "wachten"]
};

/* ---------- saved on this device ---------- */
const KEY = "recipe-vault";
const blank = () => ({ v: 2, lang: 0, us: 0, log: {}, fav: {}, notes: {}, plan: [], own: [], done: {}, need: {}, gone: {}, swiped: 0, mine: {}, home: Object.fromEntries(BASICS_ON.map(k => [k, 1])), homeOwn: [], fridge: {}, fridgeOwn: [], cook: {}, timers: [], backup: null });
const isObj = o => o && typeof o === "object" && !Array.isArray(o);
const keyOf = k => INGREDIENTS[k] ? k : MOVED[k];
function clean(d) {
  const s = blank();
  if (!isObj(d)) return s;
  s.lang = d.lang ? 1 : 0; s.us = d.us ? 1 : 0;
  /* V1 kept plain dates. Now each entry is { d: date, r: stars, n: note }. */
  if (isObj(d.log)) for (const k in d.log) if (Array.isArray(d.log[k])) {
    const x = d.log[k].map(e => typeof e === "string" ? { d: e } : e).filter(e => isObj(e) && /^\d{4}-\d\d-\d\d$/.test(e.d)).map(e => ({ d: e.d, r: e.r >= 1 && e.r <= 5 ? Math.round(e.r) : 0, n: typeof e.n === "string" ? e.n : "" }));
    if (x.length) s.log[k] = x;
  }
  if (isObj(d.home)) { s.home = {}; for (const k in d.home) if (keyOf(k) && d.home[k]) s.home[keyOf(k)] = 1; }
  /* Deleted from the list by hand: ingredient -> the recipes whose share was deleted. */
  if (isObj(d.gone)) for (const k in d.gone) if (keyOf(k) && Array.isArray(d.gone[k])) s.gone[keyOf(k)] = d.gone[k].filter(x => typeof x === "string");
  s.swiped = d.swiped ? 1 : 0;
  if (isObj(d.mine)) for (const k in d.mine) if (AISLES[d.mine[k]]) s.mine[k] = d.mine[k];
  for (const f of ["fridge", "need"]) if (isObj(d[f])) for (const k in d[f]) if (keyOf(k) && d[f][k]) s[f][keyOf(k)] = 1;
  for (const f of ["homeOwn", "fridgeOwn"]) if (Array.isArray(d[f])) s[f] = d[f].filter(x => typeof x === "string" && x.trim());
  /* Mom's recipes were first counted per batch (v 1), now per person or piece. */
  const count = (id, n) => { const r = d.v > 1 ? 0 : RECIPES.find(r => r.id === id && r.kitchen); return +n * (r ? r.serves : 1); };
  if (isObj(d.cook)) for (const k in d.cook) { const c = d.cook[k]; if (isObj(c) && c.n > 0) s.cook[k] = { n: count(k, c.n), s: isObj(c.s) ? c.s : {}, i: isObj(c.i) ? c.i : {} }; }
  if (Array.isArray(d.timers)) s.timers = d.timers.filter(x => isObj(x) && typeof x.id === "string" && x.min > 0 && Number.isInteger(x.step) && (x.end > 0 || x.left > 0));
  if (isObj(d.fav)) for (const k in d.fav) if (d.fav[k]) s.fav[k] = 1;
  for (const f of ["notes", "done"]) if (isObj(d[f])) for (const k in d[f]) if (typeof d[f][k] === "string") s[f][k] = d[f][k];
  if (Array.isArray(d.plan)) s.plan = d.plan.filter(p => isObj(p) && typeof p.id === "string" && p.n > 0).map(p => ({ id: p.id, n: count(p.id, p.n) }));
  if (Array.isArray(d.own)) s.own = d.own.filter(o => isObj(o) && typeof o.text === "string").map((o, k) => ({ id: "m" + Date.now() + k, text: o.text, a: AISLES[o.a] ? o.a : "household", p: isObj(o.p) && keyOf(o.p.i) ? { i: keyOf(o.p.i), q: o.p.q, u: o.p.u } : Units.parse(o.text, s.lang) }));
  if (typeof d.backup === "string") s.backup = d.backup;
  return s;
}
let S = blank(), warned = false;
try { S = clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { }
const FRAMED = (() => { try { return self !== top; } catch (e) { return true; } })();
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { if (!warned) { warned = true; setTimeout(() => toast(t("nosave")), 50); } } }

/* ---------- helpers ---------- */
const L = p => p[S.lang], t = k => W[k][S.lang];
const byId = id => RECIPES.find(r => r.id === id);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const nice = s => { const [y, m, d] = s.split("-"); return new Date(y, m - 1, d).toLocaleDateString(S.lang ? "nl-BE" : S.us ? "en-US" : "en-GB", { day: "numeric", month: "short", year: "numeric" }); };
const byName = (a, b) => L(a.name).localeCompare(L(b.name));
const log = id => S.log[id] || [];
const mins = (a, b) => (b ? b + (S.lang ? " tot " : " to ") : "") + a + " min";
const timeText = r => !r.act ? "" : mins(r.act, r.actFrom) + (r.wait ? ` + ${r.wait >= 60 && r.wait % 60 === 0 ? r.wait / 60 + (S.lang ? " u" : " h") : r.wait + " min"} ${t("fridge")}` : "");
const unitName = (r, n) => r.per === "batch" ? t(n > 1 ? "batches" : "batch") : r.per ? t(r.per) : t(n === 1 ? "person" : "people");
function logText(id) {
  const x = log(id);
  if (!x.length) return t("notyet");
  return S.lang ? `${x.length}x gemaakt, laatst op ${nice(x[0].d)}` : `Made ${x.length === 1 ? "once" : x.length + " times"}, last on ${nice(x[0].d)}`;
}
const rating = id => { const x = log(id).filter(e => e.r); return x.length ? x.reduce((a, e) => a + e.r, 0) / x.length : 0; };
const star = on => `<svg class="star${on ? " on" : ""}" viewBox="0 0 24 24" aria-hidden="true">${I.star}</svg>`;
const starRow = v => `<span class="stars" role="img" aria-label="${+v.toFixed(1)} ${t("stars")}">${[1, 2, 3, 4, 5].map(k => star(k <= Math.round(v))).join("")}</span>`;
const starPick = (v, attrs) => `<span class="stars pick" role="group" aria-label="${t("howwas")}">${[1, 2, 3, 4, 5].map(k => `<button type="button" data-do="star" ${attrs} data-v="${k}" aria-pressed="${k === v}" aria-label="${k} ${t("stars")}">${star(k <= v)}</button>`).join("")}</span>`;
const atHome = k => !!INGREDIENTS[k].tap || !!S.home[k] || S.homeOwn.some(x => Units.find(x, S.lang) === k);
const I = {
  globe: '<path d="M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17M3.500 12h17M12 3.500c-5 5-5 12 0 17M12 3.500c5 5 5 12 0 17"/>', scale: '<path d="M12 4v15M8 20h8M4.500 7h15M4.500 7L2 13.500h5zM19.500 7L17 13.500h5z"/>', search: '<path d="M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13M15.300 15.300L20.500 20.500"/>', sift: '<path d="M4 7h16M7 12h10M10 17h4"/>',
  star: '<path d="M12 3.200l2.700 5.700 6.100.8-4.500 4.300 1.200 6.200L12 17.100l-5.500 3.100 1.200-6.200L3.200 9.700l6.100-.8z"/>', dice: '<path d="M5 5h14v14H5zM9 9h.01M15 15h.01M12 12h.01M15 9h.01M9 15h.01"/>', pot: '<path d="M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2.500 12H5M19 12h2.500M4 7h16M12 7V4.500"/>', clock: '<circle cx="12" cy="13" r="7.500"/><path d="M12 9v4l2.500 2M10 2.500h4"/>',
  basket: '<path d="M4 10h16l-1.6 9.2a1 1 0 0 1-1 .8H6.6a1 1 0 0 1-1-.8zM8 10l4-6 4 6"/>', check: '<path d="M5 12.5l4.5 4.5L19 7"/>', heart: '<path d="M12 20S4 15 4 9.3A4.2 4.2 0 0 1 12 7.500 4.200 4.200 0 0 1 20 9.300C20 15 12 20 12 20z"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', back: '<path d="M14.500 5l-7 7 7 7"/>', book: '<path d="M12 6.500C10 5 7 4.500 4 4.500v14c3 0 6 .5 8 2 2-1.500 5-2 8-2v-14c-3 0-6 .5-8 2zM12 6.500v14"/>', safe: '<path d="M5 4h14v15H5zM8 19v2M16 19v2"/><circle cx="12" cy="11.500" r="3.200"/>'
};
const icon = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;

let undoFn = null, toastT;
function toast(msg, undo, label, ms) {
  undoFn = undo || null;
  $("#toast").innerHTML = `<div><span>${esc(msg)}</span>${undo ? `<button type="button" data-do="undo">${esc(label || t("undo"))}</button>` : ""}</div>`;
  clearTimeout(toastT);
  if (label && !ms) return;
  toastT = setTimeout(() => { $("#toast").innerHTML = ""; }, ms || (undo ? 7000 : 3500));
}

/* ---------- actions ---------- */
function madeIt(id) {
  const d = today(), before = log(id);
  if (before.some(e => e.d === d)) return toast(t("already"));
  S.log[id] = [{ d, r: 0, n: "" }, ...before].sort((a, b) => b.d.localeCompare(a.d)); save(); render(true);
  toast(t("logged"), () => { S.log[id] = before; if (!before.length) delete S.log[id]; });
}
function surprise() {
  const all = RECIPES.filter(matches), list = all.filter(r => "#r-" + r.id !== location.hash), from = list.length ? list : all;
  if (!all.length) return toast(t("nosurp"));
  location.hash = "r-" + from[Math.floor(Math.random() * from.length)].id;
  setTimeout(() => toast(t("surprised"), surprise, t("another"), 9000), 60);
}
function setPlan(id, n) {
  const before = JSON.stringify(S.plan), p = S.plan.find(x => x.id === id);
  if (!n) { S.plan = S.plan.filter(x => x.id !== id); for (const k in S.gone) { S.gone[k] = S.gone[k].filter(x => x !== id); if (!S.gone[k].length) delete S.gone[k]; } } else if (p) p.n = n; else S.plan.push({ id, n });
  save(); render(true);
  return before;
}
function guessAisle(s) {
  if (S.mine[s.toLowerCase()]) return S.mine[s.toLowerCase()];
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
  if (F.time && !r.act) return false;
  if (F.time === "30" && total(r) > 30 || F.time === "60" && total(r) > 60 || F.time === "61" && total(r) <= 60) return false;
  if (!q) return true;
  const hay = (r.name.join(" ") + " " + r.ing.filter(x => x.i).map(x => INGREDIENTS[x.i].n.join(" ")).join(" ")).toLowerCase().replace(/\|/g, " ");
  return q.split(/\s+/).every(w => hay.includes(w));
}
function pick(id, label, map, used, cur) {
  return `<label>${label}<select data-f="${id}"><option value="">${t("any")}</option>${used.map(k => `<option value="${k}"${k === cur ? " selected" : ""}>${esc(L(map[k]))}</option>`).join("")}</select></label>`;
}
const used = f => [...new Set(RECIPES.map(r => r[f]))].sort();
const countText = n => S.lang ? `${n} ${n === 1 ? "recept" : "recepten"}` : `${n} ${n === 1 ? "recipe" : "recipes"}`;
function row(r) {
  const v = rating(r.id), fav = S.fav[r.id], n = log(r.id).length;
  const sub = fav || n ? `<span class="tried">${fav ? `${icon("heart")}<span class="sr">${t("fav")}. </span>` : ""}${n ? logText(r.id) : ""}${v ? starRow(v) : ""}</span>` : "";
  return `<a href="#r-${r.id}" class="row"><b>${esc(L(r.name))}</b>${r.act ? `<i></i><small>${timeText(r)}</small>` : ""}${sub}</a>`;
}
const index = list => Object.keys(CATS).map(c => { const x = list.filter(r => r.cat === c).sort(byName); return x.length ? `<section><h2>${esc(L(CATS[c]))}</h2>${x.map(row).join("")}</section>` : ""; }).join("") || `<div class="empty"><p>${t("none")}</p><button type="button" class="alt" data-do="reset">${t("reset")}</button></div>`;
/* While typing only the list changes, so the search box keeps its cursor. */
function cards() { const list = RECIPES.filter(matches); $("#count").textContent = countText(list.length); $("#cards").innerHTML = index(list); }

/* A page of the book: left and right side by side on a wide screen, under each other on a phone. */
const spread = (cls, l, r) => `<main class="book ${cls}" id="view" tabindex="-1"><div class="page left">${l}</div><div class="page">${r}</div></main>`;
const choose = (k, ic, list, now) => `<span class="seg" role="group" aria-label="${t(k)}">${icon(ic)}${list.map(([x, l], i) => `<button type="button" data-${k === "lang" ? "lang" : "us"}="${i}"${l ? ` lang="${l}"` : ""} aria-pressed="${now === i}">${x}</button>`).join("<s>/</s>")}</span>`;
const unitPick = () => choose("units", "scale", [[S.lang ? "gram" : "grams"], ["cups"]], S.us);
const TABS = [["recipes", "book"], ["groceries", "basket"], ["kitchen", "pot"], ["backup", "safe"]];
function links(v) {
  const n = groceryRows().filter(e => !e.done && !e.skip).length;
  return TABS.map(([k, ic]) => `<a href="#${k}"${k === v ? ' aria-current="page"' : ""}>${icon(ic)}<span>${t(k)}</span>${k === "groceries" && n ? `<i>${n}</i>` : ""}</a>`).join("");
}
const head = v => `<header class="top"><a class="brand" href="#recipes">Recipe Vault</a><nav aria-label="Recipe Vault">${links(v)}</nav><div class="switches">${choose("lang", "globe", [["English", "en"], ["Nederlands", "nl"]], S.lang)}${unitPick()}</div></header>`;

function home() {
  const extra = [F.cuisine, F.time, F.main, F.st !== "all"].filter(Boolean).length, list = RECIPES.filter(matches);
  const times = { 30: W.t30, 60: W.t60, 61: W.t61 }, cats = Object.keys(CATS).filter(c => RECIPES.some(r => r.cat === c));
  const cooking = Object.keys(S.cook).map(byId).filter(Boolean);
  return spread("hm", `<div class="cover"><button type="button" class="arch" data-do="cover" aria-label="${t("close")}" title="${t("close")}"><img src="img/sea.webp" alt="" width="950" height="1320"><img class="sprig" src="img/s1.webp" alt="" width="760" height="857"></button><h1>Recipe Vault</h1><p id="count" aria-live="polite">${countText(list.length)}</p></div>
  <div class="find"><label class="sb">${icon("search")}<input type="search" id="q" value="${esc(F.q)}" placeholder="${t("search")}" aria-label="${t("search")}" autocomplete="off" enterkeyhint="search"></label>
  <div class="cats" role="group" aria-label="${S.lang ? "Categorieën" : "Categories"}">${seg([["", t("all")], ...cats.map(c => [c, esc(L(CATS[c]))])], F.cat, "cat")}</div>
  <div class="opts"><button type="button" class="quiet" data-do="surprise">${icon("dice")}${t("surprise")}</button><button type="button" class="quiet" data-do="filters" aria-expanded="${filtersOpen}" aria-controls="more">${icon("sift")}${t("filters")}${extra ? ` (${extra})` : ""}</button></div>
  <div id="more" class="more"${filtersOpen ? "" : " hidden"}><div class="cats" role="group" aria-label="${t("status")}">${seg([["all", t("st_all")], ["no", t("st_no")], ["yes", t("st_yes")], ["fav", t("st_fav")]], F.st, "st")}</div>${pick("cuisine", t("cuisine"), CUISINES, used("cuisine"), F.cuisine)}${pick("time", t("time"), times, ["30", "60", "61"], F.time)}${pick("main", t("main"), MAINS, used("main"), F.main)}</div></div>`,
  `${head("recipes")}<div class="home">${cooking.map(r => `<div class="resume"><a href="#cook-${r.id}">${icon("pot")}<span><b>${t("resume")}</b>${esc(L(r.name))}</span></a><button type="button" class="sq" data-do="stopcook" data-id="${r.id}" aria-label="${t("stopcook")}: ${esc(L(r.name))}" title="${t("stopcook")}">${icon("x")}</button></div>`).join("")}<div id="cards">${index(list)}</div></div>${foot("recipes", 1)}`);
}

/* The order of the pages, and the links at the bottom of each one. */
const pages = () => ["recipes", ...Object.keys(CATS).flatMap(c => RECIPES.filter(r => r.cat === c).sort(byName).map(r => "r-" + r.id)), "groceries", "kitchen", "backup"];
const beside = (k, d) => { const p = pages(), i = p.indexOf(k); return i < 0 ? undefined : p[i + d]; };
function foot(k, d) {
  const n = beside(k, d); if (!n) return "";
  const name = esc(n.startsWith("r-") ? L(byId(n.slice(2)).name) : t(n));
  return `<a href="#${n}" class="pf ${d < 0 ? "prev" : "next"}">${d < 0 ? icon("back") + name : name + icon("back")}</a>`;
}

/* ---------- one recipe ---------- */
/* The painting on top (img/b-*.webp) and the fruit or herb on it, per category. A recipe can have its own with art: [painting, fruit]. */
const ART = { breakfast: ["beach", "pomegranate"], starters: ["sails", "rosemary"], salads: ["tower", "s2"], mains: ["sea", "olivebranch"], sides: ["tower", "rosemary"], desserts: ["amalfi", "s1"], drinks: ["beach", "s3"] };
let N = {};
const amount = r => N[r.id] || (S.plan.find(p => p.id === r.id) || {}).n || r.serves;
function ingList(r) {
  const f = amount(r) / r.serves;
  return `<ul class="ings">${r.ing.map(x => {
    if (x.g) return `<li class="grp">${esc(L(x.g))}</li>`;
    const q = Units.scale(x.q, x.u, f), s = Units.show(q, x.u, INGREDIENTS[x.i], S.us, S.lang);
    return `<li><span class="am">${s.main}${s.sub ? `<i>${s.sub}</i>` : ""}</span><span>${esc(Units.name(x.i, S.lang, q, x.u))}${x.x ? `<i>${esc(L(x.x))}</i>` : ""}</span></li>`;
  }).join("")}</ul>`;
}
function recipe(r) {
  const n = amount(r), plan = S.plan.find(p => p.id === r.id), f = n / r.serves, fs = [[.5, "½x"], [1, "1x"], [2, "2x"], [3, "3x"]], k = "r-" + r.id, h = log(r.id);
  const cart = !plan ? `data-do="toplan" data-id="${r.id}">${icon("basket")}${t("addg")}` : plan.n !== n ? `data-do="toplan" data-id="${r.id}">${icon("basket")}${t("updg")}` : `data-do="cart" data-id="${r.id}" aria-pressed="true" title="${t("remg")}">${icon("check")}${t("ing_on")}`;
  return spread("rec", `<div class="band" style="background-image:url(img/b-${(r.art || ART[r.cat])[0]}.webp)"></div><img class="fruit" src="img/${(r.art || ART[r.cat])[1]}.webp" alt=""><a class="bk" href="#recipes">${icon("back")}${t("back")}</a>
  <div class="ttl"><h1>${esc(L(r.name))}</h1><p>${r.act ? timeText(r) + "<br>" : ""}${esc(L(CATS[r.cat]))}${r.cuisine === "other" ? "" : ", " + esc(L(CUISINES[r.cuisine]))}<br>${r.kitchen ? `${t("from")} ${esc(L(r.kitchen))}<br>` : ""}${logText(r.id)} ${rating(r.id) ? starRow(rating(r.id)) : ""}</p></div>
  <section class="in"><h2>${t("ing")}</h2>
    <div class="tools"><div class="count" role="group" aria-label="${t("how")}"><button type="button" class="sq" data-do="less" data-id="${r.id}" aria-label="${t("less")}">−</button><input type="number" inputmode="numeric" min="1" max="200" id="n" data-id="${r.id}" value="${n}" aria-label="${t("how")}"><span>${unitName(r, n)}</span><button type="button" class="sq" data-do="plus" data-id="${r.id}" aria-label="${t("more")}">+</button></div>
    <div class="cats mult" role="group" aria-label="${t("how")}">${fs.map(([x, l]) => `<button type="button" data-do="mult" data-id="${r.id}" data-v="${x}" aria-pressed="${Math.abs(f - x) < .001}">${l}</button>`).join("")}</div>${unitPick()}</div>
    ${Math.abs(f - 1) > .001 ? `<p class="hint">${t("scaled")}</p>` : ""}
    ${ingList(r)}${S.us ? `<p class="hint">${t("usnote")}</p>` : ""}</section>${foot(k, -1)}`,
  `<div class="acts">${r.steps.length ? `<button type="button" class="go" data-do="cook" data-id="${r.id}">${icon("pot")}${t(S.cook[r.id] ? "resume" : "start")}</button>` : ""}<button type="button" class="alt" ${cart}</button><button type="button" class="alt" data-do="made" data-id="${r.id}">${icon("check")}${t("made")}</button><button type="button" class="alt" data-do="fav" data-id="${r.id}" aria-pressed="${!!S.fav[r.id]}">${icon("heart")}${t("fav")}</button></div>
  <section class="st"><h2>${t("steps")}</h2>${r.steps.length ? `<ol>${r.steps.map(s => `<li>${esc(Units.text(L(s), S.us))}</li>`).join("")}</ol>` : `<p>${t("nosteps")}</p>`}
    ${r.serve ? `<h3>${t("servew")}</h3><p>${esc(L(r.serve))}</p>` : ""}${r.tip ? `<p class="note">${esc(L(r.tip))}</p>` : ""}${r.ask ? `<div class="check"><h3>${t("tocheck")}</h3><ul>${r.ask.map(x => `<li>${esc(L(x))}</li>`).join("")}</ul></div>` : ""}</section>
  <section class="mine"><h2>${t("notes")}</h2><textarea id="note" class="hand" data-id="${r.id}" rows="3" placeholder="${t("nph")}" aria-label="${t("notes")}">${esc(S.notes[r.id] || "")}</textarea>
    <h2>${t("history")}</h2>${h.length ? `<p class="hint">${t("hhint")}</p><ul class="hist">${h.map((e, k) => `<li><input type="date" max="${today()}" value="${e.d}" data-id="${r.id}" data-k="${k}" aria-label="${nice(e.d)}">${starPick(e.r, `data-id="${r.id}" data-k="${k}"`)}<input type="text" class="hand" maxlength="200" data-ln="${k}" data-id="${r.id}" value="${esc(e.n)}" placeholder="${t("lnote")}" aria-label="${t("notes")}: ${nice(e.d)}"><button type="button" class="sq" data-do="unlog" data-id="${r.id}" data-k="${k}" aria-label="${t("remove")}: ${nice(e.d)}">${icon("x")}</button></li>`).join("")}</ul>` : `<p class="hint">${t("hnone")}</p>`}
    <p class="src">${t("source")}: ${r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(L(r.src))}</a>` : esc(L(r.src))}</p></section>${foot(k, 1)}`);
}

/* ---------- cooking ---------- */
let fin = { r: 0, n: "" }, wake = null;
function cook(r) {
  const c = S.cook[r.id] || { n: amount(r), s: {}, i: {} }, f = c.n / r.serves, now = r.steps.findIndex((_, k) => !c.s[k]), done = Object.keys(c.s).length;
  const item = (x, k) => {
    const q = Units.scale(x.q, x.u, f), a = Units.show(q, x.u, INGREDIENTS[x.i], S.us, S.lang);
    return `<li class="${c.i[k] ? "done" : ""}"><label><input type="checkbox" data-ci="${k}" data-id="${r.id}"${c.i[k] ? " checked" : ""}><span class="am">${a.main || ""}</span><span>${esc(Units.name(x.i, S.lang, q, x.u))}${x.x ? `<i>${esc(L(x.x))}</i>` : ""}</span></label></li>`;
  };
  const step = (s, k) => {
    const on = S.timers.some(x => x.id === r.id && x.step === k);
    return `<li class="${c.s[k] ? "done" : k === now ? "now" : ""}"><button type="button" class="sbx" data-do="stepdone" data-id="${r.id}" data-k="${k}" aria-pressed="${!!c.s[k]}"><i>${k + 1}.</i><span><mark>${esc(Units.text(L(s), S.us))}</mark></span></button>${s[2] && !c.s[k] ? (on ? `<p class="trun">${icon("clock")}${t("running")}</p>` : `<button type="button" class="alt tb" data-do="timer" data-id="${r.id}" data-k="${k}">${icon("clock")}${s[2].min} ${t("timer")}</button>`) : ""}</li>`;
  };
  return spread("cook", `<a class="bk" href="#r-${r.id}">${icon("back")}${t("stopc")}</a>
  <h1>${esc(L(r.name))}</h1><p class="facts">${+c.n.toFixed(1)} ${unitName(r, c.n)}</p>${Math.abs(f - 1) > .001 ? `<p class="hint">${t("scaled")}</p>` : ""}
  <details class="mise"${done && phone.matches ? "" : " open"}><summary>${t("ready")}</summary><ul class="ings">${r.ing.filter(x => x.i).map(item).join("")}</ul></details>`,
  `<h2>${t("steps")}</h2><p class="hint">${t("tapstep")} <span id="wake">${t(wake ? "awake" : "asleep")}</span></p>
  <ol class="do">${r.steps.map(step).join("")}</ol>
  ${now < 0 ? `<div class="fin"><h2>${t("enjoy")}</h2><p>${t("howwas")}</p>${starPick(fin.r, 'data-fin="1"')}<input type="text" id="finn" class="hand" maxlength="200" value="${esc(fin.n)}" placeholder="${t("lnote")}" aria-label="${t("notes")}"><div class="acts"><button type="button" class="go" data-do="finlog" data-id="${r.id}">${icon("check")}${t("savelog")}</button><button type="button" class="plain" data-do="finno" data-id="${r.id}">${t("nolog")}</button></div></div>` : ""}
  ${now >= 0 ? `<div class="acts quit">${done ? `<button type="button" class="plain" data-do="restart" data-id="${r.id}">${t("restart")}</button>` : ""}<button type="button" class="plain" data-do="stopcook" data-id="${r.id}">${t("stopcook")}</button></div>` : ""}`);
}
const sayWake = () => { if ($("#wake")) $("#wake").textContent = t(wake ? "awake" : "asleep"); };
async function stayAwake(on) {
  try {
    if (on && !wake && navigator.wakeLock && !document.hidden) {
      wake = await navigator.wakeLock.request("screen");
      wake.addEventListener("release", () => { wake = null; sayWake(); });
      if (document.body.dataset.view !== "cook") return stayAwake(false);
    } else if (!on && wake) { const w = wake; wake = null; await w.release(); }
  } catch (e) { wake = null; }
  sayWake();
}

/* Timers keep their end time, so they stay right when the phone sleeps. They can only ring while the app is open. */
let AC = null, beepAt = 0, dockKey = "";
function sound() { try { if (navigator.audioSession) navigator.audioSession.type = "playback"; AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); } catch (e) { } }
function beep() {
  if (!AC || AC.state !== "running") return;
  [784, 988, 1175].forEach((hz, k) => {
    const o = AC.createOscillator(), g = AC.createGain(), at = AC.currentTime + k * .22;
    o.type = "triangle"; o.frequency.value = hz;
    g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(.5, at + .02); g.gain.exponentialRampToValueAtTime(.001, at + .5);
    o.connect(g).connect(AC.destination); o.start(at); o.stop(at + .55);
  });
}
const leftOf = x => x.left > 0 ? x.left : x.end - Date.now();
const clock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return (h ? h + ":" + String(m).padStart(2, "0") : m) + ":" + String(s % 60).padStart(2, "0"); };
function dock(force) {
  const list = S.timers.filter(x => byId(x.id)), key = JSON.stringify([S.lang, list.map(x => [x.id, x.step, x.left > 0, leftOf(x) <= 0])]);
  if (force || key !== dockKey) {
    dockKey = key;
    $("#dock").setAttribute("aria-label", t("timers"));
    document.body.classList.toggle("timing", !!list.length);
    $("#dock").innerHTML = list.map(x => {
      const r = byId(x.id), up = leftOf(x) <= 0, a = `data-id="${x.id}" data-k="${x.step}"`, ex = ((r.steps[x.step] || [])[2] || {}).extra || 5;
      return `<div class="tm${up ? " up" : ""}"><a href="#cook-${r.id}"><b data-t="${x.id}-${x.step}">${up ? t("timeup") : clock(leftOf(x))}</b><span>${t("step")} ${x.step + 1}, ${esc(L(r.name))}</span></a>${up ? `<button type="button" data-do="tmore" ${a} data-v="${ex}">+${ex} min</button>` : `<button type="button" data-do="tpause" ${a}>${t(x.left > 0 ? "go" : "pause")}</button>`}<button type="button" data-do="tstop" ${a}>${t("stop")}</button></div>`;
    }).join("");
    const said = list.filter(x => leftOf(x) <= 0).map(x => `${t("timeup")} ${t("step")} ${x.step + 1}, ${L(byId(x.id).name)}`).join(". ");
    if ($("#alarm").textContent !== said) $("#alarm").textContent = said;
  }
  for (const x of list) if (leftOf(x) > 0) { const b = $(`[data-t="${x.id}-${x.step}"]`); if (b) b.textContent = clock(leftOf(x)); }
  if (list.some(x => leftOf(x) <= 0 && leftOf(x) > -120000) && Date.now() - beepAt > 1900) { beepAt = Date.now(); beep(); if (navigator.vibrate) navigator.vibrate([200, 100, 200]); }
}
setInterval(() => { if (S.timers.length) dock(); }, 250);

/* ---------- typing with suggestions ---------- */
const plural = k => Units.name(k, S.lang, 2, "pc");
const combo = (id, ph, v) => `<span class="cb"><input id="${id}" type="text" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${id}-l" maxlength="80" autocomplete="off" autocorrect="off" spellcheck="false" value="${esc(v)}" placeholder="${t(ph)}" aria-label="${t(ph)}" enterkeyhint="done"><ul id="${id}-l" role="listbox" aria-label="${t("sugg")}" hidden></ul></span>`;
const amountText = p => p.q ? Units.show(p.q, p.u, {}, 0, S.lang).main : "";
function offer(inp) {
  const box = $("#" + inp.id + "-l"), g = inp.id === "gi", p = g ? Units.split(inp.value) : { rest: inp.value.trim() }, low = Units.plain(p.rest);
  const mine = g && low ? Object.keys(S.mine).filter(x => !Units.find(x, S.lang) && Units.plain(x).split(" ").some(w => w.startsWith(low)) || Units.plain(x) === low).slice(0, 3) : [];
  const keys = low ? Units.suggest(p.rest, S.lang, 7 - mine.length) : [], exact = Units.find(p.rest, S.lang) || mine.some(x => Units.plain(x) === low);
  const on = g ? new Set(groceryRows().filter(e => !e.skip).map(e => e.key)) : new Set();
  const row = (attrs, name, q, side) => `<li role="option" id="${inp.id}-${n++}" aria-selected="false" ${attrs}><span>${esc(name)}${q ? ` <b>${esc(q)}</b>` : ""}</span><small>${esc(side)}</small></li>`;
  let n = 0;
  box.innerHTML = mine.map(x => row(`data-own="${esc(x)}"`, x, amountText(p), L(AISLES[S.mine[x]]))).join("") + keys.map(k => row(`data-pick="${k}"`, plural(k), amountText(p), on.has(k) ? t("onlist") : L(AISLES[INGREDIENTS[k].a]))).join("") + (low && !exact ? row('data-new="1"', p.rest, amountText(p), t("asnew")) : "");
  box.hidden = !n; inp.setAttribute("aria-expanded", !!n); inp.removeAttribute("aria-activedescendant");
  if (g) $("#gnew").hidden = !low || !!exact || keys.length > 0 && !gAisle;
}
function shut() { $$("[role=listbox]").forEach(b => { b.hidden = true; }); $$("[role=combobox]").forEach(i => { i.setAttribute("aria-expanded", "false"); i.removeAttribute("aria-activedescendant"); }); }
/* li: the suggestion that was picked, or nothing when Add or Enter was used. */
function take(inp, li) {
  const id = inp.id, v = inp.value.trim(), d = li ? li.dataset : {};
  if (!v) return inp.focus();
  if (id === "gi") {
    const b4 = own(), p = Units.split(v), i = d.pick || (d.own || d.new ? null : Units.find(p.rest, S.lang));
    if (i) S.own.push({ id: "m" + Date.now(), text: plural(i), a: INGREDIENTS[i].a, p: { i, q: p.q, u: p.u } });
    else {
      const name = d.own || p.rest || v, a = d.own ? S.mine[d.own] : gAisle || guessAisle(name), q = amountText(p);
      S.mine[name.toLowerCase()] = a;
      S.own.push({ id: "m" + Date.now(), text: name + (q ? ` (${q})` : ""), a, p: null });
    }
    gAisle = gText = ""; save(); render(); toast(`${i ? plural(i) : d.own || p.rest}: ${t("added").toLowerCase()}`, restore(b4));
  } else {
    const i = d.pick || (d.new ? null : Units.find(v, S.lang)), set = id === "fi" ? "fridge" : "home", list = set + "Own";
    if (i) S[set][i] = 1; else if (!S[list].includes(v)) S[list].push(v);
    save(); inp.value = ""; render(true);
  }
  const n = document.getElementById(id); n.value = ""; n.focus({ preventScroll: true });
}

/* ---------- my kitchen ---------- */
const needs = r => [...new Set(r.ing.filter(x => x.i).map(x => x.i))].filter(k => !atHome(k));
function fridgeList() {
  const used = RECIPES.flatMap(r => r.ing.filter(x => x.i).map(x => x.i));
  const keys = [...new Set([...used, ...Object.keys(S.fridge)])].filter(k => !atHome(k)).sort((a, b) => plural(a).localeCompare(plural(b)));
  return keys.map(k => `<button type="button" data-do="fridge" data-key="${k}" aria-pressed="${!!S.fridge[k]}">${esc(plural(k))}</button>`).join("") + S.fridgeOwn.map((x, k) => `<button type="button" data-do="fown" data-k="${k}" aria-pressed="true" aria-label="${t("remove")}: ${esc(x)}">${esc(x)}</button>`).join("");
}
function kitchen() {
  const got = Object.keys(S.fridge).length || S.fridgeOwn.length, extra = Object.keys(S.home).filter(k => !BASICS.some(b => b.i.includes(k)));
  const fits = RECIPES.map(r => { const n = needs(r), m = n.filter(k => !S.fridge[k]); return { r, m, have: n.length - m.length }; }).filter(x => x.have || !x.m.length).sort((a, b) => a.m.length - b.m.length || b.have - a.have);
  const box = k => `<li><label><input type="checkbox" data-hk="${k}"${S.home[k] ? " checked" : ""}><span>${esc(plural(k))}</span></label></li>`;
  const fit = x => `<li class="${x.m.length ? "" : "all"}"><a href="#r-${x.r.id}">${esc(L(x.r.name))}</a><p>${x.m.length ? `${t("missing")}: ${x.m.map(k => esc(plural(k))).join(", ")}` : t("everything")}</p>${x.m.length ? `<button type="button" class="quiet" data-do="addmiss" data-id="${x.r.id}">${icon("basket")}${t("addmiss")}</button>` : ""}</li>`;
  return spread("kit", `${head("kitchen")}<h1>${t("kitchen")}</h1><section class="mk"><h2>${t("make")}</h2><p>${t("makei")}</p>
  <form id="fform" class="line">${combo("fi", "fph", "")}<button class="alt">${t("add")}</button></form>
  <div class="chips">${fridgeList()}</div>${got ? `<button type="button" class="plain" data-do="clearf">${t("clearf")}</button>` : `<p class="hint">${t("nomatch")}</p>`}
  ${got ? (fits.length ? `<ul class="fits">${fits.map(fit).join("")}</ul>` : `<p class="hint">${t("noneuse")}</p>`) + `<div class="ask"><h3>${t("askc")}</h3><p>${t("askt")}</p><button type="button" class="alt" data-do="ask">${t("askb")}</button></div>` : ""}
  </section>${foot("kitchen", -1)}`, `<section class="athome"><h2>${t("home")}</h2><p>${t("homei")}</p>
  ${BASICS.map(b => `<h3>${esc(L(b.g))}</h3><ul>${b.i.map(box).join("")}</ul>`).join("")}
  <h3>${t("yours")}</h3><ul>${extra.map(box).join("")}${S.homeOwn.map((x, k) => `<li><label><input type="checkbox" data-ho="${k}" checked><span>${esc(x)}</span></label></li>`).join("")}</ul>
  <form id="hform" class="line">${combo("hi", "hph", "")}<button class="alt">${t("add")}</button></form></section>${foot("kitchen", 1)}`);
}
function question() {
  const have = [...Object.keys(S.fridge).map(plural), ...S.fridgeOwn].join(", "), base = [...Object.keys(S.home).map(plural), ...S.homeOwn].join(", ");
  return S.lang ? `Zoek online 3 recepten die ik kan maken met: ${have}. Dit heb ik altijd in huis: ${base}. Zeg per recept wat ik nog moet kopen en geef de link.` : `Search the web for 3 recipes I can make with: ${have}. I always have these at home: ${base}. For each recipe, tell me what I still need to buy and give me the link.`;
}
async function copy(text, msg) { try { await navigator.clipboard.writeText(text); toast(t(msg)); } catch (e) { toast(t("copyfail")); } }

/* ---------- groceries ---------- */
function groceryRows() {
  const rows = [];
  for (const p of S.plan) { const r = byId(p.id); if (r) for (const x of r.ing) if (x.i && !INGREDIENTS[x.i].tap && !(S.gone[x.i] || []).includes(r.id)) rows.push({ i: x.i, q: Units.scale(x.q, x.u, p.n / r.serves), u: x.u, from: r.id }); }
  for (const o of S.own) if (o.p) rows.push({ ...o.p, from: "own" });
  const out = [...Units.total(rows).values()].map(e => {
    const pc = e.n.pc ? Math.ceil(e.n.pc - 1e-6) : 0, many = pc || (e.vague.size && !e.g && !e.ml && !Object.keys(e.n).length ? 1 : 2);
    return { key: e.i, a: INGREDIENTS[e.i].a, name: Units.name(e.i, S.lang, many, "pc"), qty: Units.showTotal(e, S.us, S.lang), sig: Units.showTotal(e, 0, 0) || "-", from: [...e.from], own: e.from.has("own") };
  });
  for (const o of S.own) if (!o.p) out.push({ key: o.id, a: o.a, name: o.text, qty: "", sig: "-", from: ["own"], own: true });
  for (const e of out) { e.done = S.done[e.key] === e.sig; e.skip = !e.own && !S.need[e.key] && atHome(e.key); }
  return out;
}
let gAisle = "", gText = "";
function groceries() {
  const every = groceryRows(), rows = every.filter(e => !e.skip), skip = every.filter(e => e.skip).sort((a, b) => a.name.localeCompare(b.name)), left = rows.filter(e => !e.done).length, plan = S.plan.filter(p => byId(p.id));
  const who = e => e.from.map(f => f === "own" ? t("self") : L(byId(f).name)).join(", ");
  const list = Object.keys(AISLES).map(a => {
    const x = rows.filter(e => e.a === a).sort((p, q) => p.done - q.done || p.name.localeCompare(q.name));
    return x.length ? `<section><h2>${esc(L(AISLES[a]))}</h2><ul>${x.map(e => `<li class="sw${e.done ? " done" : ""}"><label><input type="checkbox" data-key="${esc(e.key)}" data-sig="${esc(e.sig)}"${e.done ? " checked" : ""}><span><b>${esc(e.name)}</b>${plan.length ? `<small>${esc(who(e))}</small>` : ""}</span>${e.qty ? `<em>${esc(e.qty)}</em>` : ""}</label><button type="button" class="del" data-do="drop" data-key="${esc(e.key)}" data-name="${esc(e.name)}" aria-label="${t("del")}: ${esc(e.name)}">${icon("x")}<span>${t("del")}</span></button></li>`).join("")}</ul></section>` : "";
  }).join("");
  return spread("list", `${head("groceries")}<div class="lh"><h1>${t("groceries")}</h1>${rows.length ? `<p>${left ? `${left} ${t("left")}` : t("alldone")}</p>` : ""}</div>
  <form id="gform"><label for="gi">${t("gadd")}</label><div class="line">${combo("gi", "gph", gText)}<button class="go">${t("add")}</button></div>
  <label id="gnew" hidden>${t("newin")}<select id="ga"><option value="">${t("auto")}</option>${Object.keys(AISLES).map(a => `<option value="${a}"${a === gAisle ? " selected" : ""}>${esc(L(AISLES[a]))}</option>`).join("")}</select></label></form>
  ${plan.length ? `<div class="pl"><h2>${t("forrec")}</h2><ul class="plan">${plan.map(p => { const r = byId(p.id); return `<li><a href="#r-${r.id}">${esc(L(r.name))}</a><div class="step"><button type="button" class="sq" data-do="pless" data-id="${r.id}" aria-label="${t("less")}: ${esc(L(r.name))}">−</button><b>${p.n}</b><button type="button" class="sq" data-do="pplus" data-id="${r.id}" aria-label="${t("more")}: ${esc(L(r.name))}">+</button><span>${unitName(r, p.n)}</span></div><button type="button" class="sq plain" data-do="cart" data-id="${r.id}" aria-label="${t("remg")}: ${esc(L(r.name))}">${icon("x")}</button></li>`; }).join("")}</ul></div>` : ""}
  ${skip.length ? `<details class="skip"><summary>${t("skipped")} (${skip.length})</summary><p>${t("skiph")}</p><ul>${skip.map(e => `<li><span>${esc(e.name)}${e.qty ? ` <small>${esc(e.qty)}</small>` : ""}</span><button type="button" class="quiet" data-do="need" data-key="${esc(e.key)}">${t("puton")}</button></li>`).join("")}</ul></details>` : ""}${foot("groceries", -1)}`,
  `<div class="buy">${rows.length ? `<div class="acts"><button type="button" class="quiet" data-do="share">${t("share")}</button><button type="button" class="quiet" data-do="clear">${t("clear")}</button></div>${S.swiped ? "" : `<p class="hint swipe">${t("swipe")}</p>`}<div class="aisles">${list}</div>` : plan.length ? "" : `<p class="empty">${t("gempty")}</p>`}</div>${foot("groceries", 1)}`);
}
function shareText() {
  const rows = groceryRows().filter(e => !e.done && !e.skip);
  return t("groceries") + "\n" + Object.keys(AISLES).map(a => { const x = rows.filter(e => e.a === a); return x.length ? "\n" + L(AISLES[a]) + "\n" + x.map(e => `- ${e.name}${e.qty ? ` (${e.qty})` : ""}`).join("\n") + "\n" : ""; }).join("");
}
function backup() {
  const a = (u, x) => `<a href="${u}" target="_blank" rel="noopener">${x}</a>`, by = a("https://creativecommons.org/licenses/by/2.0/", "CC BY 2.0");
  return spread("safe", `${head("backup")}<h1>${t("backup")}</h1><p>${t("bintro")}</p>${FRAMED ? `<p class="hint">${t("framed")}</p>` : ""}<p class="hint">${S.backup ? `${t("blast")}: ${nice(S.backup)}` : t("bnever")}</p><div class="acts"><button type="button" class="go" data-do="bsave">${t("bsave")}</button><button type="button" class="alt" data-do="bload">${t("bload")}</button></div><p class="hint">${t("bwarn")}</p><input type="file" id="bfile" accept=".json,application/json" hidden>${foot("backup", -1)}`,
  `<section class="about"><h2>${t("about")}</h2><p>${t("turnh")}</p><p class="hint">${t("paint")}: ${a("https://americanart.si.edu", "Smithsonian American Art Museum")}, CC0. William de Leftwich Dodge, Italy, The Mediterranean (1932), ${t("waterc")} Cass Gilbert (1898, 1933).<br>${t("herbs")}: ${a("https://www.biodiversitylibrary.org", "Köhler's Medizinal-Pflanzen")} (1887)<br>${t("linen")}: ${a("https://www.flickr.com/photos/27668445@N03/3191145617", "Caleb")} (${by}, ${t("edited")})</p></section>`);
}

/* ---------- drawing the page ---------- */
let cur = null, turning = null, homeY = 0;
const VIEWS = { recipes: home, groceries, kitchen, backup, recipe, cook };
function parse(hash) {
  const h = hash.replace(/^#\/?/, "").replace(/^r\//, "r-"), ck = h.startsWith("cook-") && byId(h.slice(5)), r = h.startsWith("r-") && byId(h.slice(2));
  return ck ? { v: "cook", r: ck, k: h } : r ? { v: "recipe", r, k: h } : ["groceries", "kitchen", "backup"].includes(h) ? { v: h, k: h } : { v: "recipes", k: "recipes" };
}
const place = c => pages().indexOf(c.r ? "r-" + c.r.id : c.k) + (c.v === "cook" ? .5 : 0);
const SAME = ["do", "lang", "us", "id", "v", "key", "k", "fin", "ln", "hk", "f"];
function render(keep) {
  if (turning) turning.snap();
  if (!cur) cur = parse(location.hash);
  const a = keep && document.activeElement, open = $$("#app details").map(d => d.open);
  const same = a && a !== document.body && (a.id ? "#" + a.id : SAME.filter(k => a.dataset[k] != null).map(k => `[data-${k}="${CSS.escape(a.dataset[k])}"]`).join(""));
  document.documentElement.lang = S.lang ? "nl" : "en";
  document.body.dataset.view = cur.v;
  document.title = (cur.r ? L(cur.r.name) + ", " : "") + "Recipe Vault";
  $("#app").innerHTML = VIEWS[cur.v](cur.r);
  $("#bar").innerHTML = links(cur.r ? "recipes" : cur.v);
  if (keep) $$("#app details").forEach((d, k) => { if (k in open) d.open = open[k]; });
  /* The stack of paper on each side grows and shrinks with your place in the book. */
  const f = place(cur) / (pages().length - 1), b = $("#view");
  b.style.setProperty("--l", 2 + f * 6 + "px"); b.style.setProperty("--r", 8 - f * 6 + "px");
  dock(true); stayAwake(cur.v === "cook");
  const el = same && $(same); if (el) el.focus({ preventScroll: true });
}
function route() {
  const next = parse(location.hash);
  if (!cur) { render(); if (cur.v === "recipes") openCover(); return; }
  if (next.k === cur.k) return;
  if (turning) turning.snap();
  const m = turn(next); if (m) m.run(1);
}

/* ---------- turning a page ----------
   The leaf is cut into narrow strips that hinge on each other, so the paper bends while it turns.
   Each strip shows a slice of a copy of the page. set(p) puts the leaf at p, from 0 (flat) to 1 (turned). */
const app = $("#app"), calm = matchMedia("(prefers-reduced-motion: reduce)"), phone = matchMedia("(max-width: 820px)");
const el = (cls, css) => { const e = document.createElement("div"); e.className = cls; Object.assign(e.style, css); return e; };
const px = n => n + "px";
function copy(book, W, H, x, y) {
  const c = book.cloneNode(true); c.querySelectorAll("[id]").forEach(e => e.removeAttribute("id")); c.removeAttribute("id");
  Object.assign(c.style, { position: "absolute", margin: 0, maxWidth: "none", width: px(W), minHeight: px(H), left: px(-x), top: px(-y), boxShadow: "none", transition: "none" });
  return c;
}
function slice(node, css, back) { const f = el("face" + (back ? " back" : ""), css), sh = el("shade"); if (node) f.append(node); f.append(sh); return f; }
function leaf({ stage, N, s, spine, top, w, h, front, back }) {
  const parts = []; let into = stage;
  for (let i = 0; i < N; i++) {
    const e = el("strip", { left: px(i ? s * w : s > 0 ? spine : spine - w), top: px(i ? 0 : top), width: px(w), height: px(h), transformOrigin: s > 0 ? "0 50%" : "100% 50%" });
    const size = { width: px(w + .7), height: px(h), left: px(s > 0 ? 0 : -.7) };
    e.append(slice(front(i), size), slice(back(i), size, 1)); into.append(e); into = e; parts.push([e, ...e.querySelectorAll(":scope > .face > .shade")]);
  }
  return p => {
    const B = Math.sin(Math.PI * p) * 58; let a = Math.min(180, Math.max(0, 180 * p + B / 2));
    parts.forEach(([e, f, b], i) => {
      const step = i ? -B / (N - 1) : a; if (i) a += step;
      e.style.transform = `rotateY(${-s * step}deg)`;
      const k = Math.sin(Math.max(0, Math.min(180, a)) * Math.PI / 180); f.style.opacity = k * .3; b.style.opacity = k * .2;
    });
  };
}
function mover(set, finish, back) {
  let p = 0, raf, over = false, aim = 0;
  const m = {
    at(v) { p = v; set(v); },
    run(to, ms = 850) {
      aim = to;
      const from = p, t0 = performance.now(), d = Math.max(180, ms * Math.abs(to - from));
      const tick = now => { const x = Math.min(1, Math.max(0, (now - t0) / d)), e = from > 0 ? 1 - (1 - x) ** 2 : x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2; p = from + (to - from) * e; set(p); x < 1 ? raf = requestAnimationFrame(tick) : to ? m.done() : m.undo(); };
      raf = requestAnimationFrame(tick);
    },
    done() { if (over) return; over = true; cancelAnimationFrame(raf); turning = null; finish(); },
    /* Jump to the end, when something else needs the page. */
    snap() { aim || !back ? m.done() : m.undo(); },
    undo() { if (over) return; over = true; cancelAnimationFrame(raf); turning = null; back && back(); }
  };
  set(0); return turning = m;
}
function stageOn(book, H, y) {
  const st = el("stage", { left: px(book.offsetLeft), top: px(book.offsetTop + y), width: px(book.offsetWidth), height: px(H), perspectiveOrigin: `50% ${innerHeight * .42}px` });
  st.setAttribute("aria-hidden", "true"); st.inert = true; $("#app").append(st); return st;
}
/* Shows the next page and puts the old one on top of it, ready to turn. Returns null when the device asks for less motion. */
function turn(next) {
  const old = $("#view"), was = cur, y = scrollY, fwd = place(next) > place(cur), one = phone.matches, Ho = old.offsetHeight;
  if (was.v === "recipes") homeY = y;
  cur = next; render();
  scrollTo(0, next.v === "recipes" && was.v === "recipe" ? homeY : 0);
  const now = $("#view"), ny = scrollY;
  now.focus({ preventScroll: true });
  if (calm.matches) return null;
  const Hn = now.offsetHeight, W = now.offsetWidth, dy = ny ? y - ny : Math.max(0, y - (now.offsetTop - 20));
  const H = one ? innerHeight + 40 : Math.max(Ho, Hn);
  if (!one) now.style.minHeight = px(H);
  const st = stageOn(now, H, one ? ny : 0);
  let set;
  if (one) {
    const N = 10, w = W / N, top = fwd ? old : now, off = fwd ? y : ny;
    if (!fwd) { const u = el("under", { inset: 0 }); u.append(copy(old, W, H + y, 0, y)); st.append(u); }
    const go = leaf({ stage: st, N, s: 1, spine: 0, top: 0, w, h: H, front: i => copy(top, W, H + off, i * w, off), back: () => null });
    set = p => go((fwd ? p : 1 - p) * .62); /* past this point the page is off the screen */
  } else {
    const N = 12, T = 9, w = (W / 2 - 11) / N, C = W / 2, R = i => C + i * w, Lx = i => C - (i + 1) * w;
    const u = el("under", { left: px(fwd ? 0 : C), top: 0, width: px(C), height: px(H) }); u.append(copy(old, W, H + dy, fwd ? 0 : C, dy)); st.append(u);
    set = leaf({ stage: st, N, s: fwd ? 1 : -1, spine: C, top: T, w, h: H - 22, front: i => copy(old, W, H + dy, fwd ? R(i) : Lx(i), T + dy), back: i => copy(now, W, H, fwd ? Lx(i) : R(i), T) });
  }
  return mover(set, () => {
    st.remove();
    if (!one) { now.style.transition = "min-height .3s"; requestAnimationFrame(() => now.style.minHeight = px(Hn)); setTimeout(() => { now.style.minHeight = now.style.transition = ""; }, 340); }
  }, () => { cur = was; render(); scrollTo(0, y); });
}
/* The cover opens once each time the app starts. A tap opens it right away. */
/* The cover: a wall of tiles around a window on the sea. */
function coverHtml(w, h, one) {
  const C = one ? 3 : 4, rows = Math.max(one ? 6 : 5, Math.round(h / (w / C))), P = one ? [1, 2, 2, rows - 2] : [2, 2, 2, rows - 2];
  /* Which tile goes where: chosen by hand, so that no two neighbors match. */
  const set = (one ? "round lattice star scroll wind spritz olive arc lattice scroll olive round star wind" : "star lattice scroll round scroll olive wind arc spritz star lattice scroll round wind olive star arc lattice round spritz").split(" ");
  let k = 0, x = "";
  for (let y = 1; y <= rows; y++) for (let c = 1; c <= C; c++) if (!(c >= P[0] && c < P[0] + P[2] && y >= P[1] && y < P[1] + P[3])) x += `<span style="grid-area:${y}/${c};background-image:url(img/t-${set[k++ % set.length]}.webp)"></span>`;
  return `<div class="tiles" style="grid-template:repeat(${rows},1fr)/repeat(${C},1fr)">${x}<div class="panel" style="grid-area:${P[1]}/${P[0]}/span ${P[3]}/span ${P[2]}"><i></i><b>Recipe<br>Vault</b></div></div><img class="s1" src="img/s1.webp" alt=""><img class="s2" src="img/s3.webp" alt="">`;
}
function openCover(again) {
  if (turning || calm.matches) return;
  if (!again) { if (S.timers.length) return; try { if (sessionStorage.opened) return; sessionStorage.opened = 1; } catch (e) { } }
  const b = $("#view"), one = phone.matches, W = b.offsetWidth, H = one ? innerHeight + 40 : b.offsetHeight;
  const st = stageOn(b, H, 0), N = 1, w = one ? W : W / 2;
  const lid = el("lid", { width: px(w), height: px(one ? Math.min(H, innerHeight) : H) }); lid.innerHTML = coverHtml(w, one ? Math.min(H, innerHeight) : H, one);
  if (!one) { document.body.classList.add("apart"); app.style.transform = `translateX(${-W / 4}px)`; }
  document.body.classList.add("closed");
  const go = leaf({ stage: st, N, s: 1, spine: one ? 0 : W / 2, top: 0, w, h: H, front: () => lid, back: () => one ? null : copy(b, W, H, 0, 0) });
  const m = mover(p => { go(p); if (!one) app.style.transform = `translateX(${-W / 4 * (1 - p)}px)`; }, () => { st.remove(); app.style.transform = ""; document.body.classList.remove("closed", "apart"); });
  let started = false; const start = () => { if (!started) { started = true; m.run(1, 1300); } };
  st.inert = false; st.onclick = start; setTimeout(start, 1600);
}
const near = d => cur.v === "cook" ? null : beside(cur.k, d);
const goto = k => { if (k) location.hash = k; };

/* Swipe: the page follows the finger, and falls back if you let go early. */
let sw = null;
app.addEventListener("touchstart", e => { sw = e.touches.length === 1 && !turning && !e.target.closest("input, textarea, select, .sw, [role=listbox]") && e.touches[0].clientX > 24 && e.touches[0].clientX < innerWidth - 24 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, t: e.timeStamp } : null;
  if (sw) { /* the touched element leaves the page when it turns, so listen on it directly */ const n = e.target, off = new AbortController(), end = x => { off.abort(); drop(x); }; n.addEventListener("touchmove", drag, { passive: false, signal: off.signal }); for (const k of ["touchend", "touchcancel"]) n.addEventListener(k, end, { signal: off.signal }); }
}, { passive: true });
const drag = e => {
  if (!sw) return;
  const dx = e.touches[0].clientX - sw.x, dy = e.touches[0].clientY - sw.y;
  if (!sw.f) {
    if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) return void (sw = null);
    if (Math.abs(dx) < 12) return;
    const k = near(dx < 0 ? 1 : -1); if (!k) return void (sw = null);
    sw.d = dx < 0 ? -1 : 1; sw.k = k; sw.f = turn(parse(k)); if (!sw.f) { goto(k); return void (sw = null); }
  }
  if (e.cancelable) e.preventDefault();
  sw.p = Math.min(.97, Math.max(0, dx * sw.d / (innerWidth * .85))); sw.f.at(sw.p);
};
const drop = e => {
  if (!sw || !sw.f) return void (sw = null);
  const { f, k, p = 0, t } = sw, ok = e.type === "touchend" && (p > .32 || p > .08 && e.timeStamp - t < 320); sw = null;
  if (ok) { f.run(1, 700); goto(k); } else f.run(0, 600);
};
/* Sideways swipe on a trackpad, and the arrow keys. */
let wx = 0, wt = 0;
addEventListener("wheel", e => {
  if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
  if (e.timeStamp - wt > 250) wx = 0; wt = e.timeStamp;
  if (turning || wx === null) return; wx += e.deltaX;
  if (Math.abs(wx) > 70) { goto(near(wx > 0 ? 1 : -1)); wx = null; }
}, { passive: true });
addEventListener("keydown", e => { if (!e.target.closest("input, textarea, select") && !e.altKey && !e.metaKey && !e.ctrlKey && !turning && (e.key === "ArrowRight" || e.key === "ArrowLeft")) goto(near(e.key === "ArrowRight" ? 1 : -1)); });

/* ---------- taps and typing ---------- */
const own = () => JSON.stringify({ plan: S.plan, own: S.own, done: S.done, need: S.need, gone: S.gone });
const restore = b => () => Object.assign(S, JSON.parse(b));
const kept = i => S.cook[i] = S.cook[i] || { n: amount(byId(i)), s: {}, i: {} };
const tm = b => S.timers.find(x => x.id === b.dataset.id && x.step === +b.dataset.k) || {};
function endCook(i) { delete S.cook[i]; S.timers = S.timers.filter(x => x.id !== i); fin = { r: 0, n: "" }; save(); location.hash = "r-" + i; }
const DO = {
  cover() { scrollTo(0, 0); openCover(true); },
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
  cat(b) { F.cat = b.dataset.v; render(true); },
  surprise,
  cook(b) { const i = b.dataset.id; if (!S.cook[i]) { kept(i); fin = { r: 0, n: "" }; save(); } location.hash = "cook-" + i; },
  stepdone(b) {
    const i = b.dataset.id, k = +b.dataset.k, c = kept(i);
    if (c.s[k]) delete c.s[k]; else { c.s[k] = 1; S.timers = S.timers.filter(x => !(x.id === i && x.step === k)); }
    save(); render(true);
    const n = $(".do .now, .fin");
    if (c.s[k] && n && n.getBoundingClientRect().bottom > innerHeight - 160) n.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
  },
  restart(b) { const i = b.dataset.id, b4 = JSON.stringify([S.cook[i], S.timers]); S.cook[i] = { n: S.cook[i].n, s: {}, i: {} }; S.timers = S.timers.filter(x => x.id !== i); save(); render(); toast(t("restarted"), () => { [S.cook[i], S.timers] = JSON.parse(b4); }); },
  timer(b) { const i = b.dataset.id, k = +b.dataset.k, min = byId(i).steps[k][2].min; sound(); kept(i); S.timers.push({ id: i, step: k, min, end: Date.now() + min * 60000, left: 0 }); save(); render(true); },
  tpause(b) { const x = tm(b); sound(); if (x.left > 0) { x.end = Date.now() + x.left; x.left = 0; } else x.left = Math.max(1, x.end - Date.now()); save(); dock(true); },
  tmore(b) { const x = tm(b); sound(); x.end = Date.now() + b.dataset.v * 60000; x.left = 0; save(); dock(true); },
  tstop(b) { const x = tm(b); S.timers = S.timers.filter(y => y !== x); save(); render(true); },
  star(b) { const v = +b.dataset.v; if (b.dataset.fin) fin.r = fin.r === v ? 0 : v; else { const e = log(b.dataset.id)[b.dataset.k]; e.r = e.r === v ? 0 : v; save(); } render(true); },
  finlog(b) { const i = b.dataset.id, d = today(), old = log(i).find(e => e.d === d); if (old) { if (fin.r) old.r = fin.r; if (fin.n.trim()) old.n = fin.n; } else S.log[i] = [{ d, r: fin.r, n: fin.n }, ...log(i)]; endCook(i); toast(t("logged")); },
  finno(b) { endCook(b.dataset.id); },
  fridge(b) { const k = b.dataset.key; if (S.fridge[k]) delete S.fridge[k]; else S.fridge[k] = 1; save(); render(true); },
  fown(b) { S.fridgeOwn.splice(+b.dataset.k, 1); save(); render(true); },
  clearf() { const b4 = JSON.stringify([S.fridge, S.fridgeOwn]); S.fridge = {}; S.fridgeOwn = []; save(); render(true); toast(t("emptied"), () => { [S.fridge, S.fridgeOwn] = JSON.parse(b4); }); },
  addmiss(b) {
    const r = byId(b.dataset.id), b4 = own();
    for (const k of needs(r)) if (!S.fridge[k] && !S.own.some(o => o.p && o.p.i === k)) for (const x of r.ing) if (x.i === k) S.own.push({ id: "m" + Date.now() + k + S.own.length, text: plural(k), a: INGREDIENTS[k].a, p: { i: k, q: Array.isArray(x.q) ? x.q[1] : x.q, u: x.u } });
    save(); render(true); toast(t("added"), restore(b4));
  },
  ask() { copy(question(), "askd"); },
  need(b) { S.need[b.dataset.key] = 1; save(); render(true); }, st(b) { F.st = b.dataset.v; render(true); },
  filters() { filtersOpen = !filtersOpen; render(true); },
  reset() { F = { q: "", cat: "", st: "all", cuisine: "", time: "", main: "" }; render(); },
  drop(b) {
    const k = b.dataset.key, b4 = own();
    S.own = S.own.filter(o => o.id !== k && !(o.p && o.p.i === k));
    if (INGREDIENTS[k]) { if (atHome(k)) delete S.need[k]; else { const ids = S.plan.map(p => p.id).filter(id => byId(id) && byId(id).ing.some(x => x.i === k)); if (ids.length) S.gone[k] = ids; } }
    delete S.done[k]; if (matchMedia("(hover:none)").matches) S.swiped = 1;
    save(); render(true); toast(`${b.dataset.name}: ${t("gone")}`, restore(b4));
  },
  stopcook(b) {
    const i = b.dataset.id, b4 = JSON.stringify([S.cook[i], S.timers]);
    delete S.cook[i]; S.timers = S.timers.filter(x => x.id !== i); fin = { r: 0, n: "" }; save();
    if (document.body.dataset.view === "cook") location.hash = "r-" + i; else render(true);
    setTimeout(() => toast(t("stopped"), () => { [S.cook[i], S.timers] = JSON.parse(b4); }), 60);
  },
  clear() { const b4 = own(); S.plan = []; S.own = []; S.done = {}; S.need = {}; S.gone = {}; N = {}; save(); render(true); toast(t("cleared"), restore(b4)); },
  async share() {
    const text = shareText();
    if (navigator.share && matchMedia("(pointer:coarse)").matches) { try { return await navigator.share({ text }); } catch (e) { if (e.name === "AbortError") return; } }
    copy(text, "copied");
  },
  async bsave() {
    if (FRAMED) return toast(t("framed"));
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
  const o = e.target.closest("[role=option]"); if (o) return take(o.closest(".cb").querySelector("input"), o);
  if (e.detail && !e.target.closest(".cb")) shut(); /* detail is 0 when Enter presses Add: keep the highlighted suggestion */
  if (turning) turning.snap();
  const l = e.target.closest("[data-lang]"), u = e.target.closest("[data-us]"), b = e.target.closest("[data-do]");
  if (l) { S.lang = +l.dataset.lang; save(); render(true); } else if (u) { S.us = +u.dataset.us; save(); render(true); } else if (b) DO[b.dataset.do](b);
});
document.addEventListener("input", e => {
  if (e.target.id === "q") { F.q = e.target.value; cards(); }
  if (e.target.getAttribute("role") === "combobox") { if (e.target.id === "gi") gText = e.target.value; offer(e.target); }
  if (e.target.id === "finn") fin.n = e.target.value;
  if (e.target.dataset.ln) { log(e.target.dataset.id)[e.target.dataset.ln].n = e.target.value; save(); }
  if (e.target.id === "note") { const v = e.target.value; if (v.trim()) S.notes[e.target.dataset.id] = v; else delete S.notes[e.target.dataset.id]; save(); }
});
document.addEventListener("change", async e => {
  const x = e.target;
  if (x.dataset.f) { F[x.dataset.f] = x.value; render(true); }
  else if (x.id === "n") { const v = Math.round(+x.value); N[x.dataset.id] = v > 0 ? Math.min(200, v) : byId(x.dataset.id).serves; render(true); }
  else if (x.type === "date" && x.value) { const a = log(x.dataset.id), e = a[+x.dataset.k], d = x.value > today() ? today() : x.value; if (!a.some(y => y !== e && y.d === d)) e.d = d; a.sort((p, q) => q.d.localeCompare(p.d)); save(); render(true); }
  else if (x.dataset.ci) { const c = kept(x.dataset.id); if (x.checked) c.i[x.dataset.ci] = 1; else delete c.i[x.dataset.ci]; save(); x.closest("li").classList.toggle("done", x.checked); }
  else if (x.dataset.hk) { if (x.checked) S.home[x.dataset.hk] = 1; else delete S.home[x.dataset.hk]; save(); render(true); const n = $(`[data-hk="${x.dataset.hk}"]`); if (n) n.focus({ preventScroll: true }); }
  else if (x.dataset.ho) { S.homeOwn.splice(+x.dataset.ho, 1); save(); render(true); }
  else if (x.type === "checkbox") { if (x.checked) S.done[x.dataset.key] = x.dataset.sig; else delete S.done[x.dataset.key]; save(); render(true); }
  else if (x.id === "ga") gAisle = x.value;
  else if (x.id === "bfile" && x.files[0]) {
    try { const d = JSON.parse(await x.files[0].text()); if (!isObj(d) || d.app !== KEY) throw 0; const b4 = JSON.stringify(S); S = clean(d); save(); render(); toast(t("bdone"), () => { S = clean(JSON.parse(b4)); }); } catch (err) { x.value = ""; toast(t("bbad")); }
  }
});
document.addEventListener("keydown", e => {
  const inp = e.target; if (inp.getAttribute("role") !== "combobox") return;
  if (e.key === "Escape") return shut();
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  e.preventDefault(); if (inp.getAttribute("aria-expanded") !== "true") offer(inp);
  const o = $$("li", $("#" + inp.id + "-l")); if (!o.length) return;
  const now = o.findIndex(x => x.getAttribute("aria-selected") === "true"), k = (now + (e.key === "ArrowDown" ? 1 : now < 0 ? 0 : -1) + o.length) % o.length;
  o.forEach((x, j) => x.setAttribute("aria-selected", j === k)); inp.setAttribute("aria-activedescendant", o[k].id); o[k].scrollIntoView({ block: "nearest" });
});
/* Opening one Delete button closes the others. */
document.addEventListener("scroll", e => { const li = e.target; if (li.classList && li.classList.contains("sw") && li.scrollLeft > 30) $$(".sw").forEach(x => { if (x !== li && x.scrollLeft) x.scrollTo({ left: 0, behavior: "smooth" }); }); }, true);
/* Keeps the keyboard open while tapping a suggestion. */
document.addEventListener("mousedown", e => { if (e.target.closest("[role=option]")) e.preventDefault(); });
document.addEventListener("focusin", e => { if (e.target.getAttribute("role") === "combobox" && e.target.value.trim()) offer(e.target); });
document.addEventListener("submit", e => {
  e.preventDefault();
  const inp = $("[role=combobox]", e.target), at = inp.getAttribute("aria-activedescendant");
  take(inp, at && document.getElementById(at));
});
addEventListener("hashchange", route);
route();

/* ---------- offline and updates ---------- */
document.addEventListener("visibilitychange", () => { if (!document.hidden) { dock(); stayAwake(document.body.dataset.view === "cook"); } });
if (!FRAMED && "serviceWorker" in navigator && location.protocol.startsWith("http")) {
  const had = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register("sw.js").then(reg => document.addEventListener("visibilitychange", () => { if (!document.hidden) reg.update().catch(() => { }); })).catch(() => { });
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (had) toast(t("fresh"), () => location.reload(), t("reload")); });
  if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
}
