/* The math of the Systems simulation. Fractions are [top, bottom] in simplest form, with the bottom above 0. An equation ax + by = c is [a, b, c].
   No page code here, so Node can test it: require("./math.js"). */
(() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
  const Q = (n, d = 1) => { const g = gcd(n, d) || 1, s = d < 0 ? -1 : 1; return [s * n / g || 0, s * d / g]; };
  const add = (a, b) => Q(a[0] * b[1] + b[0] * a[1], a[1] * b[1]), mul = (a, b) => Q(a[0] * b[0], a[1] * b[1]), neg = (a) => [-a[0] || 0, a[1]], sub = (a, b) => add(a, neg(b)), div = (a, b) => Q(a[0] * b[1], a[1] * b[0]), val = (a) => a[0] / a[1];
  // { kind: "one", x, y }, { kind: "none" } or { kind: "many" }
  function solve([a, b, c], [d, e, f]) {
    const det = a * e - b * d;
    if (det) return { kind: "one", x: Q(c * e - b * f, det), y: Q(a * f - c * d, det) };
    return { kind: a * f === c * d && b * f === c * e ? "many" : "none" };
  }

  /* How to solve [E1, E2] on paper. how is "sub" or "elim". A list of steps { id, ... } that the page turns into rows. v is 0 for x and 1 for y.
       show                                  both equations
       match  { k: [k1, k2], rows }          multiply, so the numbers of v match
       join   { op, v, u, row }              add or subtract, and v is gone (row = [a, b, c])
       single { e, u }                       equation e has only one letter
       alone  { e, v, K, C }                 v = C + K·u
       into   { e, v, K, C }                 put that in the other equation
       tidy   { k, n, c, u }                 k·u + n = c
       divide { u, k, c, value }             k·u = c, so u = value
       back   { e, u, v, value, part, left, other, simple }   put u in equation e, and find v
       backIn { v, K, C, u, value, other }   put u in v = C + K·u
       end    { kind, x, y } */
  function paper(E, how) {
    const s = solve(...E), out = [{ id: "show" }], S = [s.x, s.y], end = { id: "end", ...s };
    const back = (e, u) => { const v = 1 - u, part = mul(Q(E[e][u]), S[u]); return { id: "back", e, u, v, value: S[u], part, left: sub(Q(E[e][2]), part), k: E[e][v], other: S[v] }; };
    const lone = [0, 1].find((e) => !E[e][0] || !E[e][1]);
    if (s.kind === "one" && lone !== undefined) {       // an equation like 3x = 6 already gives one letter
      const u = E[lone][0] ? 0 : 1;
      return [...out, { id: "single", e: lone, u }, ...(E[lone][u] === 1 ? [] : [{ id: "divide", u, k: E[lone][u], c: E[lone][2], value: S[u] }]), back(1 - lone, u), end];
    }
    if (how === "elim") {
      const plan = [1, 0].filter((v) => E[0][v] && E[1][v]).map((v) => { const p = Math.abs(E[0][v]), q = Math.abs(E[1][v]), g = gcd(p, q), minus = Math.sign(E[0][v]) === Math.sign(E[1][v]); return { v, k: [q / g, p / g], minus, cost: (q + p) / g * 2 + (minus ? 1 : 0) }; }).sort((a, b) => a.cost - b.cost)[0];
      const { v, k, minus } = plan, u = 1 - v, rows = E.map((e, i) => e.map((n) => n * k[i])), row = rows[0].map((n, i) => n + (minus ? -1 : 1) * rows[1][i] || 0);
      if (k[0] > 1 || k[1] > 1) out.push({ id: "match", k, v, rows });
      out.push({ id: "join", op: minus ? "−" : "+", v, u, row });
      if (s.kind !== "one") return [...out, end];
      if (row[u] !== 1) out.push({ id: "divide", u, k: row[u], c: row[2], value: S[u] });
      const e = Math.abs(E[0][v]) <= Math.abs(E[1][v]) ? 0 : 1;
      return [...out, back(e, u), end];
    }
    // Substitution: start with a letter that has 1 or −1 in front, if there is one
    const best = [0, 1].flatMap((e) => [1, 0].map((v) => ({ e, v, n: E[e][v] }))).filter((o) => o.n && E[1 - o.e][o.v]).sort((a, b) => Math.abs(a.n) - Math.abs(b.n) || b.n - a.n)[0];
    const { e, v, n } = best, u = 1 - v, C = Q(E[e][2], n), K = Q(-E[e][u], n), o = E[1 - e], times = Q(o[v]);
    const k = add(Q(o[u]), mul(times, K)), num = mul(times, C), c = Q(o[2]);
    if (!(E[e][v] === 1 && !E[e][u])) out.push({ id: "alone", e, v, u, K, C });
    out.push({ id: "into", e: 1 - e, v, u, K, C }, { id: "tidy", k, n: num, c, u });
    if (s.kind !== "one") return [...out, end];
    if (num[0] || k[0] !== k[1]) out.push({ id: "divide", u, k, c: sub(c, num), value: S[u], moved: !!num[0] });
    out.push({ id: "backIn", v, u, K, C, value: S[u], other: S[v] }, end);
    return out;
  }

  /* Two dots to drag on y = mx + b, inside a plane from −G to G: [[x, y], [x, y]], or null when too little of the line shows.
     The first is on the y-axis if it can be. Both keep away from avoid, the place where the lines cross. */
  function dotsOn(m, b, G, avoid) {
    const all = [];
    for (let i = -G; i <= G; i += 1) { all.push([Q(i), add(mul(m, Q(i)), b)]); if (m[0]) all.push([div(sub(Q(i), b), m), Q(i)]); }
    const far = (p, q) => Math.hypot(val(p[0]) - val(q[0]), val(p[1]) - val(q[1]));
    const cost = (p) => (p[0][1] > 1 || p[1][1] > 1 ? 6 : 0) + (avoid && far(p, avoid) < 1.9 ? 8 : 0);
    const best = (list, f) => list.reduce((a, p) => (a && f(a) <= f(p) ? a : p), null);
    const inside = all.filter((p) => p.every((v) => Math.abs(val(v)) <= G)), one = best(inside, (p) => cost(p) + Math.abs(val(p[0])));
    const two = one && best(inside.filter((p) => far(p, one) > .9), (p) => cost(p) + Math.abs(far(p, one) - 5));
    return two ? [one, two] : null;
  }
  // The line through two dots with different x
  function through([x1, y1], [x2, y2]) { const m = div(sub(y2, y1), sub(x2, x1)); return { m, b: sub(y1, mul(m, x1)) }; }

  const tools = (random) => { const r = (n) => Math.floor(random() * n); return { r, pick: (l) => l[r(l.length)], mix: (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(i + 1); [x[i], x[j]] = [x[j], x[i]]; } return x; } }; };
  // A system with whole-number answers, for Solve
  function problem(random = Math.random) {
    const { r, pick } = tools(random), n = () => pick([1, 1, 2, 3, 4, -1, -1, -2, -3]);
    for (;;) { const x = r(11) - 5, y = r(11) - 5, a = n(), b = n(), d = n(), e = n(); if (a * e !== b * d && a > 0 && (x || y)) return [[a, b, a * x + b * y], [d, e, d * x + e * y]]; }
  }
  // Two rows of blocks. The rows have the same number of one kind of block, and row 1 has more of the other.
  function blocks(random = Math.random) {
    const { r, pick } = tools(random), x = 2 + r(7); let y = 2 + r(7); while (y === x) y = 2 + r(7);
    const [m, n, k] = pick([[2, 1, 1], [3, 1, 1], [2, 1, 2], [3, 2, 1], [3, 1, 2], [3, 2, 2]]), flip = r(2);
    return { x, y, one: flip ? [k, m] : [m, k], two: flip ? [k, n] : [n, k] };
  }

  /* ---------- Practice: 10 questions. H makes HTML: H.p(x, y), H.ln(m, b), H.eq([a, b, c]), H.sys(top, bottom), H.plot(lines, dot). ---------- */
  function round(H, random = Math.random) {
    const { r, pick, mix } = tools(random), { p, ln, eq, sys, n } = H, out = [];
    const choose = (right, wrong) => { const seen = new Set([String(right)]), l = [{ v: right, ok: true }]; for (const [v, m] of wrong) if (l.length < 4 && !seen.has(String(v))) { seen.add(String(v)); l.push({ v, m }); } return mix(l); };
    const how = (right, m) => ["one", "none", "many"].map((k) => ({ k: "k" + k, ...(k === right ? { ok: true } : { m: [m] }) }));
    const spot = (lo = 1, hi = 5) => { const x = lo + r(hi - lo + 1); let y = lo + r(hi - lo + 1); while (y === x) y = lo + r(hi - lo + 1); return [x, y]; };
    { const x = pick([-3, -2, 2, 3]), y = pick([-4, 1, 4]), [m1, m2] = pick([[1, -1], [2, -1], [1, -2]]); out.push({ ask: ["qGraph"], pic: () => H.plot([[m1, y - m1 * x], [m2, y - m2 * x]]), options: choose(p(x, y), [[p(y, x), ["mSwap"]], [p(0, y - m1 * x), ["mOneLine"]], [p(-x, y), ["mSign"]], [p(x, -y), ["mSign"]]]), why: ["xCross", { p: p(x, y) }] }); }
    { const m = pick([1, 2, -1]), b = 1 + r(3); out.push({ ask: ["qHowPic"], pic: () => H.plot([[m, b], [m, b - 4]]), options: how("none", "mParallel"), why: ["xNone"] }); }
    { const [x, y] = spot(), a = 2 + r(2), E = [[1, 1, x + y], [a, -1, a * x - y]]; out.push({ ask: ["qCheck"], pic: () => sys(eq(E[0]), eq(E[1])), options: choose(p(x, y), [[p(y, x), ["mOnlyOne", { e: eq(E[0]) }]], [p(x + 1, y - 1), ["mOnlyOne", { e: eq(E[0]) }]], [p(x + 1, y + a), ["mOnlyOne", { e: eq(E[1]) }]]]), why: ["xBoth"], lines: [`${x} + ${y} = ${x + y} ✓`, `${a} × ${x} − ${y} = ${n(a * x - y)} ✓`] }); }
    { const same = r(2), m = 2 + r(3), b = 1 + r(5), c = b + 1 + r(3); out.push({ ask: ["qHow"], pic: () => (same ? sys(ln(m, b), eq([-2 * m, 2, 2 * b])) : sys(ln(m, b), ln(m, c))), options: how(same ? "many" : "none", same ? "mSameLine" : "mParallel"), why: [same ? "xMany" : "xSlope", { m }] }); }
    { const m1 = 2 + r(3), m2 = -1 - r(3), b = 1 + r(6); out.push({ ask: ["qHow"], pic: () => sys(ln(m1, b), ln(m2, b)), options: how("one", "mDiffer"), why: ["xOne", { p: p(0, b) }] }); }
    { const k = 2 + r(3), x = 2 + r(4), c = x + k * x; out.push({ ask: ["qSub"], pic: () => sys(ln(k, 0), eq([1, 1, c])), options: choose(nbx(`x + ${k}x = ${c}`), [[nbx(`y + ${k}x = ${c}`), ["mPutY"]], [nbx(`x + ${k} = ${c}`), ["mLostX", { k }]], [nbx(`${k}x = ${c}`), ["mDropX"]]]), why: ["xSub", { k }], lines: [`${k + 1}x = ${c}`, `x = ${x}`] }); }
    { const [x, y] = spot(2, 6), a = 2 + r(2), b = 1 + r(3), d = 1 + r(3), c = a * x + b * y, f = d * x - b * y; out.push({ ask: ["qAdd"], pic: () => sys(eq([a, b, c]), eq([d, -b, f])), options: choose(eq([a + d, 0, c + f]), [[eq([a + d, 2 * b, c + f]), ["mCancel"]], [eq([a + d, 0, c - f]), ["mAddAll"]], [eq([a - d || a + d + 1, 0, c + f]), ["mAddAll"]]]), why: ["xAdd"], lines: [`${n(b)}y + (−${b}y) = 0`] }); }
    { const [x, y] = spot(), E = [[2, 1, 2 * x + y], [1, 1, x + y]]; out.push({ ask: ["qSolve"], pic: () => sys(eq(E[0]), eq(E[1])), options: choose(p(x, y), [[p(y, x), ["mSwap"]], [p(x + 1, y - 1), ["mOnlyOne", { e: eq(E[1]) }]], [p(x - 1, y + 2), ["mOnlyOne", { e: eq(E[0]) }]]]), why: ["xSolve"], lines: [`x = ${2 * x + y} − ${x + y} = ${x}`, `y = ${x + y} − ${x} = ${y}`] }); }
    { const [a, c] = spot(3, 9), hi = Math.max(a, c) + 1, lo = Math.min(a, c), x = 2 + r(5), y = 3 + r(5), N = x + y, T = hi * x + lo * y; out.push({ ask: ["qStory", { a: hi, c: lo, n: N, t: T }], options: choose(sys(eq([1, 1, N]), eq([hi, lo, T])), [[sys(eq([1, 1, T]), eq([hi, lo, N])), ["mTotals"]], [sys(eq([1, 1, N]), eq([lo, hi, T])), ["mPrices"]], [sys(eq([hi, 1, N]), eq([1, lo, T])), ["mCount"]]]), why: ["xStory"] }); }
    { const [x, y] = spot(2, 7), k = 2 + r(2), c = k * x + y; out.push({ ask: ["qFinish", { x, e: eq([k, 1, c]) }], options: choose(p(x, y), [[p(x, c), ["mForgot", { k, x }]], [p(x, c - x), ["mForgot", { k, x }]], [p(y, x), ["mSwap"]]]), why: ["xFinish", { x }], lines: [`${k} × ${x} + y = ${c}`, `y = ${c} − ${k * x} = ${y}`] }); }
    for (const o of out) { const l = o.lines; o.lines = l && (() => l); }
    return out;
  }
  const nbx = (s) => `<span class="nb">${s}</span>`;
  const api = { Q, add, mul, neg, sub, div, val, solve, dotsOn, through, paper, problem, blocks, round };
  if (typeof module !== "undefined") module.exports = api; else window.SystemMath = api;
})();
