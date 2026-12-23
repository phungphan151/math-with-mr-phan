/* The Pythagorean Theorem simulation. The math is in math.js, the pictures in figure.js and every word in words.js. */
{
const M = window.PythagorasMath, WORDS = window.PYTHAGORAS_WORDS;
const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
const CODES = ["en", "vi", "es", "km", "hmn"];
let LG = "en";
const t = (k, v = {}) => WORDS[k][CODES.indexOf(LG)].replace(/\{(\w+)\}/g, (_, n) => v[n]);
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const calm = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- Sound ---------- */
let soundOn = store("pythagorean-sound") !== "0", rang = false;
const beep = (f, d, wait) => { rang = true; if (soundOn) SimKit.note(f, d, wait); };
const tune = (notes, d = .14, gap = .09) => notes.forEach((f, i) => beep(f, d, i * gap));
document.addEventListener("click", () => { rang = false; }, true);
document.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && !rang) tune(b.matches(".tab") ? [587, 740] : [560]); });
function soundText() {
  const b = $("#snd"), s = t(soundOn ? "sndOn" : "sndOff");
  b.innerHTML = SimKit.icon(soundOn ? "soundOn" : "soundOff");
  b.title = s;
  b.setAttribute("aria-label", s);
  b.setAttribute("aria-pressed", soundOn);
}
$("#snd").onclick = () => { soundOn = !soundOn; store("pythagorean-sound", soundOn ? "1" : "0"); soundText(); };

/* ---------- Pieces of math ---------- */
const tint = (c, x) => `<b class="${c}">${x}</b>`, nb = (s) => `<span class="nb">${s}</span>`;
const a_ = (x) => tint("a", x), b_ = (x) => tint("b", x), c_ = (x) => tint("d", x);
const root = (x) => `<span class="root" role="img" aria-label="√${x}">√<span>${x}</span></span>`;
const FORMULA = nb(`${a_("a²")} + ${b_("b²")} = ${c_("c²")}`);
const stepHTML = (s, i, cls = "") => `<li class="${cls}" style="--i:${i}"><span class="t">${s.t}</span>${s.m ? `<span class="m">${s.m}</span>` : ""}${s.why ? `<span class="why">${s.why}</span>` : ""}</li>`;
// A button that has just reached its limit can't keep the focus, so its neighbor takes it.
const keepFocus = (box, button) => { if (button.disabled) box.querySelector("button:enabled")?.focus(); };

/* ---------- See it ---------- */
const S = { a: 3, b: 4, step: 0, playing: false }, LAST = 3;
const stage = new SquaresStage($("#stage"), {
  move: (k, v) => setLeg(k, v),
  names: () => ({ a: t("legN", { x: "a" }), b: t("legN", { x: "b" }), c: t("hypN", { x: "c" }), stage: t("stage") }),
  land: (n) => beep([392, 440, 494, 523][n - 1], .12),
});
function setLeg(k, v) {
  if (v < 1 || v > M.MAX || v === S[k]) return;
  if (S.playing) { stopPlay(); stage.show(S.step, true); }
  S[k] = v;
  beep(330 * 2 ** (v / 12), .07);
  stage.set(S);
  drawSee();
}
$$("[data-leg]").forEach((box) => {
  const k = box.dataset.leg;
  box.innerHTML = `<span class="name">${k}</span><button type="button">${SimKit.icon("down")}</button><span class="num"></span><button type="button">${SimKit.icon("up")}</button>`;
  box.querySelectorAll("button").forEach((b, i) => { b.onclick = () => { setLeg(k, S[k] + (i ? 1 : -1)); keepFocus(box, b); }; });
});
function drawSee() {
  const { a, b, step } = S, r = M.solve("c", a, b), q = b >= a ? b_("b²") : a_("a²"), small = b >= a ? a_("a²") : b_("b²");
  $("#eq").innerHTML = nb(`${a_(a + "²")} + ${b_(b + "²")} = ${c_(r.exact ? r.text + "²" : `(${root(r.n)})²`)}`);
  $("#eq2").innerHTML = `${nb(`${a_(r.x2)} + ${b_(r.y2)} = ${c_(r.n)}`)}<i>·</i>${nb(`c = ${root(r.n)} ${r.exact ? "=" : "≈"} ${c_(r.text)}`)}`;
  const words = [
    { t: t("s1"), why: t("w1", { a: a_("a"), b: b_("b"), c: c_("c") }) },
    { t: t("s2", { q }), why: t("w2") },
    { t: t("s3"), why: t("w3", { c: c_("c²") }) },
    { t: t("s4", { q: small }), m: FORMULA, why: t("w4") }];
  // Only the current step is open, so the list stays short.
  const html = words.map((s, i) => stepHTML(i === step ? s : { t: s.t }, i, i === step ? `now${i === LAST ? " last" : ""}` : i > step ? "wait" : "past")).join("");
  if ($("#list").innerHTML !== html) $("#list").innerHTML = html;
  $$("[data-leg]").forEach((box) => {
    const k = box.dataset.leg, [less, more] = box.querySelectorAll("button");
    box.querySelector(".num").textContent = S[k];
    less.setAttribute("aria-label", t("less", { x: k }));
    more.setAttribute("aria-label", t("more", { x: k }));
    less.disabled = S[k] === 1;
    more.disabled = S[k] === M.MAX;
  });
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
  if (n === LAST) [523, 659, 784].forEach((f, i) => beep(f, .16, wait / 1000 + i * .09));
  drawSee();
  return wait;
}
function run(n) { const wait = goStep(n); timer = setTimeout(() => { if (n < LAST) run(n + 1); else { stopPlay(); drawSee(); } }, wait + (n < LAST ? 1500 : 0)); }
$("#play").onclick = () => {
  if (S.playing) { stopPlay(); return drawSee(); }
  if (S.step === LAST) { S.step = 0; stage.show(0, true); }
  S.playing = true;
  $("#stage").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
  run(S.step + 1);
};
$("#prev").onclick = () => { stopPlay(); goStep(Math.max(0, S.step - 1)); keepFocus($("#see .player"), $("#prev")); };
$("#next").onclick = () => { stopPlay(); goStep(Math.min(LAST, S.step + 1)); keepFocus($("#see .player"), $("#next")); };

/* ---------- Find a side ---------- */
const F = { kind: "c", c: ["3", "4"], leg: ["5", "13"], at: 0 }, END = 4;
const SIDES = { c: ["a", "b"], leg: ["a", "c"] }, tone = { a: "a", b: "b", c: "d" };
function drawGiven() {
  $("#given").innerHTML = SIDES[F.kind].map((k, i) => `<label class="${tone[k]}"><span class="lab">${k} =</span><input type="text" inputmode="decimal" maxlength="7" autocomplete="off" value="${F[F.kind][i]}" aria-label="${t(k === "c" ? "hypN" : "legN", { x: k })}" aria-describedby="fmsg"></label>`).join("");
  $$("#given input").forEach((e, i) => { e.onfocus = () => e.select(); e.oninput = () => { F[F.kind][i] = e.value; F.at = 0; drawFind(); }; });
  $$("[data-kind]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.kind === F.kind));
}
$$("[data-kind]").forEach((b) => b.onclick = () => { F.kind = b.dataset.kind; F.at = 0; drawGiven(); drawFind(); });
function findSteps(x, y, r) {
  const X = a_(x), leg = F.kind === "leg", Y = leg ? c_(y) : b_(y), unknown = leg ? b_("b") : c_("c"), sq = leg ? b_("b²") : c_("c²"), tick = leg ? b_ : c_;
  const line = (p, q) => nb(leg ? `${p} + ${b_("b²")} = ${q}` : `${p} + ${q} = ${c_("c²")}`);
  return [
    { t: t("f1"), m: FORMULA, why: t("f1w", { c: c_("c") }) },
    { t: t("f2"), m: line(a_(x + "²"), leg ? c_(y + "²") : b_(y + "²")) },
    { t: t("f3"), m: line(a_(r.x2), leg ? c_(r.y2) : b_(r.y2)), why: t("f3w", { x: Y }) },
    { t: t(leg ? "f4l" : "f4c"), m: leg ? `${nb(`${sq} = ${c_(r.y2)} − ${a_(r.x2)}`)}<br>${nb(`${sq} = ${tick(r.n)}`)}` : nb(`${tick(r.n)} = ${sq}`), why: t(leg ? "f4lw" : "f4cw", { x: a_(r.x2), b: b_("b") }) },
    { t: t("f5"), m: nb(`${unknown} = ${root(r.n)} ${r.exact ? "=" : "≈"} ${tick(r.text)}`), why: t(r.exact ? "f5e" : "f5r", { r: r.text, n: r.n, q: root(r.n) }) }];
}
function drawFind() {
  const [x, y] = F[F.kind].map(M.parse), leg = F.kind === "leg", bad = [x, y].map((v) => Number.isNaN(v)), empty = x === null || y === null;
  const r = bad[0] || bad[1] || empty ? null : M.solve(F.kind, x, y), ok = r && !r.error;
  $$("#given input").forEach((e, i) => e.setAttribute("aria-invalid", bad[i] || !!(r?.error && i)));
  const msg = bad[0] || bad[1] ? t("eNum") : r?.error ? t(r.error === "same" ? "eSame" : "eShort", { a: x, c: y }) : "";
  if ($("#fmsg").textContent !== msg) $("#fmsg").textContent = msg;
  const over = ok && F.at === END, ans = ok ? `${r.exact ? "=" : "≈"} ${r.text}` : "", show = (v) => v || "…", b = ok ? (leg ? r.root : y) : 4;
  $("#tri").classList.toggle("off", !ok);
  $("#tri").innerHTML = window.triangle({ a: ok ? x : 3, b, alt: t("stage"), labels: { a: `a = ${show(x)}`, b: `b ${leg ? (over ? ans : "= ?") : `= ${show(y)}`}`, c: `c ${leg ? `= ${show(y)}` : over ? ans : "= ?"}` } });
  $("#flist").innerHTML = ok ? findSteps(x, y, r).slice(0, F.at + 1).map((s, i) => stepHTML(s, i, i === END ? "last" : i === F.at ? "now" : "")).join("") : msg ? "" : `<li>${t("eEmpty")}</li>`;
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
const eq = (x, sign, y, z) => nb(`${x} ${sign} ${y} = ${z}`);
const cEq = ({ a, b }) => eq(a_(a + "²"), "+", b_(b + "²"), c_("c²")), bEq = ({ a, c }) => eq(a_(a + "²"), "+", b_("b²"), c_(c + "²"));
const about = (n, tick) => { const r = Math.sqrt(n); return M.isSquare(n) ? `${root(n)} = ${tick(r)}` : `${root(n)} ≈ ${tick(r.toFixed(2))}`; };

function questionText({ type, a, b, c }) {
  return t({ name: "qName", areas: "qAreas", hyp: "qHyp", setup: "qSetup", root: "qRoot", leg: "qLeg", error: "qError", legRoot: "qLegRoot", between: "qBetween", word: "qWord" }[type],
    { a, b, c, s: a + b, x: a_(a * a), y: b_(b * b), q: root(a * a + b * b) });
}
function picture({ type, a, b, c, flip, names }) {
  if (type === "areas" || type === "between" || type === "error") return "";
  const known = type === "leg" || type === "legRoot" || type === "word", only = type === "name";
  const labels = only ? names : type === "word" ? { a, b: "?", c } : { a: `a = ${a}`, b: known ? "b = ?" : `b = ${b}`, c: known ? `c = ${c}` : type === "setup" ? c : "c = ?" };
  if (type === "setup") Object.assign(labels, { a, b });
  return window.triangle({ a, b: b ?? Math.sqrt(c * c - a * a), labels, flip, ladder: type === "word", alt: Object.values(labels).join(", ") });
}
function optionText({ type, a, b, c }, o) {
  if (type === "name") return t("oSide", { x: o.v });
  if (type === "error") return t({ sq: "oSq", sub: "oSub", fine: "oFine" }[o.v]);
  if (type === "between") return t("oBetween", { x: o.v, y: o.v + 1 });
  if (type === "setup") return { ok: `${a}² + ${b}² = ${c}²`, all: `${a}² + ${c}² = ${b}²`, plain: `${a} + ${b} = ${c}`, minus: `${a}² − ${b}² = ${c}²` }[o.v];
  const x = o.r ? root(o.v) : o.v;
  return type === "word" ? t("unit", { x }) : x;
}
// Why this wrong choice is wrong
function mistake(q, o) {
  const n = q.a * q.a + (q.b ?? 0) ** 2;
  const k = { leg: "mLeg", add: "mAdd", noroot: "mNoroot", root: "mRoot", minus: "mMinus", minusR: "mMinus", sumsq: "mSumsq", take: "mTake", plusR: "mPlus", sAll: "mAll", sPlain: "mPlain", sMinus: "mMinusEq", sub: "mSub", fine: "mFine", btw: "mBtw" }[o.why];
  return t(k, { x: o.v, n, y: o.v + 1, s: o.v ** 2, u: (o.v + 1) ** 2 });
}
// Why the right answer is right: a sentence, then the math
function reason(q) {
  const { type, a, b, c, k } = q, n = type === "legRoot" ? c * c - a * a : a * a + (b ?? 0) ** 2;
  const sum = eq(a_(a * a), "+", b_(b * b), c_(a * a + b * b)), take = () => [bEq(q), nb(`${b_("b²")} = ${c_(c * c)} − ${a_(a * a)} = ${b_(c * c - a * a)}`), nb(`${b_("b")} = ${about(c * c - a * a, b_)}`)];
  switch (type) {
    case "name": return [t("xName", { x: q.names.c }), []];
    case "areas": return [t("xAreas"), [sum]];
    case "hyp": return [t("xHyp"), [cEq(q), sum, nb(`${c_("c")} = ${about(n, c_)}`)]];
    case "setup": return [t("xSetup", { c: c_(c) }), [eq(a_(a + "²"), "+", b_(b + "²"), c_(c + "²")), eq(a_(a * a), "+", b_(b * b), c_(c * c))]];
    case "root": return [`${t("xHyp")} ${t("xRoot", { n, q: root(n) })}`, [cEq(q), sum, nb(`${c_("c")} = ${about(n, c_)}`)]];
    case "leg": return [t("xLeg"), take()];
    case "legRoot": return [`${t("xLeg")} ${t("xRoot", { n, q: root(n) })}`, take()];
    case "error": return [t("xError", { c: c_(c) }), [cEq(q), sum, nb(`${c_("c")} = ${about(n, c_)}`)]];
    case "between": return [t("xBetween", { n }), [nb(`${k}² = ${k * k}`) + " &lt; " + n + " &lt; " + nb(`${(k + 1) ** 2} = ${k + 1}²`), nb(`${k} &lt; ${root(n)} &lt; ${k + 1}`)]];
    default: return [t("xWord"), take()];
  }
}
function drawPractice() {
  if (!P) return;
  const right = P.marks.filter(Boolean).length, { q, n, chosen } = P, over = chosen !== null;
  if (n > ROUND) return drawScore(right);
  $("#pcard").dataset.n = n;
  $("#pcard").innerHTML = `<div class="topline"><span>${t("qn", { n, m: ROUND })}</span><span>${t("right", { n: right })}</span></div>
<div class="dots" aria-hidden="true">${P.marks.concat(Array(ROUND - P.marks.length).fill(null)).map((m, i) => `<i class="${m === null ? (i === n - 1 ? "at" : "") : m ? "y" : "n"}"></i>`).join("")}</div>
<h2 id="ask" tabindex="-1">${questionText(q)}</h2><div class="tri${q.type === "name" ? " plain" : ""}">${picture(q)}</div>
<div id="ans" class="${q.type === "error" || q.type === "name" ? "one" : ""}">${q.options.map((o, i) => `<button class="opt${over && o.ok ? " good" : over && i === chosen ? " bad" : ""}"${over ? " disabled" : ""}>${over && o.ok ? "✓ " : over && i === chosen ? "✗ " : ""}${optionText(q, o)}</button>`).join("")}</div><div id="fb" aria-live="polite"></div>`;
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

/* ---------- Tabs, guide, language ---------- */
const TABS = ["see", "find", "prac"];
function openTab(name) {
  TABS.forEach((s) => { $("#" + s).hidden = s !== name; $("#t-" + s).setAttribute("aria-selected", s === name); });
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
  store("pythagorean-lang", LG);
  $$("[data-i]").forEach((e) => { e.innerHTML = t(e.dataset.i); });
  $$("[data-ia]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.ia)));
  $("#gl").innerHTML = [1, 2, 3].map((n) => `<li>${t("g" + n)}</li>`).join("");
  soundText();
  drawSee();
  stage.draw();
  drawGiven();
  drawFind();
  drawPractice();
}
$("#lang").onchange = (e) => setLang(e.target.value);
setLang(store("pythagorean-lang") || "en");
}
