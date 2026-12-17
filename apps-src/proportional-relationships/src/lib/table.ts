import { div, eq, isZero, type Rat } from "./rational.ts";

export interface Pair {
  x: Rat;
  y: Rat;
}

export type Verdict =
  | { kind: "need-more" }
  | { kind: "proportional"; k: Rat }
  | { kind: "zero" } // every y is 0
  | { kind: "misses-origin"; row: number } // a row like (0, 5)
  | { kind: "different"; first: number; other: number };

/** y ÷ x, or null when x is 0. */
export const ratio = ({ x, y }: Pair) => (isZero(x) ? null : div(y, x));

/** Decides whether a set of pairs is proportional. Row numbers are indexes. */
export function analyze(pairs: Pair[]): Verdict {
  const bad = pairs.findIndex((p) => isZero(p.x) && !isZero(p.y));
  if (bad >= 0) return { kind: "misses-origin", row: bad };
  const usable = pairs.map((p, i) => ({ i, r: ratio(p) })).filter((e): e is { i: number; r: Rat } => e.r !== null);
  const distinct = new Set(pairs.map((p) => `${p.x.n}/${p.x.d}`)).size;
  if (usable.length === 0 || pairs.length < 2) return { kind: "need-more" };
  const other = usable.find((e) => !eq(e.r, usable[0].r));
  if (other) return { kind: "different", first: usable[0].i, other: other.i };
  if (distinct < 2) return { kind: "need-more" };
  if (isZero(usable[0].r)) return { kind: "zero" };
  return { kind: "proportional", k: usable[0].r };
}
