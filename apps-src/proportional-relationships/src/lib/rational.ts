/** Exact fractions, so 0.1-style rounding never makes equal ratios look different. */
export interface Rat {
  n: number;
  d: number; // always positive
}

const gcd = (a: number, b: number): number => (b === 0 ? Math.abs(a) : gcd(b, a % b));

export function rat(n: number, d = 1): Rat {
  if (d === 0) throw new Error("Denominator is 0");
  const g = (gcd(n, d) || 1) * Math.sign(d);
  return { n: n / g || 0, d: d / g };
}

export const mul = (a: Rat, b: Rat) => rat(a.n * b.n, a.d * b.d);
export const div = (a: Rat, b: Rat) => rat(a.n * b.d, a.d * b.n);
export const eq = (a: Rat, b: Rat) => a.n === b.n && a.d === b.d;
export const num = (a: Rat) => a.n / a.d;
export const isZero = (a: Rat) => a.n === 0;

/** Reads "12", "-3", "2.5", ".5" or "3/4". Returns null for anything else. */
export function parseRat(text: string): Rat | null {
  const s = text.trim().replace(/[−–]/g, "-").replace(/\s*\/\s*/, "/");
  const dec = /^(-?)(\d{0,4})(?:\.(\d{0,3}))?$/.exec(s);
  if (dec && (dec[2] || dec[3])) {
    const frac = dec[3] ?? "";
    return rat(Number(`${dec[1]}${dec[2] || "0"}${frac}`), 10 ** frac.length);
  }
  const fr = /^(-?\d{1,4})\/(\d{1,4})$/.exec(s);
  if (fr && Number(fr[2]) !== 0) return rat(Number(fr[1]), Number(fr[2]));
  return null;
}

/** "3", "2.5" or, when the decimal never ends or runs long, "2/3". */
export function fmt(a: Rat): string {
  const v = num(a);
  const short = Number(v.toFixed(3));
  const s = short === v ? String(v) : `${a.n}/${a.d}`;
  return s.replace("-", "−");
}

/** Extra decimal hint for values that show as a fraction. */
export const approx = (a: Rat) => (fmt(a).includes("/") ? num(a).toFixed(2).replace("-", "−") : null);

/** "3x", "x", "2/3 x" … the right side of y = kx. */
export const kx = (k: Rat) => {
  if (eq(k, rat(1))) return "x";
  if (eq(k, rat(-1))) return "−x";
  return `${fmt(k)}x`;
};
