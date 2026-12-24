/* The math of the Square Root and Cube Root simulations. p is 2 for squares and 3 for cubes.
   No page code here, so Node can test it: require("./math.js"). */
(() => {
  const pow = (x, p) => x ** p;
  // The biggest whole number whose power is not more than n
  function floorRoot(n, p) { let k = Math.floor(n ** (1 / p)); while (pow(k + 1, p) <= n) k += 1; while (pow(k, p) > n) k -= 1; return k; }
  const perfect = (n, p) => pow(floorRoot(n, p), p) === n;
  // Two decimals that hug the root. places: 0, 1 or 2 digits after the point. Whole-number math, so nothing is rounded.
  function hug(n, p, places) {
    const s = 10 ** places, a = floorRoot(n * s ** p, p), text = (x) => (x / s).toFixed(places), power = (x) => { const y = pow(x, p), z = s ** p; return String(+(y / z).toFixed(places * p)); };
    return { a: text(a), b: text(a + 1), A: power(a), B: power(a + 1), lo: a / s, hi: (a + 1) / s };
  }
  const near = (n, p, places) => (n ** (1 / p)).toFixed(places);

  /* ---------- Practice: 10 questions. R makes the HTML for a root, E for a power. ---------- */
  function round(p, R, E, random = Math.random) {
    const r = (n) => Math.floor(random() * n), mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(i + 1); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const ks = mix(p === 2 ? [4, 5, 6, 7, 8, 9, 10, 11, 12] : [2, 3, 4, 5, 6, 10, 2, 3, 4, 5]), take = () => ks.pop() || 5, neg = (x) => `−${x}`;
    const choose = (right, wrong) => { const seen = new Set([String(right)]), out = [{ v: right, ok: true }]; for (const [v, m] of wrong) if (out.length < 4 && !seen.has(String(v))) { seen.add(String(v)); out.push({ v, m }); } return mix(out); };
    const isPow = (x) => ["mPow", { e: E(x), y: pow(x, p) }], div = (n) => (n % p ? [] : [[n / p, ["mDiv", { n, p }]]]);
    const odd = () => { for (;;) { const n = p === 2 ? 6 + r(110) : 10 + r(200); if (!perfect(n, p)) return n; } };
    const whole = (k) => [...div(pow(k, p)), ...mix([[k + 1, isPow(k + 1)], [k - 1, isPow(k - 1)]]), [k + 2, isPow(k + 2)]];
    const out = [];
    { const k = take(), n = pow(k, p); out.push({ ask: ["qValue", { x: R(n) }], options: choose(k, whole(k)), why: ["xValue", { e: E(k), n }], lines: [`${R(n)} = ${k}`] }); }
    { const k = take(), n = pow(k, p); out.push({ ask: ["qSide", { n }], options: choose(k, whole(k)), why: ["xSide", { e: E(k), n }], lines: [`${R(n)} = ${k}`] }); }
    { const k = take(), n = pow(k, p), wrong = new Set(); while (wrong.size < 3) { const x = n + r(21) - 10; if (x > 1 && !perfect(x, p)) wrong.add(x); } out.push({ ask: ["qPerfect"], options: choose(n, [...wrong].map((x) => { const a = floorRoot(x, p); return [x, ["mNot", { x, a: E(a), A: pow(a, p), b: E(a + 1), B: pow(a + 1, p) }]]; })), why: ["xPerfect", { e: E(k), n }] }); }
    { const n = odd(), a = floorRoot(n, p), say = (x) => `${x} &lt; ${R(n)} &lt; ${x + 1}`, wrong = [a - 1, a + 1, a + 2, a + 3].filter((x) => x > 0).map((x) => [say(x), ["mBetween", { a: E(x), A: pow(x, p), b: E(x + 1), B: pow(x + 1, p), n }]]); out.push({ ask: ["qBetween", { x: R(n) }], options: choose(say(a), wrong), why: ["xBetween", { a: E(a), A: pow(a, p), b: E(a + 1), B: pow(a + 1, p), n }] }); }
    { const n = odd(), v = n ** (1 / p), right = v.toFixed(1), other = (x) => [x.toFixed(1), ["mFar", { e: E(x.toFixed(1)), y: +pow(+x.toFixed(1), p).toFixed(3), n }]]; out.push({ ask: ["qClose", { x: R(n) }], options: choose(right, [[(n / p).toFixed(1), ["mDiv", { n, p }]], ...mix([v + .7, v - .6, v + 1.3].filter((x) => x > .5)).map(other)]), why: ["xClose", { e: E(right), y: +pow(+right, p).toFixed(3), n }] }); }
    { const k = take(), n = pow(k, p); out.push(p === 2
      ? { ask: ["qSolve", { x: `${E("x")} = ${n}` }], options: choose(`x = ${k}, x = −${k}`, [[`x = ${k}`, ["mTwo", { k, n }]], [`x = ${n / 2}`, ["mDiv", { n, p }]], [`x = ${k * 2}`, isPow(k * 2)], [`x = −${k}`, ["mTwo", { k: neg(k), n }]]].filter(([v]) => !v.includes("."))), why: ["xSolve", { k, n }] }
      : { ask: ["qSolve", { x: `${E("x")} = −${n}` }], options: choose(`x = −${k}`, [[`x = ${k}`, ["mSign", { k, n }]], [`x = −${k * 3}`, ["mTimes", { a: neg(k), p, x: neg(k * 3) }]], [`x = −${k + 1}`, ["mPow", { e: E(`(−${k + 1})`), y: neg(pow(k + 1, p)) }]]]), why: ["xSolve", { k, n }] }); }
    { const k = take(), n = pow(k, p); out.push(p === 2
      ? { ask: ["qValue", { x: R(neg(n)) }], options: mix([{ k: "none", ok: true }, { v: neg(k), m: ["mNegSq", { k, n }] }, { v: k, m: ["mPosSq", { k, n }] }]), why: ["xNeg"] }
      : { ask: ["qValue", { x: R(neg(n)) }], options: mix([{ k: "none", m: ["mCubeNeg"] }, { v: neg(k), ok: true }, { v: k, m: ["mSign", { k, n }] }]), why: ["xSolve", { k, n }], lines: [`${R(neg(n))} = −${k}`] }); }
    { const k = p === 2 ? 4 + r(7) : 2 + r(4), same = r(4) === 0, up = r(2), n = same ? pow(k, p) : pow(k, p) + (up ? 1 : -1) * (1 + r(p === 2 ? 6 : 5)), right = n > pow(k, p) ? "&gt;" : n < pow(k, p) ? "&lt;" : "=", m = ["mCompare", { e: E(k), y: pow(k, p), n }]; out.push({ ask: ["qCompare", { x: `${R(n)} ◯ ${k}` }], options: ["&lt;", "=", "&gt;"].map((v) => (v === right ? { v, ok: true } : { v, m })), why: ["xCompare", { k, x: R(pow(k, p)) }], lines: [`${R(n)} ${right} ${k}`] }); }
    { const n = odd(), others = mix(p === 2 ? [2, 3, 4, 5, 6, 7, 8, 9, 10] : [2, 3, 4, 5, 6]).slice(0, 3); out.push({ ask: ["qIrr"], options: choose(R(n), others.map((k) => [R(pow(k, p)), ["mRat", { x: R(pow(k, p)), k }]])), why: ["xIrr", { n, x: R(n) }] }); }
    { const k = take(), n = pow(k, p); out.push({ ask: ["qBack", { x: `${R("n")} = ${k}` }], options: choose(n, [[k * p, ["mTimes", { a: k, p, x: k * p }]], [pow(k + 1, p), ["mRootIs", { x: R(pow(k + 1, p)), k: k + 1 }]], [k + p, ["mPlus"]], [pow(k - 1, p), ["mRootIs", { x: R(pow(k - 1, p)), k: k - 1 }]]]), why: ["xBack", { e: E(k), n }] }); }
    for (const q of out) { const l = q.lines; q.lines = l && (() => l); }
    return out;
  }
  const api = { pow, floorRoot, perfect, hug, near, round };
  if (typeof module !== "undefined") module.exports = api; else window.RootMath = api;
})();
