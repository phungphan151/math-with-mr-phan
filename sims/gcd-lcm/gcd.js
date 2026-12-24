/* Greatest Common Divisor & LCM. The math is in math.js, every word in words.js, the shared parts in js/lesson.js. */
{
const M = window.GcdMath, { $, nb, tint } = SimLesson;
const svg = (w, h, s, alt = "", role = "img") => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="${role}" aria-label="${alt}">${s}</svg>`;
const S = { a: 16, b: 36 }, Q = { a: 12, b: 8, side: 3 }, J = { a: 4, b: 6 };

/* ---------- The Venn diagram ----------
   stage 0: each circle has its own prime factors. 1: the shared ones turn purple. 2: they move to the middle. 3: GCD. 4: LCM. */
const CX = [265, 495], CY = 222, R = 172;
// Places for n chips around the middle (x, y), in rows of at most `cols`
function spots(n, x, y, cols, gap = 52) {
  const rows = Math.ceil(n / cols);
  return Array.from({ length: n }, (_, i) => { const row = Math.floor(i / cols), inRow = row < rows - 1 ? cols : n - cols * (rows - 1); return [x + (i % cols - (inRow - 1) / 2) * gap, y + (row - (rows - 1) / 2) * gap]; });
}
const chip = (p, [x, y], c, from) => `<g class="chip ${c}"${from ? ` style="--x:${from[0] - x}px;--y:${from[1] - y}px"` : ""}><circle cx="${x}" cy="${y}" r="${p > 9 ? 24 : 22}"/><text x="${x}" y="${y + 1}">${p}</text></g>`;
function vennPic(a, b, stage, move) {
  const { left, both, right } = M.venn(a, b), split = stage < 2, beat = move && stage > 2 ? " beat" : "";
  let s = `<circle class="ring a" cx="${CX[0]}" cy="${CY}" r="${R}"/><circle class="ring r" cx="${CX[1]}" cy="${CY}" r="${R}"/>`;
  const half = (CX[1] - CX[0]) / 2, up = Math.sqrt(R * R - half * half);
  if (stage >= 2) s += `<path class="lens" d="M380 ${CY - up}A${R} ${R} 0 0 1 380 ${CY + up}A${R} ${R} 0 0 1 380 ${CY - up}Z"/>`;
  s += `<circle class="edge" cx="${CX[0]}" cy="${CY}" r="${R}"/><circle class="edge" style="stroke:var(--r)" cx="${CX[1]}" cy="${CY}" r="${R}"/>`;
  s += `<text class="head a" x="210" y="30">A = ${a}</text><text class="head r" x="550" y="30">B = ${b}</text>`;
  // Before the move, the shared factors sit with the others, and each circle has its own copy
  const lay = (own, x) => { const all = spots(own.length + both.length, x, CY, 3); return { own: all.slice(both.length), shared: all.slice(0, both.length) }; };
  const L0 = lay(left, 203), R0 = lay(right, 557), L1 = spots(left.length, 203, CY, 3), R1 = spots(right.length, 557, CY, 3), mid = spots(both.length, 380, CY, 2, 50);
  const go = move && stage === 2;
  left.forEach((p, i) => { s += chip(p, split ? L0.own[i] : L1[i], "a" + (go ? " go" : stage === 4 ? beat : ""), go && L0.own[i]); });
  right.forEach((p, i) => { s += chip(p, split ? R0.own[i] : R1[i], "r" + (go ? " go" : stage === 4 ? beat : ""), go && R0.own[i]); });
  both.forEach((p, i) => {
    if (split) s += chip(p, L0.shared[i], stage ? "d" : "a") + chip(p, R0.shared[i], stage ? "d" : "r");
    else s += (go ? chip(p, mid[i], "d go", R0.shared[i]) : "") + chip(p, mid[i], "d" + (go ? " go" : beat), go && L0.shared[i]);
  });
  if (!split && !both.length) s += chip(1, [380, CY], "one");
  if (stage >= 3) s += `<text class="head d" x="380" y="36">GCD = ${M.gcd(a, b)}</text>`;
  return svg(760, 404, s, `A = ${a}: ${M.primeFactors(a).join(" × ")}. B = ${b}: ${M.primeFactors(b).join(" × ")}.`);
}

/* ---------- Squares and jumps, also used in Vocabulary ---------- */
function floorPic(a, b, q) {
  const u = Math.min(30, 620 / a, 420 / b), W = a * u + 60, H = b * u + 44, x0 = 48, y0 = 8, across = Math.floor(a / q), down = Math.floor(b / q), ok = a % q === 0 && b % q === 0;
  let s = `<rect class="left" x="${x0}" y="${y0}" width="${a * u}" height="${b * u}"/>`, d = "";
  for (let i = 0; i < across; i += 1) for (let j = 0; j < down; j += 1) s += `<rect class="tile${ok ? "" : " no"}" x="${x0 + i * q * u}" y="${y0 + j * q * u}" width="${q * u}" height="${q * u}"/>`;
  for (let i = 0; i <= a; i += 1) d += `M${x0 + i * u} ${y0}V${y0 + b * u}`;
  for (let i = 0; i <= b; i += 1) d += `M${x0} ${y0 + i * u}H${x0 + a * u}`;
  return svg(W, H, `${s}<path class="cell" d="${d}"/><rect class="frame" x="${x0}" y="${y0}" width="${a * u}" height="${b * u}"/><text class="head a" x="${x0 + a * u / 2}" y="${y0 + b * u + 28}">${a}</text><text class="head r" x="22" y="${y0 + b * u / 2 + 8}">${b}</text>`, `${a} × ${b}, ${q}`);
}
function linePic(a, b, at, fresh) {
  const path = M.jumps(a, b), [x, y] = path[at], end = M.lcm(a, b), W = 800, X = (v) => 36 + v * (W - 72) / end, Y = 118, met = at === path.length - 1;
  const [px, py] = path[Math.max(0, at - 1)];
  let s = `<path class="axis" d="M${X(0)} ${Y}H${X(end)}"/><text class="n" x="${X(0) - 18}" y="${Y + 6}">0</text>`;
  const arcs = (to, step, c, up, last) => {
    const h = Math.min(56, step * (W - 72) / end * .6 + 10);
    for (let v = step; v <= to; v += step) {
      s += `<path class="hop ${c}${fresh && v === to && to !== last ? " new" : ""}" pathLength="1" d="M${X(v - step)} ${Y + up * 5}Q${X(v - step / 2)} ${Y + up * (h + 14)} ${X(v)} ${Y + up * 5}"/>`;
      if (!(met && v === end)) s += `<text class="n ${c}" x="${X(v)}" y="${up < 0 ? Y - 12 : Y + 26}">${v}</text>`;
    }
  };
  arcs(x, a, "a", -1, px); arcs(y, b, "r", 1, py);
  s += `<text class="em" x="${X(x)}" y="${Y - (x ? 32 : 12)}">🐸</text><text class="em" x="${X(y)}" y="${Y + (y ? 64 : 44)}">🐰</text>`;
  if (met) s += `<circle class="meet-dot" cx="${X(end)}" cy="${Y}" r="9"/><text class="n meet" x="${X(end) + 36}" y="${Y + 10}">${end}</text>`;
  return svg(W + 40, 196, s, `${x}, ${y}`);
}

const small = (a, b) => svg(230, 130, `<circle class="ring a" cx="85" cy="65" r="58"/><circle class="ring r" cx="145" cy="65" r="58"/>${chip(a[0], [55, 65], "a")}${chip(a[1], [115, 65], "d")}${chip(b, [175, 65], "r")}`);
const vocab = [
  ["Gcd", () => nb(`GCD(12, 18) = ${tint("d", 6)}`)],
  ["Lcm", () => nb(`LCM(4, 6) = ${tint("b", 12)}`)],
  ["Cf", () => `<span class="nb">12: ${tint("d", "1, 2, 3")}, 4, ${tint("d", 6)}, 12</span><br><span class="nb">18: ${tint("d", "1, 2, 3, 6")}, 9, 18</span>`],
  ["Cm", () => `<span class="nb">4: 4, 8, ${tint("b", 12)}, 16, 20, ${tint("b", 24)}</span><br><span class="nb">6: 6, ${tint("b", 12)}, 18, ${tint("b", 24)}</span>`],
  ["Factor", () => nb("12 = 3 × 4")],
  ["Mult", () => nb("3, 6, 9, 12…")],
  ["Pf", () => nb("12 = 2 × 2 × 3")],
  ["Rp", () => nb(`GCD(8, 15) = ${tint("d", 1)}`)],
  ["Venn", () => small([2, 3], 5)],
];
const L = SimLesson({ id: "gcd", version: "1.0.0", words: window.GCD_WORDS, tabs: ["venn", "squares", "jumps"], guide: 4, vocab, draw: () => { drawVenn(P.at); drawFloor(); drawLine(P3.at); }, round: () => M.round({ venn: (a, b) => vennPic(a, b, 2) }) });
const { t } = L;

/* ---------- Venn tab ---------- */
let last = 4;
function drawVenn(i) {
  const { a, b } = S, { left, both, right } = M.venn(a, b), g = M.gcd(a, b), l = M.lcm(a, b), x = (n) => tint("a", n), y = (n) => tint("r", n), z = (n) => tint("d", n);
  $("#circles").innerHTML = vennPic(a, b, i, i === last + 1);
  last = i;
  const rel = a === b ? "same" : g === 1 ? "none" : g === Math.min(a, b) ? "inside" : "share";
  $("#cards").innerHTML = `<div class="g">GCD(${a}, ${b})<b>${i >= 3 ? g : "?"}</b></div><div class="m1">LCM(${a}, ${b})<b>${i >= 4 ? l : "?"}</b></div>
<div>A × B = GCD × LCM<b class="small">${i >= 4 ? `${nb(`${a} × ${b}`)} = ${nb(`${g} × ${l}`)}<br>= ${a * b}` : "?"}</b></div><div>${t("rel")}<b class="small">${i >= 1 ? t(rel, { g, big: Math.max(a, b), small: Math.min(a, b) }) : "?"}</b></div>`;
  const times = (list, tone) => list.map(tone).join(" × ");
  const lines = [
    `${nb(`${x(a)} = ${times(M.primeFactors(a), x)}`)}<br>${nb(`${y(b)} = ${times(M.primeFactors(b), y)}`)}`, "", "",
    nb(`GCD = ${both.length ? times(both, z) + (both.length > 1 ? ` = ${z(g)}` : "") : z(1)}`),
    `LCM = ${[...left.map(x), ...both.map(z), ...right.map(y)].join(" × ")} = ${tint("b", l)}`,
  ];
  $("#now").innerHTML = `${t(!both.length && i && i < 4 ? "v0" : "v" + (i + 1))}${lines[i] ? `<span class="m">${lines[i]}</span>` : ""}`;
  $("#sa").value = a; $("#sb").value = b;
  $("#sa").setAttribute("aria-label", t("numA")); $("#sb").setAttribute("aria-label", t("numB"));
}
const P = L.player($("#play"), { count: () => 5, draw: drawVenn, time: 2600 });
const setS = (o) => { P.stop(); Object.assign(S, o); last = -9; L.refresh(); drawVenn(P.at); };
L.stepper($("#a1"), { tone: "a", name: "numA", get: () => S.a, set: (a) => setS({ a }), min: 2, max: 100 });
L.stepper($("#b1"), { tone: "r", name: "numB", get: () => S.b, set: (b) => setS({ b }), min: 2, max: 100 });
$("#sa").oninput = (e) => setS({ a: +e.target.value });
$("#sb").oninput = (e) => setS({ b: +e.target.value });

/* ---------- Squares tab ---------- */
function drawFloor() {
  const { a, b, side: q } = Q, g = M.gcd(a, b), okA = a % q === 0, okB = b % q === 0;
  $("#floor").innerHTML = floorPic(a, b, q);
  const say = okA && okB ? (q === g ? "best" : "fit") : okA ? "gapB" : okB ? "gapA" : "gapAB";
  $("#fits").innerHTML = `<div class="note ${okA && okB ? "ok" : "no"}">${t(say, { q, a, b, x: a % q, y: b % q })}${q === g ? `<span class="m">GCD(${tint("a", a)}, ${tint("r", b)}) = ${tint("d", g)}</span>` : ""}</div>`;
  // The lists show the shared factors only after the student has found the biggest square
  const row = (n, c, name) => `<div class="flist"><span class="${c}">${t("fOf", { n })}</span>${M.factors(n).map((f) => `<i class="${q !== g ? "" : f === g ? "top" : g % f === 0 ? "both" : ""}">${f}</i>`).join("")}</div>`;
  $("#common").innerHTML = row(a, "a") + row(b, "r");
}
const setQ = (o) => { Object.assign(Q, o); Q.side = Math.min(Q.side, Q.a, Q.b); L.refresh(); drawFloor(); };
L.stepper($("#a2"), { tone: "a", name: "length", get: () => Q.a, set: (a) => setQ({ a }), min: 2, max: 24 });
L.stepper($("#b2"), { tone: "r", name: "width", get: () => Q.b, set: (b) => setQ({ b }), min: 2, max: 16 });
L.stepper($("#side"), { tone: "d", name: "side", get: () => Q.side, set: (side) => { setQ({ side }); if (Q.side === M.gcd(Q.a, Q.b) && Q.side > 1) L.win(); }, min: 1, max: 16 });

/* ---------- Jumps tab ---------- */
let seen = 0;
function drawLine(i) {
  const { a, b } = J, path = M.jumps(a, b), [x, y] = path[i], met = i === path.length - 1, l = M.lcm(a, b);
  $("#line").innerHTML = linePic(a, b, i, i === seen + 1);
  seen = i;
  const row = (step, to, c, name) => `<div class="flist"><span class="${c}">${t(name, { n: step })}</span>${Array.from({ length: to / step }, (_, k) => `<i class="${met && (k + 1) * step === l ? "meet" : ""}">${(k + 1) * step}</i>`).join("") || "<i>0</i>"}</div>`;
  $("#lists").innerHTML = row(a, x, "a", "frog") + row(b, y, "r", "bunny") + `<div class="note mid${met ? " ok" : ""}">${met ? `${t("meet", { l: tint("b", l) })}<span class="m">LCM(${tint("a", a)}, ${tint("r", b)}) = ${tint("b", l)}</span>` : t("wait")}</div>`;
}
const P3 = L.player($("#play3"), { count: () => M.jumps(J.a, J.b).length, draw: drawLine, time: 800 });
const setJ = (o) => { P3.stop(); Object.assign(J, o); L.refresh(); P3.show(0); };
L.stepper($("#a3"), { tone: "a", name: "jumpA", get: () => J.a, set: (a) => setJ({ a }), min: 2, max: 12 });
L.stepper($("#b3"), { tone: "r", name: "jumpB", get: () => J.b, set: (b) => setJ({ b }), min: 2, max: 12 });
P.show(4); P3.show(0);
L.start();
}
