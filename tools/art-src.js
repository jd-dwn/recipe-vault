/* The drawings: ink lines and colored pencil on a 320 x 200 sheet.
   P(path, color, options) draws one shape. Later shapes cover earlier ones.
   Render everything to art/*.webp with: python3 tools/art.py */
let seed = 7, uid = 0;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const INK = "#2f2a3a";
const circ = (x, y, r, ry = r) => `M${x - r} ${y}a${r} ${ry} 0 1 0 ${2 * r} 0a${r} ${ry} 0 1 0 ${-2 * r} 0Z`;
const rr = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}q${r} 0 ${r} ${r}v${h - 2 * r}q0 ${r} ${-r} ${r}h${-(w - 2 * r)}q${-r} 0 ${-r} ${-r}v${-(h - 2 * r)}q0 ${-r} ${r} ${-r}Z`;
function hatch(color, angle, gap, op) {
  let s = "";
  for (let y = -260; y < 460; y += gap * (.75 + rnd() * .5)) s += `<path d="M${-260 + rnd() * 20} ${y}Q160 ${y + rnd() * 7 - 3.5} ${580 + rnd() * 20} ${y + rnd() * 5}" stroke-width="${1.6 + rnd() * 1.5}" opacity="${op * (.6 + rnd() * .4)}"/>`;
  return `<g fill="none" stroke="${color}" transform="rotate(${angle} 160 100)">${s}</g>`;
}
function P(d, color, o = {}) {
  const id = "c" + ++uid, a = o.a ?? -38 + rnd() * 12;
  return `<g${o.t ? ` transform="${o.t}"` : ""}><clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="#fcf6e8"/><path d="${d}" fill="${color}" opacity="${o.base ?? .5}"/><g clip-path="url(#${id})"><g filter="url(#grain)">${hatch(color, a, 2.7, .9)}${o.shade ? hatch(o.shade, a + 62, 5, .5) : ""}</g></g>${o.line === 0 ? "" : `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${o.w || 1.9}" stroke-linejoin="round" filter="url(#ink)"/>`}</g>`;
}
const L = (d, c = INK, w = 1.8, t = "") => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" filter="url(#ink)"${t ? ` transform="${t}"` : ""}/>`;
/* loose scribble behind the dish */
function back(color) {
  let d = "M14 150";
  for (let k = 0; k < 25; k++) { const x = 12 + k * 10.6; d += `L${x + 34 + rnd() * 8} ${26 + rnd() * 14}L${x + 6 + rnd() * 8} ${168 + rnd() * 14}`; }
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="6" opacity=".5" stroke-linejoin="round" filter="url(#grain)"/>`;
}
const leaf = (x, y, r, c = "#4f9142") => P("M0 0C6-13 25-13 33 0C25 13 6 13 0 0Z", c, { t: `translate(${x} ${y}) rotate(${r})`, w: 1.5 }) + L("M3 0H29", INK, 1, `translate(${x} ${y}) rotate(${r})`);
const cookie = (x, y, r) => { const t = `translate(${x} ${y}) rotate(${r})`; return P("M-46-4C-46-32-24-47 2-46C30-46 47-26 46 2C46 30 24 47-2 46C-30 45-47 26-46-4Z", "#6b3a22", { t, shade: "#3a1a0e", base: .75 }) + L("M-30-10L-12-4L-4-26M-12-4L-16 22L-30 24M8 34L6 10L30 4M6 10L-6 2", "#2a120a", 2.4, t) + [[-22, -22], [14, -20], [24, 20], [-4, 14], [2, -8], [-30, 6]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.600" fill="#fffaf0" transform="${t}"/>`).join(""); };
const wedge = (x, y, r) => { const t = `translate(${x} ${y}) rotate(${r})`; return P("M-36 9C-22-26 22-26 36 9C16-5-16-5-36 9Z", "#f39a3d", { t, shade: "#d2502f" }) + L("M-30 0C-16-17 16-17 30 0", "#c8452e", 2, t); };
const slice = (x, y) => P(circ(x, y, 23), "#4c8a3f") + P(circ(x, y, 18), "#d9e59a", { line: 0 }) + L(`M${x - 13} ${y - 5}l22 13M${x - 8} ${y - 12}l20 12`, "#6b4a1e", 2.8);
const broc = (x, y, r) => { const t = `translate(${x} ${y}) rotate(${r})`; return P("M-4 0L-3 48Q0 52 3 48L5 0Z", "#93c060", { t }) + P("M-22 2C-30-8-20-18-13-15C-12-28 12-28 13-15C22-18 30-8 22 2C16 10-16 10-22 2Z", "#3b7d43", { t, shade: "#1f5230" }); };
const burst = (x, y, n, r1, r2) => Array.from({ length: n }, (_, k) => { const a = k / n * 6.283; return `M${(x + Math.cos(a) * r1).toFixed(1)} ${(y + Math.sin(a) * r1).toFixed(1)}L${(x + Math.cos(a) * r2).toFixed(1)} ${(y + Math.sin(a) * r2).toFixed(1)}`; }).join("");
const steam = (x, y) => L(`M${x} ${y}q-8-9 0-18t0-18M${x + 18} ${y}q-8-9 0-18t0-18M${x + 36} ${y}q-8-9 0-18t0-18`, "#8d8797", 1.8);

const DRAW = {
  burrata: () => back("#e7a3a8") + P(circ(160, 102, 86), "#4c7fb0", { shade: "#2c5684" }) + P(circ(160, 100, 70), "#f6efdf", { base: .2 }) + L("M108 90q22-24 48-10t52-10M116 130q28 16 48 2t42 2", "#c9bda2", 2.4) + P("M118 100c-4-20 26-24 32-8s-28 28-32 8Z", "#c93a28", { w: 1.4 }) + P("M174 76c2-16 32-12 28 6s-30 12-28-6Z", "#c93a28", { w: 1.4 }) + P("M164 134c-2-16 30-20 34-2s-32 18-34 2Z", "#c93a28", { w: 1.4 }) + [[150, 114, 20], [204, 106, -30], [128, 76, 50], [148, 146, 10], [178, 100, 70]].map(p => P(rr(-8, -5.5, 16, 11, 2), "#b1574a", { t: `translate(${p[0]} ${p[1]}) rotate(${p[2]})`, w: 1.3 })).join("") + leaf(136, 70, -30) + leaf(176, 118, 20) + leaf(108, 134, -14),
  artichoke: () => back("#9cc4b9") + P(rr(28, 80, 264, 44, 20), "#8a2f27") + P(rr(46, 32, 228, 142, 34), "#bf3d30", { shade: "#8a2f27" }) + P(rr(61, 47, 198, 112, 22), "#f0c25a", { shade: "#d98f2e" }) + [[92, 76, 12], [150, 66, 8], [216, 82, 14], [118, 128, 10], [184, 134, 13], [236, 128, 8]].map(p => P(circ(p[0], p[1], p[2], p[2] * .8), "#cf8427", { line: 0 })).join("") + [[120, 92, -10], [180, 80, 24], [150, 124, 170], [222, 112, -30]].map(p => { const t = `translate(${p[0]} ${p[1]}) rotate(${p[2]})`; return P("M0-21C17-10 17 10 0 19C-17 10-17-10 0-21Z", "#a5bd68", { t, w: 1.5 }) + L("M0-13V12M-7-4L-4 11M7-4L4 11", "#55702c", 1.5, t); }).join("") + L("M96 104l12 5M168 104l10-7M202 60l12 4M136 148l12-3M242 100l5 10M106 62l9-6", "#2f7a3b", 3),
  salad: () => back("#ecd07a") + P(circ(160, 102, 140, 88), "#f6efdf", { base: .15 }) + L(circ(160, 101, 113, 67), "#5b7fa3", 2) + L(circ(160, 101, 129, 79), "#5b7fa3", 1.2) + slice(96, 90) + slice(140, 64) + slice(224, 106) + slice(124, 130) + slice(192, 72) + broc(172, 98, 60) + broc(112, 98, -120) + broc(196, 134, 100) + P("M138 98q14-20 34-9t28 8q-8 18-30 13t-32-12Z", "#fffdf6", { base: .1 }) + L("M148 100q12-8 22-2t20 2", "#b8ab92", 1.8) + leaf(148, 148, -10, "#69a857") + leaf(226, 74, 30, "#69a857"),
  toast: () => back("#a9c8de") + P("M62 62C44 24 116 22 160 22S276 24 258 62C250 78 252 140 250 162C249 176 240 180 226 180H94C80 180 71 176 70 162C68 140 70 78 62 62Z", "#a5642f", { shade: "#6e3b17" }) + P("M76 62C64 38 120 36 160 36S256 38 244 62C236 78 238 138 236 156C235 164 230 166 222 166H98C90 166 85 164 84 156C82 138 84 78 76 62Z", "#e6b673", { line: 0 }) + P("M96 70q18-26 60-22t70 14q10 26-2 48t2 38q-28 14-62 8t-62-4q-12-20-4-42t-2-40Z", "#fffaf0", { base: .1, w: 1.4 }) + wedge(130, 78, -18) + wedge(192, 88, 12) + wedge(136, 122, 8) + wedge(194, 136, -14) + L("M152 104q14-10 30 2M112 104q6 6 4 16M212 108q8 4 8 12M158 101l3-6M168 100l5-5", "#3f8f3a", 2.4),
  cake: () => back("#e8bd8b") + P(circ(160, 170, 134, 17), "#f6efdf", { base: .2 }) + L("M46 176q114 24 228 0", "#5b7fa3", 1.8) + [0, 1, 2, 3, 4].map(k => P(rr(72, 144 - k * 22, 176, 15, 4), k === 2 ? "#9c5a2b" : "#dca654", { w: 1.5, shade: k === 2 ? "#6e3b17" : 0 }) + P(rr(68, 134 - k * 22, 184, 12, 6), "#fdf3dc", { base: .2, w: 1.5 })).join("") + P("M66 50q0-16 18-16h152q18 0 18 16c0 14-12 12-14 4-4 18-20 14-22 0-6 12-20 12-24 0-6 20-24 18-28 0-6 12-22 10-26 0-4 16-22 16-26 0-4 12-18 12-20 2-6 14-28 10-28-6Z", "#fdf3dc", { base: .25 }) + L("M92 34q8-12 18-4M124 28q10-10 16 2M154 34q6-14 18-6M186 28q12-6 16 4M214 34q8-8 14 0M136 38l14-4M200 38l12-3M106 38l10-2", "#4a2417", 4.200),
  cookies: () => back("#cdb3d4") + P(rr(24, 18, 272, 164, 16), "#efe4cd", { base: .35 }) + L("M24 58H296M24 100H296M24 142H296M92 18V182M160 18V182M228 18V182", "#b9a98a", 1.3) + cookie(84, 76, 0) + cookie(166, 122, 70) + cookie(246, 74, 200),
  breakfast: () => back("#a9c8de") + P(circ(146, 104, 88, 80), "#f6efdf", { base: .15 }) + L(circ(146, 104, 68, 61), "#5b7fa3", 1.6) + P("M112 84C120 58 160 62 172 78C194 88 196 122 172 134C150 150 116 142 108 124C92 114 98 94 112 84Z", "#fffdf6", { base: .1 }) + P(circ(146, 104, 20), "#f0ab2e", { shade: "#d57a1c" }) + P("M246 72h50v42q0 24-25 24t-25-24Z", "#bf3d30") + L("M296 84q20 0 16 18t-20 14") + steam(254, 62),
  starters: () => back("#e7a3a8") + P("M70 92H250Q246 164 160 166Q74 164 70 92Z", "#4c7fb0", { shade: "#2c5684" }) + P(circ(160, 92, 90, 26), "#f3dba4") + L("M112 92q20-16 44-4t46-6", "#c39a4c", 2.4) + P("M206 98L262 22L276 32L226 104Z", "#dca654") + P("M96 90L70 24L88 18L116 84Z", "#e48a34") + leaf(150, 92, -8),
  salads: () => back("#c9d98f") + P("M58 84H262Q256 172 160 174Q64 172 58 84Z", "#c8a16a", { shade: "#94683a" }) + P("M62 86C56 60 84 48 100 58C108 34 146 36 152 54C170 30 212 38 214 58C240 46 268 64 258 86C220 98 100 98 62 86Z", "#69a857", { shade: "#3b7d43" }) + P(circ(120, 74, 14), "#c93a28") + P(circ(204, 74, 13), "#c93a28") + slice(162, 74),
  mains: () => back("#e6a688") + P(rr(34, 86, 252, 26, 12), "#5a2320") + P("M62 74H258V140Q258 172 226 172H94Q62 172 62 140Z", "#bf3d30", { shade: "#8a2f27" }) + P("M54 74Q58 48 160 46Q262 48 266 74Z", "#bf3d30", { shade: "#8a2f27" }) + P(circ(160, 40, 12, 9), "#dca654") + L("M84 96V140", "#f3c9bd", 3) + steam(236, 40),
  sides: () => back("#9cc4b9") + P("M104 62H216Q226 74 226 92V158Q226 176 208 176H112Q94 176 94 158V92Q94 74 104 62Z", "#c93a28", { shade: "#8a2f27" }) + P(rr(100, 34, 120, 28, 6), "#dca654") + P(rr(108, 98, 104, 48, 4), "#fdf3dc", { base: .3 }) + L("M122 116q10-10 18 0t18 0 18 0 18 0M130 132h60", "#2c5684", 2),
  desserts: () => back("#cdb3d4") + P("M108 104H212L198 176H122Z", "#4c7fb0", { shade: "#2c5684" }) + L("M128 106l8 68M148 106l4 68M172 106l-4 68M192 106l-8 68") + P("M96 104C84 82 108 68 118 72C116 50 142 42 152 52C166 32 200 46 198 68C222 66 234 92 222 104Z", "#eab0b4", { shade: "#d98a94" }) + P(circ(164, 38, 13), "#c93a28") + L("M166 26q6-14 20-14"),
  drinks: () => back("#e8bd8b") + P("M104 36H216L202 172Q201 180 192 180H128Q119 180 118 172Z", "#f6efdf", { base: .15 }) + P("M109 74H211L202 168Q201 176 192 176H128Q119 176 118 168Z", "#e48a34", { shade: "#c8452e" }) + P(rr(130, 92, 30, 28, 4), "#fdf3dc", { t: "rotate(-12 145 106)", base: .2 }) + P(rr(164, 112, 28, 26, 4), "#fdf3dc", { t: "rotate(16 178 125)", base: .2 }) + P(circ(214, 44, 25), "#f0c23e") + L(burst(214, 44, 8, 4, 18), "#fffaf0", 2) + L("M160 172L186 12", "#c93a28", 5)
};
function render(name) {
  seed = 7 + [...name].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 0) % 90000; seed = Math.abs(seed) + 1; uid = 0;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200" width="320" height="200"><defs>
  <filter id="grain" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -5.500 3.300" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter>
  <filter id="ink" x="-8%" y="-8%" width="116%" height="116%"><feTurbulence type="fractalNoise" baseFrequency=".045" numOctaves="2" seed="9" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="4" result="d"/></filter></defs>${DRAW[name]()}</svg>`;
}
/* App icon: the cookbook on its tablecloth. */
function renderIcon(n) {
  render("cookies"); uid = 500;
  const g = []; for (let k = 0; k < 5; k++) g.push(`<rect x="${k * 48}" width="24" height="200" fill="#b8392f" opacity=".45"/><rect y="${k * 48}" width="200" height="24" fill="#b8392f" opacity=".45"/>`);
  const defs = render("cookies").match(/<defs>[\s\S]*<\/defs>/)[0]; uid = 500;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="${n}" height="${n}">${defs}<rect width="200" height="200" fill="#fbf1e6"/>${g.join("")}<g>${P(rr(34, 26, 132, 150, 8), "#2f5d8a", { w: 3, shade: "#1f4468" })}${P(rr(34, 26, 22, 150, 6), "#1f4468", { w: 3 })}${P(rr(70, 52, 82, 78, 4), "#fdf3dc", { base: .3, w: 2.500 })}${P("M88 80C92 62 122 62 130 76C146 84 144 108 126 114C110 124 90 118 86 104C78 98 80 86 88 80Z", "#fffdf6", { base: .1, w: 2.500 })}${P(circ(110, 92, 12), "#f0ab2e", { w: 2.200 })}</g></svg>`;
}
