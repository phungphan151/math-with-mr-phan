/* The math of Greatest Common Divisor & LCM. No page code here, so Node can test it: require("./math.js"). */
(() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a), lcm = (a, b) => a * b / gcd(a, b), product = (l) => l.reduce((x, y) => x * y, 1);
  const factors = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
  function primeFactors(n) { const out = []; for (let p = 2; n > 1; p += 1) while (n % p === 0) { out.push(p); n /= p; } return out; }
  // The prime factors in each part of the Venn diagram
  function venn(a, b) {
    const left = primeFactors(a), right = primeFactors(b), both = [];
    for (const p of [...left]) if (right.includes(p)) { both.push(p); left.splice(left.indexOf(p), 1); right.splice(right.indexOf(p), 1); }
    return { left, both, right };
  }
  // Two jumpers start at 0. The one behind jumps, until they meet at the LCM. Gives [[a's place, b's place], ...].
  function jumps(a, b) { const out = [[0, 0]]; let x = 0, y = 0; do { if (x <= y) x += a; else y += b; out.push([x, y]); } while (x !== y); return out; }

  /* ---------- Practice: 10 questions. H.venn(a, b) draws the diagram without the answers. ---------- */
  function round(H, random = Math.random) {
    const r = (a, b) => a + Math.floor(random() * (b - a + 1)), pick = (l) => l[r(0, l.length - 1)], mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const choose = (right, wrong) => { const seen = new Set([String(right)]), out = [{ v: right, ok: true }]; for (const [v, m] of wrong) if (out.length < 4 && !seen.has(String(v))) { seen.add(String(v)); out.push({ v, m }); } return mix(out); };
    const out = [], list = (l) => l.join(", "), mult = (a, n) => list(Array.from({ length: n }, (_, i) => a * (i + 1)));
    { const [a, b] = pick([[12, 18], [16, 24], [18, 24], [20, 30], [24, 36], [18, 30], [28, 42], [30, 45]]), g = gcd(a, b), small = factors(g).at(-2); out.push({ ask: ["qGcd", { a, b }], options: choose(g, [[small, ["mBigger", { n: small }]], [lcm(a, b), ["mIsLcm"]], [b - a === g ? g * 2 : b - a, ["mNotBoth", { n: b - a === g ? g * 2 : b - a }]], [1, ["mBigger", { n: 1 }]]]), why: ["xGcd"], lines: [`${a}: ${list(factors(a))}`, `${b}: ${list(factors(b))}`] }); }
    { const [a, b] = pick([[4, 6], [6, 8], [6, 9], [8, 12], [10, 15], [9, 12], [6, 10]]), l = lcm(a, b); out.push({ ask: ["qLcm", { a, b }], options: choose(l, [[a * b, ["mSmaller", { n: l }]], [gcd(a, b), ["mIsGcd"]], [2 * l === a * b ? 3 * l : 2 * l, ["mSmaller", { n: l }]]]), why: ["xLcm"], lines: [`${a}: ${mult(a, l / a)}`, `${b}: ${mult(b, l / b)}`] }); }
    { const [a, b] = pick([[12, 20], [18, 30], [36, 24], [28, 42], [40, 60], [36, 60], [54, 36]]), v = venn(a, b); out.push({ ask: ["qVennG", { a, b }], pic: () => H.venn(a, b), options: choose(gcd(a, b), [[lcm(a, b), ["mAllParts"]], [product(v.left) * product(v.right), ["mOutside"]], [v.both.reduce((x, y) => x + y), ["mAddP"]], [a, ["mOnlyMiddle"]]]), why: ["xVennG"], lines: [`${v.both.join(" × ")} = ${gcd(a, b)}`] }); }
    { const [a, b] = pick([[12, 20], [18, 30], [12, 18], [20, 30], [18, 12], [28, 42]]), v = venn(a, b), all = [...v.left, ...v.both, ...v.right]; out.push({ ask: ["qVennL", { a, b }], pic: () => H.venn(a, b), options: choose(lcm(a, b), [[a * b, ["mTwice"]], [gcd(a, b), ["mMiddle"]], [product(v.left) * product(v.right), ["mOutside"]]]), why: ["xVennL"], lines: [`${all.join(" × ")} = ${lcm(a, b)}`] }); }
    { const [a, b] = pick([[24, 36], [18, 27], [20, 32], [30, 42], [16, 40], [24, 30]]), g = gcd(a, b); out.push({ ask: ["qBags", { a, b }], options: choose(g, [[factors(g).at(-2), ["mBigger", { n: factors(g).at(-2) }]], [lcm(a, b), ["mIsLcm"]], [a, ["mNotBoth", { n: a }]]]), why: ["xBags"], lines: [`${a} ÷ ${g} = ${a / g}`, `${b} ÷ ${g} = ${b / g}`] }); }
    { const [a, b] = pick([[6, 8], [8, 12], [10, 12], [9, 12], [10, 15], [12, 15]]), l = lcm(a, b); out.push({ ask: ["qBus", { a, b }], options: choose(l, [[a * b, ["mSmaller", { n: l }]], [gcd(a, b), ["mIsGcd"]], [a + b, ["mAddTimes"]]]), why: ["xBus"], lines: [`${a}: ${mult(a, l / a)}`, `${b}: ${mult(b, l / b)}`] }); }
    { const [a, b] = pick([[8, 15], [9, 14], [16, 21], [10, 21], [4, 9]]), bad = mix([[6, 9], [10, 15], [14, 21], [8, 12], [12, 27]]).slice(0, 3), show = (p) => p.join(" & "); out.push({ ask: ["qPrimeTo"], options: choose(show([a, b]), bad.map((p) => [show(p), ["mShare", { n: gcd(...p) }]])), why: ["xPrimeTo"], lines: [`${a} = ${primeFactors(a).join(" × ")}`, `${b} = ${primeFactors(b).join(" × ")}`] }); }
    { const a = r(4, 9), b = a * r(2, 4); out.push({ ask: ["qInside", { a, b }], options: choose(`GCD = ${a}, LCM = ${b}`, [[`GCD = ${b}, LCM = ${a}`, ["mSwap"]], [`GCD = 1, LCM = ${a * b}`, ["mShare", { n: a }]], [`GCD = ${a}, LCM = ${a * b}`, ["mSmaller", { n: b }]]]), why: ["xInside", { a, b }] }); }
    { const [a, b] = pick([[8, 12], [6, 15], [10, 25], [12, 16], [14, 21], [9, 15]]), g = gcd(a, b), l = lcm(a, b); out.push({ ask: ["qTimes", { a, b, g }], options: choose(l, [[a * b, ["mDivideG", { g }]], [a * b * g, ["mTimesG"]], [a + b, ["mAddTimes"]]]), why: ["xTimes"], lines: [`${a} × ${b} = ${a * b}`, `${a * b} ÷ ${g} = ${l}`] }); }
    out.push({ ask: ["qTrue"], options: mix([{ k: "oTrue", ok: true }, { k: "oGBig", m: ["mGBig"] }, { k: "oLSmall", m: ["mLSmall"] }]), why: ["xTrue"], lines: ["GCD(6, 8) = 2", "LCM(6, 8) = 24"] });
    for (const o of out) { const l = o.lines; o.lines = l && (() => l); }
    return out;
  }
  const api = { gcd, lcm, product, factors, primeFactors, venn, jumps, round };
  if (typeof module !== "undefined") module.exports = api; else window.GcdMath = api;
})();
