/* Terminating and Repeating Decimals. The math is in math.js, every word in words.js, the shared parts in js/lesson.js. */
{
const M = window.DecimalMath, { $, $$, frac, nb } = SimLesson;
const S = { n: 3, d: 8, D: M.divide(3, 8) };
const EXAMPLES = [[3, 8], [1, 3], [5, 6], [7, 20], [3, 11], [2, 7], [17, 4], [22, 7]];
const L = SimLesson({
  id: "decimals", version: "1.0.0", words: window.DECIMAL_WORDS, tabs: ["see", "test"], guide: 4,
  draw: () => { drawView(P.at); drawTest(); }, round: () => M.round(frac),
  vocab: [["Term", `${frac(3, 8)} = 0.375`], ["Reps", `${frac(1, 3)} = 0.333…`], ["Bar", `0.2727… = ${M.bar(0, "", "27")}`], ["Num", `<span class="a">${frac(3, 8)}</span>`], ["Den", `<span class="b">${frac(3, 8)}</span>`], ["Quo", "8 ÷ 2 = <b class='d'>4</b>"], ["Rem", "30 − 24 = <b class='r'>6</b>"], ["Prime", "12 = 2 × 2 × 3"], ["Rat", `${frac(5, 6)} = ${M.decimal(5, 6)}`]],
});
const { t } = L;

/* ---------- The division on paper. One column for each digit, one more for the decimal point. ---------- */
const CW = 25, RH = 32;
function paper(at) {
  const { D } = S, digits = String(S.n), view = D.views[at], done = view.kind === "end", shown = done ? D.steps.length - 1 : view.i ?? -1, left = String(S.d).length * 17 + 26;
  const last = D.steps.at(-1).pos, places = Math.max(0, last - D.whole + 1), point = shown >= 0 && D.steps[shown].pos >= D.whole, X = (pos) => left + CW * (pos + .5) + (pos >= D.whole ? 13 : 0), Y = (r) => 26 + RH * r;
  const W = X(last) + CW, out = [], back = [];
  const put = (s, pos, row, cls) => [...String(s)].forEach((c, i, all) => out.push(`<text class="${cls}" x="${X(pos - all.length + 1 + i)}" y="${Y(row)}">${c}</text>`));
  const ring = (s, pos, row) => { const a = X(pos - String(s).length + 1) - 12; back.push(`<rect class="ring" x="${a}" y="${Y(row) - 14}" width="${X(pos) + 12 - a}" height="28" rx="9"/>`); };
  // The first line: the number we divide, with the zeros we brought down so far
  [...digits].forEach((c, i) => put(c, i, 1, "n"));
  if (point) { out.push(`<text class="n" x="${left + CW * D.whole + 6}" y="${Y(1)}">.</text><text class="q" x="${left + CW * D.whole + 6}" y="${Y(0)}">.</text>`); for (let p = D.whole; p <= D.steps[shown].pos; p += 1) put(0, p, 1, "z"); }
  let row = 1;
  const twin = D.end === "repeat" && done ? D.rems[D.back] : null;
  D.steps.slice(0, shown + 1).forEach((s, i) => {
    const now = i === shown && !done, before = D.steps[i - 1], first = D.rems[0] === twin && s.pos === D.whole - 1;
    if (before && row > 1) { put(s.pos < D.whole ? digits[s.pos] : 0, s.pos, row, `z${now && view.kind === "digit" ? " new" : ""}`); }
    put(s.q, s.pos, 0, `q${now && view.kind === "digit" ? " new" : ""}`);
    if (s.q && !(now && view.kind === "digit")) {
      const cls = now ? " new" : "", w = String(s.prod).length, x0 = X(s.pos - Math.max(w, String(s.cur).length) + 1) - 13;
      put(s.prod, s.pos, row + 1, "v" + cls);
      out.push(`<text class="z${cls}" x="${x0 - 6}" y="${Y(row + 1)}">−</text><path class="${cls}" d="M${x0} ${Y(row + 1) + 16}H${X(s.pos) + 12}"/>`);
      row += 2;
      if (s.rem || i === shown) put(s.rem, s.pos, row, "m" + cls);
    }
    if (twin !== null && s.rem === twin && (s.pos === last || first || D.rems[s.pos - D.whole + 1] === twin)) ring(twin, s.pos, row);
  });
  if (done && D.end === "repeat") { const a = X(D.whole + D.back) - 10, b = X(last) + 10; out.push(`<path class="bar" d="M${a} ${Y(0) - 18}H${b}"/>`); }
  const H = Y(row) + 24;
  out.push(`<path d="M${left - 8} ${Y(1) - 17}H${X(Math.max(D.whole - 1, shown >= 0 ? D.steps[shown].pos : 0)) + 14}M${left - 8} ${Y(1) - 17}q10 17 -5 34"/>`, `<text class="v" x="${(left - 18) / 2}" y="${Y(1)}">${S.d}</text>`);
  return `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${S.n} ÷ ${S.d}">${back.join("")}${out.join("")}</svg>`;
}
function talk(at) {
  const { D } = S, v = D.views[at], { n, d } = S;
  if (v.kind === "set") return t("lSet", { n: `<b class="a">${n}</b>`, d: `<b class="b">${d}</b>` });
  if (v.kind === "end") return D.end === "whole" ? t("endWhole") : D.end === "stop" ? t("endStop") : D.end === "long" ? t("endLong", { k: D.rep.length }) : t("endRepeat", { r: `<b class="l">${D.rems[D.back]}</b>` });
  const s = D.steps[v.i], w = { c: `<b class="a">${s.cur}</b>`, d: `<b class="b">${d}</b>`, q: `<b class="d">${s.q}</b>`, p: `<b class="b">${s.prod}</b>`, r: `<b class="r">${s.rem}</b>` };
  if (v.kind === "minus") return t("lMinus", w);
  const down = v.i === 0 ? "" : s.pos === D.whole ? t("lPoint", w) : s.pos > D.whole ? t("lZero", w) : t("lDown", { ...w, x: String(n)[s.pos] });
  return `${down} ${t(s.q ? "lFit" : "lNone", w)}`;
}
const kindOf = (n, d) => { const ok = M.ends(n, d); return `<span class="kind${ok ? "" : " go"}">${t(ok ? "term" : "reps")}</span>`; };
function drawView(at) {
  const { D } = S, v = D.views[at], end = v.kind === "end", step = D.steps[end ? D.steps.length - 1 : v.i] || {}, seen = v.kind === "set" ? 0 : step.pos - D.whole + 1 + (end || v.kind === "minus" || !step.q ? 1 : 0), box = $("#work");
  box.innerHTML = paper(at);
  $("#talk").innerHTML = talk(at);
  $("#rems").innerHTML = D.rems.slice(0, Math.max(0, seen)).map((r) => `<b class="${end && D.end === "repeat" && r === D.rems[D.back] ? "back" : ""}">${r}</b>`).join("");
  const long = D.rep.length > 12, value = D.end === "whole" ? D.int : long ? `${D.int}.${D.pre}${D.rep.slice(0, 10)}…` : M.decimal(S.n, S.d);
  $("#res").innerHTML = end ? `<p class="big">${nb(`${frac(S.n, S.d)} = <b class="d">${value}</b>`)}</p>${D.end === "whole" ? "" : kindOf(S.n, S.d)}` : "";
}
const P = L.player($("#play"), { count: () => S.D.views.length, draw: drawView });

/* ---------- The fraction, shared by both tabs ---------- */
const FORM = `<div class="enter"><div class="frac"><span><input type="text" inputmode="numeric" maxlength="3" data-part="n" data-ia="top" class="a"></span><span><input type="text" inputmode="numeric" maxlength="2" data-part="d" data-ia="bot" class="b"></span></div></div><p class="msg" role="alert"></p><div class="chips">${EXAMPLES.map(([n, d], i) => `<button data-ex="${i}">${frac(n, d)}</button>`).join("")}</div>`;
$$(".form").forEach((f) => { f.innerHTML = FORM; });
function setFraction(n, d, from) {
  Object.assign(S, { n, d, D: M.divide(n, d) });
  $$("[data-part]").forEach((e) => { if (e !== from) e.value = S[e.dataset.part]; e.removeAttribute("aria-invalid"); });
  $$(".msg").forEach((e) => { e.textContent = ""; });
  P.stop();
  P.show(0);
  drawTest();
}
$$("[data-part]").forEach((e) => {
  e.oninput = () => {
    const form = e.closest(".form"), read = (k) => { const s = form.querySelector(`[data-part=${k}]`).value.trim(); return /^\d+$/.test(s) ? +s : NaN; }, n = read("n"), d = read("d"), okN = n >= 1 && n <= 999, okD = d >= 2 && d <= 99;
    if (okN && okD) return setFraction(n, d, e);
    form.querySelectorAll("[data-part]").forEach((x) => { const bad = x.dataset.part === "n" ? !okN : !okD; if (bad) x.setAttribute("aria-invalid", "true"); else x.removeAttribute("aria-invalid"); });
    form.querySelector(".msg").textContent = e.value.trim() ? t(okN ? "eBot" : "eTop") : "";
  };
});
$$("[data-ex]").forEach((b) => { b.onclick = () => setFraction(...EXAMPLES[b.dataset.ex]); });

/* ---------- Quick test ---------- */
$("#map").innerHTML = Array.from({ length: 29 }, (_, i) => `<button data-d="${i + 2}"${M.ends(1, i + 2) ? "" : ' class="go"'}>${frac(1, i + 2)}</button>`).join("");
$$("#map button").forEach((b) => { b.onclick = () => { setFraction(1, +b.dataset.d); $("#test").scrollIntoView({ block: "start", behavior: SimLesson.calm.matches ? "auto" : "smooth" }); }; });
function drawTest() {
  const { n, d } = S, [a, b, g] = M.simplify(n, d), f = M.factors(b), other = f.find((p) => p !== 2 && p !== 5), D = S.D;
  const primes = `<span class="primes">${b} = ${f.length ? f.map((p) => `<b class="${p === 2 || p === 5 ? "" : "other"}">${p}</b>`).join(" × ") : "1"}</span>`;
  // Only 2s and 5s: show the fraction with 10, 100, 1,000... on the bottom.
  let ten = 10;
  while (other === undefined && ten % b) ten *= 10;
  const list = [
    { t: `1. ${t("t1")}`, m: g > 1 ? `${frac(n, d)} = ${frac(a, b)}` : frac(a, b), why: g > 1 ? t("t1b", { g }) : t("t1a") },
    { t: `2. ${t("t2")}`, m: primes },
    { t: `3. ${t("t3")}`, why: b === 1 ? t("t3one") : other ? t("t3no", { p: `<b class="l">${other}</b>` }) : t("t3yes") },
    { t: `4. ${t("t4")}`, m: `${!other && b > 1 && ten / b > 1 ? `${frac(a, b)} = ${frac(`${a} × ${ten / b}`, `${b} × ${ten / b}`)} = ${frac((a * ten / b).toLocaleString("en-US"), ten.toLocaleString("en-US"))} = ` : `${frac(a, b)} = `}${D.rep.length > 12 ? `${D.int}.${D.pre}${D.rep.slice(0, 10)}…` : M.decimal(n, d)}`, why: b === 1 ? "" : kindOf(n, d) },
  ];
  $("#tsteps").innerHTML = SimLesson.steps(list, 3);
  $$("#map button").forEach((x) => x.setAttribute("aria-pressed", n === 1 && +x.dataset.d === d));
}
setFraction(3, 8);
L.start();
}
