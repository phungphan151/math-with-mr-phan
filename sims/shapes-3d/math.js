/* The math of the 3D Shapes simulation: the solids, how they open into nets, the 11 nets of a cube and the practice questions.
   No page code here, so Node can test it: require("./math.js").

   A model is a list of faces joined by hinges. Face 0 lies on the floor (z = 0). Every other face has a parent and turns around the
   edge they share: from ang[0] when the shape is closed (t = 0) to ang[1] when it is open and flat (t = 1). */
(() => {
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, k) => a.map((x) => x * k);
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const unit = (a) => mul(a, 1 / Math.hypot(...a)), mean = (list) => mul(list.reduce(add), 1 / list.length);
  // Turns v around the axis k (Rodrigues' formula)
  const spin = (v, k, a) => { const c = Math.cos(a), s = Math.sin(a); return add(add(mul(v, c), mul(cross(k, v), s)), mul(k, dot(k, v) * (1 - c))); };

  /* ---------- The solids: corners (v) and faces (f, lists of corner numbers) ---------- */
  const ring = (n, r, z, turn = 0) => Array.from({ length: n }, (_, i) => [r * Math.cos(turn + i * 2 * Math.PI / n), r * Math.sin(turn + i * 2 * Math.PI / n), z]);
  const row = (n, from = 0) => Array.from({ length: n }, (_, i) => i + from);
  const prism = (base, h) => { const n = base.length; return { v: [...base, ...base.map(([x, y]) => [x, y, h])], f: [row(n), ...row(n).map((i) => [i, (i + 1) % n, n + (i + 1) % n, n + i]), row(n, n)] }; };
  const pyramid = (base, h) => { const n = base.length; return { v: [...base, [0, 0, h]], f: [row(n), ...row(n).map((i) => [i, (i + 1) % n, n])] }; };
  const rect = (l, w) => [[-l / 2, -w / 2, 0], [l / 2, -w / 2, 0], [l / 2, w / 2, 0], [-l / 2, w / 2, 0]];
  // A tent: the triangular prism lies on one of its rectangles.
  const tent = (s, l) => { const h = s * Math.sqrt(3) / 2, x = l / 2, y = s / 2; return { v: [[-x, -y, 0], [x, -y, 0], [x, y, 0], [-x, y, 0], [-x, 0, h], [x, 0, h]], f: [[0, 1, 2, 3], [0, 1, 5, 4], [3, 2, 5, 4], [0, 3, 4], [1, 2, 5]] }; };
  // Finds the faces of a solid from its corners alone: planes with every other corner on one side.
  function hull(v) {
    const f = [], seen = new Set();
    for (let a = 0; a < v.length; a += 1) for (let b = a + 1; b < v.length; b += 1) for (let c = b + 1; c < v.length; c += 1) {
      const n = unit(cross(sub(v[b], v[a]), sub(v[c], v[a]))), d = v.map((p) => dot(n, sub(p, v[a])));
      if (d.some((x) => x > 1e-6) && d.some((x) => x < -1e-6)) continue;
      const on = row(v.length).filter((i) => Math.abs(d[i]) < 1e-6), key = on.join();
      if (seen.has(key)) continue;
      seen.add(key);
      const m = mean(on.map((i) => v[i])), x = unit(sub(v[on[0]], m)), y = cross(n, x), at = (i) => Math.atan2(dot(sub(v[i], m), y), dot(sub(v[i], m), x));
      f.push(on.sort((i, j) => at(i) - at(j)));
    }
    // Turn the solid so that its first face lies on the floor.
    const m = mean(f[0].map((i) => v[i])), n = unit(sub(m, mean(v))), axis = cross(n, [0, 0, -1]), size = Math.hypot(...axis), a = Math.atan2(size, -n[2]);
    const turned = v.map((p) => size > 1e-9 ? spin(p, mul(axis, 1 / size), a) : n[2] > 0 ? [p[0], -p[1], -p[2]] : p), low = Math.min(...turned.map((p) => p[2]));
    return { v: turned.map((p) => [p[0], p[1], p[2] - low]), f };
  }
  const G = (1 + Math.sqrt(5)) / 2, signs = (list) => list.reduce((all, x) => all.flatMap((p) => x ? [[...p, x], [...p, -x]] : [[...p, 0]]), [[]]);
  const turns = ([a, b, c]) => [[a, b, c], [b, c, a], [c, a, b]].flatMap(signs);
  const ROUND = 32;                                      // a circle is drawn with 32 short sides
  const FRONT = -Math.PI / 2 - Math.PI / ROUND;           // side 1 faces the front, so the net comes out straight
  const MAKE = {
    cube: () => prism(rect(2, 2), 2),
    box: () => prism(rect(3.2, 2), 1.5),
    tprism: () => tent(2, 3),
    hprism: () => prism(ring(6, 1.2, 0), 2.2),
    tpyr: () => pyramid(ring(3, 1.35, 0, Math.PI / 6), 1.35 * Math.SQRT2),
    spyr: () => pyramid(rect(2.2, 2.2), 2.2),
    hpyr: () => pyramid(ring(6, 1.25, 0), 2.2),
    cyl: () => prism(ring(ROUND, 1, 0, FRONT), 2.2),
    cone: () => pyramid(ring(ROUND, 1.1, 0, FRONT), 2.3),
    octa: () => hull(turns([1.5, 0, 0])),
    dodeca: () => hull([...signs([1, 1, 1]), ...turns([0, 1 / G, G])]),
    icosa: () => hull(turns([0, 1, G])),
  };
  const KEYS = Object.keys(MAKE), CURVED = ["cyl", "cone"], solids = {};
  function solid(key) {
    if (solids[key]) return solids[key];
    const { v, f } = MAKE[key](), middle = mean(v), edges = new Map();
    f.forEach((list, i) => list.forEach((a, j) => { const b = list[(j + 1) % list.length], k = a < b ? `${a},${b}` : `${b},${a}`; edges.set(k, [...(edges.get(k) || []), i]); }));
    const faces = f.map((list) => {
      const pts = list.map((i) => v[i]), m = mean(pts);
      let n = unit(cross(sub(pts[1], pts[0]), sub(pts[2], pts[1])));
      if (dot(n, sub(m, middle)) < 0) n = mul(n, -1);
      return { pts, n, m };
    });
    const joints = [...edges].map(([k, [i, j]]) => { const [a, b] = k.split(",").map((x) => v[+x]); return { i, j, a, b }; });
    return solids[key] = { key, v, faces, joints, count: { F: f.length, V: v.length, E: edges.size } };
  }
  const count = (key) => CURVED.includes(key) ? null : solid(key).count;

  /* ---------- Opening a solid ---------- */
  // links[i] is the joint that ties face i to its parent. The faces keep the solid's own numbers; order lists parents first.
  function model(key, links) {
    const s = solid(key), round = CURVED.includes(key), side = (i) => i > 0 && i <= ROUND, faces = s.faces.map((f, i) => ({ ...f, kind: round && side(i) ? "curved" : "flat", id: i })), order = [0];
    for (let k = 0; k < order.length; k += 1) links.forEach((q, i) => { if (q && !order.includes(i) && (q.i === i ? q.j : q.i) === order[k]) order.push(i); });
    links.forEach((q, i) => {
      if (!q) return;
      const f = faces[i], up = faces[q.i === i ? q.j : q.i], c = cross(f.n, up.n), k = unit(sub(q.b, q.a));
      Object.assign(f, { parent: up.id, p: q.a, k: dot(k, c) < 0 ? mul(k, -1) : k, ang: [0, Math.atan2(Math.hypot(...c), dot(f.n, up.n))], when: [0, 1] });
      // A cylinder or cone first lifts its lid, then unrolls, then lies down.
      if (round) f.when = up.id === 0 ? [.55, 1] : side(i) ? [.12, .75] : [0, .5];
    });
    // Each joint that is not a hinge is cut open. Hinges between two strips of a curved side are not real edges.
    const cuts = s.joints.filter((q) => links[q.i] !== q && links[q.j] !== q);
    const smooth = round ? s.joints.filter((q) => side(q.i) && side(q.j)) : [];
    return { key, faces, order, cuts, smooth };
  }
  function firstNet(key) {
    const s = solid(key), n = s.faces.length, links = Array(n).fill(null), joint = (i, j) => s.joints.find((q) => q.i === i && q.j === j || q.i === j && q.j === i);
    if (CURVED.includes(key)) {
      links[1] = joint(0, 1);
      for (let k = 1; k <= ROUND / 2; k += 1) { links[1 + k] = joint(k, 1 + k); if (k < ROUND / 2) links[ROUND + 1 - k] = joint(k === 1 ? 1 : ROUND + 2 - k, ROUND + 1 - k); }
      if (key === "cyl") links[ROUND + 1] = joint(1, ROUND + 1);
      return model(key, links);
    }
    for (const done = [0]; done.length;) { const i = done.shift(); for (const q of s.joints) { const j = q.i === i ? q.j : q.j === i ? q.i : -1; if (j > 0 && !links[j]) { links[j] = q; done.push(j); } } }
    const m = model(key, links);
    return overlaps(m) ? anotherNet(key) : m;
  }
  // Joins the faces in a random order until the net lies flat without covering itself.
  function anotherNet(key, random = Math.random) {
    if (CURVED.includes(key)) return firstNet(key);
    const s = solid(key), n = s.faces.length;
    for (;;) {
      const links = Array(n).fill(null), inside = new Set([0]);
      while (inside.size < n) {
        const open = s.joints.filter((q) => inside.has(q.i) !== inside.has(q.j)), q = open[Math.floor(random() * open.length)], j = inside.has(q.i) ? q.j : q.i;
        links[j] = q;
        inside.add(j);
      }
      const m = model(key, links);
      if (!overlaps(m)) return m;
    }
  }
  // Where every face is when the model is open by t (0 to 1): its corners and the direction its outside looks.
  function pose(m, t) {
    const out = [], move = [];
    for (const i of m.order) {
      const f = m.faces[i], up = move[f.parent] || ((p) => p);
      if (f.parent === undefined) move[i] = up;
      else {
        const [a, b] = f.when, q = Math.max(0, Math.min(1, (t - a) / (b - a))), ang = f.ang[0] + (f.ang[1] - f.ang[0]) * q;
        move[i] = (p) => up(add(f.p, spin(sub(p, f.p), f.k, ang)));
      }
      const o = move[i]([0, 0, 0]);
      out[i] = { ...f, pts: f.pts.map(move[i]), n: sub(move[i](f.n), o) };
    }
    return out;
  }
  // Do two flat shapes with straight sides cover each other? They don't when a line fits between them.
  function cover(p, q) {
    for (const s of [p, q]) for (let i = 0; i < s.length; i += 1) {
      const a = s[i], b = s[(i + 1) % s.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (b[1] - a[1]) / l, y = (a[0] - b[0]) / l, on = (r) => r.map((v) => v[0] * x + v[1] * y), P = on(p), R = on(q);
      if (Math.max(...P) < Math.min(...R) + 1e-3 || Math.max(...R) < Math.min(...P) + 1e-3) return false;
    }
    return true;
  }
  const overlaps = (m) => { const f = pose(m, 1); return f.some((a, i) => f.some((b, j) => j > i && cover(a.pts, b.pts))); };

  /* ---------- Nets made of six squares. A net is a list of [column, row]. ---------- */
  const sorted = (cells) => { const x = Math.min(...cells.map((c) => c[0])), y = Math.min(...cells.map((c) => c[1])); return cells.map((c) => [c[0] - x, c[1] - y]).sort((a, b) => a[1] - b[1] || a[0] - b[0]); };
  // The same name for a net however it is turned or flipped.
  const name = (cells) => { let c = cells; const all = []; for (let i = 0; i < 8; i += 1) { c = c.map(([x, y]) => i === 4 ? [-x, y] : [-y, x]); all.push(sorted(c).join(" ")); } return all.sort()[0]; };
  const next = ([x, y]) => [[x + 1, y], [x, y + 1], [x - 1, y], [x, y - 1]], has = (cells, c) => cells.findIndex((d) => d[0] === c[0] && d[1] === c[1]);
  function joined(cells) {
    const seen = [0];
    for (let k = 0; k < seen.length; k += 1) for (const c of next(cells[seen[k]])) { const j = has(cells, c); if (j >= 0 && !seen.includes(j)) seen.push(j); }
    return seen.length === cells.length;
  }
  function squares(cells) {
    const cx = mean(cells.map(([x, y]) => [x, y, 0])), far = ([x, y]) => Math.hypot(x - cx[0], y - cx[1]), root = cells.reduce((best, c, i) => far(c) < far(cells[best]) - 1e-9 ? i : best, 0);
    const list = [cells[root], ...cells.filter((_, i) => i !== root)], faces = [], order = [0];
    const at = ([x, y]) => [2 * (x - list[0][0]), -2 * (y - list[0][1])];                // rows go down the page
    list.forEach((c, i) => { const [x, y] = at(c); faces.push({ id: i, cell: c, kind: "flat", n: [0, 0, -1], pts: [[x - 1, y - 1, 0], [x + 1, y - 1, 0], [x + 1, y + 1, 0], [x - 1, y + 1, 0]] }); });
    for (let k = 0; k < order.length; k += 1) for (const c of next(list[order[k]])) {
      const j = has(list, c);
      if (j < 0 || order.includes(j)) continue;
      const [x, y] = at(list[order[k]]), [u, v] = at(c), d = [(u - x) / 2, (v - y) / 2, 0];
      Object.assign(faces[j], { parent: order[k], p: [x + d[0], y + d[1], 0], k: [d[1], -d[0], 0], ang: [Math.PI / 2, 0], when: [0, 1] });
      order.push(j);
    }
    return { key: "cube", faces, order, cuts: [], smooth: [] };
  }
  const middles = (m) => pose(m, 0).map((f) => mean(f.pts));
  // Pairs of squares that land on the same face of the cube. No pairs: the net works.
  function clashes(m) { const c = middles(m), out = []; c.forEach((a, i) => c.forEach((b, j) => { if (j > i && Math.hypot(...sub(a, b)) < .1) out.push([i, j]); })); return out; }
  const opposite = (m, i) => { const c = middles(m); return c.findIndex((b) => Math.abs(Math.hypot(...sub(b, c[i])) - 2) < .1); };
  // All 35 ways to join six squares, then the 11 that fold into a cube.
  let SIX = [[[0, 0]]];
  for (let k = 1; k < 6; k += 1) { const all = new Map(); for (const s of SIX) for (const c of s) for (const d of next(c)) if (has(s, d) < 0) { const big = [...s, d]; all.set(name(big), sorted(big)); } SIX = [...all.values()]; }
  const long = (s) => { const w = Math.max(...s.map((c) => c[0])), h = Math.max(...s.map((c) => c[1])); return h > w ? sorted(s.map(([x, y]) => [y, -x])) : s; };
  SIX = SIX.map(long);
  const NETS = SIX.filter((s) => !clashes(squares(s)).length), FAKES = SIX.filter((s) => clashes(squares(s)).length);

  /* ---------- Practice: 10 questions ---------- */
  const PLAN = ["name", "count", "fold", "nameNet", "pickNet", "opposite", "count", "fold", "opposite", "which"];
  const LIKE = {                                         // shapes that are easy to mix up
    cube: ["box", "octa", "tprism", "spyr"], box: ["cube", "tprism", "hprism", "spyr"], tprism: ["tpyr", "box", "spyr", "hprism"], hprism: ["hpyr", "box", "cyl", "dodeca"],
    tpyr: ["tprism", "spyr", "cone", "octa"], spyr: ["tpyr", "tprism", "hpyr", "octa"], hpyr: ["hprism", "spyr", "cone", "tpyr"], cyl: ["cone", "hprism", "box"], cone: ["cyl", "hpyr", "tpyr", "spyr"],
    octa: ["icosa", "spyr", "dodeca", "tpyr"], dodeca: ["icosa", "octa", "hprism"], icosa: ["dodeca", "octa", "hpyr"],
  };
  function round(random = Math.random) {
    const r = (n) => Math.floor(random() * n), pick = (l) => l[r(l.length)], mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(i + 1); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const shapes = mix(KEYS), plain = mix(["cube", "box", "tprism", "hprism", "tpyr", "spyr", "hpyr", "octa"]), folds = mix([true, false]), whats = mix(["F", "V", "E"]);
    const turn = (s) => sorted(r(2) ? s.map(([x, y]) => [-x, y]) : s);
    return PLAN.map((type) => {
      if (type === "count") {
        const key = plain.pop(), what = whats.pop(), c = count(key), right = c[what], near = [c.F, c.V, c.E, right + 1, right + 2, right - 1, right + 3], options = [right];
        for (const n of near) if (options.length < 4 && n > 2 && !options.includes(n)) options.push(n);
        return { type, key, what, right, options: options.sort((a, b) => a - b) };
      }
      if (type === "fold") { const yes = folds.pop(); return { type, cells: turn(pick(yes ? NETS : FAKES)), right: yes ? "yes" : "no", options: ["yes", "no"] }; }
      if (type === "opposite") {
        const cells = turn(pick(NETS)), m = squares(cells), i = r(6), right = opposite(m, i);
        return { type, cells, i, right, options: [right, ...mix(row(6).filter((j) => j !== i && j !== right)).slice(0, 3)].sort((a, b) => a - b) };
      }
      if (type === "which") { const good = turn(pick(NETS)); return { type, right: 0, nets: [good, ...mix(FAKES).slice(0, 3).map(turn)], options: mix([0, 1, 2, 3]) }; }
      const key = shapes.pop();
      return { type, key, right: key, options: mix([key, ...mix(LIKE[key]).slice(0, 3)]) };
    });
  }

  const api = { KEYS, CURVED, PLAN, NETS, FAKES, solid, count, firstNet, anotherNet, pose, cover, overlaps, name, joined, squares, clashes, opposite, round, sub, dot, cross, mean, unit };
  if (typeof module !== "undefined") module.exports = api; else window.ShapeMath = api;
})();
