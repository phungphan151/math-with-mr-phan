/* The math of Congruence vs Similarity. No page code here, so Node can test it: require("./math.js"). */
(() => {
  const SHAPES = { tri: [[0, 0], [4, 0], [1, 3]], rect: [[0, 0], [4, 0], [4, 2], [0, 2]], trap: [[0, 0], [4, 0], [3, 2], [1, 2]] };
  // Makes a copy: k multiplies every side, s stretches the width only
  const copy = (pts, k, s = 1) => pts.map(([x, y]) => [x * k * s, y * k]);
  const sides = (pts) => pts.map((p, i) => { const q = pts[(i + 1) % pts.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]); });
  const angles = (pts) => pts.map((p, i) => { const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length], d = Math.abs(Math.atan2(a[1] - p[1], a[0] - p[0]) - Math.atan2(b[1] - p[1], b[0] - p[0])) * 180 / Math.PI; return d > 180 ? 360 - d : d; });
  // "cong", "sim" or "neither", from the real sides and angles
  function verdict(one, two) {
    const a = sides(one), b = sides(two), r = b.map((x, i) => x / a[i]), near = (x, y) => Math.abs(x - y) < 1e-6, A = angles(one), B = angles(two);
    if (!r.every((x) => near(x, r[0])) || !A.every((x, i) => near(x, B[i]))) return "neither";
    return near(r[0], 1) ? "cong" : "sim";
  }

  /* The triangle tests. sides 0, 1, 2 are AB, BC, CA and angles 0, 1, 2 are A, B, C. k: how much bigger the second triangle is. */
  const T = [[0, 0], [6, 0], [2.25, Math.sqrt(16 - 2.25 ** 2)]], RIGHT = [[0, 0], [5, 0], [0, 3.4]], tip = (d) => [d * Math.cos(Math.PI / 5), d * Math.sin(Math.PI / 5)], far = Math.sqrt(16 - 36 * Math.sin(Math.PI / 5) ** 2), mid = 6 * Math.cos(Math.PI / 5);
  const TESTS = {
    SSS: { group: "cong", pts: T, sides: [0, 1, 2], angles: [] },
    SAS: { group: "cong", pts: T, sides: [0, 2], angles: [0] },
    ASA: { group: "cong", pts: T, sides: [0], angles: [0, 1] },
    AAS: { group: "cong", pts: T, sides: [1], angles: [0, 1] },
    HL: { group: "cong", pts: RIGHT, sides: [1, 0], angles: [], right: true },
    AA: { group: "sim", pts: T, sides: [], angles: [0, 1], k: 1.5 },
    SSS2: { group: "sim", pts: T, sides: [0, 1, 2], angles: [], k: 1.5, numbers: true },
    SAS2: { group: "sim", pts: T, sides: [0, 2], angles: [0], k: 1.5, numbers: true },
    SSA: { group: "none", pts: [[0, 0], [6, 0], tip(mid + far)], other: [[0, 0], [6, 0], tip(mid - far)], sides: [0, 1], angles: [0] },
  };

  /* ---------- Practice: 10 questions. H.tri(k, turn, flip), H.rects(w, h, W, H, turn) and H.test(name) draw pictures. ---------- */
  function round(H, random = Math.random) {
    const r = (a, b) => a + Math.floor(random() * (b - a + 1)), pick = (l) => l[r(0, l.length - 1)], mix = (l) => { const x = [...l]; for (let i = x.length - 1; i > 0; i -= 1) { const j = r(0, i); [x[i], x[j]] = [x[j], x[i]]; } return x; };
    const choose = (right, wrong) => { const seen = new Set([String(right)]), out = [{ v: right, ok: true }]; for (const [v, m] of wrong) if (out.length < 4 && !seen.has(String(v))) { seen.add(String(v)); out.push({ v, m }); } return mix(out); };
    const out = [], kinds = (ok, m) => ["cong", "sim", "neither"].map((k) => (k === ok ? { k: "o_" + k, ok: true } : { k: "o_" + k, m: [m[k]] }));
    const cong = () => { const turn = pick([90, 180, 270, 40]), flip = random() < .5; return { ask: ["qPair"], pic: () => H.tri(1, turn, flip), options: kinds("cong", { sim: "mAlsoCong", neither: "mTurnOk" }), why: ["xCong"], lines: ["3 = 3", "4 = 4", "5 = 5"] }; };
    const sim = () => { const turn = pick([0, 90, 180]); return { ask: ["qPair"], pic: () => H.tri(2, turn, false), options: kinds("sim", { cong: "mSize", neither: "mSameRatio" }), why: ["xSim", { k: 2 }], lines: ["3 × 2 = 6", "4 × 2 = 8", "5 × 2 = 10"] }; };
    const none = () => { const [w, h, W, D] = pick([[4, 2, 6, 2], [4, 2, 6, 4], [3, 2, 6, 3], [5, 3, 7, 5]]); return { ask: ["qPair"], pic: () => H.rects(w, h, W, D, 0), options: kinds("neither", { cong: "mSize", sim: "mRatios" }), why: ["xNone"], lines: [`${W} ÷ ${w} = ${+(W / w).toFixed(2)}`, `${D} ÷ ${h} = ${+(D / h).toFixed(2)}`] }; };
    out.push(...mix([cong(), sim(), none()]));
    { const a = r(3, 6), k = r(2, 4), b = a + r(1, 4), x = b * k; out.push({ ask: ["qMissing", { a, b, A: a * k }], options: choose(x, [[b + a * k - a, ["mAdded"]], [b, ["mSameNum"]], [x + k, ["mCheck"]], [x - k, ["mCheck"]]]), why: ["xMissing", { k }], lines: [`${a * k} ÷ ${a} = ${k}`, `${b} × ${k} = ${x}`] }); }
    { const sign = pick(["≅", "~"]); out.push({ ask: ["qSign", { s: sign === "≅" ? '<span class="cs">≅</span>' : sign }], options: mix([{ k: "vCong", ok: sign === "≅", m: ["mSignSim"] }, { k: "vSim", ok: sign === "~", m: ["mSignCong"] }, { k: "oEqualArea", m: [sign === "≅" ? "mSignCong" : "mSignSim"] }]), why: ["xSign"] }); }
    { const a = pick([40, 50, 60, 70]), b = pick([35, 45, 55, 65]), c = 180 - a - b, k = r(2, 3); out.push({ ask: ["qAngle", { a, b, k }], options: choose(`${c}°`, [[`${c * k}°`, ["mAngleK"]], [`${a + b}°`, ["mSum"]], [`${c + 10}°`, ["mSum"]], [`${c - 10}°`, ["mSum"]]]), why: ["xAngle"], lines: [`180° − ${a}° − ${b}° = ${c}°`] }); }
    out.push({ ask: ["qTrue"], options: mix([{ k: "oTrue", ok: true }, { k: "oSimCong", m: ["mSimCong"] }, { k: "oNever", m: ["mNever"] }]), why: ["xTrue"] });
    { const right = pick(["SSS", "SAS", "ASA", "AAS"]), m = { SSS: ["mSSS"], SAS: ["mSAS"], ASA: ["mASA"], AAS: ["mAAS"] }; out.push({ ask: ["qTest"], pic: () => H.test(right), options: choose(right, mix(Object.keys(m).filter((k) => k !== right)).map((k) => [k, m[k]])), why: ["d_" + right] }); }
    { const [w, h, W, D, B] = pick([[2, 3, 6, 9, 8], [3, 4, 6, 8, 7], [2, 5, 4, 10, 7], [4, 5, 12, 15, 13]]), s = (x, y) => `${x} × ${y}`; out.push({ ask: ["qRect", { r: s(w, h) }], options: choose(s(W, D), [[s(W, B), ["mRatios"]], [s(w + 3, h + 3), ["mAdded"]], [s(W, h), ["mOneSide"]]]), why: ["xRect"], lines: [`${W} ÷ ${w} = ${W / w}`, `${D} ÷ ${h} = ${W / w}`] }); }
    { const h = r(4, 6), w = pick([2, 3, 4].filter((x) => x !== h)), k = r(3, 5); out.push({ ask: ["qTree", { h, w, W: w * k }], options: choose(`${h * k} ft`, [[`${h + w * k - w} ft`, ["mAdded"]], [`${w * k} ft`, ["mShadow"]], [`${h * k + h} ft`, ["mCheck"]]]), why: ["xTree", { k }], lines: [`${w * k} ÷ ${w} = ${k}`, `${h} × ${k} = ${h * k} ft`] }); }
    for (const o of out) { const l = o.lines; o.lines = l && (() => l); }
    return out;
  }
  const api = { SHAPES, copy, sides, angles, verdict, TESTS, round };
  if (typeof module !== "undefined") module.exports = api; else window.MatchMath = api;
})();
