/* The math of the Scale Drawing simulation. Scale factors are fractions, [top, bottom], in simplest form.
   No page code here, so Node can test it: require("./math.js"). */
(() => {
  const val = ([n, d]) => n / d, size = (k, x) => x * k[0] / k[1];
  // [name, x, y, length, width] of every room on the floor plan, in centimeters
  const ROOMS = [["living", 0, 0, 6, 4], ["bed", 6, 0, 4, 4], ["kitchen", 0, 4, 4, 3], ["bath", 4, 4, 2, 3], ["garage", 6, 4, 4, 3]];
  const SHAPES = { rect: [[0, 0], [4, 0], [4, 2], [0, 2]], tri: [[0, 0], [4, 0], [0, 3]], ell: [[0, 0], [3, 0], [3, 1], [1, 1], [1, 3], [0, 3]] };
  const sides = (pts) => pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); });
  const perimeter = (pts) => sides(pts).reduce((a, b) => a + b, 0);
  const area = (pts) => Math.abs(pts.reduce((a, p, i) => { const q = pts[(i + 1) % pts.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;

  /* A task for "Draw it": copy a rectangle with a scale factor, or draw a real place with a scale. w and h are the right answer. */
  function task(n, random = Math.random) {
    const r = (a, b) => a + Math.floor(random() * (b - a + 1));
    let a, b;
    if (n % 2) {
      const s = r(2, 5), w = r(5, 10);
      return { kind: "real", place: r(0, 3), s, w, h: r(3, Math.min(8, w - 1)) };
    }
    const k = [[2, 1], [3, 1], [1, 2]][r(0, 2)];
    do { a = r(2, 5); b = r(1, 4); if (k[1] === 2) { a *= 2; b *= 2; } } while (a <= b || size(k, a) > 11 || size(k, b) > 8);
    return { kind: "copy", k, a, b, w: size(k, a), h: size(k, b) };
  }
  // Why an answer is wrong: "same" (not resized), "added" (the same amount added to both sides), "wide" or "tall" (one side is wrong), "both"
  function check(q, w, h) {
    if (w === q.w && h === q.h) return "ok";
    if (q.kind === "copy" && w === q.a && h === q.b) return "same";
    if (q.kind === "copy" && q.k[1] === 1 && w === q.a + q.k[0] && h === q.b + q.k[0]) return "added";
    return w === q.w ? "tall" : h === q.h ? "wide" : "both";
  }

  /* ---------- Practice: 10 questions. H makes HTML: H.f(top, bottom), H.pair(a, b, c, d) and H.box(w, h). ---------- */
  function round(H, random = Math.random) {
    const r = (a, b) => a + Math.floor(random() * (b - a + 1)), pick = (l) => l[r(0, l.length - 1)], mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const choose = (right, wrong) => { const seen = new Set([String(right)]), out = [{ v: right, ok: true }]; for (const [v, m] of wrong) if (out.length < 4 && !seen.has(String(v))) { seen.add(String(v)); out.push({ v, m }); } return mix(out); };
    const out = [], u = (x, name) => `${x} ${name}`;
    { const s = r(3, 9), d = r(2, 8); out.push({ ask: ["qReal", { s, d }], options: choose(u(d * s, "ft"), [[u(d + s, "ft"), ["mAdd"]], [u(d, "ft"), ["mSameNum"]], [u(d * s + s, "ft"), ["mCheck"]], [u(d * s - s, "ft"), ["mCheck"]]]), why: ["xReal", { s }], lines: [`${d} × ${s} = ${d * s} ft`] }); }
    { const s = r(3, 9), d = r(3, 9), a = d * s; out.push({ ask: ["qDraw", { s, a }], options: choose(u(d, "cm"), [[u(a * s, "cm"), ["mTimes"]], [u(a - s, "cm"), ["mSub"]], [u(d + 1, "cm"), ["mCheck"]], [u(d - 1, "cm"), ["mCheck"]]]), why: ["xDraw", { s }], lines: [`${a} ÷ ${s} = ${d} cm`] }); }
    { const s = r(3, 9), d = r(3, 8), a = d * s; out.push({ ask: ["qScale", { d, a }], options: choose(`1 cm = ${s} ft`, [[`1 cm = ${a} ft`, ["mOneCm", { d }]], [`1 cm = ${a - d} ft`, ["mSub"]], [`${s} cm = 1 ft`, ["mTurned"]], [`1 cm = ${s + 1} ft`, ["mCheck"]]]), why: ["xScale", { d }], lines: [`${a} ÷ ${d} = ${s}`] }); }
    { const [k, w, h] = pick([[[2, 1], 3, 2], [[2, 1], 4, 3], [[3, 1], 3, 1], [[3, 1], 3, 2], [[1, 2], 6, 4], [[1, 2], 8, 6]]), W = size(k, w), D = size(k, h), show = (n, d) => (d === 1 ? n : H.f(n, d)); out.push({ ask: ["qFactor"], pic: () => H.pair(w, h, W, D), options: choose(show(...k), [[show(k[1], k[0]), ["mFlip"]], [Math.abs(W - w), ["mSub"]], [k[0] + k[1] + 2, ["mCheck"]], [k[0] + k[1] + 4, ["mCheck"]]]), why: ["xFactor"], lines: [`${H.f(W, w)} = ${show(...k)}`] }); }
    { const w = r(3, 6), k = r(2, 4), h = w + r(1, 4), x = h * k; out.push({ ask: ["qMissing", { w, h, W: w * k }], options: choose(u(x, "cm"), [[u(h + w * k - w, "cm"), ["mAdded"]], [u(h, "cm"), ["mSameNum"]], [u(x + k, "cm"), ["mCheck"]], [u(x - k, "cm"), ["mCheck"]]]), why: ["xMissing", { k }], lines: [`${w * k} ÷ ${w} = ${k}`, `${h} × ${k} = ${x} cm`] }); }
    { const k = pick([[1, 2], [2, 3], [3, 4], [3, 2], [5, 2], [5, 4]]), big = k[0] > k[1]; out.push({ ask: ["qBigger", { k: H.f(...k) }], options: mix([{ k: "oBig", ok: big, m: ["mBig"] }, { k: "oSmall", ok: !big, m: ["mSmall"] }, { k: "oSame", m: ["mOne"] }]), why: [big ? "xBig" : "xSmall", { k: H.f(...k) }] }); }
    { const s = pick([10, 20, 30, 50]), d = r(2, 6) + .5; out.push({ ask: ["qMap", { s, d }], options: choose(u(d * s, "mi"), [[u(d + s, "mi"), ["mAdd"]], [u((d - .5) * s, "mi"), ["mHalf"]], [u((d + .5) * s, "mi"), ["mHalf"]]]), why: ["xReal", { s }], lines: [`${d} × ${s} = ${d * s} mi`] }); }
    { const [w, h] = pick([[3, 2], [2, 1], [4, 2], [3, 1]]), k = 2; out.push({ ask: ["qCopy"], pic: () => H.box(w, h, "orig"), options: choose(H.box(w * k, h * k), [[H.box(w + 2, h + 2), ["mAdded"]], [H.box(w * k, h), ["mOneSide"]], [H.box(w, h * k), ["mOneSide"]]]), why: ["xCopy"], lines: [`${w} × 2 = ${w * k}`, `${h} × 2 = ${h * k}`] }); }
    { const k = r(2, 5); out.push({ ask: ["qArea", { k }], options: choose(`× ${k * k}`, [[`× ${k}`, ["mAreaK"]], [`× ${2 * k}`, ["mAreaTwo", { k }]], [`+ ${k}`, ["mTimesNot"]], [`× ${k * k + k}`, ["mCheck"]]]), why: ["xArea", { k }], lines: [`${k} × ${k} = ${k * k}`] }); }
    { const s = r(2, 5), a = r(3, 5), b = a - 1; out.push({ ask: ["qRoom", { s, a, b }], options: choose(u(a * s * b * s, "ft²"), [[u(a * b, "ft²"), ["mCmArea"]], [u(a * b * s, "ft²"), ["mOnce"]], [u(2 * (a + b) * s, "ft²"), ["mPerim"]], [u((a * s + 1) * b * s, "ft²"), ["mCheck"]]]), why: ["xRoom"], lines: [`${a} × ${s} = ${a * s} ft`, `${b} × ${s} = ${b * s} ft`, `${a * s} × ${b * s} = ${a * s * b * s} ft²`] }); }
    for (const o of out) { const l = o.lines; o.lines = l && (() => l); }
    return out;
  }
  const api = { val, size, ROOMS, SHAPES, sides, perimeter, area, task, check, round };
  if (typeof module !== "undefined") module.exports = api; else window.ScaleMath = api;
})();
