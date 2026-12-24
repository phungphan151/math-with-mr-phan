/* The math of the Area simulation: the shapes, how their pieces move, exact areas and the practice questions.
   No page code here, so Node can test it: require("./math.js"). */
(() => {
  /* ---------- The shapes ----------
     A group is one button in the picker. Its kinds share one rule. */
  const GROUPS = { rect: ["rect", "square"], para: ["para"], tri: ["tri", "right", "iso", "equi"], trap: ["trap"], circle: ["circle"], semi: ["semi"], sector: ["sector"] };
  const KEYS = Object.values(GROUPS).flat();
  // Measurements in "See it": [smallest, largest, at the start]. k is how far the top leans. It never changes the area.
  const DIMS = {
    rect: { l: [1, 10, 6], w: [1, 7, 4] }, square: { s: [1, 8, 5] },
    para: { b: [2, 9, 6], h: [2, 6, 4], k: [1, 4, 2] },
    tri: { b: [2, 8, 6], h: [2, 6, 4], k: [-2, 10, 2] }, right: { a: [2, 6, 4], b: [2, 8, 6] },
    iso: { b: [2, 8, 6], h: [2, 6, 4] }, equi: { a: [2, 8, 6] },
    trap: { a: [2, 7, 4], b: [3, 8, 7], h: [2, 6, 4], k: [0, 3, 1] },
    circle: { r: [1, 6, 3] }, semi: { r: [1, 6, 4] }, sector: { r: [2, 6, 4], q: [30, 330, 90] },      // q is the angle θ, in steps of 15°
  };
  // The number of the last step. Two triangles or trapezoids need one more step when they don't make a rectangle right away.
  const last = (key, d) => key === "circle" || (GROUPS.tri.includes(key) || key === "trap") && triangleOf(key, d).k !== 0 ? 3 : 2;
  const SLICES = [8, 16, 32, 64];
  const start = (key) => Object.fromEntries(Object.entries(DIMS[key]).map(([k, v]) => [k, v[2]]));
  // How far a measurement can go right now. Some depend on the base.
  function limits(key, d, name) {
    let [lo, hi] = DIMS[key][name];
    if (name === "k") hi = key === "para" ? Math.min(hi, d.b) : key === "tri" ? d.b + 2 : Math.min(hi, d.b - 1);
    if (key === "trap" && name === "a") hi = Math.min(hi, d.b - 1);
    return [lo, hi];
  }
  function tidy(key, d) {
    const x = { ...d };
    for (const n of ["b", ...Object.keys(DIMS[key])]) if (n in x) { const [lo, hi] = limits(key, x, n); x[n] = Math.max(lo, Math.min(hi, x[n])); }
    return x;
  }

  /* ---------- Where the pieces are ----------
     p is the step, with parts of a step in between: 1.5 is halfway from step 1 to step 2.
     Pieces only slide and turn. They never stretch, so the area can't change. */
  const R3 = Math.sqrt(3), part = (p, i) => Math.max(0, Math.min(1, p - i));
  const triangleOf = (key, d) => key === "right" ? { b: d.b, h: d.a, k: 0 } : key === "iso" ? { b: d.b, h: d.h, k: d.b / 2 } : key === "equi" ? { b: d.a, h: d.a * R3 / 2, k: d.a / 2 } : d;
  function corners(key, d) {
    if (key === "rect") return [[0, 0], [d.l, 0], [d.l, d.w], [0, d.w]];
    if (key === "square") return [[0, 0], [d.s, 0], [d.s, d.s], [0, d.s]];
    if (key === "para") return [[0, 0], [d.b, 0], [d.b + d.k, d.h], [d.k, d.h]];
    if (key === "trap") return [[0, 0], [d.b, 0], [d.k + d.a, d.h], [d.k, d.h]];
    const { b, h, k } = triangleOf(key, d);
    return [[0, 0], [b, 0], [k, h]];
  }
  // Parallelogram: cut straight up at x = k, then slide the right triangle by b.
  function cutAndSlide(d, p) {
    const e = part(p, 1) * d.b;
    return [[[d.k, 0], [d.b, 0], [d.b + d.k, d.h], [d.k, d.h]], [[e, 0], [d.k + e, 0], [d.k + e, d.h]]];
  }
  // Triangle and trapezoid: a copy turns 180° around its own middle while it slides to the right side.
  function turnedCopy(key, d, p) {
    const pts = corners(key, d), n = pts.length, e = part(p, 0), a = Math.PI * e, cos = Math.cos(a), sin = Math.sin(a);
    const xs = pts.map((q) => q[0]), C = [(Math.min(...xs) + Math.max(...xs)) / 2, pts[n - 1][1] / 2];
    const M = [(pts[1][0] + pts[2][0]) / 2, (pts[1][1] + pts[2][1]) / 2], T = [2 * (M[0] - C[0]) * e, 2 * (M[1] - C[1]) * e];
    return pts.map(([x, y]) => [C[0] + (x - C[0]) * cos - (y - C[1]) * sin + T[0], C[1] + (x - C[0]) * sin + (y - C[1]) * cos + T[1]]);
  }
  /* The turned copy and the shape make a parallelogram. Cut it straight up along the height, and move what sticks out by the
     whole base: now it is a rectangle from x = from, with the height on one side. When the top leans past the base (k > b), a
     piece sticks out on both sides. A piece is { pts, copy, by }: its corners before the move, whether it is from the copy,
     and how far it moves. */
  function boxed(key, d) {
    const { k } = triangleOf(key, d), base = key === "trap" ? d.a + d.b : triangleOf(key, d).b, from = k < base ? k : k - base, pieces = [];
    [corners(key, d), turnedCopy(key, d, 1)].forEach((shape, i) => {
      for (const n of [-1, 0, 1]) {
        const pts = strip(shape, from - n * base, from - (n - 1) * base);
        if (pts.length > 2) pieces.push({ pts, copy: i === 1, by: n * base });
      }
    });
    return { from, base, pieces };
  }
  // The part of a shape between x = lo and x = hi
  function strip(shape, lo, hi) {
    const cut = (pts, x, way) => pts.flatMap((p, i) => {
      const q = pts[(i + 1) % pts.length], P = (p[0] - x) * way, Q = (q[0] - x) * way, t = P / (P - Q);
      return [...(P >= 0 ? [p] : []), ...(P * Q < 0 ? [[x, p[1] + (q[1] - p[1]) * t]] : [])];
    });
    const tidied = shape.map((p) => p.map((v) => Math.round(v * 1e6) / 1e6)), near = (x) => Math.round(x * 1e6) / 1e6;
    const pts = cut(cut(tidied, near(lo), 1), near(hi), -1);
    return pts.some((p) => p[0] - pts[0][0]) ? pts : [];
  }
  /* Circle: n equal slices. Each half is a chain of slices joined at the ends of their arcs. From step 1 to 2 the chain
     unrolls until it is straight, and from 2 to 3 the two chains fit into each other. The center of the circle is (0, 0).
     A slice is { tip, turn, half, top }: its point, the direction it opens, half its angle, and which half it is from. */
  function slices(r, n, p) {
    const half = Math.PI / n, m = n / 2, chord = 2 * r * Math.sin(half), H = r * Math.cos(half), open = part(p, 1), shut = part(p, 2);
    const turns = Array.from({ length: m }, (_, j) => (j - (m - 1) / 2) * 2 * half * (1 - open));
    const ends = [[0, 0]];
    turns.forEach((t, j) => ends.push([ends[j][0] + chord * Math.cos(t), ends[j][1] + chord * Math.sin(t)]));
    const mid = ends[m / 2], out = [];
    // The two halves move apart just enough that no point crosses the middle while they unroll.
    const peak = Math.max(...turns.map((t, j) => (ends[j][1] + ends[j + 1][1]) / 2 - mid[1] + H * Math.cos(t)), ends[0][1] - mid[1]);
    const low = -peak - open * r * .12, y = low + (-H / 2 - low) * shut;
    turns.forEach((t, j) => {
      const x0 = (ends[j][0] + ends[j + 1][0]) / 2 - mid[0], y0 = (ends[j][1] + ends[j + 1][1]) / 2 - mid[1] + y;
      const tip = [x0 - H * Math.sin(t) - chord / 4 * shut, y0 + H * Math.cos(t)];
      out.push({ tip, turn: t - Math.PI / 2, half, top: false }, { tip: [-tip[0], -tip[1]], turn: t + Math.PI / 2, half, top: true });
    });
    return out;
  }
  // The room the picture needs: [left, bottom, right, top], and tall for the copy while it turns.
  function room(key, d) {
    if (key === "circle") return { box: [-Math.PI * d.r / 2, -1.12 * d.r, Math.PI * d.r / 2, 1.12 * d.r], tall: 0 };
    if (key === "semi" || key === "sector") return { box: [-d.r, -d.r, d.r, d.r], tall: 0 };
    const pts = [...corners(key, d)];
    let tall = 0;
    if (key === "para") pts.push(...cutAndSlide(d, 2).flat());
    if (GROUPS.tri.includes(key) || key === "trap") {
      pts.push(...turnedCopy(key, d, 1));
      for (let e = 0; e <= 1; e += .05) tall = Math.max(tall, ...turnedCopy(key, d, e).map((q) => Math.abs(q[1] - pts[2][1] / 2) * 2));
    }
    const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
    return { box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], tall };
  }

  /* ---------- Exact areas ----------
     An area is { n, d, u }: the fraction n/d, times π when u is "π", times √3 when u is "√3".
     Lengths have at most 2 decimals, so in hundredths everything is a whole number. */
  const cents = (x) => Math.round(x * 100), gcd = (a, b) => b ? gcd(b, a % b) : a;
  const make = (n, d, u = "") => { const g = gcd(n, d); return { n: n / g, d: d / g, u }; };
  function area(key, d) {
    const c = Object.fromEntries(Object.entries(d).map(([k, v]) => [k, cents(v)]));
    switch (key) {
      case "rect": return make(c.l * c.w, 1e4);
      case "square": return make(c.s * c.s, 1e4);
      case "para": return make(c.b * c.h, 1e4);
      case "tri": case "iso": return make(c.b * c.h, 2e4);
      case "right": return make(c.a * c.b, 2e4);
      case "equi": return make(c.a * c.a, 4e4, "√3");
      case "trap": return make((c.a + c.b) * c.h, 2e4);
      case "circle": return make(c.r * c.r, 1e4, "π");
      case "semi": return make(c.r * c.r, 2e4, "π");
      default: return make(d.q * c.r * c.r, 360e4, "π");
    }
  }
  const value = (x) => x.n / x.d * (x.u === "π" ? Math.PI : x.u ? R3 : 1);
  const ends = (d) => { let x = d; for (const f of [2, 5]) while (x % f === 0) x /= f; return x === 1; };     // does the decimal end?
  const num = (x) => String(+(+x).toFixed(6));                      // 0.1 + 0.2 shows as 0.3

  // A typed length: above 0, up to 1000, at most 2 decimals. null means empty; "zero" and "bad" say what is wrong. Angles: more than 0, less than 360.
  function parse(s, angle = false) {
    const x = s.trim().replace(",", ".").replace(/°$/, "");
    if (!x) return null;
    if (angle) return /^\d+$/.test(x) && +x > 0 && +x < 360 ? +x : "angle";
    if (/^[-−]\s*[\d.]+$/.test(x) || /^0*\.?0*$/.test(x) && x !== ".") return "zero";
    return /^(\d+\.?\d{0,2}|\.\d{1,2})$/.test(x) && +x <= 1000 ? +x : "bad";
  }

  /* ---------- Practice: 10 questions ----------
     A choice is { v, u, why }: the number, "π" when it is times π, and the mistake behind it. The right one has ok. */
  const TYPES = ["rect", "height", "para", "tri", "right", "trap", "circle", "dia", "semi", "sector"];
  const SIDES = [[3, 4, 5], [6, 8, 10]], RIGHT = [[9, 12, 15], [8, 15, 17], [12, 16, 20], [10, 24, 26]];
  const PARTS = [[90, 4], [90, 6], [90, 8], [60, 6], [60, 12], [120, 3], [120, 6], [45, 4], [45, 8]];
  function problem(type, random = Math.random) {
    const r = (lo, hi) => lo + Math.floor(random() * (hi - lo + 1)), pick = (l) => l[r(0, l.length - 1)];
    const mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const ask = (key, d, u, yes, wrong, more = {}) => ({ type, key, d, ...more, options: mix([{ v: yes, u, ok: true }, ...wrong.map(([why, v, w = u]) => ({ v, u: w, why }))]) });
    const one = () => {
      if (type === "rect") { const w = r(2, 6), l = r(w + 1, 10); return ask("rect", { l, w }, "", l * w, [["add", l + w], ["per", 2 * (l + w)], ["noHalf", l * w / 2]]); }
      if (type === "height") {
        const [k, h] = pick([[2, 4], [3, 4], [2, 5]]), [base, up, slant] = mix(["p", "q", "r"]);
        return { type, key: "para", d: { b: r(5, 7), h, k }, names: { b: base, h: up, s: slant }, options: ["p", "q", "r"].map((v) => v === up ? { v, u: "", ok: true } : { v, u: "", why: v === base ? "isBase" : "isSlant" }) };
      }
      if (type === "para") { const t = pick(SIDES), [k, h, s] = random() < .5 ? t : [t[1], t[0], t[2]], b = r(k + 1, k + 6); return ask("para", { b, h, k }, "", b * h, [["slant", b * s], ["per", 2 * (b + s)], ["noHalf", b * h / 2]], { slant: s }); }
      if (type === "tri") { const [g, h, s] = pick(SIDES), b = r(g + 2, g + 8); return ask("tri", { b, h, k: b - g }, "", b * h / 2, [["half", b * h], ["slant", b * s / 2], ["add", b + h]], { slant: s }); }
      if (type === "right") { const t = pick(RIGHT), [a, b, c] = random() < .5 ? t : [t[1], t[0], t[2]]; return ask("right", { a, b }, "", a * b / 2, [["half", a * b], ["slant", b * c / 2], ["per", a + b + c]], { slant: c }); }
      if (type === "trap") { const a = r(3, 7), b = r(a + 2, 12), h = r(2, 8); return ask("trap", { a, b, h, k: 1 }, "", (a + b) * h / 2, [["half", (a + b) * h], ["one", b * h / 2], ["add", a + b + h]]); }
      if (type === "circle") { const R = r(3, 10); return ask("circle", { r: R }, "π", R * R, [["circ", 2 * R], ["dia", 4 * R * R], ["noPi", R * R, ""]]); }
      if (type === "dia") { const R = r(3, 10); return ask("circle", { r: R }, "π", R * R, [["diaD", 4 * R * R], ["circ", 2 * R], ["late", 2 * R * R]], { across: 2 * R }); }
      if (type === "semi") { const R = pick([4, 6, 8, 10]); return ask("semi", { r: R }, "π", R * R / 2, [["whole", R * R], ["arc", R], ["dia", 2 * R * R]]); }
      const [q, R] = pick(PARTS);
      return ask("sector", { r: R, q }, "π", q * R * R / 360, [["whole", R * R], ["turn", q * R * R / 180], ["arc", q * 2 * R / 360]]);
    };
    let q;
    do q = one(); while (new Set(q.options.map((o) => o.v + o.u)).size < q.options.length || type === "trap" && q.options.some((o) => o.v % .5));
    return q;
  }

  const api = { GROUPS, KEYS, DIMS, SLICES, TYPES, last, start, limits, tidy, triangleOf, corners, cutAndSlide, turnedCopy, boxed, slices, room, area, value, ends, num, parse, problem, make };
  if (typeof module !== "undefined") module.exports = api; else window.AreaMath = api;
})();
