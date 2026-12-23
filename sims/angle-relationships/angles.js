/* The Angle Relationships simulation. The rules are in math.js, the diagram in figure.js and every word in words.js. */
{
const M = window.AngleMath, WORDS = window.ANGLE_WORDS, { RELS, KEYS } = M;
const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
const CODES = ["en", "vi", "es", "km", "hmn"];
let LG = "en";
const t = (k, v = {}) => WORDS[k][CODES.indexOf(LG)].replace(/\{(\w+)\}/g, (_, n) => v[n]);
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const calm = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- Sound ---------- */
let soundOn = store("angles-sound") !== "0", rang = false;
const beep = (f, d, wait) => { rang = true; if (soundOn) SimKit.note(f, d, wait); };
const tune = (notes, d = .14, gap = .09) => notes.forEach((f, i) => beep(f, d, i * gap));
const tick = (deg) => beep(330 * 2 ** (deg / 90), .05);       // a bigger angle sounds higher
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
$("#snd").onclick = () => { soundOn = !soundOn; store("angles-sound", soundOn ? "1" : "0"); soundText(); };

/* ---------- Pieces of math ---------- */
const nb = (s) => `<span class="nb">${s}</span>`;
const tint = (c, x) => `<b class="${c}">${x}</b>`;
const colours = (rel) => RELS[rel].sum ? ["a", "b"] : ["e", "e"];
const pair = (rel) => { const [x, y] = colours(rel); return [tint(x, "a"), tint(y, "b")]; };
const rule = (rel) => { const [a, b] = pair(rel), s = RELS[rel].sum; return nb(s ? `${a} + ${b} = ${s}°` : `${a} = ${b}`); };
const low = (rel) => t(rel).toLowerCase();
const about = (rel) => `${t("ab")} ${t(rel + "P")}`;
const tagsFor = (a, b) => [`a = ${a}${a === "?" ? "" : "°"}`, `b = ${b}${b === "?" ? "" : "°"}`];

/* ---------- Explore ---------- */
const X = { rel: "alt", tilt: 0, shown: false, th: Object.fromEntries(KEYS.map((k) => [k, M.turnFor(k, RELS[k].start)])) };
$("#picks").innerHTML = KEYS.map((k) => `<button data-rel="${k}"><div></div><span></span></button>`).join("");
$$("#picks button").forEach((b) => {
  const k = b.dataset.rel;
  new AngleFigure(b.firstChild, { rel: k, th: M.turnFor(k, { comp: 45, same: 120 }[k] || 60), mini: true });
  b.onclick = () => { Object.assign(X, { rel: k, tilt: 0, shown: false }); drawExplore(); };
});
const fig1 = new AngleFigure($("#fig1"), { rel: X.rel, th: X.th.alt, move: (th) => { X.th[X.rel] = th; X.shown = false; tick(th); drawExplore(); } });
function drawExplore(keep) {
  const { rel, tilt } = X, r = RELS[rel], th = X.th[rel], { a, b } = M.angles(rel, th, tilt), [ca, cb] = colours(rel), en = WORDS[rel][0];
  const words = { rel, th, tilt, tags: tagsFor(a, b), name: t("turn") };
  if (keep) { Object.assign(fig1.o, words); fig1.draw(); } else fig1.set(words);
  $$("#picks button").forEach((x) => { x.lastChild.textContent = t(x.dataset.rel); x.setAttribute("aria-pressed", x.dataset.rel === rel); });
  $("#xname").innerHTML = `<span>${t(rel)}</span>${SimKit.sayButton(en, t("hear", { w: en }))}`;
  const more = WORDS[rel + "Also"]?.[0];
  $("#xalso").hidden = LG === "en" && !more;
  $("#xalso").textContent = t("also", { n: more, e: en + (more ? ` (${more})` : "") });
  $("#xdef").textContent = about(rel) + (WORDS[rel + "X"] ? ` ${t(rel + "X")}` : "");
  const A = tint(ca, `${a}°`), B = tint(cb, `${b}°`), [la, lb] = pair(rel);
  $("#xrule").className = `rule${tilt ? " off" : ""}`;
  $("#xrule").innerHTML = !tilt ? `${rule(rel)}<span class="live">${nb(r.sum ? `${A} + ${B} = ${r.sum}°` : `${A} = ${B}`)}</span>`
    : r.sum ? `${nb(`${la} + ${lb} ≠ ${r.sum}°`)}<span class="live">${nb(`${A} + ${B} = ${a + b}°`)}</span>` : `${nb(`${la} ≠ ${lb}`)}<span class="live">${nb(`${A} ≠ ${B}`)}</span>`;
  $("#why").innerHTML = SimKit.icon(X.shown ? "replay" : "play") + t("why");
  $("#par").hidden = !r.par;
  $("#par").setAttribute("aria-checked", !tilt);
  const say = X.shown ? tilt ? t(r.sum ? "failS" : "failE", { d: Math.abs(tilt) }) : t(rel + "W") : r.par ? t(tilt ? "broken" : "needs") : "";
  $("#xsay").hidden = !say;
  $("#xsay").className = `note${tilt ? " no" : X.shown ? " ok" : ""}`;
  if ($("#xsay").textContent !== say) $("#xsay").textContent = say;
}
$("#why").onclick = () => {
  X.shown = true;
  drawExplore(true);
  tune(X.tilt ? [440, 392, 330] : [440, 523, 659], .16, .45);
  if (innerWidth <= 900) $("#fig1").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
  fig1.play();
};
$("#par").onclick = () => { X.tilt = X.tilt ? 0 : M.TILT; X.shown = false; tune(X.tilt ? [440, 330] : [440, 587]); drawExplore(); };

/* ---------- Find the angle ---------- */
const F = { rel: "alt", a: RELS.alt.start, at: 0, fresh: false };
const fig2 = new AngleFigure($("#fig2"), { rel: F.rel, th: 65 });
function solution(rel, a) {
  const { sum, par } = RELS[rel], b = M.other(rel, a), [ca, cb] = colours(rel), A = tint(ca, `${a}°`), B = tint(cb, `${b}°`), lb = tint(cb, "b");
  const list = [
    { h: t("s1"), why: `${par ? `${t("s1p")} ` : ""}${t("is", { ab: t("ab"), n: low(rel) })}` },
    { h: t("s2"), m: rule(rel) }];
  if (!sum) list.push({ h: t("s3"), m: nb(`${lb} = ${B}`), why: t("eqWhy") });
  else list.push({ h: t("s3"), m: nb(`${A} + ${lb} = ${sum}°`) }, { h: t("s4"), m: `${nb(`${lb} = ${sum}° − ${A}`)} ${nb(`= ${B}`)}`, why: t("subWhy", { c: nb(`${A} + ${B} = ${sum}°`) }) });
  return list;
}
function drawFind() {
  const { rel, a } = F, r = RELS[rel], all = solution(rel, a), end = F.at === all.length - 1, tags = tagsFor(a, end ? M.other(rel, a) : "?");
  fig2.set({ rel, th: M.turnFor(rel, a), tags, name: `${t(rel)}: ${tags.join(", ")}` });
  if (end && F.fresh) fig2.play();
  $("#frel").innerHTML = KEYS.map((k) => `<option value="${k}"${k === rel ? " selected" : ""}>${t(k)}</option>`).join("");
  $("#fal").innerHTML = `${t("angA")} = ${tint(colours(rel)[0], `${a}°`)}`;
  Object.assign($("#fa"), { min: r.min, max: r.max });
  $("#fa").value = a;
  $("#fa").setAttribute("aria-valuetext", `${a}°`);
  $("#fless").disabled = a <= r.min;
  $("#fmore").disabled = a >= r.max;
  $("#steps").innerHTML = all.slice(0, F.at + 1).map((s, i) => `<li class="${i === F.at && F.fresh ? "new" : ""}${i === all.length - 1 ? " last" : ""}"><h3>${i + 1}. ${s.h}</h3>${s.m ? `<span class="m">${s.m}</span>` : ""}${s.why || ""}</li>`).join("");
  $("#prev").disabled = !F.at;
  $("#next").disabled = end;
  F.fresh = false;
}
function setA(a) { const r = RELS[F.rel]; a = Math.max(r.min, Math.min(r.max, a)); if (a === F.a) return; F.a = a; F.at = 0; tick(a); drawFind(); }
$("#fa").oninput = (e) => setA(+e.target.value);
$("#fless").onclick = () => { setA(F.a - 1); if ($("#fless").disabled) $("#fmore").focus(); };
$("#fmore").onclick = () => { setA(F.a + 1); if ($("#fmore").disabled) $("#fless").focus(); };
$("#frel").onchange = (e) => { F.rel = e.target.value; F.a = RELS[F.rel].start; F.at = 0; tune([560]); drawFind(); };
$("#next").onclick = () => {
  F.at += 1;
  F.fresh = true;
  const end = F.at === solution(F.rel, F.a).length - 1;
  tune(end ? [523, 659, 784] : [523, 587]);
  drawFind();
  if (end) $("#prev").focus({ preventScroll: true });
};
$("#prev").onclick = () => { F.at -= 1; tune([494]); drawFind(); if (!F.at) $("#next").focus({ preventScroll: true }); };

/* ---------- Practice ---------- */
let P, fig3;
const newRound = () => { P = { list: M.round(), n: 0, marks: [], choice: null }; drawPractice(); };
const optText = (q, v) => q.type === "name" ? t(v) : `${v}°`;
// Why the student's wrong answer doesn't work. Each one names the mistake behind it.
function whyNot(q, v) {
  if (q.type === "name") return `${t("two", { n: LG === "en" ? t(v) : low(v) })} ${t(v + "P")}`;
  const r = RELS[q.rel].sum, k = M.mistake(q.rel, q.a, v), s = k === "s90" ? 90 : 180;
  if (k === "slip") return t(r ? "mSlipS" : "mSlipE", { a: q.a, x: v, t: q.a + v, r });
  if (k === "eq") return t("mEq", { x: v, s: r });
  return t(r ? "mSumS" : "mSumE", { x: v, s, a: q.a, r });
}
function reason(q) {
  const { rel, a } = q, s = RELS[rel].sum, b = M.other(rel, a), [ca, cb] = colours(rel);
  const sum = nb(`${tint(cb, "b")} = ${s ? `${s}° − ${tint(ca, `${a}°`)} = ` : ""}${tint(cb, `${b}°`)}`);
  return `<p>${about(rel)}${q.type === "find" ? ` ${t("is", { ab: t("ab"), n: low(rel) })}` : ""}</p><p>${t(rel + "W")}${q.type === "find" ? ` ${sum}.` : ""}</p>`;
}
function drawPractice() {
  const card = $("#pcard"), right = P.marks.filter(Boolean).length;
  if (P.n === P.list.length) return drawScore(right);
  const q = P.list[P.n], over = P.choice !== null, b = M.other(q.rel, q.a), named = q.type === "name";
  const tags = named ? ["a", "b"] : tagsFor(q.a, over ? b : "?"), ask = t((named ? "qName" : "qFind") + (RELS[q.rel].par ? "P" : ""), { a: q.a });
  card.innerHTML = `<div class="topline"><span>${t("qn", { n: P.n + 1, m: P.list.length })}</span><span>${t("sc", { n: right })}</span></div>
<div class="dots" aria-hidden="true">${P.list.map((_, i) => `<i class="${i < P.marks.length ? P.marks[i] ? "y" : "n" : ""}${i === P.n ? " at" : ""}"></i>`).join("")}</div>
<div class="split"><div class="draw" id="fig3"></div><div class="side"><p id="ask">${ask}</p>
<div class="opts ${named ? "" : "nums"}">${q.options.map((v, i) => `<button data-quiet data-o="${i}" class="${!over ? "" : v === q.right ? "good" : v === P.choice ? "bad" : ""}"${over ? " disabled" : ""}>${optText(q, v)}</button>`).join("")}</div></div></div>
<div id="fb" role="status"></div>`;
  fig3 = new AngleFigure($("#fig3"), { rel: q.rel, th: M.turnFor(q.rel, q.a), mirror: q.mirror, plain: !over, tags, name: tags.join(", ") });
  $$("[data-o]").forEach((x) => x.onclick = () => answer(q.options[+x.dataset.o]));
  if (!over) return;
  const ok = P.choice === q.right;
  $("#fb").innerHTML = `<div class="note ${ok ? "ok" : "no"}"><h3>${ok ? t("yes") : t("no", { x: named ? low(q.right) : `${q.right}°` })}</h3>${ok ? "" : `<p>${whyNot(q, P.choice)}</p>`}${reason(q)}</div><div class="row"><button class="primary" id="go">${t(P.n === P.list.length - 1 ? "seeScore" : "nextQ")}${SimKit.icon("next")}</button></div>`;
  $("#go").onclick = () => { P.n += 1; P.choice = null; drawPractice(); $("#pcard").scrollIntoView({ block: "nearest" }); $("[data-o]")?.focus({ preventScroll: true }); };
}
function answer(v) {
  const ok = v === P.list[P.n].right;
  P.choice = v;
  P.marks[P.n] = ok;
  if (ok) tune([523, 659, 784, 1047]); else beep(392, .2);
  drawPractice();
  if (ok) confetti($(".opts .good"));
  fig3.play();
  $("#go").focus({ preventScroll: true });
  $("#fb").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
}
function drawScore(right) {
  const stars = right >= 9 ? 3 : right >= 7 ? 2 : right >= 4 ? 1 : 0, star = (on) => `<svg viewBox="0 0 24 24" class="${on ? "on pop" : ""}"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>`;
  $("#pcard").innerHTML = `<div class="score"><h2>${t("done")}</h2><div class="stars" aria-hidden="true">${[1, 2, 3].map((i) => star(i <= stars)).join("")}</div><p class="big">${t("doneN", { n: right, m: P.list.length })}</p><div class="row"><button id="rev">${t("goBack")}</button><button class="primary" id="again">${t("again")}</button></div></div>`;
  $("#again").onclick = newRound;
  $("#rev").onclick = () => { openTab("explore"); $("#t-explore").focus(); };
  if (!P.rung) { P.rung = true; tune([523, 659, 784, 1047, 1319], .2, .12); if (stars) confetti($(".stars")); $("#again").focus({ preventScroll: true }); }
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
function openTab(name) { for (const s of ["explore", "find", "prac"]) { $("#" + s).hidden = s !== name; $("#t-" + s).setAttribute("aria-selected", s === name); } }
$$(".tab").forEach((b) => b.onclick = () => openTab(b.dataset.t));
$("#guide").onclick = () => $("#gd").showModal();
$("#gx").onclick = () => $("#gd").close();
$("#gd").onclick = (e) => { if (e.target === $("#gd")) $("#gd").close(); };
function setLang(l) {
  LG = CODES.includes(l) ? l : "en";
  document.documentElement.lang = LG;
  $("#lang").value = LG;
  store("angles-lang", LG);
  $$("[data-i]").forEach((e) => { e.innerHTML = t(e.dataset.i); });
  $$("[data-ia]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.ia)));
  $("#gl").innerHTML = [1, 2, 3, 4, 5].map((n) => `<li>${t("g" + n)}</li>`).join("");
  soundText();
  drawExplore(true);
  drawFind();
  if (P) drawPractice(); else newRound();
}
$("#lang").onchange = (e) => setLang(e.target.value);
setLang(store("angles-lang") || "en");
}
