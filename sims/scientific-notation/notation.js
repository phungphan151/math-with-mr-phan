/* The Scientific Notation simulation. The math is in numbers.js, the hopping point in strip.js and every word in words.js. */
{
const N = window.SciNumbers, WORDS = window.NOTATION_WORDS;
const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
const CODES = ["en", "vi", "es", "km", "hmn"];
let LG = "en";
const t = (k, v = {}) => WORDS[k][CODES.indexOf(LG)].replace(/\{(\w+)\}/g, (_, n) => v[n]);
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const calm = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- Sound ---------- */
let soundOn = store("notation-sound") !== "0", rang = false;
const beep = (f, d, wait) => { rang = true; if (soundOn) SimKit.note(f, d, wait); };
const tune = (notes, d = .14, gap = .09) => notes.forEach((f, i) => beep(f, d, i * gap));
document.addEventListener("click", () => { rang = false; }, true);
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b && !rang) tune(b.matches(".tab") ? [587, 740] : b.matches(".primary") ? [523, 784] : [560]);
});
function soundText() {
  const b = $("#snd"), s = t(soundOn ? "sndOn" : "sndOff");
  b.innerHTML = SimKit.icon(soundOn ? "soundOn" : "soundOff");
  b.title = s;
  b.setAttribute("aria-label", s);
  b.setAttribute("aria-pressed", soundOn);
}
$("#snd").onclick = () => { soundOn = !soundOn; store("notation-sound", soundOn ? "1" : "0"); soundText(); };

/* ---------- Pieces of math ---------- */
const minus = (n) => (n < 0 ? "−" : "") + Math.abs(n);
const nb = (s) => `<span class="nb">${s}</span>`;
const F = (d, k) => `<b class="f">${N.standard({ d, e: k })}</b>`;            // a first factor
const P10 = (e) => `<b class="p">10<sup>${minus(e)}</sup></b>`;               // a power of 10
const V = (n) => `<b class="v">${N.standard(n)}</b>`;                         // the value in standard form
const term = (d, k, e) => nb(`${F(d, k)} × ${P10(e)}`);                       // first factor × power
const times = (n) => t("times").split("|")[n];
const hops = (n) => t(n === 1 ? "hop" : "hops", { n });
/* The multiplication behind the answer, spelled out: 4.5 × 10 × 10 × 10 × 10 = 45,000. */
const spelled = ({ d, e }) => e === 0 ? nb(`${F(d, 0)} × 1`) + " " + nb(`= ${V({ d, e })}`)
  : `${F(d, 0)}${(e > 0 ? " × 10" : " ÷ 10").repeat(Math.abs(e))} ${nb(`= ${V({ d, e })}`)}`;
const ICON = (d) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const HOP = { left: ICON('<path d="M20 17C18 6 8 6 5 14M4 8l1 6 6-1"/>'), right: ICON('<path d="M4 17C6 6 16 6 19 14M20 8l-1 6-6-1"/>') };

/* ---------- The two lesson tabs ---------- */
const EXAMPLES = {
  sci: [["45,000", "xSimple"], ["0.0032", "xTiny"], ["384,000", "xMoon"], ["8,000,000,000", "xPeople"], ["0.00007", "xHair"], ["5.2", "xGiraffe"]],
  std: [["4.5", 4, "xSimple"], ["3", 8, "xLight"], ["1.27", 4, "xEarth"], ["2", -6, "xBact"], ["1", -4, "xPaper"], ["3.05", 0, "xHoop"]],
};

/* One tab: a number, its tiles, and a point that starts in one form and should end in the other. */
class Lesson {
  constructor(id) {
    this.toSci = id === "sci";
    this.el = $("#" + id);
    const n = this.toSci ? 1 : 2, box = (name, label, cls = "", max = 20) => `<label><span data-i="${label}"></span><input type="text" name="${name}" class="${cls}" inputmode="decimal" maxlength="${max}" autocomplete="off" spellcheck="false" aria-describedby="${id}-lim ${id}-msg"></label>`;
    this.el.innerHTML = `<div class="card">
  <h2 data-i="h${n}"></h2><p class="sub" data-i="p${n}"></p>
  <form class="enter" novalidate>${this.toSci ? box("num", "in1", "wide") : `${box("num", "in2", "", 8)}<span class="x">× 10</span><div class="stepbox p"><span class="name" data-i="inE"></span><button type="button" data-e="-1" data-ia="less">${SimKit.icon("down")}</button><output class="num" name="exp"></output><button type="button" data-e="1" data-ia="more">${SimKit.icon("up")}</button></div>`}</form>
  <p class="hint" id="${id}-lim"></p><p class="msg" id="${id}-msg" role="alert"></p>
  <p class="big eq"></p>
  <div class="tilebox"></div>
  <div class="ctrl"><button data-hop="-1">${HOP.left}<span data-i="left"></span></button><button class="primary playb"></button><button data-hop="1"><span data-i="right"></span>${HOP.right}</button><button class="again" data-ia="reset">${SimKit.icon("replay")}<span data-i="reset"></span></button></div>
  <div class="note status" aria-live="polite"></div>
</div>
<div class="duo"><div class="card"><h2 data-i="zT"></h2><div class="zones"></div><h3 class="gap" data-i="why"></h3><div class="why"></div></div>
<div class="card"><h2 data-i="exT"></h2><div class="chips"></div><p class="hint" data-i="about"></p></div></div>`;
    this.q = (s) => this.el.querySelector(s);
    this.input = this.q("[name=num]");
    this.strip = new HopStrip(this.q(".tilebox"), { move: (p) => { this.stop(); this.go(p); } });
    this.input.onfocus = () => this.input.select();
    this.input.oninput = () => this.read(false);
    this.input.onchange = () => this.read(true);
    this.q("form").onsubmit = (e) => { e.preventDefault(); this.read(true); };
    this.el.querySelectorAll("[data-e]").forEach((b) => b.onclick = () => { this.load({ d: this.n.d, e: this.n.e + +b.dataset.e }); if (b.disabled) this.q("[data-e]:enabled").focus(); });
    this.el.querySelectorAll("[data-hop]").forEach((b) => b.onclick = () => { this.stop(); this.go(this.at + +b.dataset.hop); this.keepFocus(b); });
    this.q(".again").onclick = () => { this.stop(); this.at = this.from; this.draw(); this.keepFocus(this.q(".again")); };
    this.q(".playb").onclick = () => this.play();
    this.q(".chips").onclick = (e) => {
      const b = e.target.closest("[data-x]");
      if (!b) return;
      const [num, e10] = EXAMPLES[id][b.dataset.x], n = N.parse(num);
      this.load(this.toSci ? n : { d: n.d, e: e10 });
      this.fill();
      this.q(`[data-x="${b.dataset.x}"]`).focus({ preventScroll: true });   // draw() made the buttons again
      this.q(".tilebox").scrollIntoView({ block: "center", behavior: calm.matches ? "auto" : "smooth" });
    };
    this.id = id;
  }

  /* Reads the box while the student types. "0." is only not finished yet, so it gets no message until they leave the box. */
  read(leaving) {
    const n = this.toSci ? N.parseNumber(this.input.value) : N.parseFactor(this.input.value);
    this.error = !n.error || (n.error === "part" && !leaving) ? null : n.zero ? (this.toSci ? "zero" : "factor") : n.error;
    this.showError();
    if (n.error) return;
    const next = this.toSci ? n : { d: n.d, e: this.n.e };
    if (next.d !== this.n.d || next.e !== this.n.e) this.load(next);
  }
  /* A button that has just reached its limit can't keep the focus, so the point takes it. */
  keepFocus(button) { if (button.disabled) this.q(".knob").focus({ preventScroll: true }); }
  showError() {
    const k = this.error;
    this.q(".msg").textContent = k ? t("err" + k[0].toUpperCase() + k.slice(1), { n: this.toSci ? N.MAX_DIGITS : N.MAX_FACTOR }) : "";
    this.input.setAttribute("aria-invalid", !!k);
  }
  fill() { this.input.value = N.standard(this.toSci ? this.n : { d: this.n.d, e: 0 }); this.error = null; this.showError(); }

  load(n) {
    this.stop();
    this.n = n;
    const m = N.tiles(n);
    this.text = m.text;
    this.std = m.std;
    this.from = this.toSci ? m.std : m.sci;
    this.end = this.toSci ? m.sci : m.std;
    this.at = this.from;
    this.draw();
  }
  go(p) {
    p = Math.min(this.text.length, Math.max(this.strip.min(), p));
    if (p === this.at) return;
    this.at = p;
    if (p === this.end) tune([523, 659, 784], .16, .1); else beep(440 * 2 ** (p / 12), .09);
    this.draw();
  }
  stop() { clearTimeout(this.timer); if (this.playing) { this.playing = false; this.drawPlay(); } }
  play() {
    if (this.playing) return this.stop();
    if (this.at === this.end) { this.at = this.from; this.draw(); }
    if (this.at === this.end) return tune([523, 659, 784], .16, .1);      // exponent 0: there is nothing to hop
    this.playing = true;
    this.drawPlay();
    this.q(".tilebox").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
    const next = () => {
      this.go(this.at + Math.sign(this.end - this.at));
      if (this.at === this.end) this.stop(); else this.timer = setTimeout(next, 1100);
    };
    this.timer = setTimeout(next, 500);
  }
  drawPlay() {
    const mode = this.playing ? "pause" : "play";
    this.q(".playb").innerHTML = SimKit.icon(mode) + `<span>${t(mode)}</span>`;
    this.q(".playb").disabled = this.from === this.end && this.at === this.end;
  }

  draw() {
    const { d, e } = this.n, power = this.std - this.at, k = e - power, done = this.at === this.end;   // now: d with exponent k, times 10^power
    const now = term(d, k, power), sci = term(d, 0, e);
    this.q(".hint").textContent = t(this.toSci ? "lim1" : "lim2", { n: this.toSci ? N.MAX_DIGITS : N.MAX_FACTOR, m: N.MAX_EXP });
    const eq = this.q(".eq");
    eq.classList.toggle("done", done);
    eq.innerHTML = this.toSci ? `${nb(V(this.n))} ${nb(`= ${now}`)}` : `${nb(sci)} ${nb(`= ${done ? V(this.n) : now}`)}`;
    this.strip.set({ text: this.text, from: this.from, at: this.at, ghost: this.toSci ? "faint" : "blank", name: t("handle"), say: `${N.standard({ d, e: k })} × 10^${minus(power)}` });
    this.q("[data-hop='-1']").disabled = this.at <= this.strip.min();
    this.q("[data-hop='1']").disabled = this.at >= this.text.length;
    this.q(".again").disabled = this.at === this.from;
    this.drawPlay();
    const out = this.q("output");
    if (out) {
      out.textContent = minus(e);
      this.q("[data-e='-1']").disabled = e <= -N.MAX_EXP;
      this.q("[data-e='1']").disabled = e >= N.MAX_EXP;
    }

    const box = this.q(".status");
    box.classList.toggle("ok", done);
    box.innerHTML = `<p class="t">${this.verdict(k, power, done)}</p>${this.balance(power, done)}`;

    const zone = e < 0 ? 0 : e === 0 ? 1 : 2;
    this.q(".zones").innerHTML = [["zS", "neg"], ["zM", "zero"], ["zB", "pos"]].map(([a, b], i) => `<div class="${i === zone ? "on" : ""}"${i === zone ? ' aria-current="true"' : ""}><b class="v">${t(a)}</b><span class="arrow" aria-hidden="true">→</span><b class="p">${t(b)}</b></div>`).join("");
    const words = { n: V(this.n), f: F(d, 0), t: times(Math.abs(e)) };
    this.q(".why").innerHTML = done ? `<p>${t(e > 0 ? "yB" : e < 0 ? "yS" : "yM", words)}</p><p class="math">${spelled(this.n)}</p><p class="math">${nb(sci)} ${nb(`= ${V(this.n)}`)}</p>` : `<p class="sub">${t("wait")}</p>`;
    this.q(".chips").innerHTML = EXAMPLES[this.id].map((x, i) => {
      const n = N.parse(x[0]), on = n.d === d && (this.toSci ? n.e : x[1]) === e;
      return `<button data-x="${i}" aria-pressed="${on}">${this.toSci ? nb(V(n)) : term(n.d, 0, x[1])}<small>${t(x[this.toSci ? 1 : 2])}</small></button>`;
    }).join("");
  }
  verdict(k, power, done) {
    const f = F(this.n.d, k);
    if (this.toSci) return t(done ? "fits" : k > 0 ? "big" : "small", { f });
    if (done) return t("full", { p: P10(0) });
    const start = this.from - this.end, left = this.at - this.end, right = left < 0;
    if (Math.abs(left) > Math.abs(start) || start * left < 0) return t("wrongWay");
    return t(this.at === this.from ? (right ? "goR" : "goL") : right ? "moreR" : "moreL", { p: P10(power), t: times(Math.abs(power)), h: hops(Math.abs(power)), z: P10(0) });
  }
  balance(power, done) {
    if (!this.toSci) return "";
    if (!power) return done ? `<p>${t("keep0", { p: P10(0) })}</p>` : "";
    const n = Math.abs(power);
    return `<p>${t(power > 0 ? "keepL" : "keepR", { h: hops(n), t: times(n), p: P10(power) })}</p>`;
  }
}

/* ---------- Practice ---------- */
let P = null;
const ROUND = N.PLAN.length, IDS = { pos: "aPos", zero: "aZero", neg: "aNeg", right: "aRight", equal: "aEqual", wrong: "aWrong", eSign: "aESign", eFactor: "aEFactor", eNone: "aENone" };
const wayText = (o) => typeof o === "string" ? t(IDS[o]) : o.std ? nb(V(o)) : term(o.d, o.k, o.e - o.k);
const ASK = { sciBig: "qSci", sciSmall: "qSci", one: "qSci", stdBig: "qStd", stdSmall: "qStd", size: "qSize", which: "qWhich", judge: "qJudge", sign: "qSign", fix: "qFix" };
function newRound() { P = { i: 0, marks: [], q: N.question(N.PLAN[0]), choice: null }; drawPractice(); }

/* What is wrong (or right) with one way of writing the number. */
function reason(o, q) {
  const v = V(o), n = V(q.n);
  if (o.std) return t("rStd", { v, w: term(o.d, 0, o.e), n: term(q.n.d, 0, q.n.e) });
  const w = wayText(o), f = F(o.d, o.k);
  if (o.e !== q.n.e) return t("rVal", { w, v, n });
  return t(o.k > 0 ? "rTen" : o.k < 0 ? "rOne" : "rGood", { w, f });
}
function explain(q, choice) {
  const { d, e } = q.n, lines = [];
  if (typeof choice === "object" && choice !== q.answer) lines.push(reason(choice, q));
  if (q.type === "judge" || q.type === "sign") lines.push(reason(q.wrote, q));
  lines.push(t(e > 0 ? "rB" : e < 0 ? "rS" : "rM", { n: V(q.n), f: F(d, 0), t: times(Math.abs(e)), p: P10(0) }));
  return lines.map((x) => `<p>${x}</p>`).join("") + `<p class="math">${nb(V(q.n))} ${nb(`= ${term(d, 0, e)}`)}</p>`;
}
function drawPractice() {
  if (!P) return;
  const { q, i, marks } = P, right = marks.filter(Boolean).length, over = P.choice !== null;
  if (i === ROUND) return drawScore(right);
  const n = q.type.startsWith("std") ? term(q.n.d, 0, q.n.e) : nb(V(q.n)), w = q.wrote && wayText(q.wrote);
  const long = typeof q.options[0] === "string";
  $("#pcard").innerHTML = `<div class="topline"><span>${t("qn", { n: i + 1, m: ROUND })}</span><span>${t("nRight", { n: right })}</span></div>
<div class="dots" aria-hidden="true">${N.PLAN.map((_, k) => `<i class="${k < marks.length ? (marks[k] ? "y" : "n") : k === i ? "at" : ""}"></i>`).join("")}</div>
<p id="ask" tabindex="-1">${t(ASK[q.type], { n, w })}</p>
<div id="ans" class="${long ? "long" : ""}">${q.options.map((o, k) => `<button class="pick${over && o === q.answer ? " good" : over && o === P.choice ? " bad" : ""}" data-pick="${k}"${over ? " disabled" : ""}>${over && o === q.answer ? "✓ " : over && o === P.choice ? "✗ " : ""}${wayText(o)}</button>`).join("")}</div>
<div id="fb" aria-live="polite"></div>`;
  $$("[data-pick]").forEach((b) => b.onclick = () => answer(q.options[+b.dataset.pick]));
  if (!over) return;
  const won = P.choice === q.answer;
  $("#fb").innerHTML = `<div class="note ${won ? "ok" : "no"}"><p class="t">${t(won ? "yay" : "notYet")}</p>${explain(q, P.choice)}<div class="tilebox"></div></div><div class="row"><button class="primary" id="go">${t(i + 1 === ROUND ? "finish" : "nextQ")}</button></div>`;
  const m = N.tiles(q.n), toStd = q.type.startsWith("std");
  new HopStrip($("#fb .tilebox")).set({ text: m.text, from: toStd ? m.sci : m.std, at: toStd ? m.std : m.sci, ghost: "faint", say: hops(Math.abs(q.n.e)) });
  $("#go").onclick = () => {
    P.i += 1;
    P.choice = null;
    if (P.i < ROUND) P.q = N.question(N.PLAN[P.i]);
    drawPractice();
    $("#ask")?.focus({ preventScroll: true });
    $("#pcard").scrollIntoView({ block: "nearest" });
    if (P.i === ROUND) { tune([523, 659, 784, 1047, 1319], .2, .12); confetti($(".stars")); $("#again").focus({ preventScroll: true }); }
  };
}
function answer(o) {
  P.choice = o;
  const won = o === P.q.answer;
  P.marks.push(won);
  if (won) tune([523, 659, 784, 1047]); else tune([330, 262], .18, .14);
  drawPractice();
  if (won) confetti($("#ans .good"));
  $("#go").focus({ preventScroll: true });
  $("#go").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
}
function drawScore(right) {
  const stars = right >= 9 ? 3 : right >= 7 ? 2 : right >= 4 ? 1 : 0, star = (on) => `<svg viewBox="0 0 24 24" class="${on ? "on pop" : ""}"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>`;
  $("#pcard").innerHTML = `<div class="score"><h2>${t("done")}</h2><div class="stars" aria-hidden="true">${[1, 2, 3].map((i) => star(i <= stars)).join("")}</div><p class="say">${t("doneN", { n: `<b class="v">${right}</b>`, m: ROUND })}</p><p>${t(right >= 7 ? "tip3" : "tip1")}</p><button class="primary" id="again">${t("again")}</button></div>`;
  $("#again").onclick = () => { newRound(); $("#ask").focus({ preventScroll: true }); };
}
function confetti(from) {
  if (calm.matches || !from) return;
  const { left, top, width } = from.getBoundingClientRect();
  for (let i = 0; i < 26; i += 1) {
    const bit = document.createElement("i");
    bit.className = "bit";
    bit.style.cssText = `left:${left + width / 2}px;top:${top}px;background:${["#3b82f6", "#ffc93c", "#22b573", "#ec4899"][i % 4]};--x:${Math.random() * 360 - 180}px;--y:${Math.random() * -220 + 40}px;--r:${Math.random() * 720}deg`;
    setTimeout(() => bit.remove(), 1200);
    document.body.append(bit);
  }
}

/* ---------- Tabs, guide, language ---------- */
const TABS = ["sci", "std", "prac"], lessons = [new Lesson("sci"), new Lesson("std")];
function openTab(name) {
  TABS.forEach((s) => { $("#" + s).hidden = s !== name; $("#t-" + s).setAttribute("aria-selected", s === name); });
  lessons.forEach((l) => l.stop());
  if (name === "prac" && !P) newRound();
}
$$(".tab").forEach((b, i, all) => {
  b.onclick = () => openTab(b.dataset.t);
  b.onkeydown = (e) => {
    const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (d) { const next = all[(i + d + all.length) % all.length]; next.focus(); next.click(); }
  };
});
$("#guide").onclick = () => $("#gd").showModal();
$("#gx").onclick = () => $("#gd").close();
$("#gd").onclick = (e) => { if (e.target === $("#gd")) $("#gd").close(); };
function setLang(l) {
  LG = CODES.includes(l) ? l : "en";
  document.documentElement.lang = LG;
  $("#lang").value = LG;
  store("notation-lang", LG);
  $$("[data-i]").forEach((e) => { e.innerHTML = t(e.dataset.i); });
  $$("[data-ia]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.ia)));
  $("#gl").innerHTML = [1, 2, 3, 4].map((n) => `<li>${t("g" + n)}</li>`).join("");
  soundText();
  lessons.forEach((l) => { l.showError(); l.draw(); });
  drawPractice();
}
$("#lang").onchange = (e) => setLang(e.target.value);
lessons.forEach((l) => { l.load({ d: "45", e: 4 }); l.fill(); });
setLang(store("notation-lang") || "en");
}
