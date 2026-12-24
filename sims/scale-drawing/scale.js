/* Scale Drawing. The math is in math.js, every word in words.js, the shared parts in js/lesson.js. */
{
const M = window.ScaleMath, { $, $$, frac, nb, tint } = SimLesson, { ROOMS, SHAPES, size, val } = M;
const f = ([n, d]) => (d === 1 ? String(n) : frac(n, d)), num = (x) => String(+x.toFixed(2));
const svg = (w, h, s, alt = "", role = "img") => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="${role}" aria-label="${alt}">${s}</svg>`;
function grid(x, y, cols, rows, u) {
  let d = "";
  for (let i = 0; i <= cols; i += 1) d += `M${x + i * u} ${y}V${y + rows * u}`;
  for (let i = 0; i <= rows; i += 1) d += `M${x} ${y + i * u}H${x + cols * u}`;
  return `<path class="cell" d="${d}"/>`;
}
const box = (x, y, w, h, c) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`;
const label = (x, y, text, c) => `<text class="lab ${c}" x="${x}" y="${y}">${text}</text>`;
// A rectangle with its length under it and its width on the left
const sized = (x, y, w, h, u, c, dx = 17) => box(x, y, w * u, h * u, c === "o" ? "orig" : "copy") + label(x + w * u / 2, y + h * u + 18, num(w), c) + label(x - dx, y + h * u / 2, num(h), c);

/* ---------- The page ---------- */
const EMOJI = { living: "🛋️", bed: "🛏️", kitchen: "🍳", bath: "🛁", garage: "🚗" };
const S = { room: 0, s: 3, back: false }, R = { k: 4, shape: "rect" }, D = { n: 0, w: 1, h: 1, said: null };   // R.k is the scale factor in halves: 4 means 2
const factor = () => (R.k % 2 ? [R.k, 2] : [R.k / 2, 1]);
const pairPic = (a, b, c, d) => { const u = 22, H = Math.max(b, d) * u; return svg((a + c) * u + 130, H + 44, sized(38, 6 + H - b * u, a, b, u, "o") + sized(a * u + 100, 6 + H - d * u, c, d, u, "c")); };
const house = (on) => ROOMS.map(([, x, y, w, h], i) => `<rect x="${8 + x * 20}" y="${8 + y * 20}" width="${w * 20}" height="${h * 20}" fill="${i === on ? "var(--as)" : "var(--card)"}" stroke="var(--ink)" stroke-width="3"/>`).join("");
const side = (x, y, w, h, c) => box(x, y, w, h, c) + `<path d="M${x} ${y + h}H${x + w}" stroke="var(--d)" stroke-width="9" stroke-linecap="round"/>`;
const vocab = [
  ["Draw", () => svg(216, 156, house(-1))],
  ["Scale", `${tint("a", "1 cm")} = ${tint("r", "3 ft")}`],
  ["Factor", () => pairPic(2, 1, 4, 2) + nb(`${tint("a", 2)} × ${tint("b", 2)} = ${tint("r", 4)}`)],
  ["Actual", () => nb(`${tint("a", "6 cm")} → ${tint("r", "18 ft")}`)],
  ["Enl", () => pairPic(2, 1, 6, 3)], ["Red", () => pairPic(4, 2, 2, 1)],
  ["Cor", () => svg(230, 100, side(10, 50, 60, 30, "orig") + side(100, 20, 120, 60, "copy"))],
  ["Prop", () => nb(`${frac(tint("r", 6), tint("a", 2))} = ${frac(tint("r", 12), tint("a", 4))} = ${tint("b", 3)}`)],
  ["Blue", () => svg(216, 156, house(0))],
];
const L = SimLesson({
  id: "scale", version: "1.0.0", words: window.SCALE_WORDS, tabs: ["plan", "resize", "make"], guide: 4, vocab,
  draw: () => { drawPlan(P.at); drawPair(); drawTask(); },
  round: () => M.round({ f: frac, pair: pairPic, box: (w, h, c = "copy") => svg(230, 150, grid(5, 5, 11, 7, 20) + box(25, 5 + (6 - h) * 20, w * 20, h * 20, c)) }),
});
const { t } = L;

/* ---------- Floor plan ---------- */
const U = 44, X0 = 86, Y0 = 44;
function drawPlan(i) {
  const [, rx, ry, a, b] = ROOMS[S.room], { s, back } = S, showCm = back ? i >= 2 : i >= 1, showFt = back ? i >= 1 : i >= 2, top = ry === 0;
  let g = grid(X0, Y0, 10, 7, U);
  ROOMS.forEach(([name, x, y, w, h], j) => {
    const cx = X0 + (x + w / 2) * U, cy = Y0 + (y + h / 2) * U;
    g += `<g class="room${j === S.room ? " on" : ""}" data-room="${j}" tabindex="0" role="button" aria-pressed="${j === S.room}" aria-label="${t(name)}"><rect x="${X0 + x * U}" y="${Y0 + y * U}" width="${w * U}" height="${h * U}"/><text class="em" x="${cx}" y="${cy + 2}">${EMOJI[name]}</text>${w > 2 ? `<text x="${cx}" y="${cy + 30}">${t(name)}</text>` : ""}</g>`;
  });
  // The chosen room goes on top so its thick border shows on every side.
  g += `<rect x="${X0 + rx * U}" y="${Y0 + ry * U}" width="${a * U}" height="${b * U}" fill="none" stroke="var(--a)" stroke-width="7" pointer-events="none"/>`;
  const x1 = X0 + rx * U, x2 = x1 + a * U, yy = top ? Y0 - 13 : Y0 + 7 * U + 13, y1 = Y0 + ry * U, y2 = y1 + b * U, mid = (y1 + y2) / 2;
  const words = (n) => [showCm && `<tspan style="fill:var(--a)">${n} cm</tspan>`, showFt && `<tspan style="fill:var(--r)">${n * s} ft</tspan>`].filter(Boolean);
  if (showCm || showFt) {
    g += `<path class="dim" d="M${x1 + 4} ${yy - 6}V${yy + 6}M${x1 + 4} ${yy}H${x2 - 4}M${x2 - 4} ${yy - 6}V${yy + 6}M${X0 - 19} ${y1 + 4}H${X0 - 7}M${X0 - 13} ${y1 + 4}V${y2 - 4}M${X0 - 19} ${y2 - 4}H${X0 - 7}"/>`;
    g += `<text class="cm" x="${(x1 + x2) / 2}" y="${top ? yy - 11 : yy + 28}">${words(a).join(" = ")}</text>`;
    const side_ = words(b);
    side_.forEach((w, j) => { g += `<text class="cm" x="${X0 - 53}" y="${mid + 8 + (j - (side_.length - 1) / 2) * 30}">${w}</text>`; });
  }
  put("#house", svg(X0 + 10 * U + 14, Y0 + 7 * U + 56, g, t("plan"), "group"));
  $("#dir").textContent = t(back ? "toReal" : "toDraw");
  const cm = (x) => tint("a", `${x} cm`), ft = (x) => tint("r", `${x} ft`), by = tint("b", s), sum = (n) => nb(back ? `${ft(n * s)} ÷ ${by} = ${cm(n)}` : `${cm(n)} × ${by} = ${ft(n * s)}`);
  const row = (key, c, times) => `<tr><th class="${c}">${t(key)}</th>${[1, 2, 3, 4, 6].map((n) => `<td class="${c}${n === a || n === b ? " hit" : ""}">${n * times}</td>`).join("")}</tr>`;
  $("#list").innerHTML = SimLesson.steps([
    { t: t("a0"), m: nb(`${cm(1)} = ${ft(s)}`), why: t("a0w", { s }) },
    back ? { t: t("b1"), why: t("b1w", { a: a * s, b: b * s }) } : { t: t("a1"), why: t("a1w", { a, b }) },
    { t: t(back ? "b2" : "a2"), m: `${sum(a)}${a === b ? "" : `<br>${sum(b)}`}`, why: t(back ? "b2w" : "a2w") },
    { t: t("a3"), m: `<table class="val">${row("drawing", "a", 1)}${row("real", "r", s)}</table>`, why: t("a3w", { s }) },
  ], i);
}
const P = L.player($("#play"), { count: () => 4, draw: drawPlan, time: 2600 });
function change(o) { P.stop(); Object.assign(S, o); drawPlan(P.at); }
L.stepper($("#scale"), { tone: "b", name: "one", get: () => S.s, set: (s) => change({ s }), min: 1, max: 12, show: (x) => `${x} ft` });
$("#dir").onclick = () => { S.back = !S.back; P.stop(); P.show(0); };
const pickRoom = (e) => { const r = e.target.closest("[data-room]"); if (!r) return; change({ room: +r.dataset.room }); if (P.at < 1) P.show(1); L.beep(560, .1); };
$("#house").addEventListener("click", pickRoom);
$("#house").addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.dataset.room) { e.preventDefault(); pickRoom(e); } });

/* ---------- Scale factor ---------- */
// Side lengths sit just outside the middle of each side.
function shape(pts, k, x, y, u, c) {
  const at = pts.map(([a, b]) => [x + a * k * u, y - b * k * u]);
  return `<path class="${c === "o" ? "orig" : "copy"}" d="M${at.map((p) => p.map((q) => q.toFixed(1)).join(" ")).join("L")}Z"/>` + M.sides(pts).map((len, i) => {
    const [ax, ay] = at[i], [bx, by] = at[(i + 1) % at.length], d = Math.hypot(bx - ax, by - ay);
    return label((ax + bx) / 2 - (by - ay) / d * 19, (ay + by) / 2 + (bx - ax) / d * 18, num(len * k), c);
  }).join("");
}
function drawPair() {
  const k = factor(), v = val(k), pts = SHAPES[R.shape], u = 26, W = 20 * u, H = 11 * u, base = 10 * u;
  $("#pair").innerHTML = svg(W, H + 40, grid(0, 0, 20, 11, u) + shape(pts, 1, 1.5 * u, base, u, "o") + shape(pts, v, 7.5 * u, base, u, "c") + label(3.5 * u, H + 23, t("orig"), "o") + label(7.5 * u + Math.max(2, 2 * v) * u, H + 23, t("copy"), "c"), `${t("orig")}, ${t("copy")}`);
  $("#kinds").innerHTML = Object.keys(SHAPES).map((s) => `<button data-shape="${s}" aria-pressed="${s === R.shape}">${t(s)}</button>`).join("");
  $("#kind").innerHTML = `${t(v > 1 ? "big" : v < 1 ? "small" : "equal")} ${t("angles")}`;
  const sides = [...new Set(M.sides(pts))].sort((a, b) => b - a), per = M.perimeter(pts), ar = M.area(pts), times = tint("b", `× ${f(k)}`);
  const row = (name, a, b, how) => `<tr><th>${name}</th><td class="a">${num(a)}</td><td class="b">${how}</td><td class="r">${num(b)}</td></tr>`;
  $("#compare").innerHTML = `<table class="val"><tr><th></th><th class="a">${t("orig")}</th><th></th><th class="r">${t("copy")}</th></tr>${sides.map((s) => row(t("sideRow"), s, s * v, times)).join("")}${row(t("per"), per, per * v, times)}${row(t("ar"), ar, ar * v * v, `${times} ${times}`)}</table>`;
  $("#why2").innerHTML = t("why2", { k: f(k) });
}
L.stepper($("#k"), { tone: "b", name: "factor", get: () => R.k, set: (k) => { R.k = k; drawPair(); }, min: 1, max: 6, show: () => f(factor()) });
$("#kinds").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; R.shape = b.dataset.shape; drawPair(); $(`#kinds [data-shape="${R.shape}"]`).focus(); };

/* ---------- Draw it ---------- */
const V = 40, bx = (x) => 44 + x * V, by = (y) => 12 + (9 - y) * V;
let task;
function newTask() { task = M.task(D.n); D.n += 1; Object.assign(D, { w: 1, h: 1, said: null }); }
newTask();
function drawTask() {
  const { kind, k, s, a, b, w, h } = task;
  $("#task").innerHTML = kind === "copy" ? t("copyTask", { k: tint("b", f(k)) }) : t("real" + task.place, { a: tint("r", w * s), b: tint("r", h * s), s: tint("b", s) });
  $("#first").innerHTML = kind === "copy" ? svg(290, b * 22 + 44, sized((330 - a * 22) / 2 - 10, 6, a, b, 22, "o"), t("orig")) : "";
  put("#board", svg(12 * V + 58, 9 * V + 48, grid(44, 12, 12, 9, V) + box(bx(0), by(D.h), D.w * V, D.h * V, "copy") + label(bx(D.w / 2), by(0) + 20, D.w, "c") + label(bx(0) - 20, by(D.h / 2), D.h, "c")
    + `<circle class="halo" cx="${bx(D.w)}" cy="${by(D.h)}" r="21"/><circle class="knob" cx="${bx(D.w)}" cy="${by(D.h)}" r="11"/><circle class="grab" data-grab="c" tabindex="0" role="img" aria-label="${t("corner")}: ${D.w}, ${D.h}" cx="${bx(D.w)}" cy="${by(D.h)}" r="30"/>`, t("make"), "group"));
  if (!D.said) { $("#said").innerHTML = ""; return; }
  const ok = D.said === "ok", v = { k: k && f(k), s }, line = (from, to) => `<span class="m">${nb(kind === "copy" ? `${tint("a", from)} × ${tint("b", f(k))} = ${tint("d", to)}` : `${tint("r", from)} ÷ ${tint("b", s)} = ${tint("d", to)}`)}</span>`;
  const key = { ok: "dOk", same: "dSame", added: "dAdded", wide: "dWide", tall: "dTall" }[D.said] || (kind === "copy" ? "dCopy" : "dReal"), how = kind === "copy" ? "dCopy" : "dReal";
  $("#said").innerHTML = `<div class="note ${ok ? "ok" : "no"}"><b>${t(ok ? "yay" : "notYet")}</b> ${t(key, v)}</div>` + (ok ? `<div class="note">${line(a || w * s, w)}${line(b || h * s, h)}</div>` : ["wide", "tall"].includes(D.said) ? `<div class="note">${t(how, v)}</div>` : "");
}
function setBox(w, h) {
  w = Math.max(1, Math.min(12, w)); h = Math.max(1, Math.min(9, h));
  if (w === D.w && h === D.h) return;
  Object.assign(D, { w, h, said: null });
  L.refresh(); drawTask();
}
L.stepper($("#len"), { tone: "d", name: "len", get: () => D.w, set: (w) => setBox(w, D.h), min: 1, max: 12 });
L.stepper($("#wid"), { tone: "d", name: "wid", get: () => D.h, set: (h) => setBox(D.w, h), min: 1, max: 9 });
$("#check").onclick = () => { const was = D.said; D.said = M.check(task, D.w, D.h); drawTask(); if (D.said !== "ok") L.tune([330, 262], .18, .14); else { L.win(); if (was !== "ok") L.confetti($("#board .knob")); } };
$("#another").onclick = () => { newTask(); L.refresh(); drawTask(); };

/* Dragging the corner, with a mouse, a finger or the arrow keys. Drawing again makes new parts, so the one with the keyboard focus gets it back. */
function put(where, html) {
  const e = $(where), had = e.contains(document.activeElement) && document.activeElement.dataset;
  e.innerHTML = html;
  if (had) e.querySelector(had.room ? `[data-room="${had.room}"]` : "[data-grab]")?.focus({ preventScroll: true });
}
let held = false;
const board = $("#board");
board.addEventListener("touchstart", (e) => { if (e.target.dataset.grab) e.preventDefault(); }, { passive: false });
board.addEventListener("pointerdown", (e) => { held = !!e.target.dataset.grab; if (held) board.setPointerCapture(e.pointerId); });
board.addEventListener("pointermove", (e) => {
  if (!held) return;
  const r = board.firstElementChild.getBoundingClientRect(), q = (12 * V + 58) / r.width;
  setBox(Math.round(((e.clientX - r.left) * q - 44) / V), Math.round(9 - ((e.clientY - r.top) * q - 12) / V));
});
["pointerup", "pointercancel"].forEach((n) => board.addEventListener(n, () => { held = false; }));
board.addEventListener("keydown", (e) => {
  const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key];
  if (d && e.target.dataset.grab) { e.preventDefault(); setBox(D.w + d[0], D.h + d[1]); }
});
P.show(0);
L.start();
}
