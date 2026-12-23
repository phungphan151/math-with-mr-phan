/* The geometry and the practice questions. No drawing here, so it can be tested on its own.
   A triangle is three points [A, B, C] in screen units (y goes down). */
{
const RAD = Math.PI / 180;
const dist = (p, q) => Math.hypot(p.x - q.x, p.y - q.y);
const norm = (d) => { d = ((d % 360) + 360) % 360; return d > 180 ? d - 360 : d; };   // −180 < d ≤ 180

function angles(p) {
  return p.map((v, i) => {
    const q = p[(i + 1) % 3], r = p[(i + 2) % 3], ax = q.x - v.x, ay = q.y - v.y, bx = r.x - v.x, by = r.y - v.y;
    return Math.atan2(Math.abs(ax * by - ay * bx), ax * bx + ay * by) / RAD;
  });
}
// Whole degrees that always add up to 180: round down, then give the missing degrees to the largest leftovers.
function round180(list) {
  const out = list.map(Math.floor), order = list.map((v, i) => [v - out[i], i]).sort((x, y) => y[0] - x[0]);
  for (let k = 0, left = 180 - out[0] - out[1] - out[2]; k < left; k += 1) out[order[k][1]] += 1;
  return out;
}
// The height onto each side, from the corner opposite it.
function heights(p) {
  const [A, B, C] = p, twice = Math.abs((B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x));
  return [twice / dist(B, C), twice / dist(A, C), twice / dist(A, B)];
}
const sides = (p) => [dist(p[1], p[2]), dist(p[0], p[2]), dist(p[0], p[1])];
// Not flat, not tiny: angles of at least 10°, and enough room for the labels.
const valid = (p, w) => Math.min(...angles(p)) >= 10 && Math.min(...heights(p)) >= w * .1 && Math.min(...sides(p)) >= w * .17;

// BC is flat at the bottom with B on the left, and A is on top.
function fromAngles([a, b, c]) {
  const ab = Math.sin(c * RAD) / Math.sin(a * RAD);
  return [{ x: Math.cos(b * RAD) * ab, y: -Math.sin(b * RAD) * ab }, { x: 0, y: 0 }, { x: 1, y: 0 }];
}
// Same shape, as large as fits in the box and in its middle. topRoom keeps free space on both sides of A.
function fit(p, box, topRoom = 0) {
  const grow = (s) => {
    const q = p.map((v) => ({ x: v.x * s, y: v.y * s })), xs = [q[0].x - topRoom, q[0].x + topRoom, q[1].x, q[2].x], ys = q.map((v) => v.y);
    const l = Math.min(...xs), t = Math.min(...ys), w = Math.max(...xs) - l, h = Math.max(...ys) - t;
    return { q, l, t, w, h, ok: w <= box.w && h <= box.h };
  };
  let lo = 0, hi = 4 * Math.max(box.w, box.h) / Math.max(...sides(p));
  for (let i = 0; i < 40; i += 1) { const m = (lo + hi) / 2; if (grow(m).ok) lo = m; else hi = m; }
  const g = grow(lo), dx = box.x + (box.w - g.w) / 2 - g.l, dy = box.y + (box.h - g.h) / 2 - g.t;
  return g.q.map((v) => ({ x: v.x + dx, y: v.y + dy }));
}
// How far to turn the triangle so that corner `top` is on top and the other side is flat, and which corner is then on the left.
function upright(p, top = 0) {
  const b = (top + 1) % 3, c = (top + 2) % 3, A = p[top], B = p[b], C = p[c], th = Math.atan2(C.y - B.y, C.x - B.x) / RAD;
  const side = (C.x - B.x) * (A.y - B.y) - (C.y - B.y) * (A.x - B.x);      // negative: A is already above when B is on the left
  return side < 0 ? { top, turn: norm(-th), left: b, right: c } : { top, turn: norm(180 - th), left: c, right: b };
}
const rotate = (p, d) => p.map((v) => ({ x: v.x * Math.cos(d * RAD) - v.y * Math.sin(d * RAD), y: v.x * Math.sin(d * RAD) + v.y * Math.cos(d * RAD) }));
// The clearest way to stand the triangle up for the reason: usually A on top, but another corner if that leaves much more room.
function stand(p, box, topRoom) {
  return [0, 1, 2].map((top) => {
    const u = upright(p, top), [t, l, r] = fit(rotate([p[top], p[u.left], p[u.right]], u.turn), box, topRoom), flat = [];
    [flat[top], flat[u.left], flat[u.right]] = [t, l, r];
    return { ...u, flat, room: Math.min(1.3 * (l.y - t.y), dist(t, l), dist(t, r)) * (top ? 1 : 1.35) };
  }).sort((x, y) => y.room - x.room)[0];
}
// Moves label directions apart (degrees, from large to small) until each pair has at least `gap` between them.
function spread(list, gap, lo = 8, hi = 172) {
  const a = [...list];
  for (let n = 0; n < 80; n += 1) {
    for (let i = 0; i < a.length - 1; i += 1) { const d = gap - (a[i] - a[i + 1]); if (d > 0) { a[i] += d / 2; a[i + 1] -= d / 2; } }
    a[0] = Math.min(a[0], hi); a[a.length - 1] = Math.max(a[a.length - 1], lo);
  }
  return a;
}

/* ---------- Practice ---------- */
const int = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i -= 1) { const j = int(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
// Four choices. `traps` are [number, name of the note that explains the mistake].
function choices(x, traps) {
  const out = [{ v: x }];
  for (const [v, note] of [...traps, ...shuffle([10, -10, 20, -20, 5, -5]).map((d) => [x + d])]) {
    if (out.length < 4 && v > 0 && v < 180 && !out.some((o) => o.v === v)) out.push({ v, note });
  }
  return out.sort((p, q) => p.v - q.v);
}
const three = () => { const a = int(5, 16) * 5, b = int(5, Math.min(18, 31 - a / 5)) * 5; return [a, b, 180 - a - b]; };
const off = () => { const [a, b, c] = three(), d = shuffle([-20, -10, 10, 20]).find((v) => c + v >= 15); return shuffle([a, b, c + d]); };
const MAKE = {
  miss() { const b = int(35, 75), c = int(40, 70), x = 180 - b - c; return { tri: [x, b, c], b, c, x, opts: choices(x, [[180 - b, "nOne"], [b + c, "nUsed"]]) }; },
  wide() { const b = int(100, 125), c = int(18, 40), x = 180 - b - c; return { tri: [x, b, c], b, c, x, opts: choices(x, [[180 - b, "nOne"], [b + c, "nUsed"]]) }; },
  right() { let c; do c = int(20, 70); while (c === 45); const x = 90 - c; return { tri: [x, 90, c], b: 90, c, x, opts: choices(x, [[180 - c, "nRight"], [90 + c, "nUsed"], [90, "nTwo90"]]) }; },
  apex() { const x = int(35, 75), a = 180 - 2 * x; return { tri: [a, x, x], a, x, opts: choices(x, [[180 - a, "nHalf"], [a, "nApex"]]) }; },
  base() { let b; do b = int(35, 75); while (b === 60); const x = 180 - 2 * b; return { tri: [x, b, b], b, c: b, x, opts: choices(x, [[180 - b, "nOneBase"], [b, "nBase"], [2 * b, "nUsed"]]) }; },
  half() { return { tri: [45, 90, 45], x: 45, opts: choices(45, [[90, "nHalf"], [60, "nEqui"], [30]]) }; },
  can(yes) { const set = yes ? shuffle(three()) : off(); return { set, x: yes ? "yes" : "no", opts: [{ v: "yes" }, { v: "no" }] }; },
  pick() {
    const good = shuffle(three()), sets = [good];
    while (sets.length < 4) { const s = off(), key = (q) => [...q].sort().join(); if (!sets.some((q) => key(q) === key(s))) sets.push(s); }
    return { set: good, x: good.join(), sets, opts: shuffle(sets).map((s) => ({ v: s.join(), set: s })) };
  },
};
function round() {
  const [y1, y2] = shuffle([true, false]);
  return [["miss"], ["can", y1], ["right"], ["wide"], ["apex"], ["can", y2], ["base"], ["miss"], ["half"], ["pick"]].map(([type, arg]) => ({ type, ...MAKE[type](arg) }));
}
window.TriangleMath = { RAD, dist, norm, angles, round180, heights, sides, valid, fromAngles, fit, upright, stand, rotate, spread, int, round };
}
