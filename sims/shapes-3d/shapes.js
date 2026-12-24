/* The 3D Shapes simulation. The math is in math.js, the drawings in figure.js and every word in words.js. */
{
const M = window.ShapeMath, WORDS = window.SHAPE_WORDS, F3 = window.ShapeFigure;
const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
const CODES = ["en", "vi", "es", "km", "hmn"];
let LG = "en";
const t = (k, v = {}) => WORDS[k][CODES.indexOf(LG)].replace(/\{(\w+)\}/g, (_, n) => v[n]);
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const calm = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- Sound ---------- */
let soundOn = store("shapes-3d-sound") !== "0", rang = false;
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
$("#snd").onclick = () => { soundOn = !soundOn; store("shapes-3d-sound", soundOn ? "1" : "0"); soundText(); };

const button = (id, on) => $(id).setAttribute("aria-pressed", on);

/* ---------- Open and turn ---------- */
const X = { key: "cube", m: M.firstNet("cube"), mark: null, clear: false, color: null };
const COLORS = [["cMany", null, `conic-gradient(${F3.RAINBOW.join()},${F3.RAINBOW[0]})`], ["cPurple", "#8b6cf6"], ["cYellow", "#ffc93c"], ["cGreen", "#3fc79a"], ["cRed", "#f4707a"], ["cBlue", "#4c9bff"]];
const FLAT = { yaw: -14, pitch: 52 }, round = () => M.CURVED.includes(X.key);
const stage = new F3.Stage($("#stage"), { calm, onMove: drawState, onTap: () => toggleOpen() });
let goal = 0, shown = "";                                      // what the caption says now, so it only changes when needed
$("#picks").innerHTML = M.KEYS.map((k) => `<button data-shape="${k}">${F3.picture(k)}<span></span></button>`).join("");
$$("#picks button").forEach((b) => { b.onclick = () => setShape(b.dataset.shape); });
$("#colors").innerHTML = COLORS.map(([, c, many]) => `<button style="--sw:${many || c}"></button>`).join("");
$$("#colors button").forEach((b, i) => { b.onclick = () => { X.color = COLORS[i][1]; drawColors(); drawStage(); }; });

function drawStage() {
  Object.assign(stage.opts, { color: X.color, clear: X.clear, mark: X.mark, label: X.mark === "F" ? (f) => f.kind === "flat" && String(f.id + 1) : null, upright: true });
  stage.draw();
  button("#clear", X.clear);
}
function drawPicks() { $$("#picks button").forEach((b) => { b.lastChild.textContent = t(b.dataset.shape); b.setAttribute("aria-pressed", b.dataset.shape === X.key); }); }
function drawColors() { $$("#colors button").forEach((b, i) => { const [name, c] = COLORS[i]; b.title = t(name); b.setAttribute("aria-label", t(name)); b.setAttribute("aria-pressed", c === X.color); }); }
// The slider, the button and the caption follow the shape while it moves.
function drawState(k = stage.t) {
  $("#far").value = Math.round(k * 100);
  $("#open").textContent = t(goal ? "close" : "open");
  const s = k < .02 ? "capShut" : k > .98 ? "capFlat" : "capMid", now = s + LG + X.key;
  if (now === shown) return;
  shown = now;
  $("#cap").textContent = t(s === "capMid" && round() ? "capRoll" : s);
  $("#stage").setAttribute("aria-label", `${t(X.key)}. ${t(k < .02 ? "isShut" : k > .98 ? "isFlat" : "capMid")}`);
}
function toggleOpen(to = stage.moving ? 1 - goal : stage.t > .5 ? 0 : 1) {
  goal = to;
  if (to && X.mark && X.mark !== "F") setMark(null);     // an open shape shows cut edges and corners more than once
  stage.go(to, { time: round() ? 2600 : 1600, view: stage.spin ? null : to ? FLAT : F3.VIEW, done: () => tune(to ? [392, 523] : [523, 784]) });
}
function setShape(k) {
  Object.assign(X, { key: k, m: M.firstNet(k), mark: null, clear: false });
  goal = 0;
  stage.look = { ...F3.VIEW };
  stage.set(X.m, 0);
  drawPicks();
  drawState();
  drawStage();
  drawFacts();
  $("#other").disabled = round();
}
function setMark(what) {
  X.mark = X.mark === what ? null : what;
  X.clear = !!X.mark && X.mark !== "F";
  if (X.clear && stage.t > .02) toggleOpen(0);
  drawStage();
  $$("#facts .tile").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mark === X.mark));
}
$("#open").onclick = () => toggleOpen();
$("#far").oninput = (e) => { stage.set(X.m, e.target.value / 100); goal = stage.t > .5 ? 1 : 0; drawState(); };
$("#far").onchange = () => { if (X.clear && X.mark && stage.t > .02) setMark(null); };
$("#spin").onclick = () => { stage.setSpin(!stage.spin); button("#spin", stage.spin); };
$("#clear").onclick = () => { X.clear = !X.clear; drawStage(); };
$("#home").onclick = () => { if (stage.spin) $("#spin").click(); stage.look = { ...(stage.t > .5 ? FLAT : F3.VIEW) }; stage.draw(); };
$("#other").onclick = () => {
  const links = (m) => m.faces.map((f) => f.parent).join(), old = links(X.m);
  for (let i = 0; i < 20 && links(X.m) === old; i += 1) X.m = M.anotherNet(X.key);
  if (stage.t > .98) { stage.set(X.m, 1); goal = 1; } else { stage.set(X.m, 0); toggleOpen(1); }
};
$("#print").onclick = () => {
  $("#sheet").innerHTML = `<h2>${t("netOf", { s: t(X.key) })}</h2><p>${t("pHow")}</p>${F3.sheet(X.m)}<p>Math with Mr. Phan · mathwithmrphan.com</p>`;
  window.print();
};
const english = (k) => { const en = WORDS[k][0]; return t(k) === en ? "" : `<small lang="en">${en}</small>`; };
function drawFacts() {
  const c = M.count(X.key), cone = X.key === "cone", tile = (k, n, name) => c ? `<button class="tile t${k}" data-mark="${k}" aria-pressed="${X.mark === k}"><b>${n}</b>${t(name)}</button>` : `<div class="tile t${k}"><b>${n}</b>${t(name)}</div>`;
  const tiles = c ? tile("F", c.F, "F") + tile("V", c.V, "V") + tile("E", c.E, "E") : tile("F", cone ? 1 : 2, "flatF") + tile("E", 1, "curvF") + tile("V", cone ? 1 : 0, "tip");
  $("#facts").innerHTML = `<h2 class="name">${t(X.key)} ${english(X.key)} ${SimKit.sayButton(WORDS[X.key][0], t("hear", { w: WORDS[X.key][0] }))}</h2>
<div class="about"><div><h3>${t("countIt")}</h3><div class="tiles">${tiles}</div>${c ? `<p class="sub">${t("tapCount")}</p>` : ""}</div>
<div><h3>${t("made")}</h3><p>${t("m" + X.key)}</p></div><div><h3>${t("like")}</h3><p>${t("l" + X.key)}</p></div>
<p class="note">${c ? `${t("euler")} <b class="eul"><span class="d">${c.F}</span> + <span class="b">${c.V}</span> − <span class="a">${c.E}</span> = 2</b>` : t("curvy")}</p></div>`;
  $$("#facts button.tile").forEach((b) => { b.onclick = () => setMark(b.dataset.mark); });
}

/* ---------- Cube nets ---------- */
const COLS = 6, ROWS = 5, N = { cells: [], m: null, state: "", all: false };
const names = M.NETS.map(M.name), saved = (store("shapes-3d-nets") || "").split(",").filter(Boolean).map(Number).filter((i) => i >= 0 && i < 11), got = new Set(saved);
const nstage = new F3.Stage($("#nstage"), { calm, onTap: () => { if (!$("#fold").disabled) $("#fold").click(); } });
$("#grid").innerHTML = Array.from({ length: ROWS * COLS }, () => "<button data-quiet></button>").join("");
$$("#grid button").forEach((b, i) => { b.onclick = () => tapCell(i % COLS, Math.floor(i / COLS)); });
const cellAt = (x, y) => N.cells.findIndex((c) => c[0] === x && c[1] === y);
// Colors stay with their square while the net grows.
const cellColor = (i) => F3.RAINBOW[i % 6];
function tapCell(x, y) {
  const i = cellAt(x, y);
  if (i >= 0) { N.cells.splice(i, 1); beep(440, .1); } else if (N.cells.length === 6) { beep(262, .2); return say("nFull"); } else { N.cells.push([x, y]); beep(480 + 50 * N.cells.length, .1); }
  setCells(N.cells);
}
function setCells(cells) {
  N.cells = cells;
  const ok = cells.length && M.joined(cells);
  N.m = cells.length ? M.squares(cells) : null;
  nstage.opts = { paint: (f) => cellColor(cellAt(...f.cell)) };
  nstage.look = { yaw: 0, pitch: 62 };
  if (N.m) nstage.set(N.m, 1); else { cancelAnimationFrame(nstage.run); nstage.m = null; $("#nstage").innerHTML = `<svg class="fig" viewBox="0 0 400 296" aria-hidden="true"></svg>`; }
  say(!ok && cells.length > 1 ? "nApart" : cells.length < 6 ? "nMore" : "nReady");
}
function say(state) { N.state = state; drawNets(); }
function drawNets() {
  $$("#grid button").forEach((b, i) => { const x = i % COLS, y = Math.floor(i / COLS), k = cellAt(x, y); b.setAttribute("aria-pressed", k >= 0); b.setAttribute("aria-label", t("cell", { r: y + 1, c: x + 1 })); b.style.setProperty("--sw", cellColor(Math.max(0, k))); });
  const full = N.cells.length === 6 && M.joined(N.cells), folded = ["new", "old", "nNo"].includes(N.state), msg = $("#nmsg");
  $("#fold").disabled = !full;
  $("#fold").textContent = t(folded ? "unfold" : "fold");
  msg.className = `note${folded ? N.state === "nNo" ? " no" : " ok" : ""}`;
  msg.textContent = N.state === "new" ? `${t("nYes")} ${t(got.size === 11 ? "foundAll" : "nNew")}` : N.state === "old" ? `${t("nYes")} ${t("nOld")}` : t(N.state, { n: N.cells.length });
  $("#nstage").setAttribute("aria-label", msg.textContent);
  $("#count").textContent = t("found", { n: got.size });
  $("#reveal").textContent = t(N.all ? "hideAll" : "reveal");
  $("#reveal").hidden = got.size === 11;
  button("#reveal", N.all);
  $("#found").innerHTML = M.NETS.map((c, i) => { const see = got.has(i) || N.all, name = t(see ? "netN" : "notFound", { n: i + 1 }); return `<button class="${got.has(i) ? "got" : ""}" aria-label="${name}"${see ? "" : " disabled"}>${see ? F3.netPicture(M.squares(c), { W: 100, H: 80, color: got.has(i) ? "#3fc79a" : "#d5cbff" }) : "?"}</button>`; }).join("");
  $$("#found button").forEach((b, i) => { b.onclick = () => { setCells(place(M.NETS[i])); $("#nets").scrollIntoView({ block: "start", behavior: calm.matches ? "auto" : "smooth" }); }; });
}
// Puts a net in the middle of the grid.
const place = (cells) => { const w = Math.max(...cells.map((c) => c[0])) + 1, h = Math.max(...cells.map((c) => c[1])) + 1; return cells.map(([x, y]) => [x + Math.floor((COLS - w) / 2), y + Math.floor((ROWS - h) / 2)]); };
$("#fold").onclick = () => {
  const flat = ["new", "old", "nNo"].includes(N.state);
  if (nstage.moving) return;
  if (flat) return nstage.go(1, { view: { yaw: 0, pitch: 62 }, done: () => say("nReady") });
  const m = N.m, bad = M.clashes(m), hit = new Set(bad.flat());
  nstage.go(0, { time: 2000, view: { yaw: -30, pitch: 28 }, done: () => {
    if (N.m !== m) return;
    if (bad.length) {
      nstage.opts = { ...nstage.opts, paint: (f) => hit.has(f.id) ? F3.RED : cellColor(cellAt(...f.cell)), clear: true };
      nstage.draw();
      tune([330, 262], .18, .14);
      return say("nNo");
    }
    const i = names.indexOf(M.name(N.cells)), fresh = !got.has(i);
    got.add(i);
    store("shapes-3d-nets", [...got].join());
    say(fresh ? "new" : "old");
    tune([523, 659, 784, 1047]);
    if (fresh) confetti($("#nstage"));
  } });
};
$("#clean").onclick = () => setCells([]);
$("#surprise").onclick = () => { const l = Math.random() < .55 ? M.NETS : M.FAKES; setCells(place(l[Math.floor(Math.random() * l.length)])); };
$("#reveal").onclick = () => { N.all = !N.all; drawNets(); };

/* ---------- Practice: 10 questions, with feedback after every answer ---------- */
let P, pstage;
const ROUND = M.PLAN.length;
function newRound() { P = { n: 0, marks: [], list: M.round() }; nextQuestion(); }
function nextQuestion() { P.n += 1; P.chosen = null; P.q = P.list[P.n - 1]; drawPractice(); }
const letterOf = (q, i) => "ABCDEF"[q.cells.findIndex((c) => c.join() === q.m.faces[i].cell.join())];
function questionText(q) {
  const k = { name: "qName", count: "q" + q.what, fold: "qFold", nameNet: "qNameNet", pickNet: "qPickNet", opposite: "qOpp", which: "qWhich" }[q.type];
  return t(k, q.type === "opposite" ? { a: `<b class="d">${letterOf(q, q.i)}</b>` } : {});
}
// The 3D picture of a question: before the answer, or moving after it
function showQuestion(q) {
  const box = $("#pstage"), over = P.chosen !== null;
  q.m ||= q.key ? M.firstNet(q.key) : M.squares(q.cells || q.nets[q.right]);
  if (q.type === "which" && !over) { box.hidden = true; return; }
  const flat = ["fold", "nameNet", "opposite", "which"].includes(q.type), from = flat ? 1 : 0, bad = new Set(q.type === "fold" ? M.clashes(q.m).flat() : []);
  if (pstage) { pstage.setSpin(false); cancelAnimationFrame(pstage.run); }
  pstage = new F3.Stage(box, { calm, height: .62 });
  const paint = {
    opposite: (f) => (f.id === q.i ? "#8b6cf6" : over && f.id === q.right ? "#3fc79a" : "#ece8fb"),
    fold: (f) => (over && bad.has(f.id) ? F3.RED : "#8b6cf6"),
  }[q.type];
  pstage.opts = { paint, color: paint ? null : { name: "#4c9bff", count: "#ffc93c" }[q.type] || "#8b6cf6", clear: q.type === "count" || (over && (bad.size > 0 || q.type === "opposite")), mark: q.type === "count" && over && q.what !== "F" ? q.what : null, upright: q.type === "count", label: q.type === "opposite" ? (f) => letterOf(q, f.id) : q.type === "count" && over && q.what === "F" ? (f) => String(f.id + 1) : null };
  pstage.look = flat ? { yaw: q.cells ? 0 : -14, pitch: 62 } : { ...F3.VIEW };
  pstage.set(q.m, from);
  box.setAttribute("aria-label", t("turnMe"));
  if (over && q.type !== "count" && q.type !== "name") pstage.go(1 - from, { time: 2200, view: flat ? { yaw: -30, pitch: 28 } : FLAT });
}
function optionHTML(q, o, i) {
  if (q.type === "count") return o;
  if (q.type === "fold") return t(o);
  if (q.type === "opposite") return letterOf(q, o);
  if (q.type === "which") return F3.netPicture(M.squares(q.nets[o]), { W: 170, H: 110, alt: t("netN", { n: i + 1 }), cls: "" });
  if (q.type === "pickNet") return F3.netPicture(M.firstNet(o), { W: 170, H: 120, alt: t("netN", { n: i + 1 }), cls: "" });
  return t(o);
}
function reason(q) {
  if (q.type === "fold") return t(q.right === "yes" ? "nYes" : "nNo");
  if (q.type === "which") return t("xWhich");
  if (q.type === "opposite") return t("xOpp", { a: letterOf(q, q.i), b: letterOf(q, q.right) });
  const c = M.count(q.key), made = t("xMade", { s: t(q.key), m: t("m" + q.key) });
  return c ? `${made} ${t("xCount", { f: c.F, v: c.V, e: c.E })}` : made;
}
function drawPractice() {
  if (!P) return;
  const right = P.marks.filter(Boolean).length, { q, n, chosen } = P, over = chosen !== null;
  if (n > ROUND) return drawScore(right);
  q.m ||= q.key ? M.firstNet(q.key) : M.squares(q.cells || q.nets[q.right]);
  const pic = q.type === "which" || q.type === "pickNet";
  $("#pcard").dataset.n = n;
  $("#pcard").innerHTML = `<div class="topline"><span>${t("qn", { n, m: ROUND })}</span><span>${t("right", { n: right })}</span></div>
<div class="dots" aria-hidden="true">${P.marks.concat(Array(ROUND - P.marks.length).fill(null)).map((m, i) => `<i class="${m === null ? (i === n - 1 ? "at" : "") : m ? "y" : "n"}"></i>`).join("")}</div>
<h2 id="ask" tabindex="-1">${questionText(q)}</h2><div id="pstage"></div>${q.type === "which" && !over ? "" : `<p class="sub mid">${t("turnMe")}</p>`}
<div id="ans">${q.options.map((o, i) => { const ok = o === q.right; return `<button class="opt${pic ? " pic" : ""}${over && ok ? " good" : over && i === chosen ? " bad" : ""}"${over ? " disabled" : ""}>${over && ok ? "✓ " : over && i === chosen ? "✗ " : ""}${optionHTML(q, o, i)}</button>`; }).join("")}</div><div id="fb" aria-live="polite"></div>`;
  $$("#ans button").forEach((b, i) => { b.onclick = () => answer(i); });
  showQuestion(q);
  if (over) drawReason();
}
function drawReason() {
  const { q, chosen, n } = P, pick = q.options[chosen], ok = pick === q.right;
  $("#fb").innerHTML = `<div class="note ${ok ? "ok" : "no"}"><b>${t(ok ? "yay" : "notYet")}</b>${!ok && q.key && q.type !== "count" ? ` ${t("xMade", { s: t(pick), m: t("m" + pick) })}` : ""}</div><div class="note"><b>${t("because")}</b> ${reason(q)}${q.type === "name" || q.type === "count" ? "" : ` ${t("xWatch")}`}</div><div class="row"><button class="primary" id="go">${t(n === ROUND ? "finish" : "nextQ")}</button></div>`;
  $("#go").onclick = () => { nextQuestion(); if (P.n <= ROUND) { $("#ask").focus({ preventScroll: true }); $("#pcard").scrollIntoView({ block: "nearest" }); } else $("#again").focus({ preventScroll: true }); };
}
function answer(i) {
  const won = P.q.options[i] === P.q.right;
  P.chosen = i;
  P.marks.push(won);
  drawPractice();
  if (won) { tune([523, 659, 784, 1047]); confetti($("#ans .good")); } else tune([330, 262], .18, .14);
  $("#go").focus({ preventScroll: true });
  // The moving shape is the explanation, so keep it on the screen.
  $("#ask").scrollIntoView({ block: "start", behavior: calm.matches ? "auto" : "smooth" });
}
function drawScore(right) {
  const stars = right >= 9 ? 3 : right >= 7 ? 2 : right >= 4 ? 1 : 0, first = $("#pcard").dataset.n !== "score";
  $("#pcard").dataset.n = "score";
  $("#pcard").innerHTML = `<div class="score"><h2>${t("done")}</h2><div class="stars" aria-hidden="true">${[1, 2, 3].map((i) => `<svg viewBox="0 0 24 24" class="${i <= stars ? "on" : ""}"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>`).join("")}</div><p class="say" role="status">${t("doneN", { n: `<b class="r">${right}</b>`, m: ROUND })}</p><button class="primary" id="again">${t("again")}</button></div>`;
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
const PIC = {
  shape: () => F3.picture("hprism", { W: 150, H: 112 }), net: () => F3.picture("cube", { W: 150, H: 112, t: 1, look: { pitch: 60, yaw: -14 } }), face: () => F3.picture("cube", { W: 150, H: 112, color: "#8b6cf6", label: (f) => String(f.id + 1) }),
  edge: () => F3.picture("cube", { W: 150, H: 112, color: "#d5cbff", mark: "E", clear: true }), vertex: () => F3.picture("cube", { W: 150, H: 112, color: "#d5cbff", mark: "V", clear: true }), base: () => F3.picture("tprism", { W: 150, H: 112, look: { yaw: -40 }, paint: (f) => (f.pts.length === 3 ? "#ffc93c" : "#e5deff") }),
  prism: () => F3.picture("tprism", { W: 150, H: 112, color: "#3fc79a" }), pyramid: () => F3.picture("spyr", { W: 150, H: 112, color: "#ffc93c" }), cube: () => F3.picture("cube", { W: 150, H: 112 }), cylinder: () => F3.picture("cyl", { W: 150, H: 112, color: "#4c9bff" }), cone: () => F3.picture("cone", { W: 150, H: 112, color: "#ff8a5c" }), poly: () => F3.picture("dodeca", { W: 150, H: 112 }),
}, TERMS = Object.keys(PIC);
function drawVocab() {
  const key = (k) => k[0].toUpperCase() + k.slice(1);
  const term = (k) => { const en = WORDS[k][0], x = t(k), word = en.replace(" (solid)", ""); return `<h3 class="vterm"><span>${x}${x === en ? "" : ` <small lang="en">${en}</small>`}</span>${SimKit.sayButton(word, t("hear", { w: word }))}</h3>`; };
  $("#vocab").innerHTML = `<div class="card"><h2>${t("vocab")}</h2><div class="words">${TERMS.map((k) => `<div>${term("v" + key(k))}<p>${t("d" + key(k))}</p><div class="ex">${PIC[k]()}</div></div>`).join("")}</div></div>`;
}

/* ---------- Tabs, guide, language ---------- */
const TABS = ["see", "nets", "prac", "vocab"];
function openTab(name) {
  TABS.forEach((s) => { $("#" + s).hidden = s !== name; $("#t-" + s).setAttribute("aria-selected", s === name); });
  if (name === "see") stage.draw();                      // a hidden picture has no width, so draw it now that it shows
  if (name === "nets") nstage.draw();
  if (name === "prac") { if (!P) newRound(); else if (pstage) pstage.draw(); }
}
$$(".tab").forEach((b) => { b.onclick = () => openTab(b.dataset.t); });
$("#guide").onclick = () => $("#gd").showModal();
$("#gx").onclick = () => $("#gd").close();
$("#gd").onclick = (e) => { if (e.target === $("#gd")) $("#gd").close(); };
function setLang(l) {
  LG = CODES.includes(l) ? l : "en";
  document.documentElement.lang = LG;
  $("#lang").value = LG;
  store("shapes-3d-lang", LG);
  $$("[data-i]").forEach((e) => { e.innerHTML = t(e.dataset.i); });
  $$("[data-ia]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.ia)));
  $("#gl").innerHTML = [1, 2, 3, 4, 5].map((n) => `<li>${t("g" + n)}</li>`).join("");
  soundText();
  drawPicks();
  drawColors();
  drawState();
  drawFacts();
  drawNets();
  drawPractice();
  drawVocab();
}
$("#lang").onchange = (e) => setLang(e.target.value);
stage.set(X.m, 0);
setCells(place(M.NETS.find((c) => Math.max(...c.map((p) => p[1])) === 2 && Math.max(...c.map((p) => p[0])) === 3)));
setLang(store("shapes-3d-lang") || "en");
}
