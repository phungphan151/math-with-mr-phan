/* Square Root and Cube Root. <body data-power="2"> or "3" says which one this page is.
   The math is in math.js, every word in words.js, the shared parts in js/lesson.js. */
{
const M = window.RootMath, { $, $$, nb, minus } = SimLesson;
const p = +document.body.dataset.power, CUBE = p === 3, MOST = CUBE ? 1000 : 225;
const R = (x) => nb(`${CUBE ? '<span class="ix">3</span>' : ""}√<span class="rad">${x}</span>`), E = (x) => nb(`${x}<sup>${p}</sup>`);
const PERFECT = CUBE ? [1, 8, 27, 64, 125, 216, 343, 512, 729, 1000] : [1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144], OTHER = CUBE ? [10, 20, 50, 100] : [2, 3, 10, 20, 50, 90];
const S = { n: CUBE ? 27 : 36 };
const vocabEx = CUBE ? { Root: `${R(8)} = 2`, Perf: `${E(3)} = 27`, Sign: R(""), Inside: `${R('<b class="a">64</b>')}`, Power: `${E(4)} = 64`, Irr: `${R(10)} = 2.1544…`, Est: `${R(20)} ≈ 2.71` }
  : { Root: `${R(9)} = 3`, Perf: `${E(5)} = 25`, Sign: R(""), Inside: `${R('<b class="a">49</b>')}`, Power: `${E(7)} = 49`, Irr: `${R(2)} = 1.41421…`, Est: `${R(20)} ≈ 4.47` };
const L = SimLesson({
  id: CUBE ? "cube-root" : "square-root", version: "1.0.0", words: window.ROOT_WORDS.pick(p), tabs: ["see", "near"], guide: 4,
  draw: () => { drawBuild(B.at); drawNear(Z.at); }, round: () => M.round(p, R, E), vocab: Object.entries(vocabEx),
});
const { t } = L, size = () => Math.abs(S.n), sign = (x) => (S.n < 0 ? `−${x}` : String(x)), N = () => minus(S.n);
// The last try: the root itself, or the first number that is too big
const last = () => { const k = M.floorRoot(size(), p); return M.perfect(size(), p) ? k : k + 1; };

/* ---------- Build it: a square of tiles or a cube of small cubes ---------- */
function squarePic(k) {
  const n = size(), big = last(), W = 400, c = Math.min(46, 330 / big), used = Math.min(n, k * k), side = c * k, x0 = (W - side) / 2 + 14, H = Math.max(120, c * big + 44), y0 = (H - 34 - side) / 2 + 4;
  let s = "";
  for (let i = 0; i < k * k; i += 1) {
    // Fill the smaller square first, then the new row and column, so the missing tiles are at the edge.
    const inner = (k - 1) ** 2, [x, y] = i < inner ? [i % (k - 1), Math.floor(i / (k - 1))] : i - inner < k ? [k - 1, i - inner] : [i - inner - k, k - 1];
    s += `<rect class="${i < used ? "tile" : "gone"}" x="${(x0 + x * c + 1).toFixed(1)}" y="${(y0 + y * c + 1).toFixed(1)}" width="${(c - 2).toFixed(1)}" height="${(c - 2).toFixed(1)}" rx="${Math.min(5, c / 6).toFixed(1)}"/>`;
  }
  if (k) s += `<path class="dim" d="M${x0 + 2} ${y0 + side + 8}h${side - 4}M${x0 - 8} ${y0 + 2}v${side - 4}"/><text class="lab" x="${x0 + side / 2}" y="${y0 + side + 26}">${k}</text><text class="lab" x="${x0 - 26}" y="${y0 + side / 2}">${k}</text>`;
  return `<svg class="fig" viewBox="0 0 ${W} ${H.toFixed(0)}" role="img" aria-label="${k} × ${k}">${s}</svg>`;
}
function cubePic(k) {
  const n = size(), big = last(), short = k ** 3 > n, W = 400, u = Math.min(64, 170 / big), H = Math.max(130, u * big * 2 + 46);
  // Corner (x, y, z) of the cube, seen from a corner of the room. The front bottom corner stays in place.
  const at = (x, y, z) => [W / 2 + (x - y) * u * .87, H - 32 - (x + y) * u * .5 - z * u].map((v) => v.toFixed(1)).join(" "), poly = (pts, cls) => `<path class="${cls}" d="M${pts.map((q) => at(...q)).join("L")}Z"/>`;
  // A box m long, m wide and h high. x, y and z move it.
  const shape = (m, h, { ghost, x = 0, y = 0, z = 0 } = {}) => {
    const faces = [[[[0, 0, 0], [m, 0, 0], [m, 0, h], [0, 0, h]], "right"], [[[0, 0, 0], [0, m, 0], [0, m, h], [0, 0, h]], "left"], [[[0, 0, h], [m, 0, h], [m, m, h], [0, m, h]], "top"]].map(([f, c]) => [f.map((q) => [q[0] + x, q[1] + y, q[2] + z]), c]);
    if (ghost) return faces.map(([f]) => poly(f, "gone")).join("");
    let d = "";
    const line = (...l) => { d += `M${l.map((q) => at(...q)).join("L")}`; };
    for (let i = 1; i < m; i += 1) { line([i, 0, 0], [i, 0, h], [i, m, h]); line([0, i, 0], [0, i, h], [m, i, h]); }
    for (let i = 1; i < h; i += 1) line([m, 0, i], [0, 0, i], [0, m, i]);
    return faces.map(([f, c]) => poly(f, c)).join("") + (d ? `<path class="line" d="${d}"/>` : "") + faces.map(([f]) => poly(f, m > 1 ? "out" : "line")).join("");
  };
  // Not enough small cubes: fill whole layers first, then start the next layer from the back corner.
  const pile = () => {
    const h = Math.floor(n / (k * k)), spots = [];
    for (let i = 0; i < k * k; i += 1) spots.push([i % k, Math.floor(i / k)]);
    return (h ? shape(k, h) : "") + spots.sort((q, w) => w[0] + w[1] - q[0] - q[1]).slice(0, n % (k * k)).map(([q, w]) => shape(1, 1, { x: q, y: w, z: h })).join("");
  };
  const [x, y] = at(k / 2, 0, 0).split(" ").map(Number), [a, b] = at(0, k / 2, 0).split(" ").map(Number), [c, d] = at(k, 0, k / 2).split(" ").map(Number);
  return `<svg class="fig" viewBox="0 0 ${W} ${H.toFixed(0)}" role="img" aria-label="${k} × ${k} × ${k}">${k ? (short ? pile() + shape(k, k, { ghost: true }) : shape(k, k)) + `<text class="lab" x="${x + 15}" y="${y + 18}">${k}</text><text class="lab" x="${a - 15}" y="${b + 18}">${k}</text><text class="lab" x="${c + 20}" y="${d}">${k}</text>` : ""}</svg>`;
}
const factors = (k) => Array(p).fill(sign(k)).join(" × ");
function drawBuild(k) {
  const n = size(), end = k === last(), value = k ** p, x = R(`<b class="a">${N()}</b>`), fits = value === n, talk = $("#talk");
  $("#pic").innerHTML = CUBE ? cubePic(k || 1) : squarePic(k || 1);
  talk.className = k && end ? (fits ? "ok" : "no") : "";
  talk.innerHTML = !k ? `${t("s0", { x, n: N() })} ${S.n < 0 ? t("sNeg") : t("s0b", { n })}` : fits ? t("sFit", { k: `<b class="d">${k}</b>` }) : value < n ? t("sSmall", { r: `<b class="b">${n - value}</b>` })
    : t("sBig", { r: `<b class="b">${value - n}</b>`, x, a: sign(S.n < 0 ? k : k - 1), b: sign(S.n < 0 ? k - 1 : k) });
  $("#tries").innerHTML = Array.from({ length: k }, (_, i) => i + 1).slice(-5).map((i) => { const v = i ** p; return `<li class="${v === n ? "yes" : v > n ? "over" : ""}"><span>${factors(i)} = ${sign(v)}</span><span>${v === n ? "✓" : v > n ? "↑" : "↓"}</span></li>`; }).join("");
  $("#res").innerHTML = k && end && fits ? `<p class="big">${x} = <b class="d">${sign(k)}</b></p>${CUBE ? "" : `<p class="sub">${t("twoRoots", { k, n })}</p>`}` : "";
  $("#goNear").hidden = !(k && end && !fits);
}
const B = L.player($("#play"), { count: () => last() + 1, draw: drawBuild, time: 1100 });

/* ---------- Estimate: zoom in on the number line ---------- */
function drawNear(i) {
  const n = size(), exact = M.perfect(n, p), level = Math.min(i, 2), h = M.hug(n, p, exact ? 0 : level), root = n ** (1 / p), x = R(N());
  // The line shows one step of the level before: 4 to 5, then tenths from 4 to 5, then hundredths from 4.4 to 4.5.
  const base = level && !exact ? M.hug(n, p, level - 1) : null, from = base ? base.lo : Math.max(0, h.lo - 1), step = 1 / 10 ** level, ticks = base ? 10 : 4, places = exact ? 0 : level, W = 640, X = (v) => 40 + (v - from) / (ticks * step) * (W - 80), Y = 96;
  let s = exact ? "" : `<rect class="zone" x="${X(h.lo)}" y="${Y - 34}" width="${X(h.hi) - X(h.lo)}" height="68" rx="10"/>`;
  s += `<path class="axis" d="M20 ${Y}H${W - 20}"/>`;
  for (let j = 0; j <= ticks; j += 1) {
    const v = from + j * step, key = Math.abs(v - h.lo) < step / 9 || Math.abs(v - h.hi) < step / 9 && !exact;
    s += `<path class="tick${key ? "" : " s"}" d="M${X(v)} ${Y - (key ? 15 : 9)}v${key ? 30 : 18}"/>`;
    if (key || ticks === 4 || j === 0 || j === ticks) s += `<text class="num${key ? "" : " e"}" x="${X(v)}" y="${Y + 48}">${S.n < 0 && v > 0 ? "−" : ""}${v.toFixed(places)}</text>`;
  }
  const dot = Math.min(W - 80, Math.max(80, X(root)));
  s += `<circle class="dot" cx="${X(root)}" cy="${Y}" r="10"/><text class="num r" x="${dot}" y="${Y - 46}">${CUBE ? "∛" : "√"}${N()}</text>`;
  $("#line").innerHTML = `<svg class="fig" viewBox="0 0 ${W} 160" role="img" aria-label="${h.a} – ${h.b}">${s}</svg>`;
  if (exact) { $("#nsteps").innerHTML = SimLesson.steps([{ m: `${x} = <b class="d">${sign(h.a)}</b>`, why: t("nExact") }], 0); return; }
  const say = (v) => (S.n < 0 ? `−${v}` : v);
  const list = [0, 1, 2].map((l) => { const g = M.hug(n, p, l), flip = S.n < 0, one = (v) => E(flip ? `(−${v})` : v); return { t: t("n" + l), m: `${nb(`${one(g.a)} = ${say(g.A)}`)} &nbsp; ${nb(`${one(g.b)} = ${say(g.B)}`)}`, why: t("nBetween", { n: N(), A: say(flip ? g.B : g.A), B: say(flip ? g.A : g.B), a: say(flip ? g.b : g.a), b: say(flip ? g.a : g.b) }) }; });
  list.push({ t: t("n3"), m: `${x} ≈ <b class="d">${say(M.near(n, p, 2))}</b>`, why: t("nIrr", { x }) });
  $("#nsteps").innerHTML = SimLesson.steps(list, i);
}
const Z = L.player($("#zplay"), { count: () => (M.perfect(size(), p) ? 1 : 4), draw: drawNear, time: 2600 });

/* ---------- The number, shared by both tabs ---------- */
const chips = (l) => `<div class="chips">${l.map((n) => `<button data-n="${n}">${minus(n)}</button>`).join("")}</div>`;
$$(".form").forEach((f) => { f.innerHTML = `<div class="enter"><span class="sign">${CUBE ? '<span class="ix">3</span>' : ""}√</span><input type="text" inputmode="${CUBE ? "text" : "numeric"}" maxlength="5" class="a" data-ia="num"></div><p class="msg" role="alert"></p>${f.dataset.near === undefined ? `<p class="group" data-i="picks"></p>${chips(PERFECT)}` : ""}<p class="group" data-i="others"></p>${chips(OTHER)}${CUBE ? `<p class="group" data-i="minus"></p>${chips([-8, -27, -20])}` : ""}`; });
function setNumber(n, from) {
  S.n = n;
  $$(".enter input").forEach((e) => { if (e !== from) e.value = minus(n); e.removeAttribute("aria-invalid"); });
  $$(".msg").forEach((e) => { e.textContent = ""; });
  $$("[data-n]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.n === n));
  B.stop();
  Z.stop();
  B.show(0);
  Z.show(0);
}
$$(".enter input").forEach((e) => {
  e.oninput = () => {
    const s = e.value.trim().replace("−", "-"), n = /^-?\d+$/.test(s) ? +s : NaN;
    if (n && Math.abs(n) <= MOST && (CUBE || n > 0)) return setNumber(n, e);
    const typing = s === "" || s === "-";
    if (!typing) e.setAttribute("aria-invalid", "true");
    e.closest(".form").querySelector(".msg").textContent = typing ? "" : t(!CUBE && n < 0 ? "eNeg" : "eNum");
  };
});
$$("[data-n]").forEach((b) => { b.onclick = () => setNumber(+b.dataset.n); });
$("#goNear").onclick = () => { $("#t-near").click(); Z.show(0); $("#near").scrollIntoView({ block: "nearest" }); };
setNumber(S.n);
L.start();
}
