/*
  The digit tiles with a decimal point that hops between them, drawn as one SVG.
  new HopStrip(box, { move }): move(p) is called when the student drags the point or uses the arrow keys.
  set({ text, from, at, ghost, name, say }): the digits, where the point started, where it is now (how many
  digits are before it), "blank" or "faint" for zeros the number doesn't need there, and words for screen readers.
*/
{
const NS = "http://www.w3.org/2000/svg", calm = matchMedia("(prefers-reduced-motion:reduce)");
const HOP = 420;   // how long one hop takes, in milliseconds

window.HopStrip = class {
  constructor(box, { move } = {}) {
    this.box = box;
    this.move = move;
    box.classList.add("strip");
    box.innerHTML = `<svg><g class="back"></g><g class="pt"><path class="stem"/><circle class="dot"/>${move ? '<g class="knob"><circle class="hit" r="25"/><circle class="face" r="17"/><path d="M-5 -5l-5 5 5 5M5 -5l5 5-5 5"/></g>' : ""}</g></svg>`;
    this.svg = box.firstElementChild;
    this.back = box.querySelector(".back");
    this.pt = box.querySelector(".pt");
    this.knob = box.querySelector(".knob");
    if (move) this.listen();
    this.sizes = new ResizeObserver(() => { if (box.clientWidth && box.clientWidth !== this.w) this.draw(); });
    this.sizes.observe(box);
  }

  listen() {
    const k = this.knob;
    k.setAttribute("tabindex", "0");
    k.setAttribute("role", "slider");
    const go = (p) => { const q = Math.min(this.s.text.length, Math.max(this.min(), p)); if (q !== this.s.at) this.move(q); };
    k.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });      // touch-action has no effect on a <g>, so without this the page scrolls instead
    k.onpointerdown = (e) => { if (e.button) return; k.setPointerCapture(e.pointerId); this.drag = true; k.focus({ preventScroll: true }); e.preventDefault(); };
    k.onpointermove = (e) => { if (this.drag) go(Math.round((e.clientX - this.svg.getBoundingClientRect().left - this.left) / this.step)); };
    k.onpointerup = k.onpointercancel = () => { this.drag = false; };
    k.onkeydown = (e) => {
      const p = { ArrowLeft: this.s.at - 1, ArrowDown: this.s.at - 1, ArrowRight: this.s.at + 1, ArrowUp: this.s.at + 1, Home: 0, End: 99 }[e.key];
      if (p === undefined) return;
      e.preventDefault();
      go(p);
    };
  }
  /* 0.0032 needs its first 0, so the point can't go in front of it. */
  min() { return this.s.text[0] === "0" ? 1 : 0; }

  set(s) {
    const old = this.s;
    this.s = s;
    cancelAnimationFrame(this.frame);
    const hop = old && old.text === s.text && Math.abs(old.at - s.at) === 1 && !this.drag && !calm.matches;
    this.fresh = hop;
    this.draw();
    if (!hop) return;
    const start = performance.now(), step = (now) => {
      const x = Math.min(1, Math.max(0, (now - start) / HOP)), ease = x < .5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2;
      this.place(old.at + (s.at - old.at) * ease, 4 * ease * (1 - ease));
      if (x < 1) this.frame = requestAnimationFrame(step);
    };
    this.place(old.at, 0);
    this.frame = requestAnimationFrame(step);
  }

  /* p: the place of the point, up: 0 on the line, 1 at the top of the hop. */
  place(p, up) {
    const x = this.left + p * this.step;
    const y = this.top + this.th - this.r - 1 - up * (this.th + this.arc * .6);
    this.pt.querySelector(".dot").setAttribute("cx", x);
    this.pt.querySelector(".dot").setAttribute("cy", y);
    this.pt.querySelector(".stem").setAttribute("d", this.move ? `M${x} ${this.top + this.th}V${this.top + this.th + 14}` : "");
    if (this.knob) this.knob.setAttribute("transform", `translate(${x} ${this.top + this.th + 30})`);
  }

  draw() {
    const w = this.w = this.box.clientWidth, s = this.s;
    if (!w || !s) return;
    const n = s.text.length, pad = this.move ? 18 : 10;
    const step = this.step = Math.min(72, (w - 2 * pad) / n), gap = Math.max(4, step * .16), tw = step - gap;
    const th = this.th = Math.max(40, tw * 1.2), arc = this.arc = Math.min(30, 10 + step * .3);
    this.r = Math.min(9, Math.max(5.5, step * .13));
    this.left = (w - step * n) / 2;
    const top = this.top = arc + 30, X = (p) => this.left + p * step;
    const h = top + th + (this.move ? 56 : 8);
    this.svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
    this.svg.setAttribute("height", h);
    // A zero before the first digit is needed only after the point, or right before it: 0.05. A zero at the end, only before the point: 50.
    const first = s.text.search(/[1-9]/), last = s.text.search(/0*$/) - 1;
    const needed = (i) => i < first ? i >= s.at - 1 : i > last ? i < s.at : true;
    let html = "";
    [...s.text].forEach((c, i) => {
      const cls = needed(i) ? (c === "0" && (i < first || i > last) ? "zero" : "") : s.ghost;
      html += `<g class="tile ${cls}"><rect x="${X(i) + gap / 2}" y="${top}" width="${tw}" height="${th}" rx="${Math.min(12, tw * .24)}"/><text x="${X(i) + step / 2}" y="${top + th / 2}" font-size="${Math.min(44, tw * .92)}" dy=".36em">${cls === "blank" ? "" : c}</text></g>`;
    });
    const dir = Math.sign(s.at - s.from), hops = Math.abs(s.at - s.from);
    if (hops) html += `<circle class="was" cx="${X(s.from)}" cy="${top + th - this.r - 1}" r="${this.r - 1}"/>`;
    for (let k = 1; k <= hops; k += 1) {
      const a = X(s.from + dir * (k - 1)) + dir * 2, b = X(s.from + dir * k) - dir * 2, y = top - 5, q = Math.min(6, step * .2);
      html += `<g class="hop${k === hops && this.fresh ? " new" : ""}"><path pathLength="1" d="M${a} ${y}Q${(a + b) / 2} ${y - arc * 1.7} ${b} ${y}"/><path class="tip" d="M${b - dir * q * 1.3} ${y - q * .9}L${b} ${y}L${b + dir * q * .35} ${y - q * 1.5}"/><text x="${(a + b) / 2}" y="${y - arc * .85 - 7}">${k}</text></g>`;
    }
    this.back.innerHTML = html;
    this.fresh = false;
    this.pt.querySelector(".dot").setAttribute("r", this.r);
    this.place(s.at, 0);
    if (this.knob) {
      const set = (k, v) => this.knob.setAttribute(k, v);
      set("aria-label", s.name); set("aria-valuemin", this.min()); set("aria-valuemax", n); set("aria-valuenow", s.at); set("aria-valuetext", s.say);
      this.back.setAttribute("aria-hidden", "true");
    } else { this.svg.setAttribute("role", "img"); this.svg.setAttribute("aria-label", s.say); }
  }
};
}
