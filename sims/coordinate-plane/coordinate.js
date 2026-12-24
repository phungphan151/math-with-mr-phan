/* Coordinate Plane. The math is in math.js, every word in words.js, the plane in js/plane.js, the shared parts in js/lesson.js. */
{
const M = window.PlaneMath, { $, nb, tint, minus } = SimLesson, P = SimPlane({ G: 6, U: 34 }), { G, X, Y } = P;
const p = (x, y) => nb(`(${tint("a", minus(x))}, ${tint("r", minus(y))})`), plain = (x, y) => `(${minus(x)}, ${minus(y)})`;
const signs = (q) => nb(`(${M.SIGN[q].map((s, i) => tint(i ? "r" : "a", s > 0 ? "+" : "−")).join(", ")})`);
const S = { x: 4, y: 3 }, Z = { x: 2, y: 3 };

/* ---------- Pictures ---------- */
// The walk from the origin: first along x, then along y. go: 1 or 2 is the part that moves now.
function walk(x, y, upTo, go) {
  const arrow = (cls, x0, y0, x1, y1, on) => {
    const dx = Math.sign(x1 - x0), dy = Math.sign(y1 - y0), ex = X(x1) - dx * 11, ey = Y(y1) + dy * 11, bx = ex - dx * 9, by = ey + dy * 9;
    return `<path class="walk ${cls}${on ? " go" : ""}" d="M${X(x0)} ${Y(y0)}L${ex} ${ey}"/><path class="walk ${cls}" d="M${bx + dy * 8} ${by + dx * 8}L${ex} ${ey}L${bx - dy * 8} ${by - dx * 8}"/>`;
  };
  let s = "";
  if (upTo >= 1 && x) s += arrow("x", 0, 0, x, 0, go === 1) + `<text class="tag x" x="${X(x / 2)}" y="${Y(0) + (y < 0 ? -18 : 32)}">${minus(x)}</text>`;
  if (upTo >= 2 && y) s += arrow("y", x, 0, x, y, go === 2) + `<text class="tag y" x="${X(x) + (x < 0 ? -22 : 22)}" y="${Y(y / 2)}">${minus(y)}</text>`;
  return s;
}
// The four colors, then the names in the corners. The grid goes under the names.
function zones(on, full = true) {
  const names = [];
  const rects = [1, 2, 3, 4].map((q) => {
    const [a, b] = M.SIGN[q], cls = on === q ? " on" : "";
    if (full) names.push(`<text class="num${cls}" x="${X(a * 4.5)}" y="${Y(b > 0 ? 5 : -4)}">${M.ROMAN[q]}</text><text class="sgn${cls}" x="${X(a * 4.5)}" y="${Y(b > 0 ? 4 : -5)}">(${a > 0 ? "+" : "−"}, ${b > 0 ? "+" : "−"})</text>`);
    return `<rect class="zone z${q}${cls}" x="${X(a > 0 ? 0 : -G)}" y="${Y(b > 0 ? G : 0)}" width="${X(G) - X(0)}" height="${X(G) - X(0)}"/>`;
  }).join("");
  return rects + (full ? P.grid() + names.join("") : "");
}
const plotted = (x, y, mini) => P.svg(P.grid(mini) + P.pt(x, y), "", mini ? "mini" : "");
const small = (s) => P.svg(P.grid(true) + s, "", "mini");
const axis = (a) => `<path class="hot" d="M${a === "x" ? `${P.at(-G, 0)}H${X(G)}` : `${P.at(0, -G)}V${Y(G)}`}"/>`;
const far = (a, b, y) => P.svg(P.grid() + `<path class="line" d="M${P.at(a, y)}H${X(b)}"/>` + P.pt(a, y) + P.pt(b, y) + P.tag(a, y, plain(a, y)) + P.tag(b, y, plain(b, y)));

const go = (x, y) => [x && t(x > 0 ? "right" : "left", { n: Math.abs(x) }), y && t(y > 0 ? "up" : "down", { n: Math.abs(y) })].filter(Boolean).join(", ");
const vocab = [
  ["Plane", () => small("")], ["Pair", () => small(P.pt(4, 3)) + p(4, 3)], ["Origin", () => small(P.pt(0, 0)) + p(0, 0)],
  ["XAxis", () => small(axis("x"))], ["YAxis", () => small(axis("y"))], ["Quad", () => small(zones(0, false) + [1, 2, 3, 4].map((q) => `<text class="num on" style="font-size:72px" x="${X(M.SIGN[q][0] * 3)}" y="${Y(M.SIGN[q][1] * 3)}">${M.ROMAN[q]}</text>`).join(""))],
  ["XCo", () => nb(`(${tint("a", 4)}, 3)`)], ["YCo", () => nb(`(4, ${tint("r", 3)})`)],
];
const L = SimLesson({
  id: "plane", version: "1.0.0", words: window.PLANE_WORDS, tabs: ["point", "quad", "plot"], guide: 4, vocab,
  draw: () => { drawPoint(A.at); drawQuad(); drawPlot(); }, round: () => M.round({ p, n: minus, signs, plot: plotted, pair: far, move: go }),
});
const { t } = L;

/* ---------- Point (x, y) ---------- */
let moving = 0;                                          // the part of the walk that grows now
function drawPoint(i) {
  const { x, y } = S, end = i >= 2;
  P.put($("#g1"), P.svg(P.grid() + walk(x, y, i, moving) + (i ? "" : P.pt(0, 0)) + (end ? P.pt(x, y) + P.tag(x, y, plain(x, y)) : "") + P.grab(x, y, plain(x, y)), t("vPlane")));
  $("#xy").innerHTML = p(x, y);
  const list = [
    { t: t("s0"), why: t("s0w") },
    { t: nb(tint("a", `x = ${minus(x)}`)), why: x ? t(x > 0 ? "right" : "left", { n: Math.abs(x) }) : t("noX") },
    { t: nb(tint("r", `y = ${minus(y)}`)), why: y ? t(y > 0 ? "up" : "down", { n: Math.abs(y) }) : t("noY") },
  ];
  $("#list").innerHTML = SimLesson.steps(list, i);
}
const A = L.player($("#play"), { count: () => 3, draw: (i) => { moving = i; drawPoint(i); moving = 0; }, time: 1700 });
function setPoint(x, y) { if (x === S.x && y === S.y) return; A.stop(); S.x = x; S.y = y; L.refresh(); if (A.at < 2) A.show(2); else drawPoint(2); }
L.stepper($("#bx"), { tone: "a", name: "nx", get: () => S.x, set: (v) => setPoint(v, S.y), min: -G, max: G });
L.stepper($("#by"), { tone: "r", name: "ny", get: () => S.y, set: (v) => setPoint(S.x, v), min: -G, max: G });

/* ---------- Quadrants ---------- */
function drawQuad() {
  const { x, y } = Z, q = M.place(x, y), inside = q > 0;
  P.put($("#g2"), P.svg(zones(q) + P.pt(x, y) + P.tag(x, y, plain(x, y)) + P.grab(x, y, plain(x, y)), t("vPlane")));
  $("#where").innerHTML = `<p class="big">${p(x, y)}</p><h2>${t(inside ? "q" + q : { x: "onX", y: "onY", o: "atO" }[q])}</h2><p>${inside ? `${t("isX", { s: () => t(x > 0 ? "pos" : "neg") })}<br>${t("isY", { s: () => t(y > 0 ? "pos" : "neg") })}` : t("noQuad")}</p>`;
}
const B = L.player($("#tour"), { count: () => 4, draw: (i) => { const [a, b] = M.SIGN[i + 1]; Z.x = 2 * a; Z.y = 3 * b; drawQuad(); }, time: 2200 });
function setQuad(x, y) { if (x === Z.x && y === Z.y) return; B.stop(); const was = M.place(Z.x, Z.y), q = M.place(x, y); Z.x = x; Z.y = y; if (q > 0) { B.at = q - 1; B.words(); } if (q !== was) L.beep(q > 0 ? 440 + 60 * q : 330, .1); drawQuad(); }

/* ---------- Plot it ---------- */
const T = { x: -3, y: 4, at: [0, 0], ok: false, said: null };
function drawPlot() {
  const [x, y] = T.at;
  $("#task").innerHTML = t("task", { p: p(T.x, T.y) });
  P.put($("#g3"), P.svg(P.grid() + (T.ok ? walk(x, y, 2) : "") + P.pt(x, y) + (T.ok ? "" : P.grab(x, y, t("yourDot"))), t("vPlane")));
  $("#check").innerHTML = t(T.ok ? "another" : "check");
  $("#said").innerHTML = T.said ? T.said() : t("tapIt");
}
function setPlot(x, y) { if (T.ok || (x === T.at[0] && y === T.at[1])) return; T.at = [x, y]; T.said = null; drawPlot(); }
$("#check").onclick = () => {
  const [x, y] = T.at;
  if (T.ok) {
    const was = plain(T.x, T.y), r = () => Math.floor(Math.random() * (2 * G - 1)) - G + 1;
    do { T.x = r(); T.y = r(); } while ((!T.x && !T.y) || T.x === T.y || plain(T.x, T.y) === was);
    Object.assign(T, { at: [0, 0], ok: false, said: null });
    L.beep(560, .12);
  } else if (x === T.x && y === T.y) {
    T.ok = true;
    T.said = () => `<b class="r">${t("yay")}</b> ${go(T.x, T.y)}.`;
    L.win();
  } else {
    const swap = x === T.y && y === T.x, badX = x !== T.x;
    T.said = () => `<b class="l">${t("notYet")}</b> ${t("youAt", { p: p(x, y) })} ${t(swap ? "mSwap" : badX ? "lookX" : "lookY")}`;
    L.tune([330, 262], .18, .14);
  }
  drawPlot();
  if (T.ok) L.confetti($("#check"));
};

[["#g1", S, setPoint], ["#g2", Z, setQuad], ["#g3", null, setPlot]].forEach(([box, o, set]) => {
  const to = (x, y) => set(P.snap(x), P.snap(y));
  P.drag($(box), { moved: (_, x, y) => to(x, y), tapped: to, key: (_, dx, dy) => { const [x, y] = o ? [o.x, o.y] : T.at; to(x + dx, y + dy); } });
});
A.show(2);
B.show(0);
L.start();
}
