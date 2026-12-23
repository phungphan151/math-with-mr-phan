/*
  The math of the Exponents simulation. Every value is an exact fraction { n, d } in lowest terms with d > 0,
  never a decimal, so 3⁻² is 1/9 and not 0.1111.
*/
{
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const frac = (n, d = 1) => { const g = gcd(n, d) * Math.sign(d); return { n: n / g + 0, d: d / g }; };   // + 0 turns −0 into 0
const pow = (a, e) => (e < 0 ? frac(1, a ** -e) : frac(a ** e));
const same = (p, q) => p.n === q.n && p.d === q.d;
const commas = (n) => String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g, ",");
const show = (n) => (n < 0 ? "−" : "") + commas(n);

/* The eight rules: which small numbers the student can change (from, to), and where they start.
   In the fractional rule, r is the root, so the base a = r^y always has an exact root. */
const RULES = {
  product: { range: { a: [2, 10], x: [1, 4], y: [1, 4] }, start: { a: 2, x: 3, y: 2 } },
  quotient: { range: { a: [2, 10], x: [1, 6], y: [1, 6] }, start: { a: 2, x: 5, y: 2 } },
  power: { range: { a: [2, 5], x: [2, 4], y: [2, 4] }, start: { a: 2, x: 3, y: 2 } },
  pprod: { range: { a: [2, 5], b: [2, 5], x: [2, 4] }, start: { a: 2, b: 5, x: 3 } },
  pfrac: { range: { a: [1, 5], b: [2, 5], x: [2, 4] }, start: { a: 2, b: 3, x: 3 } },
  zero: { range: { a: [2, 10], x: [1, 5] }, start: { a: 2, x: 3 } },
  neg: { range: { a: [2, 10], x: [1, 4] }, start: { a: 2, x: 3 } },
  root: { range: { r: [2, 5], x: [1, 3], y: [2, 3] }, start: { r: 3, x: 1, y: 2 } },
};
/* The next number for a − or + button, or null at the end. a and b are never equal, so the two colors stay two different numbers. */
function step(rule, p, k, by) {
  const [lo, hi] = RULES[rule].range[k], other = k === "a" ? p.b : k === "b" ? p.a : undefined;
  let v = p[k] + by;
  if (v === other) v += by;
  return v < lo || v > hi ? null : v;
}
/* The right side of each rule, worked out exactly. */
function value(rule, { a, b, r, x, y }) {
  switch (rule) {
    case "product": return pow(a, x + y);
    case "quotient": return pow(a, x - y);
    case "power": return pow(a, x * y);
    case "pprod": return frac(a ** x * b ** x);
    case "pfrac": return frac(a ** x, b ** x);
    case "zero": return pow(a, 0);
    case "neg": return pow(a, -x);
    default: return frac(r ** x);
  }
}

/* ---------- Practice ---------- */
const between = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
const pick = (list) => list[between(0, list.length - 1)];
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) { const j = between(0, i); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
/*
  A choice is { f, v, why, w }: f says how it is written, v is its exact value, and why names the mistake behind it
  (a sentence in words.js) with the numbers w. The right choice has no why.
*/
const num = (n, d = 1) => ({ f: "num", n, d, v: frac(n, d) });
const power = (a, e) => ({ f: "pow", a, e, v: pow(a, e) });
const row = (...list) => ({ f: "row", list, v: frac(list.reduce((p, q) => p * q)) });
const two = (a, x, b, y, plus = false) => ({ f: "two", a, x, b, y, plus, v: plus ? frac(a ** x + b ** y) : frac(a ** x * b ** y) });
const text = (k) => ({ f: "text", k });
const because = (o, why, w = {}) => ({ ...o, why, w });
const repeat = (a, n) => row(...Array(n).fill(a));

/* Ten questions, always in this order from easy to hard, with new numbers every time. */
const PLAN = ["mean", "value", "product", "quotient", "zero", "power", "neg", "both", "sign", "mistake"];
const MAKE = {
  mean() {
    const a = between(2, 5), e = between(3, 4);
    return { a, e, options: [repeat(a, e), because(row(a, e), "wFactor"), because(repeat(e, a), "wSwap", { a: e, e: a }), because(repeat(a, e - 1), "wCount", { n: e - 1 })] };
  },
  value() {
    const a = between(2, 5), e = between(2, 4);
    return { a, e, options: [num(a ** e), because(num(a * e), "wTimes", { a, e }), because(num(e ** a), "wSwap", { a: e, e: a }), because(num(a ** (e - 1)), "wCount", { n: e - 1 })] };
  },
  product() {
    const a = between(2, 5), x = between(3, 5), y = between(2, x - 1);
    return { rule: "product", p: { a, x, y }, options: [power(a, x + y), because(power(a, x * y), "wMulExp"), because(power(a * a, x + y), "wBase", { a }), because(power(a, x - y), "wSub")] };
  },
  quotient() {
    const a = between(2, 5), [x, y] = pick([[6, 2], [6, 3], [8, 2], [8, 4], [9, 3]]);
    return { rule: "quotient", p: { a, x, y }, options: [power(a, x - y), because(power(a, x / y), "wDivExp"), because(power(1, x - y), "wBase", { a }), because(power(a, x + y), "wAdd")] };
  },
  zero() {
    const a = between(2, 9);
    return { rule: "zero", p: { a, x: 2 }, options: [num(1), because(num(0), "wZero"), because(num(a), "wIs", { a, e: 1 }), because(num(1, a), "wIs", { a, e: -1 })] };
  },
  power() {
    const a = between(2, 5), x = between(2, 4), y = between(2, 4);
    return { rule: "power", p: { a, x, y }, options: [power(a, x * y), because(power(a, x + y), "wAdd"), because(power(a * y, x), "wInto", { y }), because(power(a, x), "wOne", { y })] };
  },
  neg() {
    const a = between(2, 5), x = between(2, 3);
    return { rule: "neg", p: { a, x }, options: [num(1, a ** x), because(num(-(a ** x)), "wNeg"), because(num(-a * x), "wTimes", { a, e: -x }), because(num(a ** x), "wIs", { a, e: x })] };
  },
  both() {
    const x = between(2, 3), [a, b] = pick([[2, 3], [2, 5], [3, 4], [3, 5], [4, 5]]);
    if (Math.random() < 0.5) return { rule: "pprod", p: { a, b, x }, options: [two(a, x, b, x), because(two(a, 1, b, x), "wBoth", { x, a }), because(two(a, x, b, 1), "wBoth", { x, a: b }), because(two(a, x, b, x, true), "wPlus")] };
    return { rule: "pfrac", p: { a, b, x }, options: [num(a ** x, b ** x), because(num(a, b ** x), "wBoth", { x, a }), because(num(a ** x, b), "wBoth", { x, a: b }), because(num(a * x, b * x), "wSame", { x, a, b })] };
  },
  sign() {
    const a = between(2, 5), e = between(2, 4), inside = Math.random() < 0.5, s = inside ? (-a) ** e : -(a ** e);
    return { a, e, inside, options: [num(s), num(-s), because(num(-a * e), "wTimes", { a: -a, e }), because(num(a * e), "wTimes", { a, e })] };
  },
  /* A student's work. The four answers are always the same, and exactly one fits. */
  mistake() {
    const a = between(2, 5), kind = pick(["add", "mul", "sub", "none"]), x = between(3, 4), y = 2;
    const [rule, p, wrote] = kind === "add" ? ["product", { a, x, y }, x * y] : kind === "mul" ? ["power", { a, x, y }, x + y]
      : kind === "sub" ? ["quotient", { a, x: 6, y }, 3] : pick([["product", { a, x, y }, x + y], ["power", { a, x, y }, x * y], ["quotient", { a, x: 6, y }, 4]]);
    const options = ["add", "mul", "sub", "none"].map(text);
    return { rule, p, wrote, options, answer: options.find((o) => o.k === kind) };
  },
};
const distinct = (list) => list.every((o, i) => !o.v || list.every((q, j) => i === j || !same(o.v, q.v)));
function question(type) {
  let q;
  do q = MAKE[type](); while (!distinct(q.options));     // for example 2⁴ = 4²: choose new numbers
  return { type, answer: q.options[0], ...q, options: type === "mistake" ? q.options : shuffle(q.options) };
}

(typeof window === "undefined" ? globalThis : window).ExpMath = { RULES, PLAN, frac, pow, same, show, step, value, question };
}
