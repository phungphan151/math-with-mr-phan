import assert from "node:assert/strict";
import { test } from "node:test";
import { fmt, kx, mul, num, parseRat, rat } from "./rational.ts";
import { analyze } from "./table.ts";
import { clipLine, fitBounds } from "./plane.ts";
import { LEVELS, type Question } from "./questions.ts";
import { longDivision, multiplyLines, simplify } from "./work.ts";
import { LANGS, t } from "./i18n.ts";
import { ROWS } from "../i18n/dict.ts";
import { usedStrings } from "../i18n/strings.ts";

const pairs = (...p: [string, string][]) => p.map(([x, y]) => ({ x: parseRat(x)!, y: parseRat(y)! }));

test("numbers are read and written exactly", () => {
  assert.deepEqual(parseRat("2.50"), rat(5, 2));
  assert.deepEqual(parseRat("-3/4"), rat(-3, 4));
  assert.deepEqual(parseRat(".5"), rat(1, 2));
  for (const bad of ["", "-", ".", "1/0", "abc", "1e5", "1/2/3"]) assert.equal(parseRat(bad), null, bad);
  assert.equal(fmt(rat(2, 3)), "2/3");
  assert.equal(fmt(rat(-5, 2)), "−2.5");
  assert.equal(kx(rat(1)), "x");
});

test("tables are judged correctly", () => {
  const kind = (...p: [string, string][]) => analyze(pairs(...p)).kind;
  assert.deepEqual(analyze(pairs(["1", "3"], ["4", "12"], ["7", "21"])), { kind: "proportional", k: rat(3) });
  assert.equal(kind(["0.1", "0.3"], ["0.2", "0.6"], ["0.7", "2.1"]), "proportional");
  assert.equal(kind(["0", "0"], ["2", "5"]), "proportional");
  assert.equal(kind(["0", "4"], ["2", "8"]), "misses-origin");
  assert.equal(kind(["1", "5"], ["2", "7"]), "different");
  assert.equal(kind(["2", "5"], ["2", "6"]), "different");
  assert.equal(kind(["2", "5"], ["2", "5"]), "need-more");
  assert.equal(kind(["0", "0"], ["0", "0"]), "need-more");
  assert.equal(kind(["1", "0"], ["2", "0"]), "zero");
});

test("graph windows hold every point and the origin", () => {
  for (const pts of [[], [{ x: 7, y: 21 }], [{ x: -3, y: 8 }, { x: 0.2, y: -0.4 }], [{ x: -5, y: -10 }]]) {
    const w = fitBounds(pts);
    for (const p of [...pts, { x: 0, y: 0 }]) assert.ok(p.x >= w.x0 && p.x <= w.x1 && p.y >= w.y0 && p.y <= w.y1, JSON.stringify([p, w]));
  }
  assert.deepEqual(clipLine(10, 0, { x0: 0, x1: 5, xs: 1, y0: 0, y1: 20, ys: 4 }), { x1: 0, y1: 0, x2: 2, y2: 20 });
});

const val = (s: string) => { const [a, b] = s.replaceAll("−", "-").split("/").map(Number); return b ? a / b : a; };

test("long division gives the right digits", () => {
  for (let y = 1; y <= 240; y++) {
    for (const x of [1, 2, 3, 4, 7, 8, 12, 25]) {
      const d = longDivision(y, x);
      const whole = d.quotient.filter((q) => q.col < d.point).map((q) => q.digit).join("");
      const rest = d.quotient.filter((q) => q.col >= d.point).map((q) => q.digit).join("");
      const got = Number(`${whole}.${rest || 0}`);
      assert.ok(y / x - got >= -1e-9 && y / x - got < (d.endless ? 0.001 : 1e-9), `${y}/${x} gave ${got}`);
      assert.ok(whole === "0" || !whole.startsWith("0"), `${y}/${x} starts with 0: ${whole}`);
    }
  }
});

test("simplifying and multiplying keep the same value", () => {
  for (const [y, x] of [["12", "4"], ["2.5", "0.5"], ["2/3", "4"], ["-6", "4"], ["6", "-4"], ["0", "5"]]) {
    const a = parseRat(y)!;
    const b = parseRat(x)!;
    const s = simplify(a, b);
    assert.ok(Math.abs(s.Y / s.X - num(a) / num(b)) < 1e-9 && s.X > 0 && Number.isInteger(s.Y) && Number.isInteger(s.X) && s.g > 0, `${y}/${x}`);
  }
  for (const k of ["3", "2.5", "20", "12", "0.25", "2/3", "7"]) {
    for (const x of ["4", "15", "105", "1.5", "0", "3/4", "9"]) {
      const want = num(mul(parseRat(k)!, parseRat(x)!));
      for (const l of multiplyLines(parseRat(k)!, parseRat(x)!)) {
        const prod = (s: string) => s.split(" × ").reduce((a, f) => a * Number(f), 1);
        const got = typeof l === "string" ? l.split(" + ").reduce((a, f) => a + prod(f), 0) : prod(l.top) / prod(l.bottom);
        assert.ok(Math.abs(got - want) < 1e-9, `${k} × ${x}: ${JSON.stringify(l)}`);
      }
    }
  }
});

test("every sentence is translated, with the same math and values", () => {
  const keys = new Set(ROWS.map((r) => r[0]));
  assert.equal(keys.size, ROWS.length, "duplicate rows");
  const skip = new Set(["ABCD", "Fredoka, Nunito, sans-serif", "Denominator is 0", ...LANGS.map((l) => l.name)]);
  const missing = usedStrings(new URL("..", import.meta.url).pathname).filter((s) => !keys.has(s) && !skip.has(s));
  assert.deepEqual(missing, []);
  const marks = (s: string) => [...new Set([...(s.match(/`[^`]*`/g) ?? []), ...(s.match(/\{\w+\}/g) ?? []), `bold ${(s.match(/\*\*/g) ?? []).length}`])].sort();
  for (const [en, ...rest] of ROWS) for (const s of rest) assert.deepEqual(marks(s), marks(en), s);
});

const read = (q: Question, lang: (typeof LANGS)[number]["code"]) => {
  const say = (s: Parameters<typeof t>[0]) => t(s, undefined, lang);
  return {
    options: q.options.flatMap((o) => (o.text ? [say(o.text)] : [])),
    all: [say(q.prompt), ...q.options.flatMap((o) => [say(o.text ?? ""), say(o.why ?? "")]), ...q.steps.map(say), ...q.visuals.flatMap((v) => (v.type === "quote" ? [say(v.who), say(v.text)] : []))].join("\n"),
  };
};

test("every generated question works in every language", () => {
  for (const make of LEVELS.flatMap((l) => l.make)) {
    for (let i = 0; i < 300; i++) {
      const q = make();
      assert.equal(q.options.filter((o) => o.correct).length, 1, make.name);
      assert.ok(q.options.length >= 3 && q.steps.length >= 3, make.name);
      assert.ok(q.options.every((o) => o.correct || o.why), make.name);
      for (const { code } of LANGS) {
        const { options, all } = read(q, code);
        assert.equal(new Set(options).size, options.length, `${make.name} ${code}: ${options}`);
        assert.ok(!/NaN|undefined|Infinity|[{}]|\d\.\d{4}/.test(all), `${make.name} ${code}: ${all}`);
        // Recompute every "a ÷ b = c" and "a × b = c" that students will read.
        for (const [text, a, op, b, c] of all.matchAll(/([\d./]+) ([÷×]) ([\d./]+) = (\d+(?:[./]\d+)?)/g)) {
          const got = op === "÷" ? val(a) / val(b) : val(a) * val(b);
          assert.ok(Math.abs(got - val(c)) < 1e-9, `${make.name} ${code}: ${text}`);
        }
      }
    }
  }
});
