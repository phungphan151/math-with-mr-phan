/* The math of the Subtracting Integers simulation: no page code here, so it can be tested alone.
   a − b is the arrow from b (start) to a (end). Right is positive, left is negative. */
(() => {
  const MAX = 8;                                         // the number line goes from −MAX to MAX
  const sub = (a, b) => a - b + 0;                       // + 0 turns −0 into 0
  const dist = (a, b) => Math.abs(a - b);
  const fits = (...all) => all.every((v) => Math.abs(v) <= MAX);

  // "−3", "-3", "+3", " 3 " -> a number. Anything else gives null.
  function parse(text) {
    const s = String(text).replace(/\s/g, "").replace(/[−–—]/g, "-");
    return /^[+-]?\d{1,3}$/.test(s) ? Number(s) + 0 : null;
  }

  // How two points sit around 0: "same" place, one at "zero", on "cross" (different) sides, or on one "side".
  const sides = (a, b) => a === b ? "same" : !a || !b ? "zero" : (a > 0) !== (b > 0) ? "cross" : "side";

  // The goals for making your own subtraction. A difference of −1, 0 or 1 can't have one positive and one negative number.
  const goalsFor = (d) => ["pos", "neg", "zero", ...(Math.abs(d) > 1 ? ["mix"] : [])];
  const goalOf = (a, b) => !a || !b ? "zero" : a > 0 && b > 0 ? "pos" : a < 0 && b < 0 ? "neg" : "mix";

  const tools = (random) => {
    const r = (lo, hi) => lo + Math.floor(random() * (hi - lo + 1));
    const until = (make, ok) => { let v; do v = make(); while (!ok(v)); return v; };
    // Two different points on the line.
    const two = (ok = () => true) => until(() => [r(-MAX, MAX), r(-MAX, MAX)], ([a, b]) => a !== b && ok(a, b));
    // A pair with difference d.
    const pair = (d) => { const b = r(Math.max(-MAX, -MAX - d), Math.min(MAX, MAX - d)); return [b + d, b]; };
    const shuffle = (list) => { for (let i = list.length - 1; i > 0; i -= 1) { const j = r(0, i); [list[i], list[j]] = [list[j], list[i]]; } return list; };
    return { r, until, two, pair, shuffle };
  };

  /* Eight cards: 3 to 5 of them have difference d. Some of the others go the opposite way, a common mistake. */
  function cards(random = Math.random) {
    const { r, until, pair, shuffle } = tools(random);
    const d = until(() => r(-6, 6), (v) => Math.abs(v) > 1), good = r(3, 5), list = [], has = ([a, b]) => list.some((c) => c.a === a && c.b === b);
    const add = (value) => { const [a, b] = until(() => pair(value()), (p) => !has(p)); list.push({ a, b, ok: a - b === d }); };
    for (let i = 0; i < 8; i += 1) add(i < good ? () => d : i < good + 2 ? () => -d : () => until(() => r(-8, 8), (v) => v !== d));
    return { d, list: shuffle(list) };
  }

  /* Find every number that is n away from c. */
  function hunt(random = Math.random) {
    const { r } = tools(random), n = r(2, 6), c = r(n - MAX, MAX - n);
    return { c, n, answer: [c - n, c + n] };
  }

  /* ---------- Practice problems ---------- */
  const TYPES = { 1: ["which", "arrow", "dist", "calc"], 2: ["calc2", "abs", "miss", "same"], 3: ["place", "fix", "ends", "make", "word"] };
  function problem(type, random = Math.random) {
    const { r, until, two, pair, shuffle } = tools(random);
    if (type === "which") {
      const [a, b] = two((x, y) => y && x !== -y);
      return { type, a, b, options: shuffle([[a, b], [b, a], [a, -b], [-b, a]]), answer: `${a},${b}` };
    }
    if (type === "arrow" || type === "dist") { const [a, b] = two((x, y) => dist(x, y) <= 9); return { type, a, b, answer: type === "dist" ? dist(a, b) : sub(a, b) }; }
    // Now and then both numbers are the same, so the difference is 0.
    if (type === "calc" || type === "calc2") { const [a, b] = random() < .1 ? Array(2).fill(r(-MAX, MAX)) : two(); return { type, a, b, answer: sub(a, b) }; }
    if (type === "abs") { const [a, b] = two(); return { type, a, b, answer: dist(a, b) }; }
    if (type === "miss") {
      const [a, b] = two((x, y) => dist(x, y) <= 8), [c, d] = until(() => pair(a - b), (p) => p[0] !== a), gap = r(0, 1);
      return { type, a, b, c, d, gap, move: c - a, answer: [c, d][gap] };
    }
    if (type === "same") {
      const [a, b] = two((x, y) => dist(x, y) <= 8), yes = random() < .5, one = a - b;
      const other = yes ? one : random() < .5 ? -one : until(() => one + r(-2, 2), (v) => v !== one && Math.abs(v) <= 8);
      const [c, d] = until(() => pair(other), (p) => p[0] !== a || p[1] !== b);
      return { type, a, b, c, d, answer: yes ? "yes" : "no" };
    }
    if (type === "place") { const [a, b] = two(); return { type, a, b, d: a - b, answer: a }; }
    if (type === "fix") {
      const [a, b] = two((x, y) => x && y), kind = r(0, 1);          // 0: the student added. 1: the student went the wrong way.
      return { type, a, b, kind, wrong: kind ? b - a : a + b, answer: a - b };
    }
    if (type === "ends") return { type, ...hunt(random) };
    if (type === "make") { const d = until(() => r(-7, 7), Boolean), [a, b] = until(() => pair(d), ([x, y]) => x < 0 || y < 0); return { type, d, a, b }; }
    const ctx = r(0, 1), [a, b] = ctx ? [r(1, MAX), -r(1, MAX)] : two();   // 0: change in temperature. 1: a bird above a fish.
    return { type: "word", ctx, a, b, answer: a - b };
  }

  /* true, or the name of the hint for this wrong answer. v is a list of typed numbers, or a choice. */
  function judge(q, v) {
    const [x, y] = v;
    if (v.some((e) => e === null)) return "hType";
    if (q.type === "which") return x === q.answer || "hWhich";
    if (q.type === "same") return x === q.answer || "hSame";
    if (q.type === "make") return x - y !== q.d ? "hMake" : x < 0 || y < 0 || "hMakeNeg";
    if (q.type === "ends") {
      const [lo, hi] = q.answer;
      return x !== y && [lo, hi].includes(x) && [lo, hi].includes(y) || ([lo, hi].includes(x) || [lo, hi].includes(y) ? "hEnds1" : "hEnds");
    }
    if (x === q.answer) return true;
    if (q.type === "place") return "hPlace";
    if (q.type === "miss") return "hMiss";
    if (q.type === "dist" || q.type === "abs" || q.type === "word" && q.ctx) return x < 0 ? "hNeg" : x === dist(q.a, -q.b) ? "hCross" : "hCount";
    if (q.type === "fix" && x === q.wrong) return q.kind ? "hSign" : "hAdd";
    return x === -q.answer ? "hSign" : x === q.a + q.b ? "hAdd" : "hCalc";
  }

  const api = { MAX, sub, dist, fits, parse, sides, goalsFor, goalOf, cards, hunt, TYPES, problem, judge };
  if (typeof module !== "undefined") module.exports = api; else window.IntegerMath = api;
})();
