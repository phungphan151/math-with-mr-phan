/* The number line: two pins to drag (a above, b below) and the arrow from b to a between them.
   new NumberLine(box, options) then line.set({ a, b, ... }) to change it. Options:
     lanes  what to draw above the line, from the top: "ab" (arrow b to a), "ba" (arrow a to b), "bar" (distance)
     pins   "ab", "b" or ""      drag   "ab" (one at a time), "a", "both" (they move together) or ""
     counts numbers over each step of the arrow      tip   where the arrow has got to (a when it is finished)
     flags  numbers with a flag      tag, say   text on a pin and for screen readers      move(key, value, starts)
   Pins work with a mouse, a finger, and the arrow, Page and Home/End keys. */
(() => {
  const NS = "http://www.w3.org/2000/svg", MAX = window.IntegerMath.MAX, PAD = 15, PW = 78, PH = 36;
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  const fmt = (n) => (n < 0 ? "−" : "") + Math.abs(n);
  const inside = (v) => Math.max(-MAX, Math.min(MAX, v));

  window.NumberLine = class {
    constructor(box, options) {
      this.o = { a: 0, b: 0, tip: null, lanes: ["ab"], pins: "ab", drag: "", counts: false, flags: [], tag: (k, v) => fmt(v), say: (k, v) => fmt(v), name: "", move() {}, ...options };
      this.svg = document.createElementNS(NS, "svg");
      this.svg.setAttribute("role", "group");
      this.svg.innerHTML = '<g class="under"></g><g class="pins"></g>';
      this.under = this.svg.firstChild;
      this.pins = {};
      for (const k of this.o.pins) this.pins[k] = this.pin(k);
      box.replaceChildren(this.svg);
      this.now = this.goal();
      // Drawing changes the height, so wait a frame and only answer to a new width.
      new ResizeObserver(() => { if (box.clientWidth !== this.wide) requestAnimationFrame(() => this.draw()); }).observe(box);
      this.draw();
    }
    goal() { const { a, b, tip } = this.o; return { a, b, tip: tip ?? a }; }
    set(change) {
      Object.assign(this.o, change);
      cancelAnimationFrame(this.frame);
      const from = { ...this.now }, to = this.goal(), far = Math.max(...Object.keys(to).map((k) => Math.abs(to[k] - from[k])));
      if (!far || calm.matches || document.hidden || !this.svg.clientWidth) { this.now = to; return this.draw(); }
      const start = performance.now(), time = far > 1 && !this.held ? 420 : 130;
      const go = (t) => {
        const p = Math.min(1, Math.max(0, (t - start) / time)), e = 1 - (1 - p) ** 3;
        for (const k in to) this.now[k] = p === 1 ? to[k] : from[k] + (to[k] - from[k]) * e;
        this.draw();
        if (p < 1) this.frame = requestAnimationFrame(go);
      };
      this.draw();
      this.frame = requestAnimationFrame(go);
    }

    pin(k) {
      const g = document.createElementNS(NS, "g"), drag = this.o.drag && (this.o.drag !== "a" || k === "a");
      g.setAttribute("class", `pin ${k}`);
      g.innerHTML = `<path class="stem"/><circle r="8"/><g class="cap"><rect class="ring" x="${-PW / 2 - 5}" y="-5" width="${PW + 10}" height="${PH + 10}" rx="21"/><rect class="face" x="${-PW / 2}" width="${PW}" height="${PH}" rx="16"/><rect x="${-PW / 2 - 3}" y="-6" width="${PW + 6}" height="${PH + 12}" fill="transparent"/><text y="25"></text></g>`;
      this.svg.lastChild.append(g);
      if (!drag) return g;
      g.setAttribute("tabindex", "0");
      g.setAttribute("role", "slider");
      g.setAttribute("aria-valuemin", -MAX);
      g.setAttribute("aria-valuemax", MAX);
      let off = 0;
      const at = (e) => (e.clientX - this.svg.getBoundingClientRect().left - PAD) / this.unit - MAX;
      g.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });      // touch-action has no effect on a <g>, so without this the page scrolls instead
      g.addEventListener("pointerdown", (e) => {
        if (e.button) return;
        this.draw();                                     // the width must be known before measuring a drag
        g.setPointerCapture(e.pointerId);
        this.held = k;
        off = at(e) - this.o[k];
        this.o.move(k, this.o[k], true);
      });
      g.addEventListener("pointermove", (e) => {
        if (this.held !== k) return;
        const v = inside(Math.round(at(e) - off));
        if (v !== this.o[k]) this.o.move(k, v, false);
      });
      for (const end of ["pointerup", "pointercancel", "lostpointercapture"]) g.addEventListener(end, () => { this.held = null; });
      g.addEventListener("keydown", (e) => {
        const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 5, PageDown: -5, Home: -99, End: 99 }[e.key];
        if (!by || e.ctrlKey || e.metaKey || e.altKey) return;
        e.preventDefault();
        const v = inside(this.o[k] + by);
        if (v !== this.o[k]) this.o.move(k, v, true);
      });
      return g;
    }

    arrow(from, to, y, counts) {
      const x1 = this.x(from), x2 = this.x(to), dir = Math.sign(x2 - x1), len = Math.abs(x2 - x1), h = Math.min(11, len * .6), u = this.unit;
      if (len < 2) return `<g class="arrow"><circle cx="${x1}" cy="${y}" r="7" fill="currentColor"/>${counts ? `<text x="${x1}" y="${y - 17}" font-size="15">0</text>` : ""}</g>`;
      let more = "";
      const first = dir > 0 ? Math.floor(from) + 1 : Math.ceil(from) - 1;
      for (let v = first; dir > 0 ? v < to - .02 : v > to + .02; v += dir) more += `<path class="cut" d="M${this.x(v)} ${y - 4}v8"/>`;
      if (counts) for (let i = 1; i <= Math.abs(to - from) + .02; i += 1) more += `<text x="${x1 + dir * (i - .5) * u}" y="${y - 17}" font-size="${Math.min(16, u * .74)}">${i}</text>`;
      return `<g class="arrow ${dir > 0 ? "r" : "l"}"><circle cx="${x1}" cy="${y}" r="7" fill="currentColor"/><path class="arr" d="M${x1} ${y}H${x2}"/>${more}<path class="arr" d="M${x2 - dir * h} ${y - h}L${x2} ${y}l${-dir * h} ${h}"/></g>`;
    }
    bar(a, b, y) {
      const lo = Math.min(a, b), hi = Math.max(a, b), u = this.unit, x = this.x(lo), w = (hi - lo) * u;
      if (w < 2) return `<g class="bar d"><text x="${x}" y="${y + 6}" font-size="16">0</text></g>`;
      let more = "";
      for (let v = Math.floor(lo) + 1; v < hi - .02; v += 1) more += `<path d="M${this.x(v)} ${y - 13}v26"/>`;
      for (let i = 1; i <= hi - lo + .02; i += 1) more += `<text x="${x + (i - .5) * u}" y="${y + 5}" font-size="${Math.min(16, u * .74)}">${i}</text>`;
      return `<g class="bar d"><rect x="${x}" y="${y - 13}" width="${w}" height="26" rx="4"/>${more}</g>`;
    }

    x(v) { return PAD + (v + MAX) * this.unit; }
    draw() {
      const W = this.svg.parentNode?.clientWidth;
      this.wide = W;
      if (!W) return;
      const { o, now } = this, tall = { ab: o.counts ? 50 : 32, ba: 32, bar: 38 };
      this.unit = (W - 2 * PAD) / (2 * MAX);
      const size = Math.min(18, Math.max(10.5, this.unit * .66)), top = this.pins.a ? PH + 12 : o.flags.length ? 34 : 4;
      const line = top + Math.max(o.flags.length ? 34 : 0, o.lanes.reduce((s, l) => s + tall[l], 0)) + 16, words = line + 14 + size, low = words + 14, H = this.pins.b ? low + PH + 8 : words + 6;
      this.svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      this.svg.setAttribute("height", H);
      this.svg.setAttribute("aria-label", o.name);
      let s = "", y = top;
      const beam = o.lanes.length ? top + 10 : line;
      if (this.pins.b) s += `<path class="drop b" d="M${this.x(now.b)} ${beam}V${line}"/>`;
      if (this.pins.a) s += `<path class="drop a" d="M${this.x(now.a)} ${beam}V${line}"/>`;
      s += `<path class="axis" d="M3 ${line}H${W - 3}M10 ${line - 7}l-7 7l7 7M${W - 10} ${line - 7}l7 7l-7 7"/>`;
      for (let v = -MAX; v <= MAX; v += 1) s += `<path class="axis" d="M${this.x(v)} ${line - (v ? 6 : 11)}v${v ? 12 : 22}"/><text x="${this.x(v) - (v < 0 ? size * .2 : 0)}" y="${words}" font-size="${v ? size : size + 2}">${fmt(v)}</text>`;
      for (const l of o.lanes) {
        const at = y + tall[l] - 14;
        s += l === "bar" ? this.bar(now.a, now.b, at - 4) : l === "ab" ? this.arrow(now.b, now.tip, at, o.counts) : this.arrow(now.a, now.b, at, false);
        y += tall[l];
      }
      for (const v of o.flags) s += `<g class="flag" transform="translate(${this.x(v)} ${line})"><path d="M0 0V-34L20 -26L0 -17"/><circle r="6" fill="currentColor"/></g>`;
      this.under.innerHTML = s;
      for (const [k, g] of Object.entries(this.pins)) {
        const x = this.x(now[k]), cap = Math.max(PW / 2 + 2, Math.min(W - PW / 2 - 2, x)), up = k === "a", v = o[k];
        g.querySelector(".stem").setAttribute("d", up ? `M${cap} ${PH + 2}L${x} ${top + 8}` : `M${cap} ${low}L${x} ${words + 5}`);
        const dot = g.querySelector("circle");
        dot.setAttribute("cx", x);
        dot.setAttribute("cy", line);
        g.querySelector(".cap").setAttribute("transform", `translate(${cap} ${up ? 4 : low})`);
        g.querySelector("text").textContent = o.tag(k, v);
        if (g.hasAttribute("tabindex")) {
          g.setAttribute("aria-label", o.say(k));
          g.setAttribute("aria-valuenow", v);
          g.setAttribute("aria-valuetext", o.say(k, v));
        }
      }
    }
  };
})();
