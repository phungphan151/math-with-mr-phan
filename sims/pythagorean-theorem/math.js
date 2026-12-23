/* The math of the Pythagorean Theorem simulation: the cut-and-slide proof, a missing side, and the practice questions.
   No page code here, so Node can test it: require("./math.js"). */
(() => {
  const MAX = 12;                                         // the longest leg in "See it"

  /* ---------- The proof ----------
     The triangle has its right angle at (0, 0), leg a along x and leg b up along y.
     Cut the larger leg square through its center O: one cut parallel to the hypotenuse, one at a right angle to it.
     That makes 4 equal pieces. Each one only slides (it never turns) into a corner of the hypotenuse square,
     and the hole left in the middle is exactly the smaller leg square. True for every a and b.
     Each piece is { pts, move }: its corners, and how far it slides. */
  function proof(a, b) {
    const c = Math.hypot(a, b), u = [a / c, -b / c], v = [b / c, a / c];      // u runs along the hypotenuse, v away from the triangle
    const sqA = [[0, 0], [a, 0], [a, -a], [0, -a]], sqB = [[0, 0], [0, b], [-b, b], [-b, 0]];
    const sqC = [[0, b], [a, 0], [a + b, a], [b, a + b]], Q = [(a + b) / 2, (a + b) / 2];
    const big = b >= a ? "b" : "a", from = big === "b" ? sqB : sqA, small = big === "b" ? sqA : sqB;
    const mid = (s) => [(s[0][0] + s[2][0]) / 2, (s[0][1] + s[2][1]) / 2], O = mid(from), at = (p, k, l) => [p[0] + k * u[0] + l * v[0], p[1] + k * u[1] + l * v[1]];
    const pieces = [[-1, 1], [1, 1], [1, -1], [-1, -1]].map(([su, sv]) => {
      const h = c / 2, dir = [su * u[0] + sv * v[0], su * u[1] + sv * v[1]];
      const corner = from.reduce((best, p) => (p[0] - O[0]) * dir[0] + (p[1] - O[1]) * dir[1] > (best[0] - O[0]) * dir[0] + (best[1] - O[1]) * dir[1] + 1e-9 ? p : best);
      const to = at(Q, -su * h, -sv * h);
      return { pts: [O, at(O, su * h, 0), corner, at(O, 0, sv * h)], move: [to[0] - O[0], to[1] - O[1]] };
    });
    const m = mid(small);
    return { c, u, v, sqA, sqB, sqC, O, Q, big, small, pieces, fill: [Q[0] - m[0], Q[1] - m[1]], cut: [c / 2, u, v] };
  }

  /* ---------- Square roots, exact ----------
     Numbers with up to 2 decimals become whole hundredths, so 1.5² + 2² = 6.25 has no rounding errors. */
  const cents = (x) => Math.round(x * 100);
  const isSquare = (n) => { const r = Math.round(Math.sqrt(n)); return r * r === n; };
  const sq = (x) => cents(x) ** 2 / 1e4;
  // Finds the missing side. kind "c": x and y are the legs. kind "leg": x is the leg, y the hypotenuse.
  function solve(kind, x, y) {
    const X = cents(x), Y = cents(y), N = kind === "c" ? X * X + Y * Y : Y * Y - X * X;
    if (kind !== "c" && N <= 0) return { error: X === Y ? "same" : "short" };
    const exact = isSquare(N), root = Math.sqrt(N) / 100;
    return { x2: X * X / 1e4, y2: Y * Y / 1e4, n: N / 1e4, exact, root, text: exact ? String(Math.round(Math.sqrt(N)) / 100) : root.toFixed(2) };
  }
  // A typed length: a number above 0 and up to 1000 with at most 2 decimals. null means empty.
  function parse(s) {
    const x = s.trim().replace(",", ".");
    if (!x) return null;
    if (!/^(\d+\.?\d{0,2}|\.\d{1,2})$/.test(x)) return NaN;
    return +x > 0 && +x <= 1000 ? +x : NaN;
  }

  /* ---------- Practice: 10 questions, each with 4 choices ----------
     A choice is { v, r, why }: a number v, or its square root when r is true. why names the mistake behind it. */
  const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15]];
  const TYPES = ["name", "areas", "hyp", "setup", "root", "leg", "error", "legRoot", "between", "word"];
  function problem(type, random = Math.random) {
    const r = (lo, hi) => lo + Math.floor(random() * (hi - lo + 1)), pick = (l) => l[r(0, l.length - 1)];
    const mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const swap = ([a, b, c]) => random() < .5 ? [a, b, c] : [b, a, c];
    const flip = random() < .5;
    const odd = () => { let a, b; do { a = r(2, 8); b = r(2, 8); } while (a === b || isSquare(a * a + b * b)); return [a, b]; };
    const done = (q) => ({ type, flip, ...q, options: mix(q.options) });
    const yes = (v, root) => ({ v, r: root, ok: true }), no = (why, v, root) => ({ v, r: root, why });
    if (type === "name") { const [a, b, c] = mix(["p", "q", "r"]); return done({ a: r(3, 5), b: r(3, 5), names: { a, b, c }, options: [{ v: c, ok: true }, { v: a, why: "leg" }, { v: b, why: "leg" }] }); }
    if (type === "error") { const [a, b, c] = pick(TRIPLES); return done({ a, b, c, options: [{ v: "sq", ok: true }, { v: "sub", why: "sub" }, { v: "fine", why: "fine" }] }); }
    if (type === "areas") {
      const [a, b, c] = swap(pick(TRIPLES.slice(0, 3)));
      return done({ a, b, c, options: [yes(c * c), no("root", c), no("minus", Math.abs(a * a - b * b)), no("sumsq", (a + b) ** 2)] });
    }
    if (type === "hyp") {
      const [a, b, c] = swap(pick(TRIPLES));
      return done({ a, b, c, options: [yes(c), no("add", a + b), no("noroot", c * c), no("minusR", Math.abs(a * a - b * b), true)] });
    }
    if (type === "setup") {
      const [a, b, c] = swap(pick(TRIPLES));
      return done({ a, b, c, options: [{ v: "ok", ok: true }, { v: "all", why: "sAll" }, { v: "plain", why: "sPlain" }, { v: "minus", why: "sMinus" }] });
    }
    if (type === "root") {
      const [a, b] = odd();
      return done({ a, b, options: [yes(a * a + b * b, true), no("add", a + b), no("noroot", a * a + b * b), no("minusR", Math.abs(a * a - b * b), true)] });
    }
    if (type === "leg") {
      const [a, b, c] = swap(pick(TRIPLES));
      return done({ a, b, c, options: [yes(b), no("take", c - a), no("noroot", b * b), no("plusR", a * a + c * c, true)] });
    }
    if (type === "legRoot") {
      let a, c;
      do { a = r(2, 7); c = r(a + 2, 9); } while (isSquare(c * c - a * a));
      return done({ a, c, options: [yes(c * c - a * a, true), no("take", c - a), no("noroot", c * c - a * a), no("plusR", a * a + c * c, true)] });
    }
    if (type === "between") {
      let a, b;
      do [a, b] = odd(); while (a * a + b * b < 17);
      const k = Math.floor(Math.hypot(a, b));
      return done({ a, b, k, options: [{ v: k, ok: true }, { v: k + 1, why: "btw" }, { v: k - 1, why: "btw" }, { v: k + 2, why: "btw" }] });
    }
    const [a, b, c] = pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);                    // a ladder of length c, a from the wall
    return done({ type: "word", flip: false, a, b, c, options: [yes(b), no("take", c - a), no("plusR", a * a + c * c, true), no("noroot", b * b)] });
  }

  const api = { MAX, TYPES, proof, solve, parse, isSquare, sq, problem };
  if (typeof module !== "undefined") module.exports = api; else window.PythagorasMath = api;
})();
