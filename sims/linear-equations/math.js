/* The math of the y = mx + b simulation. Fractions are [top, bottom] in simplest form, with the bottom above 0.
   No page code here, so Node can test it: require("./math.js"). */
(() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const Q = (n, d = 1) => { const g = gcd(n, d) || 1, s = d < 0 ? -1 : 1; return [s * n / g || 0, s * d / g]; };
  const add = (a, b) => Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), mul = (a, b) => Q(a[0] * b[0], a[1] * b[1]), neg = (a) => [-a[0] || 0, a[1]], val = (a) => a[0] / a[1], same = (a, b) => a[0] === b[0] && a[1] === b[1];
  const yAt = (m, b, x) => add(mul(m, Q(x)), b);
  // The line through two points, or null when it is vertical
  function through([x1, y1], [x2, y2]) { if (x1 === x2) return null; const m = Q(y2 - y1, x2 - x1); return { m, b: add(Q(y1), neg(mul(m, Q(x1)))) }; }

  /* ---------- Practice: 10 questions. H makes HTML: H.q(fraction), H.eq(m, b), H.plot(m, b, size) and H.table(rows). ---------- */
  function round(H, random = Math.random) {
    const r = (n) => Math.floor(random() * n), pick = (l) => l[r(l.length)], mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(i + 1); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const choose = (right, wrong) => { const seen = new Set([String(right)]), out = [{ v: right, ok: true }]; for (const [v, m] of wrong) if (out.length < 4 && !seen.has(String(v))) { seen.add(String(v)); out.push({ v, m }); } return mix(out); };
    const M = () => pick([[2, 1], [3, 1], [-2, 1], [-1, 1], [1, 2], [-1, 2], [3, 2], [2, 3], [-3, 1], [4, 1]]), whole = () => [pick([2, 3, 4, 5, -2, -3]), 1], B = () => [pick([1, 2, 3, 4, 5, -1, -2, -3, -4]), 1], out = [];
    const { q, eq } = H, flip = (m) => Q(m[1], m[0]), different = (m) => { let b = B(); while (same(b, m) || same(b, neg(m))) b = B(); return b; };
    { const m = M(), b = different(m); out.push({ ask: ["qSlope", { e: eq(m, b) }], options: choose(q(m), [[q(b), ["mIsB"]], [q(neg(m)), ["mSign"]], [q(neg(b)), ["mIsB"]]]), why: ["xSlope", { m: q(m) }] }); }
    { const m = whole(), b = different(m); out.push({ ask: ["qInt", { e: eq(m, b) }], options: choose(`(0, ${H.n(b[0])})`, [[`(${H.n(b[0])}, 0)`, ["mSwapXY"]], [`(0, ${H.n(m[0])})`, ["mIsM"]], [`(0, ${H.n(-b[0])})`, ["mSign"]]]), why: ["xInt", { b: q(b) }] }); }
    { const m = M(), b = different(m); out.push({ ask: ["qEqGraph"], pic: () => H.plot(m, b, { points: true }), options: choose(eq(m, b), [[eq(neg(m), b), [val(m) > 0 ? "mUp" : "mDown"]], [eq(m, neg(b)), ["mCross", { b: q(b) }]], [eq(b, m), ["mTraded"]]]), why: ["xGraph", { b: q(b), m: q(m), r: H.n(m[0]), s: m[1] }] }); }
    { const m = M(); let b = different(m); while (Math.abs(b[0]) < 2) b = different(m); const mini = (a, c) => H.plot(a, c, { mini: true }); out.push({ ask: ["qGraph", { e: eq(m, b) }], options: choose(mini(m, b), [[mini(neg(m), b), [val(m) > 0 ? "mMustUp" : "mMustDown", { m: q(m) }]], [mini(m, neg(b)), ["mCross", { b: q(b) }]], [mini(neg(m), neg(b)), ["mCross", { b: q(b) }]]]), why: ["xGraph", { b: q(b), m: q(m), r: H.n(m[0]), s: m[1] }] }); }
    { const m = whole(), b = B(), x = 2 + r(4), y = m[0] * x + b[0]; out.push({ ask: ["qY", { e: eq(m, b), x }], options: choose(H.n(y), [[H.n(m[0] * x), ["mForgot", { b: q(b) }]], [H.n(m[0] + x + b[0]), ["mAdded", { m: q(m), x }]], [H.n(m[0] * (x + b[0])), ["mOrder"]], [H.n(y + m[0]), ["mCheck"]]]), why: ["xY", { x }], lines: [`y = ${H.n(m[0])} × ${x} ${b[0] < 0 ? "−" : "+"} ${Math.abs(b[0])} = ${H.n(y)}`] }); }
    { const m = whole(), b = different(m), rows = [0, 1, 2, 3].map((x) => [x, m[0] * x + b[0]]); out.push({ ask: ["qTable"], pic: () => H.table(rows), options: choose(eq(m, b), [[eq(b, m), ["mTraded"]], [eq(m, [0, 1]), ["mForgot", { b: q(b) }]], [eq([m[0] + b[0], 1], b), ["mRowOne"]], [eq(neg(m), b), ["mSign"]]]), why: ["xTable", { b: q(b), m: q(m) }] }); }
    { const m = M(), b = B(), x1 = m[1] * pick([-1, 1, 2]), x2 = x1 + m[1] * pick([1, 2]), y = (x) => val(yAt(m, b, x)); out.push({ ask: ["qTwo", { p: `(${H.n(x1)}, ${H.n(y(x1))})`, q: `(${H.n(x2)}, ${H.n(y(x2))})` }], options: choose(q(m), [[q(flip(m)), ["mFlip"]], [q(neg(m)), ["mSign"]], [q(neg(flip(m))), ["mFlip"]], [q(Q(m[0] * 2, m[1])), ["mCheck"]]]), why: ["xTwo"], lines: [`m = ${H.f(`${H.n(y(x2))} − ${H.p(y(x1))}`, `${H.n(x2)} − ${H.p(x1)}`)} = ${H.f(H.n(y(x2) - y(x1)), H.n(x2 - x1))}${m[1] === 1 || (x2 - x1) !== m[1] ? ` = ${q(m)}` : ""}`] }); }
    { const s = r(3), m = [2 + r(4), 1], b = [6 + r(5), 1]; out.push({ ask: ["qStory" + s, { m: m[0], b: b[0] }], options: choose(eq(m, b), [[eq(b, m), ["mTraded"]], [eq([m[0] + b[0], 1], [0, 1]), ["mOnce", { b: b[0] }]], [eq(m, neg(b)), ["mSign"]]]), why: ["xStory", { m: m[0], b: b[0] }] }); }
    { const ms = mix([[2, 1], [3, 1], [-2, 1], [1, 2]]); out.push({ ask: ["qProp"], options: choose(eq(ms[0], [0, 1]), [1, 2, 3].map((i) => { const b = B(); return [eq(ms[i], b), ["mNotProp", { b: q(b) }]]; })), why: ["xProp"] }); }
    { const m = whole(), b = B(); out.push({ ask: ["qFix", { a: `y ${b[0] < 0 ? "+" : "−"} ${Math.abs(b[0])} = ${H.x(m)}` }], options: choose(eq(m, b), [[eq(m, neg(b)), ["mMove"]], [eq(neg(m), b), ["mSign"]], [eq(b, m), ["mTraded"]]]), why: ["xFix", { b: `${b[0] < 0 ? "−" : "+"} ${Math.abs(b[0])}` }] }); }
    for (const o of out) { const l = o.lines; o.lines = l && (() => l); }
    return out;
  }
  const api = { Q, add, mul, neg, val, same, yAt, through, round };
  if (typeof module !== "undefined") module.exports = api; else window.LineMath = api;
})();
