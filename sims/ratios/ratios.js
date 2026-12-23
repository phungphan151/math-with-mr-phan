/* The Ratios simulation. The math is in math.js and every word is in words.js. */
{
const M = window.RatioMath, WORDS = window.RATIO_WORDS, { F } = M;
const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
const CODES = ["en", "vi", "es", "km", "hmn"];
let LG = "en";
const t = (k, v = {}) => WORDS[k][CODES.indexOf(LG)].replace(/\{(\w+)\}/g, (_, n) => v[n]);
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const calm = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- Sound ---------- */
let soundOn = store("ratios-sound") !== "0", rang = false;
const beep = (f, d, wait) => { rang = true; if (soundOn) SimKit.note(f, d, wait); };
const tune = (notes, d = .14, gap = .09) => notes.forEach((f, i) => beep(f, d, i * gap));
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
$("#snd").onclick = () => { soundOn = !soundOn; store("ratios-sound", soundOn ? "1" : "0"); soundText(); };

/* ---------- Pieces of math ---------- */
const tint = (c, x) => `<b class="${c}">${x}</b>`;
const ratio = (x, y, c = "a", d = "b") => `<span class="ratio">${tint(c, x)} : ${tint(d, y)}</span>`;
const frac = (x, y, c = "", d = "") => `<span class="frac"><span class="${c}">${x}</span><span class="${d}">${y}</span></span>`;
// (5 × 2) : (3 × 2) = 10 : 6. Each number shows its own multiplication, so nobody multiplies the answer again.
const byBoth = (x, y, k, sign, end) => `<span class="nb">(${tint("a", x)} ${sign} ${tint("k", k)}) : (${tint("b", y)} ${sign} ${tint("k", k)})</span> <span class="nb">= ${end}</span>`;
const scaled = (x, y, k) => byBoth(x, y, k, "×", ratio(x * k, y * k));
const simplified = (x, y) => { const g = M.gcd(x, y), low = ratio(x / g, y / g); return g > 1 ? byBoth(x, y, g, "÷", low) : low; };
const show = (x) => M.decimal(x) ?? frac(x.n, x.d);                     // 2.5, or a fraction when the decimal never ends
const about = (x) => M.decimal(x) === null ? ` ≈ ${(x.n / x.d).toFixed(2)}` : "";
const cups = (which, n) => tint(which.toLowerCase(), n === 1 && which !== "W" ? t(`c${which}1`) : t(`c${which}`, { n }));

/* ---------- Paint ---------- */
const CUP = '<path d="M4 9h28l-3.5 27q-.4 3-3.4 3H10.9q-3 0-3.4-3z"/><ellipse cx="18" cy="9" rx="14" ry="5.5"/>';
const cup = (c, extra = "") => `<svg class="cup ${c} ${extra}" viewBox="0 0 36 41" aria-hidden="true">${CUP}</svg>`;
// Adds or removes cups at the end of a row, so only the new ones pop in.
function fillCups(row, c, n) {
  while (row.children.length > n) row.lastElementChild.remove();
  while (row.children.length < n) row.insertAdjacentHTML("beforeend", cup(c, "pop"));
}
// The color depends only on the blue part of the mix, so equivalent ratios always look the same.
const COLORS = [[255, 210, 63], [186, 212, 56], [63, 174, 73], [28, 134, 158], [37, 99, 235]];
function paintColor(a, b) {
  const at = a / (a + b) * 4, i = Math.min(3, Math.floor(at));
  return `rgb(${COLORS[i].map((v, j) => Math.round(v + (COLORS[i + 1][j] - v) * (at - i))).join()})`;
}
let pails = 0;
// level: how full, 0 to 1. Without a and b the bucket is empty.
function bucket(box, a, b, level = .7, note = true) {
  if (!box.querySelector("svg")) {
    const id = `pail-${pails += 1}`;
    box.innerHTML = `<svg viewBox="0 0 160 150" role="img"><defs><clipPath id="${id}"><path d="M22 46H138L126 134Q125 143 116 143H44Q35 143 34 134Z"/></clipPath></defs><path d="M24 46Q80 -28 136 46" fill="none" class="dark-line" stroke-width="5"/><path d="M22 46H138L126 134Q125 143 116 143H44Q35 143 34 134Z" fill="#fff"/><rect class="fill" x="10" width="140" height="110" clip-path="url(#${id})"/><path d="M22 46H138L126 134Q125 143 116 143H44Q35 143 34 134Z" fill="none" class="dark-line" stroke-width="5" stroke-linejoin="round"/><rect x="15" y="38" width="130" height="14" rx="7" fill="#d9d4ee" class="dark-line" stroke-width="4"/></svg><span></span>`;
  }
  const [x, y] = a ? M.simplest(a, a + b) : [0, 1], fill = box.querySelector(".fill");
  fill.setAttribute("y", a ? 143 - 92 * level : 150);
  if (a) fill.style.fill = paintColor(a, b);
  box.querySelector("svg").setAttribute("aria-label", a ? t("bucket", { f: `${x}/${y}` }) : "");
  box.querySelector("span").innerHTML = a && note ? t("part", { f: (x < a ? `${frac(a, a + b, "a", "w")} = ` : "") + frac(x, y, "a", "w") }) : "";
}
const pail = (a, b, level, note) => { const d = document.createElement("div"); d.className = "bucket"; bucket(d, a, b, level, note); return d; };

/* ---------- Buttons that change a number ---------- */
const state = { learn: { a: 3, b: 2, cmp: "ab" }, equiv: { a: 1, b: 3, k: 4, n: 3 } };
const drawSteppers = () => $$("[data-step]").forEach((box) => {
  const [tab, key] = box.dataset.step.split("."), v = state[tab][key], x = t(box.dataset.name), held = box.contains(document.activeElement) && document.activeElement.dataset.by;
  box.innerHTML = `<span class="name">${x}</span><button data-by="-1" aria-label="${t("less", { x })}"${v <= +box.dataset.min ? " disabled" : ""}>${SimKit.icon("down")}</button><output class="num">${v}</output><button data-by="1" aria-label="${t("more", { x })}"${v >= +box.dataset.max ? " disabled" : ""}>${SimKit.icon("up")}</button>`;
  if (held) (box.querySelector(`[data-by="${held}"]:enabled`) || box.querySelector("button:enabled")).focus();
});
$$("[data-step]").forEach((box) => box.addEventListener("click", (e) => {
  const b = e.target.closest("[data-by]");
  if (!b) return;
  const [tab, key] = box.dataset.step.split(".");
  state[tab][key] += +b.dataset.by;
  beep(b.dataset.by > 0 ? 660 : 440, .12);
  drawSteppers();
  tab === "learn" ? drawLearn() : drawEquiv();
}));

/* ---------- Learn ---------- */
const TO = { ab: "toAB", ba: "toBA", aw: "toAW", bw: "toBW" };
function drawLearn() {
  const { a, b, cmp } = state.learn, amount = { a, b, w: a + b }, [p, q] = cmp;
  fillCups($("#cupsA"), "a", a);
  fillCups($("#cupsB"), "b", b);
  bucket($("#pail"), a, b, .3 + (a + b) / 20 * .65);
  $$("[data-cmp]").forEach((x) => x.setAttribute("aria-pressed", x.dataset.cmp === cmp));
  const x = cups(p.toUpperCase(), amount[p]), y = cups(q.toUpperCase(), amount[q]);
  $("#ways").innerHTML = `<p class="say gap">${t("ratioOf", { x: t(TO[cmp]) })}</p><ul class="ways">
<li><span class="ratio" lang="en">${tint(p, amount[p])} to ${tint(q, amount[q])}</span><small>${t("wayTo")}</small></li>
<li>${ratio(amount[p], amount[q], p, q)}<small>${t("wayColon")}</small></li>
<li>${frac(amount[p], amount[q], p, q)}<small>${t("wayFrac")}</small></li></ul><p>${t(q === "w" ? "outOf" : "forEvery", { x, y })}</p>`;
}
$$("[data-cmp]").forEach((b) => b.onclick = () => { state.learn.cmp = b.dataset.cmp; drawLearn(); });

/* ---------- Equivalent ratios ---------- */
function drawEquiv() {
  const { a, b, k, n } = state.equiv, r = ratio(a, b);
  $("#kk").value = k;
  $("#kv").textContent = k;
  const box = $("#batches"), key = `${a}:${b}`;
  if (box.dataset.key !== key) { box.replaceChildren(); box.dataset.key = key; }
  while (box.children.length > k) box.lastElementChild.remove();
  while (box.children.length < k) box.insertAdjacentHTML("beforeend", `<div class="batch pop"><span>${cup("a").repeat(a)}</span><span>${cup("b").repeat(b)}</span></div>`);
  bucket($("#pail2"), a * k, b * k, .25 + k * .07);
  $("#e1r").innerHTML = k === 1 ? t("e1one", { r }) : t("e1r", { r, s: ratio(a * k, b * k), k: tint("k", k) });

  const cols = Array.from({ length: 10 }, (_, i) => i + 1), at = (i) => i === k ? "now" : i < k ? "on" : "";
  const line = (c, v, name) => `<tr><th scope="row" class="${c}">${t(name)}</th>${cols.map((i) => `<td class="${at(i)} ${c}">${i <= k ? v * i : ""}</td>`).join("")}</tr>`;
  $("#tscroll").innerHTML = `<table class="rtab"><tr><th scope="col">${t("batches")}</th>${cols.map((i) => `<th scope="col" class="${at(i)}">${i}</th>`).join("")}</tr>${line("a", a, "blueCups")}${line("b", b, "yellowCups")}</table>`;
  const now = $("#tscroll .now"), scroll = $("#tscroll");
  if (now && (now.offsetLeft + now.offsetWidth > scroll.scrollLeft + scroll.clientWidth || now.offsetLeft < scroll.scrollLeft + 112)) scroll.scrollLeft = now.offsetLeft - scroll.clientWidth / 2;
  drawLines();

  $("#e2p").innerHTML = t("e2p", { r, n });
  $("#ns").innerHTML = [2, 3, 4, 5].map((v) => `<button class="pick" data-n="${v}" aria-pressed="${v === n}">${v}</button>`).join("");
  const same = a === b, mixes = [["start", a, b], ["mulN", a * n, b * n, true], ["addN", a + n, b + n, same]];
  $("#three").replaceChildren(...mixes.map(([name, x, y, ok]) => {
    const d = document.createElement("div");
    d.innerHTML = `<b>${t(name, { n })}</b>${ratio(x, y)}`;
    d.append(pail(x, y, .7));
    if (ok !== undefined) d.insertAdjacentHTML("beforeend", `<span class="tag ${ok ? "yes" : "no"}">${ok ? "✓" : "✗"} ${t(ok ? "sameC" : "diffC")}</span>`);
    return d;
  }));
  $("#e2r").textContent = t(same ? "e2eq" : "e2r");
}
// Two number lines, lined up: each mark is one more batch.
function drawLines() {
  const { a, b, k } = state.equiv, w = $("#dnl").clientWidth;
  if (!w) return;
  const left = 14, step = (w - left - 26) / 10, x = (i) => left + step * i, skip = step < 34 ? 2 : 1;
  const shown = (i) => i % skip === 0 && Math.abs(i - k) >= skip || i === k;
  const row = (y, c, v, up) => `<g fill="var(--${c})" stroke="none"><path d="M${left} ${y}H${w - 6}" stroke="var(--${c})" stroke-width="4" stroke-linecap="round"/>${Array.from({ length: 11 }, (_, i) => `<path d="M${x(i)} ${y - 8}V${y + 8}" stroke="var(--${c})" stroke-width="3"/>${shown(i) ? `<text x="${x(i)}" y="${up ? y - 16 : y + 27}" text-anchor="middle"${i === k ? ' style="font-size:21px"' : ""} opacity="${i <= k ? 1 : .55}">${v * i}</text>` : ""}`).join("")}</g>`;
  $("#dnl").innerHTML = `<svg viewBox="0 0 ${w} 168" height="168" role="img" aria-label="${t("dLines")}"><text x="2" y="16" fill="var(--a)">${t("nA")}</text><text x="2" y="162" fill="var(--b)">${t("nB")}</text><path d="M${x(k)} 60V112" stroke="var(--k)" stroke-width="5" stroke-dasharray="1 9" stroke-linecap="round"/>${row(60, "a", a, true)}${row(112, "b", b, false)}<g fill="var(--k)"><circle cx="${x(k)}" cy="60" r="9"/><circle cx="${x(k)}" cy="112" r="9"/></g></svg>`;
}
$("#kk").oninput = (e) => { state.equiv.k = +e.target.value; beep(330 + 40 * state.equiv.k, .1); drawEquiv(); };
$("#ns").onclick = (e) => { const b = e.target.closest("[data-n]"); if (b) { state.equiv.n = +b.dataset.n; drawEquiv(); $(`[data-n="${b.dataset.n}"]`).focus(); } };
new ResizeObserver(drawLines).observe($("#dnl"));

const whole = (v, max) => { const s = v.trim(); return /^\d+$/.test(s) && +s >= 1 && +s <= max ? +s : null; };
function drawSimplest() {
  const [x, y] = ["#s1", "#s2"].map((q) => whole($(q).value, 1000));
  ["#s1", "#s2"].forEach((q, i) => $(q).setAttribute("aria-invalid", $(q).value.trim() !== "" && [x, y][i] === null));
  if (!x || !y) { $("#sres").innerHTML = ""; $("#swhy").textContent = t("needInt", { m: 1000 }); return; }
  const g = M.gcd(x, y);
  $("#sres").innerHTML = g > 1 ? `= ${ratio(x / g, y / g)}` : tint("w", "✓");
  $("#swhy").innerHTML = g > 1 ? `${t("wG1", { g: tint("k", g), a: x, b: y })}<br>${simplified(x, y)}` : t("wG0", { r: ratio(x, y) });
}
["#s1", "#s2"].forEach((q) => $(q).oninput = drawSimplest);

/* ---------- Worked solutions: each step has a title, the math, and why ---------- */
const eq = (...parts) => `<span>${parts.join(" ")}</span>`;
function stepsMissing(four) {
  const s = M.missing(four), row = (i) => four.slice(i * 2, i * 2 + 2).map((v) => v ? show(v) : "?");
  const full = s.whole.map(show), c = ["a", "b"], other = c[s.col], known = c[1 - s.col];
  const [f, u] = [s.full * 2 + 1 - s.col, (1 - s.full) * 2 + 1 - s.col], done = four.map((v) => v || s.x), [big, small] = s.down ? [f, u] : [u, f];
  const den = M.lcm(s.whole[0].d, s.whole[1].d), low = M.simplest(...s.whole.map((v) => v.n * den / v.d));
  return { s, done, list: [
    [t("sM1"), eq(ratio(...row(0)), "=", ratio(...row(1))), t("wM1")],
    [t("sM2"), eq(tint(known, show(four[big])), "÷", tint(known, show(four[small])), "=", tint("k", show(s.by))), t("wM2", { a: show(four[small]), c: show(four[big]) })],
    [t(s.down ? "sM3d" : "sM3"), eq(tint(other, full[s.col]), s.down ? "÷" : "×", tint("k", show(s.by)), "=", tint("w", show(s.x) + about(s.x))), t("wM3")],
    [t("sM4"), eq(ratio(show(done[0]), show(done[1])), "=", ratio(show(done[2]), show(done[3]))), t("wM4", { s: ratio(...low) })]] };
}
function stepsShare(a, b, total) {
  const s = M.share(a, b, total), T = show(total), one = tint("k", show(s.one));
  return { s, list: [
    [t("sS1"), eq(tint("a", a), "+", tint("b", b), "=", s.parts), t("wS1", { a, b })],
    [t("sS2"), eq(tint("w", T), "÷", s.parts, "=", one + about(s.one)), t("wS2", { t: T, n: s.parts })],
    [t("sS3"), eq(`${t("nA")}:`, tint("a", a), "×", one, "=", tint("a", show(s.a) + about(s.a))) + eq(`${t("nB")}:`, tint("b", b), "×", one, "=", tint("b", show(s.b) + about(s.b))), t("wS3")],
    [t("sS4"), eq(tint("a", show(s.a)), "+", tint("b", show(s.b)), "=", tint("w", T)), t("wS4")]] };
}
function stepsRate(p, q, ctx) {
  const x = M.over(p, q);
  return { x, list: [
    [t("sR1"), eq(ratio(show(p), show(q))), t("wR1", { a: tint("a", t("a" + ctx)), b: tint("b", t("b" + ctx)) })],
    [t("sR2", { q: show(q) }), eq(`${t("a" + ctx)}:`, tint("a", show(p)), "÷", show(q), "=", tint("w", show(x) + about(x))) + eq(`${t("b" + ctx)}:`, tint("b", show(q)), "÷", show(q), "=", tint("b", 1)), t("wR2")],
    [t("sR3"), eq(tint("w", show(x) + about(x)), t("per" + ctx)), t("wR3")]] };
}
function stepsCompare(m1, m2) {
  const s = M.compare(m1, m2), ready = s.k1 === 1 && s.k2 === 1, up = (n, m, k) => eq(`${t("mix", { n })}:`, k > 1 ? scaled(...m, k) : ratio(...m));
  return { s, list: [
    [t("sC1"), eq(`${t("mix", { n: 1 })}:`, ratio(...m1)) + eq(`${t("mix", { n: 2 })}:`, ratio(...m2)), t("wC1")],
    [t(ready ? "sC2e" : "sC2"), up(1, m1, s.k1) + up(2, m2, s.k2), t(ready ? "wC2e" : "wC2")],
    [t("sC3"), eq(tint("a", s.a1), s.a1 > s.a2 ? ">" : s.a1 < s.a2 ? "<" : "=", tint("a", s.a2)) + eq(tint("w", s.more ? t("bluer", { n: s.more }) : t("sameMix"))), t(s.more ? "wC3" : "wC0")]] };
}
const stepsSimplest = (a, b) => {
  const g = M.gcd(a, b);
  return [[t("sG1"), eq("GCF =", tint("k", g)), t("wG1", { g, a, b })],
    [t("sG2"), eq(simplified(a, b)), ""]];
};
const stepHTML = ([title, math, why], i, extra = "") => `<li class="${extra}" style="--i:${i}"><span class="t">${i + 1}. ${title}</span><span class="m">${math}</span>${why ? `<span class="why">${why}</span>` : ""}</li>`;

/* ---------- Diagrams ---------- */
// Two ratios, one above the other. sign is the text beside the arrows; seen: 0 nothing, 1 the known arrow, 2 everything.
function twoRows(top, bottom, sign, { up = false, known = 0, gap = null, seen = 2, heads = null } = {}) {
  const arrow = `<svg viewBox="0 0 22 42" aria-hidden="true"><path d="${up ? "M11 38V5M4 13l7-8 7 8" : "M11 4v33M4 29l7 8 7-8"}"/></svg>`;
  const cell = (v, i, row) => `<span class="cell ${"ab"[i]}${gap === row * 2 + i && seen > 1 ? " ans pop" : ""}">${gap === row * 2 + i && seen < 2 ? "?" : v}</span>`;
  const arr = (i) => `<span class="arr">${seen > 1 || seen === 1 && known === i ? arrow + sign : ""}</span>`;
  return `<div class="rt">${heads ? `<small class="a">${heads[0]}</small><span></span><small class="b">${heads[1]}</small>` : ""}${cell(top[0], 0, 0)}<span>:</span>${cell(top[1], 1, 0)}${arr(0)}<span></span>${arr(1)}${cell(bottom[0], 0, 1)}<span>:</span>${cell(bottom[1], 1, 1)}</div>`;
}
function tape(a, b, { total = "", one = "", sums = null } = {}) {
  const n = a + b, cells = (c, m) => `<span class="c ${c}">${one && n <= 10 ? one : ""}</span>`.repeat(m);
  return `<div class="tape" style="grid-template-columns:repeat(${n},minmax(0,1fr))">${total ? `<b class="w" style="grid-column:1/-1">${total}</b><span class="br top w" style="grid-column:1/-1"></span>` : ""}${cells("a", a)}${cells("b", b)}${sums ? `<span class="br bot a" style="grid-column:span ${a}"></span><span class="br bot b" style="grid-column:span ${b}"></span><b class="a pop" style="grid-column:span ${a}">${sums[0]}</b><b class="b pop" style="grid-column:span ${b}">${sums[1]}</b>` : ""}${one && n > 10 ? `<span class="one"><i></i>= ${one}</span>` : ""}</div>`;
}
// stage 0: the mixes, 1: the same yellow, 2: the colors and the answer
function twoMixes(m1, m2, stage, withCups) {
  const s = M.compare(m1, m2), box = document.createElement("div");
  box.className = "mixes";
  [[m1, s.k1, s.a1], [m2, s.k2, s.a2]].forEach(([m, k, x], i) => {
    const d = document.createElement("div");
    const down = tint("k", `↓ × ${k}`);
    d.innerHTML = `<b>${t("mix", { n: i + 1 })}</b>${!withCups && stage > 0 && k > 1 ? `<span class="grow">${tint("a", m[0])}<span>:</span>${tint("b", m[1])}${down}<span></span>${down}${tint("a", x)}<span>:</span>${tint("b", s.m)}</span>` : ratio(...m)}${withCups ? `<div class="cups">${cup("a").repeat(m[0])}</div><div class="cups">${cup("b").repeat(m[1])}</div>` : ""}`;
    if (!withCups || stage > 1) d.append(stage > 1 ? pail(...m, .7) : pail(0, 0));
    if (stage > 1 && (s.more === i + 1)) d.classList.add("win");
    box.append(d);
  });
  return box;
}

/* ---------- Solve ---------- */
const solve = { mode: "miss", ctx: 0, vals: { miss: ["2", "3", "8", ""], share: ["2", "3", "40"], rate: ["12", "4"], comp: ["3", "2", "2", "3"] } };
let shown = null, at = 0, timer = 0, warning = null;  // shown: { build(), draw(step) } for the problem on screen
const LIMIT = 10000;

function drawForm() {
  const { mode, vals, ctx } = solve, v = vals[mode];
  $$("[data-mode]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.mode === mode));
  const box = (i, c, label = t(i % 2 ? "second" : "first")) => `<input type="text" class="${c}" data-v="${i}" value="${v[i]}" inputmode="decimal" maxlength="7" aria-label="${label}">`;
  const named = (i, c, label) => `<label class="${c}">${label}${box(i, c, label)}</label>`;
  const blue = t("blueCups"), yellow = t("yellowCups");
  $("#need").textContent = t({ miss: "pMiss", share: "pShare", rate: "pRate", comp: "pComp" }[mode]);
  $("#boxes").innerHTML = {
    miss: () => `<span class="set">${box(0, "a")}:${box(1, "b")}</span>=<span class="set">${box(2, "a")}:${box(3, "b")}</span>`,
    share: () => `<span class="set">${named(0, "a", t("blueParts"))}:${named(1, "b", t("yellowParts"))}</span>${named(2, "w", t("total"))}`,
    rate: () => `<label>${t("ctx")}<select id="ctx">${[0, 1, 2].map((i) => `<option value="${i}"${i === ctx ? " selected" : ""}>${t("ctx" + i)}</option>`).join("")}</select></label><span class="set">${named(0, "a", t("a" + ctx))}:${named(1, "b", t("b" + ctx))}</span>`,
    comp: () => [0, 1].map((i) => `<fieldset><legend>${t("mix", { n: i + 1 })}</legend>${named(i * 2, "a", blue)}:${named(i * 2 + 1, "b", yellow)}</fieldset>`).join("")
  }[mode]();
  $("#msg").innerHTML = warning ? t(warning[0], { m: warning[1] }) : "";
}
const setWarning = (w) => { warning = w; $("#msg").innerHTML = w ? t(w[0], { m: w[1] }) : ""; };
$("#boxes").addEventListener("input", (e) => {
  if (e.target.id === "ctx") { solve.ctx = +e.target.value; closeResult(); return drawForm(); }
  solve.vals[solve.mode][e.target.dataset.v] = e.target.value;
  e.target.removeAttribute("aria-invalid");
  setWarning(null);
  closeResult();
});
function pauseSteps() { clearInterval(timer); timer = 0; }
function closeResult() { pauseSteps(); shown = null; $("#out").hidden = true; }
$$("[data-mode]").forEach((b) => b.onclick = () => { solve.mode = b.dataset.mode; warning = null; closeResult(); drawForm(); });

// Turns the boxes into a problem, or says what is wrong and gives null.
function readForm() {
  const { mode, ctx } = solve, v = solve.vals[mode], bad = [];
  const small = { share: 20, comp: 20 }[mode];
  const nums = v.map((s, i) => {
    if (mode === "miss" && !s.trim()) return null;
    const cap = small && !(mode === "share" && i === 2) ? small : LIMIT, x = small && cap === small ? whole(s, cap) : M.parse(s);
    const value = typeof x === "number" ? F(x) : x;
    if (!value || value.n / value.d > cap) bad.push([i, cap]);
    return value;
  });
  $$("[data-v]").forEach((e) => e.setAttribute("aria-invalid", bad.some(([i]) => i === +e.dataset.v)));
  if (bad.length) { setWarning([small && bad[0][1] === small ? "needInt" : "eNum", bad[0][1]]); $(`[data-v="${bad[0][0]}"]`).focus(); return null; }
  if (mode === "miss" && nums.filter((x) => !x).length !== 1) { setWarning(["eGap"]); return null; }
  const n = nums.map((x) => x && x.n);
  if (mode === "miss") return {
    build: () => stepsMissing(nums).list,
    draw: (i) => { const { s, done } = stepsMissing(nums), d = done.map(show); return twoRows(d.slice(0, 2), d.slice(2), `${s.down ? "÷" : "×"} ${show(s.by)}`, { up: s.full === 1, known: 1 - s.col, gap: s.gap, seen: Math.min(i, 2) }); }
  };
  if (mode === "share") return {
    build: () => stepsShare(n[0], n[1], nums[2]).list,
    draw: (i) => { const s = M.share(n[0], n[1], nums[2]); return tape(n[0], n[1], { total: show(nums[2]), one: i > 0 ? show(s.one) : "", sums: i > 1 ? [show(s.a), show(s.b)] : null }); }
  };
  if (mode === "rate") return {
    build: () => stepsRate(nums[0], nums[1], ctx).list,
    draw: (i) => twoRows([show(nums[0]), show(nums[1])], [show(M.over(nums[0], nums[1])), 1], `÷ ${show(nums[1])}`, { gap: 2, seen: i ? 2 : 0, heads: [t("a" + ctx), t("b" + ctx)] })
  };
  return { build: () => stepsCompare(n.slice(0, 2), n.slice(2)).list, draw: (i) => twoMixes(n.slice(0, 2), n.slice(2), i) };
}
function drawSteps() {
  if (!shown) return;
  const list = shown.build(), end = list.length - 1, picture = shown.draw(at);
  if (typeof picture === "string") $("#draw").innerHTML = picture; else $("#draw").replaceChildren(picture);
  $("#list").innerHTML = list.slice(0, at + 1).map((s, i) => stepHTML(s, i, i === at ? (i === end ? "now last" : "now") : "")).join("");
  $("#prev").disabled = at === 0;
  $("#next").disabled = at === end;
  $("#play").innerHTML = timer ? `${SimKit.icon("pause")}<span>${t("pause")}</span>` : at === end ? `${SimKit.icon("replay")}<span>${t("replay")}</span>` : `${SimKit.icon("play")}<span>${t("play")}</span>`;
}
function moveTo(i) {
  at = i;
  const end = shown.build().length - 1;
  if (at === end) { pauseSteps(); tune([523, 659, 784, 1047]); } else beep(520 + 70 * at, .14);
  drawSteps();
}
function playSteps() {
  pauseSteps();
  if (at === shown.build().length - 1) at = 0;
  timer = setInterval(() => moveTo(at + 1), 2600);
  drawSteps();
}
$("#form").onsubmit = (e) => {
  e.preventDefault();
  setWarning(null);
  closeResult();
  shown = readForm();
  if (!shown) return;
  at = 0;
  $("#out").hidden = false;
  playSteps();
  $("#out").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
};
$("#play").onclick = () => { if (timer) { pauseSteps(); drawSteps(); } else playSteps(); };
$("#prev").onclick = () => { pauseSteps(); moveTo(at - 1); };
$("#next").onclick = () => { pauseSteps(); moveTo(at + 1); };
$("#random").onclick = () => {
  const { mode } = solve, p = M.problem({ miss: "miss", share: "share", rate: "rate", comp: "comp" }[mode]);
  solve.vals[mode] = { miss: () => p.four.map((v) => v === null ? "" : String(v)), share: () => [p.a, p.b, p.total].map(String), rate: () => [p.p, p.q].map(String), comp: () => [...p.m1, ...p.m2].map(String) }[mode]();
  if (mode === "rate") solve.ctx = p.ctx;
  warning = null;
  closeResult();
  drawForm();
};

/* ---------- Practice ---------- */
const ROUND = 10;
let P = null; // { lv, n, marks, q, tries, over, choice, say }
function newRound(lv) { P = { lv, n: 0, marks: [], q: null }; nextQuestion(); }
function nextQuestion() {
  const types = M.TYPES[P.lv], before = JSON.stringify(P.q);
  P.n += 1;
  do P.q = M.problem(types[(P.n - 1) % types.length]); while (JSON.stringify(P.q) === before);
  Object.assign(P, { tries: 0, over: false, choice: null, say: null });
  drawPractice();
}
const NAMES = { a: "nA", b: "nB", w: "nW" };
function question(q) {
  const v = (x) => tint("k", x);
  return {
    write: () => t("qW", { x: t(TO[q.ask]) }),
    simp: () => t("qS", { r: ratio(q.a, q.b) }),
    miss: () => t("qM"),
    equiv: () => t("qE", { r: ratio(...q.r1), s: ratio(...q.r2) }),
    rate: () => t("qR" + q.ctx, { a: tint("a", q.p), b: tint("b", q.q) }),
    share: () => t("qH", { r: ratio(q.a, q.b), t: tint("w", q.total), c: tint("ab"[q.color], t(q.color ? "nB" : "nA")) }),
    comp: () => t("pComp"),
    fix: () => t("qX", { n: v(q.n), r: ratio(q.a, q.b), s: ratio(q.c, q.wrong), c: tint("a", q.c) })
  }[q.type]();
}
function figure(q) {
  if (q.type === "write") return `<div class="cups">${cup("a").repeat(q.a)}</div><div class="cups">${cup("b").repeat(q.b)}</div>`;
  if (q.type === "miss") { const f = q.four.map((v) => v ?? "?"); return twoRows(f.slice(0, 2), f.slice(2), "", { seen: 0 }); }
  if (q.type === "share") return tape(q.a, q.b, { total: q.total });
  if (q.type === "comp") return twoMixes(q.m1, q.m2, P.over ? 2 : 0, true);
  return "";
}
function solution(q) {
  return {
    write: () => { const n = { a: q.a, b: q.b, w: `${q.a + q.b}` }, [x, y] = q.ask; return [[t("sW1"), [x, y].map((c) => eq(`${t(NAMES[c])}:`, c === "w" ? `${tint("a", q.a)} + ${tint("b", q.b)} = ` : "", tint(c, n[c]))).join(""), ""], [t("sW2"), eq(ratio(n[x], n[y], x, y)), t("order")]]; },
    simp: () => stepsSimplest(q.a, q.b),
    miss: () => stepsMissing(q.four.map((v) => v && F(v))).list,
    equiv: () => { return [[t("sE1"), eq(simplified(...q.r1)) + eq(simplified(...q.r2)), t(q.answer === "yes" ? "wE1" : "wE0", { n: q.n })]]; },
    rate: () => stepsRate(F(q.p), F(q.q), q.ctx).list,
    share: () => stepsShare(q.a, q.b, F(q.total)).list,
    comp: () => stepsCompare(q.m1, q.m2).list,
    fix: () => stepsMissing([F(q.a), F(q.b), F(q.c), null]).list
  }[q.type]();
}
function drawPractice() {
  $$("[data-lv]").forEach((b) => b.setAttribute("aria-pressed", P && +b.dataset.lv === P.lv));
  if (!P) return;
  const { q, n, marks } = P, right = marks.filter(Boolean).length;
  if (n > ROUND) return drawScore(right);
  const box = (i) => `<input type="text" class="w" data-ans="${i}" inputmode="decimal" maxlength="7" autocomplete="off" aria-label="${t("answer")}">`;
  const choice = (v, text) => `<button type="button" class="pick${P.over && v === q.answer ? " good" : ""}" data-pick="${v}" aria-pressed="${P.choice === v}">${text}</button>`;
  const kept = $$("[data-ans]").map((e) => e.value), sameQ = $("#pcard").dataset.n === `${P.lv}-${n}`;
  $("#pcard").dataset.n = `${P.lv}-${n}`;
  $("#pcard").innerHTML = `<div class="topline"><span>${t("qn", { n, m: ROUND })}</span><span>${t("right", { n: right })}</span></div>
<div class="dots" aria-hidden="true">${Array.from({ length: ROUND }, (_, i) => `<i class="${i < marks.length ? (marks[i] ? "y" : "n") : i === n - 1 ? "at" : ""}"></i>`).join("")}</div>
<form id="pf" novalidate><p id="ask">${question(q)}</p><div id="fig"></div>
<div id="ans">${q.type === "write" || q.type === "simp" ? `${box(0)}:${box(1)}` : q.type === "equiv" ? choice("yes", t("yes")) + choice("no", t("no")) : q.type === "comp" ? choice("1", t("mix", { n: 1 })) + choice("2", t("mix", { n: 2 })) + choice("0", t("sameMix")) : box(0)}</div>
<div class="row">${P.over ? `<button class="primary" id="go">${t(n === ROUND ? "finish" : "nextQ")}</button>` : `<button class="primary">${t("check")}</button><button type="button" id="sol">${t("showSol")}</button>`}</div></form><div id="fb" aria-live="polite"></div>`;
  const f = figure(q);
  if (typeof f === "string") $("#fig").innerHTML = f; else $("#fig").append(f);
  if (sameQ) $$("[data-ans]").forEach((e, i) => { e.value = kept[i] ?? ""; });
  $$("[data-ans]").forEach((e) => { e.disabled = P.over; });
  $$("[data-pick]").forEach((b) => { b.disabled = P.over; b.onclick = () => { P.choice = b.dataset.pick; $$("[data-pick]").forEach((x) => x.setAttribute("aria-pressed", x === b)); }; });
  $("#pf").onsubmit = (e) => { e.preventDefault(); P.over ? nextOrScore() : checkAnswer(); };
  if ($("#sol")) $("#sol").onclick = () => finishQuestion(false);
  if (P.say) $("#fb").innerHTML = P.say();
}
const nextOrScore = () => { if (P.n === ROUND) { P.n += 1; drawPractice(); } else { nextQuestion(); ($("[data-ans]") || $("[data-pick]")).focus({ preventScroll: true }); } };

// Gives true, or the hint for this wrong answer.
function judge(q) {
  if (q.type === "equiv") return P.choice === null ? "hType" : P.choice === q.answer || ["hE"];
  if (q.type === "comp") return P.choice === null ? "hType" : P.choice === q.answer || ["hC"];
  const v = $$("[data-ans]").map((e) => M.parse(e.value, 3));
  if (v.some((x) => !x)) return "hType";
  const is = (x, n) => M.same(x, F(n));
  if (q.type === "write" || q.type === "simp") {
    const [x, y] = q.answer, value = M.over(v[0], v[1]), good = M.same(value, F(x, y));
    if (q.type === "write") return good || (x !== y && M.same(value, F(y, x)) ? ["hRev"] : q.ask[1] === "w" ? ["hAll", q] : ["hW"]);
    return is(v[0], x) && is(v[1], y) || (good ? ["hStill"] : M.same(value, F(y, x)) ? ["hRev"] : ["hS", q]);
  }
  if (is(v[0], q.answer)) return true;
  if (q.type === "miss") { const [a, b, c, d] = q.four, add = [b && c + (b - d) , a && d + (a - c), a && a + (d - b), b && b + (c - a)][q.four.indexOf(null)]; return [is(v[0], Math.max(add, 0) || -1) ? "hAdd" : "hM"]; }
  if (q.type === "rate") return ["hR", { b: q.q }];
  if (q.type === "share") return is(v[0], q.one) ? ["hOne"] : is(v[0], q.other) ? ["hOther"] : ["hH", q];
  return is(v[0], q.wrong) ? ["hAdd"] : ["hX", q];
}
function checkAnswer() {
  const r = judge(P.q);
  if (r === "hType") { P.say = () => `<p class="note">${t("hType")}</p>`; beep(300, .15); return drawPractice(); }
  if (r === true) return finishQuestion(true);
  P.tries += 1;
  if (P.tries > 1) return finishQuestion(false);
  P.say = () => `<p class="note"><b>${t("notYet")}</b> ${t(r[0], r[1])}</p>`;
  tune([330, 262], .18, .14);
  drawPractice();
  ($("[data-ans]") || $("[data-pick]")).focus({ preventScroll: true });
}
function finishQuestion(won) {
  P.over = true;
  P.marks.push(won);
  let fresh = true;
  P.say = () => { const html = `${won ? `<p class="note ok"><b>${t("yay")}</b></p>` : ""}<h3>${t("solIs")}</h3><ol class="steps${fresh ? " go" : ""}">${solution(P.q).map((s, i, all) => stepHTML(s, i, i === all.length - 1 ? "last" : "")).join("")}</ol>`; fresh = false; return html; };
  if (won) { tune([523, 659, 784, 1047]); } else beep(392, .2);
  drawPractice();
  if (won) confetti($("#go"));
  $("#go").focus({ preventScroll: true });
}
function drawScore(right) {
  const stars = right >= 9 ? 3 : right >= 7 ? 2 : right >= 4 ? 1 : 0, star = (on) => `<svg viewBox="0 0 24 24" class="${on ? "on pop" : ""}"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>`;
  const first = $("#pcard").dataset.n !== "score";
  $("#pcard").dataset.n = "score";
  $("#pcard").innerHTML = `<div class="score"><h2>${t("done")}</h2><div class="stars" aria-hidden="true">${[1, 2, 3].map((i) => star(i <= stars)).join("")}</div><p class="say">${t("doneN", { n: tint("w", right), m: ROUND })}</p><div class="row"><button id="again">${t("again")}</button>${P.lv < 3 ? `<button class="primary" id="up">${t("nextLv")}</button>` : ""}</div></div>`;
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
    bit.style.cssText = `left:${left + width / 2}px;top:${top}px;background:${["#3b82f6", "#ffc93c", "#3fae49", "#ec4899"][i % 4]};--x:${Math.random() * 360 - 180}px;--y:${Math.random() * -220 + 40}px;--r:${Math.random() * 720}deg`;
    bit.onanimationend = () => bit.remove();
    document.body.append(bit);
  }
}

/* ---------- Vocabulary. The English word stays next to the translation, since classes and tests use it. ---------- */
function drawVocab() {
  const term = (k) => { const en = WORDS[k][0], x = t(k); return `<h3 class="vterm"><span>${x}${x === en ? "" : ` <small lang="en">${en}</small>`}</span>${SimKit.sayButton(en, t("hear", { w: en }))}</h3>`; };
  const lines = `<svg class="mini" viewBox="0 0 240 74" aria-hidden="true"><g stroke-width="3" stroke="var(--a)"><path d="M10 28H230"/><path d="M10 21v14M80 21v14M150 21v14M220 21v14"/></g><g stroke-width="3" stroke="var(--b)"><path d="M10 48H230"/><path d="M10 41v14M80 41v14M150 41v14M220 41v14"/></g><g font-size="15" text-anchor="middle" font-weight="800"><g fill="var(--a)"><text x="10" y="15">0</text><text x="80" y="15">2</text><text x="150" y="15">4</text><text x="220" y="15">6</text></g><g fill="var(--b)"><text x="10" y="71">0</text><text x="80" y="71">3</text><text x="150" y="71">6</text><text x="220" y="71">9</text></g></g></svg>`;
  const words = [
    ["vRatio", "dRatio", `${ratio(3, 2)} = ${frac(3, 2, "a", "b")}`],
    ["vPP", "dPP", `${ratio(3, 2)}<small>${t("toAB")}</small>`],
    ["vPW", "dPW", `${ratio(3, 5, "a", "w")}<small>${t("toAW")}</small>`],
    ["vEq", "dEq", `${ratio(2, 3)} = ${ratio(8, 12)}`],
    ["vSF", "dSF", `${ratio(12, 18)} = ${ratio(2, 3)}`],
    ["vSc", "dSc", scaled(2, 3, 4)],
    ["vUR", "dUR", `${frac(`12 ${t("a0")}`, `4 ${t("b0")}`, "a", "b")} = <span>${tint("w", 3)} ${t("per0")}</span>`],
    ["table", "dTable", `<table class="rtab" style="min-width:0;font-size:17px"><tr>${[2, 4, 6].map((v) => `<td class="a">${v}</td>`).join("")}</tr><tr>${[3, 6, 9].map((v) => `<td class="b">${v}</td>`).join("")}</tr></table>`],
    ["vTape", "dTape", ratio(2, 3) + tape(2, 3)],
    ["lines", "dLines", lines]];
  $("#vocab").innerHTML = `<div class="card"><h2>${t("vocab")}</h2><div class="words">${words.map(([k, d, x]) => `<div>${term(k)}<p>${t(d)}</p><div class="ex">${x}</div></div>`).join("")}</div></div>`;
}

/* ---------- Tabs, guide, language ---------- */
const TABS = ["learn", "equiv", "solve", "prac", "vocab"];
function openTab(name) {
  TABS.forEach((s) => { $("#" + s).hidden = s !== name; $("#t-" + s).setAttribute("aria-selected", s === name); });
  if (name !== "solve" && timer) { pauseSteps(); drawSteps(); }
  if (name === "prac" && !P) newRound(1);
  if (name === "equiv") drawEquiv();
}
$$(".tab").forEach((b) => b.onclick = () => openTab(b.dataset.t));
$("#guide").onclick = () => $("#gd").showModal();
$("#gx").onclick = () => $("#gd").close();
$("#gd").onclick = (e) => { if (e.target === $("#gd")) $("#gd").close(); };
function setLang(l) {
  LG = CODES.includes(l) ? l : "en";
  document.documentElement.lang = LG;
  $("#lang").value = LG;
  store("ratios-lang", LG);
  $$("[data-i]").forEach((e) => { e.textContent = t(e.dataset.i); });
  $$("[data-ia]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.ia)));
  $("#gl").innerHTML = [1, 2, 3, 4, 5].map((n) => `<li>${t("g" + n)}</li>`).join("");
  soundText();
  drawSteppers();
  drawLearn();
  drawEquiv();
  drawSimplest();
  drawForm();
  drawSteps();
  drawPractice();
  drawVocab();
}
$("#lang").onchange = (e) => setLang(e.target.value);
setLang(store("ratios-lang") || "en");
}
