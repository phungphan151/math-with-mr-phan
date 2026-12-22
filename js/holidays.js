/*
  Holiday decorations for the website pages: an outfit for the logo and for the characters, things that fall behind the page, a garland under the header,
  a visitor that crosses the sky, two friends in the corners, and a scene above the footer.
  Which holiday, and when: data/holidays.js. Colors: css/holidays.css. Pictures: assets/holidays/.
  This file runs before the page is drawn, so the page never jumps when the decorations arrive.
*/
(() => {
  const KEY = "holiday-effects"; // "off" when the visitor turned the decorations off
  const VERSION = 4; // add 1 after changing css/holidays.css or a picture
  const root = document.documentElement;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  let choice = null; // "on", "off", or null when the visitor never pressed the button
  try { choice = localStorage.getItem(KEY); } catch { /* storage is blocked: the choice lasts until the next page */ }
  const save = (value) => { choice = value; try { localStorage.setItem(KEY, value); } catch { /* same */ } };

  // ?holiday=christmas shows that holiday now; otherwise the calendar decides.
  const asked = new URLSearchParams(location.search).get("holiday");
  function pick() {
    const now = new Date();
    const chosen = window.HOLIDAYS.find((h) => h.id === asked);
    if (!chosen) return window.holidayAt(now);
    const [month, day] = chosen.date(now.getFullYear()) || [1, 1];
    const passed = now >= new Date(now.getFullYear(), month - 1, day + 1);
    return { ...chosen, year: now.getFullYear() + (passed ? 1 : 0) };
  }

  /* ---------- What falls ---------- */
  // Each piece is drawn once in a 24 × 24 square centered on 0,0, then copied many times.
  const path = (d) => new Path2D(d);
  const HEART = path("M0 9C-13 0-9-9-4-8-1-8 0-5 0-4 0-5 1-8 4-8 9-9 13 0 0 9Z");
  const PETAL = path("M0-9C7-5 7 4 0 9-7 4-7-5 0-9Z");
  const LEAF = path("M0-11 3-5 8-7 7-1 11 1 6 4 7 8 1 6 0 11-1 6-7 8-6 4-11 1-7-1-8-7-3-5Z");
  const STAR = path("M0-10 2.900-4 9.500-3.100 4.800 1.500 5.900 8.100 0 5-5.900 8.100-4.800 1.500-9.500-3.100-2.900-4Z");
  const TIE = path("M-3-10H3L2-6 5 6 0 11-5 6-2-6Z");
  const MUSTACHE = path("M0-2C3-6 7-4 8-1 9 1 11 0 12-1 11 6 3 6 0 2-3 6-11 6-12-1-11 0-9 1-8-1-7-4-3-6 0-2Z");
  const BAT = path("M0-1C-3-6-8-7-12-6-9-3-10 0-10 3-8 1-6 2-5 5-3 3-1 4 0 7 1 4 3 3 5 5 6 2 8 1 10 3 10 0 9-3 12-6 8-7 3-6 0-1ZM-3-6-2.500 0H2.500L3-6 1-4H-1Z");
  const fill = (shape, edge) => (c, color) => {
    c.fillStyle = color;
    c.fill(shape);
    if (edge) { c.strokeStyle = edge; c.lineWidth = 1.3; c.lineJoin = "round"; c.stroke(shape); }
  };
  const dot = (c, color) => { c.fillStyle = color; c.beginPath(); c.arc(0, 0, 7, 0, 7); c.fill(); };
  const paper = (c, color) => { c.fillStyle = color; c.fillRect(-4, -8, 8, 16); };
  function flake(c, color) {
    c.strokeStyle = color; c.lineWidth = 2; c.lineCap = "round";
    for (let i = 0; i < 6; i++) { c.rotate(Math.PI / 3); c.stroke(path("M0 0V-10M-3-8 0-5 3-8")); }
  }
  function envelope(c, color) { // a red lucky-money envelope
    c.fillStyle = color; c.fillRect(-7, -11, 14, 22);
    c.fillStyle = "#FFD45C"; c.fillRect(-7, -5, 14, 2);
    c.beginPath(); c.arc(0, -4, 3.5, 0, 7); c.fill();
  }

  function candy(c, color) {
    c.fillStyle = color;
    c.fill(path("M-5 0-12-5V5ZM5 0 12-5V5Z"));
    c.beginPath(); c.arc(0, 0, 6, 0, 7); c.fill();
    c.strokeStyle = "#fff"; c.lineWidth = 1.800; c.stroke(path("M-3-3Q1 0-2 4M2-4Q5 0 3 3"));
  }

  const PASTEL = ["#F79AC0", "#FFC93C", "#7CC7F2", "#8FD694", "#B79CF0"];
  // [how to draw it, its colors, how often, size, true if it never turns upside down]. Speed 1 is snow; below 0 goes up.
  const FALLING = {
    "christmas": { pieces: [[dot, ["#fff"], 6, .5], [flake, ["#fff"], 3, .9]], speed: 1, count: 1.5 },
    "new-year": { pieces: [[paper, [...PASTEL, "#FF6B5B", "#5B47E0"], 5, .7], [fill(STAR), ["#F2B200"], 1, .8]], speed: 1.3, fireworks: true },
    "lunar-new-year": { pieces: [[fill(PETAL), ["#F9A8C0", "#F7C81E", "#F48FB1"], 6, .75], [envelope, ["#D9272E"], 1, 1.1]], speed: .9, fireworks: true },
    "valentines-day": { pieces: [[fill(HEART), ["#F2547D", "#FF9DB5", "#E0315F"], 1, .9]], speed: -.7 },
    "easter": { pieces: [[fill(PETAL), PASTEL, 1, .7]], speed: .7 },
    "mothers-day": { pieces: [[fill(PETAL), ["#F58CB0", "#FBB6CC", "#F9A46B"], 4, .8], [fill(HEART), ["#F2547D"], 1, .7]], speed: .8 },
    "fathers-day": { pieces: [[fill(TIE), ["#3B82F6", "#FF6B5B", "#2BB673"], 2, .9], [fill(MUSTACHE), ["#6B4A35"], 1, .9], [fill(STAR), ["#F2B200"], 2, .7]], speed: .8, count: .7 },
    "july-4th": { pieces: [[fill(STAR, "#8A93C0"), ["#fff"], 1, .8], [fill(STAR), ["#D3263B", "#2B4BA8"], 2, .8]], speed: .8, count: .7, fireworks: true },
    "halloween": { pieces: [[fill(BAT), ["#4B3F78"], 2, 1.1, true], [candy, ["#F27BB0", "#F2843A", "#5FB56A"], 2, .85], [fill(LEAF), ["#E8822B"], 1, .8]], speed: .8, count: .8 },
    "thanksgiving": { pieces: [[fill(LEAF), ["#D9541E", "#E8A317", "#B5371F", "#C97B2B"], 1, 1]], speed: .9 }
  };
  const FIRE = {
    "new-year": ["#5B47E0", "#F2A900", "#F2547D", "#12A5B8"],
    "lunar-new-year": ["#E0202B", "#F2A900", "#F2547D"],
    "july-4th": ["#D3263B", "#2B4BA8", "#E8A317"]
  };

  function sky(id, copies) {
    const { pieces, speed, count = 1, fireworks } = FALLING[id];
    const canvas = document.createElement("canvas");
    canvas.className = "holiday-canvas";
    const c = canvas.getContext("2d");
    const scale = Math.min(devicePixelRatio || 1, 2);
    const any = (list) => list[Math.floor(Math.random() * list.length)];
    const between = (a, b) => a + Math.random() * (b - a);

    // One small picture for each piece and color.
    const stamps = pieces.flatMap(([draw, colors, often, size, upright]) => colors.flatMap((color) => {
      const stamp = document.createElement("canvas");
      stamp.width = stamp.height = 28 * scale;
      const s = stamp.getContext("2d");
      s.scale(scale, scale);
      s.translate(14, 14);
      draw(s, color);
      return Array(Math.max(1, Math.round(often * 6 / colors.length))).fill({ stamp, size, upright });
    }));

    let w, h, bits = [], bursts = [], next = 600, last = 0, frame;
    const bit = (y) => ({ ...any(stamps), x: between(0, w), y, near: between(.55, 1.15), sway: between(0, 7), turn: between(0, 7), spin: between(-.8, .8) });
    function fit() {
      w = innerWidth; h = innerHeight;
      canvas.width = w * scale; canvas.height = h * scale;
      const wanted = Math.round(Math.min(75, Math.max(16, w * h / 24000)) * count);
      bits = Array.from({ length: wanted }, (_, i) => bits[i] || bit(between(0, h)));
      draw(0);
    }

    function burst() {
      const color = any(FIRE[id]), size = between(70, 130) * Math.min(1, w / 700 + .35);
      // Bursts stay near the sides on wide screens, away from the words in the middle.
      const x = w > 900 ? (Math.random() < .5 ? between(.03, .22) : between(.78, .97)) * w : between(.1, .9) * w;
      bursts.push({ x, y: between(.12, .5) * h, size, color, age: 0, rays: Math.round(between(12, 18)), second: any(FIRE[id]) });
    }
    function drawBurst(b) {
      const t = b.age / 1700, out = 1 - (1 - t) ** 3;
      c.globalAlpha = Math.min(1, 1.8 * (1 - t));
      c.lineCap = "round";
      for (let i = 0; i < b.rays * 2; i++) {
        const angle = i * Math.PI / b.rays, far = b.size * out * (i % 2 ? .6 : 1);
        const x = b.x + Math.cos(angle) * far, y = b.y + Math.sin(angle) * far + 34 * t * t;
        c.strokeStyle = i % 2 ? b.second : b.color;
        c.lineWidth = 3.5 * (1 - t * .6);
        c.beginPath();
        c.moveTo(x - Math.cos(angle) * b.size * .2 * (1 - t), y - Math.sin(angle) * b.size * .2 * (1 - t));
        c.lineTo(x, y);
        c.stroke();
      }
      c.globalAlpha = 1;
    }

    function draw(ms) {
      c.setTransform(scale, 0, 0, scale, 0, 0);
      c.clearRect(0, 0, w, h);
      const s = ms / 1000;
      for (const b of bits) {
        b.y += speed * 46 * b.near * s;
        b.sway += s; b.turn += b.spin * s;
        const x = b.x + Math.sin(b.sway) * 22;
        const size = 28 * b.size * b.near;
        const turn = b.upright ? Math.sin(b.turn * 2) * .3 : b.turn;
        const cos = Math.cos(turn) * scale, sin = Math.sin(turn) * scale;
        c.setTransform(cos, sin, -sin, cos, x * scale, b.y * scale);
        c.drawImage(b.stamp, -size / 2, -size / 2, size, size);
        if (speed > 0 ? b.y > h + 20 : b.y < -20) Object.assign(b, bit(speed > 0 ? -20 : h + 20));
      }
      c.setTransform(scale, 0, 0, scale, 0, 0);
      if (fireworks) {
        next -= ms;
        if (next < 0) { burst(); next = between(1100, 2400); }
        bursts = bursts.filter((b) => (b.age += ms) < 1700);
        bursts.forEach(drawBurst);
      }
      // The colored banners on the video pages hide the page background, so they get a copy of the same sky.
      for (const copy of copies) {
        const box = copy.parentNode.getBoundingClientRect();
        if (box.bottom < 0 || box.top > h) continue;
        const cw = Math.round(box.width * scale), ch = Math.round(box.height * scale);
        if (copy.width !== cw || copy.height !== ch) { copy.width = cw; copy.height = ch; }
        const p = copy.getContext("2d");
        p.clearRect(0, 0, cw, ch);
        p.drawImage(canvas, -box.left * scale, -box.top * scale);
      }
    }

    function loop(now) {
      draw(Math.min(50, now - last)); // after a pause, continue instead of jumping
      last = now;
      frame = requestAnimationFrame(loop);
    }
    function run() {
      cancelAnimationFrame(frame);
      if (!calm.matches && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(loop); }
    }
    addEventListener("resize", fit);
    document.addEventListener("visibilitychange", run);
    calm.addEventListener("change", run);
    fit();
    run();
    return { canvas, stop() {
      cancelAnimationFrame(frame);
      removeEventListener("resize", fit);
      document.removeEventListener("visibilitychange", run);
      calm.removeEventListener("change", run);
    } };
  }

  /* ---------- Putting it on the page ---------- */
  const make = (tag, className, ...children) => {
    const node = document.createElement(tag);
    node.className = className;
    node.append(...children);
    return node;
  };
  const picture = (id, name, className) => {
    const img = make("img", className);
    img.alt = "";
    img.src = `assets/holidays/${id}-${name}.svg?v=${VERSION}`;
    return img;
  };

  let shown; // what is on the page now
  let added = []; // the parts to take away again
  let watcher;

  function undress() {
    added.forEach((undo) => undo());
    added = [];
    if (watcher) watcher.disconnect();
    root.removeAttribute("data-holiday");
  }

  function dress(holiday) {
    const { id } = holiday;
    root.dataset.holiday = id;
    const put = (place, how, node) => { place[how](node); added.push(() => node.remove()); };
    const words = (text) => text.replace("{year}", holiday.year);

    const banner = document.querySelector(".scene, .torch"); // the video pages
    const copies = banner ? [make("canvas", "holiday-copy")] : [];
    copies.forEach((copy) => put(banner, "prepend", copy));
    const { canvas, stop } = sky(id, copies);
    put(document.body, "prepend", canvas);
    added.push(stop);

    // The logo dresses up: a second picture that lies exactly on top of it.
    const logo = document.querySelector(".brand img");
    const dressed = make("span", "holiday-logo");
    logo.before(dressed);
    dressed.append(logo, picture(id, "logo", ""));
    added.push(() => dressed.replaceWith(logo));

    // The characters change clothes: assets/characters/<holiday>/<character>.webp instead of assets/characters/<character>.webp
    document.querySelectorAll("[data-dress]").forEach((toon) => {
      const everyday = toon.style.backgroundImage;
      toon.style.backgroundImage = `url(assets/characters/${id}/${toon.dataset.dress}.webp?v=${VERSION})`;
      added.push(() => { toon.style.backgroundImage = everyday; });
    });

    const garland = make("div", "holiday-garland");
    put(document.querySelector(".site-header"), "after", garland);
    put(banner || garland, "append", make("div", "holiday-flight", picture(id, "flyer", "holiday-flyer")));

    const sides = make("div", "holiday-sides", picture(id, "left", ""), picture(id, "right", ""));
    put(document.body, "prepend", sides);

    const sign = make("p", "holiday-sign", make("strong", "", words(holiday.greeting)));
    if (holiday.note) {
      const note = make("span", "", words(holiday.note));
      note.lang = "vi";
      sign.append(note);
    }
    const scene = make("div", "holiday-scene", make("div", "holiday-ground"),
      make("div", "wrap", picture(id, "left", "holiday-left"), sign, picture(id, "right", "holiday-right")));
    put(document.querySelector(".site-footer"), "before", scene);

    // The two friends in the corners leave when their big scene arrives.
    watcher = new IntersectionObserver(([entry]) => sides.classList.toggle("away", entry.isIntersecting));
    watcher.observe(scene);
  }

  let button;
  function update() {
    const holiday = pick();
    const on = Boolean(holiday) && choice !== "off";
    const want = on ? `${holiday.id} ${holiday.year}` : undefined;
    if (want !== shown) {
      undress();
      if (on) dress(holiday);
      shown = want;
    }
    // The button in the footer turns the decorations off and on again.
    if (!button) {
      button = make("button", "holiday-switch");
      button.type = "button";
      button.addEventListener("click", () => { save(shown ? "off" : "on"); update(); });
      document.querySelector(".site-footer .wrap").append(button);
    }
    button.hidden = !holiday;
    button.textContent = on ? "Turn off holiday effects" : "Turn on holiday effects";
  }

  const first = pick();
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = `css/holidays.css?v=${VERSION}`;
  css.setAttribute("blocking", "render");
  // Most of the year there is nothing to load.
  const addStyles = () => { if (!css.isConnected) document.head.append(css); };
  if (first) addStyles();
  document.addEventListener("DOMContentLoaded", () => {
    if (first) update();
    // A page that stays open changes by itself at midnight.
    setInterval(() => { if (pick()) addStyles(); if (pick() || shown) update(); }, 60000);
  });
})();
