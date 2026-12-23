/*
  The math of the Scientific Notation simulation. Everything works on strings of digits, never on
  decimals in the computer's memory, so results like 0.30000000000000004 or 1e-7 can't appear.

  A number is { d, e }: d is its digits from the first nonzero one to the last nonzero one, and e is
  the exponent in scientific notation. 45,000 is { d: "45", e: 4 } and 0.0032 is { d: "32", e: -3 }.
*/
{
const MAX_DIGITS = 12;   // most digits in the student's number, counting the zeros: 0.0032 has 5
const MAX_EXP = 9;       // exponents go from -9 to 9 in Scientific → Standard
const MAX_FACTOR = 3;    // most digits in the first factor there

const zeros = (n) => "0".repeat(Math.max(0, n));

/* The digits of { d, e } written out in full, and how many of them are before the decimal point. */
function tiles({ d, e }) {
  const text = e < 0 ? zeros(-e) + d : d + zeros(e + 1 - d.length);
  return { text, std: e < 0 ? 1 : e + 1, sci: e < 0 ? 1 - e : 1 };   // std, sci: the place of the point in each form
}
const commas = (s) => s.replace(/\B(?=(\d{3})+$)/g, ",");
function standard(n) {
  const { text, std } = tiles(n), rest = text.slice(std);
  return commas(text.slice(0, std)) + (rest ? "." + rest : "");
}

/* Reads "45,000" or "0.0032". Gives { d, e }, or { error } with the reason. "part" means not finished yet, like "0.0". */
function parse(input) {
  const s = input.trim().replace(/^\+/, "");
  if (!s) return { error: "part" };
  if (/^[-−–]/.test(s)) return { error: "neg" };
  if (/^\d+(,\d+)+$/.test(s) && !/^\d{1,3}(,\d{3})+$/.test(s) || /\.\d*,/.test(s)) return { error: "comma" };
  if (!/^(\d{1,3}(,\d{3})+|\d*)(\.\d*)?$/.test(s)) return { error: "nan" };
  if (s === ".") return { error: "part" };
  const [whole, rest = ""] = s.replace(/,/g, "").split(".");
  const all = whole + rest, first = all.search(/[1-9]/);
  if (first < 0) return { error: "part", zero: true };
  return { d: all.slice(first).replace(/0+$/, ""), e: whole.length - 1 - first };
}
function parseNumber(input) {
  const n = parse(input);
  return !n.error && tiles(n).text.length > MAX_DIGITS ? { error: "long" } : n;
}
function parseFactor(input) {
  const n = parse(input);
  if (n.error) return n;
  if (n.e !== 0) return { error: "factor" };
  return n.d.length > MAX_FACTOR ? { error: "fdigits" } : n;
}

/* ---------- Practice ---------- */
const pick = (list) => list[Math.floor(Math.random() * list.length)];
const between = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i -= 1) { const j = between(0, i); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const digits = (n) => Array.from({ length: n }, () => between(1, 9)).join("");

/* A choice is a number { d, e } written with a first factor of size k: k = 0 is scientific notation, k = 1 is like 45 × 10³. */
const way = (d, e, k = 0) => ({ d, e, k });
/* Ten questions, always in this order from easy to hard, with new numbers every time. */
const PLAN = ["sciBig", "stdBig", "sciSmall", "stdSmall", "size", "which", "judge", "one", "sign", "fix"];
function question(type) {
  const d = digits(pick([2, 2, 3])), big = between(3, 7), small = -between(2, 5);
  const make = (e, options, more) => ({ type, n: { d, e }, answer: options[0], options: shuffle(options), ...more });
  const sci = (e) => make(e, [way(d, e), way(d, -e), way(d, e - 1), way(d, e, 1)]);
  const std = (e) => make(e, [e, -e, e + 1, e - 1].map((x) => ({ d, e: x, std: true })));
  const fixed = (e, options, answer, more) => ({ ...make(e, options, more), options, answer });
  switch (type) {
    case "sciBig": return sci(big);
    case "sciSmall": return sci(small);
    case "stdBig": return std(big);
    case "stdSmall": return std(small);
    case "size": { const e = pick([big, small]); return fixed(e, ["pos", "zero", "neg"], e > 0 ? "pos" : "neg"); }
    case "which": { const e = pick([big, small]); return make(e, [way(d, e), way(d, e, 1), way(d, e, -1), way(d, e, 2)]); }
    // Most of the time the value is right but the first factor is not, like 45 × 10³.
    case "judge": { const e = pick([big, small]), a = pick(["equal", "equal", "right", "wrong"]); return fixed(e, ["right", "equal", "wrong"], a, { wrote: a === "right" ? way(d, e) : a === "equal" ? way(d, e, 1) : way(d, e + 1) }); }
    case "one": return make(0, [way(d, 0), way(d, 1), way(d, 0, -1), way(d, -1)]);
    case "sign": { const e = pick([big, small]); return fixed(e, ["eSign", "eFactor", "eNone"], "eSign", { wrote: way(d, -e) }); }
    default: { const e = big, k = pick([1, -1]); return make(e, [way(d, e), way(d, e - k), way(d, e - 2 * k), way(d, e, -k)], { wrote: way(d, e, k) }); }
  }
}

(typeof window === "undefined" ? globalThis : window).SciNumbers = { MAX_DIGITS, MAX_EXP, MAX_FACTOR, PLAN, tiles, standard, parse, parseNumber, parseFactor, question };
}
