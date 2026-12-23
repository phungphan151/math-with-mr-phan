/* The three rigid transformations and the practice questions. Everything uses whole numbers.
   A move is one of:
     { k: "t", a, b }       translation: a right, b up (negative = left, down)
     { k: "r", deg, cw, c } rotation about the point c (the origin if there is no c): 90, 180 or 270 degrees
     { k: "f", line }       reflection across "x" (the x-axis), "y" (the y-axis) or "d" (the line y = x) */
(() => {
  const MAX = 7;                                            // the grid goes from -7 to 7
  // Triangles to start from. No two sides are equal, so a flip never looks like a turn.
  // Each one stays on one side of both axes and of y = x, so it never covers its own image.
  const STARTS = [
    [[2, 1], [6, 1], [6, 3]],
    [[-6, 1], [-1, 1], [-5, 3]],
    [[-6, -1], [-2, -1], [-6, -3]],
    [[1, -2], [3, -2], [1, -6]],
  ];
  const plus0 = (n) => n + 0 || 0;                          // no "-0"
  // How many degrees counterclockwise: 90 clockwise is 270 counterclockwise.
  const ccw = (m) => (m.cw ? 360 - m.deg : m.deg) % 360;
  function apply(m, [x, y]) {
    if (m.c) { const [h, k] = m.c, [u, v] = apply({ ...m, c: null }, [x - h, y - k]); return [u + h, v + k].map(plus0); }
    let p;
    if (m.k === "t") p = [x + m.a, y + m.b];
    else if (m.k === "r") p = { 90: [-y, x], 180: [-x, -y], 270: [y, -x] }[ccw(m)];
    else p = { x: [x, -y], y: [-x, y], d: [y, x] }[m.line];
    return p.map(plus0);
  }
  // Where a point is part of the way through the move (e goes from 0 to 1).
  function along(m, [x, y], e) {
    if (m.k === "r") {
      const w = (m.cw ? -1 : 1) * m.deg * e * Math.PI / 180, c = Math.cos(w), s = Math.sin(w), [h, k] = m.c || [0, 0], u = x - h, v = y - k;
      return [h + u * c - v * s, k + u * s + v * c];
    }
    const [u, v] = apply(m, [x, y]);
    return [x + (u - x) * e, y + (v - y) * e];
  }
  // true when x and y trade places, as in (x, y) → (−y, x)
  const swaps = (m) => m.k === "r" ? m.deg !== 180 : m.line === "d";
  const same = (m, n) => [[2, 1], [-1, 3]].every((p) => String(apply(m, p)) === String(apply(n, p)));
  // The biggest slides that keep a shape on the grid.
  const room = (pts, lim = 6) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return { a: [-lim - Math.min(...xs), lim - Math.max(...xs)], b: [-lim - Math.min(...ys), lim - Math.max(...ys)] }; };
  const fit = (pts, a, b, lim) => { const r = room(pts, lim), c = (v, [lo, hi]) => plus0(Math.max(lo, Math.min(hi, v))); return { k: "t", a: c(a, r.a), b: c(b, r.b) }; };

  // How far the grid must reach to show the whole move, also on the way. ready: the move has not started yet.
  const VIEWS = [MAX, 10, 14, 18, 24];
  function reach(m, pts, ready) {
    const all = [...pts, ...(m.c ? [m.c] : [])];
    if (!ready || m.k === "t") for (let i = 1; i <= 24; i += 1) for (const p of pts) all.push(along(m, p, i / 24));
    const far = Math.max(...all.flat().map(Math.abs));
    return VIEWS.find((v) => v >= far - .01) ?? VIEWS.at(-1);
  }
  // Three corners in one line are not a triangle.
  const flat = ([a, b, c]) => (b[0] - a[0]) * (c[1] - a[1]) === (c[0] - a[0]) * (b[1] - a[1]);

  const rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const one = (list) => list[rnd(0, list.length - 1)];
  const shuffle = (list) => { const l = [...list]; for (let i = l.length - 1; i > 0; i -= 1) { const j = rnd(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; };
  const T = (a, b) => ({ k: "t", a, b }), R = (deg, cw) => ({ k: "r", deg, cw }), F = (line) => ({ k: "f", line });

  // Every wrong choice is what a different move would give: the wrong sign, x and y swapped, or the wrong direction.
  // So the explanation can say which move it belongs to. Two choices never describe the same move.
  function wrongs(m) {
    let list;
    if (m.k === "t") list = shuffle([T(-m.a, -m.b), T(m.a, -m.b), T(-m.a, m.b), T(m.b, m.a)]);
    else if (m.k === "r" && m.deg === 180) list = shuffle([F("x"), F("y"), F("d"), R(90, Math.random() < .5)]);
    else if (m.k === "r") list = [R(m.deg, !m.cw), F("d"), ...shuffle([R(180, m.cw), F("x"), F("y")])];
    else if (m.line === "d") list = [R(90, true), R(90, false), ...shuffle([F("x"), F("y")])];
    else list = [F(m.line === "x" ? "y" : "x"), ...shuffle([R(180, Math.random() < .5), F("d"), R(90, Math.random() < .5)])];
    return list.filter((w, i) => !same(w, m) && !list.slice(0, i).some((o) => same(o, w))).slice(0, 3);
  }
  const anyTurn = () => R(one([90, 180, 270]), Math.random() < .5);
  const anyFlip = () => F(one(["x", "y", "d"]));
  // A slide with two different sizes, so swapping a and b is always a mistake. far: the image clears the shape.
  function anySlide(pts, far) {
    const { a: [a0, a1], b: [b0, b1] } = room(pts);
    for (;;) {
      const a = rnd(a0, a1), b = rnd(b0, b1);
      if (a && b && Math.abs(a) !== Math.abs(b) && (far ? Math.abs(a) > 5 || Math.abs(b) > 5 : Math.abs(a) < 7 && Math.abs(b) < 7)) return T(a, b);
    }
  }
  const anyMove = { t: anySlide, r: anyTurn, f: anyFlip };
  // Never on an axis or on y = x or y = -x, so the images under different moves are all different.
  function anyPoint() { for (;;) { const x = rnd(1, 6), y = rnd(1, 6); if (x !== y) return [x * one([-1, 1]), y * one([-1, 1])]; } }

  // type "name": which of the three? "move": which exact move? "point": where is P′? "rule": which rule?
  function question(type, k) {
    const pts = type === "point" ? [anyPoint()] : one(STARTS), m = anyMove[k](pts, type === "name");
    const options = type === "name" ? ["t", "r", "f"] : shuffle([m, ...wrongs(m)]);
    return { type, pts, m, options, right: type === "name" ? options.indexOf(k) : options.indexOf(m) };
  }
  // Ten questions, from the big idea to the rules. Every round has all three moves many times.
  function round() {
    const n = shuffle(["t", "r", "f"]), p = shuffle(["t", "r", "f"]), w = shuffle(["r", "f"]), z = shuffle(["t", one(["r", "f"])]);
    return [["name", n[0]], ["name", n[1]], ["point", p[0]], ["move", w[0]], ["rule", z[0]], ["name", n[2]], ["point", p[1]], ["move", w[1]], ["point", p[2]], ["rule", z[1]]].map((q) => question(...q));
  }

  (typeof window === "undefined" ? globalThis : window).MoveMath = { MAX, STARTS, apply, along, swaps, same, room, fit, reach, flat, ccw, wrongs, question, round };
})();
