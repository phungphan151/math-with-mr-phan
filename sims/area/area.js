/* The Area simulation. The math is in math.js, the pictures in figure.js and every word in words.js. */
{
const M = window.AreaMath, WORDS = window.AREA_WORDS;
const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
const CODES = ["en", "vi", "es", "km", "hmn"];
let LG = "en";
const t = (k, v = {}) => WORDS[k][CODES.indexOf(LG)].replace(/\{(\w+)\}/g, (_, n) => v[n]);
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const calm = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- Sound ---------- */
let soundOn = store("area-sound") !== "0", rang = false;
const beep = (f, d, wait) => { rang = true; SimKit.note(f, d, wait, soundOn); };
const tune = (notes, d = .14, gap = .09) => notes.forEach((f, i) => beep(f, d, i * gap));
document.addEventListener("click", () => { rang = false; }, true);
document.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && !rang && !b.matches("[data-quiet]")) tune(b.matches(".tab") ? [587, 740] : [560]); });
function soundText() {
  const b = $("#snd"), s = t(soundOn ? "sndOn" : "sndOff");
  b.innerHTML = SimKit.icon(soundOn ? "soundOn" : "soundOff");
  b.title = s;
  b.setAttribute("aria-label", s);
  b.setAttribute("aria-pressed", soundOn);
}
$("#snd").onclick = () => { soundOn = !soundOn; store("area-sound", soundOn ? "1" : "0"); soundText(); };

/* ---------- Pieces of math ---------- */
const tint = (c, x) => `<b class="${c}">${x}</b>`, nb = (s) => `<span class="nb">${s}</span>`;
const B = (x) => tint("a", x), H = (x) => tint("r", x), O = (x) => tint("b", x), A = (x) => tint("d", x);      // base, height or radius, other side or angle, area
const frac = (n, d) => `<span class="fr"><span>${n}</span><i>/</i><span>${d}</span></span>`, HALF = frac(1, 2);
const root = (x) => `<span class="root" role="img" aria-label="√${x}">√<span>${x}</span></span>`;
const K3 = frac(root(3), 2);
const units = (x) => t(x === "1" ? "su1" : "su", { n: A(x) });
const stepHTML = (s, cls = "") => `<li class="${cls}"><span class="t">${s.t}</span>${s.m ? `<span class="m">${s.m}</span>` : ""}${s.why ? `<span class="why">${s.why}</span>` : ""}</li>`;
// A button that has just reached its limit can't keep the focus, so its neighbor takes it.
const keepFocus = (box, button) => { if (button.disabled) box.querySelector("button:enabled")?.focus(); };

// Names of the measurements: the letter, its color and its word
const LETTER = { q: "θ" }, letter = (n) => LETTER[n] ?? n;
const COLOR = { l: B, s: B, b: B, w: H, h: H, r: H, q: O }, colorOf = (key, n) => n === "a" ? { right: H, equi: B, trap: O }[key] : COLOR[n];
const wordOf = (key, n) => t(n === "a" ? { right: "leg", equi: "side", trap: "top" }[key] : n === "b" && key === "right" ? "leg" : n === "b" && key === "trap" ? "bottom" : { l: "length", w: "width", s: "side", b: "base", h: "height", r: "radius", q: "angle" }[n]);
const show = (n, x) => n === "q" ? `${x}°` : `${x}`;
const NAMES = Object.fromEntries(M.KEYS.map((key) => [key, Object.keys(M.DIMS[key]).filter((n) => n !== "k")]));

const FORMULA = {
  rect: `${B("l")} × ${H("w")}`, square: B("s²"), para: `${B("b")}${H("h")}`, tri: `${HALF}${B("b")}${H("h")}`, iso: `${HALF}${B("b")}${H("h")}`, right: `${HALF}${H("a")}${B("b")}`,
  equi: `${frac(root(3), 4)}${B("a²")}`, trap: `${HALF}(${O("a")} + ${B("b")})${H("h")}`, circle: `π${H("r²")}`, semi: `${HALF}π${H("r²")}`, sector: `${frac(O("θ"), "360°")}π${H("r²")}`,
};
const eqA = (x) => nb(`${A("A")} = ${x}`);
/* Everything the steps need: the numbers put in, the work, and the answer (exact, and rounded when it has π or √3). */
function work(key, d) {
  const x = M.area(key, d), n = M.num, sq = (v) => n(v * v), r2 = H(sq(d.r));
  const [sub, mid] = {
    rect: () => [`${B(d.l)} × ${H(d.w)}`], square: () => [B(`${d.s}²`), `${B(d.s)} × ${B(d.s)}`], para: () => [`${B(d.b)} × ${H(d.h)}`],
    tri: () => [`${HALF} × ${B(d.b)} × ${H(d.h)}`, `${HALF} × ${n(d.b * d.h)}`], right: () => [`${HALF} × ${H(d.a)} × ${B(d.b)}`, `${HALF} × ${n(d.a * d.b)}`],
    equi: () => [`${frac(root(3), 4)} × ${B(`${d.a}²`)}`, `${frac(root(3), 4)} × ${B(sq(d.a))}`],
    trap: () => [`${HALF} × (${O(d.a)} + ${B(d.b)}) × ${H(d.h)}`, `${HALF} × ${n(d.a + d.b)} × ${H(d.h)}`],
    circle: () => [`π × ${H(`${d.r}²`)}`, `π × ${r2}`], semi: () => [`${HALF} × π × ${H(`${d.r}²`)}`, `${HALF} × π × ${r2}`],
    sector: () => { const f = M.make(d.q, 360); return [`${frac(O(`${d.q}°`), "360°")} × π × ${H(`${d.r}²`)}`, `${frac(f.n, f.d)} × π × ${r2}`]; },
  }[key === "iso" ? "tri" : key]();
  const f = key === "sector" ? M.make(d.q, 360) : null, u = x.u && (x.u === "π" ? "π" : root(3));
  const exact = M.ends(x.d) ? `${u && x.n === x.d ? "" : n(x.n / x.d)}${u}` : x.d <= 999 ? `${frac(x.n, x.d)}${u}` : `${frac(f.n, f.d)} × ${sq(d.r)}π`;
  const about = u ? M.value(x).toFixed(2) : null;
  return { sub, mid: mid ?? "", exact, about };
}

/* ---------- The shape, shared by See it and Find the area ---------- */
const S = { group: "rect", key: "rect", step: 0, playing: false, n: 16, d: {}, typed: {}, kind: {} };
for (const key of M.KEYS) { S.d[key] = M.start(key); S.typed[key] = Object.fromEntries(NAMES[key].map((n) => [n, String(S.d[key][n])])); }
for (const [g, l] of Object.entries(M.GROUPS)) S.kind[g] = l[0];
function drawChoose() {
  $("#shapes").innerHTML = Object.keys(M.GROUPS).map((g) => `<button class="shape" data-g="${g}" aria-pressed="${g === S.group}" title="${t(g)}">${window.areaIcon(g)}<span>${t(g)}</span></button>`).join("");
  const l = M.GROUPS[S.group];
  $("#kinds").innerHTML = l.length > 1 ? l.map((k) => `<button class="pick" data-k="${k}" aria-pressed="${k === S.key}">${t(S.group === "tri" ? { tri: "kTri", right: "kRight", iso: "kIso", equi: "kEqui" }[k] : k)}</button>`).join("") : "";
  $$("[data-g]").forEach((b) => b.onclick = () => pickShape(b.dataset.g, S.kind[b.dataset.g], `[data-g=${b.dataset.g}]`));
  $$("[data-k]").forEach((b) => b.onclick = () => pickShape(S.group, b.dataset.k, `[data-k=${b.dataset.k}]`));
}
function pickShape(group, key, focus) {
  stopPlay();
  Object.assign(S, { group, key, step: 0 });
  S.kind[group] = key;
  F.at = 0;
  drawChoose();
  $(focus).focus({ preventScroll: true });
  stage.set(key, S.d[key], S.n);
  drawDims();
  drawSee();
  drawGiven();
  drawFind();
}

/* ---------- See it ---------- */
const dims = () => S.d[S.key];
const stage = new AreaStage($("#stage"), {
  change: (d) => setDims(d),
  words: () => {
    const d = dims(), L = Object.fromEntries(NAMES[S.key].map((n) => [n, `${letter(n)} = ${show(n, d[n])}`]));
    if (S.key === "trap") L.sum = `<tspan class="b">a</tspan> + <tspan class="a">b</tspan> = ${d.a + d.b}`;
    if (S.key === "equi") L.h = `h ≈ ${(d.a * .8660254).toFixed(1)}`;
    if (S.key === "para") { const s = Math.hypot(d.k, d.h); L.s = Number.isInteger(s) ? `${s}` : `≈ ${s.toFixed(1)}`; }      // the slanted side, which is not the height
    L.stage = `${t(S.key)}: ${NAMES[S.key].map((n) => `${wordOf(S.key, n)} ${show(n, d[n])}`).join(", ")}`;
    L.grip = (q) => t("grip", { x: [q.x === "k" ? t("topCorner") : q.x && wordOf(S.key, q.x), q.y && q.y !== q.x && wordOf(S.key, q.y), q.turn && wordOf(S.key, q.turn)].filter(Boolean).join(", ") });
    return L;
  },
  land: (n) => beep(440 * 2 ** ((n % 12) / 12), .07),
});
function setDims(d) {
  if (S.playing) { stopPlay(); stage.show(S.step, true); }
  const old = dims(), n = Object.keys(d).find((k) => d[k] !== old[k]);
  S.d[S.key] = d;
  beep(n === "k" ? 494 : 330 * 2 ** (d[n] / (n === "q" ? 180 : 12)), .07);
  stage.set(S.key, d, S.n);
  drawSee();
}
const stepper = (n, color) => `<div class="stepbox ${color}" data-n="${n}" role="group"><span class="name"></span><button type="button">${SimKit.icon("down")}</button><span class="num"></span><button type="button">${SimKit.icon("up")}</button></div>`;
function drawDims() {
  const cls = (n) => colorOf(S.key, n)("").match(/class="(\w)"/)[1];
  $("#dims").innerHTML = NAMES[S.key].map((n) => stepper(n, cls(n))).join("") + (S.key === "circle" ? stepper("slices", "d") : "");
  $$("#dims .stepbox").forEach((box) => box.querySelectorAll("button").forEach((b, i) => { b.onclick = () => {
    const n = box.dataset.n, by = i ? 1 : -1, d = dims();
    if (n === "slices") {
      S.n = M.SLICES[M.SLICES.indexOf(S.n) + by];
      beep(500 + S.n * 4, .08);
      stage.set(S.key, d, S.n);
      if (!S.step) goStep(1); else drawSee();
    } else setDims(M.tidy(S.key, { ...d, [n]: d[n] + by * (n === "q" ? 15 : 1) }));
    keepFocus(box, b);
  }; }));
}
// Which words a kind of shape uses: some kinds have their own sentence.
const SPECIAL = ["square2w", "right0w", "right1w", "iso0w", "equi0w", "equi2w", "trapFlat1w"];
function stepWords(i) {
  const { key, group } = S, d = dims(), last = M.last(key, d), T = group === "tri" ? M.triangleOf(key, d) : d;
  const l = { b: B(key === "equi" ? "a" : "b"), h: H(key === "right" ? "a" : "h"), r: H("r"), a: O("a"), k: K3, q: frac(root(3), 4), n: S.n };
  const [x, y] = key === "square" ? [d.s, d.s] : [d.l, d.w];
  if (group === "rect") Object.assign(l, { x: B(x), y: (key === "square" ? B : H)(y) });
  if (group === "tri") l.m = key === "equi" ? nb(`${B(d.a)} × ${K3} × ${B(d.a)}`) : nb(`${B(T.b)} × ${H(T.h)} = ${T.b * T.h}`);
  l.base = group === "trap" ? `${O("a")} + ${B("b")}` : l.b;
  if (group === "trap") l.m = nb(`(${O(d.a)} + ${B(d.b)}) × ${H(d.h)} = ${(d.a + d.b) * d.h}`);
  if (group === "semi" || group === "sector") l.m = nb(`π${H("r²")} = ${A(`${d.r * d.r === 1 ? "" : d.r * d.r}π`)}`);
  if (group === "sector") { const f = M.make(d.q, 360); Object.assign(l, { q: O("θ"), x: O(`${d.q}°`), f: frac(f.n, f.d) }); }
  // Triangles and trapezoids: turn a copy, make a rectangle ("box", unless it is one already), take half.
  const pair = group === "tri" || group === "trap", n = pair && last === 3 ? [0, 1, "box", 2][i] : i, flat = pair && last === 2 && i === 1;
  if (n === "box") return { t: t("box"), why: t(T.k > T.b ? "boxsw" : "boxw", l), m: "" };
  const title = { trap1: "tri1", trap2: "tri2", semi1: "tri1", semi2: "tri2" }[group + n] ?? group + n, own = flat && group === "tri" ? "right1w" : flat ? "trapFlat1w" : `${key}${n}w`;
  const m = i === last ? eqA(FORMULA[key]) : group === "circle" && i === 2 ? nb(`${HALF} × 2π${H("r")} = ${B("πr")}`) : "";
  return { t: t(title), why: t(SPECIAL.includes(own) ? own : `${group}${n}w`, l), m };
}
function drawSee() {
  const { key, step } = S, d = dims(), w = work(key, d), last = M.last(key, d);
  $("#name").textContent = t(key);
  $("#also").textContent = key === "trap" ? t("trapezium") : "";
  $("#also").hidden = key !== "trap";
  $("#eq").innerHTML = eqA(FORMULA[key]);
  $("#eq2").innerHTML = `${nb(`= ${w.sub}`)} ${nb(`= ${w.about ? `${A(w.exact)} ≈ ` : ""}${units(w.about ?? w.exact)}`)}`;
  const words = Array.from({ length: last + 1 }, (_, i) => stepWords(i));
  // Only the current step is open, so the list stays short.
  const html = words.map((s, i) => stepHTML(i === step ? s : { t: s.t }, i === step ? `now${i === last ? " last" : ""}` : i > step ? "wait" : "past")).join("");
  if ($("#list").innerHTML !== html) $("#list").innerHTML = html;
  $("#same").innerHTML = S.group === "tri" ? t("same", { f: nb(FORMULA.tri) }) : "";
  $("#same").hidden = S.group !== "tri";
  $$("#dims .stepbox").forEach((box) => {
    const n = box.dataset.n, sl = n === "slices", [less, more] = box.querySelectorAll("button"), v = sl ? S.n : d[n], [lo, hi] = sl ? [8, 64] : M.limits(key, d, n), word = sl ? t("sliceN") : `${wordOf(key, n)} ${letter(n)}`;
    box.querySelector(".name").textContent = word;
    box.querySelector(".num").textContent = sl ? v : show(n, v);
    box.setAttribute("aria-label", word);
    less.setAttribute("aria-label", t("less", { x: word }));
    more.setAttribute("aria-label", t("more", { x: word }));
    less.disabled = v <= lo;
    more.disabled = v >= hi;
  });
  $("#cap").innerHTML = `${step + 1}/${last + 1} · ${words[step].t}`;                  // on phones, the steps are further down
  $("#prev").disabled = step === 0;
  $("#next").disabled = step === last;
  const mode = S.playing ? "pause" : step === last ? "replay" : "play";
  $("#play").innerHTML = SimKit.icon(mode) + t(mode);
}
let timer;
function stopPlay() { clearTimeout(timer); S.playing = false; }
function goStep(n) {
  S.step = n;
  const wait = stage.show(n);
  if (n === M.last(S.key, dims())) [523, 659, 784].forEach((f, i) => beep(f, .16, wait / 1000 + i * .09));
  drawSee();
  return wait;
}
function run(n) { const wait = goStep(n), last = M.last(S.key, dims()); timer = setTimeout(() => { if (n < last) run(n + 1); else { stopPlay(); drawSee(); } }, wait + (n < last ? 1800 : 0)); }
$("#play").onclick = () => {
  if (S.playing) { stopPlay(); return drawSee(); }
  if (S.step === M.last(S.key, dims())) { S.step = 0; stage.show(0, true); }
  S.playing = true;
  $("#stage").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
  run(S.step + 1);
};
$("#prev").onclick = () => { stopPlay(); goStep(Math.max(0, S.step - 1)); keepFocus($("#see .player"), $("#prev")); };
$("#next").onclick = () => { stopPlay(); goStep(Math.min(M.last(S.key, dims()), S.step + 1)); keepFocus($("#see .player"), $("#next")); };

/* ---------- Find the area ---------- */
const F = { at: 0 }, END = 3;
const reasonFor = (key) => t(`y${key === "iso" ? "tri" : key === "square" ? "rect" : key}`, { k: K3 });
function drawGiven() {
  const { key } = S;
  $("#given").innerHTML = NAMES[key].map((n) => `<label class="${colorOf(key, n)("").match(/class="(\w)"/)[1]}"><small>${wordOf(key, n)}</small><span class="lab">${letter(n)} =</span><input type="text" inputmode="decimal" maxlength="7" autocomplete="off" value="${S.typed[key][n].replace(/"/g, "&quot;")}" aria-label="${wordOf(key, n)} ${letter(n)}" aria-describedby="fmsg" data-n="${n}"></label>`).join("");
  $$("#given input").forEach((e) => { e.onfocus = () => e.select(); e.oninput = () => { S.typed[key][e.dataset.n] = e.value; F.at = 0; drawFind(); }; });
}
function findSteps(key, d) {
  const w = work(key, d), square = d.r ?? d.s ?? (key === "equi" ? d.a : null);
  return [
    { t: t("f1"), m: eqA(FORMULA[key]), why: reasonFor(key) },
    { t: t("f2"), m: eqA(w.sub), why: square ? t("f2s", { x: square }) : key === "rect" ? "" : t("f2w") },
    { t: t("f3"), m: `${w.mid ? `${eqA(w.mid)}<br>` : ""}${eqA(A(w.exact))}` },
    { t: t("f4"), m: w.about ? `${eqA(A(w.exact))} ${nb(`≈ ${A(w.about)}`)}<br><span class="unit-line">${units(w.about)}</span>` : units(w.exact), why: `${t("f4w")}${w.about ? ` ${t("f4x", { x: nb(w.exact), y: w.about })}` : ""}${"r" in d ? ` ${t("f4pi")}` : ""}` }];
}
function drawFind() {
  const { key } = S, names = NAMES[key], got = names.map((n) => M.parse(S.typed[key][n], n === "q")), wrong = got.find((v) => typeof v === "string"), ok = got.every((v) => typeof v === "number");
  $$("#given input").forEach((e, i) => e.setAttribute("aria-invalid", typeof got[i] === "string"));
  const msg = wrong ? t({ zero: "eZero", bad: "eBad", angle: "eAngle" }[wrong]) : "";
  if ($("#fmsg").textContent !== msg) $("#fmsg").textContent = msg;
  const d = Object.fromEntries(names.map((n, i) => [n, got[i]])), L = Object.fromEntries(names.map((n, i) => [n, `${letter(n)} = ${typeof got[i] === "number" ? show(n, got[i]) : "…"}`]));
  if (key === "equi") L.h = "h";
  $("#pic").classList.toggle("off", !ok);
  $("#pic").innerHTML = window.areaFigure(key, ok ? d : M.start(key), L, `${t(key)}: ${Object.values(L).join(", ")}`);
  $("#flist").innerHTML = ok ? findSteps(key, d).slice(0, F.at + 1).map((s, i) => stepHTML(s, i === END ? "last" : i === F.at ? "now" : "")).join("") : msg ? "" : `<li>${t("eEmpty")}</li>`;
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
function picture(q) {
  const { key, d, names, slant, across } = q, L = names ? { ...names } : Object.fromEntries(NAMES[key].map((n) => [n, show(n, d[n])]));
  if (slant) L.s = `${slant}`;
  if (across) { delete L.r; L.d = `${across}`; }
  return window.areaFigure(key, d, L, `${t(key)}: ${names ? Object.values(names).join(", ") : [...(across ? [] : NAMES[key].map((n) => `${wordOf(key, n)} ${show(n, d[n])}`)), ...(slant ? [slant] : []), ...(across ? [across] : [])].join(", ")}`);
}
const optionText = (o) => o.u ? `${o.v === 1 ? "" : M.num(o.v)}π` : typeof o.v === "string" ? o.v : M.num(o.v);
// Why the right answer is right: a sentence, then the math
function reason({ type, key, d, across }) {
  if (type === "height") return [t("yheight"), []];
  const w = work(key, d), why = type === "dia" ? t("ydia", { d: across, r: H(d.r) }) : reasonFor(key);
  return [why, [eqA(FORMULA[key]), eqA(w.sub), eqA(A(w.exact))]];
}
function drawPractice() {
  if (!P) return;
  const right = P.marks.filter(Boolean).length, { q, n, chosen } = P, over = chosen !== null;
  if (n > ROUND) return drawScore(right);
  $("#pcard").dataset.n = n;
  $("#pcard").innerHTML = `<div class="topline"><span>${t("qn", { n, m: ROUND })}</span><span>${t("correct", { n: right })}</span></div>
<div class="dots" aria-hidden="true">${P.marks.concat(Array(ROUND - P.marks.length).fill(null)).map((m, i) => `<i class="${m === null ? (i === n - 1 ? "at" : "") : m ? "y" : "n"}"></i>`).join("")}</div>
<h2 id="ask" tabindex="-1">${q.names ? t("qHeight", { b: B(q.names.b) }) : t("qArea")}</h2><p class="sub mid">${t(q.key)}</p><div class="art-box">${picture(q)}</div>
<div id="ans" class="${q.options.length === 3 ? "three" : ""}">${q.options.map((o, i) => `<button class="opt${over && o.ok ? " good" : over && i === chosen ? " bad" : ""}"${over ? " disabled" : ""}>${over && o.ok ? "✓ " : over && i === chosen ? "✗ " : ""}${optionText(o)}</button>`).join("")}</div><div id="fb" aria-live="polite"></div>`;
  $$("#ans button").forEach((b, i) => { b.onclick = () => answer(i); });
  if (over) drawReason();
}
function drawReason() {
  const { q, chosen, n } = P, o = q.options[chosen], [why, lines] = reason(q);
  $("#fb").innerHTML = `<div class="note ${o.ok ? "ok" : "no"}"><b>${t(o.ok ? "yay" : "notYet")}</b>${o.ok ? "" : ` ${t("m" + o.why, { x: o.v })}`}</div>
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
const CARDS = { gMeasure: ["vArea", "vUnit", "vBase", "vHeight", "vPerp", "vParal"], gSides: ["para", "trap", "tri", "right", "iso", "equi"], gRound: ["circle", "vRadius", "vDiam", "vPi", "semi", "sector"] };
function drawVocab() {
  const term = (k) => { const en = WORDS[k][0], x = t(k), same = x.toLowerCase().includes(en.toLowerCase()); return `<h4 class="vterm"><span>${x}${same ? "" : ` <small lang="en">${en}</small>`}</span>${SimKit.sayButton(en, t("hear", { w: en }))}</h4>`; };
  $("#vocab").innerHTML = `<div class="card"><h2>${t("vocab")}</h2>${Object.entries(CARDS).map(([g, l]) => `<h3 class="group">${t(g)}</h3><div class="words">${l.map((k) => `<div>${term(k)}<p>${t(k[0] === "v" ? "d" + k.slice(1) : "d" + k)}</p><div class="ex">${window.areaCard(k)}</div></div>`).join("")}</div>`).join("")}</div>`;
}

/* ---------- Tabs, guide, language ---------- */
const TABS = ["see", "find", "prac", "vocab"];
function openTab(name) {
  TABS.forEach((s) => { $("#" + s).hidden = s !== name; $("#t-" + s).setAttribute("aria-selected", s === name); });
  $("#choose").hidden = name === "prac" || name === "vocab";
  if (name !== "see" && S.playing) { stopPlay(); stage.show(S.step, true); drawSee(); }
  if (name === "see") stage.draw(true);                   // a hidden picture has no width, so draw it now that it shows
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
  store("area-lang", LG);
  $$("[data-i]").forEach((e) => { e.innerHTML = t(e.dataset.i); });
  $$("[data-ia]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.ia)));
  $("#news").innerHTML = [1, 2].map((n) => `<li>${t("news" + n)}</li>`).join("");
  $("#gl").innerHTML = [1, 2, 3, 4].map((n) => `<li>${t("g" + n)}</li>`).join("");
  soundText();
  drawChoose();
  drawDims();
  drawSee();
  stage.set(S.key, dims(), S.n);
  drawGiven();
  drawFind();
  drawPractice();
  drawVocab();
}
$("#lang").onchange = (e) => setLang(e.target.value);
setLang(store("area-lang") || "en");
}
