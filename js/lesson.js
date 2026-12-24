/*
  Shared by the newer simulations (decimals, square root, cube root, linear equations): the tab bar, five languages,
  sound, the step player, number boxes, 10-question practice and the vocabulary page. Styles: css/lesson.css.
  Load it after js/sim-kit.js, then call it once from the simulation's own script:

    const L = SimLesson({ id, version, words, tabs, guide, draw, opened, round, vocab });

  id        names the saved settings (language, sound)
  words     { key: [English, Vietnamese, Spanish, Khmer, Hmong] }. title and one word for each tab are needed.
  tabs      the ids of the <section>s, in order. "prac" and "vocab" are made here.
  guide     how many lines the guide has: g1, g2...
  draw      called after a language change, to write the page's own words again
  opened    called with a tab's name when it opens
  round     makes 10 questions (see "Practice" below)
  vocab     a list of [key, html]: v + key is the word and d + key is its meaning
*/
(() => {
  const CODES = ["en", "vi", "es", "km", "hmn"];
  const COMMON = {
    prac: ["Practice","Luyện tập","Práctica","លំហាត់","Xyaum"],
    vocab: ["Vocabulary","Từ vựng","Vocabulario","វាក្យសព្ទ","Lo lus"],
    guide: ["Guide","Hướng dẫn","Guía","ការណែនាំ","Qhia siv"],
    lang: ["Language","Ngôn ngữ","Idioma","ភាសា","Lus"],
    sndOn: ["Sound is on","Đang bật âm thanh","Sonido activado","សំឡេងបើក","Suab qhib"],
    sndOff: ["Sound is off","Đang tắt âm thanh","Sonido desactivado","សំឡេងបិទ","Suab kaw"],
    hear: ["Hear “{w}”","Nghe “{w}”","Escuchar “{w}”","ស្តាប់ “{w}”","Mloog “{w}”"],
    prev: ["Back","Lùi","Atrás","ថយ","Rov qab"],
    next: ["Next","Tiếp","Siguiente","បន្ទាប់","Mus ntxiv"],
    play: ["Play","Chạy","Iniciar","ចាក់","Pib"],
    pause: ["Pause","Dừng","Pausa","ផ្អាក","Nres"],
    qn: ["Question {n} of {m}","Câu {n}/{m}","Pregunta {n} de {m}","សំណួរ {n}/{m}","Lo lus nug {n} ntawm {m}"],
    right: ["{n} right","Đúng {n}","{n} correctas","ត្រូវ {n}","Yog {n}"],
    nextQ: ["Next question","Câu tiếp theo","Siguiente pregunta","សំណួរបន្ទាប់","Lus nug tom ntej"],
    finish: ["See my score","Xem điểm","Ver mi puntaje","មើលពិន្ទុរបស់ខ្ញុំ","Saib kuv cov qhab nia"],
    yay: ["Correct!","Đúng rồi!","¡Correcto!","ត្រឹមត្រូវ!","Yog lawm!"],
    notYet: ["Not quite.","Chưa đúng.","No es correcto.","មិនត្រឹមត្រូវទេ។","Tsis yog."],
    because: ["Why?","Vì sao?","¿Por qué?","ហេតុអ្វី?","Vim li cas?"],
    done: ["Practice complete!","Hoàn thành!","¡Práctica terminada!","ចប់លំហាត់ហើយ!","Xyaum tiav lawm!"],
    doneN: ["You got {n} of {m} questions right.","Em trả lời đúng {n}/{m} câu.","Respondiste bien {n} de {m} preguntas.","អ្នកឆ្លើយត្រូវ {n}/{m} សំណួរ។","Koj teb yog {n} ntawm {m} lo lus nug."],
    again: ["Play again","Làm lại","Jugar otra vez","លេងម្តងទៀត","Ua dua"],
    gTitle: ["How to use this page","Cách dùng trang này","Cómo usar esta página","របៀបប្រើទំព័រនេះ","Siv nplooj no li cas"],
    gClose: ["Got it","Đã hiểu","Entendido","យល់ហើយ","To taub lawm"]
  };
  const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };

  /* ---------- Pieces of math ---------- */
  const frac = (n, d) => `<span class="frac" role="img" aria-label="${`${n}/${d}`.replace(/<[^>]+>/g, "")}"><span>${n}</span><span>${d}</span></span>`;
  const nb = (s) => `<span class="nb">${s}</span>`;
  const tint = (c, x) => `<b class="${c}">${x}</b>`;
  const minus = (x) => String(x).replace("-", "−");

  let stepping = false;   // true while a player shows a step, so only a new step slides in

  function SimLesson(app) {
    const words = { ...COMMON, ...app.words }, tabs = [...app.tabs, "prac", "vocab"];
    let LG = "en";
    // A value can be a function, so a word inside a sentence follows the language too.
    const t = (k, v = {}) => words[k][CODES.indexOf(LG)].replace(/\{(\w+)\}/g, (_, n) => (typeof v[n] === "function" ? v[n]() : v[n]));

    /* ---------- The parts of the page that are the same everywhere ---------- */
    $("#bar").outerHTML = `<div class="bar"><div class="tabs" role="tablist">${tabs.map((s) => `<button class="tab" role="tab" id="t-${s}" data-t="${s}" data-i="${s}" aria-controls="${s}"></button>`).join("")}</div>
<div class="tools"><a class="site-back" href="../../simulations.html" aria-label="Back to all simulations">${SimKit.icon("back")}Back<span class="more">to all simulations</span></a><button id="guide" data-ia="guide">${SimKit.icon("help")}<span data-i="guide"></span></button><button id="snd" class="ico-only"></button>
<select id="lang" data-ia="lang"><option value="en" lang="en">English</option><option value="vi" lang="vi">Tiếng Việt</option><option value="es" lang="es">Español</option><option value="km" lang="km">ខ្មែរ</option><option value="hmn" lang="hmn">Hmoob</option></select></div></div>`;
    $("main").insertAdjacentHTML("beforeend", `<section id="prac"><div class="card" id="pcard"></div></section><section id="vocab"></section>
<footer><span data-i="title"></span> · v${app.version}<br>Copyright <span class="year">${Math.max(2026, new Date().getFullYear())}</span> Phung Phan. All rights reserved</footer>`);
    document.body.insertAdjacentHTML("beforeend", `<dialog id="gd" aria-labelledby="gh"><h2 id="gh" data-i="gTitle"></h2><ol id="gl"></ol><div class="row"><button class="primary" id="gx" data-i="gClose"></button></div></dialog>`);
    tabs.forEach((s) => { const e = $("#" + s); e.setAttribute("role", "tabpanel"); e.setAttribute("aria-labelledby", "t-" + s); });

    /* ---------- Sound ---------- */
    let soundOn = store(app.id + "-sound") !== "0", rang = false;
    const beep = (f, d, wait) => { rang = true; if (soundOn) SimKit.note(f, d, wait); };
    const tune = (notes, d = .14, gap = .09) => notes.forEach((f, i) => beep(f, d, i * gap));
    const win = () => tune([523, 659, 784, 1047]);
    document.addEventListener("click", () => { rang = false; }, true);
    document.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b && !rang && !b.hasAttribute("data-quiet")) tune(b.matches(".tab") ? [587, 740] : [560]); });
    function soundText() {
      const b = $("#snd"), s = t(soundOn ? "sndOn" : "sndOff");
      b.innerHTML = SimKit.icon(soundOn ? "soundOn" : "soundOff");
      b.title = s;
      b.setAttribute("aria-label", s);
      b.setAttribute("aria-pressed", soundOn);
    }
    $("#snd").onclick = () => { soundOn = !soundOn; store(app.id + "-sound", soundOn ? "1" : "0"); soundText(); };

    /* ---------- Step player: Back, Play and Next. draw(i) shows step i, from 0 to count() - 1 ---------- */
    const players = [];
    function player(box, { count, draw, time = 1700 }) {
      box.className = "player";
      box.innerHTML = '<button data-quiet></button><button class="primary" data-quiet></button><button data-quiet></button>';
      const [back, play, next] = box.children, p = { at: 0, on: false };
      let timer;
      const last = () => count() - 1;
      p.words = () => {
        back.innerHTML = SimKit.icon("prev") + `<span>${t("prev")}</span>`;
        next.innerHTML = `<span>${t("next")}</span>` + SimKit.icon("next");
        play.innerHTML = SimKit.icon(p.on ? "pause" : p.at >= last() ? "replay" : "play") + `<span>${t(p.on ? "pause" : "play")}</span>`;
        back.disabled = p.at <= 0;
        next.disabled = p.at >= last();
      };
      p.stop = () => { clearTimeout(timer); p.on = false; p.words(); };
      // Shows a step. ring: play the note that goes with a step forward.
      p.show = (i, ring) => {
        p.at = Math.max(0, Math.min(last(), i));
        stepping = true;
        draw(p.at);
        stepping = false;
        p.words();
        if (ring) { if (p.at === last() && last() > 0) win(); else beep(440 + 40 * (p.at % 10), .12); }
      };
      const run = () => { timer = setTimeout(() => { p.show(p.at + 1, true); if (p.at < last()) run(); else p.stop(); }, time); };
      back.onclick = () => { p.stop(); p.show(p.at - 1, true); if (back.disabled) next.focus(); };
      next.onclick = () => { p.stop(); p.show(p.at + 1, true); if (next.disabled) back.focus(); };
      play.onclick = () => { if (p.on) return p.stop(); p.on = true; p.show(p.at >= last() ? 0 : p.at + 1, true); if (p.at < last()) run(); else p.stop(); };
      players.push(p);
      return p;
    }

    /* ---------- A number students change with arrows. tone is a color class of .stepbox ---------- */
    const boxes = [];
    function stepper(box, { tone, name, get, set, min, max, step = 1, show = minus }) {
      box.className = `stepbox ${tone}`;
      box.innerHTML = `<span class="name"></span><button>${SimKit.icon("down")}</button><span class="num" aria-live="polite"></span><button>${SimKit.icon("up")}</button>`;
      const [label, down, num, up] = box.children, lo = () => (typeof min === "function" ? min() : min);
      const draw = () => {
        label.innerHTML = t(name);
        num.innerHTML = show(get());
        down.disabled = get() <= lo();
        up.disabled = get() >= max;
        down.setAttribute("aria-label", `${label.textContent} ↓`);
        up.setAttribute("aria-label", `${label.textContent} ↑`);
      };
      const move = (by, other) => (e) => { set(Math.max(lo(), Math.min(max, get() + by))); refresh(); if (e.currentTarget.disabled) other.focus(); };
      down.onclick = move(-step, up);
      up.onclick = move(step, down);
      boxes.push(draw);
    }
    const refresh = () => boxes.forEach((f) => f());

    /* ---------- Practice ----------
       A question: { ask, pic, options, why, lines }. ask and why are [key, values]. pic and lines are functions that give HTML.
       An option: { v: HTML, or k: a key } with ok: true, or m: [key, values] that says why this choice is wrong. */
    let P;
    const say = (m) => t(...m).replace(/ = /g, "\u00a0=\u00a0"), text = (o) => (o.k ? t(o.k) : String(o.v));
    function newRound() { P = { n: 0, marks: [], list: app.round() }; nextQuestion(); }
    function nextQuestion() { P.n += 1; P.chosen = null; P.q = P.list[P.n - 1]; drawPractice(); }
    function drawPractice() {
      if (!P) return;
      const right = P.marks.filter(Boolean).length, { q, n, chosen } = P, over = chosen !== null, all = P.list.length;
      if (n > all) return drawScore(right);
      const wide = q.options.some((o) => text(o).replace(/<[^>]+>/g, "").length > 26);
      $("#pcard").dataset.n = n;
      $("#pcard").innerHTML = `<div class="topline"><span>${t("qn", { n, m: all })}</span><span>${t("right", { n: right })}</span></div>
<div class="dots" aria-hidden="true">${P.marks.concat(Array(all - P.marks.length).fill(null)).map((m, i) => `<i class="${m === null ? (i === n - 1 ? "at" : "") : m ? "y" : "n"}"></i>`).join("")}</div>
<h2 id="ask" tabindex="-1">${say(q.ask)}</h2><div class="pic">${q.pic ? q.pic() : ""}</div>
<div id="ans"${wide ? ' class="one"' : ""}>${q.options.map((o, i) => `<button class="opt${over && o.ok ? " good" : over && i === chosen ? " bad" : ""}"${over ? " disabled" : ""}>${over && o.ok ? "✓ " : over && i === chosen ? "✗ " : ""}${text(o)}</button>`).join("")}</div><div id="fb" aria-live="polite"></div>`;
      $$("#ans button").forEach((b, i) => { b.onclick = () => answer(i); });
      if (over) drawReason();
    }
    function drawReason() {
      const { q, chosen, n } = P, o = q.options[chosen], end = n === P.list.length;
      $("#fb").innerHTML = `<div class="note ${o.ok ? "ok" : "no"}"><b>${t(o.ok ? "yay" : "notYet")}</b>${o.m ? ` ${say(o.m)}` : ""}</div>
<div class="note"><b>${t("because")}</b> ${say(q.why)}${(q.lines ? q.lines() : []).map((l) => `<span class="m">${l}</span>`).join("")}</div><div class="row"><button class="primary" id="go">${t(end ? "finish" : "nextQ")}</button></div>`;
      $("#go").onclick = () => { nextQuestion(); if (P.n <= P.list.length) { $("#ask").focus({ preventScroll: true }); $("#pcard").scrollIntoView({ block: "nearest" }); } else $("#again").focus({ preventScroll: true }); };
    }
    function answer(i) {
      const ok = !!P.q.options[i].ok;
      P.chosen = i;
      P.marks.push(ok);
      drawPractice();
      if (ok) { win(); confetti($("#ans .good")); } else tune([330, 262], .18, .14);
      $("#go").focus({ preventScroll: true });
      $("#fb").scrollIntoView({ block: "nearest", behavior: calm.matches ? "auto" : "smooth" });
    }
    function drawScore(right) {
      const all = P.list.length, stars = right >= all * .9 ? 3 : right >= all * .7 ? 2 : right >= all * .4 ? 1 : 0, first = $("#pcard").dataset.n !== "score";
      $("#pcard").dataset.n = "score";
      $("#pcard").innerHTML = `<div class="score"><h2>${t("done")}</h2><div class="stars" aria-hidden="true">${[1, 2, 3].map((i) => `<svg viewBox="0 0 24 24" class="${i <= stars ? "on" : ""}"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>`).join("")}</div><p class="say" role="status">${t("doneN", { n: tint("r", right), m: all })}</p><button class="primary" id="again">${t("again")}</button></div>`;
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
    function drawVocab() {
      const term = (k) => { const en = words[k][0], x = t(k); return `<h3 class="vterm"><span>${x}${x === en ? "" : ` <small lang="en">${en}</small>`}</span>${SimKit.sayButton(en, t("hear", { w: en }))}</h3>`; };
      $("#vocab").innerHTML = `<div class="card"><h2>${t("vocab")}</h2><div class="words">${app.vocab.map(([k, html]) => `<div>${term("v" + k)}<p>${t("d" + k)}</p><div class="ex">${typeof html === "function" ? html() : html}</div></div>`).join("")}</div></div>`;
    }

    /* ---------- Tabs, guide, language ---------- */
    function openTab(name) {
      tabs.forEach((s) => { $("#" + s).hidden = s !== name; $("#t-" + s).setAttribute("aria-selected", s === name); });
      players.forEach((p) => p.stop());
      if (name === "prac" && !P) newRound();
      if (app.opened) app.opened(name);
    }
    $$(".tab").forEach((b) => { b.onclick = () => openTab(b.dataset.t); });
    $("#guide").onclick = () => $("#gd").showModal();
    $("#gx").onclick = () => $("#gd").close();
    $("#gd").onclick = (e) => { if (e.target === $("#gd")) $("#gd").close(); };
    function setLang(l) {
      LG = CODES.includes(l) ? l : "en";
      document.documentElement.lang = LG;
      $("#lang").value = LG;
      store(app.id + "-lang", LG);
      $$("[data-i]").forEach((e) => { e.innerHTML = t(e.dataset.i); });
      $$("[data-ia]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.ia)));
      $("#gl").innerHTML = Array.from({ length: app.guide }, (_, i) => `<li>${t("g" + (i + 1))}</li>`).join("");
      soundText();
      refresh();
      players.forEach((p) => p.words());
      app.draw();
      drawPractice();
      drawVocab();
    }
    $("#lang").onchange = (e) => setLang(e.target.value);
    // Call start() when the simulation is ready to draw itself.
    const start = () => { openTab(tabs[0]); setLang(store(app.id + "-lang") || "en"); };
    return { t, beep, tune, win, confetti, player, stepper, refresh, start };
  }

  // Turns a list of steps into HTML. A step: { t: title, m: math, why: words }. Shows steps 0 to at.
  const steps = (list, at) => list.slice(0, at + 1).map((s, i) => `<li class="${i !== at ? "" : stepping ? "now in" : "now"}">${s.t ? `<span class="t">${s.t}</span>` : ""}${s.m ? `<span class="m">${s.m}</span>` : ""}${s.why ? `<span class="why">${s.why}</span>` : ""}</li>`).join("");

  window.SimLesson = Object.assign(SimLesson, { $, $$, calm, frac, nb, tint, minus, steps });
})();
