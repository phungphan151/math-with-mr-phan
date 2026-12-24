/* The math of the Radians simulation. An angle in radians is [top, bottom] times π, in simplest form: 60° is [1, 3].
   No page code here, so Node can test it: require("./math.js"). */
(() => {
  const gcd = (a, b) => (b ? gcd(b, a % b) : a), simple = (n, d) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
  const toPi = (deg) => simple(deg, 180), toDeg = ([n, d]) => n * 180 / d, value = ([n, d]) => n / d * Math.PI;
  const SPECIAL = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330];
  /* An arc of a circle with radius 1 that opens up onto a ruler. The place of the point s along the arc, from the top of the circle.
     open goes from 0 (on the circle) to 1 (flat on the ruler). The length never changes. */
  function unroll(s, open) { const k = 1 - open; return k < 1e-6 ? [s, 0] : [Math.sin(k * s) / k, (1 - Math.cos(k * s)) / k]; }

  /* ---------- Practice: 10 questions. H.pi([top, bottom]) writes a number of π, H.f makes a fraction, H.pic(r, angle, words) draws a sector. ---------- */
  function round(H, random = Math.random) {
    const r = (a, b) => a + Math.floor(random() * (b - a + 1)), pick = (l) => l[r(0, l.length - 1)], mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const choose = (right, wrong) => { const seen = new Set([String(right)]), out = [{ v: right, ok: true }]; for (const [v, m] of wrong) if (out.length < 4 && !seen.has(String(v))) { seen.add(String(v)); out.push({ v, m }); } return mix(out); };
    const out = [], pi = H.pi, SOME = [30, 45, 60, 90, 120, 135, 150, 180, 270], near = (d) => mix(SOME.filter((x) => x !== d)).map((x) => [x, ["mIs", { r: pi(toPi(x)), d: x }]]);
    out.push({ ask: ["qOne"], options: mix([{ k: "oRadius", ok: true }, { k: "oDiameter", m: ["mDiameter"] }, { k: "oDegree", m: ["mDegree"] }]), why: ["xOne"] });
    { const d = pick([30, 45, 60, 120, 135, 150]); out.push({ ask: ["qToRad", { d }], options: choose(pi(toPi(d)), near(d).map(([x, m]) => [pi(toPi(x)), m])), why: ["xToRad"], lines: [`${d} × ${H.f("π", 180)} = ${pi(toPi(d))}`] }); }
    { const d = pick([30, 45, 60, 90, 120, 270]); out.push({ ask: ["qToDeg", { r: pi(toPi(d)) }], options: choose(`${d}°`, near(d).map(([x, m]) => [`${x}°`, m])), why: ["xToDeg"], lines: [`${pi(toPi(d))} × ${H.f(180, "π")} = ${d}°`] }); }
    out.push({ ask: ["qFull"], options: choose("2π", [["π", ["mHalfTurn"]], ["360", ["mDegrees"]], [H.f("π", 2), ["mQuarter"]]]), why: ["xFull"], lines: ["2π ≈ 6.28"] });
    { const d = pick([45, 50, 60, 70]), big = d < 57; out.push({ ask: ["qBigger", { d }], options: mix([{ v: "1 rad", ok: big, m: ["mAbout57"] }, { v: `${d}°`, ok: !big, m: ["mAbout57"] }, { k: "oSame", m: ["mAbout57"] }]), why: ["xAbout57"], lines: [`180° ÷ π ≈ 57.3°`] }); }
    out.push({ ask: ["qFactor"], options: choose(H.f("π", "180"), [[H.f("180", "π"), ["mOther"]], [H.f("360", "π"), ["mOther"]], [H.f("π", "360"), ["mHalfOff"]]]), why: ["xFactor"], lines: [`180 × ${H.f("π", 180)} = π`] });
    { const R = r(3, 9), a = pick([2, 3, 4].filter((x) => x !== R)); out.push({ ask: ["qArc", { r: R, a }], pic: () => H.pic(R, a, `${a} rad`), options: choose(`${R * a} cm`, [[`${R + a} cm`, ["mAdd"]], [`${2 * R}π cm`, ["mWhole"]], [`${R * a / 2} cm`, ["mHalf"]], [`${R} cm`, ["mOneRad"]]]), why: ["xArc", { a }], lines: [`${R} × ${a} = ${R * a} cm`] }); }
    { const [R, d] = pick([[6, 60], [9, 60], [8, 45], [12, 30], [4, 90], [10, 90], [6, 120]]), a = toPi(d), s = simple(R * a[0], a[1]); out.push({ ask: ["qArcPi", { r: R, a: pi(a) }], options: choose(`${pi(s)} cm`, [[`${pi([2 * R, 1])} cm`, ["mWhole"]], [`${R * d} cm`, ["mUseRad"]], [`${pi(simple(s[0], s[1] * 2))} cm`, ["mHalf"]]]), why: ["xArcPi"], lines: [`${R} × ${pi(a)} = ${pi(s)} cm`] }); }
    { const R = r(4, 8), a = r(2, 3), s = R * a; out.push({ ask: ["qAngle", { s, r: R }], options: choose(`${a} rad`, [[`${s * R} rad`, ["mTimes"]], [`${s - R} rad`, ["mSub"]], [`${a}°`, ["mNotDeg"]]]), why: ["xAngle"], lines: [`${s} ÷ ${R} = ${a} rad`] }); }
    { const R = pick([4, 6, 8, 10]), a = pick([2, 3]); out.push({ ask: ["qSector", { r: R, a }], options: choose(`${R * R * a / 2} cm²`, [[`${R * R * a} cm²`, ["mHalfF"]], [`${R * a} cm²`, ["mArcL"]], [`${R * R}π cm²`, ["mCircle"]], [`${R * R * a / 2 + R} cm²`, ["mArcL"]]]), why: ["xSector"], lines: [`${H.f(1, 2)} × ${R} × ${R} × ${a} = ${R * R * a / 2} cm²`] }); }
    for (const o of out) { const l = o.lines; o.lines = l && (() => l); }
    return out;
  }
  const api = { simple, toPi, toDeg, value, SPECIAL, unroll, round };
  if (typeof module !== "undefined") module.exports = api; else window.RadianMath = api;
})();
