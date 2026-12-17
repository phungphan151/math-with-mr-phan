/** The written-out working: simplifying a fraction, long division and multiplying. */
import { fmt, mul, num, rat, type Rat } from "./rational.ts";

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

/** y/x as whole numbers: first × by `scale` to clear decimals, then ÷ by `g`. */
export function simplify(y: Rat, x: Rat) {
  const scale = (y.d * x.d) / gcd(y.d, x.d);
  const sign = x.n < 0 ? -1 : 1;
  const Y = (y.n * scale * sign) / y.d;
  const X = (x.n * scale * sign) / x.d;
  const g = gcd(Y, X);
  return { scale, Y, X, g };
}

export interface LongDiv {
  digits: string[]; // dividend digits, with zeros added after the point
  point: number; // how many digits come before the decimal point
  quotient: { col: number; digit: string; step: number }[];
  rows: { kind: "number" | "product"; text: string; col: number; step: number }[]; // col: where the last digit sits
  steps: number;
  endless: boolean; // stopped early because a remainder is left
}

/** Long division of two positive whole numbers, to at most three decimal places. */
export function longDivision(Y: number, X: number, places = 3): LongDiv {
  const digits = String(Y).split("");
  const point = digits.length;
  const out: LongDiv = { digits, point, quotient: [], rows: [], steps: 0, endless: false };
  let cur = 0;
  let begun = false;
  let first = true;
  for (let i = 0; i < point || (cur !== 0 && i < point + places); i++) {
    if (i >= point) digits.push("0");
    cur = cur * 10 + Number(digits[i]);
    const q = Math.floor(cur / X);
    if (!begun && q === 0 && i < point - 1) continue;
    begun = true;
    out.steps++;
    out.quotient.push({ col: i, digit: String(q), step: out.steps });
    if (q > 0) {
      if (!first) out.rows.push({ kind: "number", text: String(cur), col: i, step: out.steps - 0.5 });
      first = false;
      out.rows.push({ kind: "product", text: String(q * X), col: i, step: out.steps });
      cur -= q * X;
    }
  }
  if (!first) out.rows.push({ kind: "number", text: String(cur), col: digits.length - 1, step: out.steps + 0.5 });
  out.endless = cur !== 0;
  return out;
}

/** 25 → [20, 5] and 2.5 → [2, 0.5]. */
function places(v: Rat): Rat[] {
  const [whole, frac = ""] = fmt(v).split(".");
  const all = whole + frac;
  return [...all].flatMap((d, i) => {
    if (d === "0") return [];
    const power = whole.length - 1 - i;
    return [power >= 0 ? rat(Number(d) * 10 ** power) : rat(Number(d), 10 ** -power)];
  });
}

export type WorkLine = string | { top: string; bottom: string };
/** The lines between "k × x" and the answer. Empty when there is nothing to break up. */
export function multiplyLines(k: Rat, x: Rat): WorkLine[] {
  const fk = fmt(k);
  const fx = fmt(x);
  if (fk.includes("/") || fx.includes("/")) return [{ top: `${k.n} × ${x.n}`.replaceAll("-", "−"), bottom: k.d === 1 ? String(x.d) : x.d === 1 ? String(k.d) : `${k.d} × ${x.d}` }];
  if (num(k) <= 0 || num(x) <= 0) return [];
  const px = places(x);
  const pk = places(k);
  // Split whichever number has more than one digit. Very small pieces would show as fractions, so skip those.
  const [split, keep] = px.length > 1 ? [px, k] : pk.length > 1 ? [pk, x] : [[], k];
  if (split.length) {
    const parts = split.map((p) => fmt(mul(p, keep)));
    if (parts.some((p) => p.includes("/"))) return [];
    return [split.map((p) => (keep === k ? `${fk} × ${fmt(p)}` : `${fmt(p)} × ${fx}`)).join(" + "), parts.join(" + ")];
  }
  if (k.d === 1 && k.n >= 2 && k.n <= 6) return [Array(k.n).fill(fx).join(" + ")];
  return [];
}
