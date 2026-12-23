/* The Exponents simulation. The math is in math.js and every word is in words.js. */
{
const M = window.ExpMath, WORDS = window.EXPONENT_WORDS;
const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
const CODES = ["en", "vi", "es", "km", "hmn"];
let LG = "en";
const word = (k, l) => WORDS[k][CODES.indexOf(l)];
const t = (k, v = {}) => word(k, LG).replace(/\{(\w+)\}/g, (_, n) => v[n]);
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const calm = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- Sound ---------- */
let soundOn = store("exponents-sound") !== "0", rang = false;
const beep = (f, d, wait) => { rang = true; if (soundOn) SimKit.note(f, d, wait); };
const tune = (notes, d = .14, gap = .09) => notes.forEach((f, i) => beep(f, d, i * gap));
document.addEventListener("click", () => { rang = false; }, true);
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b && !rang && !b.matches("[data-quiet]")) tune(b.matches(".tab") ? [587, 740] : b.matches(".primary") ? [523, 784] : [560]);
});
function soundText() {
  const b = $("#snd"), s = t(soundOn ? "sndOn" : "sndOff");
  b.innerHTML = SimKit.icon(soundOn ? "soundOn" : "soundOff");
  b.title = s;
  b.setAttribute("aria-label", s);
  b.setAttribute("aria-pressed", soundOn);
}
$("#snd").onclick = () => { soundOn = !soundOn; store("exponents-sound", soundOn ? "1" : "0"); soundText(); };

/* ---------- Pieces of math ---------- */
const S = M.show;
const nb = (s) => `<span class="nb">${s}</span>`;
const A = (a) => `<span class="f">${typeof a === "number" ? S(a) : a}</span>`;                     // a base (blue)
const B = (b) => `<span class="r">${typeof b === "number" ? S(b) : b}</span>`;                     // a second base (green)
const X = (x) => `<b class="p">${typeof x === "number" ? S(x) : x}</b>`;                           // an exponent on the line
const up = (x) => `<sup class="p">${typeof x === "number" ? S(x) : x}</sup>`;                      // an exponent up high
const P = (a, x) => `<b class="nb">${A(a)}${up(x)}</b>`;
const Q = (b, x) => `<b class="nb">${B(b)}${up(x)}</b>`;
const fr = (top, low) => `<span class="fr"><span>${top}</span><span>${low}</span></span>`;
const V = (v) => `<b class="v">${v.d === 1 ? S(v.n) : (v.n < 0 ? "−" : "") + fr(S(Math.abs(v.n)), S(v.d))}</b>`;
const num = (n, d = 1) => V({ n, d });
const root = (y, inside) => `<b class="rt">${y === 2 ? "" : `<sup class="ix p">${y}</sup>`}√<span class="in">${inside}</span></b>`;
const eq = (...parts) => parts.map((p, i) => nb((i ? "= " : "") + p)).join(" ");
const mult = (list) => list.map((n) => (n < 0 ? `(${S(n)})` : S(n))).join(" × ");

/* ---------- Tiles ---------- */
/* A piece of the picture is { h: html, w: width in tiles }. Tiles have a key, so the same tile can slide to its next place. */
const tile = (key, label, cls = "", count = 0) => ({ w: 1, h: `<span class="tile ${cls}" data-k="${key}"${count ? ` data-c="${count}"` : ""}>${typeof label === "number" ? S(label) : label}</span>` });
const op = (s = "×", wide = false) => ({ w: wide ? .55 : .36, h: `<i class="op${wide ? " w" : ""}">${s}</i>` });
const paren = (s) => ({ w: .3, h: `<i class="par">${s}</i>` });
const equals = (html, w) => ({ w: w + .55, h: `<i class="op w">=</i><span class="res">${html}</span>` });
const chain = (tiles, sign = "×") => tiles.flatMap((x, i) => (i ? [op(sign), x] : [x]));
const line = (items, cls = "") => ({ w: items.reduce((n, i) => n + i.w, 0), h: `<div class="tr ${cls}">${items.map((i) => i.h).join("")}</div>` });
const over = (top, low) => ({ w: Math.max(top.w, low.w), h: `<div class="frac">${top.h}<div class="line"></div>${low.h}</div>` });
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const picture = (say, height, ...rows) => `<div class="stage" role="img" aria-label="${say}"><div class="st" style="--u:${Math.max(...rows.map((r) => r.w)).toFixed(2)};--h:${height}em">${rows.map((r) => r.h).join("")}</div></div>`;
/* The equation as plain text, for screen readers: 2^3 × 2^2 */
const plain = (html) => html.replace(/<span class="fr"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g, "($1)/($2)").replace(/<sup class="ix[^>]*>(\d+)<\/sup>√/g, "$1√").replace(/<sup[^>]*>(.*?)<\/sup>/g, "^($1)").replace(/<[^>]*>/g, "").replace(/\^\((\d+)\)/g, "^$1").replace(/"/g, "");

/* Puts a new picture in a box. Tiles that were there before slide to their new place, and new ones pop in. */
function paint(box, html, move = true) {
  const old = new Map([...box.querySelectorAll("[data-k]")].map((e) => [e.dataset.k, e.getBoundingClientRect()]));
  box.innerHTML = html;
  if (!move || calm.matches || !old.size) return;
  let fresh = 0;
  box.querySelectorAll("[data-k]").forEach((e) => {
    const from = old.get(e.dataset.k), to = e.getBoundingClientRect();
    if (!from) e.animate([{ transform: "scale(0)" }, { transform: "scale(1.12)", offset: .7 }, { transform: "none" }], { duration: 380, delay: fresh++ * 45, fill: "backwards", easing: "ease-out" });
    else if (Math.abs(from.x - to.x) + Math.abs(from.y - to.y) > 1) e.animate([{ transform: `translate(${from.x - to.x}px,${from.y - to.y}px) scale(${from.width / to.width})`, transformOrigin: "0 0" }, { transform: "none", transformOrigin: "0 0" }], { duration: 650, easing: "cubic-bezier(.3,.8,.3,1)" });
  });
}

/* ---------- Parts both lesson tabs use ---------- */
/* A colored box with the name on top, then arrow down, number, arrow up. Arrows, because − 3 + looks like math.
   next(by) gives the new number or null at the end; set(value) uses it. */
class Stepper {
  constructor(box, { label, color, value, next, set, show = S }) {
    Object.assign(this, { label, value, next, show });
    this.el = document.createElement("div");
    this.el.className = `stepbox ${color}`;
    this.el.setAttribute("role", "group");
    this.el.innerHTML = `<span class="name"></span><button type="button">${SimKit.icon("down")}</button><output class="num" aria-live="polite"></output><button type="button">${SimKit.icon("up")}</button>`;
    this.b = [...this.el.querySelectorAll("button")];
    this.b.forEach((b, i) => b.onclick = () => {
      set(this.next(i ? 1 : -1));
      if (b.disabled) this.b[1 - i].focus({ preventScroll: true });   // a button at its limit can't keep the focus
    });
    box.append(this.el);
  }
  draw() {
    const name = this.label();
    this.el.querySelector("span").innerHTML = name;
    this.el.querySelector("output").textContent = this.show(this.value());
    const said = plain(name);
    this.el.setAttribute("aria-label", said);
    this.b.forEach((b, i) => { b.disabled = this.next(i ? 1 : -1) === null; b.setAttribute("aria-label", t(i ? "more" : "less", { n: said })); });
  }
}
/* Previous, Play, Next, Start over. draw(at, moved) shows step at. */
const players = [];
class Player {
  constructor(box, { first = 1, last, wait = 1900, draw }) {
    Object.assign(this, { first, last, wait, show: draw, at: first });
    box.innerHTML = `<button data-go="-1">${SimKit.icon("prev")}<span data-i="prev"></span></button><button class="primary playb"></button><button data-go="1"><span data-i="next"></span>${SimKit.icon("next")}</button><button class="again">${SimKit.icon("replay")}<span data-i="reset"></span></button>`;
    this.q = (s) => box.querySelector(s);
    box.querySelectorAll("[data-go]").forEach((b) => b.onclick = () => { this.stop(); this.go(this.at + +b.dataset.go); if (b.disabled) this.q(".playb").focus({ preventScroll: true }); });
    this.q(".again").onclick = () => { this.stop(); this.go(this.first); this.q(".playb").focus({ preventScroll: true }); };
    this.q(".playb").onclick = () => this.play();
    players.push(this);
  }
  go(at, sound = true) {
    this.at = Math.min(this.last(), Math.max(this.first, at));
    if (sound) { if (this.at === this.last()) tune([523, 659, 784], .16, .1); else beep(440 * 2 ** (this.at * 2 / 12), .1); }
    this.draw(true);
  }
  play() {
    if (this.timer) return this.stop();
    if (this.at === this.last()) this.go(this.first);
    const next = () => {
      this.timer = 0;
      if (this.at < this.last()) this.go(this.at + 1);
      if (this.at < this.last()) this.timer = setTimeout(next, this.wait);
      this.buttons();
    };
    this.timer = setTimeout(next, 600);
    this.buttons();
  }
  stop() { if (this.timer) { clearTimeout(this.timer); this.timer = 0; this.buttons(); } }
  buttons() {
    const mode = this.timer ? "pause" : "play";
    this.q(".playb").innerHTML = SimKit.icon(mode) + `<span>${t(mode)}</span>`;
    this.q("[data-go='-1']").disabled = this.q(".again").disabled = this.at === this.first;
    this.q("[data-go='1']").disabled = this.at === this.last();
  }
  draw(moved = false) { this.show(this.at, moved); this.buttons(); }
}
const clamp = (v, lo, hi) => (v < lo || v > hi ? null : v);

/* ---------- Tab 1: What is an exponent? ---------- */
$("#what").innerHTML = `<div class="card">
  <h2 data-i="h1"></h2><p class="sub" data-i="p1"></p>
  <div class="steppers"></div>
  <div class="tilebox"></div>
  <p class="big eq"></p>
  <div class="ctrl"></div>
  <div class="note" aria-live="polite" id="w-say"></div>
  <div class="words"></div>
</div>
<div class="card"><h2 data-i="h3"></h2><p class="sub" data-i="p3"></p>
  <div class="steppers" id="l-base"></div><div class="ladder" id="ladder"></div><div class="ctrl" id="l-ctrl"></div><div class="note status" aria-live="polite" id="l-say"></div></div>
<div class="card"><h2 data-i="h2"></h2><div class="duo" id="mix"></div></div>`;

const W = { a: 2, e: 3 };
const wPlay = new Player($("#what .ctrl"), { last: () => W.e, wait: 1000, draw(at, moved) {
  const row = line([...chain(many(at, (i) => tile("w" + i, W.a, "", i + 1))), equals(S(W.a ** at), .3 * S(W.a ** at).length + .3)], "n");
  const done = at === W.e;
  paint($("#what .tilebox"), picture(`${mult(many(at, () => W.a))} = ${S(W.a ** at)}`, 3, row), moved);
  const e = $("#what .eq");
  e.classList.toggle("done", done);
  e.innerHTML = done ? eq(P(W.a, W.e), num(W.a ** W.e)) : eq(P(W.a, W.e), "?");
  $("#w-say").innerHTML = `<p class="t">${done ? t("built", { p: P(W.a, W.e), e: X(W.e), a: A(W.a) }) : t("soFar", { n: X(at), e: X(W.e) })}</p>`;
  $("#what .words").innerHTML = [["base", A(W.a), "dBase"], ["expo", X(W.e), "dExpo"], ["power", P(W.a, W.e), "dPower"]].map(([k, m, d]) => {
    const en = word(k, "en");
    return `<div><h3 class="vterm"><span>${t(k)}${t(k).toLowerCase() === en.toLowerCase() ? "" : `<small lang="en">${en}</small>`}</span>${SimKit.sayButton(en, t("hear", { w: en }))}</h3><p class="big">${m}</p><p>${t(d)}</p></div>`;
  }).join("");
} });
const wSteps = [
  new Stepper($("#what .steppers"), { label: () => t("base"), color: "f", value: () => W.a, next: (by) => clamp(W.a + by, 1, 10), set: (v) => { W.a = v; wChange(); } }),
  new Stepper($("#what .steppers"), { label: () => t("expo"), color: "p", value: () => W.e, next: (by) => clamp(W.e + by, 1, 6), set: (v) => { W.e = v; wChange(); } }),
];
function wChange() { wPlay.stop(); wPlay.at = W.e; wPlay.draw(true); wSteps.forEach((s) => s.draw()); }

/* The pattern going down: one tile less each time, so divide by the base. */
const L = { a: 2 }, ROWS = [3, 2, 1, 0, -1, -2];
const lPlay = new Player($("#l-ctrl"), { last: () => ROWS.length, wait: 2600, draw(at) {
  const a = L.a, e = ROWS[at - 1];
  $("#ladder").innerHTML = ROWS.map((x, i) => {
    const on = i < at, cls = i === at - 1 ? "now" : on ? "" : "hid", v = M.pow(a, x);
    const tiles = line(chain(many(Math.abs(x), (k) => tile(`l${i}-${k}`, a))));
    const pic = x > 0 ? tiles : x === 0 ? line([tile("l1", 1, "one")]) : over(line([tile("l1", 1, "one")]), tiles);
    return `<div class="${cls}">${P(a, x)}</div><div class="${cls}">${on ? picture(plain(V(v)), 0, { ...pic, w: Math.max(pic.w, 4) }) : ""}</div><div class="${cls}">${i ? `<span class="by">÷ ${S(a)}</span>` : ""}${on ? V(v) : "?"}</div>`;
  }).join("");
  const box = $("#l-say"), w = { a: A(a), p: P(a, e), n: X(Math.abs(e)), v: V(M.pow(a, e)), u: at > 1 ? V(M.pow(a, e + 1)) : "", f: fr(1, P(a, -e)) };
  box.classList.toggle("ok", at === ROWS.length);
  box.innerHTML = `<p class="t">${t(at === 1 ? "down1" : e > 0 ? "down" : e === 0 ? "downZero" : "downNeg", w)}</p>${at === ROWS.length ? `<p class="math">${eq(P("a", 0), 1)} &nbsp; ${eq(P("a", "−n"), fr(1, P("a", "n")))} &nbsp; ${nb(`(${A("a")} ≠ 0)`)}</p>` : ""}`;
} });
const lStep = new Stepper($("#l-base"), { label: () => t("base"), color: "f", value: () => L.a, next: (by) => clamp(L.a + by, 2, 10), set: (v) => { L.a = v; lPlay.stop(); lPlay.draw(); lStep.draw(); } });

function drawMix() {
  const small = (say, ...items) => picture(say, 0, line(items));
  const twos = (s) => chain(many(3, (i) => tile("m" + i, 2)), s), neg = (n) => many(4, (i) => tile("m" + i, n));
  const card = (rows) => `<div class="pair">${rows.map(([m, pic, k]) => `<div><p class="big">${m}</p>${pic}<p>${t(k)}</p></div>`).join("")}</div>`;
  const minus = { w: .55, h: '<i class="op w">−</i>' };
  $("#mix").innerHTML = card([
    [eq(P(2, 3), num(8)), small("2 × 2 × 2 = 8", ...twos("×")), "mix1"],
    [eq(`<b>${A(2)} × ${X(3)}</b>`, num(6)), small("2 + 2 + 2 = 6", ...twos("+")), "mix2"],
  ]) + card([
    [eq(P(`(−2)`, 4), num(16)), small("(−2) × (−2) × (−2) × (−2) = 16", ...chain(neg(-2))), "mix3"],
    [eq(`<b>−${P(2, 4)}</b>`, num(-16)), small("−(2 × 2 × 2 × 2) = −16", minus, paren("("), ...chain(neg(2)), paren(")")), "mix4"],
  ]);
}

/* ---------- Tab 2: the eight rules ---------- */
const a = A("a"), b = B("b"), x = "x", y = "y";
const FORMULA = {
  product: [`${P(a, x)} · ${P(a, y)}`, P(a, "x + y")],
  quotient: [`${P(a, x)} ÷ ${P(a, y)}`, P(a, "x − y")],
  power: [`<b>(${P(a, x)})${up(y)}</b>`, P(a, "xy")],
  pprod: [`<b>(${a}${b})${up(x)}</b>`, `${P(a, x)}${Q(b, x)}`],
  pfrac: [`<b>(${fr(a, b)})${up(x)}</b>`, fr(P(a, x), Q(b, x))],
  zero: [P(a, 0), "1"],
  neg: [P(a, "−x"), fr(1, P(a, x))],
  root: [P(a, "x/y"), root("y", P(a, x))],
};
const LIMIT = { quotient: "a0", zero: "a0", neg: "a0", pfrac: "b0", root: "aPos" };

/* The fraction picture of the quotient, zero and negative rules. Pairs cancel, then what is left counts. */
function division(n, x, y, stage) {
  const off = stage > 1 ? Math.min(x, y) : 0;
  const row = (side, k) => line([...chain(many(k, (i) => tile(side + i, n, i < off ? "x" : ""))), ...(side === "t" && k === off ? [op("→"), tile("one", 1, "one")] : [])]);
  return over(row("t", x), row("u", y));
}
/* Each rule in three steps: eq is the equation, pic the tiles, w the numbers for the sentences in words.js. */
const RULE = {
  product: {
    eq: (p, s) => [`${P(p.a, p.x)} · ${P(p.a, p.y)}`, ...(s < 3 ? ["?"] : [P(p.a, `${p.x} + ${p.y}`), P(p.a, p.x + p.y)])],
    pic: ({ a, x, y }, s) => {
      const T = (g, n, plus) => many(n, (i) => tile(g + i, a, "", s === 3 ? i + 1 + plus : 0));
      return [5, s === 1 ? line([...chain(T("p", x, 0)), op(""), op("·", true), op(""), ...chain(T("q", y, 0))]) : line(chain([...T("p", x, 0), ...T("q", y, x)]), "n")];
    },
    w: (p) => ({ p: P(p.a, p.x), q: P(p.a, p.y), n: X(p.x + p.y) }),
  },
  quotient: {
    eq: (p, s) => [`${P(p.a, p.x)} ÷ ${P(p.a, p.y)}`, ...(s < 3 ? ["?"] : [P(p.a, `${p.x} − ${p.y}`), P(p.a, p.x - p.y), ...(p.x < p.y ? [fr(1, P(p.a, p.y - p.x))] : [])])],
    pic: ({ a, x, y }, s) => [6, division(a, x, y, s)],
    w: (p) => ({ n: X(p.x - p.y), m: X(Math.abs(p.x - p.y)) }),
    last: (p) => (p.x > p.y ? "quotient3" : p.x === p.y ? "quotient3z" : "quotient3n"),
  },
  power: {
    eq: (p, s) => [`<b>(${P(p.a, p.x)})${up(p.y)}</b>`, ...(s < 3 ? ["?"] : [P(p.a, `${p.x} × ${p.y}`), P(p.a, p.x * p.y)])],
    pic: ({ a, x, y }, s) => [s === 1 ? 8 : 0, ...many(s === 1 ? 1 : y, (r) => line([paren("("), ...chain(many(x, (i) => tile(`r${r}-${i}`, a, "", s === 3 ? r * x + i + 1 : 0))), paren(")")], s === 3 ? "n" : ""))],
    w: (p) => ({ p: P(p.a, p.x), n: X(p.x * p.y) }),
  },
  pprod: {
    eq: (p, s) => [`<b>(${A(p.a)} × ${B(p.b)})${up(p.x)}</b>`, ...(s < 3 ? ["?"] : [`${P(p.a, p.x)} × ${Q(p.b, p.x)}`, `${num(p.a ** p.x)} × ${num(p.b ** p.x)}`])],
    pic: ({ a, b, x }, s) => {
      const Ta = (i) => tile("a" + i, a, "", s === 3 ? i + 1 : 0), Tb = (i) => tile("b" + i, b, "b", s === 3 ? i + 1 : 0);
      return [6, ...(s === 1 ? many(x, (i) => line([paren("("), Ta(i), op(), Tb(i), paren(")")])) : [line(chain(many(x, Ta)), "n"), line(chain(many(x, Tb)), "n")])];
    },
    w: (p) => ({ b: B(p.b) }),
  },
  pfrac: {
    eq: (p, s) => [`<b>(${fr(A(p.a), B(p.b))})${up(p.x)}</b>`, ...(s < 3 ? ["?"] : [fr(P(p.a, p.x), Q(p.b, p.x)), ...(M.value("pfrac", p).d === p.b ** p.x ? [] : [`<b class="v">${fr(S(p.a ** p.x), S(p.b ** p.x))}</b>`])])],
    pic: ({ a, b, x }, s) => {
      const Ta = (i) => tile("a" + i, a, "", s === 3 ? i + 1 : 0), Tb = (i) => tile("b" + i, b, "b", s === 3 ? i + 1 : 0);
      if (s > 1) return [6, over(line(chain(many(x, Ta)), "n"), line(chain(many(x, Tb)), "n"))];
      return [6, line(chain(many(x, (i) => ({ w: 1, h: over(Ta(i), Tb(i)).h }))))];
    },
    w: (p) => ({ b: B(p.b) }),
  },
  zero: {
    eq: (p, s) => [P(p.a, 0), ...(s === 3 ? [] : [P(p.a, `${p.x} − ${p.x}`), `${P(p.a, p.x)} ÷ ${P(p.a, p.x)}`])],
    pic: ({ a, x }, s) => [6, division(a, x, x, s)],
    w: (p) => ({ p: P(p.a, p.x), z: P(p.a, 0) }),
  },
  neg: {
    eq: (p, s) => [P(p.a, -p.x), ...(s === 3 ? [fr(1, P(p.a, p.x))] : [P(p.a, `2 − ${p.x + 2}`), `${P(p.a, 2)} ÷ ${P(p.a, p.x + 2)}`])],
    pic: ({ a, x }, s) => [6, division(a, 2, x + 2, s)],
    w: (p) => ({ p: P(p.a, 2), q: P(p.a, p.x + 2), m: X(p.x + 2), z: P(p.a, -p.x), f: V(M.pow(p.a, -p.x)) }),
  },
  root: {
    eq: ({ r, x, y }, s) => {
      const n = r ** y, one = `<b class="nb">${A(n)}${up(`1/${y}`)}</b>`;
      return s === 1 ? [`<b>(${one})${up(y)}</b>`, P(n, 1), A(n)] : s === 2 ? [one, root(y, A(n)), num(r)] : [P(n, `${x}/${y}`), ...(x === 1 ? [] : [root(y, P(n, x))]), root(y, S(n ** x))];
    },
    pic: ({ r, x, y }, s) => [3, line([...chain(many(s < 3 ? y : x, (i) => tile("h" + i, s === 1 ? "?" : r, s === 1 ? "q" : "v", s === 3 ? i + 1 : 0))), equals(S(s < 3 ? r ** y : r ** x), .35 * String(s < 3 ? r ** y : r ** x).length + .3)], "n")],
    w: ({ r, x, y }) => ({ a: A(r ** y), u: P(r ** y, `1/${y}`), z: P(r ** y, `${x}/${y}`), r: num(r), t: root(y, A(r ** y)), l: mult(many(y, () => r)), v: num(r ** x) }),
  },
};
const equation = (rule, p, s) => { const parts = RULE[rule].eq(p, s); return eq(...parts, ...(s === 3 ? [V(M.value(rule, p))] : [])); };
const ruleSay = (rule, p, s) => t(s === 3 && RULE[rule].last ? RULE[rule].last(p) : rule + s, { a: A(p.a), x: X(p.x), y: X(p.y), ...RULE[rule].w(p) });
const rulePic = (rule, p, s) => { const [h, ...rows] = RULE[rule].pic(p, s); return picture(plain(equation(rule, p, s)), h, ...rows); };

const R = { rule: "product", p: Object.fromEntries(Object.entries(M.RULES).map(([k, r]) => [k, { ...r.start }])) };
$("#rules").innerHTML = `<div class="pickr" role="group" data-ia="rules">${Object.keys(FORMULA).map((k) => `<button data-r="${k}">${nb(eq(...FORMULA[k]))}<small data-i="n_${k}"></small></button>`).join("")}</div>
<div class="card" id="rcard"><div class="rhead"><div><h2></h2><p class="tag" data-i="further"></p></div><p class="big" id="r-f"></p></div><p class="hint" id="r-lim"></p>
  <div class="steppers"></div><p class="big eq"></p><div class="tilebox"></div><div class="ctrl"></div><div class="note status" aria-live="polite"></div></div>`;
const rq = (s) => $("#rcard " + s);
let rSteps = [];
const rPlay = new Player(rq(".ctrl"), { last: () => 3, wait: 3200, draw(s, moved) {
  const p = R.p[R.rule], e = rq(".eq");
  e.innerHTML = equation(R.rule, p, s);
  e.classList.toggle("done", s === 3);
  paint(rq(".tilebox"), rulePic(R.rule, p, s), moved);
  const box = rq(".status");
  box.classList.toggle("ok", s === 3);
  box.innerHTML = `<p class="hint" style="margin:0">${t("stepN", { n: s, m: 3 })}</p><p class="t">${ruleSay(R.rule, p, s)}</p>`;
} });
function drawRule() {
  const k = R.rule, lim = LIMIT[k];
  $$("[data-r]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.r === k));
  rq("h2").textContent = t("n_" + k);
  rq(".tag").hidden = k !== "root";
  $("#r-f").innerHTML = eq(...FORMULA[k]);
  $("#r-lim").innerHTML = lim ? t(lim, { a: A("a"), b: B("b") }) : "";
  $("#r-lim").hidden = !lim;
  rSteps.forEach((s) => s.draw());
  rPlay.draw();
}
function openRule(k) {
  rPlay.stop();
  R.rule = k;
  rq(".steppers").innerHTML = "";
  rq(".tilebox").innerHTML = "";
  const p = R.p[k];
  rSteps = Object.keys(p).map((n) => new Stepper(rq(".steppers"), {
    label: () => (n === "x" || n === "y" ? `${t("expo")} ${X(n)}` : `${t("base")} ${n === "b" ? B("b") : A("a")}`),
    color: n === "x" || n === "y" ? "p" : n === "b" ? "r" : "f",
    value: () => p[n], show: (v) => S(n === "r" ? v ** p.y : v),
    next: (by) => M.step(k, p, n, by),
    set: (v) => { p[n] = v; rPlay.stop(); rSteps.forEach((s) => s.draw()); rPlay.draw(true); },
  }));
  if (k === "pfrac" || k === "pprod") rSteps.forEach((s, i) => { if (i < 2) s.label = () => (i ? B("b") : A("a")); });
  rPlay.at = 1;
  drawRule();
}
$$("[data-r]").forEach((b) => b.onclick = () => { openRule(b.dataset.r); $("#rcard").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" }); });

/* ---------- Practice ---------- */
let G = null;
const ROUND = M.PLAN.length;
function newRound() { G = { i: 0, marks: [], q: M.question(M.PLAN[0]), choice: null }; drawPractice(); }
const base = (n) => (n < 0 ? `(${S(n)})` : n);
function show(o) {
  switch (o.f) {
    case "num": return o.d === 1 ? S(o.n) : fr(S(o.n), S(o.d));
    case "pow": return nb(`${S(o.a)}<sup>${S(o.e)}</sup>`);
    case "row": return mult(o.list);
    case "two": { const p = (n, e) => (e === 1 ? n : `${n}<sup>${e}</sup>`); return nb(`${p(o.a, o.x)} ${o.plus ? "+" : "×"} ${p(o.b, o.y)}`); }
    default: return t("m_" + o.k);
  }
}
const signed = (q) => (q.inside ? P(`(${S(-q.a)})`, q.e) : `<b>−${P(q.a, q.e)}</b>`);
function ask(q) {
  if (q.type === "mean") return t("qMean", { p: P(q.a, q.e) });
  if (q.type === "value") return t("qValue", { p: P(q.a, q.e) });
  if (q.type === "sign") return t("qValue", { p: signed(q) });
  if (q.type === "zero") return t("qValue", { p: P(q.p.a, 0) });
  if (q.type === "neg") return t("qValue", { p: P(q.p.a, -q.p.x) });
  const left = RULE[q.rule].eq(q.p, 1)[0];
  return q.type === "mistake" ? t("qMistake", { w: eq(left, P(q.p.a, q.wrote)) }) : t("qSame", { p: nb(left) });
}
function explain(q, choice) {
  const lines = [];
  if (choice.why) {
    const w = choice.why === "wBase" || choice.why === "wBoth" ? { a: choice.w.a, x: choice.w.x }
      : { ...choice.w, p: choice.w.a && choice.w.e !== undefined ? P(base(choice.w.a), choice.w.e) : "", m: choice.w.a && choice.w.e ? mult([choice.w.a, choice.w.e]) : "" };
    lines.push(t(choice.why, { o: `<b>${show(choice)}</b>`, ...w }));
  }
  if (q.rule) {
    if (q.type === "zero" || q.type === "neg") lines.push(ruleSay(q.rule, q.p, 1));
    lines.push(ruleSay(q.rule, q.p, 3));
    return `${lines.map((l) => `<p>${l}</p>`).join("")}${rulePic(q.rule, q.p, 3)}<p class="math">${equation(q.rule, q.p, 3)}</p>`;
  }
  const { a, e } = q, n = q.inside ? -a : a, out = q.type === "sign" && !q.inside;
  lines.push(q.type !== "sign" ? t("built", { p: P(a, e), e: X(e), a: A(a) }) : t(out ? "signOut" : e % 2 ? "signOdd" : "signEven", { b: A(q.inside ? -a : a), p: P(a, e), e: X(e) }));
  const tiles = chain(many(e, (i) => tile("e" + i, n, "", i + 1))), v = (out ? -1 : 1) * n ** e;
  const pic = line(out ? [{ w: .55, h: '<i class="op w">−</i>' }, paren("("), ...tiles, paren(")")] : tiles, "n");
  return `${lines.map((l) => `<p>${l}</p>`).join("")}${picture(`${mult(many(e, () => n))}`, 0, pic)}<p class="math">${eq(q.type === "sign" ? signed(q) : P(a, e), num(v))}</p>`;
}
function drawPractice() {
  if (!G) return;
  const { q, i, marks } = G, right = marks.filter(Boolean).length, over = G.choice !== null;
  if (i === ROUND) return drawScore(right);
  $("#pcard").innerHTML = `<div class="topline"><span>${t("qn", { n: i + 1, m: ROUND })}</span><span>${t("nRight", { n: right })}</span></div>
<div class="dots" aria-hidden="true">${M.PLAN.map((_, k) => `<i class="${k < marks.length ? (marks[k] ? "y" : "n") : k === i ? "at" : ""}"></i>`).join("")}</div>
<p id="ask" tabindex="-1">${ask(q)}</p>
<div id="ans" class="${q.type === "mistake" ? "long" : ""}">${q.options.map((o, k) => `<button class="pick${over && o === q.answer ? " good" : over && o === G.choice ? " bad" : ""}" data-pick="${k}"${over ? " disabled" : ""}>${over && o === q.answer ? "✓ " : over && o === G.choice ? "✗ " : ""}${show(o)}</button>`).join("")}</div>
<div id="fb" aria-live="polite"></div>`;
  $$("[data-pick]").forEach((b) => b.onclick = () => answer(q.options[+b.dataset.pick]));
  if (!over) return;
  const won = G.choice === q.answer;
  $("#fb").innerHTML = `<div class="note mini ${won ? "ok" : "no"}"><p class="t">${t(won ? "yay" : "notYet")}</p>${explain(q, G.choice)}</div><div class="row"><button class="primary" id="go">${t(i + 1 === ROUND ? "finish" : "nextQ")}</button></div>`;
  $("#go").onclick = () => {
    G.i += 1;
    G.choice = null;
    if (G.i < ROUND) G.q = M.question(M.PLAN[G.i]);
    drawPractice();
    $("#ask")?.focus({ preventScroll: true });
    $("#pcard").scrollIntoView({ block: "nearest" });
    if (G.i === ROUND) { tune([523, 659, 784, 1047, 1319], .2, .12); confetti($(".stars")); $("#again").focus({ preventScroll: true }); }
  };
}
function answer(o) {
  G.choice = o;
  const won = o === G.q.answer;
  G.marks.push(won);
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
/* ---------- Vocabulary. The English word stays next to the translation, since classes and tests use it. ---------- */
function drawVocab() {
  const card = (name, text, pic, math) => {
    const en = word(name, "en"), x = t(name);
    return `<div><h3 class="vterm"><span>${x}${x === en ? "" : `<small lang="en">${en}</small>`}</span>${SimKit.sayButton(en, t("hear", { w: en }))}</h3><p>${text}</p>${pic}<p class="big">${math}</p></div>`;
  };
  const row = (n, k, count) => chain(many(k, (i) => tile("v" + i, n, "", count ? i + 1 : 0)));
  const pic = (say, items, cls) => picture(say, 0, line(items, cls));
  const three = pic("2 × 2 × 2", row(2, 3, true), "n"), square = `<div class="grid9">${picture("3 × 3 = 9", 0, ...many(3, (r) => line(many(3, (i) => tile(`s${r}${i}`, "")))))}</div>`;
  const words = [
    ["expo", three, `${P(2, 3)} → ${X(3)}`], ["base", pic("2 × 2 × 2", row(2, 3)), `${P(2, 3)} → ${A(2)}`], ["power", three, eq(P(2, 3), num(8))],
    ["factor", pic("2 × 5 = 10", chain([tile("f", 2), tile("g", 5, "b")])), eq(`${A(2)} × ${B(5)}`, num(10))],
    ["repeat", pic("5 × 5 × 5 × 5", row(5, 4)), eq(P(5, 4), num(625))],
    ["squared", square, eq(P(3, 2), "3 × 3", num(9))], ["cubed", pic("2 × 2 × 2", row(2, 3)), eq(P(2, 3), num(8))],
    ["product", "", eq("4 × 3", num(12))], ["quotient", "", eq("12 ÷ 3", num(4))], ["recip", "", eq(`4 × ${num(1, 4)}`, 1)],
    ["sqrt", pic("3 × 3 = 9", [...row(3, 2), equals("9", .6)]), eq(root(2, A(9)), num(3))], ["root", pic("2 × 2 × 2 = 8", [...row(2, 3), equals("8", .6)]), eq(root(3, A(8)), num(2))],
  ];
  const example = (k) => { const p = k === "root" ? { ...M.RULES.root.start, x: 3 } : M.RULES[k].start; return card("n_" + k, t("r_" + k), rulePic(k, p, 3), eq(...FORMULA[k])); };
  $("#vocab").innerHTML = `<div class="card"><h2>${t("vocab")}</h2><div class="words">${words.map(([k, x, m]) => card("v_" + k, t("d_" + k, { n: 9 }), x, m)).join("")}</div></div>
<div class="card"><h2>${t("rules")}</h2><div class="words">${Object.keys(FORMULA).map(example).join("")}</div></div>`;
}

const TABS = ["what", "rules", "prac", "vocab"];
function openTab(name) {
  TABS.forEach((s) => { $("#" + s).hidden = s !== name; $("#t-" + s).setAttribute("aria-selected", s === name); });
  players.forEach((p) => p.stop());
  if (name === "prac" && !G) newRound();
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
  store("exponents-lang", LG);
  $$("[data-i]").forEach((e) => { e.innerHTML = t(e.dataset.i); });
  $$("[data-ia]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.ia)));
  $("#gl").innerHTML = [1, 2, 3, 4, 5].map((n) => `<li>${t("g" + n)}</li>`).join("");
  soundText();
  drawMix();
  [...wSteps, lStep].forEach((s) => s.draw());
  wPlay.draw();
  lPlay.draw();
  drawRule();
  drawPractice();
  drawVocab();
}
$("#lang").onchange = (e) => setLang(e.target.value);
wPlay.at = W.e;
openRule("product");
setLang(store("exponents-lang") || "en");
}
