/* Linear Equations: y = mx + b. The math is in math.js, every word in words.js, the shared parts in js/lesson.js. */
{
const M = window.LineMath, { $, $$, frac, nb, tint, minus } = SimLesson, { Q, val } = M;
const G = 8, U = 26, SIZE = 2 * G * U + 40, X = (x) => 20 + (x + G) * U, Y = (y) => 20 + (G - y) * U;   // the graph goes from −8 to 8
const q = ([n, d]) => (d === 1 ? minus(n) : `${n < 0 ? "−" : ""}${frac(Math.abs(n), d)}`);
const xTerm = ([n, d]) => (d === 1 && Math.abs(n) === 1 ? `${n < 0 ? "−" : ""}x` : `${q([n, d])}x`);
// y = mx + b the way we write it: no "+ −3", no "1x", no "+ 0"
function eq(m, b, color) {
  const T = color ? (c, s) => tint(c, s) : (_, s) => s, mx = m[0] ? T("d", xTerm(m)) : "", bb = !b[0] && m[0] ? "" : mx ? ` ${b[0] < 0 ? "−" : "+"} ${T("b", q([Math.abs(b[0]), b[1]]))}` : T("b", q(b));
  return nb(`y = ${mx}${bb}`);
}
const pt = (x, y) => nb(`(${tint("a", minus(x))}, ${tint("r", typeof y === "string" ? y : minus(y))})`), paren = (x) => (x < 0 ? `(${minus(x)})` : minus(x));

/* ---------- The graph ---------- */
const at = (x, y) => `${X(x).toFixed(1)} ${Y(y).toFixed(1)}`;
function grid(mini) {
  let s = "";
  for (let i = -G; i <= G; i += mini ? 2 : 1) s += `<path class="cell" d="M${at(i, -G)}V${Y(G)}M${at(-G, i)}H${X(G)}"/>`;
  s += `<path class="axis" d="M${at(-G - .4, 0)}H${X(G + .4)}M${at(0, -G - .4)}V${Y(G + .4)}"/>`;
  if (!mini) { for (let i = -G; i <= G; i += 2) if (i) s += `<text x="${X(i)}" y="${Y(0) + 14}">${minus(i)}</text><text x="${X(0) - 13}" y="${Y(i)}">${minus(i)}</text>`; s += `<text class="ax" x="${X(G) + 11}" y="${Y(0) - 15}">x</text><text class="ay" x="${X(0) + 15}" y="${Y(G) - 8}">y</text>`; }
  return s;
}
// The part of the line that fits on the graph
function segment(m, b, cls) {
  const k = val(m), c = val(b), cut = (y) => (y - c) / k, xs = [-G, G].map((x) => { const y = k * x + c; return Math.abs(y) <= G ? x : cut(Math.sign(y) * G); });
  if (Math.abs(k) < 1e-9 ? Math.abs(c) > G : xs[0] >= xs[1]) return "";
  return `<path class="${cls}" d="M${at(xs[0], k * xs[0] + c)}L${at(xs[1], k * xs[1] + c)}"/>`;
}
const dot = (x, y, cls = "") => (Math.abs(x) <= G && Math.abs(y) <= G ? `<circle class="pt ${cls}" cx="${X(x)}" cy="${Y(y)}" r="7.5"/>` : "");
const svg = (s, alt, cls = "") => `<svg class="fig plane ${cls}" viewBox="0 0 ${SIZE} ${SIZE}" role="group" aria-label="${alt}">${s}</svg>`;
// Points you can land on by starting at b and using rise and run
const stops = (m, b) => { const out = []; for (let i = -16; i <= 16; i += 1) { const x = i * m[1], y = val(b) + i * m[0]; if (Math.abs(x) <= G && Math.abs(y) <= G) out.push([x, y]); } return out; };
const plot = (m, b, { mini, points } = {}) => svg(grid(mini) + segment(m, b, "line") + (points ? stops(m, b).map(([x, y]) => dot(x, y, x ? "" : "b")).join("") : "") + (mini ? `<circle class="dotb" cx="${X(0)}" cy="${Y(val(b))}" r="14"/>` : ""), "y = mx + b", mini ? "mini" : "");
// One step of the slope: right first, then up or down
function stair(x, y, run, rise, words) {
  let s = `<path class="step run" d="M${at(x, y)}H${X(x + run)}"/>`;
  if (rise) s += `<path class="step rise" d="M${at(x + run, y)}V${Y(y + rise)}"/>`;
  if (words) s += `<text class="tag run-t" x="${X(x + run / 2)}" y="${Y(y) + (rise > 0 ? 15 : -15)}">${run}</text>${rise ? `<text class="tag rise-t" x="${X(x + run) + 17}" y="${Y(y + rise / 2)}">${minus(rise)}</text>` : ""}`;
  return s;
}
const table = (rows) => `<table class="val"><tr><th class="a">x</th>${rows.map(([x]) => `<td class="a">${minus(x)}</td>`).join("")}</tr><tr><th class="r">y</th>${rows.map(([, y]) => `<td class="r">${typeof y === "string" ? y : minus(y)}</td>`).join("")}</tr></table>`;

/* ---------- The page ---------- */
const S = { rise: 2, run: 1, b: 1, base: false }, D = { x1: -2, y1: -3, x2: 2, y2: 5 };
// Vocabulary pictures: a close-up of the graph. Only the part the word names is thick and bright.
const v = (x, y) => `${26 + (x + 1) * 34} ${12 + (6 - y) * 34}`, vx = (x) => 26 + (x + 1) * 34, vy = (y) => 12 + (6 - y) * 34;
function closeUp(from, to, extra, quiet) {
  let s = "";
  for (let i = -1; i <= 6; i += 1) s += `<path class="cell" d="M${v(i, -1)}V${vy(6)}M${v(-1, i)}H${vx(6)}"/>`;
  return `<svg class="fig plane word" viewBox="0 0 290 262" aria-hidden="true">${s}<path class="axis" d="M${v(-1, 0)}H${vx(6.2)}M${v(0, -1)}V${vy(6.2)}"/><path class="line${quiet ? " quiet" : ""}" d="M${v(...from)}L${v(...to)}"/>${extra}</svg>`;
}
const spot = (x, y, cls = "") => `<circle class="pt ${cls}" cx="${vx(x)}" cy="${vy(y)}" r="8"/>`;
const tag = (x, y, cls, text) => `<text class="tag ${cls}" x="${x}" y="${y}">${text}</text>`;
// A straight arrow. name is "rise" or "run"; quiet draws it as a thin dashed line.
function arrow(name, quiet) {
  const up = name === "rise", cls = `step ${name}${quiet ? " quiet" : " loud"}`;
  if (quiet) return `<path class="${cls}" d="${up ? `M${v(4, 1)}V${vy(4)}` : `M${v(0, 1)}H${vx(4)}`}"/>`;
  const head = up ? `M${vx(4) - 9} ${vy(4) + 24}L${vx(4)} ${vy(4) + 11}L${vx(4) + 9} ${vy(4) + 24}` : `M${vx(4) - 24} ${vy(1) - 9}L${vx(4) - 11} ${vy(1)}L${vx(4) - 24} ${vy(1) + 9}`;
  return `<path class="${cls}" d="${up ? `M${v(4, 1)}V${vy(4) + 13}` : `M${v(0, 1)}H${vx(4) - 13}`}${head}"/>` + (up ? tag(vx(4) + 46, vy(2.5), "rise-t", "rise = 3") : tag(vx(2), vy(1) + 21, "run-t", "run = 4"));
}
const triangle = (rise, run) => closeUp([-1, .25], [6, 5.5], arrow("run", !run) + arrow("rise", !rise) + spot(0, 1) + spot(4, 4), !(rise && run));
const key = (c, what, name) => `<div class="key ${c}">${what} = ${L.t(name).toLowerCase()}</div>`;
const vocab = [
  ["Lin", () => closeUp([-1, -1], [2.5, 6], spot(0, 1) + spot(1, 3) + spot(2, 5)) + eq([2, 1], [1, 1])],
  ["Form", () => `<div class="huge">y = ${tint("d", "m")}x + ${tint("b", "b")}</div>${key("d", "m", "vSlope")}${key("b", "b", "vInt")}`],
  ["Slope", () => `${triangle(true, true)}${nb(`${tint("d", "m")} = ${frac(tint("r", "rise"), tint("a", "run"))} = ${frac(tint("r", 3), tint("a", 4))}`)}`],
  ["Int", () => closeUp([-1, 2], [3, 6], spot(0, 3, "b big") + tag(vx(0) + 40, vy(3) + 8, "b-t", "(0, 3)")) + eq([1, 1], [3, 1], true)],
  ["Rise", () => triangle(true, false)], ["Run", () => triangle(false, true)],
  ["Coef", () => `<div class="huge">y = ${tint("d", "3")}x + 5</div>${key("d", "3", "vCoef")}`], ["Const", () => `<div class="huge">y = 3x + ${tint("b", "5")}</div>${key("b", "5", "vConst")}`],
  ["Prop", () => closeUp([-.5, -1], [3, 6], spot(0, 0, "b big") + tag(vx(0) + 42, vy(0) - 17, "b-t", "(0, 0)")) + eq([2, 1], [0, 1], true)],
];
const L = SimLesson({
  id: "linear", version: "1.0.2", words: window.LINE_WORDS, tabs: ["see", "two"], guide: 4, vocab,
  draw: () => { drawLine(P.at); drawTwo(T.at); }, round: () => M.round({ q, eq, n: minus, p: paren, f: frac, x: xTerm, plot, table }),
});
const { t } = L;
const slope = () => Q(S.rise, S.run);

/* ---------- Graph a line ---------- */
function drawLine(i) {
  const m = slope(), b = Q(S.b), { rise, run } = S, end = i >= 3, all = stops([rise, run], b);
  let s = grid();
  if (S.base && S.b) s += segment(m, [0, 1], "base");
  if (i >= 2) s += stair(0, S.b, run, rise, true);
  if (end) { s += segment(m, b, `line${fresh ? " grow" : ""}`) + all.map(([x, y]) => dot(x, y)).join(""); }
  if (i >= 1) s += dot(0, S.b, "b") + `<text class="tag b-t" x="${X(0) - 34}" y="${Y(S.b) - (rise > 0 ? 15 : -15)}">b = ${minus(S.b)}</text>`;
  if (i === 2) s += dot(run, S.b + rise);
  const seen = Math.abs(S.b + rise) <= G;
  s += `<circle class="halo b" cx="${X(0)}" cy="${Y(S.b)}" r="15"/><circle class="grab" data-grab="b" tabindex="0" role="slider" aria-label="${t("bName")}" aria-valuemin="-6" aria-valuemax="6" aria-valuenow="${S.b}" cx="${X(0)}" cy="${Y(S.b)}" r="21"/>`;
  if (i >= 2 && seen) s += `<circle class="halo" cx="${X(run)}" cy="${Y(S.b + rise)}" r="15"/><circle class="grab" data-grab="m" tabindex="0" role="slider" aria-label="${t("rise")}" aria-valuemin="-8" aria-valuemax="8" aria-valuenow="${rise}" cx="${X(run)}" cy="${Y(S.b + rise)}" r="21"/>`;
  put("#graph", svg(s, t("graph")));
  $("#eq").innerHTML = eq(m, b, true);
  const slopeText = m[1] === run && m[0] === rise ? `${nb(`${tint("d", "m")} = ${frac(minus(rise), run)}${run === 1 ? ` = ${minus(rise)}` : ""}`)}` : nb(`${tint("d", "m")} = ${frac(minus(rise), run)} = ${q(m)}`), x = run * 2, y = M.yAt(m, b, x);
  const sum = `${q(m)} × ${x} ${S.b < 0 ? "−" : "+"} ${Math.abs(S.b)}`;
  const list = [
    { t: t("s0"), m: `${slopeText} &nbsp; ${nb(`${tint("b", "b")} = ${minus(S.b)}`)}`, why: t("s0w") },
    { t: t("s1"), why: t("s1w", { p: pt(0, S.b) }) },
    { t: t("s2"), why: rise ? t(rise > 0 ? "up" : "down", { s: tint("a", run), r: tint("r", Math.abs(rise)) }) : t("flat") },
    { t: t("s3"), why: `${t("s3w")} ${S.b ? t(S.b > 0 ? "shiftUp" : "shiftDown", { n: Math.abs(S.b) }) : t("prop")}` },
    { t: t("s4"), m: nb(`y = ${sum} = ${q(y)}`), why: t("s4w", { p: pt(x, q(y)) }) },
  ];
  $("#list").innerHTML = SimLesson.steps(list, i);
  $("#tab").innerHTML = end ? table([-2, -1, 0, 1, 2].map((k) => { const v = k * m[1]; return [v, q(M.yAt(m, b, v))]; })) : "";
  $("#base").setAttribute("aria-pressed", S.base);
  $("#base").disabled = !S.b;
}
let fresh = false;                                       // the line grows only when a step shows it for the first time
const P = L.player($("#play"), { count: () => 5, draw: (i) => { fresh = i === 3; drawLine(i); fresh = false; }, time: 2600 });
// While the numbers change, the steps card may grow but not shrink. A shorter page would make the screen jump.
const hold = (tab) => { const card = $(`${tab} .side`); card.style.minHeight = `${card.offsetHeight}px`; };
const letGo = () => $$(".side").forEach((card) => { card.style.minHeight = ""; });
addEventListener("resize", letGo);
document.addEventListener("click", (e) => { if (e.target.closest(".tab, .player button")) letGo(); }, true);
$("#lang").addEventListener("change", letGo);
// Changing a number keeps the step the student is on.
function change(o) { hold("#see"); P.stop(); Object.assign(S, o); L.refresh(); drawLine(P.at); }
const box = (q1, o) => L.stepper($(q1), o);
box("#rise", { tone: "r", name: "rise", get: () => S.rise, set: (v) => change({ rise: v }), min: -8, max: 8 });
box("#run", { tone: "a", name: "run", get: () => S.run, set: (v) => change({ run: v }), min: 1, max: 6 });
box("#b", { tone: "b", name: "bName", get: () => S.b, set: (v) => change({ b: v }), min: -6, max: 6 });
$("#base").onclick = () => { S.base = !S.base; drawLine(P.at); };

/* ---------- Two points ---------- */
function drawTwo(i) {
  const { x1, y1, x2, y2 } = D, L2 = M.through([x1, y1], [x2, y2]), twin = x1 === x2 && y1 === y2, left = x1 < x2 ? [x1, y1] : [x2, y2], right = x1 < x2 ? [x2, y2] : [x1, y1];
  let s = grid();
  if (L2) s += stair(...left, right[0] - left[0], right[1] - left[1], true) + (i >= 3 ? segment(L2.m, L2.b, "line") : ""); else if (!twin) s += `<path class="line" d="M${at(x1, -G)}V${Y(G)}"/>`;
  if (i >= 3 && L2 && Math.abs(val(L2.b)) <= G) s += `<circle class="halo b" cx="${X(0)}" cy="${Y(val(L2.b))}" r="13"/>`;
  [[x1, y1, "one"], [x2, y2, ""]].forEach(([x, y, c], j) => { s += `${dot(x, y, c)}<text class="tag" x="${X(x)}" y="${Y(y) - 19}">(${minus(x)}, ${minus(y)})</text><circle class="halo ${j ? "" : "b"}" cx="${X(x)}" cy="${Y(y)}" r="15"/><circle class="grab" data-grab="${j + 1}" tabindex="0" role="img" aria-label="${t("p" + (j + 1))} (${minus(x)}, ${minus(y)})" cx="${X(x)}" cy="${Y(y)}" r="21"/>`; });
  put("#graph2", svg(s, t("graph")));
  if (!L2) { $("#eq2").innerHTML = twin ? "" : nb(`x = ${minus(x1)}`); $("#list2").innerHTML = SimLesson.steps([{ why: twin ? t("same") : t("vert", { x: minus(x1) }) }], 0); return; }
  const { m, b } = L2, mx = M.mul(m, Q(x1)), raw = frac(minus(y2 - y1), minus(x2 - x1)), simple = q(m);
  const list = [
    { t: t("t1"), m: `${nb(`${tint("d", "m")} = ${frac("y₂ − y₁", "x₂ − x₁")}`)} ${nb(`= ${frac(`${minus(y2)} − ${paren(y1)}`, `${minus(x2)} − ${paren(x1)}`)}`)} ${nb(`= ${raw}`)}${raw === simple ? "" : ` ${nb(`= ${simple}`)}`}`, why: t("t1w") },
    { t: t("t2"), m: nb(`${tint("r", minus(y1))} = ${q(m)} × ${tint("a", paren(x1))} + ${tint("b", "b")}`), why: t("t2w", { x: minus(x1), y: minus(y1) }) },
    { t: t("t3"), m: `${nb(`${minus(y1)} = ${q(mx)} + ${tint("b", "b")}`)}<br>${nb(`${tint("b", "b")} = ${minus(y1)} ${mx[0] < 0 ? "+" : "−"} ${q([Math.abs(mx[0]), mx[1]])} = ${q(b)}`)}` },
    { t: t("t4"), m: eq(m, b, true), why: t("t4w") },
  ];
  $("#eq2").innerHTML = i >= 3 ? eq(m, b, true) : "y = mx + b";
  $("#list2").innerHTML = SimLesson.steps(list, i);
}
const T = L.player($("#play2"), { count: () => (D.x1 === D.x2 ? 1 : 4), draw: drawTwo, time: 2800 });
function move(o) { hold("#two"); T.stop(); Object.assign(D, o); L.refresh(); if (D.x1 === D.x2) T.show(0); else { drawTwo(T.at); T.words(); } }
["x1", "y1", "x2", "y2"].forEach((k) => box("#" + k, { tone: k[0] === "x" ? "a" : "r", name: k[0] === "x" ? "nameX" : "nameY", get: () => D[k], set: (v) => move({ [k]: v }), min: -8, max: 8 }));

/* ---------- Dragging the dots, with a mouse, a finger or the arrow keys ---------- */
// Drawing again makes new circles, so the one with the keyboard focus gets it back.
function put(where, html) {
  const box_ = $(where), had = box_.contains(document.activeElement) && document.activeElement.dataset.grab;
  box_.innerHTML = html;
  if (had) box_.querySelector(`[data-grab="${had}"]`)?.focus({ preventScroll: true });
}
const keep = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
function grabTo(name, x, y) {
  if (name === "b") { if (keep(y, -6, 6) !== S.b) change({ b: keep(y, -6, 6) }); return; }
  if (name === "m") { const run = keep(x, 1, 6), rise = keep(y - S.b, -8, 8); if (run !== S.run || rise !== S.rise) change({ run, rise }); return; }
  const o = { ["x" + name]: keep(x, -G, G), ["y" + name]: keep(y, -G, G) };
  if (o["x" + name] !== D["x" + name] || o["y" + name] !== D["y" + name]) move(o);
}
$$("#graph,#graph2").forEach((box_) => {
  let held = null;
  box_.addEventListener("touchstart", (e) => { if (e.target.dataset.grab) e.preventDefault(); }, { passive: false });
  box_.addEventListener("pointerdown", (e) => { held = e.target.dataset.grab || null; if (held) box_.setPointerCapture(e.pointerId); });
  box_.addEventListener("pointermove", (e) => {
    if (!held) return;
    const r = box_.firstElementChild.getBoundingClientRect(), k = SIZE / r.width;
    grabTo(held, Math.round(((e.clientX - r.left) * k - 20) / U - G), Math.round(G - ((e.clientY - r.top) * k - 20) / U));
  });
  ["pointerup", "pointercancel"].forEach((n) => box_.addEventListener(n, () => { held = null; }));
  box_.addEventListener("keydown", (e) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key], g = e.target.dataset.grab;
    if (!d || !g) return;
    e.preventDefault();
    const [x, y] = g === "b" ? [0, S.b] : g === "m" ? [S.run, S.b + S.rise] : [D["x" + g], D["y" + g]];
    grabTo(g, x + d[0], y + d[1]);
  });
});
P.show(3);
T.show(0);
L.start();
}
