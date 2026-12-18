/*
  Exact number tools for the Percentage lesson.
  Every calculation uses whole numbers (BigInt) and a count of decimal places,
  so 0.1 + 0.2 is 0.3 here, never 0.30000000000000004.

  A "decimal" is { n, s }: its value is n ÷ 10^s.  Example: 2.4 is { n: 24n, s: 1 }.
*/
(function () {
  "use strict";
  const T = 10n;
  const pow10 = (k) => T ** BigInt(k);
  const abs = (n) => (n < 0n ? -n : n);
  const gcd = (a, b) => { a = abs(a); b = abs(b); while (b) [a, b] = [b, a % b]; return a; };

  function norm(n, s) {
    if (s < 0) { n *= pow10(-s); s = 0; }
    while (s > 0 && n % T === 0n) { n /= T; s--; }
    return { n, s };
  }

  // "12.5", ".5", "1,200" → decimal.  Anything else → null.
  function parse(text) {
    let t = String(text == null ? "" : text).trim().replace(/[\s,]/g, "");
    if (!/^[-+]?(\d+\.?\d*|\.\d+)$/.test(t)) return null;
    const neg = t[0] === "-";
    t = t.replace(/^[-+]/, "");
    const [i, f = ""] = t.split(".");
    let n = BigInt((i || "0") + f);
    if (neg) n = -n;
    return norm(n, f.length);
  }

  function str(d) {
    const { n, s } = norm(d.n, d.s);
    let digits = abs(n).toString();
    if (s > 0) {
      digits = digits.padStart(s + 1, "0");
      digits = digits.slice(0, -s) + "." + digits.slice(-s);
    }
    return (n < 0n ? "-" : "") + digits;
  }

  const int = (k) => norm(BigInt(k), 0);
  const mul = (a, b) => norm(a.n * b.n, a.s + b.s);
  const shift = (a, k) => norm(a.n, a.s + k); // divide by 10^k
  function align(a, b) { const s = Math.max(a.s, b.s); return [a.n * pow10(s - a.s), b.n * pow10(s - b.s), s]; }
  const add = (a, b) => { const [x, y, s] = align(a, b); return norm(x + y, s); };
  const sub = (a, b) => { const [x, y, s] = align(a, b); return norm(x - y, s); };
  const cmp = (a, b) => { const [x, y] = align(a, b); return x < y ? -1 : x > y ? 1 : 0; };
  const eq = (a, b) => cmp(a, b) === 0;

  // Fractions are { num, den } with BigInt parts.
  function simplify(num, den) { const g = gcd(num, den) || 1n; return { num: num / g, den: den / g, g }; }

  // Long division with repeat detection. 1/3 → { int: "0", fixed: "", rep: "3" }.
  function divide(num, den, max = 40) {
    const neg = (num < 0n) !== (den < 0n) && num !== 0n;
    num = abs(num); den = abs(den);
    const whole = num / den;
    let r = num % den;
    const digits = [];
    const seen = new Map();
    while (r !== 0n && digits.length < max) {
      if (seen.has(r)) {
        const at = seen.get(r);
        return { neg, int: whole.toString(), fixed: digits.slice(0, at).join(""), rep: digits.slice(at).join(""), cut: false };
      }
      seen.set(r, digits.length);
      r *= T;
      digits.push((r / den).toString());
      r %= den;
    }
    return { neg, int: whole.toString(), fixed: digits.join(""), rep: "", cut: r !== 0n };
  }

  // A percent of a number, with everything both methods need to show their work.
  function percentOf(a, b) {
    const result = shift(mul(a, b), 2);
    const aFrac = { num: a.n, den: pow10(2 + a.s) }; // 12.5% → 125/1000
    const bFrac = { num: b.n, den: pow10(b.s) };     // 4.5 → 45/10
    const num = aFrac.num * bFrac.num;
    const den = aFrac.den * bFrac.den;
    let n = num, d = den, zeros = 0;
    while (d > 1n && n % T === 0n && d % T === 0n) { n /= T; d /= T; zeros++; }
    const simple = simplify(n, d);
    return { a, b, result, aDec: shift(a, 2), aFrac, bFrac, num, den, zeros, cut: { num: n, den: d }, simple };
  }

  window.PctMath = { parse, str, int, mul, shift, add, sub, cmp, eq, simplify, divide, percentOf, pow10 };
})();
