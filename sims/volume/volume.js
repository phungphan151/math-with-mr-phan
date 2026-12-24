/* The Volume simulation. The math is in math.js, the drawings in figure.js and every word in words.js. */
{
const M = window.VolumeMath, WORDS = window.VOLUME_WORDS, F3 = window.VolumeFigure;
const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
const CODES = ["en", "vi", "es", "km", "hmn"];
let LG = "en";
const t = (k, v = {}) => WORDS[k][CODES.indexOf(LG)].replace(/\{(\w+)\}/g, (_, n) => v[n]);
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const calm = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- Sound ---------- */
let soundOn = store("volume-sound") !== "0", rang = false;
const beep = (f, d, wait) => { rang = true; if (soundOn) SimKit.note(f, d, wait); };
const tune = (notes, d = .14, gap = .09) => notes.forEach((f, i) => beep(f, d, i * gap));
document.addEventListener("click", () => { rang = false; }, true);
document.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && !rang && !b.hasAttribute("data-quiet")) tune(b.matches(".tab") ? [587, 740] : [560]); });
function soundText() {
  const b = $("#snd"), s = t(soundOn ? "sndOn" : "sndOff");
  b.innerHTML = SimKit.icon(soundOn ? "soundOn" : "soundOff");
  b.title = s;
  b.setAttribute("aria-label", s);
  b.setAttribute("aria-pressed", soundOn);
}
$("#snd").onclick = () => { soundOn = !soundOn; store("volume-sound", soundOn ? "1" : "0"); soundText(); };

/* ---------- Pieces of math ----------
   a: a length on the base (blue), b: a height (orange), r: the base area B (green), d: the volume V (purple). */
const tint = (c, x) => `<b class="${c}">${x}</b>`, nb = (s) => `<span class="nb">${s}</span>`;
const a_ = (x) => tint("a", x), b_ = (x) => tint("b", x), B_ = (x) => tint("r", x), V_ = (x) => tint("d", x);
const frac = (n, d) => `<span class="frac" role="img" aria-label="${n}/${d}"><span>${n}</span><span>${d}</span></span>`;
const HALF = frac(1, 2), THIRD = frac(1, 3), FOUR = frac(4, 3);
const show = (q) => { const s = M.decimal(q); return s ? M.group(s) : frac(q.n, q.d); };
const exact = (q, pi) => (pi ? (q.n === q.d ? "π" : `${show(q)}π`) : show(q));
// The volume: exact, then rounded when the exact answer has π or a fraction in it
const answer_ = (m) => nb(`${V_("V")} = ${V_(exact(m.V, m.pi))}`) + (m.pi || !M.decimal(m.V) ? ` ${nb(`≈ ${V_(M.round(M.size(m)))}`)}` : "");
const NAMES = { box: { l: "nL", w: "nW", h: "nH" }, cube: { s: "nS" }, tri: { b: "nB", t: "nT", h: "nHP" }, cyl: { r: "nR", h: "nH" }, cone: { r: "nR", h: "nH" }, pyr: { s: "nSB", h: "nH" }, sph: { r: "nR" } };
const tone = (k) => (k === "h" ? "b" : "a");
// Every line of a calculation, for any shape. v holds the measurements.
function work(shape, v) {
  const m = M.measure(shape, v), [x, y] = v.map((n) => a_(M.group(String(n)))), tall = b_(M.group(String(v[v.length - 1]))), B = B_("B"), V = V_("V"), H = b_("h"), b = B_(exact(m.B, m.pi)), r2 = B_("πr²");
  const eq = (...s) => nb(s.join(" ")), base = {
    box: [eq(B, "=", a_("l"), "×", a_("w"), "="), eq(x, "×", y), eq("=", b)], tri: [eq(B, "=", HALF, "×", a_("b"), "×", a_("t"), "="), eq(HALF, "×", x, "×", y), eq("=", b)],
    cube: [eq(B, "=", a_("s"), "×", a_("s"), "="), eq(x, "×", x), eq("=", b)], pyr: [eq(B, "=", a_("s"), "×", a_("s"), "="), eq(x, "×", x), eq("=", b)],
  }[shape] || [eq(B, "=", r2, "="), eq("π", "×", `${x}²`), eq("=", b)];
  const formula = {
    box: [eq(V, "=", B, "×", H), eq("=", a_("l"), "×", a_("w"), "×", H)], cube: [eq(V, "=", B, "×", a_("s")), eq("=", a_("s³"))], tri: [eq(V, "=", B, "×", H), eq("=", HALF, "×", a_("b"), "×", a_("t"), "×", H)],
    cyl: [eq(V, "=", B, "×", H), eq("=", `${r2}${H}`)], cone: [eq(V, "=", THIRD, "×", B, "×", H), eq("=", `${THIRD}${r2}${H}`)], pyr: [eq(V, "=", THIRD, "×", B, "×", H), eq("=", `${THIRD}${B_("s²")}${H}`)], sph: [eq(V, "=", `${FOUR}π${a_("r³")}`)],
  }[shape];
  const put = { box: [b, "×", tall], tri: [b, "×", tall], cube: [b, "×", x], cyl: [b, "×", tall], cone: [THIRD, "×", b, "×", tall], pyr: [THIRD, "×", b, "×", tall], sph: [FOUR, "×", "π", "×", m.cube && a_(show(m.cube))] }[shape];
  return { m, formula: formula.join(" "), base: base.join(" "), cubed: m.cube && [eq(`${a_("r³")} =`, x, "×", x), eq("×", x), eq("=", a_(show(m.cube)))].join(" "), sub: `${eq(V, "=", ...put.slice(0, -2))} ${eq(...put.slice(-2))}`, ans: `${answer_(m)} ${nb(t("cu"))}` };
}
const stepHTML = (s, i, cls = "") => `<li class="${cls}"><span class="t">${s.t}</span>${s.m ? `<span class="m">${s.m}</span>` : ""}${s.why ? `<span class="why">${s.why}</span>` : ""}</li>`;
// A button that has just reached its limit can't keep the focus, so its neighbor takes it.
const keepFocus = (box, button) => { if (button.disabled) box.querySelector("button:enabled")?.focus(); };
const plain = (shape, v) => `${t(shape)}: ${M.SHAPES[shape].dims.map((k, i) => `${t(NAMES[shape][k])} ${v[i]}`).join(", ")}`;

/* ---------- The shape, shared by "See it" and "Find the volume" ---------- */
const S = { shape: "box", step: 0, playing: false, v: Object.fromEntries(M.KEYS.map((k) => [k, [...M.SHAPES[k].start]])) };
const ICONS = { box: [3, 2, 1.8], cube: [2], tri: [3, 2.4, 2.6], cyl: [1.3, 2.4], cone: [1.4, 2.6], pyr: [2.8, 2.4], sph: [2] };
$$(".picks").forEach((box) => {
  box.innerHTML = M.KEYS.map((k) => `<button data-shape="${k}">${F3.picture(k, ICONS[k], { W: 96, H: 72, mini: true })}<span></span></button>`).join("");
  box.querySelectorAll("button").forEach((b) => { b.onclick = () => setShape(b.dataset.shape); });
});
function drawPicks() {
  $$(".picks button").forEach((b) => { b.lastChild.textContent = t(b.dataset.shape); b.setAttribute("aria-pressed", b.dataset.shape === S.shape); });
}
function setShape(k) {
  stopPlay();
  Object.assign(S, { shape: k, step: 0 });
  F.at = 0;
  stage.step = 0;
  Object.assign(stage.view, F3.VIEW);
  Object.assign(F.view, F3.VIEW);
  stage.set(k, S.v[k]);
  drawPicks();
  drawSizes();
  drawSee();
  drawGiven();
  drawFind();
}

/* ---------- See it ---------- */
const last = () => M.SHAPES[S.shape].steps - 1, now = () => S.v[S.shape];
const stage = new F3.VolumeStage($("#stage"), {
  land: (n) => (M.SHAPES[S.shape].pour ? beep(300 + 60 * S.step, .3) : beep(392 * 2 ** (Math.min(n, 8) / 12), .08)),
  words: {
    alt: () => plain(S.shape, now()),
    labels: () => { const L = Object.fromEntries(M.SHAPES[S.shape].dims.map((k, i) => [k, `${k} = ${now()[i]}`])); return S.shape === "sph" ? { ...L, h: `2r = ${2 * now()[0]}` } : L; },
  },
});
function drawSizes() {
  const { dims, min, max } = M.SHAPES[S.shape];
  $("#sizes").innerHTML = dims.map((k, i) => { const x = t(NAMES[S.shape][k]); return `<div class="stepbox ${tone(k)}"><span class="name">${x} ${k}</span><button type="button" data-quiet aria-label="${t("less", { x })}">${SimKit.icon("down")}</button><span class="num">${now()[i]}</span><button type="button" data-quiet aria-label="${t("more", { x })}">${SimKit.icon("up")}</button></div>`; }).join("");
  $$("#sizes .stepbox").forEach((box, i) => {
    const [less, more] = box.querySelectorAll("button"), k = S.shape;
    const update = () => { box.querySelector(".num").textContent = S.v[k][i]; less.disabled = S.v[k][i] <= min[i]; more.disabled = S.v[k][i] >= max[i]; };
    [less, more].forEach((b, j) => {
      b.onclick = () => {
        if (S.playing) stopPlay();
        S.v[k][i] += j ? 1 : -1;
        beep(330 * 2 ** (S.v[k][i] / 12), .07);
        update();
        stage.set(k, S.v[k]);
        drawSee();
        keepFocus(box, b);
      };
    });
    update();
  });
}
function seeSteps() {
  const { shape } = S, v = now(), w = work(shape, v), [x, y, z] = v, h = shape === "cube" ? x : z, full = `${w.sub}<br>${w.ans}`;
  if (shape === "box" || shape === "cube") return [
    { t: t("s0"), why: t("w0") },
    { t: t("sRow"), m: nb(`${a_(x)} ${t("cubes")}`), why: t("wRow", { n: a_(x) }) },
    { t: t("sLay"), m: w.base, why: t("wLay", { n: a_(shape === "cube" ? x : y) }) },
    { t: t("sStack"), m: full, why: t("wStack", { h: shape === "cube" ? a_(h) : b_(h) }) }];
  if (shape === "tri") return [
    { t: t("s0"), why: `${t("w0")} ${t("wTwoH", { t: a_("t"), h: b_("h") })}` },
    { t: t("sBase"), m: w.base, why: t("wBaseT", { b: a_(x), t: a_(y) }) },
    { t: t("sOne"), m: nb(`${B_("B")} = ${B_(exact(w.m.B))}`), why: t("wOne") },
    { t: t("sStack"), m: full, why: t("wStack", { h: b_(z) }) }];
  if (shape === "cyl") return [
    { t: t("s0"), why: t("w0") },
    { t: t("sBase"), m: w.base, why: t("wBaseC") },
    { t: t("sOne"), m: nb(`${B_("B")} = ${B_(exact(w.m.B, true))} ≈ ${B_(M.round(M.val(w.m.B) * Math.PI))}`), why: t("wOne") },
    { t: t("sStack"), m: full, why: t("wStack", { h: b_(y) }) }];
  if (shape === "sph") return [
    { t: t("sSame"), why: t("wSph0") },
    { t: t("sSph1"), m: V_(frac(2, 3)), why: t("wSph1") },
    { t: t("sSph2"), m: `${nb(`${V_("V")} = ${frac(2, 3)} × ${B_("πr²")} × ${b_("2r")}`)} ${nb(`= ${FOUR}π${a_("r³")}`)}<br>${w.ans}`, why: t("wSph2") }];
  const c = shape === "cone";
  return [
    { t: t("sSame"), why: t(c ? "wCone0" : "wPyr0") },
    { t: t("sP1"), m: V_(THIRD), why: t("wP1") },
    { t: t("sP2"), m: V_(frac(2, 3)), why: t("wP2") },
    { t: t("sP3"), m: full, why: t(c ? "wCone3" : "wPyr3") }];
}
function drawSee() {
  const { step } = S, w = work(S.shape, now()), LAST = last(), words = seeSteps();
  $("#eq").innerHTML = w.formula;
  $("#eq2").innerHTML = `<span>${w.sub} ${w.ans.replace(`${V_("V")} `, "")}</span>`;
  // Only the current step is open, so the list stays short.
  const html = words.map((s, i) => stepHTML(i === step ? s : { t: s.t }, i, i === step ? `now${i === LAST ? " last" : ""}` : i > step ? "wait" : "past")).join("");
  if ($("#list").innerHTML !== html) $("#list").innerHTML = html;
  $("#honest").hidden = !M.SHAPES[S.shape].pour || step !== LAST;
  $("#cap").innerHTML = `${step + 1}/${LAST + 1} · ${words[step].t}`;                  // on phones, the steps are further down
  $("#prev").disabled = step === 0;
  $("#next").disabled = step === LAST;
  const mode = S.playing ? "pause" : step === LAST ? "replay" : "play";
  $("#play").innerHTML = SimKit.icon(mode) + t(mode);
}
let timer;
function stopPlay() { clearTimeout(timer); S.playing = false; }
function goStep(n) {
  S.step = n;
  const wait = stage.show(n);
  if (n === last()) [523, 659, 784].forEach((f, i) => beep(f, .16, wait / 1000 + i * .09));
  drawSee();
  return wait;
}
function run(n) { const wait = goStep(n); timer = setTimeout(() => { if (n < last()) run(n + 1); else { stopPlay(); drawSee(); } }, wait + (n < last() ? 1500 : 0)); }
$("#play").onclick = () => {
  if (S.playing) { stopPlay(); stage.show(S.step, true); return drawSee(); }
  if (S.step === last()) { S.step = 0; stage.show(0, true); }
  S.playing = true;
  $("#stage").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
  run(S.step + 1);
};
$("#prev").onclick = () => { stopPlay(); goStep(Math.max(0, S.step - 1)); keepFocus($("#see .player"), $("#prev")); };
$("#next").onclick = () => { stopPlay(); goStep(Math.min(last(), S.step + 1)); keepFocus($("#see .player"), $("#next")); };
$("#home").onclick = () => { Object.assign(stage.view, F3.VIEW); if (stage.p === 1) stage.draw(); };
window.addEventListener("resize", () => { if (!$("#see").hidden && !S.playing) stage.draw(); });

/* ---------- Find the volume ---------- */
const F = { at: 0, view: { ...F3.VIEW }, v: Object.fromEntries(M.KEYS.map((k) => [k, M.SHAPES[k].start.map(String)])) }, END = 3;
function drawGiven() {
  const { shape } = S;
  $("#given").innerHTML = M.SHAPES[shape].dims.map((k, i) => `<label class="${tone(k)}"><span class="name">${t(NAMES[shape][k])}</span><span class="lab">${k} =</span><input type="text" inputmode="decimal" maxlength="7" autocomplete="off" value="${F.v[shape][i].replace(/[&<>"]/g, "")}" aria-describedby="fmsg"></label>`).join("");
  $$("#given input").forEach((e, i) => { e.onfocus = () => e.select(); e.oninput = () => { F.v[shape][i] = e.value; F.at = 0; drawFind(); }; });
}
function findSteps(shape, v) {
  const w = work(shape, v), sph = shape === "sph", pointed = shape === "cone" || shape === "pyr";
  return [
    { t: t("f1"), m: w.formula, why: t(sph ? "f1s" : pointed ? "f1p" : "f1a") },
    sph ? { t: t("f2s"), m: w.cubed, why: t("f2sw") } : { t: t("f2"), m: w.base, why: t({ box: "fBrect", cube: "fBsq", pyr: "fBsq", tri: "fBtri" }[shape] || "fBcir") },
    { t: t("f3"), m: w.sub },
    { t: t("f4"), m: w.ans, why: `${t("f4w")}${w.m.pi ? ` ${t("f4pi", { x: nb(M.round(M.val(w.m.V) * 3.14)) })}` : ""}` }];
}
function drawShape() {
  const { shape } = S, { dims, start } = M.SHAPES[shape], v = F.v[shape].map(M.parse), ok = v.every((x) => typeof x === "number");
  $("#tri").classList.toggle("off", !ok);
  $("#tri").innerHTML = F3.picture(shape, ok ? v : start, { view: F.view, alt: ok ? plain(shape, v) : t(shape), labels: Object.fromEntries(dims.map((k, i) => [k, `${k} = ${typeof v[i] === "number" ? v[i] : "…"}`])) });
}
F3.turnable($("#tri"), F.view, drawShape);
$("#fhome").onclick = () => { Object.assign(F.view, F3.VIEW); drawShape(); };
function drawFind() {
  const { shape } = S, v = F.v[shape].map(M.parse), wrong = v.find((x) => typeof x === "string"), ok = v.every((x) => typeof x === "number");
  $$("#given input").forEach((e, i) => e.setAttribute("aria-invalid", typeof v[i] === "string"));
  const msg = wrong ? t(wrong, { m: M.LIMIT }) : "";
  if ($("#fmsg").textContent !== msg) $("#fmsg").textContent = msg;
  drawShape();
  $("#flist").innerHTML = ok ? findSteps(shape, v).slice(0, F.at + 1).map((s, i) => stepHTML(s, i, i === END ? "last" : i === F.at ? "now" : "")).join("") : msg ? "" : `<li>${t("eEmpty")}</li>`;
  $("#fprev").disabled = !ok || F.at === 0;
  $("#fnext").disabled = $("#fall").disabled = !ok || F.at === END;
}
function findGo(n, button) {
  F.at = Math.max(0, Math.min(END, n));
  if (F.at === END) tune([523, 659, 784]); else beep(440 + F.at * 60, .1);
  drawFind();
  keepFocus($("#find .player"), button);
  $("#flist").lastElementChild.scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
}
$("#fprev").onclick = (e) => findGo(F.at - 1, e.currentTarget);
$("#fnext").onclick = (e) => findGo(F.at + 1, e.currentTarget);
$("#fall").onclick = (e) => findGo(END, e.currentTarget);

/* ---------- Practice ---------- */
let P;
const ROUND = M.TYPES.length;
function newRound() { P = { n: 0, marks: [] }; nextQuestion(); }
function nextQuestion() { P.n += 1; P.chosen = null; if (P.n <= ROUND) P.q = M.problem(M.TYPES[P.n - 1]); drawPractice(); }
function questionText({ type, shape, u, B, h, V }) {
  const cone = shape === "cone";
  return t({ unit: "qUnit", layers: "qLayers", box: "qBox", cube: "qCube", tri: "qTri", cyl: "qCyl", cylD: "qCylD", pour: cone ? "qPourC" : "qPourP", point: cone ? "qCone" : "qPyr", sph: "qSph" }[type], { u, b: B, h, v: V });
}
function picture({ type, shape, v, d }) {
  if (type === "unit") return "";
  if (type === "pour") return F3.pair(shape, `${t(shape === "cone" ? "cyl" : "vPrism")}, ${t(shape)}`);
  if (type === "layers") return F3.picture(shape, v, { H: 190, fillCubes: true, alt: plain(shape, v) });
  const labels = Object.fromEntries(M.SHAPES[shape].dims.map((k, i) => [k, `${k} = ${v[i]}`]));
  if (type === "cylD") { delete labels.r; labels.d = `d = ${d}`; }
  return F3.picture(shape, v, { labels, alt: type === "cylD" ? `${t(shape)}: ${t("vDiameter")} ${d}, ${t("nH")} ${v[1]}` : plain(shape, v) });
}
function optionText({ type, pi }, o) {
  if (typeof o.v === "string") return o.v;
  return type === "box" ? `${show(o.v)} ${t(o.sq ? "su" : "cu")}` : exact(o.v, pi);
}
// Why this wrong choice is wrong
function mistake({ type, shape, u, B, h, n, x }, o) {
  const cone = shape === "cone", k = {
    sq: type === "unit" ? "mSqU" : "mSq", len: "mLen", add: type === "layers" ? "mAddL" : "mAdd", one: "mOne", less: "mLess", base: "mBase", x3: "mX3", face: "mFace", surf: "mSurf", nohalf: "mHalfT",
    x2: "mX2", nosq: "mNosq", diam: "mDiam", all: "mAll", half: "mHalf", triple: "mTriple", no3: cone ? "mNo3C" : "mNo3P", sqr: "mSqr", four: "mFour" }[o.why];
  return t(k, { u, b: B, h, n, x });
}
// Why the right answer is right: a sentence, then the math
function reason(q) {
  const { type, shape, v, u, V, d } = q, w = work(shape, v), lines = [w.formula, w.base, w.sub, w.ans];
  switch (type) {
    case "unit": return [t("xUnit", { u }), []];
    case "layers": return [t("xLayers"), [nb(`${B_(q.B)} × ${b_(q.h)} = ${V_(q.B * q.h)}`)]];
    case "box": return [t("xBox"), lines];
    case "cube": return [t("xCube"), [w.formula, nb(`${V_("V")} = ${[1, 2, 3].map(() => a_(v[0])).join(" × ")}`), w.ans]];
    case "tri": return [t("xTri"), lines];
    case "cyl": return [t("xCyl"), lines];
    case "cylD": return [t("xCylD"), [nb(`${a_("r")} = ${a_(d)} ÷ 2 = ${a_(v[0])}`), ...lines.slice(1)]];
    case "pour": return [t(shape === "cone" ? "xPourC" : "xPourP"), [nb(`${V} ÷ 3 = ${V_(V / 3)}`)]];
    case "point": return [t("f1p"), lines];
    default: return [`${t("f1s")} ${t("f2sw")}`, [w.formula, w.cubed, w.sub, w.ans]];
  }
}
function drawPractice() {
  if (!P) return;
  const right = P.marks.filter(Boolean).length, { q, n, chosen } = P, over = chosen !== null;
  if (n > ROUND) return drawScore(right);
  $("#pcard").dataset.n = n;
  $("#pcard").innerHTML = `<div class="topline"><span>${t("qn", { n, m: ROUND })}</span><span>${t("right", { n: right })}</span></div>
<div class="dots" aria-hidden="true">${P.marks.concat(Array(ROUND - P.marks.length).fill(null)).map((m, i) => `<i class="${m === null ? (i === n - 1 ? "at" : "") : m ? "y" : "n"}"></i>`).join("")}</div>
<h2 id="ask" tabindex="-1">${questionText(q)}</h2><div class="tri">${picture(q)}</div>
<div id="ans">${q.options.map((o, i) => `<button class="opt${over && o.ok ? " good" : over && i === chosen ? " bad" : ""}"${over ? " disabled" : ""}>${over && o.ok ? "✓ " : over && i === chosen ? "✗ " : ""}${optionText(q, o)}</button>`).join("")}</div><div id="fb" aria-live="polite"></div>`;
  $$("#ans button").forEach((b, i) => { b.onclick = () => answer(i); });
  if (over) drawReason();
}
function drawReason() {
  const { q, chosen, n } = P, o = q.options[chosen], [why, lines] = reason(q);
  $("#fb").innerHTML = `<div class="note ${o.ok ? "ok" : "no"}"><b>${t(o.ok ? "yay" : "notYet")}</b>${o.ok ? "" : ` ${mistake(q, o)}`}</div>
<div class="note"><b>${t("because")}</b> ${why}${lines.map((l) => `<span class="m">${l}</span>`).join("")}</div><div class="row"><button class="primary" id="go">${t(n === ROUND ? "finish" : "nextQ")}</button></div>`;
  $("#go").onclick = () => { nextQuestion(); if (P.n <= ROUND) { $("#ask").focus({ preventScroll: true }); $("#pcard").scrollIntoView({ block: "nearest" }); } else $("#again").focus({ preventScroll: true }); };
}
function answer(i) {
  const won = !!P.q.options[i].ok;
  P.chosen = i;
  P.marks.push(won);
  drawPractice();
  if (won) { tune([523, 659, 784, 1047]); confetti($("#ans .good")); } else tune([330, 262], .18, .14);
  $("#go").focus({ preventScroll: true });
  $("#fb").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
}
function drawScore(right) {
  const stars = right >= 9 ? 3 : right >= 7 ? 2 : right >= 4 ? 1 : 0, first = $("#pcard").dataset.n !== "score";
  $("#pcard").dataset.n = "score";
  $("#pcard").innerHTML = `<div class="score"><h2>${t("done")}</h2><div class="stars" aria-hidden="true">${[1, 2, 3].map((i) => `<svg viewBox="0 0 24 24" class="${i <= stars ? "on" : ""}"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>`).join("")}</div><p class="say" role="status">${t("doneN", { n: tint("r", right), m: ROUND })}</p><button class="primary" id="again">${t("again")}</button></div>`;
  $("#again").onclick = () => { newRound(); $("#ask").focus({ preventScroll: true }); };
  if (first) { tune([523, 659, 784, 1047, 1319], .2, .12); if (stars) confetti($(".stars")); }
}
function confetti(from) {
  if (calm.matches || !from) return;
  const { left, top, width } = from.getBoundingClientRect();
  for (let i = 0; i < 26; i += 1) {
    const bit = document.createElement("i");
    bit.className = "bit";
    bit.style.cssText = `left:${left + width / 2}px;top:${top}px;background:${["#3b82f6", "#ffc93c", "#22b573", "#ec4899"][i % 4]};--x:${Math.random() * 360 - 180}px;--y:${Math.random() * -220 + 40}px;--r:${Math.random() * 720}deg`;
    bit.onanimationend = () => bit.remove();
    document.body.append(bit);
  }
}

/* ---------- Vocabulary. The English word stays next to the translation, since classes and tests use it. ---------- */
const TERMS = ["volume", "unit", "base", "barea", "height", "layer", "face", "edge", "vertex", "prism", "cube", "cylinder", "cone", "pyramid", "sphere", "radius", "diameter", "pi"];
function drawVocab() {
  const key = (k) => k[0].toUpperCase() + k.slice(1);
  const term = (k) => { const en = WORDS[k][0], x = t(k), say = en.replace(" (π)", ""); return `<h3 class="vterm"><span>${x}${x === en ? "" : ` <small lang="en">${en}</small>`}</span>${SimKit.sayButton(say, t("hear", { w: say }))}</h3>`; };
  $("#vocab").innerHTML = `<div class="card"><h2>${t("vocab")}</h2><div class="words">${TERMS.map((k) => `<div>${term("v" + key(k))}<p>${t("d" + key(k))}</p><div class="ex">${F3.vocabPicture(k)}</div></div>`).join("")}</div></div>`;
}

/* ---------- Tabs, guide, language ---------- */
const TABS = ["see", "find", "prac", "vocab"];
function openTab(name) {
  TABS.forEach((s) => { $("#" + s).hidden = s !== name; $("#t-" + s).setAttribute("aria-selected", s === name); });
  if (name !== "see" && S.playing) { stopPlay(); stage.show(S.step, true); drawSee(); }
  if (name === "see") stage.draw();                   // a hidden picture has no width, so draw it now that it shows
  if (name === "prac" && !P) newRound();
}
$$(".tab").forEach((b) => b.onclick = () => openTab(b.dataset.t));
$("#guide").onclick = () => $("#gd").showModal();
$("#gx").onclick = () => $("#gd").close();
$("#gd").onclick = (e) => { if (e.target === $("#gd")) $("#gd").close(); };
function setLang(l) {
  LG = CODES.includes(l) ? l : "en";
  document.documentElement.lang = LG;
  $("#lang").value = LG;
  store("volume-lang", LG);
  $$("[data-i]").forEach((e) => { e.innerHTML = t(e.dataset.i); });
  $$("[data-ia]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.ia)));
  $("#gl").innerHTML = [1, 2, 3, 4, 5].map((n) => `<li>${t("g" + n)}</li>`).join("");
  soundText();
  drawPicks();
  drawSizes();
  drawSee();
  stage.draw();
  drawGiven();
  drawFind();
  drawPractice();
  drawVocab();
}
$("#lang").onchange = (e) => setLang(e.target.value);
stage.set(S.shape, now());
setLang(store("volume-lang") || "en");
}
