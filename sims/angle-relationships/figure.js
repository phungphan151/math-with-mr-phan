/* One diagram: two coloured angles, and a line that turns.
   new AngleFigure(box, options), then figure.set({ th, tilt, ... }) or figure.play() for "why". Options:
     rel, th, tilt   see math.js            mirror  flip left and right
     tags            the words on a and b   plain   one neutral colour for both, so the colours give nothing away
     mini            a small picture without words          move(th)   lets the student turn the line
   Directions are in degrees, counterclockwise from "right", as in class. */
(() => {
  const M = window.AngleMath, NS = "http://www.w3.org/2000/svg", W = 480, MX = 240, MY = 180, GAP = 80, HALF = 215;
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  const rad = (d) => d * Math.PI / 180, cos = (d) => Math.cos(rad(d)), sin = (d) => Math.sin(rad(d));
  const go = (p, d, r) => ({ x: p.x + r * cos(d), y: p.y - r * sin(d) });
  const n = (v) => Math.round(v * 100) / 100;
  const ease = (p) => p < .5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;

  window.AngleFigure = class {
    constructor(box, options) {
      this.o = { rel: "alt", th: 60, tilt: 0, mirror: false, tags: ["a", "b"], plain: false, mini: false, name: "", ...options };
      this.p = 0;
      this.tilt = this.o.tilt;
      this.svg = document.createElementNS(NS, "svg");
      this.svg.setAttribute("viewBox", `0 -30 ${W} 390`);
      this.svg.setAttribute("class", "fig");
      this.svg.innerHTML = '<g class="pic"></g>' + (this.o.move ? '<path class="hit"/><g class="grip" tabindex="0" role="slider"><circle class="halo" r="17"/><circle r="34" fill="transparent"/><circle class="ring" r="21"/><circle class="dot" r="14"/><path d="M-5 -4v8M0 -5v10M5 -4v8"/></g>' : "");
      this.pic = this.svg.firstChild;
      if (this.o.move) this.listen();
      box.replaceChildren(this.svg);
      this.draw();
    }
    set(change) {
      const lean = "tilt" in change && change.tilt !== this.o.tilt;
      Object.assign(this.o, change);
      this.stop();
      this.p = 0;
      if (!lean) this.tilt = this.o.tilt;
      else this.run(350, (e, from) => { this.tilt = from + (this.o.tilt - from) * e; }, this.tilt);
      this.draw();
    }
    play() { this.stop(); this.tilt = this.o.tilt; this.run(M.RELS[this.o.rel].sum && !(this.o.rel === "same") ? 2200 : 1700, (e, f, raw) => { this.p = raw; }); }
    stop() { cancelAnimationFrame(this.frame); clearTimeout(this.end); }
    // The timer finishes the job if the page is hidden and gives no frames.
    run(time, step, from) {
      const start = performance.now(), last = () => { this.stop(); step(1, from, 1); this.draw(); };
      if (calm.matches) return last();
      const tick = (t) => {
        const raw = Math.min(1, Math.max(0, (t - start) / time));
        if (raw === 1) return last();
        step(ease(raw), from, raw);
        this.draw();
        this.frame = requestAnimationFrame(tick);
      };
      this.frame = requestAnimationFrame(tick);
      this.end = setTimeout(last, time + 200);
    }

    /* Where everything is: the lines, the two angles as [corner, from, to], and the line that turns. */
    layout() {
      const { rel, th } = this.o, tl = this.tilt;
      if (rel === "comp") { const v = { x: 130, y: 315 }; return { v, lines: [[v, go(v, 0, 270)], [v, go(v, 90, 270)]], turn: [v, go(v, th, 262)], hold: 1, a: [v, 0, th], b: [v, th, 90], pivot: v }; }
      if (rel === "supp") { const v = { x: MX, y: 290 }; return { v, lines: [[go(v, 180, HALF), go(v, 0, HALF)]], turn: [v, go(v, th, 225)], hold: 1, a: [v, 0, th], b: [v, th, 180], pivot: v }; }
      const c = { x: MX, y: MY }, reach = Math.min(HALF, 158 / sin(th)), turn = [go(c, th + 180, reach), go(c, th, reach)];
      if (rel === "vert") return { v: c, lines: [[go(c, 180, HALF), go(c, 0, HALF)]], turn, hold: 1, a: [c, 0, th], b: [c, 180, 180 + th], pivot: c };
      const up = { x: MX, y: MY - GAP }, low = { x: MX, y: MY + GAP };
      const T = go(c, th, GAP / (sin(th) - cos(th) * Math.tan(rad(tl)))), B = go(c, th + 180, GAP / sin(th));
      const a = { alt: [T, 180 + tl, 180 + th], same: [T, 180 + th, 360 + tl], corr: [T, tl, th] }[rel];
      return { lines: [[go(up, 180 + tl, HALF), go(up, tl, HALF)], [go(low, 180, HALF), go(low, 0, HALF)]], turn, hold: rel === "corr" ? 0 : 1, a, b: [B, 0, th], pivot: c, T, B, marks: true };
    }

    px(p) { return `${n(this.o.mirror ? W - p.x : p.x)} ${n(p.y)}`; }
    line(cls, [p, q]) { return `<path class="${cls}" d="M${this.px(p)}L${this.px(q)}"/>`; }
    arc(v, s, e, r) { return `M${this.px(go(v, s, r))}A${r} ${r} 0 ${e - s > 180 ? 1 : 0} ${this.o.mirror ? 1 : 0} ${this.px(go(v, e, r))}`; }
    wedge(cls, [v, s, e], r) { return e - s < .1 ? "" : `<path class="wedge ${cls}" d="${this.arc(v, s, e, r)}L${this.px(v)}Z"/>`; }
    // A label sits on the middle of its angle, far enough out to clear the arc and both sides.
    // lean moves it toward one side: same-side angles share a narrow space, so their labels lean toward the two lines.
    label(cls, [v, s, e], text, r, lean = 0) {
      const wide = [...text].reduce((w, c) => w + ({ " ": 6, "°": 10, "=": 15 }[c] || 14.5), 0) / 2, tall = 11, half = (e - s) / 2, mid = (s + e) / 2 + lean * half, C = Math.abs(cos(mid)), S = Math.abs(sin(mid));
      const at = go(v, mid, Math.max(r + 14 + wide * C + tall * S, (wide * S + tall * C + 5 + 4 * C) / sin(Math.min(90, half * (1 - Math.abs(lean))))));
      const [x, y] = this.px(at).split(" ");
      return `<text class="${cls}" x="${x}" y="${+y + 8}">${text}</text>`;
    }

    draw() {
      const { o, p } = this, L = this.layout(), rel = M.RELS[o.rel], R = o.mini ? 92 : 46, e = ease(Math.min(1, p / .85)), bent = Math.abs(this.tilt) > .1;
      const ca = o.plain ? "p" : rel.sum ? "a" : "e", cb = o.plain ? "p" : rel.sum ? "b" : "e", joins = o.rel === "comp" || o.rel === "supp";
      let a = L.a, b = L.b, s = "", top = "";
      if (joins && p > 0 && p < 1) {                              // pull the two apart, then push them together again
        const far = 36 * (p < .3 ? ease(p / .3) : p < .45 ? 1 : p < .75 ? 1 - ease((p - .45) / .3) : 0);
        a = [go(a[0], (a[1] + a[2]) / 2, far), a[1], a[2]];
        b = [go(b[0], (b[1] + b[2]) / 2, far), b[1], b[2]];
      }
      s += this.wedge(ca, a, R) + this.wedge(cb, b, R);
      if (p > 0 && !joins) {                                      // carry a copy of a over to b
        let g;
        if (o.rel === "vert" || o.rel === "alt") {
          const c = o.rel === "vert" ? L.v : { x: (L.T.x + L.B.x) / 2, y: (L.T.y + L.B.y) / 2 }, arm = Math.hypot(a[0].x - c.x, a[0].y - c.y);
          g = [go(c, o.th + 180 * e, arm), a[1] + 180 * e, a[2] + 180 * e];
        } else g = [{ x: L.T.x + (L.B.x - L.T.x) * e, y: L.T.y + (L.B.y - L.T.y) * e }, a[1], a[2]];
        s += this.wedge(`${ca} ghost`, g, R);
        if (p === 1 && bent) top += this.wedge("gap", [L.B, this.tilt, 0], R + 34);
        const [x, y] = this.px(go(g[0], (g[1] + g[2]) / 2, 29)).split(" ");
        top += `<text class="${ca} small" x="${x}" y="${+y + 6}">a</text>`;
      }
      for (const l of L.lines) s += this.line("ln", l);
      if (o.rel === "comp") s += `<path class="ln thin" d="M${this.px(go(L.v, 0, o.mini ? 40 : 20))}L${this.px({ x: L.v.x + (o.mini ? 40 : 20), y: L.v.y - (o.mini ? 40 : 20) })}L${this.px(go(L.v, 90, o.mini ? 40 : 20))}"/>`;
      if (L.marks && !bent && !o.mini) for (const y of [MY - GAP, MY + GAP]) s += `<path class="ln thin" d="M${this.px({ x: 48, y: y - 9 })}L${this.px({ x: 57, y })}L${this.px({ x: 48, y: y + 9 })}"/>`;
      s += this.line(o.move ? "ln turn" : "ln", L.turn);
      if (rel.sum && !bent && p > .75) {                          // the whole: a straight line or a right angle
        const v = joins ? L.v : L.B, from = joins ? 0 : o.th - 180, k = Math.max(0, Math.min(1, (p - (joins ? .75 : .85)) / (joins ? .25 : .15)));
        if (k > .02) s += `<path class="whole" d="${this.arc(v, from, from + rel.sum * k, R + 8)}"/>`;
      }
      if (!o.mini) top += this.label(ca, a, o.tags[0], R, o.rel === "same" ? .25 : 0) + this.label(cb, b, o.tags[1], R, o.rel === "same" ? -.25 : 0);
      this.pic.innerHTML = s + top;
      if (!o.move) { this.svg.setAttribute("role", o.mini ? "presentation" : "img"); if (o.mini) this.svg.setAttribute("aria-hidden", "true"); else this.svg.setAttribute("aria-label", o.name); return; }
      const grip = this.svg.querySelector(".grip"), at = L.turn[L.hold], lim = [M.turnFor(o.rel, rel.min), M.turnFor(o.rel, rel.max)].sort((x, y) => x - y);
      this.pivot = L.pivot;
      this.lim = lim;
      this.svg.querySelector(".hit").setAttribute("d", `M${this.px(L.turn[0])}L${this.px(L.turn[1])}`);
      grip.setAttribute("transform", `translate(${this.px(at)})`);
      for (const [k, v] of [["valuemin", lim[0]], ["valuemax", lim[1]], ["valuenow", o.th], ["valuetext", o.tags.join(", ")], ["label", o.name]]) grip.setAttribute("aria-" + k, v);
    }

    listen() {
      const grip = this.svg.querySelector(".grip"), hit = this.svg.querySelector(".hit");
      const to = (v) => { v = Math.max(this.lim[0], Math.min(this.lim[1], v)); if (v !== this.o.th) this.o.move(v); };
      const where = (e) => {
        const q = new DOMPoint(e.clientX, e.clientY).matrixTransform(this.svg.getScreenCTM().inverse()), dx = q.x - this.pivot.x, dy = this.pivot.y - q.y;
        return Math.hypot(dx, dy) < 24 ? null : Math.atan2(dy, dx) * 180 / Math.PI;      // too near the corner to tell a direction
      };
      let held = false, last = null, sum = 0;
      for (const el of [grip, hit]) {
        el.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });      // or the finger would scroll the page
        el.addEventListener("pointerdown", (e) => {
          if (e.button) return;
          e.preventDefault();
          grip.focus({ preventScroll: true });
          el.setPointerCapture(e.pointerId);
          held = true;
          last = where(e);
          sum = this.o.th;
          this.svg.classList.add("used");
        });
        el.addEventListener("pointermove", (e) => {
          const d = held ? where(e) : null;
          if (d === null) return;
          if (last !== null) sum += ((d - last + 540) % 360) - 180;
          last = d;
          to(Math.round(sum));
        });
        for (const end of ["pointerup", "pointercancel", "lostpointercapture"]) el.addEventListener(end, () => { held = false; });
      }
      grip.addEventListener("keydown", (e) => {
        const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 10, PageDown: -10, Home: -999, End: 999 }[e.key];
        if (!by || e.ctrlKey || e.metaKey || e.altKey) return;
        e.preventDefault();
        this.svg.classList.add("used");
        to(this.o.th + by);
      });
    }
  };
})();
