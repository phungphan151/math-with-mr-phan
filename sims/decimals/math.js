/* The math of the decimals simulation: long division, the denominator test and the practice questions.
   No page code here, so Node can test it: require("./math.js"). */
(() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a);
  function factors(n) { const out = []; for (let p = 2; n > 1; p += 1) while (n % p === 0) { out.push(p); n /= p; } return out; }
  const simplify = (n, d) => { const g = gcd(n, d); return [n / g, d / g, g]; };
  const ends = (n, d) => factors(simplify(n, d)[1]).every((p) => p === 2 || p === 5);
  // The exact decimal: whole part, digits that don't repeat, digits that repeat ("" when it ends)
  function expand(n, d) {
    const seen = new Map(), int = Math.floor(n / d);
    let r = n % d, digits = "";
    while (r && !seen.has(r)) { seen.set(r, digits.length); r *= 10; digits += Math.floor(r / d); r %= d; }
    const at = r ? seen.get(r) : digits.length;
    return { int, pre: digits.slice(0, at), rep: digits.slice(at) };
  }

  /* Long division on paper. pos counts the digits of the dividend: the digits of n, then zeros after the decimal point.
     A step: cur (the number we divide), q (the digit on top), prod = q × d, rem = cur − prod. */
  const MOST = 10;                                       // decimal places we show before we stop
  function divide(n, d) {
    const digits = String(n), whole = digits.length, steps = [], rems = [];
    let cur = 0, end = null, back = null;
    for (let pos = 0; !end; pos += 1) {
      cur = cur * 10 + (pos < whole ? +digits[pos] : 0);
      const q = Math.floor(cur / d), prod = q * d, rem = cur - prod;
      if (q || steps.length || pos === whole - 1) steps.push({ pos, cur, q, prod, rem });
      cur = rem;
      if (pos < whole - 1) continue;
      back = rems.indexOf(rem);
      rems.push(rem);
      if (!rem) end = pos === whole - 1 ? "whole" : "stop";
      else if (back >= 0) end = "repeat";
      else if (pos - whole + 1 === MOST) end = "long";
    }
    // What the student sees, one thing at a time: write a digit on top, then subtract.
    const views = [{ kind: "set" }];
    steps.forEach((s, i) => { views.push({ kind: "digit", i }); if (s.q) views.push({ kind: "minus", i }); });
    views.push({ kind: "end" });
    return { n, d, whole, steps, rems, back, end, views, ...expand(n, d) };
  }

  /* ---------- Practice: 10 questions. H makes the HTML for fractions. ---------- */
  const bar = (int, pre, rep) => `${int}.${pre}${rep ? `<span class="rep">${rep}</span>` : ""}`;
  const decimal = (n, d) => { const { int, pre, rep } = expand(n, d); return pre || rep ? bar(int, pre, rep) : String(int); };
  const STOP = [[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 8], [3, 8], [5, 8], [7, 8], [3, 10], [7, 20], [9, 20], [3, 25], [11, 25], [3, 16], [5, 16]];
  const GO = [[1, 3], [2, 3], [1, 6], [5, 6], [1, 9], [2, 9], [4, 9], [7, 9], [2, 11], [3, 11], [5, 11], [1, 12], [5, 12], [7, 12], [2, 15], [4, 15], [1, 7], [3, 7]];
  function round(frac, random = Math.random) {
    const r = (n) => Math.floor(random() * n), mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(i + 1); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const stop = mix(STOP), go = mix(GO), F = ([a, b]) => frac(a, b), odd = (d) => factors(d).find((p) => p !== 2 && p !== 5);
    // The right answer and up to 3 different wrong ones, mixed
    const choose = (right, wrong) => { const seen = new Set([right]), out = [{ v: right, ok: true }]; for (const [v, m] of wrong) if (out.length < 4 && !seen.has(v)) { seen.add(v); out.push({ v, m }); } return mix(out); };
    const kind = (f, yes, why) => ({ ask: ["qType", { f: F(f) }], options: [{ k: "term", ok: yes, m: yes ? null : ["mHas", { d: simplify(...f)[1], p: odd(simplify(...f)[1]) }] }, { k: "reps", ok: !yes, m: yes ? ["mOnly", { d: simplify(...f)[1] }] : null }], why, lines: [`${F(f)} = ${decimal(...f)}`] });
    const out = [];
    { const f = stop.pop(); out.push(kind(f, true, ["xStop", { d: f[1], l: factors(f[1]).join(" × ") }])); }
    { const f = stop.find((x) => x[1] > 2), [n, d] = f, v = n / d; stop.splice(stop.indexOf(f), 1); out.push({ ask: ["qValue", { f: F(f) }], options: choose(String(v), [[`${n}.${d}`, ["mGlue"]], [String(+(v * 10).toFixed(6)), ["mPlace"]], [`0.${n}${d}`, ["mGlue"]], [String(+(v / 10).toFixed(6)), ["mPlace"]]]), why: ["xDivide", { n, d }], lines: [`${n} ÷ ${d} = ${v}`] }); }
    { const n = 1 + r(8), d = 11, [a, b] = expand(n, d).rep; out.push({ ask: ["qBar", { x: `0.${a}${b}${a}${b}${a}${b}…` }], options: choose(bar(0, "", a + b), [[bar(0, a, b), ["mBarPart", { x: `0.${a}${b}${b}${b}…` }]], [`0.${a}${b}`, ["mNoBar"]], [bar(0, "", b + a), ["mBarSwap", { x: `0.${b}${a}${b}${a}…` }]]]), why: ["xBar", { x: a + b }] }); }
    { const d = [6, 7, 8, 12, 13][r(5)], rem = 1 + r(d - 1), c = rem * 10, q = Math.floor(c / d), wrong = [[q + 1, ["mBig", { p: (q + 1) * d, c }]], [q - 1, ["mSmall", { r: c - (q - 1) * d, d }]], [rem, ["mRem"]], [q + 2, ["mBig", { p: (q + 2) * d, c }]], [q - 2, ["mSmall", { r: c - (q - 2) * d, d }]]].filter(([x]) => x >= 0 && x < 10); out.push({ ask: ["qNext", { d, r: rem, c }], options: choose(q, wrong), why: ["xNext", { q, d, p: q * d, r: c - q * d }], lines: [`${c} − ${q * d} = ${c - q * d}`] }); }
    { const right = stop.pop(), wrong = go.splice(0, 3); out.push({ ask: ["qWhichStop"], options: choose(F(right), wrong.map((f) => [F(f), ["mHas", { d: f[1], p: odd(f[1]) }]])), why: ["xStop", { d: right[1], l: factors(right[1]).join(" × ") }], lines: [`${F(right)} = ${decimal(...right)}`] }); }
    { const f = [[4, 11], [5, 11], [7, 11], [3, 11]][r(4)], D = divide(...f); out.push({ ask: ["qMean", { n: f[0], d: 11, l: D.rems.join(", ") }], options: mix([{ k: "oRep", ok: true }, { k: "oStop", m: ["mZero"] }, { k: "oWrong", m: ["mFine"] }]), why: ["xMean"], lines: [`${F(f)} = ${decimal(...f)}`] }); }
    { const f = [[5, 6], [1, 6], [7, 12], [4, 15], [2, 15], [8, 15]][r(6)], { pre, rep } = expand(...f); out.push({ ask: ["qValue", { f: F(f) }], options: choose(bar(0, pre, rep), [[bar(0, "", pre + rep), ["mBarAll", { x: pre }]], [`0.${pre}${rep}`, ["mNoBar"]], [bar(0, rep, pre), ["mOrder"]]]), why: ["xRepValue", { n: f[0], d: f[1], x: rep }], lines: [`${f[0]} ÷ ${f[1]} = 0.${pre}${rep}${rep}${rep}…`] }); }
    { const f = [[6, 15], [9, 12], [3, 6], [9, 15], [21, 28], [6, 24], [12, 30]][r(7)], [a, b] = simplify(...f), q = kind(f, true, ["xTrap", { f: F(f), g: F([a, b]) }]); q.options[1].m = ["mTrap"]; out.push(q); }
    { const d = [6, 9, 11, 12, 15, 18][r(6)]; out.push({ ask: ["qDen"], options: choose(d, mix([4, 8, 16, 20, 25, 40, 50]).slice(0, 3).map((x) => [x, ["mOnly", { d: x }]])), why: ["xGo", { d, l: factors(d).join(" × "), p: odd(d) }] }); }
    { const f = go.pop(); out.push(kind(f, false, ["xGo", { d: f[1], l: factors(f[1]).join(" × "), p: odd(f[1]) }])); }
    for (const q of out) { const l = q.lines; q.lines = l && (() => l); }
    return out;
  }

  const api = { gcd, factors, simplify, ends, expand, divide, bar, decimal, round, MOST };
  if (typeof module !== "undefined") module.exports = api; else window.DecimalMath = api;
})();
