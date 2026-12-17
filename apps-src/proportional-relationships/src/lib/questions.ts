import { m, type Msg } from "./i18n.ts";
import { fmt, kx, rat, type Rat } from "./rational.ts";

export type Visual =
  | { type: "table"; rows: [string, string][] }
  | { type: "graph"; k: number; b?: number }
  | { type: "quote"; who: Msg; text: Msg };

export interface Option {
  text?: Msg;
  graph?: { k: number; b?: number; bend?: boolean };
  correct: boolean;
  /** Why this choice is tempting but wrong. */
  why?: Msg;
}
export interface Question {
  prompt: Msg;
  visuals: Visual[];
  options: Option[];
  steps: Msg[];
}

const int = (a: number, b: number) => a + Math.floor(Math.random() * (b - a + 1));
const pick = <A,>(list: A[]) => list[int(0, list.length - 1)];
function shuffle<A>(list: A[]) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = int(0, i);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
/** Keeps the first option for each text (the correct one goes first), at most four. */
const choices = (opts: Option[]) => shuffle(opts.filter((o, i) => opts.findIndex((p) => JSON.stringify(p.text) === JSON.stringify(o.text)) === i).slice(0, 4));
const yes = (text: Msg): Option => ({ text, correct: true });
const no = (text: Msg, why: Msg): Option => ({ text, correct: false, why });
const table = (xs: number[], f: (x: number) => Rat | number): Visual => ({
  type: "table",
  rows: xs.map((x) => { const y = f(x); return [String(x), typeof y === "number" ? String(y) : fmt(y)]; }),
});
// Options and steps that are only math need no translation.
const isK = (v: string | number) => `\`k = ${v}\``;
const isY = (v: string) => `\`y = ${v}\``;

/* ---------- Level 1 ---------- */

function kFromEquation(): Question {
  const k = int(3, 9);
  return {
    prompt: m("What is the constant of proportionality in `y = {k}x`?", { k }),
    visuals: [],
    options: choices([
      yes(isK(k)),
      no(isK("x"), m("`x` is the input. It can be any number, but `k` is one number that stays the same.")),
      no(isK(1), m("If `k` were 1, the equation would be `y = x`. Here `x` is multiplied by {k}.", { k })),
      no(isK(`1/${k}`), m("That is `x/y`. The constant `k` is `y/x`.")),
    ]),
    steps: [m("A proportional equation looks like `y = kx`."), m("Compare it with `y = {k}x`. The number multiplying `x` is {k}.", { k }), m("So `k = {k}`.", { k })],
  };
}

function missingValue(): Question {
  const k = int(3, 7);
  const [a, b, c] = pick([[1, 2, 5], [2, 3, 6], [2, 4, 7]]);
  return {
    prompt: m("This table is proportional. What number is missing?"),
    visuals: [{ type: "table", rows: [[String(a), String(k * a)], [String(b), String(k * b)], [String(c), "?"]] }],
    options: choices([
      yes(String(k * c)),
      no(String(k * b + (k * b - k * a)), m("This repeats the last jump in `y`. But `x` went from {b} to {c}, which is a different size of jump. Use `k` instead.", { b, c })),
      no(String(c + (k * a - a)), m("This adds {n} to `x`. A proportional relationship multiplies `x` by `k`.", { n: k * a - a })),
      no(String(k * c + k), m("This is `y` for `x = {n}`. The row you need has `x = {c}`.", { n: c + 1, c })),
    ]),
    steps: [m("Find `k` from a complete row: `{y} ÷ {x} = {k}`.", { y: k * a, x: a, k }), m("Check with the next row: `{y} ÷ {x} = {k}`.", { y: k * b, x: b, k }), m("Multiply: `y = {k} × {x} = {y}`.", { k, x: c, y: k * c })],
  };
}

function equationFromTable(): Question {
  const k = int(3, 8);
  const xs = pick([[2, 3, 5], [2, 4, 6], [3, 5, 8]]);
  const add = k * xs[0] - xs[0];
  return {
    prompt: m("Which equation matches the table?"),
    visuals: [table(xs, (x) => k * x)],
    options: choices([
      yes(isY(`${k}x`)),
      no(isY(`x + ${add}`), m("This works for the first row only. For `x = {x}` it gives {a}, but the table says {b}.", { x: xs[1], a: xs[1] + add, b: k * xs[1] })),
      no(`\`x = ${k}y\``, m("This switches `x` and `y`. In the table `y` is the larger number, so `x` gets multiplied.")),
      no(isY(`${k * xs[0]}x`), m("{n} is the first `y` value, not `k`. You still need to divide it by `x`.", { n: k * xs[0] })),
    ]),
    steps: [m("Divide `y` by `x` in every row: {list}.", { list: xs.map((x) => `\`${k * x} ÷ ${x} = ${k}\``).join(", ") }), m("All the ratios equal {k}, so `k = {k}`.", { k }), m("Put `k` into `y = kx`: `y = {k}x`.", { k })],
  };
}

function kFromTable(): Question {
  const k = int(3, 9);
  const xs = pick([[2, 4, 5], [3, 4, 6], [2, 5, 7]]);
  return {
    prompt: m("What is the constant of proportionality for this table?"),
    visuals: [table(xs, (x) => k * x)],
    options: choices([
      yes(isK(k)),
      no(isK(`1/${k}`), m("That is `x/y`. The constant `k` is `y/x`.")),
      no(isK(k * xs[0] - xs[0]), m("This subtracts `x` from `y`. To find `k`, divide.")),
      no(isK(k * xs[1] - k * xs[0]), m("This is the jump from one `y` to the next. It depends on how far `x` jumped, so it isn't `k`.")),
    ]),
    steps: [m("Use `k = y/x`."), m("From the first row: `{y} ÷ {x} = {k}`.", { y: k * xs[0], x: xs[0], k }), m("The other rows give {k} too, so `k = {k}`.", { k })],
  };
}

function story(): Question {
  const k = int(3, 9);
  return {
    prompt: m(pick([
      "Each notebook costs ${k}. If `x` is the number of notebooks and `y` is the total cost, which equation is correct?",
      "Each smoothie costs ${k}. If `x` is the number of smoothies and `y` is the total cost, which equation is correct?",
      "Each bus ride costs ${k}. If `x` is the number of rides and `y` is the total cost, which equation is correct?",
    ]), { k }),
    visuals: [],
    options: choices([
      yes(isY(`${k}x`)),
      no(isY(`x + ${k}`), m("This adds ${k} once. You pay ${k} for every one you buy, so you multiply.", { k })),
      no(`\`x = ${k}y\``, m("This says you buy more items than you pay dollars. `x` and `y` are switched.")),
      no(isY(String(k)), m("This says the total is always ${k}, no matter how many you buy.", { k })),
    ]),
    steps: [m("One costs ${k}, so the unit rate is {k}.", { k }), m("The unit rate is `k`, so `k = {k}`.", { k }), m("The total is {k} times the number you buy: `y = {k}x`.", { k })],
  };
}

/* ---------- Level 2 ---------- */

function tableYesNo(): Question {
  const k = int(2, 6);
  const xs = pick([[2, 3, 5], [1, 4, 6], [3, 5, 8]]);
  const good = Math.random() < 0.5;
  const off = int(2, 4);
  const ys = xs.map((x, i) => k * x + (!good && i === 2 ? off : 0));
  const list = xs.map((x, i) => `\`${ys[i]} ÷ ${x} = ${fmt(rat(ys[i], x))}\``).join(", ");
  const last = fmt(rat(ys[2], xs[2]));
  return {
    prompt: m("Does this table show a proportional relationship?"),
    visuals: [{ type: "table", rows: xs.map((x, i) => [String(x), String(ys[i])]) }],
    options: shuffle(
      good
        ? [yes(m("Yes, every ratio is {k}", { k })), no(m("No, the ratios are different"), m("Divide `y` by `x` in each row again. All three answers match.")), no(m("No, because `x` doesn't go up by 1 each time"), m("The `x` values can jump by any amount. Only the ratios matter."))]
        : [yes(m("No, the ratios are not all equal")), no(m("Yes, because `y` goes up when `x` goes up"), m("Many relationships go up together. Proportional ones must also have equal ratios.")), no(m("Yes, every ratio is {k}", { k }), m("The first two rows give {k}, but the last row gives `{last}`. Check every row.", { k, last }))],
    ),
    steps: [m("Divide `y` by `x` in every row: {list}.", { list }), good ? m("All the ratios equal {k}, so `k = {k}`.", { k }) : m("The last ratio is different from the others."), good ? m("The table is proportional, with `y = {k}x`.", { k }) : m("One different ratio is enough to make the table not proportional.")],
  };
}

function kFromPair(): Question {
  const [x, y] = pick([[4, 10], [6, 15], [4, 14], [8, 20], [2, 9], [6, 21], [5, 8], [4, 6]]);
  const k = fmt(rat(y, x));
  return {
    prompt: m("`y` is proportional to `x`. When `x = {x}`, `y = {y}`. What is `k`?", { x, y }),
    visuals: [],
    options: choices([
      yes(isK(k)),
      no(isK(fmt(rat(x, y))), m("That is `x/y`. The constant `k` is `y/x`.")),
      no(isK(y - x), m("This subtracts `x` from `y`. To find `k`, divide.")),
      no(isK(x * y), m("This is `{x} × {y}`. Find `k` by dividing, not multiplying.", { x, y })),
    ]),
    steps: [m("Use `k = y/x`."), m("Put in the values: `k = {y}/{x}`.", { x, y }), m("Divide: `k = {k}`. Check: `{k} × {x} = {y}`.", { k, x, y })],
  };
}

function pickGraph(): Question {
  const k = pick([1, 1.5, 2]);
  return {
    prompt: m("Which graph shows a proportional relationship?"),
    visuals: [],
    options: shuffle<Option>([
      { graph: { k }, correct: true },
      { graph: { k: 1, b: 4 }, correct: false, why: m("This line is straight, but it starts at {n} on the y-axis. It misses (0, 0).", { n: 4 }) },
      { graph: { k: -1.5, b: 9 }, correct: false, why: m("This line is straight, but it starts at {n} on the y-axis. It misses (0, 0).", { n: 9 }) },
      { graph: { k: 0, bend: true }, correct: false, why: m("This one starts at (0, 0), but the points curve. They must form a straight line.") },
    ]),
    steps: [m("Check two things: is it straight, and does it pass through (0, 0)?"), m("Only one graph does both."), m("That graph goes through (1, {k}), so its equation is `y = {kx}`.", { k, kx: kx(rat(k * 2, 2)) })],
  };
}

function kFromGraph(): Question {
  const k = pick([2, 3, 4, 5]);
  const wrongAt = (x: number) => m("{n} is the `y` value at `x = {x}`. Look at `x = 1`.", { n: k * x, x });
  return {
    prompt: m("What is the unit rate shown by this graph?"),
    visuals: [{ type: "graph", k }],
    options: choices([
      yes(String(k)),
      no(String(k * 2), wrongAt(2)),
      no(`\`1/${k}\``, m("This is across divided by up. The unit rate is how far up you go for 1 across.")),
      no(String(k * 4), wrongAt(4)),
    ]),
    steps: [m("The unit rate is the `y` value when `x = 1`."), m("The line goes through (1, {k}).", { k }), m("So the unit rate is {k}, `k = {k}`, and the equation is `y = {k}x`.", { k })],
  };
}

function useEquation(): Question {
  const k = pick([1.5, 2.5, 3.5, 4.5]);
  const x = pick([4, 6, 8]);
  const miles = (n: number) => m("{n} miles", { n });
  return {
    prompt: m("A hiker's distance is `y = {k}x`, where `x` is hours and `y` is miles. How far does the hiker go in {x} hours?", { k, x }),
    visuals: [],
    options: choices([
      yes(miles(k * x)),
      no(miles(k + x), m("This adds {k} and {x}. In `y = {k}x`, the {k} multiplies `x`.", { k, x })),
      no(miles(k), m("This is the distance for 1 hour only.")),
      no(miles(k * (x - 1)), m("This is the distance after {n} hours.", { n: x - 1 })),
    ]),
    steps: [m("`x` is the number of hours, so `x = {x}`.", { x }), m("Put it into the equation: `y = {k} × {x}`.", { k, x }), m("`y = {y}`, so the hiker goes {y} miles.", { y: k * x })],
  };
}

/* ---------- Level 3 ---------- */

function oddOneOut(): Question {
  const k = pick([2, 3, 4]);
  const other = k + 1;
  const same = m("Here `k = {k}`, the same as two of the others.", { k });
  return {
    prompt: m("Three of these describe the same relationship. Which one does not match?"),
    visuals: [],
    options: shuffle([
      yes(m("A line through (0, 0) and (2, {y})", { y: other * 2 })),
      no(isY(`${k}x`), same),
      no(m("A table with (3, {a}) and (5, {b})", { a: 3 * k, b: 5 * k }), m("`{a} ÷ 3 = {k}` and `{b} ÷ 5 = {k}`, so `k = {k}` like two of the others.", { a: 3 * k, b: 5 * k, k })),
      no(m("A unit rate of {k}", { k }), same),
    ]),
    steps: [m("Find `k` for each description."), m("The equation, the table and the unit rate all give `k = {k}`.", { k }), m("The line gives `{y} ÷ 2 = {k}`, so it does not match.", { y: other * 2, k: other })],
  };
}

function straightMistake(): Question {
  const b = pick([2, 3, 4]);
  return {
    prompt: m("What is wrong with Leo's reasoning?"),
    visuals: [{ type: "graph", k: 2, b }, { type: "quote", who: "Leo", text: m("The graph is a straight line, so it is proportional.") }],
    options: shuffle([
      yes(m("The line must also pass through (0, 0)")),
      no(m("Nothing. Leo is right"), m("A straight line alone is not enough. This one starts at {b}, not at 0.", { b })),
      no(m("Proportional graphs are never straight"), m("They are always straight. Leo is right about that part.")),
      no(m("The line is too steep"), m("Steepness only shows how large `k` is. Any steepness can be proportional.")),
    ]),
    steps: [m("A proportional graph needs two things: a straight line **and** the origin."), m("When `x = 0`, this line is at `y = {b}`, so it misses (0, 0).", { b }), m("The ratios show it too: `{a} ÷ 1 = {a}`, but `{c} ÷ 2 = {d}`.", { a: 2 + b, c: 4 + b, d: fmt(rat(4 + b, 2)) })],
  };
}

function addingMistake(): Question {
  const a = pick([3, 4, 5]);
  return {
    prompt: m("What mistake did Maya make?"),
    visuals: [table([1, 2, 3], (x) => x + a), { type: "quote", who: "Maya", text: m("I add {a} to `x` every time, so the table is proportional and `k` is {a}.", { a }) }],
    options: shuffle([
      yes(m("She added. `k` must be a number that multiplies `x`")),
      no(m("She should have said `k` is {n}", { n: 1 + a }), m("{n} works for the first row only: `{n} × 2 = {p}`, but the table says {q}.", { n: 1 + a, p: 2 * (1 + a), q: 2 + a })),
      no(m("She made no mistake"), m("Always adding the same number is a pattern, but the ratios are not equal.")),
      no(m("She should have subtracted `x` from `y`"), m("That gives {a} again. It still compares by adding instead of multiplying.", { a })),
    ]),
    steps: [m("Find `y/x` for each row."), m("`{b} ÷ 1 = {b}`, but `{c} ÷ 2 = {d}`. The ratios are different.", { b: 1 + a, c: 2 + a, d: fmt(rat(2 + a, 2)) }), m("The rule is `y = x + {a}`, which is not `y = kx`, so it is not proportional.", { a })],
  };
}

function whichAndWhy(): Question {
  const k = int(4, 8);
  const fee = int(2, 5);
  return {
    prompt: m("Which plan is proportional, and why?"),
    visuals: [],
    options: shuffle([
      yes(m("Gym A: ${k} per visit. 0 visits cost $0, and each visit costs the same", { k })),
      no(m("Gym B: ${f} to join plus ${k} per visit. The cost goes up evenly", { f: fee, k }), m("The cost does go up evenly, but 0 visits still cost ${f}. The graph misses (0, 0).", { f: fee })),
      no(m("Gym C: ${n} a month for any number of visits. The cost stays the same", { n: k * 5 }), m("`y` never changes, so `y/x` gets smaller with every visit. The ratio is not constant.")),
      no(m("Gym D: ${k} for each of the first 5 visits, then ${n} for each one after. More visits cost more", { k, n: k - 2 }), m("The price per visit changes after 5 visits, so the ratio changes too.")),
    ]),
    steps: [m("Look for a constant ratio and a cost of $0 for 0 visits."), m("Gym A costs `y = {k}x`. That is exactly `y = kx`.", { k }), m("The other plans have a starting fee, a fixed price or a changing price.")],
  };
}

function compareRates(): Question {
  const a = pick([3, 4, 5]) * 4;
  const b = a + 2;
  return {
    prompt: m("Printer A and Printer B both print at a steady rate. `x` is minutes and `y` is pages. The table is for Printer B. Which prints faster?"),
    visuals: [{ type: "quote", who: m("Printer A"), text: isY(`${a}x`) }, table([2, 5, 10], (x) => b * x)],
    options: shuffle([
      yes(m("Printer B, because its `k` is {b}", { b })),
      no(m("Printer A, because its equation shows the rate"), m("An equation shows `k` directly, but you can find `k` from the table too. Compare both.")),
      no(m("Printer B, because it printed {n} pages", { n: b * 10 }), m("That total depends on the number of minutes. Compare pages for 1 minute.")),
      no(m("They are the same speed"), m("Find `k` for the table: divide `y` by `x`. It is not the same as Printer A.")),
    ]),
    steps: [m("Printer A: `y = {a}x`, so `k = {a}` pages per minute.", { a }), m("Printer B: `{y} ÷ 2 = {b}` pages per minute.", { y: b * 2, b }), m("{b} is greater than {a}, so Printer B is faster.", { a, b })],
  };
}

export const LEVELS = [
  { name: "Beginner", about: "Find k, fill in a table, match an equation", make: [kFromEquation, kFromTable, missingValue, equationFromTable, story] },
  { name: "Intermediate", about: "Test tables, find k from two values, read graphs", make: [tableYesNo, kFromPair, pickGraph, kFromGraph, useEquation] },
  { name: "Challenge", about: "Compare representations and find mistakes", make: [oddOneOut, straightMistake, addingMistake, whichAndWhy, compareRates] },
];
export const makeLevel = (i: number) => LEVELS[i].make.map((f) => f());
