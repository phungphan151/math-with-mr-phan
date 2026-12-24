/* The math of the Coordinate Plane simulation. No page code here, so Node can test it: require("./math.js"). */
(() => {
  // 1 to 4, or "x", "y" (on an axis) or "o" (the origin)
  const place = (x, y) => (!x && !y ? "o" : !y ? "x" : !x ? "y" : x > 0 ? (y > 0 ? 1 : 4) : y > 0 ? 2 : 3);
  const ROMAN = ["", "I", "II", "III", "IV"], SIGN = [null, [1, 1], [-1, 1], [-1, -1], [1, -1]];

  /* Practice: 10 questions. H.p(x, y) writes a point, H.plot(x, y, mini, named) draws one, H.move(x, y) says how to walk there. */
  function round(H, random = Math.random) {
    const r = (n) => Math.floor(random() * n), pick = (l) => l[r(l.length)], mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(i + 1); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const choose = (right, wrong) => mix([{ v: right, ok: true }, ...wrong.map(([v, m]) => ({ v, m }))]);
    const { p, n } = H, one = (k) => k * pick([-1, 1]);
    // Two different sizes, so a point and its swap never look the same
    const some = (q) => { const a = 1 + r(5); let b = 1 + r(5); while (b === a) b = 1 + r(5); return q ? [a * SIGN[q][0], b * SIGN[q][1]] : [one(a), one(b)]; };
    const quad = (q) => [1, 2, 3, 4].map((k) => ({ k: "q" + k, ...(k === q ? { ok: true } : { m: ["mQuad", { s: H.signs(k) }] }) })), qs = mix([1, 2, 3, 4]), out = [];
    { const [x, y] = some(qs[0]); out.push({ ask: ["qName"], pic: () => H.plot(x, y), options: choose(p(x, y), [[p(y, x), ["mSwap"]], [p(-x, y), ["mSignX"]], [p(x, -y), ["mSignY"]]]), why: ["xWalk", { m: H.move(x, y), p: p(x, y) }] }); }
    { const [x, y] = some(), x2 = Math.abs(x) === 1 ? 2 : 1; out.push({ ask: ["qX", { p: p(x, y) }], options: choose(n(x), [[n(y), ["mIsY"]], [n(-x), ["mSignX"]], [n(Math.abs(x) + Math.abs(y) + x2 - 1), ["mNoAdd"]]]), why: ["xFirst"] }); }
    { const [x, y] = some(); out.push({ ask: ["qMove", { p: p(x, y) }], options: choose(H.move(x, y), [[H.move(y, x), ["mSwap"]], [H.move(-x, y), ["mSignX"]], [H.move(x, -y), ["mSignY"]]]), why: ["xMove"] }); }
    { const [x, y] = some(); out.push({ ask: ["qPlot", { p: p(x, y) }], options: choose(H.plot(x, y, true), [[H.plot(y, x, true), ["mSwap"]], [H.plot(-x, y, true), ["mSignX"]], [H.plot(x, -y, true), ["mSignY"]]]), why: ["xWalk", { m: H.move(x, y), p: p(x, y) }] }); }
    { const q = qs[1], [x, y] = some(q); out.push({ ask: ["qQuad", { p: p(x, y) }], options: quad(q), why: ["xQuad", { s: H.signs(q), q: ROMAN[q] }] }); }
    { const q = qs[2], [x, y] = some(q); out.push({ ask: ["qQuadPic"], pic: () => H.plot(x, y), options: quad(q), why: ["xCount"] }); }
    { const q = qs[3]; out.push({ ask: ["qSigns", { q: ROMAN[q] }], options: mix([1, 2, 3, 4].map((k) => ({ v: H.signs(k), ...(k === q ? { ok: true } : { m: ["mThat", { q: ROMAN[k] }] }) }))), why: ["xSide"] }); }
    { const a = one(1 + r(5)), b = one(1 + r(5)); out.push({ ask: ["qOnY"], options: choose(p(0, a), [[p(a, 0), ["mOnX"]], [p(b, b), ["mOff"]], [p(-b, b), ["mOff"]]]), why: ["xOnY"] }); }
    { const a = one(1 + r(5)); out.push({ ask: ["qWhere", { p: p(a, 0) }], options: mix([{ k: "onX", ok: true }, { k: "onY", m: ["mAxis"] }, { k: a > 0 ? "q1" : "q2", m: ["mNoQuad"] }, { k: a > 0 ? "q4" : "q3", m: ["mNoQuad"] }]), why: ["xWhere"] }); }
    { const y = one(1 + r(4)), a = 1 + r(3); let b = 1 + r(5); while (b === a) b = 1 + r(5); out.push({ ask: ["qFar", { p: p(-a, y), q: p(b, y) }], pic: () => H.pair(-a, b, y), options: choose(a + b, [[Math.abs(a - b), ["mOther"]], [a + b + 1, ["mSpaces"]], [a + b + 2, ["mSpaces"]]]), why: ["xFar", { a, b, c: a + b }] }); }
    return out;
  }
  const api = { place, ROMAN, SIGN, round };
  if (typeof module !== "undefined") module.exports = api; else window.PlaneMath = api;
})();
