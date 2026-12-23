/* The math of the Volume simulation: exact volumes, liquid levels and the practice questions.
   No page code here, so Node can test it: require("./math.js"). */
(() => {
  /* ---------- The shapes ----------
     dims: the measurements, in order. min, max: what the + and − buttons in "See it" allow. start: the first example.
     tri: b is the base of the triangle, t the height of the triangle, h the height of the prism. */
  const SHAPES = {
    box: { dims: ["l", "w", "h"], min: [1, 1, 1], max: [6, 6, 6], start: [4, 3, 3], steps: 4 },
    cube: { dims: ["s"], min: [1], max: [6], start: [3], steps: 4 },
    tri: { dims: ["b", "t", "h"], min: [2, 2, 1], max: [6, 6, 6], start: [4, 3, 5], steps: 4 },
    cyl: { dims: ["r", "h"], min: [1, 1], max: [4, 6], start: [2, 4], steps: 4, pi: true },
    cone: { dims: ["r", "h"], min: [1, 2], max: [4, 6], start: [2, 3], steps: 4, pi: true, pour: 3 },
    pyr: { dims: ["s", "h"], min: [1, 2], max: [6, 6], start: [4, 3], steps: 4, pour: 3 },
    sph: { dims: ["r"], min: [1], max: [4], start: [3], steps: 3, pi: true, pour: 1 },
  };
  const KEYS = Object.keys(SHAPES);

  /* ---------- Exact numbers ----------
     A number is a fraction { n, d } in lowest terms, so ⅓ and 0.1 have no rounding errors. */
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  const Q = (n, d = 1) => { const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
  const num = (x) => Q(Math.round(x * 100), 100);          // a measurement has at most 2 decimals
  const mul = (...list) => list.reduce((p, x) => Q(p.n * x.n, p.d * x.d), Q(1));
  const val = (q) => q.n / q.d;
  // The decimal, when it ends (3/4 is 0.75). Otherwise null (8/3 stays a fraction).
  function decimal({ n, d }) {
    let places = 0, m = d;
    while (m % 10 === 0) { m /= 10; places += 1; }
    while (m % 5 === 0) { m /= 5; places += 1; }
    while (m % 2 === 0) { m /= 2; places += 1; }
    return m === 1 ? String(+(n / d).toFixed(places)) : null;
  }
  const group = (s) => { const [a, b] = s.split("."); return (a.length > 4 ? a.replace(/\B(?=(\d{3})+$)/g, "\u202f") : a) + (b ? `.${b}` : ""); };
  const round = (x) => group(x >= 1 ? x.toFixed(2) : String(+x.toPrecision(3)));

  // Base area B and volume V. For round shapes both are multiplied by π. The sphere's B belongs to the cylinder around it.
  function measure(shape, v) {
    const [x, y, z] = v.map(num);
    switch (shape) {
      case "box": { const B = mul(x, y); return { B, V: mul(B, z) }; }
      case "cube": { const B = mul(x, x); return { B, V: mul(B, x) }; }
      case "tri": { const B = mul(Q(1, 2), x, y); return { B, V: mul(B, z) }; }
      case "cyl": { const B = mul(x, x); return { B, V: mul(B, y), pi: true }; }
      case "cone": { const B = mul(x, x); return { B, V: mul(Q(1, 3), B, y), pi: true }; }
      case "pyr": { const B = mul(x, x); return { B, V: mul(Q(1, 3), B, y) }; }
      default: { const B = mul(x, x); return { B, cube: mul(B, x), V: mul(Q(4, 3), B, x), pi: true }; }
    }
  }
  const size = (m) => val(m.V) * (m.pi ? Math.PI : 1);

  /* ---------- Pouring ---------- */
  // How full the cylinder or prism is after some pours. A cone or pyramid gives a third each time, a sphere two thirds.
  const filled = (shape, pours) => pours * (shape === "sph" ? 2 : 1) / 3;
  // Height of the liquid (0 to 1, compared with the full height) when a part f of it is left.
  // A cone or pyramid stands on its point, so the volume grows with the cube of the height.
  function level(shape, f) {
    if (shape !== "sph") return Math.cbrt(f);
    let lo = 0, hi = 1;                                   // a sphere filled to height u holds u²(3 − 2u) of its volume
    for (let i = 0; i < 40; i += 1) { const u = (lo + hi) / 2; if (u * u * (3 - 2 * u) < f) lo = u; else hi = u; }
    return (lo + hi) / 2;
  }

  // A typed measurement. null means empty. Otherwise the number, or the kind of problem.
  const LIMIT = 50;
  function parse(s) {
    const x = s.trim().replace(",", ".").replace(/^[−–]/, "-");
    if (!x) return null;
    if (!/^-?(\d+\.?\d*|\.\d+)$/.test(x)) return "eNum";
    if (+x === 0) return "eZero";
    if (+x < 0) return "eNeg";
    if (+x > LIMIT) return "eBig";
    return /\.\d{3,}$/.test(x) ? "eLong" : +x;
  }

  /* ---------- Practice: 10 questions ----------
     A choice is { v, why }: v is a fraction (times π when the question has pi), or a word. why names the mistake behind it. */
  const TYPES = ["unit", "layers", "box", "cube", "tri", "cyl", "cylD", "pour", "point", "sph"];
  const same = (o) => (typeof o.v === "string" ? o.v : `${o.v.n}/${o.v.d}${o.sq ? "sq" : ""}`);
  function problem(type, random = Math.random) {
    for (;;) {
      const q = make(type, random);
      if (new Set(q.options.map(same)).size === q.options.length && q.options.every((o) => typeof o.v === "string" || o.v.n > 0)) return q;
    }
  }
  function make(type, random) {
    const r = (lo, hi) => lo + Math.floor(random() * (hi - lo + 1)), pick = (l) => l[r(0, l.length - 1)];
    const mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const done = (shape, v, right, wrong, more = {}) => ({ type, shape, v, pi: !!SHAPES[shape].pi, ...more, options: mix([{ v: right, ok: true }, ...Object.entries(wrong).map(([why, x]) => (why === "sq" && typeof x !== "string" ? { v: x, sq: true, why } : { v: x, why }))]) });
    const w = (n, d) => Q(n, d);
    if (type === "unit") { const u = pick(["cm", "m", "in", "ft"]); return done("box", [4, 3, 2], `${u}³`, { sq: `${u}²`, len: u }, { u }); }
    if (type === "layers") { const v = [r(2, 5), r(2, 4), r(3, 5)], B = v[0] * v[1], h = v[2]; return done("box", v, w(B * h), { add: w(B + h), one: w(B), less: w(B * (h - 1)) }, { B, h }); }
    if (type === "box") { const [l, b, h] = [r(3, 9), r(2, 6), r(2, 8)]; return done("box", [l, b, h], w(l * b * h), { sq: w(l * b * h), add: w(l + b + h), base: w(l * b) }); }
    if (type === "cube") { const s = r(2, 9); return done("cube", [s], w(s ** 3), { x3: w(3 * s), face: w(s * s), surf: w(6 * s * s) }, { n: s, x: "s" }); }
    if (type === "tri") { const [b, t, h] = [r(3, 8), r(2, 7), r(4, 10)]; return b * t % 2 ? make(type, random) : done("tri", [b, t, h], w(b * t * h / 2), { nohalf: w(b * t * h), base: w(b * t / 2), add: w(b + t + h) }); }
    if (type === "cyl") { const [a, h] = [r(3, 7), r(3, 10)]; return done("cyl", [a, h], w(a * a * h), { x2: w(2 * a * h), nosq: w(a * h), base: w(a * a) }, { n: a, x: "r" }); }
    if (type === "cylD") { const [a, h] = [r(3, 6), r(3, 10)]; return done("cyl", [a, h], w(a * a * h), { diam: w(4 * a * a * h), x2: w(2 * a * h), base: w(a * a) }, { d: 2 * a, n: a, x: "r" }); }
    if (type === "pour") { const V = 6 * r(2, 15); return done(pick(["cone", "pyr"]), [2, 3], w(V / 3), { all: w(V), half: w(V / 2), triple: w(3 * V) }, { V, pi: false }); }
    if (type === "point") {
      const shape = pick(["cone", "pyr"]), a = r(3, 7), h = 3 * r(1, 4), x = shape === "cone" ? "r" : "s";
      return done(shape, [a, h], w(a * a * h, 3), { no3: w(a * a * h), half: w(a * a * h, 2), x2: w(2 * a * h, 3) }, { n: a, x });
    }
    const a = r(2, 6);
    return done("sph", [a], w(4 * a ** 3, 3), { sqr: w(4 * a * a, 3), four: w(4 * a ** 3), x3: w(4 * a) }, { n: a, x: "r" });
  }

  const api = { SHAPES, KEYS, TYPES, LIMIT, Q, mul, val, decimal, group, round, measure, size, filled, level, parse, problem };
  if (typeof module !== "undefined") module.exports = api; else window.VolumeMath = api;
})();
