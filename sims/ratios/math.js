/* The math of the Ratios simulation: no page code here, so it can be tested alone. All amounts are exact fractions {n, d}. */
(() => {
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const lcm = (a, b) => a / gcd(a, b) * b;
  const simplest = (a, b) => { const g = gcd(a, b); return [a / g, b / g]; };
  const F = (n, d = 1) => { const g = gcd(n, d) || 1; return { n: n / g, d: d / g }; };
  const times = (x, y) => F(x.n * y.n, x.d * y.d);
  const over = (x, y) => F(x.n * y.d, x.d * y.n);
  const same = (x, y) => x.n * y.d === y.n * x.d;

  // "4.5" -> 9/2, "7/3" -> 7/3. Anything else, zero and negative numbers give null.
  function parse(text, decimals = 2) {
    const s = String(text).trim().replace(/\s/g, "").replace(",", ".");
    const part = (p) => /^(\d+\.?\d*|\.\d+)$/.test(p) && (p.split(".")[1] || "").length <= decimals ? F(Math.round(p * 1000), 1000) : null;
    const [top, bottom, extra] = s.split("/");
    if (extra !== undefined) return null;
    const a = part(top), b = bottom === undefined ? F(1) : part(bottom);
    return a && b && a.n && b.n ? over(a, b) : null;
  }

  // As a decimal when it ends within 3 places, or null (7/3 has no short decimal).
  function decimal({ n, d }) {
    return Number.isInteger(n * 1000 / d) ? String(n / d) : null;
  }

  /* a : b = c : d with exactly one of them null. full is the row (0 or 1) where both numbers are known. */
  function missing(four) {
    const gap = four.indexOf(null), full = gap < 2 ? 1 : 0, col = gap % 2;
    const whole = four.slice(full * 2, full * 2 + 2), known = four[(1 - full) * 2 + (1 - col)];
    const k = over(known, whole[1 - col]);
    // Going down to a smaller row reads better as a division: "÷ 4", not "× 0.25".
    const down = k.n === 1 && k.d > 1;
    return { gap, full, col, whole, known, k, down, by: down ? F(k.d) : k, x: times(whole[col], k) };
  }
  const share = (a, b, total) => { const one = over(total, F(a + b)); return { parts: a + b, one, a: times(one, F(a)), b: times(one, F(b)) }; };
  // Which mix has more a for the same b: 1, 2, or 0 when they match.
  function compare([a1, b1], [a2, b2]) {
    const m = lcm(b1, b2), k1 = m / b1, k2 = m / b2;
    return { m, k1, k2, a1: a1 * k1, a2: a2 * k2, more: a1 * k1 > a2 * k2 ? 1 : a1 * k1 < a2 * k2 ? 2 : 0 };
  }

  /* ---------- Practice problems ---------- */
  const TYPES = { 1: ["write", "simp", "write", "simp"], 2: ["miss", "equiv", "rate"], 3: ["share", "comp", "fix"] };
  function problem(type, random = Math.random) {
    const r = (a, b) => a + Math.floor(random() * (b - a + 1));
    const pair = (min, max) => { let a, b; do { a = r(min, max); b = r(min, max); } while (a === b || gcd(a, b) > 1); return [a, b]; };
    if (type === "write") {
      const [a, b] = [r(1, 7), r(1, 7)], ask = a === b ? "aw" : ["ab", "ba", "aw", "bw"][r(0, 3)];
      const amount = { a, b, w: a + b };
      return { type, a, b, ask, answer: [amount[ask[0]], amount[ask[1]]] };
    }
    if (type === "simp") { const [a, b] = pair(1, 9), k = r(2, 9); return { type, a: a * k, b: b * k, g: k, answer: [a, b] }; }
    if (type === "miss") {
      const [a, b] = pair(2, 9), k = r(2, 8), four = [a, b, a * k, b * k], gap = r(0, 3);
      return { type, four: four.map((v, i) => i === gap ? null : v), answer: four[gap] };
    }
    if (type === "equiv") {
      const [a, b] = pair(2, 7), k = r(2, 5), yes = random() < .5;
      return { type, r1: [a, b], r2: yes ? [a * k, b * k] : [a + k, b + k], n: k, answer: yes ? "yes" : "no" };
    }
    if (type === "rate") { const ctx = r(0, 2), q = r(2, 9), rate = ctx === 1 ? r(4, 13) * 5 : r(2, 9); return { type, ctx, p: rate * q, q, answer: rate }; }
    if (type === "share") { const [a, b] = pair(1, 7), one = r(2, 9), color = r(0, 1); return { type, a, b, one, total: one * (a + b), color, answer: one * [a, b][color], other: one * [b, a][color] }; }
    if (type === "comp") {
      const m1 = pair(1, 5);
      let m2;
      if (random() < .25) { const k = r(2, 3); m2 = [m1[0] * k, m1[1] * k]; }
      else do m2 = pair(1, 6); while (m2[1] === m1[1] || m2[0] === m1[0] || !compare(m1, m2).more);
      return { type, m1, m2, answer: String(compare(m1, m2).more) };
    }
    const [a, b] = pair(2, 7), k = r(2, 5), n = a * (k - 1); // fix: a student added n to both
    return { type: "fix", a, b, c: a * k, wrong: b + n, n, answer: b * k };
  }

  const api = { gcd, lcm, simplest, F, times, over, same, parse, decimal, missing, share, compare, TYPES, problem };
  if (typeof module !== "undefined") module.exports = api; else window.RatioMath = api;
})();
