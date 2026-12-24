/* The math of the Dilation simulation. Scale factors are fractions, [top, bottom], in simplest form.
   No page code here, so Node can test it: require("./math.js"). */
(() => {
  const val = ([n, d]) => n / d, KS = [[1, 4], [1, 2], [3, 4], [1, 1], [3, 2], [2, 1], [5, 2], [3, 1]];
  // Where a point goes: start at the center c and go k times as far
  const move = ([x, y], k, [a, b] = [0, 0]) => [a + (x - a) * k[0] / k[1], b + (y - b) * k[0] / k[1]].map((v) => v || 0);
  const dist = ([a, b], [c, d]) => Math.hypot(a - c, b - d);
  const area = (p) => Math.abs((p[1][0] - p[0][0]) * (p[2][1] - p[0][1]) - (p[2][0] - p[0][0]) * (p[1][1] - p[0][1])) / 2;

  // True when no corner is very sharp, so the triangle is easy to see
  const wide = (p) => 2 * area(p) >= .4 * Math.max(...[0, 1, 2].map((i) => dist(p[i], p[(i + 1) % 3]))) ** 2;

  // A triangle for "The rule": the numbers stay whole and on a plane from -14 to 14
  function triangle(k, random = Math.random) {
    const [n, d] = k, max = Math.floor(14 * Math.min(1, d / n) / d), r = () => d * (Math.floor(random() * (2 * max + 1)) - max);
    let p;
    do p = [0, 1, 2].map(() => [r(), r()]); while (area(p) < d * d * (max > 3 ? 6 : 3) || !wide(p) || p.some(([x, y]) => !x && !y));
    return p;
  }
  // A task for "Match it": a triangle, a center and a scale factor. Every point stays on the plane and on the grid.
  function task(random = Math.random) {
    const r = (a, b) => a + Math.floor(random() * (b - a + 1));
    for (;;) {
      const k = [[1, 2], [2, 1], [3, 1], [3, 2]][r(0, 3)], c = [r(-9, 9), r(-9, 9)], d = k[1], p = [0, 1, 2].map(() => [c[0] + d * r(-4, 4), c[1] + d * r(-4, 4)]), q = p.map((v) => move(v, k, c));
      if (area(p) >= 5 && area(p) <= 30 && wide(p) && [...p, ...q].every((v) => v.every((x) => Math.abs(x) <= 12)) && p.every((v) => dist(v, c) > 0)) return { k, c, p, q };
    }
  }

  /* ---------- Practice: 10 questions. H.f(top, bottom) makes a fraction and H.pic(p, k, c) draws a dilation. ---------- */
  function round(H, random = Math.random) {
    const r = (a, b) => a + Math.floor(random() * (b - a + 1)), pick = (l) => l[r(0, l.length - 1)], mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const choose = (right, wrong) => { const seen = new Set([String(right)]), out = [{ v: right, ok: true }]; for (const [v, m] of wrong) if (out.length < 4 && !seen.has(String(v))) { seen.add(String(v)); out.push({ v, m }); } return mix(out); };
    const out = [], neg = (x) => String(x).replace("-", "−"), pt = (x, y) => `(${neg(x)}, ${neg(y)})`, f = ([n, d]) => (d === 1 ? n : H.f(n, d)), sg = () => pick([-1, 1]), par = (x) => (x < 0 ? `(${neg(x)})` : x);
    { const k = r(2, 4), x = sg() * r(3, 6), y = sg() * r(1, 2); out.push({ ask: ["qPoint", { p: pt(x, y), k }], options: choose(pt(x * k, y * k), [[pt(x + k, y + k), ["mAdd"]], [pt(x * k, y), ["mOneXY"]], [pt(x, y * k), ["mOneXY"]]]), why: ["xRule", { k }], lines: [`${k} × ${par(x)} = ${neg(x * k)}`, `${k} × ${par(y)} = ${neg(y * k)}`] }); }
    { const k = pick([[1, 2], [1, 3], [1, 4]]), d = k[1], x = sg() * r(2, 4) * d, y = sg() * d; out.push({ ask: ["qPoint", { p: pt(x, y), k: f(k) }], options: choose(pt(x / d, y / d), [[pt(x * d, y * d), ["mBigger", { k: f(k) }]], [pt(x - d, y - d), ["mSub"]], [pt(x / d, y), ["mOneXY"]]]), why: ["xRule", { k: f(k) }], lines: [`${f(k)} × ${par(x)} = ${neg(x / d)}`, `${f(k)} × ${par(y)} = ${neg(y / d)}`] }); }
    { const k = pick([[2, 1], [3, 1], [4, 1], [1, 2], [1, 3]]), [n, d] = k, x = r(2, 4) * d, y = r(5, 6) * d, X = x * n / d, Y = y * n / d; out.push({ ask: ["qFind", { p: pt(x, y), q: pt(X, Y) }], options: choose(f(k), [[f([d, n]), ["mFlip"]], [Math.abs(X - x), ["mSubK"]], [n + d + 3, ["mCheck"]], [n + d + 5, ["mCheck"]]]), why: ["xFind"], lines: [`${H.f(X, x)} = ${f(k)}`, `${H.f(Y, y)} = ${f(k)}`] }); }
    { const k = pick([[1, 2], [2, 3], [3, 4], [3, 2], [5, 2], [5, 4]]), big = k[0] > k[1]; out.push({ ask: ["qSize", { k: f(k) }], options: mix([{ k: "oBig", ok: big, m: ["mLess"] }, { k: "oSmall", ok: !big, m: ["mMore"] }, { k: "oSame", m: ["mOne"] }]), why: [big ? "xBig" : "xSmall", { k: f(k) }] }); }
    out.push({ ask: ["qStay"], options: mix([{ k: "oAngles", ok: true }, { k: "oSides", m: ["mSides"] }, { k: "oArea", m: ["mAreaCh"] }]), why: ["xStay"] });
    { const [p, k] = pick([[[[1, 1], [3, 1], [1, 2]], [2, 1]], [[[-1, 1], [-2, 1], [-1, 2]], [3, 1]], [[[4, 2], [4, -2], [2, 2]], [1, 2]], [[[2, -4], [6, -4], [2, -2]], [1, 2]]]); out.push({ ask: ["qPic"], pic: () => H.pic(p, k, [0, 0]), options: choose(f(k), [[f([k[1], k[0]]), ["mFlip"]], [k[0] === 1 ? H.f(1, 4) : 4, ["mCheck"]], [k[0] === 3 ? 2 : 3, ["mCheck"]]]), why: ["xFind"], lines: [`${pt(...p[0])} → ${pt(...move(p[0], k))}`] }); }
    { const k = r(2, 4), s = r(7, 12); out.push({ ask: ["qPer", { s, k }], options: choose(s * k, [[s * k * k, ["mPer2"]], [s + k, ["mAdd"]], [s, ["mSidesToo"]]]), why: ["xPer", { k }], lines: [`${s} × ${k} = ${s * k}`] }); }
    { const k = r(3, 5), s = r(2, 6); out.push({ ask: ["qArea", { s, k }], options: choose(s * k * k, [[s * k, ["mArea1", { k }]], [s * 2 * k, ["mArea2", { k }]], [s + k * k, ["mAdd"]]]), why: ["xArea", { k }], lines: [`${s} × ${k} × ${k} = ${s * k * k}`] }); }
    { const c = [r(1, 3), r(1, 3)], dx = r(1, 2), dy = dx === 1 ? 2 : r(1, 2), k = 3, x = c[0] + dx, y = c[1] + dy; out.push({ ask: ["qCenter", { c: pt(...c), p: pt(x, y), k }], options: choose(pt(c[0] + dx * k, c[1] + dy * k), [[pt(x * k, y * k), ["mOrigin"]], [pt(dx * k, dy * k), ["mFromC"]], [pt(x + k, y + k), ["mAdd"]]]), why: ["xCenter", { k }], lines: [`${x} − ${c[0]} = ${dx}, ${y} − ${c[1]} = ${dy}`, `${c[0]} + ${k} × ${dx} = ${c[0] + dx * k}`, `${c[1]} + ${k} × ${dy} = ${c[1] + dy * k}`] }); }
    out.push({ ask: ["qSim"], options: mix([{ k: "oSim", ok: true }, { k: "oCong", m: ["mCong"] }, { k: "oNone", m: ["mNone"] }]), why: ["xSim"] });
    for (const o of out) { const l = o.lines; o.lines = l && (() => l); }
    return out;
  }
  const api = { val, KS, move, dist, area, triangle, task, round };
  if (typeof module !== "undefined") module.exports = api; else window.DilationMath = api;
})();
