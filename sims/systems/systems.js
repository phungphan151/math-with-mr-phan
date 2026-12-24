/* Systems of Linear Equations. The math is in math.js, every word in words.js, the plane in js/plane.js, the shared parts in js/lesson.js. */
{
const M = window.SystemMath, { $, $$, frac, nb, tint, minus } = SimLesson, { Q, val } = M;
const P = SimPlane({ G: 8, U: 26, every: 2 }), { G, X, Y } = P, V = ["x", "y"], TONE = ["a", "r"];
const fr = (v) => (Array.isArray(v) ? v : Q(v));
const q = (v) => { const [n, d] = fr(v); return d === 1 ? minus(n) : `${n < 0 ? "−" : ""}${frac(Math.abs(n), d)}`; };
const abs = (v) => { const [n, d] = fr(v); return [Math.abs(n), d]; }, low = (v) => fr(v)[0] < 0, zero = (v) => !fr(v)[0];
const bare = (v, u) => { const a = abs(v); return `${a[0] === a[1] ? "" : q(a)}${u}`; };                          // "3x", or "x" for 1
const letter = (u, color) => (color ? tint(TONE[u], V[u]) : V[u]);
// Terms joined with + and −. A term is [number, text without its sign].
const join = (list) => list.map(([v, s], i) => `${i ? ` <span class="op">${low(v) ? "−" : "+"}</span> ` : low(v) ? "−" : ""}${s}`).join("") || "0";
const eq = (E, color) => nb(`${join([0, 1].filter((u) => E[u]).map((u) => [E[u], bare(E[u], letter(u, color))]))} = ${minus(E[2])}`);
const ln = (m, b) => nb(`y = ${join([!zero(m) && [m, bare(m, "x")], (!zero(b) || zero(m)) && [b, q(abs(b))]].filter(Boolean))}`);
// K·u + C, written the natural way: 7 − 2x, 2x + 7, 2x − 7. fill puts a number in place of the letter.
function expr(K, C, u, fill) {
  const k = !zero(K) && [K, fill === undefined ? bare(K, letter(u, true)) : `${abs(K)[0] === abs(K)[1] ? "" : q(abs(K))}(${tint(TONE[u], q(fill))})`], c = (!zero(C) || !k) && [C, q(abs(C))];
  return join((low(K) && !low(C) ? [c, k] : [k, c]).filter(Boolean));
}
const p = (x, y) => nb(`(${tint("a", q(x))}, ${tint("r", q(y))})`), plainP = (x, y) => nb(`(${q(x)}, ${q(y)})`), brace = (a, b) => `<div class="two-eq">${a}<br>${b}</div>`;

/* ---------- Vocabulary and practice ---------- */
const plot = (lines, dot, mini) => P.svg(P.grid(mini) + lines.map(([m, b], i) => P.line(m, b, !i ? "" : String(lines[0]) === String(lines[1]) ? "two over" : "two")).join("") + (dot ? P.pt(...dot, "") : ""), "", mini ? "mini" : "");
const sys = () => brace(eq([1, 1, 5], true), eq([1, -1, 1], true));
const vocab = [
  ["System", sys], ["Sol", () => `${sys()}${p(3, 2)}`], ["Cross", () => plot([[1, 0], [-1, 6]], [3, 3], true)],
  ["Var", () => `<span class="huge">${tint("a", "x")} &nbsp; ${tint("r", "y")}</span>`],
  ["Sub", () => `${nb(`y = ${tint("d", "2x")}`)}<br>${nb("x + y = 9")}<br>${nb(`x + ${tint("d", "2x")} = 9`)}`],
  ["Elim", () => `${nb(`x + ${tint("l", "<s>y</s>")} = 5`)}<br>${nb(`x − ${tint("l", "<s>y</s>")} = 1`)}<br>${nb("2x = 6")}`],
  ["Par", () => plot([[1, 3], [1, -3]], null, true)], ["None", () => plot([[2, 3], [2, -1]], null, true) + brace(ln(2, 3), ln(2, -1))], ["Many", () => plot([[-1, 3], [-1, 3]], null, true) + brace(eq([1, 1, 3]), eq([2, 2, 6]))],
];
const L = SimLesson({
  id: "systems", version: "1.1.0", words: window.SYSTEM_WORDS, tabs: ["graph", "blocks", "solve"], guide: 4, vocab,
  draw: () => { drawGraph(); drawBlocks(A.at); drawPaper(B.at); }, round: () => M.round({ p: plainP, ln, eq, sys: brace, plot, n: minus }),
});
const { t } = L;

/* ---------- Graph ----------
   S[1] and S[2] are the lines: { m, b, dots }. m, b and the dots are fractions. Drag a dot to turn its line, a line to slide it,
   or the pink dot to move the place where the lines cross. */
const S = {}, KINDS = { one: [1, 1, -1, 5], none: [2, 3, 2, -3], many: [1, 2, 1, 2] };
const same = (a, b) => a[0] === b[0] && a[1] === b[1];
const kindOf = (one, two) => (!same(one.m, two.m) ? "one" : same(one.b, two.b) ? "many" : "none");
const cross = (one, two) => { if (same(one.m, two.m)) return null; const x = M.div(M.sub(two.b, one.b), M.sub(one.m, two.m)); return [x, M.add(M.mul(one.m, x), one.b)]; };
const near = (v) => minus(+val(v).toFixed(2));             // 9.29, when the fraction is too long to read
const inside = (point) => point.every((v) => Math.abs(val(v)) <= G);
// lines: { 1: { m, b, dots } }. Without dots, the line gets new ones. A line that would leave the graph doesn't move.
function change(lines) {
  const next = { 1: { ...S[1], ...lines[1] }, 2: { ...S[2], ...lines[2] } }, at = cross(next[1], next[2]), was = S[1] && kindOf(S[1], S[2]);
  for (const n of Object.keys(lines)) { const l = next[n]; if (!lines[n].dots) l.dots = M.dotsOn(l.m, l.b, G, at); if (!l.dots) return; }
  Object.assign(S, next);
  const kind = kindOf(S[1], S[2]);
  if (was && kind !== was) L.beep({ one: 660, none: 330, many: 520 }[kind], .14);
  L.refresh();
  drawGraph();
}
function drawGraph() {
  const kind = kindOf(S[1], S[2]), at = cross(S[1], S[2]), seen = at && inside(at), lines = [1, 2].map((n) => [val(S[n].m), val(S[n].b)]);
  const hold = (name, x, y, r, cls, label) => `<circle class="halo ${cls}" cx="${X(x)}" cy="${Y(y)}" r="${r}"/>${P.pt(x, y, cls)}<circle class="grab" data-grab="${name}" tabindex="0" role="img" aria-label="${label}" cx="${X(x)}" cy="${Y(y)}" r="${r + 5}"/>`;
  let s = P.grid() + lines.map(([m, b], i) => P.line(m, b, !i ? "" : kind === "many" ? "two over" : "two")).join("");
  s += lines.map(([m, b], i) => P.line(m, b, "grab ln-hit").replace("<path", `<path data-grab="${i + 1}" tabindex="0" role="img" aria-label="${t("line" + (i + 1))}"`)).join("");
  if (seen) { const [x, y] = at.map(val), whole = at.every((v) => v[1] === 1); s += hold("sol", x, y, 17, "sol", `(${minus(+x.toFixed(2))}, ${minus(+y.toFixed(2))})`) + (whole ? `<g pointer-events="none">${P.tag(x, y, `(${minus(x)}, ${minus(y)})`)}</g>` : ""); }
  s += [1, 2].map((n) => (S[n].dots || []).map((d, i) => { const [x, y] = d.map(val); return hold(`${n}${"ab"[i]}`, x, y, 14, "l" + n, `${t("line" + n)} (${minus(+x.toFixed(2))}, ${minus(+y.toFixed(2))})`); }).join("")).join("");
  P.put($("#g"), P.svg(s, t("graph")));
  [1, 2].forEach((n) => { $("#e" + n).innerHTML = ln(S[n].m, S[n].b); });
  $("#found").innerHTML = `<h3>${t("k" + kind)}</h3>${kind === "one" ? `<p class="big">${at.some((v) => v[1] > 12) ? `≈ ${nb(`(${tint("a", near(at[0]))}, ${tint("r", near(at[1]))})`)}` : p(...at)}</p>` : ""}<p>${t(kind === "one" ? (seen ? "crossW" : "crossOff") : kind + "W")}</p>`;
  $("#kinds").innerHTML = Object.keys(KINDS).map((k) => `<button class="wide" data-k="${k}" aria-pressed="${k === kind}">${t("k" + k)}</button>`).join("");
}
const preset = (k) => { const [m1, b1, m2, b2] = KINDS[k]; change({ 1: { m: Q(m1), b: Q(b1) }, 2: { m: Q(m2), b: Q(b2) } }); };
$("#kinds").onclick = (e) => { const k = e.target.dataset.k; if (!k) return; preset(k); $(`[data-k="${k}"]`).focus({ preventScroll: true }); };
preset("one");
// The arrows go to the next whole number, also from a fraction.
[1, 2].forEach((n) => [["m", "slope", 16], ["b", "yInt", 200]].forEach(([k, name, max]) => {
  const now = () => val(S[n][k]);
  L.stepper($(`#${k}${n}`), { tone: n === 1 ? "d" : "b", name, get: now, show: () => q(S[n][k]), set: (v) => change({ [n]: { [k]: Q(v > now() ? Math.floor(now()) + 1 : Math.ceil(now()) - 1) } }), min: -max, max });
}));
function dotTo(n, i, x, y) {
  const dots = S[n].dots.map((d) => d.map((v) => Q(Math.round(val(v))))), far = dots[1 - i];    // whole numbers keep the fractions small
  if (val(far[0]) === x || (val(dots[i][0]) === x && val(dots[i][1]) === y)) return;    // straight up has no slope
  dots[i] = [Q(x), Q(y)];
  change({ [n]: { ...M.through(...dots), dots } });
}
function crossTo(x, y) {
  const at = cross(S[1], S[2]);
  if (!at || (val(at[0]) === x && val(at[1]) === y)) return;
  const by = [M.sub(Q(x), at[0]), M.sub(Q(y), at[1])], out = {};
  for (const n of [1, 2]) {
    const l = S[n], dots = l.dots && l.dots.map((d) => d.map((v, i) => M.add(v, by[i]))), fine = dots && dots.every((d) => inside(d) && d.every((v) => v[1] === 1));
    out[n] = { m: l.m, b: M.sub(Q(y), M.mul(l.m, Q(x))), ...(fine ? { dots } : {}) };
  }
  change(out);
}
function slide(n, l, dx, dy) {
  const b = M.add(l.b, M.sub(Q(dy), M.mul(l.m, Q(dx)))), dots = l.dots && l.dots.map(([x, y]) => [M.add(x, Q(dx)), M.add(y, Q(dy))]);
  if (!same(b, S[n].b) || dx || dy) change({ [n]: { m: l.m, b, ...(dots && dots.every(inside) ? { dots } : {}) } });
}
let from;                                                // where the finger and the line were when the drag started
const spot = (name) => (name === "sol" ? cross(S[1], S[2]) : S[name[0]].dots["ab".indexOf(name[1])]);
const moveTo = (name, x, y) => (name === "sol" ? crossTo(x, y) : dotTo(+name[0], "ab".indexOf(name[1]), x, y));
P.drag($("#g"), {
  moved: (name, x, y, first) => {
    if (first) from = { x, y, line: S[name], dx: 0, dy: 0 };
    else if (name.length > 1) moveTo(name, P.snap(x), P.snap(y));
    else { const dx = Math.round(x - from.x) || 0, dy = Math.round(y - from.y) || 0; if (dx !== from.dx || dy !== from.dy) { from.dx = dx; from.dy = dy; slide(+name, from.line, dx, dy); } }
  },
  key: (name, dx, dy) => { if (name.length > 1) { const [x, y] = spot(name).map(val); moveTo(name, P.snap(x + dx), P.snap(y + dy)); } else slide(+name, S[name], dx, dy); },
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
$("#typed").innerHTML = E.map((_, i) => `<div class="type"><span class="term"><input type="text" maxlength="4" autocomplete="off" class="a" data-c="x"><span class="a">x</span></span><span>+</span><span class="term"><input type="text" maxlength="4" autocomplete="off" class="r" data-c="y"><span class="r">y</span></span><span>=</span><input type="text" maxlength="4" autocomplete="off" data-c="="></div>`).join("");
const inputs = $$("#typed input");
const fill = () => inputs.forEach((f, i) => { f.value = minus(E[Math.floor(i / 3)][i % 3]); f.removeAttribute("aria-invalid"); });
// The rows each step adds to the paper. A row: { x, y } for two columns or { l } for one, then r and tip.
function rowsOf(s) {
  const two = (e, tip, cut) => { const a = !zero(e[0]) && bare(e[0], letter(0, true)), b = !zero(e[1]) && bare(e[1], letter(1, true)); return { x: a ? `${low(e[0]) ? "−" : ""}${a}` : "", op: a && b ? (low(e[1]) ? "−" : "+") : "", y: b ? `${!a && low(e[1]) ? "−" : ""}${b}` : a ? "" : "0", r: minus(e[2]), tip, cut }; };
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
    return `<tr class="${j === last ? "on in" : ""}${r.rule ? " rule" : ""}">${r.l === undefined ? cell(0, r.x) + `<td class="sign">${r.op}</td>` + cell(1, r.y) : `<td colspan="3">${r.l}</td>`}<td class="eq">=</td><td class="rhs">${r.r}</td><td class="tip">${r.tip || ""}</td></tr>`;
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
