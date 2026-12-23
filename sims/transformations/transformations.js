/* The Transformations simulation. The rules are in math.js, the pictures in figure.js and every word in words.js. */
{
const M = window.MoveMath, WORDS = window.MOVE_WORDS, pic = window.movePic;
const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
const CODES = ["en", "vi", "es", "km", "hmn"];
let LG = "en";
const t = (k, v = {}) => WORDS[k][CODES.indexOf(LG)].replace(/\{(\w+)\}/g, (_, n) => v[n]);
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const calm = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- Sound ---------- */
let soundOn = store("moves-sound") !== "0", rang = false;
const beep = (f, d, wait) => { rang = true; if (soundOn) SimKit.note(f, d, wait); };
const tune = (notes, d = .14, gap = .09) => notes.forEach((f, i) => beep(f, d, i * gap));
document.addEventListener("click", () => { rang = false; }, true);
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b && !rang && !b.hasAttribute("data-quiet")) tune(b.matches(".tab") ? [587, 740] : [560]);
});
function soundText() {
  const b = $("#snd"), s = t(soundOn ? "sndOn" : "sndOff");
  b.innerHTML = SimKit.icon(soundOn ? "soundOn" : "soundOff");
  b.title = s;
  b.setAttribute("aria-label", s);
  b.setAttribute("aria-pressed", soundOn);
}
$("#snd").onclick = () => { soundOn = !soundOn; store("moves-sound", soundOn ? "1" : "0"); soundText(); };
// A slide, a turn and a flip each sound different.
const song = (m) => tune(m.k === "t" ? [440, 554, 659] : m.k === "r" ? [494, 587, 698, 587] : [784, 523], .16, m.k === "f" ? .5 : .28);

/* ---------- Pieces of math. x is blue and y is green, also after they trade places. ---------- */
const nb = (s) => `<span class="nb">${s}</span>`;
const tint = (c, x) => `<b class="${c}">${x}</b>`;
const num = (n) => String(n).replace("-", "−");
const point = ([x, y], swapped) => nb(`(${tint(swapped ? "y" : "x", num(x))}, ${tint(swapped ? "x" : "y", num(y))})`);
const plus = (v, n) => `${v}${n === 0 ? " + 0" : n > 0 ? ` + ${n}` : ` − ${-n}`}`;
const out = (m) => {
  if (m.k === "t") return nb(`(${tint("x", plus("x", m.a))}, ${tint("y", plus("y", m.b))})`);
  const X = tint("x", "x"), Y = tint("y", "y"), nX = tint("x", "−x"), nY = tint("y", "−y");
  return nb(`(${{ x: [X, nY], y: [nX, Y], d: [Y, X] }[m.line]?.join(", ") || { 90: [nY, X], 180: [nX, nY], 270: [Y, nX] }[M.ccw(m)].join(", ")})`);
};
const rule = (m) => `${nb(`(${tint("x", "x")}, ${tint("y", "y")}) →`)} ${out(m)}`;
const way = (cw) => t(cw ? "wayCw" : "wayCcw");
const right = (n) => t(n < 0 ? "dL" : "dR", { n: Math.abs(n) }), up = (n) => t(n < 0 ? "dD" : "dU", { n: Math.abs(n) });
// The move in words: "Rotation 90° clockwise"
const say = (m) => m.k === "t" ? `${t("vT")}: ${[m.a && right(m.a), m.b && up(m.b)].filter(Boolean).join(", ")}`
  : m.k === "r" ? t("sayR", { d: m.deg, w: way(m.cw) }) : t("sayF", { l: t("l" + m.line) });
// The rule in words, and why.
function why(m) {
  if (m.k === "t") return [m.a && t(m.a < 0 ? "wL" : "wR"), m.b && t(m.b < 0 ? "wD" : "wU")].filter(Boolean).join(" ") || t("w0");
  if (m.k === "f") return t("w" + m.line);
  const twin = m.deg === 180 ? t("half") : t("twin", { d: 360 - m.deg, w: way(!m.cw) });
  return `${t("w" + M.ccw(m))} ${twin}`;
}

/* ---------- Explore ---------- */
const X = { k: "t", tri: 0, deg: 90, cw: false, line: "y", a: -7, b: 2 };
const move = () => X.k === "t" ? M.fit(M.STARTS[X.tri], X.a, X.b) : X.k === "r" ? { k: "r", deg: X.deg, cw: X.cw } : { k: "f", line: X.line };
const SPIN = (cw) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${cw ? "" : ' style="transform:scaleX(-1)"'}><path d="M21 12a9 9 0 1 1-9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/></svg>`;
const ARROW = (d) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="transform:rotate(${d}deg)"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
$("#picks").innerHTML = ["t", "r", "f"].map((k) => `<button data-k="${k}" data-quiet>${pic(k)}<span class="big"></span><span class="little"></span></button>`).join("");
$$("#picks button").forEach((b) => { b.onclick = () => { X.k = b.dataset.k; drawExplore(); go(); }; });
const fig1 = new Plane($("#fig1"), { drag: slideTo });
function go() { song(move()); fig1.play(); }
// New slide. The image stops at the edge of the grid.
function slideTo(a, b, soft) {
  const old = move(), m = M.fit(M.STARTS[X.tri], a, b);
  if (m.a === old.a && m.b === old.b) return;
  X.a = m.a;
  X.b = m.b;
  beep(440 * 2 ** ((m.a + m.b) / 24), .06);
  if (soft) fig1.glide(m); else { fig1.set({ m }); }
  drawText();
}
function buildControls() {
  const seg = (name, list, on) => `<div class="seg" role="group" aria-label="${t(name)}">${list.map(([v, x]) => `<button data-quiet data-v="${v}" aria-pressed="${String(v) === String(on)}">${x}</button>`).join("")}</div>`;
  const box = $("#ctrl");
  if (X.k === "t") {
    const step = (c, name, less, more, l, r) => `<div class="stepper ${c}" role="group" aria-label="${name}"><button data-quiet data-d="${less}" aria-label="${t(l)}">${ARROW(c === "x" ? 180 : 90)}</button><output></output><button data-quiet data-d="${more}" aria-label="${t(r)}">${ARROW(c === "x" ? 0 : -90)}</button></div>`;
    box.innerHTML = `<div class="steps">${step("x", t("lr"), "-1,0", "1,0", "goL", "goR")}${step("y", t("ud"), "0,-1", "0,1", "goD", "goU")}</div><p class="sub">${t("drag")}</p>`;
    box.querySelectorAll("[data-d]").forEach((b) => { b.onclick = () => {
      const [a, y] = b.dataset.d.split(",").map(Number), m = move();
      slideTo(m.a + a, m.b + y, true);
      if (b.disabled) b.parentNode.querySelector("button:not(:disabled)")?.focus();
    }; });
  } else {
    box.innerHTML = X.k === "r"
      ? seg("vAng", [90, 180, 270].map((d) => [d, `${d}°`]), X.deg) + seg("dir", [[0, `${SPIN(false)}<span>${t("ccw")}</span>`], [1, `${SPIN(true)}<span>${t("cw")}</span>`]], +X.cw)
      : seg("vMir", ["x", "y", "d"].map((l) => [l, t("b" + l)]), X.line);
    box.querySelectorAll("[data-v]").forEach((b) => { b.onclick = () => {
      const v = b.dataset.v, group = [...box.children].indexOf(b.parentNode);
      if (X.k === "f") X.line = v; else if (group) X.cw = v === "1"; else X.deg = +v;
      drawExplore();
      go();
      box.children[group].querySelector(`[data-v="${v}"]`).focus({ preventScroll: true });
    }; });
  }
}
// Everything beside the picture that changes with the move.
function drawText() {
  const m = move(), pts = M.STARTS[X.tri], swap = m.k !== "t" && M.swaps(m);
  $("#xrule").innerHTML = rule(m);
  $("#xwhy").textContent = why(m);
  $("#xtab").innerHTML = `<caption class="hide">${t("corners")}</caption><tbody>${pts.map((p, i) => `<tr><th scope="row">${"ABC"[i]} → ${"ABC"[i]}′</th><td>${point(p)}</td><td aria-hidden="true">→</td><td>${point(M.apply(m, p), swap)}</td></tr>`).join("")}</tbody>`;
  $("#xdiff").textContent = t(m.k === "t" && !m.a && !m.b ? "chNone" : "ch" + m.k);
  if (m.k !== "t") return;
  const r = M.room(pts), [ox, oy] = $$("#ctrl output"), b = $$("#ctrl [data-d]");
  ox.innerHTML = tint("x", m.a ? right(m.a) : "0");
  oy.innerHTML = tint("y", m.b ? up(m.b) : "0");
  b[0].disabled = m.a <= r.a[0]; b[1].disabled = m.a >= r.a[1]; b[2].disabled = m.b <= r.b[0]; b[3].disabled = m.b >= r.b[1];
}
function drawExplore() {
  const V = "v" + X.k.toUpperCase(), en = WORDS[V][0];
  $$("#picks button").forEach((b) => {
    const k = b.dataset.k;
    b.children[1].textContent = t("v" + k.toUpperCase());
    b.children[2].textContent = t("n" + k);
    b.setAttribute("aria-pressed", k === X.k);
  });
  $("#xname").innerHTML = `<span>${t(V)}${LG === "en" || t(V) === en ? "" : ` <small lang="en">${en}</small>`}</span>${SimKit.sayButton(en, t("hear", { w: en }))}`;
  $("#xsay").textContent = t("say" + X.k);
  buildControls();
  fig1.set({ pts: M.STARTS[X.tri], m: move(), dragName: t("dragName") });
  drawText();
}
$("#play").onclick = go;
$("#newtri").onclick = () => {
  X.tri = (X.tri + 1) % M.STARTS.length;
  if (X.k === "t") { const r = M.room(M.STARTS[X.tri]); X.a = Math.abs(r.a[0]) > r.a[1] ? -7 : 7; X.b = Math.abs(r.b[0]) > r.b[1] ? -3 : 3; }
  drawExplore();
  fig1.play();
};

/* ---------- Practice ---------- */
let P, fig3;
const newRound = () => { P = { list: M.round(), n: 0, marks: [], choice: null }; drawPractice(); };
const optText = (q, o) => q.type === "name" ? t("v" + o.toUpperCase()) : q.type === "move" ? say(o) : q.type === "rule" ? rule(o) : point(M.apply(o, q.pts[0]));
const from = (m, p, n) => nb(`${n}${point(p)} → ${n}′${point(M.apply(m, p), m.k !== "t" && M.swaps(m))}`);
// Why the student's choice doesn't work: it names the move that choice really belongs to.
function whyNot(q, o) {
  if (q.type === "name") return t("not" + o.toUpperCase());
  if (q.type === "move") return t("notMove", { d: say(o), p: from(o, q.pts[0], "A") });
  return t("notIt", { v: optText(q, o), d: say(o) });
}
function reason(q) {
  if (q.type === "name") return `<p>${t("yes" + q.m.k.toUpperCase())}</p>`;
  const p = q.pts[0];
  return `<p>${why(q.m)}</p><p>${rule(q.m)}</p><p>${from(q.m, p, q.type === "point" ? "P" : "A")}</p>`;
}
function drawPractice() {
  const good = P.marks.filter(Boolean).length;
  if (P.n === P.list.length) return drawScore(good);
  const q = P.list[P.n], over = P.choice !== null, told = q.type === "point" || q.type === "rule";
  const ask = t({ name: "qName", move: "qMove", point: "qPoint", rule: "qRule" }[q.type], { p: point(q.pts[0]) });
  $("#pcard").innerHTML = `<div class="topline"><span>${t("qn", { n: P.n + 1, m: P.list.length })}</span><span>${t("sc", { n: good })}</span></div>
<div class="dots" aria-hidden="true">${P.list.map((_, i) => `<i class="${i < P.marks.length ? P.marks[i] ? "y" : "n" : ""}${i === P.n ? " at" : ""}"></i>`).join("")}</div>
<div class="split"><div class="draw" id="fig3"></div><div class="side"><div id="ask"><p>${ask}</p>${told ? `<p class="move">${say(q.m)}</p>` : ""}${q.type === "move" || (told && q.m.k === "r") ? `<p class="sub">${t("about")}</p>` : ""}</div>
<div class="opts ${q.type === "point" ? "nums" : q.type}">${q.options.map((o, i) => `<button data-quiet data-o="${i}" class="${!over ? "" : i === q.right ? "good" : i === P.choice ? "bad" : ""}"${over ? " disabled" : ""}>${optText(q, o)}</button>`).join("")}</div></div></div>
<div id="fb" role="status"></div>`;
  fig3 = new Plane($("#fig3"), { names: q.type === "point" ? ["P"] : ["A", "B", "C"] });
  fig3.set({ pts: q.pts, m: q.m, bare: !over, alone: told && !over });
  $$("[data-o]").forEach((b) => { b.onclick = () => answer(+b.dataset.o); });
  if (!over) return;
  const ok = P.choice === q.right;
  $("#fb").innerHTML = `<div class="note ${ok ? "ok" : "no"}"><h3>${ok ? t("yes") : t("no", { x: optText(q, q.options[q.right]) })}</h3>${ok ? "" : `<p>${whyNot(q, q.options[P.choice])}</p>`}${reason(q)}</div><div class="row"><button class="primary" id="go">${t(P.n === P.list.length - 1 ? "seeScore" : "nextQ")}${SimKit.icon("next")}</button></div>`;
  $("#go").onclick = () => { P.n += 1; P.choice = null; drawPractice(); $("#pcard").scrollIntoView({ block: "nearest" }); $("[data-o]")?.focus({ preventScroll: true }); };
}
function answer(i) {
  const ok = i === P.list[P.n].right;
  P.choice = i;
  P.marks[P.n] = ok;
  if (ok) tune([523, 659, 784, 1047]); else beep(392, .2);
  drawPractice();
  if (ok) confetti($(".opts .good"));
  fig3.play();
  $("#go").focus({ preventScroll: true });
  $("#fb").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
}
function drawScore(good) {
  const stars = good >= 9 ? 3 : good >= 7 ? 2 : good >= 4 ? 1 : 0, star = (on) => `<svg viewBox="0 0 24 24" class="${on ? "on pop" : ""}"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>`;
  $("#pcard").innerHTML = `<div class="score"><h2>${t("done")}</h2><div class="stars" aria-hidden="true">${[1, 2, 3].map((i) => star(i <= stars)).join("")}</div><p class="big">${t("doneN", { n: good, m: P.list.length })}</p><div class="row"><button id="rev">${t("goBack")}</button><button class="primary" id="again">${t("again")}</button></div></div>`;
  $("#again").onclick = newRound;
  $("#rev").onclick = () => { openTab("explore"); $("#t-explore").focus(); };
  if (!P.rung) { P.rung = true; tune([523, 659, 784, 1047, 1319], .2, .12); if (stars) confetti($(".stars")); $("#again").focus({ preventScroll: true }); }
}
function confetti(el) {
  if (calm.matches || !el) return;
  const { left, top, width } = el.getBoundingClientRect();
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
  const words = [["vAll", "all"], ["vT", "t"], ["vR", "r"], ["vF", "f"], ["vPre", "pre"], ["vImg", "img"], ["vPr", "pr"], ["vCtr", "ctr"], ["vAng", "ang"], ["cw", "cw"], ["ccw", "ccw"], ["vMir", "mir"], ["vCong", "cong"], ["vRig", "rigid"], ["vCo", "co"], ["vOrg", "org"]];
  $("#vocab").innerHTML = `<div class="card"><h2>${t("vocab")}</h2><div class="words">${words.map(([k, p]) => `<div>${pic(p)}${term(k)}<p>${t(k + "D")}</p></div>`).join("")}</div></div>`;
}

/* ---------- Tabs, guide, language ---------- */
function openTab(name) { for (const s of ["explore", "prac", "vocab"]) { $("#" + s).hidden = s !== name; $("#t-" + s).setAttribute("aria-selected", s === name); } }
$$(".tab").forEach((b) => { b.onclick = () => openTab(b.dataset.t); });
$("#guide").onclick = () => $("#gd").showModal();
$("#gx").onclick = () => $("#gd").close();
$("#gd").onclick = (e) => { if (e.target === $("#gd")) $("#gd").close(); };
function setLang(l) {
  LG = CODES.includes(l) ? l : "en";
  document.documentElement.lang = LG;
  $("#lang").value = LG;
  store("moves-lang", LG);
  $$("[data-i]").forEach((e) => { e.innerHTML = t(e.dataset.i); });
  $$("[data-ia]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.ia)));
  $("#gl").innerHTML = [1, 2, 3, 4, 5].map((n) => `<li>${t("g" + n)}</li>`).join("");
  soundText();
  drawExplore();
  drawVocab();
  if (P) drawPractice(); else newRound();
}
$("#lang").onchange = (e) => setLang(e.target.value);
setLang(store("moves-lang") || "en");
}
