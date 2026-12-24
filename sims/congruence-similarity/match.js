/* Congruence vs Similarity. The math is in math.js, every word in words.js, the shared parts in js/lesson.js. */
{
const M = window.MatchMath, { $, nb, tint, frac, calm } = SimLesson, { SHAPES, TESTS } = M;
const svg = (w, h, s, alt = "", role = "img") => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="${role}" aria-label="${alt}">${s}</svg>`;
const num = (x, d = 1) => String(+x.toFixed(d)), KS = [.5, .75, 1, 1.25, 1.5, 2, 3], STR = [1, 1.25, 1.5];
const S = { shape: "tri", k: 1, s: 1, turn: 45, flip: false, on: 0 }, T = { name: "SSS" }, G = { h: 5, w: 4, tree: 12 };

/* ---------- Drawing ---------- */
// Moves a shape to (cx, cy), turned by `turn` degrees. flip goes from 1 to -1. Gives points on the screen.
function place(pts, cx, cy, u, turn = 0, flip = 1) {
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), mx = (Math.min(...xs) + Math.max(...xs)) / 2, my = (Math.min(...ys) + Math.max(...ys)) / 2, a = turn * Math.PI / 180;
  return pts.map(([x, y]) => { const X = (x - mx) * u * flip, Y = -(y - my) * u; return [cx + X * Math.cos(a) - Y * Math.sin(a), cy + X * Math.sin(a) + Y * Math.cos(a)]; });
}
const path = (at, c) => `<path class="${c}" d="M${at.map((p) => p.map((q) => q.toFixed(1)).join(" ")).join("L")}Z"/>`;
const center = (at) => [0, 1].map((i) => at.reduce((s, p) => s + p[i], 0) / at.length);
const out = ([x, y], [mx, my], d) => { const l = Math.hypot(x - mx, y - my) || 1; return [x + (x - mx) / l * d, y + (y - my) / l * d]; };
const names = (at, c) => { const m = center(at); return at.map((p, i) => { const [x, y] = out(p, m, 20); return `<text class="v ${c}" x="${x.toFixed(1)}" y="${y.toFixed(1)}">${"ABCD"[i]}${c === "c" ? "′" : ""}</text>`; }).join(""); };
// Side lengths just outside the middle of each side
function lengths(at, values, c, only) {
  const m = center(at);
  return at.map((p, i) => {
    if (only && !only.includes(i)) return "";
    const q = at[(i + 1) % at.length], len = Math.hypot(q[0] - p[0], q[1] - p[1]), h = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    let n = [(q[1] - p[1]) / len, (p[0] - q[0]) / len];
    if ((h[0] - m[0]) * n[0] + (h[1] - m[1]) * n[1] < 0) n = n.map((v) => -v);
    return `<text class="len ${c}" x="${(h[0] + n[0] * 20).toFixed(1)}" y="${(h[1] + n[1] * 19).toFixed(1)}">${values[i]}</text>`;
  }).join("");
}
// Small lines across a side: the same number of lines means the same length
function ticks(p, q, n) {
  const len = Math.hypot(q[0] - p[0], q[1] - p[1]), [dx, dy] = [(q[0] - p[0]) / len, (q[1] - p[1]) / len];
  return Array.from({ length: n }, (_, i) => { const d = len / 2 + (i - (n - 1) / 2) * 9, x = p[0] + dx * d, y = p[1] + dy * d; return `<path class="mark" d="M${(x - dy * 10).toFixed(1)} ${(y + dx * 10).toFixed(1)}L${(x + dy * 10).toFixed(1)} ${(y - dx * 10).toFixed(1)}"/>`; }).join("");
}
function arcs(at, i, n) {
  const p = at[i], a = at[(i + 1) % 3], b = at[(i + 2) % 3], unit = (q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l, (q[1] - p[1]) / l]; }, u = unit(a), v = unit(b), sweep = u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0;
  return Array.from({ length: n }, (_, j) => { const r = 30 + j * 8; return `<path class="mark" d="M${(p[0] + u[0] * r).toFixed(1)} ${(p[1] + u[1] * r).toFixed(1)}A${r} ${r} 0 0 ${sweep} ${(p[0] + v[0] * r).toFixed(1)} ${(p[1] + v[1] * r).toFixed(1)}"/>`; }).join("");
}
function square(at) {
  const [p, a, b] = at, f = (q) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[0] - p[0]) / l * 20, (q[1] - p[1]) / l * 20]; }, u = f(a), v = f(b);
  return `<path class="mark" d="M${p[0] + u[0]} ${p[1] + u[1]}L${p[0] + u[0] + v[0]} ${p[1] + u[1] + v[1]}L${p[0] + v[0]} ${p[1] + v[1]}"/>`;
}
function testPic(name) {
  const q = TESTS[name], u = 36, one = place(q.pts, 140, 165, u), two = place(q.other || M.copy(q.pts, q.k || 1), 500, 165, u, q.k ? -8 : q.other ? 0 : 28, 1);
  const marks = (at, k, c) => q.angles.map((a, i) => arcs(at, a, i + 1)).join("") + (q.right ? square(at) : "") + (q.numbers ? lengths(at, M.sides(q.pts).map((s) => num(s * k)), c, q.sides) : q.sides.map((s, i) => ticks(at[s], at[(s + 1) % 3], i + 1)).join(""));
  return svg(720, 330, path(one, "orig") + path(two, "copy") + marks(one, 1, "o") + marks(two, q.k || 1, "c"), name.replace("2", " ~"));
}
const TRI = [[0, 0], [4, 0], [0, 3]];
function triPic(k, turn, flip) {
  const u = 26, a = place(TRI, 90, 150, u), b = place(M.copy(TRI, k), 330, 150, u, turn, flip ? -1 : 1);
  return svg(480, 300, path(a, "orig") + path(b, "copy") + lengths(a, [4, 5, 3], "o") + lengths(b, [4 * k, 5 * k, 3 * k], "c"));
}
function rectPic(w, h, W, D) {
  const u = 26, box = (x, y) => [[0, 0], [x, 0], [x, y], [0, y]], a = place(box(w, h), 100, 100, u), b = place(box(W, D), 330, 100, u);
  return svg(460, 200, path(a, "orig") + path(b, "copy") + lengths(a, [w, h], "o", [0, 1]) + lengths(b, [W, D], "c", [0, 1]));
}
const twin = (k, turn, s = 1, more = () => "") => () => { const p = SHAPES.trap, a = place(p, 62, 70, 24), b = place(M.copy(p, k, s), 190, 70, 24, turn); return svg(270, 140, path(a, "orig") + path(b, "copy") + more(a, b)); };
const corner = (a, b) => [a, b].map((at) => `<path class="mark" style="stroke-width:9" d="M${at[0]}L${at[1]}"/>`).join("");
const vocab = [
  ["Cong", twin(1, 90)], ["Sim", twin(1.6, 0)],
  ["Side", twin(1.5, 0, 1, corner)],
  ["Ang", () => { const a = place(TESTS.SSS.pts, 60, 75, 17), b = place(TESTS.SSS.pts, 190, 75, 24); return svg(270, 140, path(a, "orig") + path(b, "copy") + arcs(a, 0, 1) + arcs(b, 0, 1)); }],
  ["Factor", nb(`${tint("a", 4)} × ${tint("b", 2)} = ${tint("r", 8)}`)],
  ["Prop", () => nb(`${frac(tint("r", 6), tint("a", 3))} = ${frac(tint("r", 8), tint("a", 4))} = ${tint("b", 2)}`)],
  ["Inc", () => { const a = place(TESTS.SSS.pts, 135, 65, 32); return svg(270, 140, path(a, "orig") + `<path class="mark" style="stroke-width:8" d="M${a[2]}L${a[0]}L${a[1]}"/>` + arcs(a, 0, 1)); }],
  ["Rigid", twin(1, 35)],
  ["Sign", nb(`△ABC ${tint("d", '<span class="cs">≅</span>')} △DEF`)],
];
const L = SimLesson({ id: "match", version: "1.2.0", words: window.MATCH_WORDS, tabs: ["compare", "tests", "tall"], guide: 4, vocab, draw: () => { drawPair(); holdPair(); drawTest(); drawSun(P.at); holdSun(); }, round: () => M.round({ tri: triPic, rects: rectPic, test: testPic }) });
const { t } = L;

/* ---------- Compare ---------- */
let frame = 0;
function drawShapes() {
  // × 3 needs more room, so both shapes are drawn on a smaller scale. on goes from 0 (apart) to 1 (the copy lies on the original): it slides, turns back and flips back.
  const pts = SHAPES[S.shape], two = M.copy(pts, S.k, S.s), e = S.on, u = S.k > 2 ? 16 : 24, turn = S.turn > 180 ? S.turn - 360 : S.turn;
  const a = place(pts, 130, 200, u), b = place(two, 540 + (130 + 50 - 540) * e, 200, u, turn * (1 - e), S.flip ? -1 + 2 * e : 1);
  const move = 50 * e, o = a.map(([x, y]) => [x + move, y]);
  $("#pair").innerHTML = svg(740, 400, path(o, "orig") + path(b, "copy") + (e > 0 ? "" : names(o, "o") + names(b, "c")), `${t("orig")}, ${t("copy")}`);
}
const verdictHtml = (v, shape, k) => `<div class="note ${v}"><span class="big">${t("o_" + v)}</span>${t(v === "neither" && shape === "rect" ? "whyRect" : "why_" + v, { k: tint("b", num(k, 2)) })}</div>`;
function tableHtml(one, two) {
  const a = M.sides(one), b = M.sides(two), A = M.angles(one), B = M.angles(two), n = one.length;
  const row = (name, x, y, how) => `<tr><th>${name}</th><td class="a">${x}</td><td class="r">${y}</td><td>${how}</td></tr>`;
  return `<table class="val"><tr><th></th><th class="a">${t("orig")}</th><th class="r">${t("copy")}</th><th>${t("ratio")}</th></tr>${a.map((x, i) => row("ABCD"[i] + "ABCD"[(i + 1) % n], num(x), num(b[i]), `<span class="b">× ${num(b[i] / x, 2)}</span>`)).join("")}<tr class="gap"><td colspan="4"></td></tr>${A.map((x, i) => { const same = Math.abs(x - B[i]) < 1e-6; return row("∠" + "ABCD"[i], `${Math.round(x)}°`, `${Math.round(B[i])}°`, `<span class="${same ? "y" : "n"}">${same ? "✓ " + t("same") : "✗"}</span>`); }).join("")}</table>`;
}
// Keeps a box as tall as the tallest thing it will show, so the page never jumps
function hold(el, all) {
  if (!el.clientWidth) return;
  const box = document.createElement("div");
  box.className = "probe";
  box.innerHTML = all.map((x) => `<div>${x}</div>`).join("");
  el.append(box);
  const h = Math.ceil(box.getBoundingClientRect().height);
  box.remove();
  el.style.minHeight = `${h}px`;
}
function holdPair() {
  hold($("#verdict"), [verdictHtml("cong", "tri", 1), verdictHtml("sim", "tri", 1.25), verdictHtml("neither", "tri", 1), verdictHtml("neither", "rect", 1)]);
  hold($("#table"), Object.values(SHAPES).map((p) => tableHtml(p, p)));
}
function drawPair() {
  const one = SHAPES[S.shape], two = M.copy(one, S.k, S.s);
  drawShapes();
  $("#kinds").innerHTML = Object.keys(SHAPES).map((s) => `<button class="wide" data-shape="${s}" aria-pressed="${s === S.shape}">${t(s)}</button>`).join("");
  $("#top").textContent = t(S.on > .5 ? "apart" : "onTop");
  $("#flip").textContent = t("flip"); $("#flip").setAttribute("aria-pressed", S.flip);
  $("#verdict").innerHTML = verdictHtml(M.verdict(one, two), S.shape, S.k);
  $("#table").innerHTML = tableHtml(one, two);
}
function change(o) { cancelAnimationFrame(frame); S.on = 0; Object.assign(S, o); L.refresh(); drawPair(); }
$("#kinds").onclick = (e) => { const b = e.target.closest("button"); if (b) { change({ shape: b.dataset.shape }); $(`#kinds [data-shape="${S.shape}"]`).focus(); } };
L.stepper($("#k"), { tone: "b", name: "size", get: () => KS.indexOf(S.k), set: (i) => change({ k: KS[i] }), min: 0, max: KS.length - 1, show: (i) => `× ${KS[i]}` });
L.stepper($("#s"), { tone: "l", name: "stretch", get: () => STR.indexOf(S.s), set: (i) => change({ s: STR[i] }), min: 0, max: STR.length - 1, show: (i) => `× ${STR[i]}` });
L.stepper($("#turn"), { tone: "r", name: "turnBy", get: () => S.turn, set: (turn) => change({ turn }), min: 0, max: 345, step: 15, show: (x) => `${x}°` });
$("#flip").onclick = () => change({ flip: !S.flip });
$("#top").onclick = () => {
  cancelAnimationFrame(frame);
  const from = S.on, to = from > .5 ? 0 : 1, begin = performance.now(), time = calm.matches ? 1 : 1100;
  $("#top").textContent = t(to ? "apart" : "onTop");
  L.beep(500, .12);
  const go = (now) => {
    const x = Math.min(1, Math.max(0, (now - begin) / time)), ease = x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2;
    S.on = from + (to - from) * ease;
    drawShapes();
    if (x < 1) frame = requestAnimationFrame(go);
    else if (to && M.verdict(SHAPES[S.shape], M.copy(SHAPES[S.shape], S.k, S.s)) === "cong") L.win();
  };
  frame = requestAnimationFrame(go);
};

let wide = 0;
new ResizeObserver(() => { const w = $("#verdict").clientWidth; if (!w || w === wide) return; wide = w; setTimeout(holdPair); }).observe($("#verdict"));
document.fonts?.ready.then(holdPair);

/* ---------- Triangle tests ---------- */
function drawTest() {
  const label = (k) => k.replace("2", "");
  $("#groups").innerHTML = ["cong", "sim", "none"].map((g) => `<div class="${g}"><b>${t("g_" + g)}</b><div class="chips">${Object.keys(TESTS).filter((k) => TESTS[k].group === g).map((k) => `<button data-test="${k}" aria-pressed="${k === T.name}">${label(k)}</button>`).join("")}</div></div>`).join("");
  $("#two").innerHTML = testPic(T.name);
  const { group } = TESTS[T.name];
  $("#about").innerHTML = `<div class="big d">${label(T.name)}</div><p class="mid sub">${t("n_" + T.name)}</p><p>${t("d_" + T.name)}</p><div class="note ${group === "none" ? "no" : "ok"} mid"><b>${t("r_" + group)}</b></div><p class="sub">${t(TESTS[T.name].numbers ? "lens" : "marks")}</p>`;
}
$("#groups").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; T.name = b.dataset.test; drawTest(); $(`[data-test="${T.name}"]`).focus(); };

/* ---------- Tree height ----------
   The tree's shadow is any whole number, so the scale factor can be a decimal or a fraction. */
// top ÷ bottom, exact: a decimal when it ends (13 ÷ 8 = 1.625), a fraction when it does not (13 ÷ 3)
function exact(top, bottom) {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a), g = gcd(top, bottom), n = top / g, d = bottom / g, ends = Number.isInteger(1000 / d);
  return { ends, value: n / d, html: (tone) => (ends ? tint(tone, num(n / d, 3)) : frac(tint(tone, n), tint(tone, d))), about: ends ? "" : ` ≈ ${num(n / d, 2)}`, near: ends ? num(n / d, 3) : `≈ ${num(n / d, 2)}` };
}
function sunSteps({ h, w, tree }) {
  const a = (x) => tint("a", x), r = (x) => tint("r", x), k = exact(tree, w), H = exact(h * tree, w), o = k.html("b"), d = H.html("d");
  return [
    { t: t("t0"), why: t("t0w") },
    { t: t("t1"), m: nb(`${r(tree)} ÷ ${a(w)} = ${o}${k.about}`), why: t("t1w", { k: o }) },
    { t: t("t2"), m: nb(`${a(h)} × ${o} = ${d}${H.about} ft`), why: t("t2w") },
    { t: t("t3"), m: H.ends && k.ends ? nb(`${frac(d, a(h))} = ${frac(r(tree), a(w))} = ${o}`) : `${nb(`${d} ÷ ${a(h)} = ${o}`)}<br>${nb(`${r(tree)} ÷ ${a(w)} = ${o}`)}`, why: t("t3w") },
  ];
}
function drawSun(i) {
  const { h, w, tree } = G, height = exact(h * tree, w), W = 760, u = Math.min(560 / (w + tree), 285 / Math.max(h, height.value)), base = 350, x1 = 60, sw = w * u, bw = tree * u, x2 = x1 + sw + 110, H = h * u, B = height.value * u;
  const angle = (x, y, rise, run) => { const l = Math.hypot(rise, run), r = Math.min(30, run * .7); return `<path class="mark" d="M${(x - r).toFixed(1)} ${y}A${r} ${r} 0 0 1 ${(x - run / l * r).toFixed(1)} ${(y - rise / l * r).toFixed(1)}"/>`; };
  let s = `<rect class="sky" width="${W}" height="${base}" rx="16"/><rect class="ground" y="${base}" width="${W}" height="60"/><circle cx="715" cy="42" r="26" fill="#ffc93c"/>`;
  s += `<path class="shade" d="M${x1} ${base}h${sw}M${x2} ${base}h${bw}"/><path class="ray" d="M${x1} ${base - H}L${x1 + sw} ${base}M${x2} ${base - B}L${x2 + bw} ${base}"/>`;
  const hd = H * .12, rx = Math.min(46, B * .25);
  s += `<circle class="face" cx="${x1}" cy="${base - H + hd}" r="${hd}"/><path class="body" stroke-width="${Math.max(3, H * .07)}" d="M${x1} ${base - H + 2 * hd}V${base - H * .4}M${x1 - H * .16} ${base - H * .5}L${x1} ${base - H * .7}L${x1 + H * .16} ${base - H * .5}M${x1 - H * .13} ${base - 2}L${x1} ${base - H * .4}L${x1 + H * .13} ${base - 2}"/>`;
  s += `<rect class="trunk" x="${x2 - B * .035}" y="${base - B * .45}" width="${B * .07}" height="${B * .45}"/><ellipse class="leaf" cx="${x2}" cy="${base - B * .66}" rx="${rx}" ry="${B * .34}"/>`;
  if (i >= 0) s += angle(x1 + sw, base, H, sw) + angle(x2 + bw, base, B, bw);
  s += `<text class="t" x="${x1 - 30}" y="${base - H - 10}" style="text-anchor:start">${h} ft</text><text class="t" x="${x1 + sw / 2}" y="${base + 38}">${w} ft</text><text class="t" x="${x2 + bw / 2}" y="${base + 38}">${tree} ft</text><text class="t k" x="${x2}" y="${base - B - 10}">${i >= 2 ? height.near : "?"} ft</text>`;
  $("#sun").innerHTML = svg(W, 410, s, t("tall"));
  $("#list").innerHTML = SimLesson.steps(sunSteps(G), i);
  $("#st").value = tree;
  $("#st").setAttribute("aria-label", t("treeS"));
}
// Room for all four steps from the start
const holdSun = () => hold($("#list"), [2, 3, 4, 5, 6, 7, 8].flatMap((w) => Array.from({ length: 40 }, (_, i) => ({ h: 6, w, tree: i + 1 }))).map((g) => `<ol class="steps">${SimLesson.steps(sunSteps(g), 3)}</ol>`));
let listWide = 0;
new ResizeObserver(() => { const w = $("#list").clientWidth; if (!w || w === listWide) return; listWide = w; setTimeout(holdSun); }).observe($("#list"));
document.fonts?.ready.then(holdSun);
const P = L.player($("#play"), { count: () => 4, draw: drawSun, time: 2800 });
const setG = (o) => { P.stop(); Object.assign(G, o); L.refresh(); drawSun(P.at); };
L.stepper($("#ph"), { tone: "a", name: "myH", get: () => G.h, set: (h) => setG({ h }), min: 3, max: 6, show: (x) => `${x} ft` });
L.stepper($("#pw"), { tone: "a", name: "myS", get: () => G.w, set: (w) => setG({ w }), min: 2, max: 8, show: (x) => `${x} ft` });
L.stepper($("#tk"), { tone: "r", name: "treeS", get: () => G.tree, set: (tree) => setG({ tree }), min: 1, max: 40, show: (x) => `${x} ft` });
$("#st").oninput = (e) => setG({ tree: +e.target.value });
P.show(0);
L.start();
}
