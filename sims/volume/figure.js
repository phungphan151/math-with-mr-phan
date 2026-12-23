/* The 3D drawings of the Volume simulation. One fixed view for every shape, drawn straight as SVG.
   A point is [x, y, z]: x and y lie on the floor, z goes up. Hidden edges are dashed. */
(() => {
const M = window.VolumeMath;
const TILT = 24 * Math.PI / 180, TURN = 32 * Math.PI / 180;       // how far we look down, and how far the shape is turned
const cE = Math.cos(TILT), sE = Math.sin(TILT), cT = Math.cos(TURN), sT = Math.sin(TURN);
const flat = ([x, y, z]) => [x * cT - y * sT, -(z * cE + (x * sT + y * cT) * sE)];
const EYE = [-cE * sT, -cE * cT, sE];                              // points from the shape to the student
const RIGHT = [cT, -sT, 0], UP = [sE * sT, sE * cT, cE];

const APEX = .75;                                                 // where the top of the triangle sits above its base, so it never hides behind an edge

const circle = (r) => Array.from({ length: 72 }, (_, i) => [r * Math.cos(i * Math.PI / 36), r * Math.sin(i * Math.PI / 36)]);
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const square = (s) => rect(-s / 2, -s / 2, s / 2, s / 2);
const at = (poly, z) => poly.map(([x, y]) => [x, y, z]);
const n1 = (x) => Math.round(x * 10) / 10;
const path = (pts, close) => `M${pts.map((p) => `${n1(p[0])} ${n1(p[1])}`).join("L")}${close ? "Z" : ""}`;
const fill = (cls, pts) => `<path class="${cls}" d="${path(pts, true)}"/>`;
const line = (cls, pts) => `<path class="${cls}" d="${path(pts)}"/>`;

// The outline around some flat points
function hull(points) {
  const p = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const half = (list) => { const h = []; for (const q of list) { while (h.length > 1 && (h[h.length - 1][0] - h[h.length - 2][0]) * (q[1] - h[h.length - 2][1]) - (h[h.length - 1][1] - h[h.length - 2][1]) * (q[0] - h[h.length - 2][0]) <= 0) h.pop(); h.push(q); } h.pop(); return h; };
  return [...half(p), ...half(p.reverse())];
}

/* ---------- Solids ----------
   Each has corners (for size), faces we can see, and edges split into front (solid) and back (dashed).
   Round shapes are polygons with 72 sides, whose side edges are left out. */
function prism(poly, z0, z1) {
  const n = poly.length, round = n > 8, lo = at(poly, z0), hi = at(poly, z1);
  const seen = poly.map((p, i) => { const q = poly[(i + 1) % n]; return (q[1] - p[1]) * EYE[0] - (q[0] - p[0]) * EYE[1] > 1e-9; });
  const front = hi.map((p, i) => [p, hi[(i + 1) % n]]), back = [], faces = [];
  poly.forEach((_, i) => {
    const before = seen[(i + n - 1) % n], j = (i + 1) % n;
    (seen[i] ? front : back).push([lo[i], lo[j]]);
    if (seen[i] && !round) faces.push([`side s${i}`, [lo[i], lo[j], hi[j], hi[i]]]);
    if (round ? before !== seen[i] : before || seen[i]) front.push([lo[i], hi[i]]); else if (!round) back.push([lo[i], hi[i]]);
  });
  return { pts: [...lo, ...hi], round, faces: [...faces, ["top", hi]], front, back };
}
// Cone or pyramid. down: it stands on its point, like a cup.
function pointed(poly, zBase, zTip, tip = [0, 0]) {
  const n = poly.length, round = n > 8, base = at(poly, zBase), top = [...tip, zTip], H = Math.abs(zTip - zBase), down = zTip < zBase;
  const seen = poly.map((p, i) => {
    const q = poly[(i + 1) % n], len = Math.hypot(q[0] - p[0], q[1] - p[1]), nx = (q[1] - p[1]) / len, ny = (p[0] - q[0]) / len;
    const far = (p[0] - tip[0]) * nx + (p[1] - tip[1]) * ny;
    return (nx * EYE[0] + ny * EYE[1]) * H + (down ? -far : far) * EYE[2] > 1e-9;
  });
  const front = [], back = [], faces = [];
  poly.forEach((_, i) => {
    const before = seen[(i + n - 1) % n], j = (i + 1) % n;
    (down || seen[i] ? front : back).push([base[i], base[j]]);
    if (seen[i] && !round) faces.push([`side s${i}`, [base[i], base[j], top]]);
    if (round ? before !== seen[i] : before || seen[i]) front.push([base[i], top]); else if (!round) back.push([base[i], top]);
  });
  if (down) faces.push(["top", base]);
  return { pts: [...base, top], round, faces, front, back };
}
const ballRim = (c, r, test = () => true) => Array.from({ length: 96 }, (_, i) => { const a = i * Math.PI / 48, u = Math.cos(a) * r, v = Math.sin(a) * r; return [0, 1, 2].map((k) => (k === 2 ? c : 0) + u * RIGHT[k] + v * UP[k]); }).filter((p) => test(p[2]));
function ball(c, r) {
  const rim = ballRim(c, r), ring = at(circle(r), c), front = rim.map((p, i) => [p, rim[(i + 1) % rim.length]]), back = [];
  ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; (p[0] * EYE[0] + p[1] * EYE[1] > 0 ? front : back).push([p, q]); });
  return { pts: rim, round: true, faces: [], front, back };
}

/* ---------- Drawing ---------- */
// Fits the points into a box and gives a function from [x, y, z] to the screen.
function fit(points, W, H, pad, most) {
  const f = points.map(flat), xs = f.map((p) => p[0]), ys = f.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const k = Math.min((W - pad[1] - pad[3]) / (x1 - x0), (H - pad[0] - pad[2]) / (y1 - y0), most);
  const dx = pad[3] + (W - pad[1] - pad[3] - k * (x1 - x0)) / 2 - k * x0, dy = pad[0] + (H - pad[0] - pad[2] - k * (y1 - y0)) / 2 - k * y0;
  const to = (p) => { const q = flat(p); return [q[0] * k + dx, q[1] * k + dy]; };
  to.k = k;
  return to;
}
const edges = (to, list, cls) => (list.length ? `<path class="${cls}" d="${list.map((e) => path(e.map(to))).join("")}"/>` : "");
const back = (to, s) => edges(to, s.back, "hid"), front = (to, s, cls = "vis") => edges(to, s.front, cls);
// Joins short pieces that touch, so a dashed curve looks dashed. (Pieces of a hidden curve come in order.)
function dashes(to, list) {
  const runs = [];
  for (const [p, q] of list) { const last = runs[runs.length - 1]; if (last && Math.hypot(...last[last.length - 1].map((v, i) => v - p[i])) < 1e-9) last.push(q); else runs.push([p, q]); }
  if (runs.length > 1) { const a = runs[0], b = runs[runs.length - 1]; if (Math.hypot(...a[0].map((v, i) => v - b[b.length - 1][i])) < 1e-9) { runs[0] = [...b, ...a.slice(1)]; runs.pop(); } }
  return runs.map((r) => line("hid", r.map(to))).join("");
}
const skin = (to, s, cls = "") => `<g class="${cls}">${s.round || !s.faces.length ? fill("side s0", hull(s.pts.map(to))) : ""}${s.faces.map(([c, p]) => fill(c, p.map(to))).join("")}</g>`;
const whole = (to, s, cls) => dashes(to, s.back) + skin(to, s, cls) + front(to, s);
const liquid = (to, pts, top) => fill("liq", hull(pts.map(to))) + fill("liqtop", top.map(to));
const text = (x, y, s, cls = "", anchor = "middle") => `<text class="${cls}" x="${n1(x)}" y="${n1(y)}" text-anchor="${anchor}">${s}</text>`;
const mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];

// Unit squares inside a flat base at height z
function grid(to, poly, z) {
  const cut = (axis, v) => {
    const hits = [];
    poly.forEach((p, i) => { const q = poly[(i + 1) % poly.length], a = p[axis] - v, b = q[axis] - v; if ((a <= 0 && b > 0) || (a > 0 && b <= 0)) hits.push([0, 1].map((k) => p[k] + (q[k] - p[k]) * a / (a - b))); });
    return hits.length === 2 ? line("unit", hits.map(([x, y]) => to([x, y, z]))) : "";
  };
  return [0, 1].map((axis) => { const vs = poly.map((p) => p[axis]); let out = ""; for (let v = Math.ceil(Math.min(...vs) + 1e-6); v < Math.max(...vs) - 1e-6; v += 1) out += cut(axis, v); return out; }).join("");
}

// Unit cubes. has(x, y, z) says which ones are there. Only faces that show are drawn, from the back to the front.
function cubes(to, [l, w, h], has, lift = 0, only = null) {
  let s = "";
  for (let z = 0; z < h; z += 1) {
    if (only !== null && z !== only) continue;
    for (let y = w - 1; y >= 0; y -= 1) for (let x = l - 1; x >= 0; x -= 1) {
      if (!has(x, y, z)) continue;
      const u = z + lift, g = (X, Y, Z) => to([X, Y, Z]);
      const c = z ? (z % 2 ? "c1" : "c2") : "c0", part = [];
      if (x === 0 || !has(x - 1, y, z)) part.push(fill("side s3", [g(x, y, u), g(x, y + 1, u), g(x, y + 1, u + 1), g(x, y, u + 1)]));
      if (y === 0 || !has(x, y - 1, z)) part.push(fill("side s0", [g(x, y, u), g(x + 1, y, u), g(x + 1, y, u + 1), g(x, y, u + 1)]));
      if (only !== null || z === h - 1 || !has(x, y, z + 1)) part.push(fill("top", [g(x, y, u + 1), g(x + 1, y, u + 1), g(x + 1, y + 1, u + 1), g(x, y + 1, u + 1)]));
      if (part.length) s += `<g class="cubie ${c}">${part.join("")}</g>`;
    }
  }
  return s;
}

/* ---------- Measurements next to the shape ---------- */
const lift = (p, q, by) => { const dx = q[0] - p[0], dy = q[1] - p[1], n = Math.hypot(dx, dy) || 1; return [-dy / n * by, dx / n * by]; };
// A colored edge with its label beside it. by: how far, and on which side.
function edgeLabel(to, p, q, s, cls, by) {
  const a = to(p), b = to(q), [dx, dy] = lift(a, b, by), m = mid(a, b), [ox, oy] = lift(a, b, Math.sign(by) * 7);
  return `<g class="${cls}">${line("dim", [[a[0] + ox, a[1] + oy], [b[0] + ox, b[1] + oy]])}${text(m[0] + dx, m[1] + dy, s, "tag", dx < 0 ? "end" : by > 20 ? "start" : "middle")}</g>`;
}
function innerLabel(to, p, q, s, cls, dy = -13) {
  const a = to(p), b = to(q), m = mid(a, b);
  return `<g class="${cls}">${line("dim in", [a, b])}${s ? text(m[0], m[1] + dy, s, "tag") : ""}</g>`;
}
// A height, as a line with two ends to the right of the shape
function sideLabel(to, [x, X, Y], z0, z1, s, cls) {
  const a = to([X, Y, z0])[1], b = to([X, Y, z1])[1];
  return `<g class="${cls}"><path class="dim" d="M${n1(x - 5)} ${n1(a)}h10M${n1(x)} ${n1(a)}V${n1(b)}m-5 0h10"/>${text(x + 11, (a + b) / 2, s, "tag", "start")}</g>`;
}
const rightOf = (to, s) => { const p = s.pts.reduce((a, b) => (to(b)[0] > to(a)[0] + 1e-6 ? b : a)); return [to(p)[0] + 16, p[0], p[1]]; };
const wrap = (W, H, body, label, cls = "") => `<svg class="fig ${cls}" viewBox="0 0 ${W} ${H}" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${body}</svg>`;

/* ---------- A finished shape with labels: Find the volume, Practice, the buttons and Vocabulary ----------
   labels: { l: "l = 4", … }. Very thin or very tall shapes are drawn less extreme, so the labels stay readable. */
function solidOf(shape, v) {
  const big = Math.max(...v), [x, y, z] = v.map((d) => Math.max(d, big * .3));
  switch (shape) {
    case "box": return { s: prism(rect(0, 0, x, y), 0, z), l: x, w: y, h: z };
    case "cube": return { s: prism(rect(0, 0, x, x), 0, x), l: x, w: x, h: x };
    case "tri": return { s: prism([[0, 0], [x, 0], [x * APEX, y]], 0, z), l: x, t: y, h: z };
    case "cyl": return { s: prism(circle(x), 0, y), r: x, h: y };
    case "cone": return { s: pointed(circle(x), 0, Math.max(y, x * .7)), r: x, h: Math.max(y, x * .7) };
    case "pyr": return { s: pointed(square(x), 0, Math.max(y, x * .55)), l: x, h: Math.max(y, x * .55) };
    default: return { s: ball(x, x), r: x, h: 2 * x };
  }
}
function measures(to, shape, o, lab) {
  const { s } = o, L = (k) => lab[k];
  if (shape === "box") return edgeLabel(to, [0, 0, 0], [o.l, 0, 0], L("l"), "a", 25) + edgeLabel(to, [0, o.w, 0], [0, 0, 0], L("w"), "a", 18) + sideEdge(to, o.l, o.h, L("h"));
  if (shape === "cube") return edgeLabel(to, [0, 0, 0], [o.l, 0, 0], L("s"), "a", 25) + edgeLabel(to, [0, o.w, 0], [0, 0, 0], L("s"), "a", 18) + sideEdge(to, o.l, o.h, L("s"), "a");
  if (shape === "tri") return edgeLabel(to, [0, 0, 0], [o.l, 0, 0], L("b"), "a", 25) + innerLabel(to, [o.l * APEX, 0, o.h], [o.l * APEX, o.t, o.h], "", "a") + tagAt(to, [o.l * APEX, o.t, o.h], L("t"), "a", -13) + sideLabel(to, rightOf(to, s), 0, o.h, L("h"), "b");
  if (shape === "cyl") return innerLabel(to, [0, 0, o.h], [o.r * cT, -o.r * sT, o.h], L("d") ? "" : L("r"), "a") + (L("d") ? innerLabel(to, [-o.r * cT, o.r * sT, o.h], [o.r * cT, -o.r * sT, o.h], L("d"), "a") : "") + sideLabel(to, rightOf(to, s), 0, o.h, L("h"), "b");
  if (shape === "cone") return innerLabel(to, [0, 0, 0], [o.r * cT, -o.r * sT, 0], L("r"), "a", 15) + innerLabel(to, [0, 0, 0], [0, 0, o.h], "", "b") + sideLabel(to, rightOf(to, s), 0, o.h, L("h"), "b");
  if (shape === "pyr") return edgeLabel(to, [-o.l / 2, -o.l / 2, 0], [o.l / 2, -o.l / 2, 0], L("s"), "a", 25) + edgeLabel(to, [-o.l / 2, o.l / 2, 0], [-o.l / 2, -o.l / 2, 0], L("s"), "a", 18) + innerLabel(to, [0, 0, 0], [0, 0, o.h], "", "b") + sideLabel(to, rightOf(to, s), 0, o.h, L("h"), "b");
  return innerLabel(to, [0, 0, o.r], [o.r * cT, -o.r * sT, o.r], L("r"), "a");
}
const tagAt = (to, p, s, cls, dy) => { const [x, y] = to(p); return `<g class="${cls}">${text(x, y + dy, s, "tag")}</g>`; };
const sideEdge = (to, l, h, s, cls = "b") => { const a = to([l, 0, 0]), b = to([l, 0, h]); return `<g class="${cls}">${line("dim", [[a[0] + 7, a[1]], [b[0] + 7, b[1]]])}${text(a[0] + 15, (a[1] + b[1]) / 2, s, "tag", "start")}</g>`; };

function picture(shape, v, { W = 320, H = 230, labels = null, alt = "", mini = false, fillCubes = false, cls = "" } = {}) {
  const side = Math.max(74, ...Object.values(labels || {}).map((s) => 30 + 9.5 * s.length));   // room for long labels
  const o = solidOf(shape, v), to = fit(o.s.pts, W, H, mini ? [4, 4, 4, 4] : [30, side, 34, side], 999);
  const body = fillCubes ? cubes(to, v, () => true) : whole(to, o.s, "body");
  return wrap(W, H, body + (labels ? measures(to, shape, o, labels) : ""), alt, mini ? `mini ${cls}` : cls);
}

// A full cylinder or prism next to a cone or pyramid with the same base and height, drawn at the same size
function pair(shape, alt) {
  const poly = shape === "cone" ? circle(1.5) : square(2.7), h = 3, tall = prism(poly, 0, h), W = 160, H = 170, to = fit(tall.pts, W, H, [8, 10, 8, 10], 999), pic = (s) => wrap(W, H, s);
  return `<div class="pair" role="img" aria-label="${alt}">${pic(dashes(to, tall.back) + liquid(to, tall.pts, at(poly, h)) + front(to, tall))}${pic(whole(to, pointed(poly, 0, h), "body"))}</div>`;
}

/* ---------- The stage of "See it" ----------
   draw(step, p): the picture of a step, p of the way through its animation (0 to 1). */
const ease = (x) => 1 - (1 - x) ** 3;
class VolumeStage {
  constructor(el, { land, words }) { this.el = el; this.land = land; this.words = words; this.step = 0; this.p = 1; this.count = 0; }
  set(shape, v) { cancelAnimationFrame(this.raf); this.shape = shape; this.v = v; this.p = 1; this.count = -1; this.draw(); }
  // Shows a step and returns how long its animation takes, in milliseconds.
  show(step, still) {
    cancelAnimationFrame(this.raf);
    this.step = step;
    this.count = -1;
    const time = still || matchMedia("(prefers-reduced-motion:reduce)").matches ? 0 : this.time(step);
    if (!time) { this.p = 1; this.draw(); return 0; }
    const start = performance.now();
    const frame = (now) => { this.p = Math.min(1, Math.max(0, (now - start) / time)); this.draw(true); if (this.p < 1) this.raf = requestAnimationFrame(frame); };
    this.p = 0;
    this.draw(true);
    this.raf = requestAnimationFrame(frame);
    return time;
  }
  time(step) {
    const { shape, v } = this;
    if (!step) return 0;
    if (M.SHAPES[shape].pour) return shape === "sph" && step === 2 ? 0 : 2600;
    const [l, w, h] = shape === "cube" ? [v[0], v[0], v[0]] : v;
    if (step === 3) return 300 + 420 * ((shape === "cyl" ? v[1] : h) - 1);
    return shape === "box" || shape === "cube" ? (step === 1 ? 170 * l : 120 + 260 * (w - 1)) : 450;
  }
  tick(n) { if (this.count >= 0 && n > this.count) this.land(n); this.count = n; }
  draw(moving) {
    const W = Math.max(280, this.el.clientWidth || 560), H = W < 480 ? 350 : 410;
    this.el.innerHTML = wrap(W, H, M.SHAPES[this.shape].pour ? this.pour(W, H, moving) : this.stack(W, H, moving), this.words.alt());
  }
  // Rows, a layer, then layers on top of each other
  stack(W, H, moving) {
    const { shape, v, step, p } = this, box = shape === "box" || shape === "cube", dims = shape === "cube" ? [v[0], v[0], v[0]] : v;
    const o = solidOf2(shape, dims), h = o.h, to = fit(o.s.pts, W, H, [34, 78, 40, 66], 78), poly = o.poly;
    let layers = step === 3 ? 1 + p * (h - 1) : step === 2 && !box ? 1 : 0, body = "";
    const whole1 = Math.min(h, Math.floor(layers + 1e-9)), part = layers - whole1, drop = part > 0 ? (1 - ease(part)) * Math.min(1.2, 34 / to.k) : 0;
    if (box) {
      const [l, w] = dims, row = step === 1 ? Math.min(l, Math.floor(p * l) + (p < 1 ? 1 : 0)) : l, rows = step === 2 ? 1 + Math.floor(p * (w - 1) + 1e-9) : w;
      if (moving) this.tick(step === 1 ? row : step === 2 ? rows : whole1 + (part > 0 ? 1 : 0));
      if (step === 1 || step === 2) body = cubes(to, [l, w, 1], (x, y) => y >= w - rows && (step === 1 ? y === w - 1 && x < row : true));
      if (step === 3) body = cubes(to, [l, w, whole1], () => true) + (part > 0 ? `<g opacity="${n1(Math.min(1, part * 3))}">${cubes(to, [l, w, h], () => true, drop, whole1)}</g>` : "");
    } else {
      if (moving) this.tick(step === 3 ? whole1 + (part > 0 ? 1 : 0) : step === 2 ? 1 : 0);
      const layer = (z, up = 0) => `<g class="cubie ${z ? (z % 2 ? "c1" : "c2") : "c0"}">${(() => { const s = prism(poly, z + up, z + up + 1); return skin(to, s) + front(to, s, "seam") + grid(to, poly, z + up + 1); })()}</g>`;
      if (step === 1) body = `<g opacity="${n1(p)}">${shape === "tri" ? `<path class="hid" d="${path(at(rect(0, 0, dims[0], dims[1]), 0).map(to), true)}"/>` : ""}${fill("ground", at(poly, 0).map(to))}${grid(to, poly, 0)}${line("rim", [...at(poly, 0), [...poly[0], 0]].map(to))}</g>`;
      if (step === 2) body = layer(0, (1 - ease(p)) * .6);
      if (step === 3) { for (let z = 0; z < whole1; z += 1) body += layer(z); if (part > 0) body += `<g opacity="${n1(Math.min(1, part * 3))}">${layer(whole1, drop)}</g>`; }
    }
    const top = step === 3 ? whole1 : step === 2 ? 1 : 0, L = this.words.labels();
    let marks;
    if (box) marks = measures(to, shape, o, L);
    else if (shape === "tri") marks = edgeLabel(to, [0, 0, 0], [o.l, 0, 0], L.b, "a", 25) + innerLabel(to, [o.l * APEX, 0, top], [o.l * APEX, o.t, top], "", "a") + tagAt(to, [o.l * APEX, o.t, top], L.t, "a", -13) + sideLabel(to, rightOf(to, o.s), 0, h, L.h, "b");
    else marks = innerLabel(to, [0, 0, top], [o.r * cT, -o.r * sT, top], L.r, "a") + sideLabel(to, rightOf(to, o.s), 0, h, L.h, "b");
    return dashes(to, o.s.back) + body + front(to, o.s, step ? "vis thin" : "vis") + marks;
  }
  // A cup on top pours into the cylinder or prism below it.
  pour(W, H, moving) {
    const { shape, v, step, p } = this, sph = shape === "sph", r = v[0], h = sph ? 2 * r : v[1], half = shape === "pyr" ? r * .7 : r;
    const poly = shape === "pyr" ? square(r) : circle(r), gap = sph ? .55 * r : .3 * half + .2, z0 = h + gap;
    const low = prism(poly, 0, h), cup = sph ? ball(z0 + r, r) : pointed(poly, z0 + h, z0), to = fit([...low.pts, ...cup.pts], W, H, [30, 74, 14, 66], 78);
    const pours = Math.min(step, M.SHAPES[shape].pour), run = moving && step && step <= pours && p < 1;
    // The first part of the animation fills the cup, the rest pours it out.
    const fillUp = run ? Math.min(1, p / .22) : 0, flow = run ? Math.max(0, Math.min(1, (p - .28) / .68)) : 1;
    const inCup = step === 0 ? 1 : run ? (p < .28 ? fillUp : 1 - flow) : 0, inLow = step === 0 ? 0 : M.filled(shape, pours - 1 + flow);
    if (moving) this.tick(run && flow > 0 ? 1 : 0);
    let water = "", stream = "";
    if (inLow > 0) { const top = at(poly, inLow * h); water = liquid(to, [...at(poly, 0), ...top], top); }
    if (run && flow > 0 && flow < 1) { const [x, y] = to([0, 0, z0]), [, y1] = to([0, 0, inLow * h]); stream = `<path class="stream" d="M${n1(x)} ${n1(y)}V${n1(y1)}"/>`; }
    let cupWater = "";
    if (inCup > .0005) {
      const u = M.level(shape, inCup);
      if (sph) { const z = z0 + 2 * r * u, a = Math.sqrt(Math.max(0, r * r - (z - z0 - r) ** 2)), top = at(circle(a), z); cupWater = liquid(to, [...ballRim(z0 + r, r, (q) => q <= z), ...top], top); }
      else { const top = at(poly.map(([x, y]) => [x * u, y * u]), z0 + h * u); cupWater = liquid(to, [[0, 0, z0], ...top], top); }
    }
    const L = this.words.labels(), xs = low.pts.map((q) => to(q)), left = Math.min(...xs.map((q) => q[0])), right = Math.max(...xs.map((q) => q[0]));
    const west = low.pts.reduce((a, b) => (to(b)[0] < to(a)[0] - 1e-6 ? b : a)), ys = (z) => to([west[0], west[1], z])[1], x = rightOf(to, low);
    const guides = `<path class="guide" d="M${n1(left)} ${n1(ys(sph ? z0 + r : z0 + h))}V${n1(ys(h))}M${n1(right)} ${n1(ys(sph ? z0 + r : z0 + h))}V${n1(ys(h))}"/>`;
    const marks = [1, 2, 3].map((n) => `<g class="d"><path class="dim" d="M${n1(left - 14)} ${n1(ys(h * n / 3))}h9"/>${text(left - 19, ys(h * n / 3), n === 3 ? "1" : `${n}/3`, `tag small${Math.abs(inLow - n / 3) < 1e-6 ? " hit" : ""}`, "end")}</g>`).join("");
    const rTop = sph ? z0 + r : z0 + h;
    const across = shape === "pyr" ? edgeLabel(to, [r / 2, r / 2, rTop], [-r / 2, r / 2, rTop], L.s, "a", 18) : innerLabel(to, [0, 0, rTop], [r * cT, -r * sT, rTop], L.r, "a");
    return guides + dashes(to, low.back) + water + stream + front(to, low) + dashes(to, cup.back) + cupWater + front(to, cup) + marks + across + sideLabel(to, x, 0, h, L.h, "b") + (sph ? "" : sideLabel(to, x, z0, z0 + h, L.h, "b"));
  }
}
// The true proportions, for the stage
function solidOf2(shape, d) {
  if (shape === "tri") { const poly = [[0, 0], [d[0], 0], [d[0] * APEX, d[1]]]; return { poly, s: prism(poly, 0, d[2]), l: d[0], t: d[1], h: d[2] }; }
  if (shape === "cyl") { const poly = circle(d[0]); return { poly, s: prism(poly, 0, d[1]), r: d[0], h: d[1] }; }
  return { s: prism(rect(0, 0, d[0], d[1]), 0, d[2]), l: d[0], w: d[1], h: d[2] };
}

/* ---------- Small pictures for Vocabulary ---------- */
function vocabPicture(k) {
  const W = 150, H = 104, box = [3, 2, 2], one = (extra, shape = "box", v = box) => { const o = solidOf(shape, v), to = fit(o.s.pts, W, H, [8, 14, 8, 14], 99); return wrap(W, H, extra(to, o), "", "mini"); };
  const hot = (to, pts) => fill("hot", pts.map(to)), dot = (to, p) => { const [x, y] = to(p); return `<circle class="dot" cx="${n1(x)}" cy="${n1(y)}" r="7"/>`; };
  const disc = (body) => wrap(W, H, `<circle class="disc" cx="75" cy="52" r="42"/>${body}`, "", "mini");
  switch (k) {
    case "volume": return one((to) => cubes(to, box, () => true));
    case "unit": return wrap(W, H, (() => { const o = solidOf("cube", [1]), to = fit(o.s.pts, W, H, [8, 34, 24, 34], 60); return cubes(to, [1, 1, 1], () => true) + `<g class="a">${text(...labelSpot(to, [0, 0, 0], [1, 0, 0], 13), "1", "tag small")}${text(...labelSpot(to, [0, 1, 0], [0, 0, 0], 12), "1", "tag small")}${text(to([1, 0, 0])[0] + 12, mid(to([1, 0, 0]), to([1, 0, 1]))[1], "1", "tag small")}</g>`; })(), "", "mini");
    case "base": return one((to, o) => dashes(to, o.s.back) + hot(to, at(rect(0, 0, 3, 2), 0)) + front(to, o.s));
    case "barea": return one((to, o) => dashes(to, o.s.back) + hot(to, at(rect(0, 0, 3, 2), 0)) + grid(to, rect(0, 0, 3, 2), 0) + front(to, o.s));
    case "height": return one((to, o) => whole(to, o.s, "body") + innerLabel(to, [0, 0, 0], [0, 0, 3], "", "b"), "cone", [1.6, 3]);
    case "layer": return one((to, o) => dashes(to, o.s.back) + cubes(to, [3, 2, 1], () => true) + front(to, o.s, "vis thin"));
    case "face": return one((to, o) => whole(to, o.s, "body") + hot(to, [[0, 0, 0], [3, 0, 0], [3, 0, 2], [0, 0, 2]]) + front(to, o.s));
    case "edge": return one((to, o) => whole(to, o.s, "body") + line("hotline", [[0, 0, 0], [0, 0, 2]].map(to)));
    case "vertex": return one((to, o) => whole(to, o.s, "body") + dot(to, [0, 0, 2]));
    case "prism": return one((to, o) => whole(to, o.s, "body"), "tri", [3, 2.4, 3]);
    case "cube": return one((to, o) => whole(to, o.s, "body"), "cube", [2]);
    case "cylinder": return one((to, o) => whole(to, o.s, "body"), "cyl", [1.3, 2.6]);
    case "cone": return one((to, o) => whole(to, o.s, "body"), "cone", [1.4, 2.8]);
    case "pyramid": return one((to, o) => whole(to, o.s, "body"), "pyr", [3, 2.8]);
    case "sphere": return one((to, o) => whole(to, o.s, "body"), "sph", [2]);
    case "radius": return disc(`<g class="a"><path class="dim" d="M75 52H117"/>${text(96, 38, "r", "tag")}</g><circle class="dot" cx="75" cy="52" r="4.5"/>`);
    case "diameter": return disc(`<g class="a"><path class="dim" d="M33 52H117"/>${text(75, 36, "d", "tag")}</g><circle class="dot" cx="75" cy="52" r="4.5"/>`);
    // Pi: the circle rolled out is 3 diameters and a bit more (3 × 40 + 5.7).
    default: return wrap(W, H, `<circle class="disc" cx="75" cy="32" r="20"/><g class="a"><path class="dim" d="M55 32H95"/><path class="dim" d="M12 82H52M52 82H92M92 82H132M12 74v16M52 74v16M92 74v16M132 74v16"/></g><g class="b"><path class="dim" d="M132 82h5.7"/></g>`, "", "mini");
  }
}
const labelSpot = (to, p, q, by) => { const a = to(p), b = to(q), m = mid(a, b), [x, y] = lift(a, b, by); return [m[0] + x, m[1] + y]; };

window.VolumeFigure = { VolumeStage, picture, pair, vocabPicture };
})();
