/* The Subtracting Integers simulation. The math is in math.js, the number line in line.js and every word in words.js. */
{
const M = window.IntegerMath, WORDS = window.INTEGER_WORDS;
const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
const CODES = ["en", "vi", "es", "km", "hmn"];
let LG = "en";
const t = (k, v = {}) => WORDS[k][CODES.indexOf(LG)].replace(/\{(\w+)\}/g, (_, n) => v[n]);
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const calm = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- Sound ---------- */
let soundOn = store("integers-sound") !== "0", rang = false;
const beep = (f, d, wait) => { rang = true; if (soundOn) SimKit.note(f, d, wait); };
const tune = (notes, d = .14, gap = .09) => notes.forEach((f, i) => beep(f, d, i * gap));
const tick = (v) => beep(440 * 2 ** (v / 12), .07);       // higher numbers sound higher
document.addEventListener("click", () => { rang = false; }, true);
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b && !rang && !b.hasAttribute("data-quiet")) tune(b.matches(".tab") ? [587, 740] : b.matches(".primary") ? [523, 784] : [560]);
});
function soundText() {
  const b = $("#snd"), s = t(soundOn ? "sndOn" : "sndOff");
  b.innerHTML = SimKit.icon(soundOn ? "soundOn" : "soundOff");
  b.title = s;
  b.setAttribute("aria-label", s);
  b.setAttribute("aria-pressed", soundOn);
}
$("#snd").onclick = () => { soundOn = !soundOn; store("integers-sound", soundOn ? "1" : "0"); soundText(); };

/* ---------- Pieces of math ---------- */
const fmt = (n) => (n < 0 ? "−" : "") + Math.abs(n);
const par = (n) => n < 0 ? `(${fmt(n)})` : fmt(n);        // 3 − (−2): a negative second number needs parentheses
const tint = (c, x) => `<b class="${c}">${x}</b>`;
const A = (n) => tint("a", fmt(n)), B = (n) => tint("b", fmt(n));
const way = (d) => d > 0 ? "r" : d < 0 ? "l" : "";
const D = (d) => tint(way(d), fmt(d));
const nb = (s) => `<span class="nb">${s}</span>`;
const sub = (a, b, ca = "a", cb = "b") => nb(`${tint(ca, fmt(a))} − ${tint(cb, par(b))}`);
const plus = (x, y, end) => nb(`${x} + ${y} = ${end}`);
const equals = (a, b) => nb(`${tint("a", fmt(a))} − ${tint("b", par(b))} = ${D(M.sub(a, b))}`);
const bars = (a, b, ca = "a", cb = "b") => `|${sub(a, b, ca, cb)}|`;
const steps = (d) => t(d > 0 ? "toR" : d < 0 ? "toL" : "to0", { n: Math.abs(d) });
const ARROW = { r: '<svg viewBox="0 0 20 16" aria-hidden="true"><path d="M2 8h16M12 2l6 6-6 6"/></svg>', l: '<svg viewBox="0 0 20 16" aria-hidden="true"><path d="M18 8H2M8 2L2 8l6 6"/></svg>', "": "" };
const wayTag = (d) => `<span class="tag ${way(d)}">${ARROW[way(d)]}${steps(d)}</span>`;
const sidesText = (a, b) => {
  const s = M.sides(a, b), [x, y] = [Math.abs(a), Math.abs(b)].sort((p, q) => q - p);
  return t({ cross: "wCross", side: "wSide", zero: "wZero", same: "wHere" }[s], { a: A(a), b: B(b), x: s === "cross" ? Math.abs(a) : x, y: s === "cross" ? Math.abs(b) : y, n: tint("d", M.dist(a, b)) });
};
const nameTag = (k, v) => `${k} = ${fmt(v)}`;
const sayPin = (k, v) => v === undefined ? t("point", { x: k }) : `${k} = ${fmt(v)}`;

/* One step of a solution: t is what to do, m the math, why the reason. */
const stepHTML = (s, i, cls = "") => `<li class="${cls}" style="--i:${i}"><span class="t">${s.t}</span>${s.m ? `<span class="m">${s.m}</span>` : ""}${s.why ? `<span class="why">${s.why}</span>` : ""}</li>`;
function walk(a, b) {
  const d = M.sub(a, b), k = d > 0 ? "r" : d < 0 ? "l" : "z";
  return [
    { t: t("s1", { a: A(a), b: B(b) }), why: t("w1", { e: sub(a, b) }) },
    { t: t("s2", { n: Math.abs(d) }), why: sidesText(a, b) },
    { t: t("s3" + k), why: t("w3" + k, { a: A(a), b: B(b) }) },
    { t: t("s4"), m: equals(a, b), why: t("w4", { b: B(b), c: plus(B(b), tint(way(d), par(d)), A(a)) }) }];
}

/* ---------- Learn and Distance share a and b ---------- */
const S = { a: 3, b: -2, at: 3, playing: false };
const line1 = new NumberLine($("#line1"), { ...S, drag: "ab", counts: true, tag: nameTag, say: sayPin, move: (k, v) => setPoint(k, v) });
const line2 = new NumberLine($("#line2"), { ...S, lanes: ["ab", "bar", "ba"], drag: "ab", tag: nameTag, say: sayPin, move: (k, v) => setPoint(k, v) });
function setPoint(k, v) { if (S[k] === v) return; S[k] = v; tick(v); newPoints(); }
function newPoints() { stopPlay(); S.at = 3; S.tip = null; S.shown = false; drawPoints(); }

/* A box to type a number in, like "a = 3". The page follows while the student types. */
function typeBox(box, label, max, get, set) {
  box.innerHTML = `<label><span class="lab">${label}</span> = <input type="text" maxlength="3" autocomplete="off" spellcheck="false"></label>`;
  const input = box.querySelector("input"), msg = box.closest(".ctrl").nextElementSibling;
  const warn = (on) => { msg.textContent = on ? t("range", { lo: fmt(-max), hi: max }) : ""; input.setAttribute("aria-invalid", on); };
  const fill = () => { input.value = fmt(get()); warn(false); };
  input.onfocus = () => input.select();
  input.oninput = () => {
    const v = M.parse(input.value), ok = v !== null && Math.abs(v) <= max;
    warn(!ok && !/^\s*[-−–+]?\s*$/.test(input.value));     // an empty box or a lone minus is only not finished yet
    if (ok) set(v);
  };
  input.onchange = fill;
  box.show = () => { if (M.parse(input.value) !== get()) fill(); };
}
$$("[data-pt]").forEach((box) => { const k = box.dataset.pt; typeBox(box, k, M.MAX, () => S[k], (v) => setPoint(k, v)); });
// A button that has just reached its limit can't keep the focus, so its neighbor takes it.
function keepFocus(box, button) { if (button.closest("button").disabled) box.querySelector("button:enabled")?.focus(); }
const SWAP = '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3 4 7l4 4M4 7h16M16 21l4-4-4-4M20 17H4"/></svg>';
$$("[data-swap]").forEach((b) => b.onclick = () => { [S.a, S.b] = [S.b, S.a]; tune([587, 440]); newPoints(); });

function drawPoints() {
  const { a, b } = S, d = M.sub(a, b), n = M.dist(a, b);
  line1.set({ a, b, tip: S.tip ?? null, name: t("lineLab") });
  line2.set({ a, b, name: t("lineLab") });
  $$("[data-pt]").forEach((box) => box.show());
  // The answer waits until the last step.
  $("#eq").innerHTML = nb(`${tint("a", fmt(a))} − ${tint("b", par(b))} = ${S.at === 3 ? D(d) : "?"}`);
  $("#list").innerHTML = walk(a, b).map((s, i) => stepHTML(s, i, `${i > S.at ? "wait" : i === S.at && S.shown ? "now" : ""} ${i === 3 && S.at === 3 ? "last" : ""}`)).join("");
  // During the steps, the current one also shows right under the number line.
  $("#cap").hidden = !S.shown;
  $("#cap").innerHTML = S.shown ? walk(a, b)[S.at].t : "";
  $("#prev").disabled = S.at === 0;
  $("#next").disabled = S.at === 3;
  const mode = S.playing ? "pause" : "play";
  $("#play").innerHTML = SimKit.icon(mode) + t(mode);
  $("#pairs").innerHTML = `<div><h3>${t("diffT")}</h3><span class="big">${tint("a", "a")} − ${tint("b", "b")} = ${S.at === 3 ? D(d) : "?"}</span>${S.at === 3 ? wayTag(d) : ""}<small>${t("diffP")}</small></div>
<div><h3>${t("distT")}</h3><span class="big">|${tint("a", "a")} − ${tint("b", "b")}| = ${S.at === 3 ? tint("d", n) : "?"}</span><small>${t("distP")}</small></div>`;
  $("#abs").innerHTML = `<div><span class="big">${equals(a, b)}</span>${wayTag(d)}<small>${nb(`${tint("a", "a")} − ${tint("b", "b")}`)}</small></div>
<div><span class="big">${nb(`${B(b)} − ${tint("a", par(a))} = ${D(M.sub(b, a))}`)}</span>${wayTag(M.sub(b, a))}<small>${nb(`${tint("b", "b")} − ${tint("a", "a")}`)}</small></div>
<div><span class="big">${tint("d", n)}</span><span class="tag d">${t("distT")}</span></div>`;
  $("#absEq").innerHTML = `${nb(bars(a, b))} ${nb(`= ${bars(b, a, "b", "a")}`)} ${nb(`= ${tint("d", n)}`)}`;
  $("#absWhy").innerHTML = d ? sidesText(a, b) : t("d1z");
}

/* The player: 0 start at b, 1 count the steps one by one, 2 direction, 3 answer. */
let timers = [];
const later = (ms, f) => timers.push(setTimeout(f, ms));
function stopPlay() { timers.forEach(clearTimeout); timers = []; S.playing = false; }
function showStep(i, count = true) {
  const dir = Math.sign(S.a - S.b), n = M.dist(S.a, S.b);
  S.at = i;
  S.shown = true;
  S.tip = i ? null : S.b;
  if (i === 0) tick(S.b);
  if (i === 1 && n && count && !calm.matches) {
    S.tip = S.b;
    for (let k = 1; k <= n; k += 1) later(k * 420, () => { S.tip = S.b + dir * k; tick(S.tip); line1.set({ tip: S.tip }); });
  }
  if (i === 2 && dir) tune(dir > 0 ? [440, 587] : [587, 440]);
  if (i === 3) tune([523, 659, 784]);
  drawPoints();
  return i === 1 ? n * 420 + 1500 : 2400;
}
function run(i) { const wait = showStep(i); if (i < 3) later(wait, () => run(i + 1)); else { stopPlay(); drawPoints(); } }
$("#play").onclick = () => {
  if (S.playing) { stopPlay(); if (S.at) S.tip = null; return drawPoints(); }
  stopPlay();
  S.playing = true;
  $("#line1").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
  run(S.at === 3 ? 0 : S.at + 1);
};
$("#prev").onclick = () => { stopPlay(); showStep(Math.max(0, S.at - 1), false); keepFocus($(".player"), $("#prev")); };
$("#next").onclick = () => { stopPlay(); showStep(Math.min(3, S.at + 1)); keepFocus($(".player"), $("#next")); };

/* ---------- Hidden flags: every number that is n away from c ---------- */
let H;
const line3 = new NumberLine($("#line3"), { lanes: [], drag: "a", tag: (k, v) => k === "a" ? `? ${fmt(v)}` : fmt(v), say: (k, v) => v === undefined ? t("look") : fmt(v), move: (k, v) => { H.x = v; tick(v); drawHunt(); } });
function newHunt() { let h; do h = M.hunt(); while (H && h.c === H.c && h.n === H.n); H = { ...h, x: h.c, flags: [], say: null }; drawHunt(); }
function drawHunt() {
  const { c, n, x, flags } = H, all = flags.length === 2;
  $("#d2p").innerHTML = t("d2p", { c: B(c), n: tint("d", n) });
  line3.set({ a: x, b: c, flags, name: t("lineLab") });
  $("#look").disabled = all;
  const say = H.say && t(H.say.k, { x: A(H.say.x), c: B(c), n: tint("d", n), k: tint("d", M.dist(H.say.x, c)) }) + (all ? ` ${nb(`${bars(c - n, c)} = ${tint("d", n)}`)} ${nb(`${bars(c + n, c)} = ${tint("d", n)}`)}` : "");
  $("#hsay").hidden = !say;
  $("#hsay").className = `note${flags.includes(H.say?.x) ? " ok" : ""}`;
  if ($("#hsay").innerHTML !== say) $("#hsay").innerHTML = say || "";
}
$("#look").onclick = () => {
  const { x, flags, answer } = H, old = flags.includes(x), hit = answer.includes(x);
  if (hit && !old) flags.push(x);
  H.say = { x, k: old ? "fSame" : !hit ? "fNo" : flags.length === 2 ? "fAll" : "fOne" };
  if (!hit || old) tune([330, 262], .18, .14); else tune(flags.length === 2 ? [523, 659, 784, 1047] : [659, 880]);
  drawHunt();
  if (flags.length === 2) { confetti($("#line3")); $("#hunt").focus({ preventScroll: true }); }
};
$("#hunt").onclick = newHunt;

/* ---------- Same Difference ---------- */
const F = { d: 3, a: 5, b: 2, from: null, list: [], goals: {}, say: null };
const line4 = new NumberLine($("#line4"), { drag: "both", counts: true, tag: nameTag, say: (k, v) => v === undefined ? `${t("bothPts")}: ${k}` : `a = ${fmt(F.a)}, b = ${fmt(F.b)}`, move: (k, v, starts) => slideBy(v - F[k], starts) });
function setFamily(d) { Object.assign(F, { d, a: 2 + d, b: 2, from: null, list: [], goals: {}, say: null }); collect(F.a, F.b); }
function collect(a, b) { if (M.fits(a, b) && !F.list.some((p) => p[0] === a && p[1] === b)) { F.list.push([a, b]); F.list.sort((p, q) => q[1] - p[1]); return true; } }
// starts: a new move begins here, so the message compares with this place.
function slideBy(n, starts = true) {
  const lo = -M.MAX - Math.min(F.a, F.b), hi = M.MAX - Math.max(F.a, F.b), by = Math.max(lo, Math.min(hi, n));
  if (starts) F.from = [F.a, F.b];
  if (!by) return;
  F.a += by;
  F.b += by;
  F.fresh = collect(F.a, F.b) ? `${F.a},${F.b}` : null;
  tick(F.b);
  drawFamily();
}
typeBox($("#fd"), "", 6, () => F.d, (d) => { if (d !== F.d) { setFamily(d); tick(d); drawFamily(); } });
$$("[data-mv]").forEach((b) => b.onclick = () => { slideBy(+b.dataset.mv || -F.b); keepFocus($(".slide"), b); });

function drawFamily() {
  const { a, b, d, from } = F;
  $("#fd .lab").textContent = t("diffT");
  $("#fd").show();
  $("#feq").innerHTML = equals(a, b);
  line4.set({ a, b, name: t("lineLab") });
  $('[data-mv="-1"]').disabled = Math.min(a, b) <= -M.MAX;
  $('[data-mv="1"]').disabled = Math.max(a, b) >= M.MAX;
  $('[data-mv="0"]').disabled = b === 0;
  const by = from ? a - from[0] : 0, sign = by > 0 ? "+" : "−", k = Math.abs(by);
  // 1 − (−2) = (1 + 2) − (−2 + 2) = 3 − 0 = 3
  $("#fsay").innerHTML = !by ? t("mov0", { e: sub(a, b) })
    : `${t(by > 0 ? "movR" : "movL", { n: k, d: D(d) })}<br>${sub(...from)} ${nb(`= (${A(from[0])} ${sign} ${k})`)} ${nb(`− (${B(from[1])} ${sign} ${k})`)} ${nb(`= ${equals(a, b)}`)}${b ? "" : `<br>${t("at0")}`}`;
  $("#fcount").textContent = t("found", { n: F.list.length });
  $("#fchips").innerHTML = F.list.map((p) => `<button type="button" data-quiet class="${F.fresh === String(p) ? "pop" : ""}" aria-pressed="${p[0] === a}">${sub(...p)}</button>`).join("");
  F.fresh = null;
  $$("#fchips button").forEach((c, i) => c.onclick = () => { slideBy(F.list[i][1] - F.b); $$("#fchips button")[i]?.focus({ preventScroll: true }); });
  drawMake();
}

/* A box for an integer, with a button for the sign, since many phone keyboards have no minus. */
const numBox = (attr, label, c = "") => `<span class="num ${c}"><button type="button" data-flip aria-label="${t("sign")}" title="${t("sign")}">±</button><input type="text" ${attr} inputmode="numeric" maxlength="4" autocomplete="off" aria-label="${label}"></span>`;
document.addEventListener("click", (e) => {
  const input = e.target.closest?.("[data-flip]")?.nextElementSibling;
  if (!input || input.disabled) return;
  input.value = /^\s*[-−–]/.test(input.value) ? input.value.replace(/^\s*[-−–]/, "") : "−" + input.value.replace(/^\s*\+/, "");
  input.focus({ preventScroll: true });
});
function drawMake() {
  const { d } = F, kept = $$("#mkb input").map((i) => i.value);
  if ($("#mkb").dataset.key !== LG + d) {
    const same = $("#mkb").dataset.d === String(d);
    $("#mkb").dataset.key = LG + d;
    $("#mkb").dataset.d = d;
    $("#mkb").innerHTML = `${numBox('data-mk="0"', t("first"), "a")}−${numBox('data-mk="1"', t("second"), "b")}<span>= ${D(d)}</span>`;
    if (same) $$("#mkb input").forEach((i, n) => { i.value = kept[n] ?? ""; });
  }
  $("#f2p").innerHTML = t("f2p", { d: D(d) });
  $("#goals").innerHTML = M.goalsFor(d).map((g) => `<li class="${F.goals[g] ? "yes" : ""}">${t("g" + g)}${F.goals[g] ? `<span class="ex">${sub(...F.goals[g])}</span>` : ""}</li>`).join("");
  $("#mksay").hidden = !F.say;
  $("#mksay").className = `note${F.say?.ok ? " ok" : ""}`;
  $("#mksay").innerHTML = F.say ? F.say.text() : "";
}
$("#mk").onsubmit = (e) => {
  e.preventDefault();
  const [a, b] = $$("#mkb input").map((i) => M.parse(i.value)), { d } = F;
  if (a === null || b === null) { F.say = { text: () => t("hType") }; beep(300, .15); return drawMake(); }
  if (a - b !== d) {
    F.say = { text: () => t(d ? "mNo" : "mNo0", { e: equals(a, b), d: D(d), b: B(b), w: steps(d) }) };
    tune([330, 262], .18, .14);
    return drawMake();
  }
  const g = M.goalOf(a, b), all = () => M.goalsFor(d).every((x) => F.goals[x]), before = all(), old = F.made?.d === d && F.made.keys.has(`${a},${b}`);
  if (F.made?.d !== d) F.made = { d, keys: new Set() };
  F.made.keys.add(`${a},${b}`);
  F.goals[g] ??= [a, b];
  collect(a, b);
  const won = all() && !before;
  F.say = { ok: true, text: () => old ? t("mOld") : t("mYes", { e: equals(a, b) }) + (won ? ` <b>${t("mAll")}</b>` : "") };
  tune(won ? [523, 659, 784, 1047] : [659, 880]);
  drawFamily();
  if (won) confetti($("#goals"));
};

let K;
const newDeck = () => { K = { ...M.cards(), on: new Set(), over: false, say: null }; drawDeck(); };
function drawDeck() {
  const w = steps(K.d);
  $("#f3p").innerHTML = t("f3p", { d: D(K.d) });
  if ($("#deck").children.length !== K.list.length) $("#deck").innerHTML = K.list.map(() => '<button type="button"></button>').join("");
  $$("#deck button").forEach((b, i) => {
    const c = K.list[i], on = K.on.has(i);
    b.className = !K.over ? "" : on ? (c.ok ? "good" : "bad") : c.ok ? "miss" : "";
    b.disabled = K.over;
    b.setAttribute("aria-pressed", on);
    b.innerHTML = K.over ? equals(c.a, c.b) : sub(c.a, c.b);
    b.onclick = () => { if (on) K.on.delete(i); else K.on.add(i); K.say = null; drawDeck(); };
  });
  $("#dchk").disabled = K.over;
  $("#dsay").hidden = !K.say;
  $("#dsay").className = `note${K.say === "cAll" ? " ok" : ""}`;
  const good = K.list.filter((c) => c.ok).length;
  $("#dsay").innerHTML = K.say ? t(K.say, { n: K.say === "cAll" ? good : [...K.on].filter((i) => K.list[i].ok).length, m: good, w }) : "";
}
$("#dnew").onclick = newDeck;
$("#dchk").onclick = () => {
  if (!K.on.size) { K.say = "cPick"; beep(300, .15); return drawDeck(); }
  K.over = true;
  const won = K.list.every((c, i) => c.ok === K.on.has(i));
  K.say = won ? "cAll" : "cSome";
  tune(won ? [523, 659, 784, 1047] : [392, 330]);
  drawDeck();
  if (won) confetti($("#deck"));
  $("#dnew").focus({ preventScroll: true });
};

/* ---------- Practice ---------- */
const ROUND = 10;
let P;
function newRound(lv) { P = { lv, n: 0, marks: [] }; nextQuestion(); }
function nextQuestion() {
  const types = M.TYPES[P.lv], type = types[P.n % types.length], old = JSON.stringify([P.q?.a, P.q?.b, P.q?.c, P.q?.d]);
  let q;
  do q = M.problem(type); while (JSON.stringify([q.a, q.b, q.c, q.d]) === old);
  Object.assign(P, { n: P.n + 1, q, tries: 0, over: false, choice: null, say: null, x: q.type === "place" ? q.b : 0, mine: null });
  drawPractice();
}
function question(q) {
  const { a, b, c, d, n } = q, v = { a: A(a), b: B(b), e: sub(a, b) }, open = P.over ? null : "?";
  switch (q.type) {
    case "which": return t("qWhich");
    case "arrow": return t("qArrow", v);
    case "dist": return t("qDist", v);
    case "abs": return t("qCalc", { e: `<span class="nb">${bars(a, b)}</span>` });
    case "miss": return `${t("qMiss")}<span class="big">${nb(v.e)} ${nb(`= ${!q.gap && open || A(c)} − ${q.gap && open || tint("b", par(d))}`)}</span>`;
    case "same": return t("qSame", { e: v.e, f: sub(c, d) });
    case "place": return t("qPlace", { b: B(b), d: D(d) });
    case "fix": return t("qFix", { e: v.e, x: nb(fmt(q.wrong)) });
    case "ends": return t("qEnds", { n: tint("d", n), c: B(c) });
    case "make": return t("qMake", { d: D(d) });
    case "word": return t("qW" + q.ctx, v);
    default: return t("qCalc", v);
  }
}
// The number lines for a question. The answer shows only when the question is over.
function figures(q) {
  const { a, b, c, d, type } = q, { over } = P, full = { counts: true }, pins = { a, b, lanes: [] };
  if (type === "which") return [{ a, b, pins: over ? "ab" : "", counts: true }];
  if (type === "arrow") return [{ a, b, counts: over }];
  if (type === "miss" || type === "same") return over ? [{ a, b, ...full }, { a: c, b: d, ...full }] : [];
  if (type === "place") return [{ a: over ? q.answer : P.x, b, lanes: over ? ["ab"] : [], counts: true, drag: over ? "" : "a", tag: nameTag, say: sayPin, move: (k, v) => { P.x = v; tick(v); P.lines[0].set({ a: v }); } }];
  if (type === "ends") return over || P.tries ? [{ a: c, b: c, pins: "b", lanes: [], flags: over ? q.answer : [] }] : [];
  if (type === "make") { const [x, y] = P.mine || [a, b]; return over && M.fits(x, y) ? [{ a: x, b: y, ...full }] : []; }
  if (over) return [{ a, b, ...(type === "dist" || type === "abs" || q.ctx === 1 ? { lanes: ["bar"] } : full) }];
  return type === "dist" || type === "calc" || P.tries ? [pins] : [];
}
function solution(q) {
  const { a, b, c, d, n } = q;
  if (q.type === "which") return [{ t: t("sEnd", { a: A(a), b: B(b) }), m: equals(a, b), why: t("wEnd") }];
  if (q.type === "dist" || q.type === "abs" || q.ctx === 1) return [
    { t: t("sMark", { a: A(a), b: B(b) }), why: t("wMark") },
    { t: t("s2", { n: M.dist(a, b) }), why: sidesText(a, b) },
    { t: t("sAbs"), m: nb(`${bars(a, b)} = ${tint("d", M.dist(a, b))}`), why: t("wAbs", { e: sub(a, b), f: sub(b, a, "b", "a") }) }];
  if (q.type === "miss") {
    const known = q.gap ? [A(a), A(c)] : [B(b), B(d)];
    return [{ t: t("sSlide"), why: t("wSlide", { x: known[0], y: known[1], w: steps(q.move) }) },
      { t: t("sOther"), m: nb(`${q.gap ? B(b) : A(a)} ${q.move < 0 ? "−" : "+"} ${Math.abs(q.move)} = ${q.gap ? B(d) : A(c)}`), why: t("wOther") },
      { t: t("sChk"), m: `${equals(a, b)}<br>${equals(c, d)}`, why: t("wChk") }];
  }
  if (q.type === "same") {
    const one = (x, y) => ({ m: equals(x, y), why: t("wGo", { a: A(x), b: B(y), w: steps(x - y) }) }), yes = q.answer === "yes";
    return [{ t: t("sD1"), ...one(a, b) }, { t: t("sD2"), ...one(c, d) }, { t: t(yes ? "sSame" : "sNot"), why: t(yes ? "wSame" : a - b === d - c ? "wNotDir" : "wNotLen") }];
  }
  if (q.type === "place") return [
    { t: t("sB", { b: B(b) }), why: t("wB") },
    { t: t("sMove", { w: steps(d) }), why: t(d > 0 ? "wMoveR" : "wMoveL", { d: D(d) }) },
    { t: t("sLand", { a: A(a) }), m: equals(a, b) }];
  if (q.type === "fix") return [{ t: t("sErr"), m: nb(`<s>${sub(a, b)} = ${fmt(q.wrong)}</s>`), why: t("wErr" + q.kind, { a: A(a), b: B(b), f: steps(b - a) }) }, ...walk(a, b)];
  if (q.type === "ends") return [
    { t: t("sER", { n, c: B(c) }), m: plus(B(c), tint("d", n), A(c + n)) },
    { t: t("sEL", { n, c: B(c) }), m: nb(`${B(c)} − ${tint("d", n)} = ${A(c - n)}`) },
    { t: t("sEB"), m: `${nb(`${bars(c + n, c)} = ${tint("d", n)}`)}<br>${nb(`${bars(c - n, c)} = ${tint("d", n)}`)}`, why: t("wEB") }];
  if (q.type === "make") {
    const [x, y] = P.mine || [a, b];
    return [{ t: t("sM1", { b: B(y) }), why: t("wM1") }, { t: t("sMove", { w: steps(d) }), why: t(d > 0 ? "wMoveR" : "wMoveL", { d: D(d) }) }, { t: t("sLand", { a: A(x) }), m: equals(x, y), why: t("wM3") }];
  }
  return walk(a, b);
}
function hint(q, k, v) {
  const { a, b, c, d } = q;
  if (k === "hCross") k = M.sides(a, b) === "cross" ? "hFar" : "hNear";
  const known = q.type === "miss" ? (q.gap ? [A(a), A(c)] : [B(b), B(d)]) : [];
  return t(k, { a: A(a), b: k === "hAdd" ? tint("b", par(b)) : B(b), c: B(c), n: q.n, d: D(d), x: q.type === "miss" ? known[0] : D(v[0] - b), y: known[1], w: steps(d), e: k === "hMake" ? equals(v[0], v[1]) : "" });
}

function drawPractice() {
  if (!P) return;
  const { q, n, marks } = P, right = marks.filter(Boolean).length;
  $$("[data-lv]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.lv === P.lv));
  if (n > ROUND) return drawScore(right);
  const box = (i, c = "") => numBox(`data-ans="${i}"`, t("answer"), c);
  const choice = (v, text) => `<button type="button" class="pick${P.over && v === q.answer ? " good" : ""}" data-pick="${v}" aria-pressed="${P.choice === v}">${text}</button>`;
  const kept = $$("[data-ans]").map((e) => e.value), sameQ = $("#pcard").dataset.n === `${P.lv}-${n}`;
  const boxes = { which: () => q.options.map((o) => choice(String(o), sub(...o))).join(""), same: () => choice("yes", t("yes")) + choice("no", t("no")), place: () => "", make: () => `${box(0, "a")}−${box(1, "b")}<span>= ${D(q.d)}</span>`, ends: () => box(0, "a") + box(1, "a") }[q.type] || (() => box(0));
  $("#pcard").dataset.n = `${P.lv}-${n}`;
  $("#pcard").innerHTML = `<div class="topline"><span>${t("qn", { n, m: ROUND })}</span><span>${t("right", { n: right })}</span></div>
<div class="dots" aria-hidden="true">${Array.from({ length: ROUND }, (_, i) => `<i class="${i < marks.length ? (marks[i] ? "y" : "n") : i === n - 1 ? "at" : ""}"></i>`).join("")}</div>
<form id="pf" novalidate><div id="ask">${question(q)}</div><div id="fig"></div>
<div id="ans" class="${q.type === "which" ? "four" : ""}">${boxes()}</div>
<div class="row">${P.over ? `<button class="primary" id="go">${t(n === ROUND ? "finish" : "nextQ")}</button>` : `<button class="primary">${t("check")}</button><button type="button" id="sol">${t("showSol")}</button>`}</div></form><div id="fb" aria-live="polite"></div>`;
  P.lines = figures(q).map((o) => { const d = document.createElement("div"); d.className = "nl"; $("#fig").append(d); return new NumberLine(d, { name: t("lineLab"), ...o }); });
  if (sameQ) $$("[data-ans]").forEach((e, i) => { e.value = kept[i] ?? ""; });
  $$("[data-ans], #ans [data-flip]").forEach((e) => { e.disabled = P.over; });
  $$("[data-pick]").forEach((b) => { b.disabled = P.over; b.onclick = () => { P.choice = b.dataset.pick; $$("[data-pick]").forEach((x) => x.setAttribute("aria-pressed", x === b)); }; });
  $("#pf").onsubmit = (e) => { e.preventDefault(); if (P.over) nextOrScore(); else checkAnswer(); };
  if ($("#sol")) $("#sol").onclick = () => finishQuestion(false);
  if (P.say) $("#fb").innerHTML = P.say();
}
const focusAnswer = () => ($("[data-ans]") || $("[data-pick]") || $("#fig [tabindex]"))?.focus({ preventScroll: true });
const nextOrScore = () => { if (P.n === ROUND) { P.n += 1; drawPractice(); } else { nextQuestion(); focusAnswer(); $("#pcard").scrollIntoView({ block: "nearest" }); } };
function checkAnswer() {
  const q = P.q, v = q.type === "which" || q.type === "same" ? [P.choice] : q.type === "place" ? [P.x] : $$("[data-ans]").map((e) => M.parse(e.value)), r = M.judge(q, v);
  if (r === "hType") { P.say = () => `<p class="note">${t("hType")}</p>`; beep(300, .15); drawPractice(); return focusAnswer(); }
  if (r === true) { if (q.type === "make") P.mine = v; return finishQuestion(true); }
  P.tries += 1;
  // With only two choices, a second try would give the answer away.
  if (P.tries > 1 || q.type === "same") { P.why = () => `<p class="note">${hint(q, r, v)}</p>`; return finishQuestion(false); }
  P.say = () => `<p class="note"><b>${t("notYet")}</b> ${hint(q, r, v)}</p>`;
  tune([330, 262], .18, .14);
  drawPractice();
  focusAnswer();
}
function finishQuestion(won) {
  const why = won ? null : P.why;
  P.why = null;
  P.over = true;
  P.marks.push(won);
  let fresh = true;
  P.say = () => { const html = `${won ? `<p class="note ok"><b>${t("yay")}</b></p>` : why ? why() : ""}<h3>${t("solIs")}</h3><ol class="steps${fresh ? " go" : ""}">${solution(P.q).map((s, i, all) => stepHTML(s, i, i === all.length - 1 ? "last" : "")).join("")}</ol>`; fresh = false; return html; };
  if (won) tune([523, 659, 784, 1047]); else beep(392, .2);
  drawPractice();
  if (won) confetti($("#go"));
  $("#go").focus({ preventScroll: true });
}
function drawScore(right) {
  const stars = right >= 9 ? 3 : right >= 7 ? 2 : right >= 4 ? 1 : 0, star = (on) => `<svg viewBox="0 0 24 24" class="${on ? "on pop" : ""}"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>`;
  const first = $("#pcard").dataset.n !== "score";
  $("#pcard").dataset.n = "score";
  $("#pcard").innerHTML = `<div class="score"><h2>${t("done")}</h2><div class="stars" aria-hidden="true">${[1, 2, 3].map((i) => star(i <= stars)).join("")}</div><p class="say">${t("doneN", { n: tint("r", right), m: ROUND })}</p><div class="row"><button id="again">${t("again")}</button>${P.lv < 3 ? `<button class="primary" id="up">${t("nextLv")}</button>` : ""}</div></div>`;
  $("#again").onclick = () => newRound(P.lv);
  if ($("#up")) $("#up").onclick = () => newRound(P.lv + 1);
  if (first) { tune([523, 659, 784, 1047, 1319], .2, .12); if (stars) confetti($(".stars")); }
}
$$("[data-lv]").forEach((b) => b.onclick = () => newRound(+b.dataset.lv));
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
function drawVocab() {
  const term = (k) => { const en = WORDS[k][0], x = t(k); return `<h3 class="vterm"><span>${x}${x === en ? "" : ` <small lang="en">${en}</small>`}</span>${SimKit.sayButton(en, t("hear", { w: en }))}</h3>`; };
  const words = [
    ["vInt", nb("−3, 0, 7")],
    ["vDif", equals(3, -2)],
    ["vDis", nb(`${bars(3, -2)} = ${tint("d", 5)}`)],
    ["vDir", wayTag(5) + wayTag(-5)],
    ["vAbs", `${nb(`|−4| = ${tint("d", 4)}`)} ${nb(`|7| = ${tint("d", 7)}`)}`],
    ["vOpp", `${equals(2, 5)} ${nb(`${B(5)} − ${A(2)} = ${D(3)}`)}`],
    ["vEq", `<span>${sub(5, 2)} = ${sub(4, 1)} ${nb(`= ${sub(1, -2)}`)}</span>`],
    ["vCls", nb(`…, ${sub(4, 1)}, ${sub(3, 0)}, ${sub(2, -1)}, …`)],
    ["vLine", `<svg viewBox="0 0 220 44" style="width:100%;max-width:240px" aria-hidden="true"><path d="M4 14H216M10 8L4 14l6 6M210 8l6 6-6 6${[-2, -1, 0, 1, 2].map((v) => `M${110 + v * 40} 8v12`).join("")}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${[-2, -1, 0, 1, 2].map((v) => `<text x="${110 + v * 40}" y="40" text-anchor="middle" font-size="16" fill="currentColor">${fmt(v)}</text>`).join("")}</svg>`]];
  $("#vocab").innerHTML = `<div class="card"><h2>${t("vocab")}</h2><div class="words">${words.map(([k, x]) => `<div>${term(k)}<p>${t("d" + k.slice(1))}</p><div class="ex">${x}</div></div>`).join("")}</div></div>`;
}

/* ---------- Tabs, guide, language ---------- */
const TABS = ["learn", "far", "fam", "prac", "vocab"];
function openTab(name) {
  TABS.forEach((s) => { $("#" + s).hidden = s !== name; $("#t-" + s).setAttribute("aria-selected", s === name); });
  if (name !== "learn" && S.playing) { stopPlay(); if (S.at) S.tip = null; drawPoints(); }
  if (name === "prac" && !P) newRound(1);
  // A hidden number line has no width, so draw it now that it shows.
  [line1, line2, line3, line4, ...(P?.lines || [])].forEach((l) => l.draw());
}
$$(".tab").forEach((b) => b.onclick = () => openTab(b.dataset.t));
$("#guide").onclick = () => $("#gd").showModal();
$("#gx").onclick = () => $("#gd").close();
$("#gd").onclick = (e) => { if (e.target === $("#gd")) $("#gd").close(); };
function setLang(l) {
  LG = CODES.includes(l) ? l : "en";
  document.documentElement.lang = LG;
  $("#lang").value = LG;
  store("integers-lang", LG);
  $$("[data-i]").forEach((e) => { e.innerHTML = t(e.dataset.i); });
  $$("[data-ia]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.ia)));
  $$("[data-swap]").forEach((b) => { b.innerHTML = SWAP + t("swap"); });
  $("#gl").innerHTML = [1, 2, 3, 4, 5].map((n) => `<li>${t("g" + n)}</li>`).join("");
  soundText();
  drawPoints();
  drawHunt();
  drawFamily();
  drawDeck();
  drawPractice();
  drawVocab();
}
$("#lang").onchange = (e) => setLang(e.target.value);
setFamily(3);
newHunt();
newDeck();
setLang(store("integers-lang") || "en");
}
