/* Radians. The math is in math.js, every word in words.js, the shared parts in js/lesson.js. */
{
const M = window.RadianMath, { $, nb, tint, frac, calm } = SimLesson, TAU = 2 * Math.PI;
const svg = (w, h, s, alt = "", role = "img") => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="${role}" aria-label="${alt}">${s}</svg>`;
const num = (x, d = 2) => String(+x.toFixed(d)), top = (n) => (n === 0 ? "0" : n === 1 ? "π" : `${n}π`), pi = ([n, d]) => (d === 1 || !n ? top(n) : frac(top(n), d)), piText = ([n, d]) => (d === 1 || !n ? top(n) : `${top(n)}/${d}`);
const W = { x: 1, open: 0, to: 0 }, C = { deg: 60, back: false }, A = { r: 4, deg: 90 };
const PICKS = [["1", 1], ["2", 2], ["3", 3], ["π", Math.PI], ["2π", TAU]];

/* ---------- Drawing ---------- */
const P2 = (cx, cy, r, a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy - r * Math.sin(a)).toFixed(2)}`;
// A sector that starts on the right and turns up, like on a coordinate plane
const sector = (cx, cy, r, a, c) => (a >= TAU - 1e-6 ? `<circle class="${c}" cx="${cx}" cy="${cy}" r="${r}"/>` : `<path class="${c}" d="M${cx} ${cy}L${P2(cx, cy, r, 0)}A${r} ${r} 0 ${a > Math.PI ? 1 : 0} 0 ${P2(cx, cy, r, a)}Z"/>`);
// The arc in pieces, each one radius long, so 3 colors in a row mean "3 radians"
function pieces(a, point) {
  let s = "";
  for (let i = 0; i < a - 1e-9; i += 1) {
    const end = Math.min(a, i + 1), n = Math.max(2, Math.ceil((end - i) * 16));
    s += `<path class="arc s${i % 2}" d="M${Array.from({ length: n + 1 }, (_, j) => point(i + (end - i) * j / n)).join("L")}"/>`;
  }
  return s;
}
const U = 72, X0 = 100, Y0 = 78;
function rulerPic(x, open) {
  const cy = Y0 + U + 4, at = (s) => { const [a, b] = M.unroll(s, open); return `${(X0 + a * U).toFixed(2)} ${(Y0 + 4 + b * U).toFixed(2)}`; };
  let s = `<rect class="bar-r" x="66" y="6" width="560" height="${Y0 - 8}" rx="8"/>`, d = "";
  for (let i = 0; i <= 70; i += 1) d += `M${X0 + i * U / 10} ${Y0 - 2}v${i % 10 ? (i % 5 ? -7 : -11) : -17}`;
  s += `<path class="tick" d="${d}"/>` + Array.from({ length: 8 }, (_, i) => `<text class="rn" x="${X0 + i * U}" y="52">${i}</text>`).join("");
  for (const [w, v] of PICKS.slice(3)) s += `<text class="rp" x="${X0 + v * U}" y="27">${w}</text><path class="pi-line" d="M${X0 + v * U} 34V${Y0 - 2}"/>`;
  s += `<circle class="ring" cx="${X0}" cy="${cy}" r="${U}"/>`;
  // The angle, measured from the top of the circle toward the right
  const e = `${(X0 + U * Math.sin(x)).toFixed(2)} ${(cy - U * Math.cos(x)).toFixed(2)}`;
  s += x >= TAU - .004 ? `<circle class="wedge" cx="${X0}" cy="${cy}" r="${U}"/>` : `<path class="wedge" d="M${X0} ${cy}V${cy - U}A${U} ${U} 0 ${x > Math.PI ? 1 : 0} 1 ${e}Z"/>`;
  s += `<path class="rad" d="M${X0} ${cy - U}V${cy}L${e}"/><circle class="hub" cx="${X0}" cy="${cy}" r="5"/><text class="lab a" x="${X0 - 16}" y="${cy - U / 2}">r</text>`;
  s += `<text class="lab d" x="${X0}" y="${cy + U + 30}">${num(x)} rad</text>` + pieces(x, at);
  return svg(640, 408, s, `${num(x)} rad`);
}
const label = (cx, cy, r, deg, on) => {
  const a = deg * Math.PI / 180, x = cx + r * Math.cos(a), y = cy - r * Math.sin(a), [n, d] = M.toPi(deg), w = top(n), h = on ? 14 : 12;
  return `<g class="mk${on ? " on" : ""}">${d === 1 || !n ? `<text x="${x}" y="${y}">${w}</text>` : `<text x="${x}" y="${y - h}">${w}</text><path d="M${x - (w.length > 2 ? 17 : 13)} ${y}h${w.length > 2 ? 34 : 26}"/><text x="${x}" y="${y + h + 1}">${d}</text>`}</g>`;
};
function slicePic(r, a, words, more = "") {
  const R = 46 + r * 10, c = 175, m = a / 2, out = (d) => P2(c, c, d, m).split(" ");
  const [ax, ay] = out(Math.min(R * .55, 60));
  return svg(350, 350, `<circle class="ring" cx="${c}" cy="${c}" r="${R}"/>${sector(c, c, R, a, "wedge")}<path class="rad" d="M${P2(c, c, R, a)}L${c} ${c}L${P2(c, c, R, 0)}"/>${pieces(a, (s) => P2(c, c, R, s))}<circle class="hub" cx="${c}" cy="${c}" r="5"/><text class="lab d" x="${ax}" y="${ay}">${words}</text><text class="lab a" x="${c + R / 2}" y="${c + 22}">${r} cm</text>${more}`, `${words}, r = ${r}`);
}
const small = (a, s) => svg(200, 150, `<circle class="ring" cx="100" cy="75" r="60"/>${s(100, 75, 60, a)}`);
const radius = (x, y, r, a) => `<path class="rad" d="M${P2(x, y, r, a)}L${x} ${y}L${P2(x, y, r, 0)}"/>`;
const vocab = [
  ["Rad", () => small(1, (x, y, r, a) => sector(x, y, r, a, "wedge") + radius(x, y, r, a) + pieces(a, (s) => P2(x, y, r, s)))],
  ["Deg", nb("360° = 2π rad")],
  ["Cen", () => small(2, (x, y, r, a) => sector(x, y, 30, a, "wedge") + radius(x, y, r, a))],
  ["Radius", () => small(0, (x, y, r) => `<path class="rad" style="stroke-width:8" d="M${x} ${y}h${r}"/><circle class="hub" cx="${x}" cy="${y}" r="5"/>`)],
  ["Arc", () => small(2, (x, y, r, a) => pieces(a, (s) => P2(x, y, r, s)).replace(/s1/g, "s0"))],
  ["Len", () => nb(`${tint("l", "s")} = ${tint("a", "r")} × ${tint("d", "θ")}`)],
  ["Sec", () => small(1.4, (x, y, r, a) => sector(x, y, r, a, "wedge") + radius(x, y, r, a))],
  ["Pi", nb("π ≈ 3.14")],
  ["Unit", () => small(0, (x, y, r) => `<path class="rad" d="M${x} ${y}h${r}"/><text class="lab a" x="${x + r / 2}" y="${y - 17}">1</text>`)],
];
const L = SimLesson({ id: "radians", version: "1.0.0", words: window.RADIAN_WORDS, tabs: ["wrap", "convert", "arc"], guide: 4, vocab, draw: () => { drawWrap(); drawWheel(); drawArc(P.at); }, round: () => M.round({ f: frac, pi, pic: slicePic }) });
const { t } = L;

/* ---------- Unroll the arc ---------- */
let frame = 0;
function drawWrap() {
  const { x, open } = W, name = PICKS.find((p) => Math.abs(p[1] - x) < .002), deg = x * 180 / Math.PI;
  $("#ruler").innerHTML = rulerPic(x, open);
  $("#picks").innerHTML = PICKS.map(([w, v], i) => `<button class="wide" data-quiet data-pick="${i}" aria-pressed="${!!name && name[1] === v}">${w} rad</button>`).join("");
  $("#slide").value = Math.round(x * 100); $("#slide").setAttribute("aria-label", t("angle")); $("#slide").setAttribute("aria-valuetext", `${num(x)} rad`);
  $("#roll").textContent = t(W.to ? "rollUp" : "unroll");
  $("#facts").innerHTML = `<div class="u">${t("vRadius")}<b>1</b></div><div class="k">${t("vLen")}<b>${name ? name[0] : num(x)}</b></div><div class="p">${t("inRad")}<b>${name ? name[0] : num(x)} rad</b></div><div>${t("inDeg")}<b>${Math.abs(deg - Math.round(deg)) < .15 && x > 3 && name ? "" : "≈ "}${num(deg, 1)}°</b></div>`;
  $("#say").innerHTML = t(!name ? "sayAny" : { 1: "say1", 2: "sayN", 3: "sayN", "π": "sayPi", "2π": "say2Pi" }[name[0]], { n: name ? name[0] : num(x) });
}
function slideTo(to) {
  cancelAnimationFrame(frame);
  W.to = to;
  const from = W.open, begin = performance.now(), time = calm.matches ? 1 : 1700;
  const go = (now) => {
    const x = Math.min(1, Math.max(0, (now - begin) / time)), ease = x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2;
    W.open = from + (to - from) * ease;
    $("#ruler").innerHTML = rulerPic(W.x, W.open);
    if (x < 1) frame = requestAnimationFrame(go);
    else if (to) for (let i = 1; i <= W.x + .001; i += 1) L.beep(440 + 60 * i, .1, (i - 1) * .11);
  };
  drawWrap();
  frame = requestAnimationFrame(go);
}
$("#picks").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const i = b.dataset.pick; W.x = PICKS[i][1]; W.open = 0; L.beep(500, .1); slideTo(1); $(`#picks [data-pick="${i}"]`).focus(); };
$("#slide").oninput = (e) => { cancelAnimationFrame(frame); W.open = W.to; const v = +e.target.value / 100; W.x = Math.abs(v - Math.PI) < .02 ? Math.PI : v > 6.265 ? TAU : v; drawWrap(); };
$("#roll").onclick = () => { L.beep(500, .1); slideTo(W.to ? 0 : 1); };

/* ---------- Degrees and radians ---------- */
const CC = 260, CR = 165;
function drawWheel() {
  const { deg, back } = C, a = deg * Math.PI / 180, r = M.toPi(deg), spokes = M.SPECIAL.map((d) => `M${CC} ${CC}L${P2(CC, CC, CR, d * Math.PI / 180)}`).join(""), [x, y] = P2(CC, CC, CR, a).split(" "), extra = !M.SPECIAL.includes(deg % 360);
  let s = `<circle class="ring" cx="${CC}" cy="${CC}" r="${CR}"/><path class="spoke" d="${spokes}"/>` + (deg ? sector(CC, CC, CR, a, "wedge") : "") + `<path class="axis" d="M${CC - CR} ${CC}h${2 * CR}M${CC} ${CC - CR}v${2 * CR}"/>`;
  s += M.SPECIAL.filter((d) => d !== deg % 360).map((d) => (extra && Math.min(Math.abs(d - deg), 360 - Math.abs(d - deg)) < 20 ? "" : label(CC, CC, CR + 38, d, false))).join("") + label(CC, CC, CR + 44, deg, true);
  s += `<path class="rad" d="M${P2(CC, CC, CR, 0)}H${CC}L${x} ${y}"/>${pieces(a, (v) => P2(CC, CC, CR, v))}`;
  const [lx, ly] = P2(CC, CC, 88, deg > 40 ? a / 2 : a / 2 - .45).split(" ");
  s += `<text class="lab d" x="${lx}" y="${ly}">${deg}°</text><circle class="hub" cx="${CC}" cy="${CC}" r="5"/><circle class="halo" cx="${x}" cy="${y}" r="21"/><circle class="knob" cx="${x}" cy="${y}" r="11"/><circle class="grab" data-grab="1" tabindex="0" role="slider" aria-label="${t("angle")}" aria-valuemin="0" aria-valuemax="360" aria-valuenow="${deg}" aria-valuetext="${deg}°, ${piText(r)}" cx="${x}" cy="${y}" r="32"/>`;
  const box = $("#wheel"), had = box.contains(document.activeElement);
  box.innerHTML = svg(2 * CC, 2 * CC, s, `${deg}° = ${piText(r)}`, "group");
  if (had) box.querySelector("[data-grab]").focus({ preventScroll: true });
  $("#dir").textContent = t(back ? "toRad" : "toDeg");
  const D = tint("l", `${deg}°`), Q = tint("d", pi(r)), dec = `${Q} ${r[1] === 1 && !r[0] ? "" : `≈ ${num(M.value(r))} rad`}`;
  $("#how").innerHTML = SimLesson.steps([
    { t: t("c0"), m: nb(`180° = π rad`), why: t("c0w") },
    { t: t(back ? "d1" : "c1"), m: nb(back ? `${Q} × ${frac("180°", "π")} = ${D}` : `${D} × ${frac("π", "180°")} = ${frac(`${deg}π`, 180)}`), why: t(back ? "d1w" : "c1w") },
    { t: t("c2"), m: nb(back ? `${dec} = ${D}` : `${D} = ${dec}`), why: back ? t("d2w") : t("c2w", { g: deg / (r[0] || 1) || 180 }) },
  ], 2);
}
const setDeg = (deg) => { deg = Math.max(0, Math.min(360, deg)); if (deg === C.deg) return; C.deg = deg; L.refresh(); drawWheel(); };
L.stepper($("#deg"), { tone: "l", name: "angle", get: () => C.deg, set: setDeg, min: 0, max: 360, step: 15, show: (d) => `${d}°` });
$("#dir").onclick = () => { C.back = !C.back; drawWheel(); };
let held = false;
const wheel = $("#wheel");
wheel.addEventListener("touchstart", (e) => { if (e.target.dataset.grab) e.preventDefault(); }, { passive: false });
wheel.addEventListener("pointerdown", (e) => { held = !!e.target.dataset.grab; if (held) wheel.setPointerCapture(e.pointerId); });
wheel.addEventListener("pointermove", (e) => {
  if (!held) return;
  const q = wheel.firstElementChild.getBoundingClientRect(), a = Math.atan2(q.top + q.height / 2 - e.clientY, e.clientX - q.left - q.width / 2) * 180 / Math.PI;
  let d = Math.round((a + 360) % 360 / 15) * 15;
  // The point stops at 0° and at 360°. It does not jump from one to the other.
  if (C.deg > 270 && d < 90) d = 360; else if (C.deg < 90 && d > 270) d = 0;
  setDeg(d);
});
["pointerup", "pointercancel"].forEach((n) => wheel.addEventListener(n, () => { held = false; }));
wheel.addEventListener("keydown", (e) => { const d = { ArrowLeft: 15, ArrowUp: 15, ArrowRight: -15, ArrowDown: -15 }[e.key]; if (d && e.target.dataset.grab) { e.preventDefault(); setDeg(C.deg + d); } });

/* ---------- Arc length and area ---------- */
function drawArc(i) {
  const { r, deg } = A, a = M.toPi(deg), s = M.simple(r * a[0], a[1]), k = M.simple(r * r * a[0], 2 * a[1]), R = tint("a", r), T = tint("d", pi(a));
  $("#slice").innerHTML = slicePic(r, M.value(a), piText(a));
  $("#list").innerHTML = SimLesson.steps([
    { t: t("a0"), m: nb(`${tint("l", "s")} = ${tint("a", "r")} × ${tint("d", "θ")}`), why: t("a0w") },
    { t: t("a1"), m: `${nb(`${tint("l", "s")} = ${R} × ${T} = ${tint("l", pi(s))} cm`)}<br>${nb(`≈ ${num(M.value(s))} cm`)}`, why: t("a1w") },
    { t: t("a2"), m: `${nb(`A = ${frac(1, 2)} × ${tint("a", "r")}² × ${tint("d", "θ")}`)}<br>${nb(`A = ${frac(1, 2)} × ${R}² × ${T} = ${tint("d", pi(k))} cm²`)}<br>${nb(`≈ ${num(M.value(k))} cm²`)}`, why: t("a2w") },
  ], i);
}
const P = L.player($("#play"), { count: () => 3, draw: drawArc, time: 2800 });
const setA = (o) => { P.stop(); Object.assign(A, o); L.refresh(); drawArc(P.at); };
L.stepper($("#rad"), { tone: "a", name: "vRadius", get: () => A.r, set: (r) => setA({ r }), min: 1, max: 10, show: (r) => `${r} cm` });
L.stepper($("#ang"), { tone: "d", name: "angleT", get: () => A.deg, set: (deg) => setA({ deg }), min: 15, max: 360, step: 15, show: (d) => pi(M.toPi(d)) });
P.show(0);
L.start();
}
