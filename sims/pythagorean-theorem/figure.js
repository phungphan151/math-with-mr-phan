/* The pictures.
   new SquaresStage(box, { move, names }) is the right triangle with a square on each side. The student drags its two corners.
     .set({ a, b })     new legs       .show(step, jump)   step 0 triangle, 1 cut, 2 slide the pieces, 3 fill the hole
   triangle({ a, b, c, labels }) gives a small right triangle as SVG text. */
(() => {
  const M = window.PythagorasMath, NS = "http://www.w3.org/2000/svg";
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  const ease = (t) => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, clamp = (x) => Math.max(0, Math.min(1, x));
  const GOAL = [[0, 0, 0], [1, 0, 0], [1, 4, 0], [1, 4, 1]], TIME = [900, 3600, 1300];      // cut, slide (one unit for each piece), fill

  window.SquaresStage = class {
    constructor(box, { move, names, land = () => {} }) {
      Object.assign(this, { box, move, names, land, a: 3, b: 4, step: 0, p: [0, 0, 0] });
      box.innerHTML = '<svg role="group"><g class="art"></g></svg>';
      this.svg = box.firstChild;
      this.art = this.svg.firstChild;
      this.grips = { a: this.grip("a"), b: this.grip("b") };
      new ResizeObserver(() => { if (box.clientWidth !== this.wide) requestAnimationFrame(() => this.draw(true)); }).observe(box);
      this.draw(true);
    }
    set({ a, b }) { this.a = a; this.b = b; this.draw(); }

    /* Moves to a step. The three numbers in p say how far each part of the proof has got. */
    show(step, jump = false) {
      cancelAnimationFrame(this.frame);
      this.step = step;
      const from = [...this.p], to = GOAL[step], k = [0, 1, 2].filter((i) => from[i] !== to[i]);
      if (jump || calm.matches || document.hidden || !this.wide || !k.length) { this.p = [...to]; this.draw(); return 0; }
      const back = to[k[0]] < from[k[0]], order = back ? k.reverse() : k;
      const times = order.map((i) => TIME[i] * Math.abs(to[i] - from[i]) / (i === 1 ? 4 : 1) * (back ? .35 : 1));
      const total = times.reduce((s, x) => s + x, 0), start = performance.now();
      const go = (now) => {
        let left = Math.max(0, now - start);
        const landed = Math.floor(this.p[1]);
        order.forEach((i, n) => { const q = clamp(left / times[n]); this.p[i] = q === 1 ? to[i] : from[i] + (to[i] - from[i]) * q; left = Math.max(0, left - times[n]); });
        if (!back && Math.floor(this.p[1]) > landed) this.land(Math.floor(this.p[1]));
        this.paint();
        if (now - start < total) this.frame = requestAnimationFrame(go);
      };
      this.frame = requestAnimationFrame(go);
      return total;
    }

    grip(k) {
      const g = document.createElementNS(NS, "g");
      g.setAttribute("class", `grip ${k}`);
      for (const [n, v] of Object.entries({ tabindex: 0, role: "slider", "aria-valuemin": 1, "aria-valuemax": M.MAX, "aria-orientation": k === "a" ? "horizontal" : "vertical" })) g.setAttribute(n, v);
      g.innerHTML = `<circle r="24" fill="transparent"/><circle class="ring" r="19"/><circle class="knob" r="13"/><path d="${k === "a" ? "M-3 -4L-7 0L-3 4M3 -4L7 0L3 4" : "M-4 -3L0 -7L4 -3M-4 3L0 7L4 3"}"/>`;
      this.svg.append(g);
      const at = (e) => k === "a" ? e.clientX : -e.clientY, to = (v, starts) => { const x = Math.max(1, Math.min(M.MAX, v)); if (x !== this[k]) this.move(k, x, starts); };
      let start;
      g.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });      // touch-action has no effect on a <g>, so without this the page scrolls instead
      g.addEventListener("pointerdown", (e) => {
        if (e.button || this.held) return;
        g.setPointerCapture(e.pointerId);
        this.held = k;
        start = { at: at(e), v: this[k], s: this.view.s };
      });
      g.addEventListener("pointermove", (e) => { if (this.held === k) to(Math.round(start.v + (at(e) - start.at) / start.s)); });
      for (const end of ["pointerup", "pointercancel", "lostpointercapture"]) g.addEventListener(end, () => { if (this.held === k) { this.held = null; this.draw(); } });
      g.addEventListener("keydown", (e) => {
        const by = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1, PageUp: 3, PageDown: -3, Home: -99, End: 99 }[e.key];
        if (!by || e.ctrlKey || e.metaKey || e.altKey) return;
        e.preventDefault();
        to(this[k] + by);
      });
      return g;
    }

    /* The scale that fits the whole picture, and where the right angle goes. */
    fit() {
      const { a, b } = this, W = this.wide, H = this.tall, w = a + 2 * b, h = 2 * a + b;
      let l = 12, d = 12, s;
      const size = () => { s = Math.min((W - l - 12) / w, (H - d - 12) / h); };
      size();
      if (b * s < 76 && b < a) l = 84;                    // room for the label of a very small square
      if (a * s < 44 && a < b) d = 34;
      size();
      return { s, x: l + (W - l - 12 - w * s) / 2 + b * s, y: 12 + (H - d - 12 - h * s) / 2 + (a + b) * s };
    }
    draw(jump = false) {
      const W = this.box.clientWidth;
      if (!W) return;
      this.wide = W;
      this.tall = Math.round(Math.min(W, 430));
      this.svg.setAttribute("viewBox", `0 0 ${W} ${this.tall}`);
      this.svg.setAttribute("height", this.tall);
      const want = this.fit(), old = this.view;
      // While a finger holds a corner, the picture keeps its size unless it would no longer fit.
      const goal = this.held && old && want.s >= old.s ? this.goal || old : want;
      this.goal = goal;
      if (jump || !old || calm.matches || document.hidden) this.view = goal;
      else if (goal !== old) {
        cancelAnimationFrame(this.zoom);
        const start = performance.now(), go = (now) => {
          const q = clamp((now - start) / 260), e = 1 - (1 - q) ** 3;
          this.view = q === 1 ? goal : { s: old.s + (goal.s - old.s) * e, x: old.x + (goal.x - old.x) * e, y: old.y + (goal.y - old.y) * e };
          this.paint();
          if (q < 1) this.zoom = requestAnimationFrame(go);
        };
        if (Math.abs(goal.s - old.s) + Math.abs(goal.x - old.x) + Math.abs(goal.y - old.y) > .01) this.zoom = requestAnimationFrame(go);
      }
      this.paint();
    }
    paint() {
      const { a, b, view: { s, x, y }, p: [cut, slide, fill] } = this, P = M.proof(a, b), n = this.names(), moved = slide > 0;
      const X = (q) => +(x + q[0] * s).toFixed(2), Y = (q) => +(y - q[1] * s).toFixed(2), pt = (q) => `${X(q)} ${Y(q)}`;
      const poly = (l) => `M${l.map(pt).join("L")}Z`, plus = (q, d, k = 1) => [q[0] + d[0] * k, q[1] + d[1] * k];
      // Unit squares: the lines of a grid between two corners.
      const grid = (o, u, v, k) => { let d = ""; for (let i = 1; i < k; i += 1) d += `M${pt(plus(o, u, i))}L${pt(plus(plus(o, u, i), v, k))}M${pt(plus(o, v, i))}L${pt(plus(plus(o, v, i), u, k))}`; return `<path class="unit" d="${d}"/>`; };
      const gridA = grid([0, 0], [1, 0], [0, -1], a), gridB = grid([0, 0], [0, 1], [-1, 0], b), [bigGrid, smallGrid] = P.big === "b" ? [gridB, gridA] : [gridA, gridB], small = P.big === "b" ? "a" : "b";
      const text = (q, dx, dy, cls, str, turn = 0) => `<text class="${cls}" transform="translate(${X(q) + dx} ${Y(q) + dy}) rotate(${turn})">${str}</text>`;
      const c = P.c, whole = Number.isInteger(c), out = 1 - clamp(slide * 2);

      // Where the squares stand, and the empty square on the hypotenuse
      let h = `<path class="home a" d="${poly(P.sqA)}"/><path class="home b" d="${poly(P.sqB)}"/><path class="home d" d="${poly(P.sqC)}"/>`;
      if (whole && out) h += `<g class="d" opacity="${out}">${grid(P.sqC[0], P.u, P.v, c)}</g>`;
      h += `<path class="face" d="${poly([[0, 0], [a, 0], [0, b]])}"/>`;

      // The 4 pieces of the larger leg square, then the smaller one
      const shift = (d, k) => `translate(${(d[0] * s * k).toFixed(2)} ${(-d[1] * s * k).toFixed(2)})`;
      const square = P.big === "b" ? P.sqB : P.sqA;
      if (!moved) {
        const arm = (d) => `M${pt(plus(P.O, d, -c / 2 * cut))}L${pt(plus(P.O, d, c / 2 * cut))}`;
        h += `<g class="piece ${P.big}"><path class="skin" d="${poly(square)}"/>${bigGrid}<path class="edge" d="${poly(square)}"/>${cut ? `<path class="knife" d="${arm(P.u)}${arm(P.v)}"/>` : ""}</g>`;
      }
      const bit = (cls, pts, lines, go, id) => `<g class="piece ${cls}" transform="${go}"><clipPath id="${id}"><path d="${poly(pts)}"/></clipPath><path class="skin" d="${poly(pts)}"/><g clip-path="url(#${id})">${lines}</g><path class="edge" d="${poly(pts)}"/></g>`;
      const smallOne = bit(small, small === "a" ? P.sqA : P.sqB, smallGrid, shift(P.fill, ease(fill)), "pySmall");
      if (!fill) h += smallOne;
      if (moved) {
        const parts = P.pieces.map((q, i) => bit(P.big, q.pts, bigGrid, shift(q.move, ease(clamp(slide - i))), `py${i}`));
        const flying = Math.ceil(slide) - 1;              // the piece on the move is drawn on top
        h += parts.filter((_, i) => i !== flying).join("") + parts[flying];
      }
      if (fill) h += smallOne;

      // The triangle's sides and its right angle
      const r = Math.min(20, a * s * .4, b * s * .4), o = [X([0, 0]), Y([0, 0])];
      h += `<path class="right" d="M${o[0] + r} ${o[1]}v${-r}h${-r}"/><path class="line a" d="M${pt([0, 0])}L${pt([a, 0])}"/><path class="line b" d="M${pt([0, 0])}L${pt([0, b])}"/><path class="line d" d="M${pt([a, 0])}L${pt([0, b])}"/>`;
      if (!cut && Math.min(a, b) * s > 54) {              // from the right angle straight across to the hypotenuse
        const k = a * b / c, foot = [P.v[0] * k, P.v[1] * k], from = plus([0, 0], P.v, (r * 1.5) / s), tip = plus(foot, P.v, -9 / s), w = 8 / s;
        h += `<path class="opp" d="M${pt(from)}L${pt(tip)}M${pt(plus(plus(tip, P.v, -w), P.u, w))}L${pt(tip)}L${pt(plus(plus(tip, P.v, -w), P.u, -w))}"/>`;
      }

      // Names on the sides: a word when there is room, a letter when there is not
      const mids = { a: [a / 2, 0], b: [0, b / 2], c: [a / 2, b / 2] }, long = { a, b, c }, turn = { a: 0, b: -90, c: Math.atan2(b, a) * 180 / Math.PI }, size = 16;
      for (const k of ["a", "b", "c"]) {
        const room = long[k] * s, word = cut ? k : n[k], fits = room > word.length * 8.4 + (k === "c" ? 34 : 24), str = fits ? word : k, dist = 14;
        if (room < 34) continue;
        const [dx, dy] = { a: [0, dist], b: [-dist, 0], c: [P.v[0] * dist, -P.v[1] * dist] }[k];
        if (!moved || k === "c") h += text(mids[k], dx, dy, `name ${k === "c" ? "d" : k}`, str, fits && str.length > 1 ? turn[k] : 0);
      }

      // The areas, a² = 9. A very small square has its label beside it, in the empty corner.
      const pill = (px, py, cls, str) => { const w = str.replace(/<[^>]*>/g, "").length * 9.2 + 15; return `<g class="pill ${cls}" transform="translate(${px.toFixed(1)} ${py.toFixed(1)})"><rect x="${-w / 2}" y="-14" width="${w}" height="28" rx="14"/><text>${str}</text></g>`; };
      const area = (k) => `${k}² = ${k === "c" ? a * a + b * b : long[k] ** 2}`, wide = (k) => area(k).length * 9.2 + 15;
      const inside = (k) => long[k] * s >= wide(k) + 2, both = !inside("a") && !inside("b") ? 32 : 0;
      const place = (k) => {
        const mid = k === "a" ? [a / 2, -a / 2] : [-b / 2, b / 2], room = long[k] * s;
        if (k === "b" && !cut && room >= wide(k) + 6 && room < wide(k) + 60) return [X([-b, 0]) + wide(k) / 2 + 5, Y([0, 0]) - 20];      // beside the name of the leg
        if (inside(k)) return [X(mid), Y(mid) + (k === "a" ? 8 : 0) + (k === P.big ? room * .3 * cut : 0)];    // out of the way of the cuts
        return k === "a" ? [X([0, 0]) - wide(k) / 2 - 8, Math.max(Y([0, -a / 2]), Y([0, 0]) + 20 + both)] : [X([-b / 2, 0]) - Math.max(0, wide(k) / 2 - b * s / 2) - 4, Y([0, 0]) + 22];
      };
      h += pill(...place("a"), "a", area("a")) + pill(...place("b"), "b", area("b"));
      const full = fill === 1 ? 1 : fill ? 0 : out;
      const side = Math.min(a, b), up = b > a ? [-P.u[0], -P.u[1]] : P.v, aim = fill && side * s < 92 ? plus(P.Q, up, c * .33) : P.Q;      // never hide a small square that has just landed
      if (full) h += `<g opacity="${full}">${pill(X(aim), Y(aim), `d${fill ? " full" : ""}`, area("c"))}</g>`;
      this.art.innerHTML = h;

      this.svg.setAttribute("aria-label", n.stage);
      for (const [k, q] of [["a", [a, 0]], ["b", [0, b]]]) {
        const g = this.grips[k];
        g.setAttribute("transform", `translate(${pt(q)})`);
        g.setAttribute("aria-label", n[k]);
        g.setAttribute("aria-valuenow", this[k]);
        g.setAttribute("aria-valuetext", `${k} = ${this[k]}`);
      }
    }
  };

  /* A small right triangle: a along the ground, b up. Very long, thin triangles are drawn a little wider so the labels fit. */
  window.triangle = ({ a, b, labels, flip = false, alt = "", ladder = false }) => {
    const k = Math.max(.42, Math.min(2.4, b / a)), w = Math.min(170, 150 / k), h = w * k, x0 = 150 - w / 2, y0 = 178, x = (v) => flip ? 300 - v : v;
    const len = Math.hypot(w, h), cx = 150 + h / len * 20, cy = y0 - h / 2 - w / len * 20;
    const word = (px, py, cls, s, end) => `<text class="${cls}" x="${x(px)}" y="${py}" text-anchor="${end === "mid" ? "middle" : (end === "right") !== flip ? "start" : "end"}">${s}</text>`;
    return `<svg class="tri-svg" viewBox="0 0 300 212" role="img" aria-label="${alt}">${ladder ? `<path class="wall" d="M${x(x0)} 8V${y0}H${x(290)}"/>` : ""}<path class="face" d="M${x(x0)} ${y0}H${x(x0 + w)}L${x(x0)} ${y0 - h}Z"/>
<path class="right" d="M${x(x0 + 18)} ${y0}v-18H${x(x0)}"/><path class="line a" d="M${x(x0)} ${y0}H${x(x0 + w)}"/><path class="line b" d="M${x(x0)} ${y0}V${y0 - h}"/><path class="line d" d="M${x(x0 + w)} ${y0}L${x(x0)} ${y0 - h}"/>
${word(150, y0 + 27, "a", labels.a, "mid")}${word(x0 - 12, y0 - h / 2 + 7, "b", labels.b, "left")}${word(cx - 6, cy + 7, "d", labels.c, "right")}</svg>`;
  };
})();
