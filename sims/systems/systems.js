/* Systems of Linear Equations. The math is in math.js, every word in words.js, the plane in js/plane.js, the shared parts in js/lesson.js. */
{
const M = window.SystemMath, { $, $$, frac, nb, tint, minus } = SimLesson, { Q, val } = M;
const P = SimPlane({ G: 8, U: 26, every: 2 }), { G } = P, V = ["x", "y"], TONE = ["a", "r"];
const fr = (v) => (Array.isArray(v) ? v : Q(v));
const q = (v) => { const [n, d] = fr(v); return d === 1 ? minus(n) : `${n < 0 ? "−" : ""}${frac(Math.abs(n), d)}`; };
const abs = (v) => { const [n, d] = fr(v); return [Math.abs(n), d]; }, low = (v) => fr(v)[0] < 0, zero = (v) => !fr(v)[0];
const bare = (v, u) => { const a = abs(v); return `${a[0] === a[1] ? "" : q(a)}${u}`; };                          // "3x", or "x" for 1
const letter = (u, color) => (color ? tint(TONE[u], V[u]) : V[u]);
// Terms joined with + and −. A term is [number, text without its sign].
const join = (list) => list.map(([v, s], i) => `${i ? (low(v) ? " − " : " + ") : low(v) ? "−" : ""}${s}`).join("") || "0";
const eq = (E, color) => nb(`${join([0, 1].filter((u) => E[u]).map((u) => [E[u], bare(E[u], letter(u, color))]))} = ${minus(E[2])}`);
const ln = (m, b) => nb(`y = ${join([m && [m, bare(m, "x")], (b || !m) && [b, q(abs(b))]].filter(Boolean))}`);
// K·u + C, written the natural way: 7 − 2x, 2x + 7, 2x − 7. fill puts a number in place of the letter.
function expr(K, C, u, fill) {
  const k = !zero(K) && [K, fill === undefined ? bare(K, letter(u, true)) : `${abs(K)[0] === abs(K)[1] ? "" : q(abs(K))}(${tint(TONE[u], q(fill))})`], c = (!zero(C) || !k) && [C, q(abs(C))];
  return join((low(K) && !low(C) ? [c, k] : [k, c]).filter(Boolean));
}
const p = (x, y) => nb(`(${tint("a", q(x))}, ${tint("r", q(y))})`), plainP = (x, y) => nb(`(${q(x)}, ${q(y)})`), brace = (a, b) => `<div class="two-eq">${a}<br>${b}</div>`;

/* ---------- Vocabulary and practice ---------- */
const plot = (lines, dot, mini) => P.svg(P.grid(mini) + lines.map(([m, b], i) => P.line(m, b, i ? "two" : "")).join("") + (dot ? P.pt(...dot, "") : ""), "", mini ? "mini" : "");
const sys = () => brace(eq([1, 1, 5], true), eq([1, -1, 1], true));
const vocab = [
  ["System", sys], ["Sol", () => `${sys()}${p(3, 2)}`], ["Cross", () => plot([[1, 0], [-1, 6]], [3, 3], true)],
  ["Var", () => `<span class="huge">${tint("a", "x")} &nbsp; ${tint("r", "y")}</span>`],
  ["Sub", () => `${nb(`y = ${tint("d", "2x")}`)}<br>${nb("x + y = 9")}<br>${nb(`x + ${tint("d", "2x")} = 9`)}`],
  ["Elim", () => `${nb(`x + ${tint("l", "<s>y</s>")} = 5`)}<br>${nb(`x − ${tint("l", "<s>y</s>")} = 1`)}<br>${nb("2x = 6")}`],
  ["Par", () => plot([[1, 3], [1, -3]], null, true)], ["None", () => brace(ln(2, 3), ln(2, -1))], ["Many", () => brace(eq([1, 1, 3]), eq([2, 2, 6]))],
];
const L = SimLesson({
  id: "systems", version: "1.0.0", words: window.SYSTEM_WORDS, tabs: ["graph", "blocks", "solve"], guide: 4, vocab,
  draw: () => { drawGraph(); drawBlocks(A.at); drawPaper(B.at); }, round: () => M.round({ p: plainP, ln, eq, sys: brace, plot, n: minus }),
});
const { t } = L;

/* ---------- Graph ---------- */
const S = { m1: 1, b1: 1, m2: -1, b2: 5 }, KINDS = { one: [1, 1, -1, 5], none: [2, 3, 2, -3], many: [1, 2, 1, 2] };
const kindNow = () => (S.m1 !== S.m2 ? "one" : S.b1 === S.b2 ? "many" : "none");
function drawGraph() {
  const { m1, b1, m2, b2 } = S, kind = kindNow(), x = Q(b2 - b1, m1 - m2 || 1), y = M.add(M.mul(Q(m1), x), Q(b1)), seen = Math.abs(val(x)) <= G && Math.abs(val(y)) <= G;
  const hit = (n, m, b) => P.line(m, b, "grab ln-hit").replace("<path", `<path data-grab="${n}" tabindex="0" role="slider" aria-label="${t("line" + n)}" aria-valuemin="-7" aria-valuemax="7" aria-valuenow="${b}"`);
  let s = P.grid() + P.line(m1, b1, "") + P.line(m2, b2, kind === "many" ? "two over" : "two") + P.pt(0, b1, "l1") + (kind === "many" ? "" : P.pt(0, b2, "l2")) + hit(1, m1, b1) + hit(2, m2, b2);
  if (kind === "one" && seen) { const [cx, cy] = [val(x), val(y)]; s += `<g pointer-events="none">${P.pt(cx, cy)}${x[1] === 1 && y[1] === 1 ? P.tag(cx, cy, `(${minus(x[0])}, ${minus(y[0])})`) : ""}</g>`; }
  P.put($("#g"), P.svg(s, t("graph")));
  $("#e1").innerHTML = ln(m1, b1);
  $("#e2").innerHTML = ln(m2, b2);
  $("#found").innerHTML = `<h3>${t("k" + kind)}</h3>${kind === "one" ? `<p class="big">${p(x, y)}</p>` : ""}<p>${t(kind === "one" ? (seen ? "crossW" : "crossOff") : kind + "W")}</p>`;
  $("#kinds").innerHTML = Object.keys(KINDS).map((k) => `<button class="wide" data-k="${k}" aria-pressed="${k === kind}">${t("k" + k)}</button>`).join("");
}
function change(o) {
  const was = kindNow();
  Object.assign(S, o);
  if (kindNow() !== was) L.beep({ one: 660, none: 330, many: 520 }[kindNow()], .14);
  L.refresh();
  drawGraph();
}
$("#kinds").onclick = (e) => { const k = e.target.dataset.k; if (!k) return; const [m1, b1, m2, b2] = KINDS[k]; change({ m1, b1, m2, b2 }); $(`[data-k="${k}"]`).focus(); };
[1, 2].forEach((n) => {
  L.stepper($("#m" + n), { tone: n === 1 ? "d" : "b", name: "slope", get: () => S["m" + n], set: (v) => change({ ["m" + n]: v }), min: -4, max: 4 });
  L.stepper($("#b" + n), { tone: n === 1 ? "d" : "b", name: "yInt", get: () => S["b" + n], set: (v) => change({ ["b" + n]: v }), min: -7, max: 7 });
});
let off = 0;                                             // how far from the line the finger was when it started
const slide = (n, b) => { b = Math.max(-7, Math.min(7, Math.round(b))) || 0; if (b !== S["b" + n]) change({ ["b" + n]: b }); };
P.drag($("#g"), {
  moved: (n, x, y, first) => { const b = y - S["m" + n] * x; if (first) off = b - S["b" + n]; else slide(n, b - off); },
  key: (n, dx, dy) => slide(n, S["b" + n] + (dy || dx)),
});

/* ---------- Blocks ---------- */
let K = { x: 3, y: 2, one: [2, 1], two: [1, 1] };
function drawBlocks(i) {
  const { one, two } = K, real = [K.x, K.y], u = one[0] > two[0] ? 0 : 1, v = 1 - u, extra = one[u] - two[u], total = (r) => r[0] * K.x + r[1] * K.y, [c1, c2] = [total(one), total(two)], got = i >= 4 ? [0, 1] : i >= 3 ? [u] : [];
  const row = (r, first) => `<div class="brow">${[0, 1].map((w) => Array.from({ length: r[w] }, (_, j) => {
    const same = first && j >= r[w] - two[w], cls = i === 1 && (same || !first) ? " same" : i >= 2 && same ? ` gone${i === 2 ? "" : " still"}` : got.includes(w) && (i === 3 ? w === u : w === v) ? " new" : "";
    return `<span class="blk ${V[w]}${cls}">${got.includes(w) ? real[w] : V[w]}</span>`;
  }).join("")).join("")}<span class="sum">= ${first && i >= 2 ? c1 - c2 : first ? c1 : c2}</span></div>`;
  $("#rows").innerHTML = row(one, true) + row(two, false);
  const rest = c2 - two[u] * real[u], share = (sum, n) => (n > 1 ? `<br>${nb(`${sum} ÷ ${n} = ${sum / n}`)}` : "");
  const say = [
    [t("b0"), t("b0w")], [t("b1"), t("b1w")], [t("b2"), nb(`${c1} − ${c2} = ${c1 - c2}`)],
    [nb(`${letter(u, true)} = ${real[u]}`), extra > 1 ? nb(`${c1 - c2} ÷ ${extra} = ${real[u]}`) : t("b3w")],
    [`${nb(`${tint("a", "x")} = ${K.x}`)}, &nbsp;${nb(`${tint("r", "y")} = ${K.y}`)}`, `${t("b4w")} ${nb(`${c2} − ${two[u] * real[u]} = ${rest}`)}${share(rest, two[v])}`],
  ][i];
  $("#tell").innerHTML = `<h3>${say[0]}</h3><p>${say[1]}</p>`;
}
const A = L.player($("#play"), { count: () => 5, draw: drawBlocks, time: 2600 });
$("#newB").onclick = () => { K = M.blocks(); A.stop(); A.show(0); };

/* ---------- Solve ---------- */
let E = [[2, 1, 7], [1, -1, 2]], how = "elim", plan = M.paper(E, how);
$("#typed").innerHTML = E.map((_, i) => `<div class="type"><input type="text" maxlength="4" autocomplete="off" class="a" data-c="x"><span class="a">x</span>+<input type="text" maxlength="4" autocomplete="off" class="r" data-c="y"><span class="r">y</span>=<input type="text" maxlength="4" autocomplete="off" data-c="="></div>`).join("");
const inputs = $$("#typed input");
const fill = () => inputs.forEach((f, i) => { f.value = minus(E[Math.floor(i / 3)][i % 3]); f.removeAttribute("aria-invalid"); });
// The rows each step adds to the paper. A row: { x, y } for two columns or { l } for one, then r and tip.
function rowsOf(s) {
  const two = (e, tip, cut) => { const a = !zero(e[0]) && bare(e[0], letter(0, true)), b = !zero(e[1]) && bare(e[1], letter(1, true)); return { x: a ? `${low(e[0]) ? "−" : ""}${a}` : "", y: b ? `${a ? (low(e[1]) ? "− " : "+ ") : low(e[1]) ? "−" : ""}${b}` : a ? "" : "0", r: minus(e[2]), tip, cut }; };
  const is = (u, v) => ({ l: letter(u, true), r: tint(TONE[u], q(v)) }), times = (n, v, u) => `${abs(n)[0] === abs(n)[1] ? "" : q(abs(n))}(${u === undefined ? v : tint(TONE[u], q(v))})`;
  // Equation e with something in place of letter w
  const swap = (e, w, text) => join([0, 1].filter((k) => E[e][k]).map((k) => [E[e][k], k === w ? text : bare(E[e][k], letter(k, true))]));
  switch (s.id) {
    case "show": return E.map((e, i) => two(e, `(${i + 1})`));
    case "match": return s.rows.map((e, i) => two(e, s.k[i] > 1 ? `(${i + 1}) × ${s.k[i]}` : `(${i + 1})`));
    case "join": return [{ ...two(s.row, t(s.op === "+" ? "added" : "taken")), rule: true }];
    case "single": return [two(E[s.e], `(${s.e + 1})`)];
    case "divide": return [...(s.moved ? [{ l: join([[s.k, bare(s.k, letter(s.u, true))]]), r: q(s.c) }] : []), ...(fr(s.k)[0] === fr(s.k)[1] ? [] : [is(s.u, s.value)])];
    case "alone": return [{ l: letter(s.v, true), r: expr(s.K, s.C, s.u), tip: `(${s.e + 1})` }];
    case "into": return [{ l: swap(s.e, s.v, times(E[s.e][s.v], expr(s.K, s.C, s.u))), r: minus(E[s.e][2]), tip: `(${s.e + 1})` }];
    case "tidy": return [{ l: expr(s.k, s.n, s.u), r: q(s.c) }];
    case "back": return [...(E[s.e][s.u] ? [{ l: swap(s.e, s.u, times(E[s.e][s.u], s.value, s.u)), r: minus(E[s.e][2]), tip: `(${s.e + 1})` }] : []), ...(s.k === 1 ? [] : [{ l: join([[s.k, bare(s.k, letter(s.v, true))]]), r: q(s.left) }]), is(s.v, s.other)];
    case "backIn": return [...(zero(s.K) ? [] : [{ l: letter(s.v, true), r: expr(s.K, s.C, s.u, s.value) }]), is(s.v, s.other)];
    case "end": return s.kind === "one" ? E.map((e, i) => ({ l: join([0, 1].filter((k) => e[k]).map((k) => [e[k], times(e[k], [s.x, s.y][k], k)])), r: `${minus(e[2])} <b class="r">✓</b>`, tip: `(${i + 1})` })) : [];
  }
  return [];
}
function sayStep(s) {
  const v = (k) => letter(s[k], true), n = s.e === undefined ? "" : s.e + 1;
  switch (s.id) {
    case "show": return [t("p0"), t("p0w")];
    case "match": return [t("pMatch", { v: v("v") }), t("pMatchW")];
    case "join": return [t(s.op === "+" ? "pAdd" : "pTake"), s.row[s.u] ? t("pGone", { v: v("v") }) : t("pBoth")];
    case "single": return [t("pOne", { u: v("u"), n }), t("pOneW")];
    case "divide": return [t("pFind", { v: v("u") }), fr(s.k)[0] === fr(s.k)[1] ? t("pMove") : t(s.moved ? "pMoveDiv" : "pDiv", { k: q(s.k) })];
    case "alone": return [t("pAlone", { v: v("v") }), t("pAloneW", { n })];
    case "into": return [t("pInto", { n }), t("pIntoW", { v: v("v"), e: nb(expr(s.K, s.C, s.u)) })];
    case "tidy": return [t("pTidy"), t("pTidyW")];
    case "back": return [t("pFind", { v: v("v") }), E[s.e][s.u] ? t("pBack", { u: v("u"), a: q(s.value), n }) : t("pUse", { n })];
    case "backIn": return [t("pFind", { v: v("v") }), t("pBackIn", { u: v("u"), a: q(s.value), e: nb(`${v("v")} = ${expr(s.K, s.C, s.u)}`) })];
    default: return s.kind === "one" ? [`<span class="ans">${p(s.x, s.y)}</span>`, t("pDone")] : [`<span class="ans">${t("k" + s.kind)}</span>`, t(s.kind === "none" ? "pNever" : "pAlways")];
  }
}
function drawPaper(i) {
  const joinAt = plan.findIndex((s) => s.id === "join"), last = Math.min(i, plan.length - 1), end = plan[last];
  $("#how").innerHTML = ["elim", "sub"].map((k) => `<button class="wide" data-h="${k}" aria-pressed="${k === how}">${t(k)}</button>`).join("");
  $("#paper").innerHTML = `<table>${plan.slice(0, last + 1).map((s, j) => rowsOf(s).map((r) => {
    const cut = joinAt > 0 && last >= joinAt && j === joinAt - 1 ? plan[joinAt] : null, wipe = (k) => (cut && (cut.v === k || !cut.row[cut.u]) ? ' class="c"' : "");
    const cell = (k, s_) => `<td${wipe(k)}>${s_ && wipe(k) ? `<span class="cut">${s_}</span>` : s_}</td>`;
    return `<tr class="${j === last ? "on in" : ""}${r.rule ? " rule" : ""}">${r.l === undefined ? cell(0, r.x) + cell(1, r.y) : `<td colspan="2">${r.l}</td>`}<td class="eq">=</td><td class="rhs">${r.r}</td><td class="tip">${r.tip || ""}</td></tr>`;
  }).join("")).join("")}</table>`;
  const [title, why] = sayStep(end);
  $("#now").innerHTML = `<h3>${title}</h3><p>${why}</p>`;
  inputs.forEach((f, k) => f.setAttribute("aria-label", t("box", { n: k < 3 ? 1 : 2, c: f.dataset.c })));
  if ($("#bad").textContent) read();
}
const B = L.player($("#play2"), { count: () => plan.length, draw: drawPaper, time: 2600 });
function startOver() { plan = M.paper(E, how); B.stop(); B.show(0); }
// Reads the boxes. A wrong box shows a message and hides the paper.
function read() {
  const n = inputs.map((f) => { const s = f.value.trim().replace(/[−–]/g, "-"); return /^-?\d+$/.test(s) ? Number(s) || 0 : null; }), rows = [n.slice(0, 3), n.slice(3)], flat = rows.map((r) => r[0] === 0 && r[1] === 0);
  inputs.forEach((f, i) => { const bad = n[i] === null || (flat[Math.floor(i / 3)] && i % 3 < 2); if (bad) f.setAttribute("aria-invalid", "true"); else f.removeAttribute("aria-invalid"); });
  const wrong = n.includes(null) ? "badNum" : flat.includes(true) ? "badZero" : "";
  $("#bad").textContent = wrong && t(wrong);
  ["#play2", "#now", "#paper"].forEach((s) => { $(s).hidden = !!wrong; });
  return wrong ? null : rows;
}
$("#typed").addEventListener("input", () => { const r = read(); if (r) { E = r; startOver(); } else B.stop(); });
$("#how").onclick = (e) => { const h = e.target.dataset.h; if (!h) return; how = h; startOver(); $(`[data-h="${h}"]`).focus(); };
$("#newS").onclick = () => { E = M.problem(); fill(); read(); startOver(); };

fill();
A.show(0);
B.show(0);
L.start();
}
