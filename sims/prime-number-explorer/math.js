/* The math of Prime Number Explorer. No page code here, so Node can test it: require("./math.js"). */
(() => {
  const factors = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((d) => n % d === 0);
  // Every way to write n as a × b, with a ≤ b
  const pairs = (n) => factors(n).filter((d) => d * d <= n).map((d) => [d, n / d]);
  const kind = (n) => (n < 2 ? "neither" : pairs(n).length === 1 ? "prime" : "composite");
  const isPrime = (n) => kind(n) === "prime";
  function primeFactors(n) { const out = []; for (let p = 2; n > 1; p += 1) while (n % p === 0) { out.push(p); n /= p; } return out; }
  // [prime, how many times]: 72 gives [[2, 3], [3, 2]]
  const powers = (list) => [...new Set(list)].sort((a, b) => a - b).map((p) => [p, list.filter((q) => q === p).length]);

  /* The sieve. Step 0: all numbers. Step 1: 1 goes out. Steps 2 to 5: the multiples of 2, 3, 5 and 7 go out. Step 6: the rest are prime.
     Gives { by: what crossed the number out (0: nothing), prime: true when it is known to be prime }. */
  const SIEVE = [2, 3, 5, 7];
  function cell(n, step) {
    if (n === 1) return { by: step >= 1 ? 1 : 0, prime: false };
    const by = SIEVE.slice(0, Math.max(0, step - 1)).find((p) => n > p && n % p === 0) || 0;
    return { by, prime: !by && (step >= 6 || SIEVE.indexOf(n) >= 0 && SIEVE.indexOf(n) <= step - 2) };
  }

  /* ---------- Practice: 10 questions. H.pow(list) writes prime factors with exponents. ---------- */
  function round(H, random = Math.random) {
    const r = (a, b) => a + Math.floor(random() * (b - a + 1)), pick = (l) => l[r(0, l.length - 1)], mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const choose = (right, wrong) => { const seen = new Set([String(right)]), out = [{ v: right, ok: true }]; for (const [v, m] of wrong) if (out.length < 4 && !seen.has(String(v))) { seen.add(String(v)); out.push({ v, m }); } return mix(out); };
    const out = [], P = Array.from({ length: 96 }, (_, i) => i + 4).filter(isPrime), ODD = [9, 15, 21, 25, 27, 33, 35, 39, 45, 49, 51, 57, 63, 69, 77, 81, 87, 91], times = (n) => { const [a, b] = pairs(n)[1]; return `${n} = ${a} × ${b}`; }, list = (l) => l.join(", ");
    { const p = pick(P); out.push({ ask: ["qPrime"], options: choose(p, mix(ODD).map((n) => [n, ["mSplits", { e: times(n) }]])), why: ["xPrime", { n: p }], lines: [`${p} = 1 × ${p}`] }); }
    { const c = pick(ODD); out.push({ ask: ["qComp"], options: choose(c, mix(P).map((n) => [n, ["mOnlyTwo", { n }]])), why: ["xComp", { n: c }], lines: [times(c)] }); }
    { const n = pick([12, 16, 18, 20, 24, 28, 30]), f = factors(n); out.push({ ask: ["qCount", { n }], options: choose(f.length, [[f.length - 2, ["mOneSelf", { n }]], [pairs(n).length, ["mBoth"]], [f.length + 1, ["mCheck"]], [f.length + 2, ["mCheck"]]]), why: ["xCount"], lines: [list(f)] }); }
    out.push({ ask: ["qOne"], options: mix([{ k: "oPrime", m: ["mOneP"] }, { k: "oComp", m: ["mOneC"] }, { k: "oNeither", ok: true }]), why: ["xOne"] });
    { const n = pick([24, 36, 40, 54, 60, 72, 84, 90]), f = primeFactors(n), [a, b] = pairs(n).at(-1), less = f.slice(1); out.push({ ask: ["qFact", { n }], options: choose(H.pow(f), [[`${a} × ${b}`, ["mNotPrime"]], [H.pow(less), ["mProduct", { n }]], [H.pow([...f, f[0]]), ["mProduct", { n }]]]), why: ["xFact"], lines: [`${n} = ${f.join(" × ")}`] }); }
    { const n = pick([12, 18, 20, 28, 30, 42]), f = factors(n), mid = Math.floor(f.length / 2); out.push({ ask: ["qList", { n }], options: choose(list(f), [[list(f.slice(1, -1)), ["mOneSelf", { n }]], [list(f.filter((_, i) => i !== mid)), ["mMissing", { n: f[mid] }]], [list([n, 2 * n, 3 * n, 4 * n]), ["mMultiples"]]]), why: ["xList"], lines: pairs(n).map(([a, b]) => `${a} × ${b} = ${n}`) }); }
    out.push({ ask: ["qEven"], options: choose(2, [[1, ["mOneP"]], [4, ["mSplits", { e: "4 = 2 × 2" }]], [6, ["mSplits", { e: "6 = 2 × 3" }]]]), why: ["xEven"], lines: ["4 = 2 × 2", "6 = 2 × 3", "8 = 2 × 4"] });
    { const n = pick([12, 16, 18, 20, 24, 28, 30, 36]), k = pairs(n).length; out.push({ ask: ["qRect", { n }], options: choose(k, [[factors(n).length, ["mTurned"]], [k - 1, ["mForgot1", { n }]], [k + 1, ["mCheck"]], [k + 2, ["mCheck"]]]), why: ["xRect"], lines: pairs(n).map(([a, b]) => `${a} × ${b}`) }); }
    { const n = pick([51, 57, 87, 91]); out.push({ ask: ["qMia", { n }], options: mix([{ k: "oMiaNo", ok: true }, { k: "oMiaYes", m: ["mOdd"] }, { k: "oMiaEven", m: ["mOdd"] }]), why: ["xMia"], lines: [times(n)] }); }
    { const n = pick([53, 59, 61, 67, 71, 73, 79, 83, 89, 97]); out.push({ ask: ["qTest", { n }], options: choose("2, 3, 5, 7", [["2, 3", ["mTestFew"]], ["1, 2, 3, 4", ["mTestOne"]], ["2, 4, 6, 8", ["mTestEven"]]]), why: ["xTest", { n }], lines: [`11 × 11 = 121 > ${n}`] }); }
    for (const o of out) { const l = o.lines; o.lines = l && (() => l); }
    return out;
  }
  const api = { factors, pairs, kind, isPrime, primeFactors, powers, SIEVE, cell, round };
  if (typeof module !== "undefined") module.exports = api; else window.PrimeMath = api;
})();
