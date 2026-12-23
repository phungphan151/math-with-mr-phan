/*
  Percentage — the lesson itself: tabs, the four lessons, examples, practice,
  word problems, vocabulary, the guide, languages and progress.
  Lesson words come from content.js, short sentences from i18n.js, pieces from widgets.js.
*/
(function () {
  "use strict";
  const M = window.PctMath, C = window.CONTENT, W = window.W, I = window.I18N;
  const { h, $, $$, icon, fmt, frac, pct } = W;
  const t = I.t, tx = I.tx;
  const rnd = (a) => a[Math.floor(Math.random() * a.length)];
  const randint = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const shuffle = (list) => { for (let i = list.length - 1; i > 0; i--) { const j = randint(0, i); [list[i], list[j]] = [list[j], list[i]]; } return list; };
  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const num = (v) => `<b class="num">${v}</b>`;
  const cash = (v) => "$" + fmt(v).replace(/\.\d$/, (m) => m + "0"); // $37.50, not $37.5
  const OP = (o) => `<span class="op">${o}</span>`;

  // ================= saved progress =================
  const KEY = "mrphan-percentage-v1", LANG_KEY = "percentage-lang", GUIDE_KEY = "percentage-guide-seen";
  const blank = () => ({ lessons: [false, false, false, false], answered: 0, correct: 0, levels: [0, 0, 0], words: [false, false, false, false, false], sound: true, motion: null });
  let state = blank();
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode: nothing is kept */ } },
  };
  try { const s = JSON.parse(store.get(KEY)); if (s && Array.isArray(s.lessons)) state = Object.assign(blank(), s); } catch { /* ignore */ }
  const save = () => store.set(KEY, JSON.stringify(state));

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  W.settings.sound = state.sound !== false;
  W.settings.motion = state.motion == null ? !reduced : state.motion;

  // ================= language =================
  const codes = I.LANGS.map((l) => l[0]);
  const browser = (navigator.language || "en").toLowerCase().split("-")[0];
  I.set(store.get(LANG_KEY) || (codes.includes(browser) ? browser : "en"));
  const langSel = $("#lang");
  langSel.innerHTML = I.LANGS.map(([c, n]) => `<option value="${c}" lang="${c}">${n}</option>`).join("");
  langSel.value = I.code;
  langSel.addEventListener("change", () => {
    I.set(langSel.value);
    store.set(LANG_KEY, I.code);
    renderAll();
    W.say(langSel.options[langSel.selectedIndex].text);
  });

  // ================= header: % mark, progress, sound, motion, guide =================
  $("#ver").textContent = C.version;

  function parts() {
    const w = C.weights;
    const lesson = state.lessons.filter(Boolean).length * w.lesson;
    const practice = state.levels.reduce((s, n) => s + Math.min(n, w.practiceGoal) * w.practice, 0);
    const word = state.words.filter(Boolean).length * w.word;
    return { lesson, practice, word, total: lesson + practice + word };
  }
  function paintGrid(el) {
    const p = parts();
    el.innerHTML = Array.from({ length: 100 }, (_, k) => `<i class="${k < p.lesson ? "c-lesson" : k < p.lesson + p.practice ? "c-practice" : k < p.total ? "c-word" : ""}"></i>`).join("");
  }
  function renderProgress() {
    const p = parts();
    $("#progressPct").textContent = p.total + "%";
    paintGrid($("#mini100"));
    const label = t("progAria", { n: p.total });
    $("#progressBtn").setAttribute("aria-label", label);
    $("#progressBtn").dataset.tip = label;
    $$("#lessonNav li").forEach((li, k) => li.classList.toggle("done", state.lessons[k]));
    $$("#wordNav li").forEach((li, k) => li.classList.toggle("done", state.words[k]));
  }
  function renderDash() {
    const p = parts();
    paintGrid($("#big100"));
    $("#big100").setAttribute("aria-label", t("gridAria", { v: p.total }));
    const acc = state.answered ? Math.round((state.correct / state.answered) * 100) + "%" : "–";
    $("#stats").innerHTML = [
      [t("stLessons"), t("xOfY", { a: state.lessons.filter(Boolean).length, b: 4 })],
      [t("stAnswered"), state.answered],
      [t("stCorrect"), state.correct],
      [t("stAcc"), acc],
      [t("stWords"), t("xOfY", { a: state.words.filter(Boolean).length, b: 5 })],
    ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("") + `<div class="total"><dt>${t("stOverall")}</dt><dd>${p.total}%</dd></div>`;
  }
  const dash = $("#dash"), guide = $("#gd");
  $("#progressBtn").addEventListener("click", () => { renderDash(); dash.showModal(); });
  $("#dashClose").addEventListener("click", () => dash.close());
  [dash, guide].forEach((d) => d.addEventListener("click", (e) => { if (e.target === d) d.close(); }));
  $("#resetBtn").addEventListener("click", () => {
    if (!confirm(t("confirmReset"))) return;
    const keep = { sound: state.sound, motion: state.motion };
    state = Object.assign(blank(), keep);
    save(); renderProgress(); renderDash(); renderLessonNav(); openLesson(0, false); renderWordNav(); openWord(0, false); practice.build();
  });

  // The guide: one line per part of the page, each with its own picture.
  function renderGuide() {
    const mini = `<span class="g-mini">${"<i></i>".repeat(16)}</span>`;
    const items = [
      [icon.book, "g1"], [icon.play, "g2"], [icon.layers, "g3"], [icon.pencil, "g4"], [icon.story, "g5"],
      [icon.abc, "g6"], [mini, "g7"], [icon.soundOn + icon.motionOn + icon.globe, "g8"], [icon.palette, "g9"],
    ];
    $("#gl").innerHTML = items.map(([ic, k]) => `<li><span class="g-ic">${ic}</span><p>${t(k)}</p></li>`).join("");
  }
  $("#guideBtn").addEventListener("click", () => { renderGuide(); guide.showModal(); });
  $("#gClose").addEventListener("click", () => { guide.close(); store.set(GUIDE_KEY, "1"); });
  guide.addEventListener("close", () => store.set(GUIDE_KEY, "1"));

  function setSound(on) {
    W.settings.sound = state.sound = on; save();
    const b = $("#soundBtn"), label = t(on ? "sndOn" : "sndOff");
    b.innerHTML = on ? icon.soundOn : icon.soundOff;
    b.setAttribute("aria-pressed", String(on));
    b.setAttribute("aria-label", label);
    b.dataset.tip = label;
  }
  function setMotion(on, remember) {
    W.settings.motion = on;
    if (remember) { state.motion = on; save(); }
    document.documentElement.classList.toggle("no-motion", !on);
    const b = $("#motionBtn"), label = t(on ? "motOn" : "motOff");
    b.innerHTML = on ? icon.motionOn : icon.motionOff;
    b.setAttribute("aria-pressed", String(on));
    b.setAttribute("aria-label", label);
    b.dataset.tip = label;
  }
  $("#soundBtn").addEventListener("click", () => { setSound(!W.settings.sound); if (W.settings.sound) W.sound.right(); });
  $("#motionBtn").addEventListener("click", () => { setMotion(!W.settings.motion, true); W.sound.click(); });
  setSound(W.settings.sound);
  setMotion(W.settings.motion, false);

  // Every ordinary button press makes a soft click. Buttons that answer a question
  // (multiple choice, the story numbers, Check) make their own right or wrong sound instead.
  document.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    if (b.id === "soundBtn" || b.id === "motionBtn" || b.hasAttribute("data-quiet") || b.closest(".opts, .answer-row") || b.classList.contains("tok")) return;
    W.sound.click();
  }, true);

  function award(text, el) {
    renderProgress();
    W.sound.party();
    W.burst(el || $("#progressBtn"));
    W.say(text);
  }

  // ================= text that sits in index.html =================
  function applyStatic() {
    $$("[data-i]").forEach((el) => { el.textContent = t(el.dataset.i); });
    $$("[data-i-aria]").forEach((el) => el.setAttribute("aria-label", t(el.dataset.iAria)));
    $("#progressBtn .lbl").textContent = " " + t("done");
    document.title = t("title") + (I.code === "en" ? "" : " · Percentage");
  }

  // ================= tabs =================
  const tabs = $$(".tab");
  function openTab(name, focus) {
    tabs.forEach((tb) => {
      const on = tb.dataset.tab === name;
      tb.setAttribute("aria-selected", String(on));
      tb.tabIndex = on ? 0 : -1;
      $("#" + tb.dataset.tab).hidden = !on;
      if (on && focus) tb.focus();
    });
    // The progress card sits on top of the list on Learn and Word Problems.
    const slot = $(`#${name} .prog-slot`);
    if (slot) slot.appendChild($("#progressBtn"));
    requestAnimationFrame(() => W.syncSegs());
  }
  tabs.forEach((tb, k) => {
    tb.addEventListener("click", () => { openTab(tb.dataset.tab); history.replaceState(null, "", "#" + tb.dataset.tab); });
    tb.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      const n = tabs[(k + d + tabs.length) % tabs.length];
      n.click(); n.focus();
    });
  });

  // ================= multiple choice (knowledge checks) =================
  // Every option explains itself. Pick again after a wrong answer.
  function mcq(host, q, onRight) {
    const el = h(`<div class="mcq">${q.q ? `<p class="q">${q.q}</p>` : ""}<div class="opts" role="group">${q.options.map((o, k) => `<button data-k="${k}">${o}</button>`).join("")}</div><p class="why" aria-live="polite"></p></div>`);
    let solved = false;
    el.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-k]");
      if (!b || solved || b.classList.contains("wrong")) return;
      const k = +b.dataset.k, why = $(".why", el);
      if (k === q.answer) {
        solved = true;
        b.classList.add("right");
        why.className = "why ok";
        why.innerHTML = q.why[k];
        W.sound.right();
        onRight && onRight();
      } else {
        b.classList.add("wrong");
        why.className = "why no";
        why.innerHTML = `<b>${t("notQuite")}</b> ${q.why[k]} ${t("tryAnother")}`;
        W.sound.wrong();
      }
    });
    host.appendChild(el);
  }
  const txQ = (q) => ({ q: tx(q.q), options: q.options.map((o) => tx(o)), answer: q.answer, why: q.why.map((w) => tx(w)) });

  // ================= LEARN =================
  const lessonNav = $("#lessonNav"), lessonEl = $("#lesson");
  let lessonIdx = 0, lessonPlayers = [];

  function renderLessonNav() {
    lessonNav.innerHTML = C.lessons.map((L, k) => `<li class="${state.lessons[k] ? "done" : ""}"><button data-k="${k}"><span class="n">${state.lessons[k] ? "✓" : k + 1}</span><span>${tx(L.title)}<small>${t("lessonN", { n: k + 1 })}</small></span></button></li>`).join("");
  }
  lessonNav.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { openLesson(+b.dataset.k, true); history.replaceState(null, "", "#learn-" + (+b.dataset.k + 1)); } });

  function openLesson(k, focus) {
    lessonPlayers.forEach((p) => p.stop());
    lessonPlayers = [];
    lessonIdx = k;
    $$("#lessonNav button").forEach((b, j) => b.setAttribute("aria-current", String(j === k)));
    const L = C.lessons[k];
    lessonEl.innerHTML = `
      <header class="lesson-head">
        <p class="kicker">${t("lessonOf", { n: k + 1 })}</p>
        <h2>${tx(L.title)}</h2>
        <p class="objective">${icon.target}<span><b>${t("goal")}</b> ${tx(L.objective)}</span></p>
      </header>
      <section class="card" data-part="idea"><p class="idea">${tx(L.idea)}</p><div class="explain">${L.explain.map((p) => `<p>${tx(p)}</p>`).join("")}</div></section>
      <section class="card" data-part="watch"></section>
      <section class="card" data-part="try"></section>
      <section class="card" data-part="check"><h3>${t("quick")}</h3><p style="margin-bottom:14px;color:var(--mut)">${t("answerAll", { n: L.checks.length })}</p><div class="check"></div></section>
      <div class="next-row"></div>`;
    [lesson1, lesson2, lesson3, lesson4][k](L, (part) => $(`[data-part="${part}"]`, lessonEl));

    // knowledge check
    const box = $(".check", lessonEl);
    let right = 0;
    L.checks.forEach((q) => mcq(box, txQ(q), () => {
      right++;
      if (right === L.checks.length) {
        const first = !state.lessons[k];
        state.lessons[k] = true; save();
        const msg = first ? t("lessonDone", { n: k + 1, w: C.weights.lesson }) : t("lessonAgain", { n: k + 1 });
        box.appendChild(h(`<div class="done-banner">${icon.check}<span>${msg}</span></div>`));
        renderLessonNav();
        $$("#lessonNav button").forEach((b, j) => b.setAttribute("aria-current", String(j === k)));
        if (first) award(msg, $(".done-banner", box)); else renderProgress();
      }
    }));
    if (state.lessons[k]) box.insertAdjacentHTML("beforebegin", `<p class="good" style="margin-bottom:14px">${t("alreadyL")}</p>`);

    const next = $(".next-row", lessonEl);
    next.innerHTML = `<button class="btn primary">${k < 3 ? t("nextL", { t: tx(C.lessons[k + 1].title) }) : t("goPractice")}</button>`;
    $("button", next).addEventListener("click", () => {
      if (k < 3) { openLesson(k + 1, true); history.replaceState(null, "", "#learn-" + (k + 2)); scrollTo({ top: 0, behavior: W.motion() ? "smooth" : "auto" }); }
      else { openTab("practice", true); history.replaceState(null, "", "#practice"); }
    });
    W.syncSegs(lessonEl);
    if (focus) lessonEl.focus({ preventScroll: true });
  }

  // ---------- Lesson 1: the 100-grid ----------
  function lesson1(L, part) {
    const names = { 0: t("g0"), 25: t("g25"), 50: t("g50"), 75: t("g75"), 100: t("g100") };
    const watch = part("watch");
    watch.innerHTML = `
      <h3>${t("l1Watch")}</h3>
      <p>${t("l1WatchP")}</p>
      <div class="row" style="margin:14px 0" role="group" aria-label="${t("choosePct")}">${L.examples.map(([v]) => `<button class="chip" data-v="${v}">${v}%</button>`).join("")}</div>
      <div class="grid-demo">
        <div class="g"></div>
        <div class="readout">
          <p class="big math"></p>
          <p class="words" aria-live="polite"></p>
          <label class="field">${t("dragAny")}<input type="range" min="0" max="100" value="25"></label>
        </div>
      </div>`;
    const range = $("input", watch);
    const grid = W.grid100($(".g", watch), { onPick: (v) => { range.value = v; set(v, true); } });
    function set(v, anim) {
      grid.set(v, anim);
      $$(".chip", watch).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.v === v)));
      $(".big", watch).innerHTML = `${pct(v)} ${OP("=")} ${frac(v, 100, "ex")}`;
      $(".words", watch).innerHTML = `${t("shadedN", { v })} ${names[v] || ""}`;
    }
    watch.addEventListener("click", (e) => { const b = e.target.closest("[data-v]"); if (b) { range.value = b.dataset.v; set(+b.dataset.v, true); } });
    range.addEventListener("input", () => set(+range.value, false));
    set(25, false);
    grid.set(0, false);
    setTimeout(() => grid.set(25, true), 250);

    // Try it: shade a target percent, then the teacher prompt
    const tryEl = part("try");
    tryEl.innerHTML = `
      <h3>${t("l1Try")}</h3>
      <p class="goal"></p>
      <div class="grid-demo" style="margin-top:14px">
        <div class="g"></div>
        <div class="readout">
          <p class="big math"></p>
          <label class="field">${t("dragLast")}<input type="range" min="0" max="100" value="0"></label>
          <div class="row"><button class="btn primary" data-a="check" data-quiet>${t("check")}</button><button class="btn quiet" data-a="new">${t("newPct")}</button></div>
          <p class="why" aria-live="polite"></p>
        </div>
      </div>
      <hr style="border:0;border-top:2.5px dashed var(--rule);margin:24px 0">
      <div class="teacher"><img src="../../assets/me.jpg" alt="Mr. Phan"><div><p style="font-weight:800;color:var(--purple)">${t("asks")}</p><blockquote>“${tx(L.prompt)}”</blockquote></div></div>
      <p style="margin-top:10px;color:var(--mut)">${t("thinkOne")}</p>
      <div class="row" style="margin-top:10px"><button class="btn" data-a="ideas">${t("showIdeas")}</button></div>
      <div class="life" hidden>${L.realLife.map(([ic, ti, p], i) => `<div style="--i:${i}">${icon[ic]}<h4>${tx(ti)}</h4><p>${tx(p)}</p></div>`).join("")}</div>`;
    const r2 = $("input", tryEl), why = $(".why", tryEl);
    let target = 0;
    const g2 = W.grid100($(".g", tryEl), { onPick: (v) => { r2.value = v; show(v, true); } });
    function show(v, anim) { g2.set(v, anim); $(".big", tryEl).innerHTML = `${pct(v)} ${OP("=")} ${frac(v, 100, "ex")}`; why.className = "why"; why.innerHTML = ""; }
    function fresh() { let n; do n = randint(3, 97); while (n === target || n % 25 === 0); target = n; $(".goal", tryEl).innerHTML = t("shadeGoal", { p: pct(target) }); r2.value = 0; show(0, false); }
    tryEl.addEventListener("click", (e) => {
      const a = e.target.closest("[data-a]")?.dataset.a;
      if (a === "new") fresh();
      if (a === "ideas") { $(".life", tryEl).hidden = false; e.target.closest("button").disabled = true; }
      if (a === "check") {
        const v = +r2.value;
        if (v === target) { why.className = "why ok"; why.innerHTML = t("shadeOk", { t: target, f: frac(target, 100) }); W.sound.right(); W.burst(e.target); }
        else { why.className = "why no"; why.innerHTML = t(v < target ? "shadeMore" : "shadeLess", { v, t: target, d: Math.abs(target - v) }); W.sound.wrong(); }
      }
    });
    r2.addEventListener("input", () => show(+r2.value, false));
    fresh();
  }

  // ---------- Lesson 2: percent → decimal ----------
  function conversionSteps(p) {
    const P = M.parse(p), dec = M.shift(P, 2), ps = M.str(P);
    const [ip] = ps.split(".");
    const pad = Math.max(0, 3 - ip.length);
    const whole = !ps.includes(".");
    const steps = [
      { say: t("c0", { p: pct(ps) }), draw(st, anim) { W.line(st, `<span class="n">${fmt(ps)}</span><span class="sign">%</span>`, { anim }); } },
      { say: t("c1"), draw(st) { $(".n", st).classList.add("glow"); $(".sign", st).classList.add("dim"); } },
      { say: t("c2", { n: fmt(ps) }), draw(st, anim) { W.line(st, `${pct(ps)} ${OP("=")} ${frac(ps, 100, "ex")}`, { anim }); } },
      {
        say: t("c3") + (whole ? " " + t("c3w", { n: ps }) : ""),
        draw(st, anim) { const box = h("<div></div>"); st.appendChild(box); st._hop = W.hop(box, ps); if (anim) box.classList.add("pop"); },
      },
    ];
    if (pad) steps.push({ say: t("c4"), draw(st) { st._hop.showZeros(); } });
    steps.push(
      { say: t("c5"), draw(st, anim) { st._hop.move(anim); }, wait: 2200 },
      { say: t("c6"), draw(st, anim) { st._hop.move(anim); }, wait: 2400 },
      {
        say: t("c7", { p: pct(ps), d: M.str(dec) }) + (M.cmp(P, M.int(100)) > 0 ? " " + t("cMore", { n: ps }) : M.eq(P, M.int(100)) ? " " + t("cOne") : ""),
        draw(st, anim, later) {
          st._hop.tidy();
          later(anim ? 500 : 0, () => W.line(st, `${pct(ps)} ${OP("=")} ${frac(ps, 100, "ex")} ${OP("=")} <span>${M.str(dec)}</span>`, { anim, cls: "final" }));
        },
      }
    );
    return steps;
  }
  const resetStage = (st) => { st.innerHTML = ""; st._hop = null; };

  function lesson2(L, part) {
    part("idea").insertAdjacentHTML("beforeend", `
      <ol class="explain" style="padding-left:24px;margin-top:14px">${L.rules.map((r) => `<li>${tx(r)}</li>`).join("")}</ol>
      <p class="big-note" style="margin-top:14px">${tx(L.bigNote)}</p>`);
    const watch = part("watch");
    watch.innerHTML = `<h3>${t("l2Watch")}</h3>
      <div class="row" style="margin:10px 0 14px" role="group" aria-label="${t("chooseEx")}">${C.conversions.map((c, i) => `<button class="chip" data-ex="${i}" aria-pressed="${i === 0}">${t("exampleN", { l: c.label, p: c.pct })}</button>`).join("")}</div>
      <p class="tip ex-note" hidden></p><div class="pl" style="margin-top:12px"></div>`;
    let pl;
    function load(i) {
      pl && pl.stop();
      const c = C.conversions[i];
      $$(".chip", watch).forEach((b, j) => b.setAttribute("aria-pressed", String(j === i)));
      const note = $(".ex-note", watch); note.hidden = !c.note; note.innerHTML = c.note ? tx(c.note) : "";
      pl = W.player($(".pl", watch), { steps: conversionSteps(c.pct), reset: resetStage });
      lessonPlayers.push(pl);
    }
    watch.addEventListener("click", (e) => { const b = e.target.closest("[data-ex]"); if (b) load(+b.dataset.ex); });
    load(0);

    const tryEl = part("try");
    tryEl.innerHTML = `<h3>${t("l2Try")}</h3>
      <form class="form" novalidate autocomplete="off">
        <label class="field">${t("percent")}<span class="in"><input inputmode="decimal" value="65" aria-describedby="convMsg"><span class="u">%</span></span></label>
        <button class="btn primary">${t("convert")}</button>
      </form>
      <p class="msg" id="convMsg" role="alert"></p>
      <p class="result math"></p>
      <div class="pl" style="margin-top:14px"></div>`;
    let pl2;
    $("form", tryEl).addEventListener("submit", (e) => {
      e.preventDefault();
      const raw = $("input", tryEl).value.replace("%", "").trim();
      const d = M.parse(raw), msg = $(".msg", tryEl);
      $(".in", tryEl).classList.toggle("bad", !d || d.n < 0n || d.s > 4 || M.cmp(d, M.int(100000)) > 0);
      if (!d) { msg.textContent = t(raw ? "eNum1" : "eFirst"); return; }
      if (d.n < 0n) { msg.textContent = t("eNeg"); return; }
      if (d.s > 4) { msg.textContent = t("e4"); return; }
      if (M.cmp(d, M.int(100000)) > 0) { msg.textContent = t("eMax"); return; }
      msg.textContent = "";
      $(".result", tryEl).innerHTML = `${pct(M.str(d))} ${OP("=")} ${frac(M.str(d), 100, "ex")} ${OP("=")} <span class="okc">${M.str(M.shift(d, 2))}</span>`;
      pl2 && pl2.stop();
      pl2 = W.player($(".pl", tryEl), { steps: conversionSteps(M.str(d)), reset: resetStage });
      lessonPlayers.push(pl2);
      $('[data-a="play"]', tryEl).click();
    });
  }

  // ---------- Lesson 3: a percent of a number ----------
  function percentOfSteps(aText, bText, method) {
    const a = M.parse(aText), b = M.parse(bText), R = M.percentOf(a, b);
    const as = M.str(a), bs = M.str(b), res = M.str(R.result), of = t("ofW");
    const steps = [
      { say: t("p0"), draw(st, anim) { W.line(st, t("qline", { a: `<span class="pa">${fmt(as)}%</span>`, of: `<span class="of">${of}</span>`, b: `<span class="pb ex">${fmt(bs)}</span>` }), { anim }); } },
      { say: t("p1", { a: pct(as), b: num(fmt(bs)) }), draw(st) { $(".pa", st).classList.add("glow"); $(".pb", st).classList.add("glow"); $(".pb", st).style.background = "var(--blue-soft)"; } },
      { say: t("p2", { of }), draw(st) { $(".of", st).innerHTML = `<span class="swap">×</span>`; } },
    ];
    const final = { say: t("pFinal", { a: pct(as), of, b: num(fmt(bs)), r: `<b class="okc">${fmt(res)}</b>` }), draw(st, anim) { W.line(st, `${pct(as)} ${of} <span class="ex">${fmt(bs)}</span> ${OP("=")} ${fmt(res)}`, { anim, cls: "final" }); } };
    if (method === "fraction") {
      const aW = !as.includes("."), bW = !bs.includes(".");
      steps.push({
        say: aW ? t("pF1", { a: pct(as) }) : t("pF1d", { a: pct(as), k: M.str(M.int(M.pow10(a.s))) }),
        draw(st, anim) {
          W.line(st, aW ? `${frac(as, 100, "ex")} ${OP("×")} <span class="ex">${fmt(bs)}</span>` : `${frac(as, 100)} ${OP("=")} ${frac(R.aFrac.num, R.aFrac.den, "ex")} ${OP("×")} <span class="ex">${fmt(bs)}</span>`, { anim });
        },
      });
      if (!bW) steps.push({ say: t("pFb", { b: num(bs) }), draw(st, anim) { W.line(st, `${frac(R.aFrac.num, R.aFrac.den, "ex")} ${OP("×")} ${frac(R.bFrac.num, R.bFrac.den, "ex")}`, { anim }); } });
      steps.push({
        say: t("pMul", { x: fmt(R.aFrac.num), y: fmt(R.bFrac.num), z: fmt(R.num) }) + " " + (bW ? t("pStay", { d: "100" + (aW ? "" : "0".repeat(a.s)) }) : t("pBot")),
        draw(st, anim) { W.line(st, `${frac(`${fmt(R.aFrac.num)} × ${fmt(R.bFrac.num)}`, R.den)} ${OP("=")} ${frac(R.num, R.den, "ex")}`, { anim }); },
      });
      if (R.zeros > 0 && R.num !== 0n) {
        const n = R.num.toString(), d = R.den.toString(), k = R.zeros;
        steps.push({
          say: t("pCut", { k, p: M.str(M.int(M.pow10(k))) }),
          draw(st, anim) { W.line(st, `<span class="frac ex"><span>${n.slice(0, -k)}<s class="cut">${n.slice(-k)}</s></span><span>${d.slice(0, -k)}<s class="cut">${d.slice(-k)}</s></span></span> ${OP("=")} ${frac(R.cut.num, R.cut.den, "ex")}`, { anim }); },
        });
      }
      if (R.simple.g > 1n && R.cut.num !== 0n) steps.push({ say: t("pGcd", { a: fmt(R.cut.num), b: fmt(R.cut.den), g: R.simple.g }), draw(st, anim) { W.line(st, `${frac(R.cut.num, R.cut.den)} ${OP("=")} ${frac(`${fmt(R.cut.num)} ÷ ${R.simple.g}`, `${fmt(R.cut.den)} ÷ ${R.simple.g}`)} ${OP("=")} ${frac(R.simple.num, R.simple.den, "ex")}`, { anim }); } });
      if (R.simple.den > 1n) steps.push({ say: t("pDec"), draw(st, anim) { W.line(st, `${frac(R.simple.num, R.simple.den, "ex")} ${OP("=")} ${fmt(R.simple.num)} ÷ ${fmt(R.simple.den)} ${OP("=")} <span class="ex">${fmt(res)}</span>`, { anim }); } });
    } else {
      const ad = M.str(R.aDec);
      const places = R.aDec.s + b.s;
      const prod = R.aDec.n * b.n;
      let raw = prod.toString();
      if (places > 0) { raw = raw.padStart(places + 1, "0"); raw = raw.slice(0, -places) + "." + raw.slice(-places); }
      steps.push(
        { say: t("pD1", { a: pct(as) }), draw(st, anim) { W.line(st, `${pct(as)} ${OP("=")} ${frac(as, 100)} ${OP("=")} <span class="ex">${ad}</span>`, { anim }); } },
        { say: t("pD2"), draw(st, anim) { W.line(st, `<span class="ex">${ad}</span> ${OP("×")} <span class="ex">${fmt(bs)}</span>`, { anim }); } },
        { say: t("pD3", { x: fmt(R.aDec.n), y: fmt(b.n), z: fmt(prod) }), draw(st, anim) { W.line(st, `${fmt(R.aDec.n)} ${OP("×")} ${fmt(b.n)} ${OP("=")} ${fmt(prod)}`, { anim, tag: t("tagIgnore") }); } }
      );
      if (places > 0) steps.push({
        say: t("pD4", { m: places, raw: raw + (raw !== res ? " = " + res : "") }),
        draw(st, anim) { W.line(st, `<span class="ex">${ad}</span> ${OP("×")} <span class="ex">${fmt(bs)}</span> ${OP("=")} ${raw}${raw !== res ? ` ${OP("=")} ${fmt(res)}` : ""}`, { anim, tag: t("tagPlaces", { m: places }) }); },
      });
    }
    steps.push(final);
    return steps;
  }

  const methodSeg = (m, cls = "") => `<div class="seg ${cls}" role="group" aria-label="${t("method")}"><button type="button" data-m="fraction" aria-pressed="${m === "fraction"}">${t("mFrac")}</button><button type="button" data-m="decimal" aria-pressed="${m === "decimal"}">${t("mDec")}</button></div>`;

  function lesson3(L, part) {
    part("idea").insertAdjacentHTML("beforeend", `
      <p class="big-note math" style="margin-top:14px;font-size:clamp(22px,3vw,28px);display:flex"><b class="pct">a%</b> ${t("ofW")} <span class="ex">b</span> ${OP("=")} ${frac("a", 100, "ex")} ${OP("×")} <span class="ex">b</span></p>`);
    let method = "fraction";
    const watch = part("watch");
    watch.innerHTML = `<h3>${t("watchQ", { q: t("qline", { a: "6%", of: t("ofW"), b: "40" }) })}</h3><div class="row" style="margin:6px 0 14px">${methodSeg(method)}</div><div class="pl"></div>`;
    let pl;
    function load() {
      pl && pl.stop();
      $$("[data-m]", watch).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.m === method)));
      pl = W.player($(".pl", watch), { steps: percentOfSteps("6", "40", method), reset: resetStage, wait: 2900 });
      lessonPlayers.push(pl);
    }
    watch.addEventListener("click", (e) => { const b = e.target.closest("[data-m]"); if (b) { method = b.dataset.m; load(); } });
    load();
    watch.insertAdjacentHTML("beforeend", `<p class="tip" style="margin-top:14px">${t("bothTip")}</p>`);

    const tryEl = part("try");
    let m2 = "decimal";
    tryEl.innerHTML = `<h3>${t("l3Try")}</h3>
      <form class="form" novalidate autocomplete="off">
        <label class="field">${t("percent")}<span class="in"><input data-k="a" inputmode="decimal" value="15"><span class="u">%</span></span></label>
        <span class="of">${t("ofW")}</span>
        <label class="field">${t("number")}<span class="in"><input data-k="b" inputmode="decimal" value="200"></span></label>
        <button class="btn primary">${t("calc")}</button>
      </form>
      <div class="row" style="margin-top:12px">${methodSeg(m2)}</div>
      <p class="msg" role="alert" style="margin-top:10px"></p>
      <div class="pl" style="margin-top:14px"></div>`;
    let pl2;
    function calc(play) {
      const ra = $('[data-k="a"]', tryEl).value.replace("%", "").trim(), rb = $('[data-k="b"]', tryEl).value.trim();
      const a = M.parse(ra), b = M.parse(rb), msg = $(".msg", tryEl);
      const bad = (x, max) => !x || x.n < 0n || x.s > 3 || M.cmp(x, M.int(max)) > 0;
      $$(".in", tryEl).forEach((x, i) => x.classList.toggle("bad", bad(i ? b : a, i ? 1000000 : 10000)));
      if (bad(a, 10000)) { msg.textContent = t("ePct"); return; }
      if (bad(b, 1000000)) { msg.textContent = t("eNum"); return; }
      msg.textContent = "";
      pl2 && pl2.stop();
      pl2 = W.player($(".pl", tryEl), { steps: percentOfSteps(M.str(a), M.str(b), m2), reset: resetStage, wait: 2700 });
      lessonPlayers.push(pl2);
      if (play) $('[data-a="play"]', tryEl).click();
    }
    $("form", tryEl).addEventListener("submit", (e) => { e.preventDefault(); calc(true); });
    tryEl.addEventListener("click", (e) => { const b = e.target.closest("[data-m]"); if (!b) return; m2 = b.dataset.m; $$("[data-m]", tryEl).forEach((x) => x.setAttribute("aria-pressed", String(x === b))); calc(false); });
    calc(false);
  }

  // ---------- Lesson 4: word problems with the classroom ----------
  function classroomSteps(total, p) {
    const girls = (total * p) / 100, boys = total - girls, cols = p / 10, per = total / 10;
    const table = (g) => `<table class="ptable"><tr><th>${t("percent")}</th><th>${t("students")}</th></tr><tr><td>100%</td><td class="num">${total}</td></tr><tr><td><b class="pct">${p}%</b></td><td class="q">${g}</td></tr></table>`;
    return [
      { say: t("k0", { p: pct(p), n: num(total) }), draw(st, anim) { const box = h("<div></div>"); st.appendChild(box); st._room = W.classroom(box, total); if (anim) box.classList.add("pop"); } },
      { say: t("k1", { n: num(total), p: pct(p) }), draw(st, anim) { st.appendChild(h(`<div class="tb${anim ? " pop" : ""}" style="margin-top:8px">${table("?")}</div>`)); } },
      { say: t("k2", { n: total, per: num(per) }), draw(st) { st._room.columns(true); } },
      { say: t("k3", { p: pct(p), c: cols }), draw(st, anim, later) { st._room.paint(girls, 0, anim, later); }, wait: 3600 },
      { say: t("k4", { calc: `${frac(p, 100)} × ${total} = ${frac(p * total, 100)}`, g: num(girls) }), draw(st, anim) { $(".tb", st).innerHTML = table(girls); W.line(st, `${frac(p, 100, "ex")} ${OP("×")} <span class="ex">${total}</span> ${OP("=")} ${frac(p * total, 100, "ex")} ${OP("=")} ${t("nGirls", { n: girls })}`, { anim }); } },
      { say: t("k5", { n: total, g: girls, b: num(boys) }), draw(st, anim, later) { st._room.paint(girls, boys, anim, later); W.line(st, `${total} ${OP("−")} ${girls} ${OP("=")} ${t("nBoys", { n: boys })}`, { anim }); }, wait: 3200 },
      { say: t("k6", { b: `<b class="okc">${boys}</b>`, r: 100 - p, n: total, bb: boys, g: girls }), draw(st, anim) { W.line(st, t("kFinal", { n: boys }), { anim, cls: "final" }); } },
    ];
  }

  function lesson4(L, part) {
    part("idea").insertAdjacentHTML("beforeend", `<ol class="explain" style="padding-left:24px;margin-top:14px">${L.questions.map((q) => `<li>${tx(q)}</li>`).join("")}</ol>`);
    const watch = part("watch");
    watch.innerHTML = `<h3>${t("l4Watch")}</h3><div class="pl"></div>`;
    lessonPlayers.push(W.player($(".pl", watch), { steps: classroomSteps(30, 60), reset: resetStage, wait: 3000 }));

    const tryEl = part("try");
    tryEl.innerHTML = `<h3>${t("l4Try")}</h3>
      <p>${t("l4TryP")}</p>
      <div class="row" style="margin:12px 0" role="group" aria-label="${t("numStudents")}">${[10, 20, 30, 40, 50].map((n) => `<button class="chip" data-n="${n}">${t("nStudents", { n })}</button>`).join("")}</div>
      <label class="field">${t("pctGirls")} <span class="pv"></span><input type="range" min="0" max="100" step="10" value="40"></label>
      <div class="room" style="margin-top:12px"></div>
      <p class="result math" style="justify-content:center;display:flex;font-size:clamp(20px,2.8vw,26px)"></p>`;
    let n = 20;
    function draw() {
      const p = +$("input", tryEl).value, girls = (n * p) / 100;
      $$("[data-n]", tryEl).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.n === n)));
      $(".pv", tryEl).innerHTML = pct(p);
      const room = W.classroom($(".room", tryEl), n);
      room.columns(true);
      room.paint(girls, n - girls, false);
      $(".result", tryEl).innerHTML = `${frac(p, 100, "ex")} ${OP("×")} <span class="ex">${n}</span> ${OP("=")} ${t("nGirls", { n: girls })}${OP(";")} ${n} ${OP("−")} ${girls} ${OP("=")} ${t("nBoys", { n: n - girls })}`;
    }
    tryEl.addEventListener("click", (e) => { const b = e.target.closest("[data-n]"); if (b) { n = +b.dataset.n; draw(); } });
    $("input", tryEl).addEventListener("input", draw);
    draw();
  }

  // ================= EXAMPLES =================
  // Each card builds its calculation on ONE row, one piece per press:
  //   6% of 40  =  6/100 × 40  =  240/100  =  12/5  =  2.4
  // The sentence under the row explains the newest piece.
  function chainCard({ title, note = "", methods = false, build }) {
    const card = h(`<div class="card flat ex-card">
      <h3>${title}</h3>${note}
      ${methods ? `<div class="pick"><span class="pick-q">${t("pickMethod")}</span><div class="seg big" role="group" aria-label="${t("method")}"><button type="button" data-m="fraction" aria-pressed="false">${t("fraction")}</button><button type="button" data-m="decimal" aria-pressed="false">${t("decimal")}</button></div></div>` : ""}
      <div class="chain-wrap" hidden><div class="chain"></div></div>
      <p class="why-line" aria-live="polite" hidden></p>
      <div class="ex-actions" hidden><button type="button" class="btn primary next-step"></button><span class="dots-mini" aria-hidden="true"></span></div>
    </div>`);
    const wrap = $(".chain-wrap", card), chain = $(".chain", card), why = $(".why-line", card), actions = $(".ex-actions", card), btn = $(".next-step", card), dots = $(".dots-mini", card);
    let segs = [], shown = 0;
    function reveal(el) { if (el.hidden) { el.hidden = false; if (W.motion()) { el.classList.remove("rise"); void el.offsetWidth; el.classList.add("rise"); } } }
    function add() {
      const s = segs[shown++];
      $$(".piece", chain).forEach((p) => p.classList.remove("now"));
      const el = h(`<span class="piece now${shown === segs.length ? " final" : ""}${W.motion() ? " enter" : ""}">${s[0]}</span>`);
      chain.appendChild(el);
      why.innerHTML = s[1];
      if (W.motion()) { why.classList.remove("swapin"); void why.offsetWidth; why.classList.add("swapin"); }
      const done = shown === segs.length;
      btn.innerHTML = done ? `${icon.replay}${t("startAgain")}` : `${t("showNext")}${icon.right}`;
      btn.classList.toggle("quietish", done);
      dots.innerHTML = segs.map((_, i) => `<i class="${i < shown ? "on" : ""}"></i>`).join("");
      wrap.scrollTo({ left: wrap.scrollWidth, behavior: W.motion() ? "smooth" : "auto" });
      if (done) W.burst(el);
    }
    // Size the numbers so the finished row fits the card (never below 14px; past that it scrolls).
    function fit() {
      chain.style.fontSize = "";
      chain.innerHTML = segs.map((s) => `<span class="piece">${s[0]}</span>`).join("");
      const base = parseFloat(getComputedStyle(chain).fontSize), room = wrap.clientWidth - 34, need = chain.scrollWidth;
      if (need > room) chain.style.fontSize = Math.max(14, Math.floor(base * room / need)) + "px";
      chain.innerHTML = "";
    }
    function start(m) {
      segs = build(m); shown = 0;
      reveal(wrap); reveal(why); reveal(actions);
      fit();
      add();
    }
    btn.addEventListener("click", () => { if (shown >= segs.length) start(card._m); else add(); });
    if (methods) {
      card.addEventListener("click", (e) => {
        const s = e.target.closest("[data-m]");
        if (!s) return;
        card._m = s.dataset.m;
        $$("[data-m]", card).forEach((x) => x.setAttribute("aria-pressed", String(x === s)));
        card.classList.add("chosen");
        start(card._m);
      });
    } else start();
    return card;
  }
  const EQ = OP("=");
  function conversionSegs(p) {
    const d = M.str(M.shift(M.parse(p), 2));
    return [
      [pct(p), t("wC0")],
      [`${EQ} ${frac(p, 100, "ex")}`, t("wC1")],
      [`${EQ} <span class="ex">${fmt(p)} ÷ 100</span>`, t("wC2")],
      [`${EQ} <span class="okc">${d}</span>`, t("wC3")],
    ];
  }
  function ofSegs(a, b, method) {
    const A = M.parse(a), B = M.parse(b), R = M.percentOf(A, B), res = M.str(R.result), of = t("ofW");
    const first = [`${pct(a)} <span class="ofw">${of}</span> <span class="ex">${fmt(b)}</span>`, t("p1", { a: pct(a), b: num(fmt(b)) })];
    if (method === "decimal") return [
      first,
      [`${EQ} ${pct(a)} ${OP("×")} <span class="ex">${fmt(b)}</span>`, t("wOfx", { of })],
      [`${EQ} <span class="ex">${M.str(R.aDec)}</span> ${OP("×")} <span class="ex">${fmt(b)}</span>`, t("wMove")],
      [`${EQ} <span class="okc">${fmt(res)}</span>`, t("wMult")],
    ];
    const segs = [
      first,
      [`${EQ} ${frac(a, 100, "ex")} ${OP("×")} <span class="ex">${fmt(b)}</span>`, `${t("wOver")} ${t("wOfx", { of })}`],
      [`${EQ} ${frac(R.num, R.den, "ex")}`, t("pMul", { x: fmt(R.aFrac.num), y: fmt(R.bFrac.num), z: fmt(R.num) })],
    ];
    if (R.simple.den === 1n) segs.push([`${EQ} <span class="okc">${fmt(res)}</span>`, t("wSimp")]);
    else {
      if (R.simple.den !== R.den) segs.push([`${EQ} ${frac(R.simple.num, R.simple.den, "ex")}`, t("wSimp")]);
      segs.push([`${EQ} <span class="okc">${fmt(res)}</span>`, t("wDiv", { x: fmt(R.simple.num), y: fmt(R.simple.den) })]);
    }
    return segs;
  }
  function renderExamples() {
    const ex = $("#examples");
    ex.innerHTML = `
      <div class="section-title" style="margin-top:0"><h2>${t("exConvT")}</h2><p>${t("exConvP")}</p></div>
      <div class="ex-grid" data-g="conv"></div>
      <div class="section-title"><h2>${t("exOfT")}</h2><p>${t("exOfP")}</p></div>
      <div class="ex-grid wide" data-g="of"></div>
      <div class="section-title"><h2>${t("toolsT")}</h2><p>${t("toolsP")}</p></div>
      <div class="tools-grid">
        <div class="card"><h3>${t("barT")}</h3><p>${t("barP")}</p><div data-t="bar"></div></div>
        <div class="card"><h3>${t("pieT")}</h3><p>${t("pieP")}</p><div data-t="pie"></div></div>
        <div class="card" style="grid-column:1/-1"><h3>${t("fdpT")}</h3><p>${t("fdpP")}</p><div data-t="fdp"></div></div>
      </div>`;
    C.conversions.forEach((c) => $('[data-g="conv"]', ex).appendChild(chainCard({
      title: t("exampleN", { l: c.label, p: c.pct }),
      note: c.note ? `<p class="tip" style="font-size:15px">${tx(c.note)}</p>` : "",
      build: () => conversionSegs(c.pct),
    })));
    C.percentOfExamples.forEach(([a, b]) => $('[data-g="of"]', ex).appendChild(chainCard({
      title: t("qline", { a: a + "%", of: t("ofW"), b }),
      methods: true,
      build: (m) => ofSegs(a, b, m),
    })));
    W.pbar($('[data-t="bar"]', ex), { value: 35 });
    W.pie($('[data-t="pie"]', ex), { value: 25 });
    W.fdp($('[data-t="fdp"]', ex));
  }

  // ================= PRACTICE =================
  // Answers are compared exactly: 0.4, .40 and 0.400 are all the same answer.
  function readAnswer(raw) {
    const s = String(raw).trim().replace(/^\$/, "").replace(/[^\d.]+$/u, "").trim();
    return M.parse(s);
  }
  const P2 = (x) => M.parse(String(x));

  function genLevel1() {
    const r = Math.random();
    const p = r < 0.5 ? String(randint(1, 99)) : r < 0.75 ? rnd(["100", "105", "110", "125", "130", "150", "175", "200", "250", "300"]) : rnd(["37.5", "12.5", "2.5", "0.5", "49.07", "7.25", "66.6", "0.75", "18.9", "3.04"]);
    const P = P2(p), ans = M.shift(P, 2);
    return {
      key: "1:" + p, prompt: t("q1", { p: pct(p) }), ans, label: t("decimal"),
      steps: [`${pct(p)} ${EQ} ${frac(p, 100, "ex")}`, t("s1a"), `${pct(p)} ${EQ} <b class="okc">${M.str(ans)}</b>`],
      hint(x) {
        if (M.eq(x, P)) return t("h1same", { p });
        if (M.eq(x, M.shift(P, 1))) return t("h1one");
        if (M.eq(x, M.shift(P, 3))) return t("h1three");
        if (M.eq(x, M.shift(P, -2))) return t("h1right");
        return t("h1gen", { p: p + "%", f: frac(p, 100) });
      },
    };
  }
  function genLevel2() {
    let p, b, ans;
    do {
      p = rnd(["10", "20", "25", "50", "5", "15", "30", "40", "60", "75", "80", "120", "150", "6", "12", "1", "200", "90", "35", "2.5"]);
      b = rnd(["20", "40", "50", "60", "80", "100", "120", "200", "300", "400", "30", "90", "250", "16", "48", "500"]);
      ans = M.shift(M.mul(P2(p), P2(b)), 2);
    } while (ans.s > 2);
    const P = P2(p), B = P2(b), R = M.percentOf(P, B), of = t("ofW");
    return {
      key: `2:${p}:${b}`, prompt: t("qline", { a: pct(p), of, b: num(fmt(b)) }), ans, label: t("answer"),
      steps: [`${t("s2a", { of })} ${pct(p)} ${OP("×")} <span class="ex">${fmt(b)}</span>`, `${pct(p)} ${EQ} ${frac(p, 100)} ${EQ} <span class="ex">${M.str(R.aDec)}</span>`, `<span class="ex">${M.str(R.aDec)}</span> ${OP("×")} <span class="ex">${fmt(b)}</span> ${EQ} <b class="okc">${fmt(M.str(ans))}</b>`],
      hint(x) {
        if (M.eq(x, M.mul(P, B))) return t("h2forgot", { p, b });
        if (M.eq(x, M.shift(M.mul(P, B), 1))) return t("h2ten");
        if (M.eq(x, R.aDec)) return t("h2conv", { p, b });
        if (M.eq(x, M.sub(B, ans))) return t("h2rest", { p, b });
        return t("h2gen", { of, f: frac(p, 100), b, d: M.str(R.aDec) });
      },
    };
  }
  function pickWhole(totals, pcts) { let n, p; do { n = rnd(totals); p = rnd(pcts); } while ((n * p) % 100 !== 0); return [n, p, (n * p) / 100]; }
  function genLevel3() {
    const k = randint(0, 6);
    let key, ans, part, total, p, unit = "", money = false, rest = false, alts = [], restLabel = "", partLabel = "";
    if (k === 0) { [total, p, part] = pickWhole([20, 25, 40, 50, 60, 80], [60, 70, 75, 80, 85, 90, 95]); key = "w3test"; ans = part; unit = t("uQ"); partLabel = t("lbCorrect"); alts = [[total - part, t("a3wrong")]]; }
    else if (k === 1 || k === 2) {
      total = rnd([20, 40, 60, 80, 120, 150, 200, 250]); p = rnd([10, 15, 20, 25, 30, 40, 50]); part = (total * p) / 100; money = true;
      if (k === 1) { key = "w3disc"; ans = part; partLabel = t("lbDisc"); alts = [[total - part, t("a3after")]]; }
      else { key = "w3sale"; ans = total - part; rest = true; partLabel = t("lbDisc"); restLabel = t("lbSale"); alts = [[part, t("a3disc", { n: "$" + total })]]; }
    }
    else if (k === 3) { [total, p, part] = pickWhole([20, 25, 30, 40, 50], [40, 44, 48, 52, 55, 60, 64, 65, 70, 75, 80]); key = "w3class"; ans = total - part; rest = true; unit = t("uB"); partLabel = t("lbGirls"); restLabel = t("lbBoys"); alts = [[part, t("a3girls")]]; }
    else if (k === 4) { [total, p, part] = pickWhole([10, 12, 16, 20, 24, 40], [25, 50, 75, 80, 90, 60]); key = "w3ball"; ans = part; unit = t("uS"); partLabel = t("lbMade"); alts = [[total - part, t("a3miss")]]; }
    else if (k === 5) { total = rnd([20, 30, 40, 45, 60, 80, 24, 50]); p = rnd([10, 15, 20, 18]); part = M.str(M.shift(M.mul(P2(total), P2(p)), 2)); key = "w3tip"; ans = part; money = true; partLabel = t("lbTip"); alts = [[M.str(M.add(P2(total), P2(part))), t("a3plus")]]; }
    else { [total, p, part] = pickWhole([200, 300, 400, 500, 250, 120], [15, 20, 25, 40, 45, 60, 75, 80]); key = "w3tank"; ans = part; unit = t("uL"); partLabel = t("lbWater"); alts = [[total - part, t("a3empty")]]; }
    const A = P2(ans), T = P2(total), Pp = P2(p), partD = P2(part);
    const d = (v) => (money ? cash : fmt)(String(v));
    const steps = [
      t("s3whole", { n: num(d(total)), p: pct(p) }),
      `${cap(partLabel)}: ${pct(p)} ${t("ofW")} ${d(total)} ${EQ} ${frac(p, 100)} ${OP("×")} ${fmt(total)} ${EQ} <b class="${rest ? "num" : "okc"}">${d(part)}</b>`,
    ];
    if (rest) steps.push(`${cap(restLabel)}: ${d(total)} ${OP("−")} ${d(part)} ${EQ} <b class="okc">${d(ans)}</b>`);
    return {
      key: `3:${key}:${total}:${p}`, prompt: t(key, { p: pct(p), n: num(d(total)) }), ans: A, money, unit, label: t("answer"),
      steps,
      hint(x) {
        for (const [v, msg] of alts) if (M.eq(x, P2(v))) return msg;
        if (M.eq(x, M.mul(T, Pp))) return t("h3forgot", { p, n: total });
        if (M.eq(x, Pp)) return t("h3pct", { p, n: d(total) });
        if (rest && M.eq(x, partD)) return t("h3part", { l: partLabel, n: d(total) });
        return t("h3gen", { n: d(total), p, f: frac(p, 100), t: total }) + (rest ? " " + t("h3ask") : "");
      },
    };
  }

  const practice = (() => {
    const host = $("#practice");
    const gens = [genLevel1, genLevel2, genLevel3];
    let level = 0, q = null, tries = 0, done = false, seen = [], input, fb, msg;
    const levelInfo = () => [[t("lv1"), t("exConvT")], [t("lv2"), t("exOfT")], [t("lv3"), t("tabWp")]];

    function renderLevels() {
      $(".levels", host).innerHTML = levelInfo().map(([ti, s], k) => `<button aria-pressed="${k === level}" data-l="${k}"><b>${ti}</b><small>${s}</small><span class="meter" aria-label="${t("meterAria", { a: Math.min(state.levels[k], C.weights.practiceGoal), b: C.weights.practiceGoal })}">${Array.from({ length: C.weights.practiceGoal }, (_, j) => `<i class="${j < state.levels[k] ? "on" : ""}"></i>`).join("")}</span></button>`).join("");
      const acc = state.answered ? Math.round((state.correct / state.answered) * 100) + "%" : "–";
      $(".score", host).innerHTML = `<span>${t("correct")} <b>${state.correct}</b></span><span>${t("incorrect")} <b>${state.answered - state.correct}</b></span><span>${t("stAcc")} <b>${acc}</b></span>`;
    }
    function next() {
      let n = 0;
      do { q = gens[level](); n++; } while (seen.includes(q.key) && n < 20);
      seen = [q.key, ...seen].slice(0, 8);
      tries = 0; done = false;
      $(".kicker", host).textContent = levelInfo()[level][0];
      const ask = $(".ask", host);
      ask.innerHTML = q.prompt;
      if (W.motion()) { ask.classList.remove("swapin"); void ask.offsetWidth; ask.classList.add("swapin"); }
      $(".lab", host).textContent = q.label;
      $(".u.pre", host).hidden = !q.money;
      const post = $(".u.post", host); post.hidden = !q.unit; post.textContent = q.unit || "";
      input.value = ""; input.disabled = false; $(".in", host).classList.remove("bad");
      $("form button", host).disabled = false;
      fb.innerHTML = ""; msg.textContent = "";
      $('[data-a="solution"]', host).hidden = true;
      $('[data-a="next"]', host).textContent = t("skipQ");
    }
    function showSteps(title) {
      fb.appendChild(h(`<div class="steps"><h4>${title}</h4><ol>${q.steps.map((s, i) => `<li style="--i:${i}"><span class="math">${s}</span></li>`).join("")}</ol></div>`));
    }
    function finish() {
      done = true; input.disabled = true; $("form button", host).disabled = true;
      $('[data-a="solution"]', host).hidden = true;
      $('[data-a="next"]', host).textContent = t("nextQ");
    }
    function build() {
      host.innerHTML = `<div class="practice">
        <div class="levels" role="group" aria-label="${t("chooseLevel")}"></div>
        <div class="score" aria-live="polite"></div>
        <div class="card qcard">
          <p class="kicker" style="color:var(--mut);font-weight:800"></p>
          <p class="ask"></p>
          <form class="answer-row" novalidate autocomplete="off">
            <label class="field"><span class="lab"></span><span class="in"><span class="u pre" hidden>$</span><input inputmode="decimal" aria-describedby="pmsg"><span class="u post" hidden></span></span></label>
            <button class="btn primary" style="align-self:flex-end">${t("checkAns")}</button>
          </form>
          <p class="msg" id="pmsg" role="alert" style="margin-top:8px"></p>
          <div class="feedback" aria-live="polite"></div>
          <div class="row" style="margin-top:16px"><button class="btn quiet" data-a="solution" hidden>${t("showSol")}</button><button class="btn" data-a="next"></button></div>
        </div></div>`;
      input = $("input", host); fb = $(".feedback", host); msg = $(".msg", host);
      $("form", host).addEventListener("submit", (e) => {
        e.preventDefault();
        if (done) return;
        const raw = input.value;
        if (/%/.test(raw) && level === 0) { msg.textContent = t("noPct"); return; }
        const x = readAnswer(raw.replace("%", ""));
        if (!x) { msg.textContent = t(raw.trim() ? "typeNum" : "typeFirst"); input.focus(); return; }
        msg.textContent = "";
        tries++;
        state.answered++;
        if (M.eq(x, q.ans)) {
          state.correct++;
          $(".in", host).classList.remove("bad");
          const before = state.levels[level];
          state.levels[level]++;
          save();
          fb.innerHTML = "";
          fb.appendChild(h(`<p class="cheer">${icon.star}${tx(rnd(C.praise))}</p>`));
          showSteps(tries === 1 ? t("whyWorks") : t("fullSol"));
          finish();
          W.sound.right();
          W.burst($(".cheer", fb));
          renderLevels();
          if (before < C.weights.practiceGoal) {
            renderProgress();
            if (state.levels[level] === C.weights.practiceGoal) {
              const m = t("mastered", { l: levelInfo()[level][0], n: C.weights.practiceGoal });
              fb.appendChild(h(`<div class="done-banner">${icon.check}<span>${m}</span></div>`));
              award(m, $(".done-banner", fb));
            }
          }
        } else {
          save();
          W.sound.wrong();
          $(".in", host).classList.add("bad");
          const card = $(".qcard", host); card.classList.remove("shake"); void card.offsetWidth; if (W.motion()) card.classList.add("shake");
          fb.innerHTML = `<p class="hint"><b>${t("notYet")}</b> ${q.hint(x)}</p>`;
          if (tries >= 2) fb.insertAdjacentHTML("beforeend", `<p style="color:var(--mut)">${t("oneMore")}</p>`);
          $('[data-a="solution"]', host).hidden = tries < 2;
          input.select();
          renderLevels();
        }
      });
      input.addEventListener("input", () => $(".in", host).classList.remove("bad"));
      renderLevels();
      next();
    }
    host.addEventListener("click", (e) => {
      const l = e.target.closest("[data-l]");
      if (l) { level = +l.dataset.l; renderLevels(); next(); return; }
      const a = e.target.closest("[data-a]")?.dataset.a;
      if (a === "next") { next(); input.focus(); }
      if (a === "solution") { fb.innerHTML = ""; showSteps(t("solution")); finish(); fb.appendChild(h(`<p style="color:var(--mut)">${t("noCount")}</p>`)); }
    });
    return { build };
  })();

  // ================= WORD PROBLEMS =================
  const wordNav = $("#wordNav"), wordEl = $("#word");
  let wordIdx = 0;
  function renderWordNav() {
    wordNav.innerHTML = C.wordProblems.map((w, k) => `<li class="${state.words[k] ? "done" : ""}"><button data-k="${k}"><span class="n">${state.words[k] ? "✓" : k + 1}</span><span>${tx(w.title)}<small>${t("probN", { n: k + 1 })}</small></span></button></li>`).join("");
  }
  wordNav.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { openWord(+b.dataset.k, true); history.replaceState(null, "", "#words-" + (+b.dataset.k + 1)); } });

  function openWord(k, focus) {
    wordIdx = k;
    const w = C.wordProblems[k];
    const partL = tx(w.part), restL = tx(w.rest), unit = tx(w.unit);
    $$("#wordNav button").forEach((b, j) => b.setAttribute("aria-current", String(j === k)));
    const T = P2(w.total), P = P2(w.pct), part = M.shift(M.mul(T, P), 2), ans = w.wantsRest ? M.sub(T, part) : part;
    const $d = (v) => (w.money ? cash : fmt)(typeof v === "object" ? M.str(v) : v);
    const storyHTML = tx(w.story).replace(/\[([^\]]+)\]/g, (_, s) => `<button class="tok" data-tok="${s.includes("%") ? "pct" : "total"}">${s}</button>`);
    wordEl.innerHTML = `
      <header class="lesson-head"><p class="kicker">${t("wpOf", { n: k + 1, m: C.wordProblems.length })}</p><h2>${tx(w.title)}</h2></header>
      <section class="card"><p class="story">${storyHTML}</p></section>
      <ol class="wsteps"></ol>
      <div class="next-row"></div>`;
    const list = $(".wsteps", wordEl), toks = $$(".tok", wordEl);
    let stage = 0;
    toks.forEach((x) => (x.disabled = true));

    const stepDefs = [
      { title: t("ws1"), body: `<p class="why" aria-live="polite"></p>` },
      { title: t("ws2"), body: `<p class="why" aria-live="polite"></p>` },
      { title: t("ws3"), body: `<div class="q3"></div>` },
      { title: t("ws4", { l: partL }), body: `<div class="q4"></div>` },
      { title: w.wantsRest ? t("ws5a", { u: unit }) : t("ws5b"), body: `
          <form class="answer-row" novalidate autocomplete="off"><label class="field">${t("answer")}<span class="in">${w.money ? '<span class="u pre">$</span>' : ""}<input inputmode="decimal">${unit ? `<span class="u">${unit}</span>` : ""}</span></label><button class="btn primary" style="align-self:flex-end">${t("checkAns")}</button></form>
          <p class="msg" role="alert"></p><div class="feedback" aria-live="polite"></div>` },
    ];
    function addStep(i) {
      const li = h(`<li class="wstep now"><h4>${stepDefs[i].title}</h4>${stepDefs[i].body}</li>`);
      list.appendChild(li);
      if (W.motion()) li.classList.add("rise");
      return li;
    }
    function complete(li) { li.classList.remove("now"); li.classList.add("ok"); }
    function go(i) {
      stage = i;
      const li = addStep(i);
      if (i === 0 || i === 1) { toks.forEach((x) => { if (!x.classList.contains("total") && !x.classList.contains("pctk")) x.disabled = false; }); toks.find((x) => !x.disabled)?.focus({ preventScroll: true }); }
      if (i === 2) {
        mcq($(".q3", li), { q: "", options: w.asks.map((a) => tx(a)), answer: w.askAnswer, why: w.asks.map((o, j) => (j === w.askAnswer ? tx(w.askWhy) : t("reread"))) }, () => { complete(li); setTimeout(() => go(3), W.motion() ? 700 : 0); });
      }
      if (i === 3) {
        const opts = [`(${w.pct} ÷ 100) × ${fmt(w.total)}`, `${w.pct} × ${fmt(w.total)}`, `${fmt(w.total)} ÷ ${w.pct}`, `${fmt(w.total)} − ${w.pct}`];
        const why = [
          t("cw0", { p: w.pct, n: $d(w.total), f: frac(w.pct, 100), t: fmt(w.total), r: $d(part) }) + (w.wantsRest ? " " + t("cwKeep", { l: partL }) : ""),
          t("cw1", { p: w.pct, t: fmt(w.total) }),
          t("cw2", { p: w.pct, t: fmt(w.total) }),
          t("cw3", { p: w.pct, n: $d(w.total) }),
        ];
        const order = shuffle([0, 1, 2, 3]); // the right choice is number 0 in both lists
        mcq($(".q4", li), { q: "", options: order.map((o) => opts[o]), answer: order.indexOf(0), why: order.map((o) => why[o]) }, () => {
          complete(li);
          li.insertAdjacentHTML("beforeend", `<table class="ptable" style="margin:4px 0 0"><tr><th>${t("percent")}</th><th>${w.money ? t("money") : t("amount")}</th></tr><tr><td>100%</td><td class="num">${$d(w.total)}</td></tr><tr><td><b class="pct">${w.pct}%</b></td><td class="q">${$d(part)}</td></tr></table>`);
          setTimeout(() => go(4), W.motion() ? 700 : 0);
        });
      }
      if (i === 4) {
        let tries = 0;
        const form = $("form", li), inp = $("input", li), fb = $(".feedback", li), msg = $(".msg", li);
        inp.focus({ preventScroll: true });
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const x = readAnswer(inp.value);
          if (!x) { msg.textContent = t(inp.value.trim() ? "typeNum" : "typeFirst"); return; }
          msg.textContent = ""; tries++;
          if (M.eq(x, ans)) {
            complete(li);
            inp.disabled = true; $("button", form).disabled = true;
            const restPct = M.str(M.sub(M.int(100), P));
            fb.innerHTML = `<p class="cheer">${icon.star}${tx(rnd(C.praise))}</p>
              <div class="steps"><h4>${t("wholeSol")}</h4><ol>
                <li style="--i:0"><span class="math">${t("sWhole", { n: num($d(w.total)), p: pct(w.pct) })}</span></li>
                <li style="--i:1"><span class="math">${cap(partL)}: ${frac(w.pct, 100)} × ${fmt(w.total)} = <b class="${w.wantsRest ? "num" : "okc"}">${$d(part)}</b></span></li>
                ${w.wantsRest ? `<li style="--i:2"><span class="math">${cap(restL)}: ${fmt(w.total)} − ${$d(part)} = <b class="okc">${$d(ans)}</b></span></li>` : ""}
              </ol></div>
              <div class="barmodel" aria-hidden="true"><div class="bars"><div class="p" style="width:${w.pct}%">${w.pct}%: ${$d(part)}</div><div class="r" style="width:${restPct}%">${restPct}%: ${$d(M.sub(T, part))}</div></div><div class="cap"><span>0</span><span>${$d(w.total)} = 100%</span></div></div>`;
            W.sound.right();
            const first = !state.words[k];
            state.words[k] = true; save();
            renderWordNav();
            $$("#wordNav button").forEach((b, j) => b.setAttribute("aria-current", String(j === k)));
            if (first) award(tx(w.title), $(".cheer", fb)); else W.burst($(".cheer", fb));
            const nx = $(".next-row", wordEl);
            if (k < C.wordProblems.length - 1) { nx.innerHTML = `<button class="btn primary">${t("nextProb", { t: tx(C.wordProblems[k + 1].title) })}</button>`; $("button", nx).addEventListener("click", () => { openWord(k + 1, true); history.replaceState(null, "", "#words-" + (k + 2)); scrollTo({ top: 0, behavior: W.motion() ? "smooth" : "auto" }); }); }
            else nx.innerHTML = `<p class="good">${t("allSolved")}</p>`;
          } else {
            W.sound.wrong();
            let hint;
            if (w.wantsRest && M.eq(x, part)) hint = t("hwPart", { l: partL, r: restL, x: fmt(M.str(part)), n: fmt(w.total) });
            else if (M.eq(x, M.mul(T, P))) hint = t("hwForgot", { p: w.pct, n: fmt(w.total) });
            else if (!w.wantsRest && M.eq(x, M.sub(T, part))) hint = t("hwRest", { r: restL, l: partL });
            else hint = tries >= 2 ? t("hwTable", { p: w.pct, n: $d(w.total), x: $d(part) }) + (w.wantsRest ? " " + t("hwThen", { n: fmt(w.total), x: fmt(M.str(part)) }) : "") : t("hwBack", { p: w.pct, n: $d(w.total) });
            fb.innerHTML = `<p class="hint"><b>${t("notYet")}</b> ${hint}</p>`;
            inp.select();
          }
        });
      }
    }
    wordEl.onclick = function onTok(e) {
      const tk = e.target.closest(".tok");
      if (!tk || tk.disabled || (stage !== 0 && stage !== 1)) return;
      const li = list.lastElementChild, why = $(".why", li);
      const want = stage === 0 ? "total" : "pct";
      if (tk.dataset.tok === want) {
        tk.classList.add(want === "total" ? "total" : "pctk");
        toks.forEach((x) => (x.disabled = true));
        why.className = "why ok";
        why.innerHTML = want === "total" ? t("okTotal", { n: $d(w.total) }) : t("okPct", { p: pct(w.pct), l: partL });
        W.sound.right();
        complete(li);
        setTimeout(() => go(stage + 1), W.motion() ? 600 : 0);
      } else {
        tk.classList.remove("nope"); void tk.offsetWidth; tk.classList.add("nope");
        why.className = "why no";
        why.innerHTML = want === "total" ? t("noTotal", { t: tk.textContent }) : t("noPctTok", { t: tk.textContent });
        W.sound.wrong();
      }
    };
    go(0);
    if (state.words[k]) wordEl.querySelector(".lesson-head").insertAdjacentHTML("beforeend", `<p class="good">${t("solvedAlready")}</p>`);
    if (focus) wordEl.focus({ preventScroll: true });
  }

  // ================= VOCABULARY =================
  function renderVocab() {
    const host = $("#vocab");
    host.innerHTML = `<div class="section-title" style="margin-top:0"><h2>${t("tabVoc")}</h2><p>${t("vocP")}</p></div>
      <div class="vocab-grid">${C.vocab.map((v, i) => `
        <article class="card flat vcard" style="--i:${i}">
          <header>
            <h3>${tx(v.term)}${I.code !== "en" ? ` <small lang="en">${v.en}</small>` : ""}</h3>
            ${SimKit.sayButton(v.en.replace(/\s*\(.*?\)/g, ""), t("hear", { w: v.en }))}
          </header>
          <p>${tx(v.def)}</p>
          <div class="vex">${v.grid != null ? `<span class="vgrid" aria-hidden="true">${Array.from({ length: 100 }, (_, k) => `<i${k < v.grid ? ' class="on"' : ""}></i>`).join("")}</span>` : ""}<span class="math">${v.ex}</span></div>
        </article>`).join("")}</div>`;
  }

  // ================= start, and again after a language change =================
  function renderAll() {
    applyStatic();
    setSound(W.settings.sound);
    setMotion(W.settings.motion, false);
    renderLessonNav();
    openLesson(lessonIdx, false);
    renderWordNav();
    openWord(wordIdx, false);
    renderExamples();
    practice.build();
    renderVocab();
    renderProgress();
    if (guide.open) renderGuide();
    if (dash.open) renderDash();
    requestAnimationFrame(() => W.syncSegs());
  }

  const m = location.hash.match(/^#(learn|examples|practice|words|vocab)(?:-(\d+))?$/);
  const tab = m ? m[1] : "learn", n = m && m[2] ? +m[2] - 1 : 0;
  lessonIdx = tab === "learn" ? Math.min(3, n) : 0;
  wordIdx = tab === "words" ? Math.min(4, n) : 0;
  renderAll();
  openTab(tab);

  // First visit: show the guide once.
  if (!store.get(GUIDE_KEY)) { renderGuide(); guide.showModal(); }
})();
