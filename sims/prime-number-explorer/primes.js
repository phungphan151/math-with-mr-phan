/* Prime Number Explorer. The math is in math.js, every word in words.js, the shared parts in js/lesson.js. */
{
const M = window.PrimeMath, { $, $$, nb, tint } = SimLesson;
const svg = (w, h, s, alt = "", role = "img") => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="${role}" aria-label="${alt}">${s}</svg>`;
const pow = (list) => nb(M.powers(list).map(([p, e]) => (e > 1 ? `${p}<sup>${e}</sup>` : p)).join(" × "));
const TONE = { prime: "p", composite: "c", neither: "n" };
function rect(a, b, x, y, u, c) {
  let s = "";
  for (let i = 0; i < a; i += 1) for (let j = 0; j < b; j += 1) s += `<rect class="tile ${c}" x="${(x + j * u).toFixed(1)}" y="${(y + i * u).toFixed(1)}" width="${u.toFixed(1)}" height="${u.toFixed(1)}" rx="${(u * .16).toFixed(1)}"/>`;
  return s;
}
// The drawings have a fixed height and follow the width of their box, so nothing jumps when the number changes
const TILES = 240, TREE = 324, wide = (el) => el.clientWidth || 600;
// Keeps an element as tall as the tallest thing it will ever show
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
const S = { n: 12, pick: 0 }, T = { n: 36, tree: null, at: null };

/* ---------- Factor trees. A node is { n } or { n, kids: [node, node] }. ---------- */
const leaves = (t) => (t.kids ? t.kids.flatMap(leaves) : [t]), depth = (t) => (t.kids ? 1 + Math.max(...t.kids.map(depth)) : 0);
const open = (t) => leaves(t).find((l) => !M.isPrime(l.n));
function treePic(root, chosen, stage) {
  const count = leaves(root).length, GAP = stage ? Math.min(62, (stage - 2) / 6) : 60, ROW = 56, nodes = [], twigs = [], all = [];
  let col = 0;
  (function place(t, d) {
    if (t.kids) { t.kids.forEach((k) => place(k, d + 1)); t.x = (t.kids[0].x + t.kids[1].x) / 2; } else { t.x = (col + .5) * GAP; col += 1; }
    t.y = 22 + d * ROW;
    all.push(t);
  })(root, 0);
  // The first number stays in the middle, unless the tree would leave the box
  const W = stage || Math.max(3, count) * GAP, H = stage ? TREE : 44 + depth(root) * ROW, move = stage ? Math.max(0, Math.min(W - count * GAP, W / 2 - root.x)) : (W - count * GAP) / 2;
  all.forEach((t) => { t.x = +(t.x + move).toFixed(1); });
  all.forEach((t, i) => {
    t.id = i;
    if (t.kids) t.kids.forEach((k) => twigs.push(`<path class="twig" d="M${t.x} ${t.y}L${k.x} ${k.y}"/>`));
    const prime = M.isPrime(t.n), tap = stage && !t.kids && !prime;
    nodes.push(`<g class="node ${prime ? "p" : t.kids ? "done" : "c"}${t === chosen ? " on" : ""}"${tap ? ` data-node="${i}" tabindex="0" role="button" aria-pressed="${t === chosen}" aria-label="${t.n}"` : ""}>${prime ? `<circle cx="${t.x}" cy="${t.y}" r="18"/>` : `<rect x="${t.x - 23}" y="${t.y - 18}" width="46" height="36" rx="11"/>`}<text x="${t.x}" y="${t.y + 1}">${t.n}</text></g>`);
  });
  return svg(W, H, twigs.join("") + nodes.join(""), String(root.n), stage ? "group" : "img");
}
const small = () => treePic({ n: 12, kids: [{ n: 3 }, { n: 4, kids: [{ n: 2 }, { n: 2 }] }] });

const vocab = [
  ["Prime", () => svg(200, 40, rect(1, 7, 9, 6, 26, "p")) + nb("7 = 1 × 7")],
  ["Comp", () => svg(200, 64, rect(2, 3, 61, 6, 26, "c")) + nb("6 = 2 × 3")],
  ["Factor", nb(`${tint("a", 3)} × ${tint("a", 4)} = 12`)],
  ["Mult", nb(`3, 6, 9, 12, 15…`)],
  ["Pair", nb(`12: ${tint("a", "2")} × ${tint("a", "6")}`)],
  ["Div", nb("12 ÷ 3 = 4")],
  ["Fact", () => nb(`12 = ${pow([2, 2, 3])}`)],
  ["Tree", small],
  ["Sieve", () => `<span class="nb">2 3 <s>4</s> 5 <s>6</s> 7 <s>8</s> <s>9</s></span>`],
];
const L = SimLesson({ id: "primes", version: "1.1.0", words: window.PRIME_WORDS, tabs: ["tiles", "sieve", "tree"], guide: 4, vocab, draw: () => { drawTiles(); drawSieve(P.at); drawTree(); holdAll(); }, round: () => M.round({ pow }) });
const { t } = L;

/* ---------- Rectangles ---------- */
// Rows of rectangles, all with the same tiles: 1 × n is alone on the first row, the others stand side by side
function rows(list, u, W) {
  const out = [];
  let x = 0;
  list.forEach(([a, b], i) => {
    const w = Math.max(64, b * u);
    if (i < 2 || x + 26 + w > W) { out.push({ w: 0, h: 0, in: [] }); x = -26; }
    const row = out.at(-1);
    row.in.push({ a, b, w, x: x + 26 });
    x += 26 + w; row.w = x; row.h = Math.max(row.h, a * u);
  });
  return { out, h: out.reduce((s, r) => s + 26 + r.h + 10, -10) };
}
function about(n) {
  const list = M.pairs(n), kind = M.kind(n);
  return `<div class="note ${TONE[kind]}"><span class="big">${t("is_" + kind, { n })}</span>${t("why_" + kind, { n, k: list.length })}</div><h3>${t("factors")}</h3><div class="facts">${M.factors(n).map((f) => `<b>${f}</b>`).join("")}</div><div class="pairs">${list.map(([a, b]) => `<span class="m">${nb(`${n} = ${tint("a", a)} × ${tint("a", b)}`)}</span>`).join("")}</div>`;
}
function drawTiles() {
  const { n } = S, list = M.pairs(n), kind = M.kind(n), W = wide($("#rects"));
  let u = Math.min(26, (W - 2) / n), pack = rows(list, u, W), y = 0, s = "";
  while (pack.h > TILES) { u *= .97; pack = rows(list, u, W); }
  for (const row of pack.out) {
    for (const { a, b, w, x } of row.in) { const mid = (W - row.w) / 2 + x + w / 2; s += `<text class="size" x="${mid.toFixed(1)}" y="${(y + 18).toFixed(1)}">${a} × ${b}</text>` + rect(a, b, mid - b * u / 2, y + 26, u, a === 1 && kind === "composite" ? "n" : TONE[kind]); }
    y += 26 + row.h + 10;
  }
  $("#rects").innerHTML = svg(W, TILES, s, list.map((p) => p.join(" × ")).join(", "));
  $("#slide").value = n;
  $("#slide").setAttribute("aria-label", t("count"));
  $("#about").innerHTML = about(n);
}
const setN = (n) => { if (n !== S.n) { S.n = n; L.refresh(); drawTiles(); } };
L.stepper($("#num"), { tone: "a", name: "count", get: () => S.n, set: setN, min: 1, max: 60 });
$("#slide").oninput = (e) => { setN(+e.target.value); L.beep(M.isPrime(S.n) ? 784 : 440, .08); };

/* ---------- The sieve ---------- */
let shown = 0;
$("#grid").innerHTML = `<div class="hundred">${Array.from({ length: 100 }, (_, i) => `<button data-quiet data-n="${i + 1}">${i + 1}</button>`).join("")}</div>`;
function sieveSteps() {
  const c = { 2: "a", 3: "r", 5: "b", 7: "l" }, primes = Array.from({ length: 100 }, (_, i) => i + 1).filter(M.isPrime);
  return [{ t: t("s0"), why: t("s0w") }, { t: t("s1"), why: t("s1w") }, ...M.SIEVE.map((p) => ({ t: t("sp", { p: tint(c[p], p) }), why: t("spw", { p, a: 2 * p, b: 3 * p, c: 4 * p }) })), { t: t("s6", { n: primes.length }), m: `<span class="all">${tint("d", primes.join(", "))}</span>`, why: t("s6w") }];
}
const picked = (n) => (n ? `<b>${t("is_" + M.kind(n), { n })}</b> ${M.pairs(n).map(([a, b]) => nb(`${n} = ${a} × ${b}`)).join(", ")}` : t("tapN"));
function drawSieve(step) {
  $$("#grid button").forEach((b) => {
    const n = +b.dataset.n, now = M.cell(n, step), old = M.cell(n, shown), moved = step > shown && (now.by !== old.by || now.prime !== old.prime);
    b.className = `${now.by ? "x" + now.by : now.prime ? "prime" : ""}${moved ? " in" : ""}${n === S.pick ? " on" : ""}`;
    b.style.animationDelay = moved ? `${n * 4}ms` : "";
  });
  shown = step;
  $("#list").innerHTML = SimLesson.steps([sieveSteps()[step]], 0);
  $("#picked").innerHTML = picked(S.pick);
}
const P = L.player($("#play"), { count: () => 7, draw: drawSieve, time: 2600 });
$("#grid").onclick = (e) => { const b = e.target.closest("button"); if (!b) return; S.pick = +b.dataset.n; L.beep(M.isPrime(S.pick) ? 784 : 440, .1); drawSieve(P.at); };

/* ---------- Factor tree ---------- */
function plant(n) { T.n = n; T.tree = { n }; T.at = open(T.tree) || null; }
plant(T.n);
const asks = (n) => `<div class="note">${t("splitQ", { n: tint("r", n) })}</div><div class="chips">${M.pairs(n).slice(1).map(([a, b]) => `<button data-a="${a}" data-quiet>${a} × ${b}</button>`).join("")}</div>`;
const ends = (n, list) => `<div class="note ok"><b>${t(list.length < 2 ? "cant" : "doneT", { n })}</b>${list.length < 2 ? "" : `<span class="m">${n} = ${list.join(" × ")}</span>${M.powers(list).some(([, e]) => e > 1) ? `<span class="m">${n} = ${pow(list)}</span>` : ""}`}</div>`;
const primesOf = (n) => { for (let p = 2; p < n; p += 1) if (n % p === 0) return [p, ...primesOf(n / p)]; return [n]; };
function drawTree() {
  const had = $("#pic").contains(document.activeElement);
  $("#pic").innerHTML = treePic(T.tree, T.at, wide($("#pic")));
  if (had) $("#pic .on")?.focus({ preventScroll: true });
  const list = leaves(T.tree).map((l) => l.n).sort((a, b) => a - b);
  $("#over").disabled = !T.tree.kids;
  $("#split").innerHTML = T.at ? asks(T.at.n) : ends(T.n, list);
}
$("#split").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const a = +b.dataset.a;
  T.at.kids = [{ n: a }, { n: T.at.n / a }];
  T.at = open(T.tree) || null;
  drawTree();
  if (T.at) { L.beep(560, .12); $("#split button").focus({ preventScroll: true }); } else { L.win(); L.confetti($("#pic")); $("#over").focus({ preventScroll: true }); }
};
const tapNode = (e) => { const g = e.target.closest("[data-node]"); if (!g) return; T.at = leaves(T.tree).find((l) => l.id === +g.dataset.node); L.beep(500, .1); drawTree(); };
$("#pic").addEventListener("click", tapNode);
$("#pic").addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tapNode(e); } });
const setRoot = (n) => { plant(n); L.refresh(); drawTree(); };
L.stepper($("#root"), { tone: "r", name: "number", get: () => T.n, set: setRoot, min: 2, max: 100 });
$("#over").onclick = () => { setRoot(T.n); $("#split button")?.focus({ preventScroll: true }); };
$("#other").onclick = () => { const l = [12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 54, 56, 60, 64, 66, 70, 72, 75, 80, 84, 90, 96, 98, 100].filter((n) => n !== T.n); setRoot(l[Math.floor(Math.random() * l.length)]); };
/* ---------- Keep the page still ---------- */
function holdAll() {
  const to = (n, from = 1) => Array.from({ length: n - from + 1 }, (_, i) => i + from);
  hold($("#about"), to(60).map(about));
  hold($("#list"), sieveSteps().map((s) => SimLesson.steps([s], 0)));
  hold($("#picked"), to(100, 0).map(picked));
  hold($("#split"), to(100, 2).flatMap((n) => (M.isPrime(n) ? [ends(n, [n])] : [asks(n), ends(n, primesOf(n))])));
}
P.show(0);
L.start();
// Runs when a tab opens and when the width changes
const seen = new Map(), watch = new ResizeObserver((list) => {
  if (!list.some(({ target: e }) => { const w = e.clientWidth, was = seen.get(e); seen.set(e, w); return w && w !== was; })) return;
  setTimeout(() => { drawTiles(); drawTree(); holdAll(); });
});
["#rects", "#grid", "#pic", "#about", "#split"].forEach((q) => watch.observe($(q)));
document.fonts?.ready.then(holdAll);
}
