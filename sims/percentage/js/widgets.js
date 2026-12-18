/*
  Reusable pieces: sound, icons, math formatting, the step player,
  the 100-grid, the hopping decimal point, the bar, the circle, the classroom
  and the fraction–decimal–percent converter.
*/
(function () {
  "use strict";
  const M = window.PctMath, I = window.I18N, t = I.t;
  const W = {};

  // ---------- settings shared with app.js ----------
  W.settings = { sound: true, motion: true };
  W.motion = () => W.settings.motion;

  // ---------- tiny DOM helpers ----------
  W.h = (html) => { const t = document.createElement("template"); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  W.$ = (sel, root = document) => root.querySelector(sel);
  W.$$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  W.say = (text) => { const live = document.getElementById("live"); live.textContent = ""; setTimeout(() => { live.textContent = text; }, 30); };

  // ---------- icons (Lucide outlines, drawn inline so nothing needs downloading) ----------
  // The ones every simulation shares (sound, player buttons) come from js/sim-kit.js.
  const K = window.SimKit.icon;
  const ic = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  W.icon = {
    soundOn: K("soundOn"),
    soundOff: K("soundOff"),
    motionOn: ic('<path d="M5 12h3l3-8 3 16 3-8h3"/>'),
    motionOff: ic('<path d="M4 12h16"/>'),
    target: ic('<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>'),
    check: ic('<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>'),
    star: ic('<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z"/>'),
    tag: ic('<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.5"/>'),
    test: ic('<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="m9 15 2 2 4-4"/>'),
    battery: ic('<rect x="2" y="7" width="16" height="10" rx="2"/><path d="M22 11v2"/><path d="M6 11v2"/>'),
    ball: ic('<circle cx="12" cy="12" r="10"/><path d="M4.9 4.9c3.9 3.9 3.9 10.3 0 14.2"/><path d="M19.1 4.9c-3.9 3.9-3.9 10.3 0 14.2"/><path d="M2 12h20"/>'),
    play: K("play"),
    pause: K("pause"),
    replay: K("replay"),
    left: K("prev"),
    right: K("next"),
    globe: ic('<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20"/>'),
    book: ic('<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>'),
    layers: ic('<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/>'),
    pencil: ic('<path d="M17 3a2.8 2.8 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5z"/>'),
    story: ic('<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'),
    abc: ic('<path d="m5 8 6 6"/><path d="m4 14 6-6 2-3"/><path d="M2 5h12"/><path d="M7 2h1"/><path d="m22 22-5-10-5 10"/><path d="M14 18h6"/>'),
    palette: ic('<circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2a10 10 0 0 0 0 20c1.7 0 2-1.3 1.5-2.3-.6-1.2.2-2.7 1.6-2.7H17a5 5 0 0 0 5-5c0-5.5-4.5-10-10-10z"/>'),
  };

  // ---------- sound (made in the browser, no files) ----------
  let ctx = null;
  function tone(freq, start, dur, type = "sine", vol = 0.18) {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === "suspended") ctx.resume();
    const t0 = ctx.currentTime + start;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(ctx.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.05);
  }
  W.sound = {
    right() { if (!W.settings.sound) return; tone(659, 0, 0.18, "triangle"); tone(988, 0.1, 0.3, "triangle"); },
    wrong() { if (!W.settings.sound) return; tone(330, 0, 0.22, "sine", 0.12); tone(262, 0.16, 0.32, "sine", 0.12); },
    party() { if (!W.settings.sound) return; [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.11, 0.35, "triangle", 0.16)); tone(1319, 0.48, 0.6, "sine", 0.12); },
    tick() { if (!W.settings.sound) return; tone(1200, 0, 0.05, "square", 0.03); },
    // a soft wooden "tok" for ordinary button presses
    click() { if (!W.settings.sound) return; tone(720, 0, 0.07, "sine", 0.09); tone(1080, 0.012, 0.05, "triangle", 0.03); },
    whoosh() { if (!W.settings.sound) return; tone(420, 0, 0.12, "sine", 0.05); tone(640, 0.05, 0.14, "sine", 0.05); },
  };

  // ---------- celebration: little squares fly out of an element ----------
  W.burst = (el) => {
    if (!W.motion() || !el) return;
    const r = el.getBoundingClientRect();
    const colors = ["#ffc93c", "#5b47e0", "#1b5fd0", "#0a7747"];
    for (let i = 0; i < 26; i++) {
      const s = document.createElement("i");
      s.className = "burst";
      s.style.background = colors[i % 4];
      s.style.left = r.left + r.width / 2 + "px";
      s.style.top = r.top + r.height / 2 + "px";
      document.body.appendChild(s);
      const a = Math.random() * Math.PI * 2, d = 70 + Math.random() * 120;
      s.animate(
        [{ transform: "translate(0,0) rotate(0)", opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px, ${Math.sin(a) * d + 40}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }],
        { duration: 900 + Math.random() * 400, easing: "cubic-bezier(.2,.7,.4,1)" }
      ).onfinish = () => s.remove();
    }
  };

  // ---------- math formatting ----------
  const S = (x) => (typeof x === "bigint" ? x.toString() : typeof x === "object" ? M.str(x) : String(x));
  W.fmt = (d) => {
    // thousands separators for big whole parts: 12500 → 12,500
    const s = S(d);
    const [i, f] = s.split(".");
    const neg = i.startsWith("-");
    const body = (neg ? i.slice(1) : i).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return (neg ? "−" : "") + body + (f ? "." + f : "");
  };
  W.frac = (num, den, cls = "") => `<span class="frac ${cls}"><span>${W.fmt(S(num))}</span><span>${W.fmt(S(den))}</span></span>`;
  W.pct = (p) => `<b class="pct">${W.fmt(p)}%</b>`;
  W.repHTML = (q) => (q.neg ? "−" : "") + q.int + (q.fixed || q.rep ? "." + q.fixed + (q.rep ? `<span class="rep">${q.rep}</span>` : "") : "") + (q.cut ? "…" : "");

  // ---------- step player: play, pause, back, next, replay ----------
  // steps: [{ say: "html", draw(stage, anim, later) }].  reset(stage) clears the picture.
  W.player = (host, { steps, reset, wait = 2600 }) => {
    host.classList.add("player");
    host.innerHTML = `
      <p class="say" aria-live="polite"></p>
      <div class="stage"></div>
      <div class="controls">
        <div class="dots" aria-hidden="true">${steps.map(() => "<i></i>").join("")}</div>
        <button class="btn icon-btn" data-a="back" aria-label="${t("prev")}">${W.icon.left}</button>
        <button class="btn primary" data-a="play"></button>
        <button class="btn icon-btn" data-a="next" aria-label="${t("next")}">${W.icon.right}</button>
        <button class="btn quiet" data-a="replay">${W.icon.replay}${t("replay")}</button>
        <span class="count"></span>
      </div>`;
    const stage = W.$(".stage", host), sayEl = W.$(".say", host), playBtn = W.$('[data-a="play"]', host);
    let i = 0, playing = false, timer = 0, gen = 0;
    const later = (g) => (ms, fn) => { if (!W.motion()) { fn(); return; } setTimeout(() => { if (g === gen) fn(); }, ms); };

    function show(n, anim) {
      gen++;
      clearTimeout(timer);
      i = Math.max(0, Math.min(steps.length - 1, n));
      reset(stage);
      const instant = () => (ms, fn) => fn();
      for (let j = 0; j < i; j++) steps[j].draw(stage, false, instant());
      steps[i].draw(stage, anim && W.motion(), anim && W.motion() ? later(gen) : instant());
      sayEl.innerHTML = steps[i].say;
      W.$$(".dots i", host).forEach((d, j) => d.classList.toggle("on", j <= i));
      W.$(".count", host).textContent = t("stepOf", { i: i + 1, n: steps.length });
      W.$('[data-a="back"]', host).disabled = i === 0;
      W.$('[data-a="next"]', host).disabled = i === steps.length - 1;
      if (!playing) setPlaying(false);
      if (playing) {
        if (i === steps.length - 1) setPlaying(false);
        else timer = setTimeout(() => show(i + 1, true), (steps[i].wait || wait) / (W.motion() ? 1 : 1.4));
      }
    }
    function setPlaying(p) {
      playing = p;
      playBtn.innerHTML = (p ? W.icon.pause : W.icon.play) + (p ? t("pause") : i === steps.length - 1 ? t("again") : t("play"));
      playBtn.setAttribute("aria-pressed", String(p));
      if (!p) clearTimeout(timer);
    }
    // onclick (not addEventListener) so a new player on the same box replaces the old one
    host.onclick = (e) => {
      const a = e.target.closest("[data-a]");
      if (!a || a.disabled) return;
      const act = a.dataset.a;
      if (act === "play") {
        if (playing) { setPlaying(false); return; }
        const restart = i === steps.length - 1;
        setPlaying(true);
        show(restart ? 0 : i + 1, true);
      } else if (act === "next") { setPlaying(false); show(i + 1, true); }
      else if (act === "back") { setPlaying(false); show(i - 1, false); }
      else if (act === "replay") { setPlaying(true); show(0, true); }
    };
    setPlaying(false);
    show(0, false);
    return { show, stop: () => { setPlaying(false); gen++; } };
  };

  // A line of worked math that pops in. Earlier lines fade back.
  W.line = (stage, html, { cls = "", anim = false, tag = "" } = {}) => {
    let work = W.$(".work", stage);
    if (!work) { work = W.h('<div class="work"></div>'); stage.appendChild(work); }
    W.$$(".line", work).forEach((l) => l.classList.add("past"));
    const el = W.h(`<div class="line ${cls}${anim ? " pop" : ""}">${tag ? `<span class="tag">${tag}</span>` : ""}${html}</div>`);
    work.appendChild(el);
    return el;
  };

  // ---------- the 100-grid ----------
  W.grid100 = (host, { value = 0, onPick } = {}) => {
    host.classList.add("g100");
    host.setAttribute("role", "img");
    host.innerHTML = Array.from({ length: 100 }, (_, k) => `<i data-k="${k + 1}"></i>`).join("");
    const cells = W.$$("i", host);
    let shown = 0, jobs = [];
    function set(v, anim = true) {
      v = Math.max(0, Math.min(100, Math.round(v)));
      jobs.forEach(clearTimeout); jobs = [];
      host.setAttribute("aria-label", t("gridAria", { v }));
      const from = shown;
      shown = v;
      if (!anim || !W.motion()) { cells.forEach((c, k) => c.classList.toggle("on", k < v)); return; }
      const up = v > from;
      const list = up ? cells.slice(from, v) : cells.slice(v, from).reverse();
      const step = Math.max(6, Math.min(28, 900 / Math.max(1, list.length)));
      list.forEach((c, k) => jobs.push(setTimeout(() => {
        c.classList.toggle("on", up);
        if (up) { c.classList.remove("pop"); void c.offsetWidth; c.classList.add("pop"); }
      }, k * step)));
    }
    host.addEventListener("click", (e) => { const c = e.target.closest("i"); if (c && onPick) onPick(+c.dataset.k); });
    set(value, false);
    return { set };
  };

  // ---------- the hopping decimal point ----------
  // pctText like "4", "130", "49.07". Builds 0 0 4 . and moves the point 2 places left.
  W.hop = (host, pctText) => {
    const [ip, fp = ""] = pctText.split(".");
    const pad = Math.max(0, 3 - ip.length);
    const digits = ("0".repeat(pad) + ip + fp).split("");
    const start = pad + ip.length;
    const U = 66; // drawing units per digit: 66 units = .66em, so 1 unit = .01em
    host.innerHTML = `<div class="hop-wrap"><div class="hop" style="--p:${start};--n:${digits.length}">${digits.map((d, k) => `<span class="d${k < pad ? " ghost" : ""}">${d}</span>`).join("")}<span class="pt">.</span><svg class="hop-arrows" viewBox="0 0 ${digits.length * U} 84" aria-hidden="true"></svg></div></div>`;
    const hop = W.$(".hop", host), pt = W.$(".pt", host), ds = W.$$(".d", host), svg = W.$(".hop-arrows", host);
    let p = start;
    // a point on a cubic curve
    const bez = (t, a, b, c, d) => { const u = 1 - t; return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d; };
    const EASE = "cubic-bezier(.45, 0, .25, 1)";
    const api = {
      start, end: start - 2, pad,
      showZeros() { ds.forEach((d, k) => { if (k < pad) { d.classList.remove("ghost"); d.classList.add("fill"); } }); },
      // The point glides left one place along a curved arrow drawn under the digits.
      move(anim) {
        const from = p;
        p -= 1;
        const x1 = from * U - 5, x0 = p * U + 5; // the arrow runs from the old gap to the new gap
        const d = `M${x1} 8 C${x1} 58 ${x0} 58 ${x0} 14`;
        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        g.setAttribute("class", "hop-arrow");
        g.innerHTML = `<path class="trail" d="${d}"/><path class="head" d="M${x0 - 10} 24 L${x0} 11 L${x0 + 10} 24"/><text x="${(x0 + x1) / 2}" y="80">÷10</text>`;
        svg.appendChild(g);
        hop.style.setProperty("--p", p);
        if (!anim || !pt.animate) return;
        const dur = 1000;
        const trail = g.querySelector(".trail"), L = trail.getTotalLength();
        trail.animate([{ strokeDasharray: `${L} ${L}`, strokeDashoffset: L }, { strokeDasharray: `${L} ${L}`, strokeDashoffset: 0 }], { duration: dur, easing: EASE });
        g.querySelector(".head").animate([{ opacity: 0, transform: "scale(.4)" }, { opacity: 0, transform: "scale(.4)", offset: 0.85 }, { opacity: 1, transform: "scale(1)" }], { duration: dur, easing: "ease-out" });
        g.querySelector("text").animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 0, transform: "translateY(-6px)", offset: 0.6 }, { opacity: 1, transform: "none" }], { duration: dur + 200 });
        // The point follows a dip under the digits, then settles with a tiny bounce.
        const frames = [];
        for (let i = 0; i <= 30; i++) {
          const t = i / 30;
          const x = bez(t, from * U, from * U, p * U, p * U) - p * U;
          const y = bez(t, 0, 34, 34, 0);
          frames.push({ transform: `translate(${(x / 100).toFixed(4)}em, ${(y / 100).toFixed(4)}em)`, offset: t * 0.9 });
        }
        frames.push({ transform: "translate(0, -.06em)", offset: 0.95 }, { transform: "none", offset: 1 });
        pt.animate(frames, { duration: dur, easing: EASE });
      },
      tidy() {
        // drop zeros we don't need: extra ones in front, and ones at the end after the point
        const keepFrom = Math.min(p - 1, digits.findIndex((d, k) => d !== "0" || k === p - 1));
        let lastNon = digits.length - 1;
        while (lastNon >= p && digits[lastNon] === "0") lastNon--;
        ds.forEach((d, k) => { if (k < keepFrom || k > lastNon) d.classList.add("drop"); });
        if (lastNon < p) pt.style.opacity = ".2";
      },
    };
    return api;
  };

  // ---------- percent bar ----------
  W.pbar = (host, { value = 35 } = {}) => {
    host.innerHTML = `
      <div class="pbar" role="img"><div class="fill"></div><div class="ticks">${"<i></i>".repeat(10)}</div></div>
      <div class="pbar-scale"><span>0%</span><span>50%</span><span>100%</span></div>
      <label class="field" style="margin-top:10px">${t("dragPct")}<input type="range" min="0" max="100" step="1" value="${value}"></label>
      <p class="result math"></p>`;
    const fill = W.$(".fill", host), bar = W.$(".pbar", host), range = W.$("input", host), out = W.$(".result", host);
    function set(v) {
      fill.style.width = v + "%";
      bar.setAttribute("aria-label", t("barAria", { v }));
      out.innerHTML = `${W.pct(v)} <span class="op">=</span> ${W.frac(v, 100, "ex")} <span class="op">=</span> <span class="ex">${M.str(M.shift(M.int(v), 2))}</span>`;
    }
    range.addEventListener("input", () => set(+range.value));
    set(value);
  };

  // ---------- percent circle: 100 equal wedges ----------
  W.pie = (host, { value = 25 } = {}) => {
    const r = 48, c = 50;
    let paths = "";
    for (let k = 0; k < 100; k++) {
      const a0 = (k / 100) * 2 * Math.PI - Math.PI / 2, a1 = ((k + 1) / 100) * 2 * Math.PI - Math.PI / 2;
      paths += `<path d="M${c} ${c}L${(c + r * Math.cos(a0)).toFixed(2)} ${(c + r * Math.sin(a0)).toFixed(2)}A${r} ${r} 0 0 1 ${(c + r * Math.cos(a1)).toFixed(2)} ${(c + r * Math.sin(a1)).toFixed(2)}Z"/>`;
    }
    host.innerHTML = `
      <div class="row center" role="group" aria-label="${t("choosePct")}">${[25, 50, 75, 100].map((v) => `<button class="chip" data-v="${v}">${v}%</button>`).join("")}</div>
      <svg class="pie" viewBox="0 0 100 100" role="img">${paths}<circle cx="50" cy="50" r="48" fill="none" stroke="#1e2140" stroke-width="1.6"/></svg>
      <label class="field">${t("pickAny")}<input type="range" min="0" max="100" step="1" value="${value}"></label>
      <p class="result math" style="justify-content:center;display:flex"></p>`;
    const ps = W.$$("path", host), svg = W.$("svg", host), range = W.$("input", host), out = W.$(".result", host);
    let shown = 0, jobs = [];
    const names = { 25: t("pie25"), 50: t("pie50"), 75: t("pie75"), 100: t("pie100") };
    function set(v, anim) {
      jobs.forEach(clearTimeout); jobs = [];
      W.$$(".chip", host).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.v === v)));
      svg.setAttribute("aria-label", t("pieAria", { v }));
      out.innerHTML = `${W.pct(v)} <span class="op">=</span> ${W.frac(v, 100, "ex")}${names[v] ? ` <span class="op" style="font-family:var(--body);font-size:.6em">${names[v]}</span>` : ""}`;
      const from = shown; shown = v;
      if (!anim || !W.motion()) { ps.forEach((p, k) => p.classList.toggle("on", k < v)); return; }
      const up = v > from;
      const list = up ? ps.slice(from, v) : ps.slice(v, from).reverse();
      list.forEach((p, k) => jobs.push(setTimeout(() => p.classList.toggle("on", up), k * Math.min(18, 700 / list.length))));
    }
    host.addEventListener("click", (e) => { const b = e.target.closest("[data-v]"); if (b) { range.value = b.dataset.v; set(+b.dataset.v, true); } });
    range.addEventListener("input", () => set(+range.value, false));
    set(value, false);
  };

  // ---------- the classroom: 10 columns of students, each column is 10% ----------
  const person = `<svg class="person" viewBox="0 0 24 32" aria-hidden="true"><circle cx="12" cy="8" r="6"/><path d="M2 31v-5a10 10 0 0 1 20 0v5z"/></svg>`;
  W.classroom = (host, total) => {
    const per = total / 10;
    host.innerHTML = `<div class="class">${Array.from({ length: 10 }, (_, c) => `<div class="col">${person.repeat(per)}<span class="lab">10%</span></div>`).join("")}</div>
      <div class="tally"><span><i style="background:var(--yellow);border:1.5px solid #8a6400"></i>${t("girls")} <b class="g">0</b></span><span><i style="background:var(--blue)"></i>${t("boys")} <b class="b">0</b></span></div>`;
    // count column by column so 60% = 6 whole columns
    const order = [];
    W.$$(".col", host).forEach((col) => W.$$(".person", col).forEach((p) => order.push(p)));
    const room = W.$(".class", host), g = W.$(".g", host), b = W.$(".b", host);
    return {
      columns(on) { room.classList.toggle("cols", on); },
      paint(girls, boys, anim, later) {
        if (!anim) {
          order.forEach((p, k) => { p.classList.toggle("girl", k < girls); p.classList.toggle("boy", k >= girls && k < girls + boys); });
          g.textContent = girls; b.textContent = boys; return;
        }
        const startG = +g.textContent, startB = +b.textContent;
        for (let k = startG; k < girls; k++) later((k - startG) * 70, () => { order[k].classList.add("girl"); g.textContent = k + 1; W.sound.tick(); });
        const t0 = Math.max(0, girls - startG) * 70;
        for (let k = startB; k < boys; k++) later(t0 + (k - startB) * 90, () => { order[girls + k].classList.add("boy"); b.textContent = k + 1; W.sound.tick(); });
      },
    };
  };

  // ---------- fraction ⇄ decimal ⇄ percent converter ----------
  W.fdp = (host) => {
    host.innerHTML = `
      <div class="fdp">
        <label class="field">${t("fraction")}<span class="in"><input inputmode="text" data-k="f" value="1/2" aria-describedby="fdpMsg"></span></label>
        <label class="field">${t("decimal")}<span class="in"><input inputmode="decimal" data-k="d" value="0.5" aria-describedby="fdpMsg"></span></label>
        <label class="field">${t("percent")}<span class="in"><input inputmode="decimal" data-k="p" value="50" aria-describedby="fdpMsg"><span class="u">%</span></span></label>
      </div>
      <p class="msg" id="fdpMsg" role="alert"></p>
      <div class="fdp-how" aria-live="polite"></div>
      <div class="row" style="margin-top:12px">${["1/2", "1/4", "3/4", "1/5", "1/8", "1/3", "2/3", "0.125", "35%"].map((v) => `<button class="chip" data-try="${v}">${v}</button>`).join("")}</div>`;
    const inp = { f: W.$('[data-k="f"]', host), d: W.$('[data-k="d"]', host), p: W.$('[data-k="p"]', host) };
    const msg = W.$(".msg", host), how = W.$(".fdp-how", host);

    // Everything goes through an exact fraction num/den.
    function fromFrac(t) {
      const m = t.trim().match(/^(-?\d+)\s*\/\s*(\d+)$/) || t.trim().match(/^(-?\d+)$/) && [null, t.trim(), "1"];
      if (!m) return { err: t("eFrac") };
      const num = BigInt(m[1]), den = BigInt(m[2]);
      if (den === 0n) return { err: t("eZero") };
      return { num, den };
    }
    function fromDec(t) {
      const d = M.parse(t);
      if (!d) return { err: t("eDec") };
      return { num: d.n, den: M.pow10(d.s), dec: d };
    }
    function fromPct(t) {
      const d = M.parse(t.replace("%", ""));
      if (!d) return { err: t("ePct2") };
      return { num: d.n, den: M.pow10(d.s) * 100n, pctDec: d };
    }
    function update(src) {
      const raw = inp[src].value;
      const r = src === "f" ? fromFrac(raw) : src === "d" ? fromDec(raw) : fromPct(raw);
      W.$$(".in", host).forEach((x) => x.classList.remove("bad"));
      if (r.err) { if (raw.trim()) { msg.textContent = r.err; inp[src].parentElement.classList.add("bad"); } else msg.textContent = ""; how.innerHTML = ""; return; }
      msg.textContent = "";
      const s = M.simplify(r.num, r.den);
      const dq = M.divide(s.num, s.den);
      const pq = M.divide(s.num * 100n, s.den);
      const plain = (q) => (q.neg ? "-" : "") + q.int + (q.fixed || q.rep ? "." + q.fixed + (q.rep ? q.rep.repeat(3) : "") : "");
      if (src !== "f") inp.f.value = `${s.num}/${s.den}`;
      if (src !== "d") inp.d.value = dq.rep ? plain(dq) + "…" : plain(dq);
      if (src !== "p") inp.p.value = pq.rep ? plain(pq) + "…" : plain(pq);
      const lines = [];
      if (src === "f") {
        if (s.g > 1n) lines.push(t("fSimp", { a: W.frac(r.num, r.den), b: W.frac(s.num, s.den), g: s.g }));
        lines.push(`${t("fToD")} <span class="nb">${s.num} ÷ ${s.den} = <b class="num">${W.repHTML(dq)}</b></span>`);
        lines.push(`${t("dToP")} <span class="nb"><b class="num">${W.repHTML(dq)}</b> = ${`<b class="pct">${W.repHTML(pq)}%</b>`}</span>`);
      } else if (src === "d") {
        lines.push(`${t("dToF")} ${M.str(r.dec)} = ${W.frac(r.num, r.den)}${s.g > 1n ? ` = ${W.frac(s.num, s.den)}` : ""}`);
        lines.push(`${t("dToP")} <span class="nb">${M.str(r.dec)} × 100 = <b class="pct">${W.repHTML(pq)}%</b></span>`);
      } else {
        lines.push(`${t("pToF")} <span class="nb"><b class="pct">${M.str(r.pctDec)}%</b> = ${W.frac(M.str(r.pctDec), 100)}${s.g > 1n || r.pctDec.s ? ` = ${W.frac(s.num, s.den)}` : ""}</span>`);
        lines.push(`${t("pToD")} <span class="nb"><b class="num">${W.repHTML(dq)}</b></span>`);
      }
      if (dq.rep) lines.push(`<span class="tip" style="display:block">${t("repTip")} <span class="nb">${W.repHTML(dq)} = ${plain(dq)}…</span></span>`);
      how.innerHTML = lines.map((l) => `<p>${l}</p>`).join("");
    }
    Object.entries(inp).forEach(([k, el]) => el.addEventListener("input", () => update(k)));
    host.addEventListener("click", (e) => {
      const b = e.target.closest("[data-try]");
      if (!b) return;
      const v = b.dataset.try;
      const k = v.includes("/") ? "f" : v.includes("%") ? "p" : "d";
      inp[k].value = v.replace("%", "");
      update(k);
    });
    update("f");
  };

  // ---------- segmented buttons: a pill slides behind the pressed one ----------
  W.syncSegs = (root = document) => {
    W.$$(".seg", root).forEach((seg) => {
      const on = W.$('button[aria-pressed="true"]', seg);
      seg.classList.toggle("has-on", !!on);
      if (!on) return;
      seg.style.setProperty("--x", on.offsetLeft + "px");
      seg.style.setProperty("--w", on.offsetWidth + "px");
    });
  };
  new MutationObserver((list) => {
    if (list.some((m) => m.target.closest && m.target.closest(".seg"))) W.syncSegs();
  }).observe(document.documentElement, { subtree: true, attributes: true, attributeFilter: ["aria-pressed"] });
  addEventListener("resize", () => W.syncSegs());

  window.W = W;
})();
