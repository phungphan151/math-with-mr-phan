/* Dilation. The math is in math.js, every word in words.js, the shared parts in js/lesson.js and js/plane.js. */
{
const M = window.DilationMath, { $, nb, tint, frac, minus } = SimLesson, { KS, move, val } = M;
const A = SimPlane({ G: 14, U: 18, every: 2 }), B = SimPlane({ G: 6, U: 34 });
const f = ([n, d]) => (d === 1 ? String(n) : frac(n, d)), num = (x) => minus(+x.toFixed(2)), pt = ([x, y]) => `(${num(x)}, ${num(y)})`, par = (x) => (x < 0 ? `(${minus(x)})` : x);
const S = { k: 5, c: [-8, -8], p: [[-5, -5], [-1, -5], [-5, -1]] }, R = { k: [2, 1], p: [[2, 1], [6, 1], [2, -4]] }, T = { k: 3, c: [0, 0], hint: false, won: false };

const tri = (P, pts, c) => `<path class="${c}" d="M${pts.map((p) => P.at(...p)).join("L")}Z"/>`;
// The image can leave the plane. This keeps the part outside from showing.
let clips = 0;
const inside = (P, s) => { clips += 1; return `<clipPath id="cut${clips}"><rect x="${P.X(-P.G) - 6}" y="${P.Y(P.G) - 6}" width="${P.X(P.G) - P.X(-P.G) + 12}" height="${P.X(P.G) - P.X(-P.G) + 12}"/></clipPath><g clip-path="url(#cut${clips})">${s}</g>`; };
const onPlane = (P, p) => p.every((v) => Math.abs(v) <= P.G + .01);
// A ray from the center through a point and its image
const ray = (P, c, p, q) => { const end = M.dist(c, q) > M.dist(c, p) ? q : p; return `<path class="ray" d="M${P.at(...c)}L${P.at(...end)}"/>`; };
const name = (i, c) => "ABC"[i] + (c === "i" ? "′" : "");
const dots = (P, pts, c, tags = true) => pts.map((p, i) => (onPlane(P, p) ? P.pt(...p, c) + (tags ? P.tag(...p, name(i, c), c) : "") : "")).join("");
const grab = (P, p, id, c, label) => `<circle class="halo ${c}" cx="${P.X(p[0])}" cy="${P.Y(p[1])}" r="17"/><circle class="grab" data-grab="${id}" tabindex="0" role="img" aria-label="${label}: ${pt(p)}" cx="${P.X(p[0])}" cy="${P.Y(p[1])}" r="20"/>`;

const mini = (p, k, c = [0, 0], more = "") => () => { const q = p.map((v) => move(v, k, c)); return B.svg(B.grid(true).replace(/<text[^]*?<\/text>/g, "") + p.map((v, i) => ray(B, c, v, q[i])).join("") + tri(B, q, "img") + tri(B, p, "pre") + B.pt(...c, "c") + more, "", "mini"); };
const small = [[1, 1], [3, 1], [1, 2]], big = [[2, 2], [6, 2], [2, 4]];
const vocab = [
  ["Dil", mini(small, [2, 1])],
  ["Center", () => B.svg(B.grid(true).replace(/<text[^]*?<\/text>/g, "") + small.map((v) => ray(B, [-4, -3], v, move(v, [3, 2], [-4, -3]))).join("") + tri(B, small, "pre") + `<circle class="pt c" cx="${B.X(-4)}" cy="${B.Y(-3)}" r="22" style="r:22px"/>`, "", "mini")],
  ["Factor", nb(`${tint("a", 3)} × ${tint("b", 2)} = ${tint("r", 6)}`)],
  ["Pre", () => nb(tint("a", "△ABC"))], ["Image", () => nb(tint("r", "△A′B′C′"))],
  ["Enl", mini(small, [2, 1])], ["Red", mini(big, [1, 2])],
  ["Rule", () => nb(`(x, y) → (${tint("b", "k")}x, ${tint("b", "k")}y)`)],
  ["Sim", () => nb("△ABC ~ △A′B′C′")],
];
const L = SimLesson({
  id: "dilation", version: "1.1.0", words: window.DILATION_WORDS, tabs: ["see", "rule", "match"], guide: 4, vocab,
  draw: () => { drawSee(); drawRule(P.at); drawMatch(); holdAll(); },
  round: () => M.round({ f: frac, pic: (p, k, c) => { const q = p.map((v) => move(v, k, c)); return B.svg(B.grid() + tri(B, q, "img") + tri(B, p, "pre") + B.pt(...c, "c") + dots(B, p, "o") + dots(B, q, "i")); } }),
});
const { t } = L;

/* ---------- Keep the page still: a box is as tall as the tallest thing it will show ---------- */
function hold(el, all) {
  if (!el.clientWidth) return;
  const box = document.createElement("div");
  box.className = "probe";
  box.innerHTML = all.map((x) => `<div>${x}</div>`).join("");
  el.append(box);
  const h = Math.ceil(box.getBoundingClientRect().height);
  box.remove();
  el.style.minHeight = `${h}px`;
}
function holdAll() {
  hold($("#kind"), [kindHtml([1, 4], false), kindHtml([5, 2], true), kindHtml([1, 1], false)]);
  hold($("#far"), KS.map((k) => farHtml(k, [14, -13], [[-14, -11], [-13, 10], [-12, -14]])));
  hold($("#list"), [[[1, 2], [-12, -10]], [[4, 1], [-3, -2]]].flatMap(([k, x]) => [0, 1, 2, 3, 4].map((i) => `<ol class="steps">${SimLesson.steps(ruleSteps(k, [x, x, x], i), i)}</ol>`)));
  hold($("#said"), ["sizeOk", "centerOk", "hintSay", "matchSay"].map((k) => `<div class="note">${t(k)}</div>`).concat(wonHtml([-9, -9], [1, 2])));
}

/* ---------- See it ---------- */
const kindHtml = (k, wide) => `<div class="note"><span class="big">k = ${tint("b", f(k))}</span>${t("k_" + (val(k) > 1 ? "enl" : val(k) < 1 ? "red" : "one"))}${wide ? `<br>${t("off")}` : ""}</div>`;
function farHtml(k, c, p) {
  const v = val(k), q = p.map((x) => move(x, k, c));
  return `<table class="val"><tr><th class="a">${t("orig")}</th><th class="r">${t("image")}</th><th>${t("farHead")}</th></tr>${p.map((x, i) => `<tr><td class="a">${name(i)} ${pt(x)}</td><td class="r">${name(i, "i")} ${pt(q[i])}</td><td>${tint("a", num(M.dist(c, x)))} × ${tint("b", f(k))} = ${tint("r", num(M.dist(c, x) * v))}</td></tr>`).join("")}</table>`;
}
function drawSee() {
  const { c, p } = S, k = KS[S.k], v = val(k), q = p.map((x) => move(x, k, c));
  A.put($("#board"), A.svg(A.grid() + inside(A, p.map((x, i) => ray(A, c, x, q[i])).join("") + tri(A, q, "img") + tri(A, p, "pre"))
    + dots(A, q, "i") + dots(A, p, "o", v !== 1) + A.pt(...c, "c") + A.tag(c[0], c[1], t("cTag"), "c")
    + p.map((x, i) => grab(A, x, "p" + i, "o", name(i))).join("") + grab(A, c, "c", "c", t("center")), t("see")));
  const wide = q.some((x) => !onPlane(A, x));
  $("#kind").innerHTML = kindHtml(k, wide);
  $("#far").innerHTML = farHtml(k, c, p);
}
function dragSee(id, x, y) {
  const to = [A.snap(x), A.snap(y)], old = id === "c" ? S.c : S.p[+id[1]];
  if (to[0] === old[0] && to[1] === old[1]) return;
  if (id === "c") S.c = to; else { const p = S.p.map((q, i) => (i === +id[1] ? to : q)); if (!M.area(p)) return; S.p = p; }
  drawSee();
}
A.drag($("#board"), { moved: (id, x, y, first) => { if (!first) dragSee(id, x, y); }, key: (id, dx, dy) => { const [x, y] = id === "c" ? S.c : S.p[+id[1]]; dragSee(id, x + dx, y + dy); } });
L.stepper($("#k"), { tone: "b", name: "factor", get: () => S.k, set: (k) => { S.k = k; drawSee(); }, min: 0, max: KS.length - 1, show: (i) => f(KS[i]) });

/* ---------- The rule ---------- */
function ruleSteps(k, p, i) {
  const q = p.map((x) => move(x, k)), o = tint("b", f(k));
  const pair = (j) => `${nb(`${name(j)} ${tint("a", pt(p[j]))} → ${name(j, "i")} ${tint("r", pt(q[j]))}`)}`;
  const one = (j) => ({ t: t("mul", { n: name(j) }), m: `${nb(`${o} × ${par(p[j][0])} = ${tint("r", num(q[j][0]))}`)}<br>${nb(`${o} × ${par(p[j][1])} = ${tint("r", num(q[j][1]))}`)}<br>${pair(j)}` });
  // Finished points shrink to one line
  return [
    { t: t("r0"), m: nb(`(x, y) → (${o}x, ${o}y)`), why: i ? "" : t("r0w") },
    ...[0, 1, 2].map((j) => (j === i - 1 ? one(j) : { m: pair(j) })),
    { t: t("r4"), why: t("r4w") },
  ];
}
let seen = 0;
function drawRule(i) {
  const { k, p } = R, q = p.map((x) => move(x, k)), n = Math.min(3, i), fresh = i === seen + 1;
  seen = i;
  let s = A.grid() + p.slice(0, n).map((x, j) => ray(A, [0, 0], x, q[j])).join("");
  s += (i >= 4 ? tri(A, q, "img") : "") + tri(A, p, "pre") + dots(A, p, "o");
  q.slice(0, n).forEach((x, j) => { const go = fresh && j === i - 1; s += `<g${go ? ` class="pop" style="--x:${A.X(p[j][0]) - A.X(x[0])}px;--y:${A.Y(p[j][1]) - A.Y(x[1])}px"` : ""}>${dots(A, [x], "i", false)}${A.tag(...x, name(j, "i"), "i")}</g>`; });
  $("#board2").innerHTML = A.svg(s + A.pt(0, 0, "c"), t("rule"));
  $("#ks").innerHTML = [[1, 2], [2, 1], [3, 1], [4, 1]].map((x, j) => `<button data-k="${j}" aria-pressed="${val(x) === val(k)}">k = ${f(x)}</button>`).join("");
  $("#list").innerHTML = SimLesson.steps(ruleSteps(k, p, i), i);
}
const P = L.player($("#play"), { count: () => 5, draw: drawRule, time: 2600 });
const setR = (k) => { R.k = k; R.p = M.triangle(k); P.stop(); P.show(0); };
$("#ks").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const j = +b.dataset.k; setR([[1, 2], [2, 1], [3, 1], [4, 1]][j]); $(`#ks [data-k="${j}"]`).focus(); };
$("#fresh").onclick = () => setR(R.k);

/* ---------- Match it ---------- */
let task;
function newTask() { task = M.task(); Object.assign(T, { k: 3, c: task.c[0] || task.c[1] ? [0, 0] : [3, -3], hint: false, won: false }); }
newTask();
const right = () => val(KS[T.k]) === val(task.k) && T.c.join() === task.c.join();
const wonHtml = (c, k) => `<div class="note ok"><b>${t("yay")}</b> ${t("matched", { c: tint("b", pt(c)), k: tint("b", f(k)) })}</div>`;
function drawMatch() {
  const { p, q } = task, k = KS[T.k], mine = p.map((x) => move(x, k, T.c)), done = right();
  // The hint draws a line through each point and its target. The lines cross at the center.
  const long = p.map((x, i) => { const d = [q[i][0] - x[0], q[i][1] - x[1]], z = 60 / Math.hypot(...d); return `<path class="ray" d="M${A.at(x[0] - d[0] * z, x[1] - d[1] * z)}L${A.at(x[0] + d[0] * z, x[1] + d[1] * z)}"/>`; }).join("");
  A.put($("#board3"), A.svg(A.grid() + inside(A, (T.hint ? long : "") + tri(A, q, "goal") + tri(A, mine, "img") + tri(A, p, "pre")) + dots(A, p, "o") + A.pt(...T.c, "c") + A.tag(...T.c, t("cTag"), "c") + grab(A, T.c, "c", "c", t("center")), t("match")));
  $("#hint").textContent = t("hint"); $("#hint").className = T.hint ? "toggle-on" : ""; $("#hint").setAttribute("aria-pressed", T.hint);
  const okK = val(k) === val(task.k), okC = T.c.join() === task.c.join();
  $("#said").innerHTML = done ? wonHtml(task.c, task.k) : `<div class="note">${t(okK ? "sizeOk" : okC ? "centerOk" : T.hint ? "hintSay" : "matchSay")}</div>`;
  if (done && !T.won) { T.won = true; L.win(); L.confetti($("#board3 .grab")); }
}
function dragC(x, y) { const to = [A.snap(x), A.snap(y)]; if (to.join() === T.c.join()) return; T.c = to; drawMatch(); }
A.drag($("#board3"), { moved: (id, x, y, first) => { if (!first) dragC(x, y); }, tapped: dragC, key: (id, dx, dy) => dragC(T.c[0] + dx, T.c[1] + dy) });
L.stepper($("#k3"), { tone: "b", name: "factor", get: () => T.k, set: (k) => { T.k = k; drawMatch(); }, min: 0, max: KS.length - 1, show: (i) => f(KS[i]) });
$("#hint").onclick = () => { T.hint = !T.hint; L.beep(500, .1); drawMatch(); };
$("#another").onclick = () => { newTask(); L.refresh(); drawMatch(); };
P.show(0);
L.start();
// Runs when a tab opens and when the width changes
const widths = new Map(), watch = new ResizeObserver((list) => {
  if (list.some(({ target: e }) => { const w = e.clientWidth, was = widths.get(e); widths.set(e, w); return w && w !== was; })) setTimeout(holdAll);
});
["#kind", "#list", "#said"].forEach((q) => watch.observe($(q)));
document.fonts?.ready.then(holdAll);
}
