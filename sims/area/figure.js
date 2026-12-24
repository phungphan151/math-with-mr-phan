/* The pictures.
   new AreaStage(box, { change, words, land }) is the big picture with round handles.
     .set(key, dims, slices)    another shape or size      .show(step, jump)   plays to a step
   areaFigure(key, dims, labels) gives a still picture as SVG text. Where the pieces are comes from math.js.
   Colors: blue is the base, green the height or radius, orange the other side or the angle, purple the shape, pink the copy. */
(() => {
  const M = window.AreaMath, NS = "http://www.w3.org/2000/svg", TAU = Math.PI * 2, RAD = Math.PI / 180;
  const calm = matchMedia("(prefers-reduced-motion:reduce)");
  const ease = (t) => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2, clamp = (x, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, x));
  const isTri = (key) => M.GROUPS.tri.includes(key);

  /* Drawing tools for a view { s, x, y }: s pixels for one unit, and (x, y) is where (0, 0) goes. */
  function pen({ s, x, y }) {
    const X = (q) => +(x + q[0] * s).toFixed(2), Y = (q) => +(y - q[1] * s).toFixed(2), pt = (q) => `${X(q)} ${Y(q)}`;
    const on = (c, r, a) => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)];
    const wedge = (c, r, from, to) => {
      const R = r * s, big = to - from > Math.PI ? 1 : 0;
      if (to - from > TAU - 1e-6) return `M${pt(on(c, r, 0))}A${R} ${R} 0 1 0 ${pt(on(c, r, Math.PI))}A${R} ${R} 0 1 0 ${pt(on(c, r, 0))}Z`;
      return `M${pt(c)}L${pt(on(c, r, from))}A${R} ${R} 0 ${big} 0 ${pt(on(c, r, to))}Z`;
    };
    return {
      s, X, Y, pt, on, wedge,
      poly: (l) => `M${l.map(pt).join("L")}Z`,
      path: (d, cls, more = "") => `<path class="${cls}" d="${d}" ${more}/>`,
      line: (p, q, cls) => `<path class="line ${cls}" d="M${pt(p)}L${pt(q)}"/>`,
      dot: (q) => `<circle class="dot" cx="${X(q)}" cy="${Y(q)}" r="5"/>`,
      text: (q, dx, dy, cls, str, anchor = "middle") => str ? `<text class="${cls}" x="${X(q) + dx}" y="${Y(q) + dy}" text-anchor="${anchor}">${str}</text>` : "",
      // The little square of a right angle at q. ux is −1 or 1: the side it opens to.
      right: (q, ux, room) => { const k = Math.min(14, room * s * .4); return `<path class="right" d="M${X(q) + ux * k} ${Y(q)}v${-k}h${-ux * k}"/>`; },
    };
  }

  /* The shape's own lines and names. L has the names: { b: "b = 6", h: "h = 4", … }. quiet hides the extra ones.
     After a cut, base has the pieces of the base as SVG, shift moves its name, and box says that a rectangle is being made. */
  function marks(P, key, d, L, { shift = 0, quiet = false, base = "", box = false } = {}) {
    let h = "";
    if (key === "rect" || key === "square") {
      const [l, w] = key === "rect" ? [d.l, d.w] : [d.s, d.s];
      return P.line([0, 0], [l, 0], "a") + P.line([l, 0], [l, w], key === "rect" ? "r" : "a") + P.text([l / 2, 0], 0, 22, "a", L.l ?? L.s) + P.text([l, w / 2], 12, 0, key === "rect" ? "r" : "a", L.w ?? L.s, "start");
    }
    if (key === "circle") {
      h = L.d ? P.line([-d.r, 0], [d.r, 0], "r") + P.text([0, 0], 0, -18, "r", L.d) : P.line([0, 0], [d.r, 0], "r") + P.text([d.r / 2, 0], 0, -18, "r", L.r);
      return h + P.dot([0, 0]);
    }
    if (key === "semi") return P.line([0, 0], [d.r, 0], "r") + P.dot([0, 0]) + P.text([d.r / 2, 0], 0, 22, "r", L.r);
    if (key === "sector") {
      const q = d.q * RAD, k = Math.min(26, d.r * P.s * .3) / P.s, tight = d.q < 75, at = P.on([0, 0], tight ? d.r : k + 25 / P.s, q / 2);
      h = P.path(P.wedge([0, 0], k, 0, q), "turn") + P.line([0, 0], [d.r, 0], "r") + P.dot([0, 0]) + P.text([d.r / 2, 0], 0, d.q > 270 ? -20 : 22, "r", L.r);
      return h + P.text(at, tight ? 12 : 0, tight ? -4 : 0, "b", L.q, tight ? "start" : "middle");
    }
    const T = isTri(key) ? M.triangleOf(key, d) : d, { b, h: up, k } = T, blue = key === "equi" ? L.a : L.b, foot = [k, 0], apex = [k, up];
    const upright = key === "right" || key === "trap" && k === 0, outside = k < 0 || k > b;
    if (outside && !box) h += P.path(`M${P.pt([k < 0 ? 0 : b, 0])}L${P.pt(foot)}`, "ext");
    // Slanted sides that are equal, or that a student could mistake for the height
    if (!quiet) {
      const slant = (p, q, str, left) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; return (str ? P.line(p, q, "b") : "") + P.text(m, left ? -12 : 12, -6, "b", str, left ? "end" : "start"); };
      if (key === "para" && L.s) h += slant([0, 0], [k, up], L.s, true);
      else if (L.s) h += slant([b, 0], apex, L.s, false);
      if (key === "iso" || key === "equi") {
        const tick = (p, q) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], n = Math.hypot(q[0] - p[0], q[1] - p[1]) * P.s, u = [(q[1] - p[1]) / n * 7, -(q[0] - p[0]) / n * 7]; return `M${P.pt([m[0] + u[0], m[1] + u[1]])}L${P.pt([m[0] - u[0], m[1] - u[1]])}`; };
        h += P.path(tick([0, 0], apex) + tick([b, 0], apex) + (key === "equi" ? tick([0, 0], [b * .5, 0]) : ""), "tick");
      }
    }
    h += base || P.line([0, 0], [b, 0], "a");
    if (key === "trap") h += P.line(apex, [k + d.a, up], "b") + P.text([k + d.a / 2, up], 0, -20, "b", L.a);
    h += upright ? P.line([k, 0], apex, "r") : P.path(`M${P.pt(foot)}L${P.pt(apex)}`, "up r");
    h += P.right(foot, k > 0 && k >= b ? -1 : 1, Math.min(up, 2));
    const green = key === "right" ? L.a : L.h, left = upright || k < 0 || (isTri(key) && k > b / 2 && k <= b);
    return h + P.text([k, up / 2], left ? -12 : 12, isTri(key) && !upright && !outside ? up * P.s * .16 : 0, "r", green, left ? "end" : "start") + P.text([b / 2 + shift, 0], 0, 22, "a", blue);
  }
  function outline(P, key, d) {
    if (key === "circle") return P.wedge([0, 0], d.r, 0, TAU);
    if (key === "semi") return P.wedge([0, 0], d.r, 0, Math.PI);
    if (key === "sector") return P.wedge([0, 0], d.r, 0, d.q * RAD);
    return P.poly(M.corners(key, d));
  }
  // The corners the student can drag: where they are, and which measurements go with left-right (x) and up-down (y).
  function grips(key, d) {
    const T = isTri(key) ? M.triangleOf(key, d) : d;
    switch (key) {
      case "rect": return [{ at: [d.l, d.w], x: "l", y: "w" }];
      case "square": return [{ at: [d.s, d.s], x: "s", y: "s" }];
      case "para": return [{ at: [d.k, d.h], x: "k", y: "h" }, { at: [d.b, 0], x: "b" }];
      case "tri": return [{ at: [d.k, d.h], x: "k", y: "h" }, { at: [d.b, 0], x: "b" }];
      case "right": return [{ at: [0, d.a], y: "a" }, { at: [d.b, 0], x: "b" }];
      case "iso": return [{ at: [T.k, T.h], y: "h" }, { at: [d.b, 0], x: "b" }];
      case "equi": return [{ at: [d.a, 0], x: "a" }];
      case "trap": return [{ at: [d.k, d.h], x: "k", y: "h" }, { at: [d.k + d.a, d.h], x: "a" }, { at: [d.b, 0], x: "b" }];
      case "sector": return [{ at: [d.r, 0], x: "r" }, { at: [d.r * Math.cos(d.q * RAD), d.r * Math.sin(d.q * RAD)], turn: "q" }];
      default: return [{ at: [d.r, 0], x: "r" }];
    }
  }

  window.AreaStage = class {
    constructor(box, { change, words, land = () => {} }) {
      Object.assign(this, { box, change, words, land, step: 0, p: 0, n: 16 });
      box.innerHTML = '<svg role="group"><g class="art"></g></svg>';
      this.svg = box.firstChild;
      this.art = this.svg.firstChild;
      this.grips = [0, 1, 2].map((i) => this.grip(i));
      new ResizeObserver(() => { if (box.clientWidth !== this.wide) requestAnimationFrame(() => this.draw(true)); }).observe(box);
    }
    set(key, d, n) {
      const other = key !== this.key;
      Object.assign(this, { key, d, n });
      if (other) { cancelAnimationFrame(this.frame); this.step = this.p = 0; }
      this.draw(other);
    }

    /* Plays to a step and gives back how long that takes. */
    show(step, jump = false) {
      cancelAnimationFrame(this.frame);
      this.step = step;
      const from = this.p, way = step - from;
      if (jump || calm.matches || document.hidden || !this.wide || !way) { this.p = step; this.paint(); return 0; }
      const time = Math.abs(way) * (way < 0 ? 500 : this.key === "circle" ? [0, 900, 2600, 1700][step] : this.key === "rect" || this.key === "square" ? 1500 : step === 2 && M.last(this.key, this.d) === 3 ? 2600 : 1700), begin = performance.now();
      const go = (now) => {
        const q = clamp((now - begin) / time), was = this.count;
        this.p = q === 1 ? step : from + way * q;
        this.paint();
        if (way > 0 && this.count > was) this.land(this.count);
        if (q < 1) this.frame = requestAnimationFrame(go);
      };
      this.frame = requestAnimationFrame(go);
      return time;
    }

    grip(i) {
      const g = document.createElementNS(NS, "g");
      g.setAttribute("tabindex", 0);
      g.setAttribute("role", "slider");
      g.innerHTML = '<circle r="24" fill="transparent"/><circle class="ring" r="19"/><circle class="knob" r="12"/><path class="ew" d="M-3 -4L-7 0L-3 4M3 -4L7 0L3 4"/><path class="ns" d="M-4 -3L0 -7L4 -3M-4 3L0 7L4 3"/>';
      this.svg.append(g);
      const send = (next) => { const d = M.tidy(this.key, { ...this.d, ...next }); if (JSON.stringify(d) !== JSON.stringify(this.d)) this.change(d); };
      let start;
      g.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });      // touch-action has no effect on a <g>, so without this the page scrolls instead
      g.addEventListener("pointerdown", (e) => {
        if (e.button || this.held !== undefined) return;
        g.setPointerCapture(e.pointerId);
        this.held = i;
        start = { x: e.clientX, y: e.clientY, d: this.d, s: this.view.s };
      });
      g.addEventListener("pointermove", (e) => {
        if (this.held !== i) return;
        const { x, y, turn } = grips(this.key, this.d)[i], dx = (e.clientX - start.x) / start.s, dy = (start.y - e.clientY) / start.s, next = {};
        if (turn) {
          const r = this.svg.getBoundingClientRect(), a = Math.atan2(r.top + this.view.y - e.clientY, e.clientX - r.left - this.view.x) / RAD, q = Math.round((a + 360) % 360 / 15) * 15;
          if (Math.abs(q - this.d.q) < 180) next.q = q;          // don't jump from almost 0° to almost 360°
        } else if (x && x === y) next[x] = Math.round(start.d[x] + (dx + dy) / 2);
        else { if (x) next[x] = Math.round(start.d[x] + dx); if (y) next[y] = Math.round(start.d[y] + dy); }
        send(next);
      });
      for (const end of ["pointerup", "pointercancel", "lostpointercapture"]) g.addEventListener(end, () => { if (this.held === i) { this.held = undefined; this.draw(); } });
      g.addEventListener("keydown", (e) => {
        const move = { ArrowRight: ["x", 1], ArrowLeft: ["x", -1], ArrowUp: ["y", 1], ArrowDown: ["y", -1] }[e.key];
        if (!move || e.ctrlKey || e.metaKey || e.altKey) return;
        e.preventDefault();
        const at = grips(this.key, this.d)[i], name = at.turn ?? at[move[0]] ?? at.x ?? at.y;
        send({ [name]: this.d[name] + move[1] * (name === "q" ? 15 : 1) });
      });
      return g;
    }

    /* The view that fits every step of the animation, so the picture doesn't change size in the middle. */
    fit() {
      const { box: [l, b, r, t], tall } = M.room(this.key, this.d), W = this.wide, H = this.tall, round = ["circle", "semi", "sector"].includes(this.key);
      const names = ["rect", "square", "right"].includes(this.key) || this.d.k < 0 || this.d.k > this.d.b;       // a name beside the shape
      const side = this.key === "sector" ? 78 : round ? 26 : names ? 72 : 56, top = this.key === "circle" ? 32 : round ? 18 : 36, low = this.key === "circle" ? 32 : round ? 18 : 38;
      const s = Math.min((W - 2 * side) / (r - l), (H - top - low) / (t - b), tall ? (H - 12) / tall : 999, W / 8);
      return { s, x: W / 2 - (l + r) / 2 * s, y: top + (H - top - low) / 2 + (t + b) / 2 * s };
    }
    draw(jump = false) {
      const W = this.box.clientWidth;
      if (!W || !this.key) return;
      this.wide = W;
      this.tall = Math.round(clamp(W * .72, 260, 360));
      this.svg.setAttribute("viewBox", `0 0 ${W} ${this.tall}`);
      this.svg.setAttribute("height", this.tall);
      const want = this.fit(), old = this.view, held = this.held !== undefined;
      const goal = held && old && want.s >= old.s ? this.goal || old : want;      // while a finger holds a handle, the picture stays still if it can
      this.goal = goal;
      cancelAnimationFrame(this.zoom);
      if (jump || !old || calm.matches || document.hidden) this.view = goal;
      else if (goal !== old) {
        const begin = performance.now(), go = (now) => {
          const q = clamp((now - begin) / 260), e = 1 - (1 - q) ** 3;
          this.view = q === 1 ? goal : { s: old.s + (goal.s - old.s) * e, x: old.x + (goal.x - old.x) * e, y: old.y + (goal.y - old.y) * e };
          this.paint();
          if (q < 1) this.zoom = requestAnimationFrame(go);
        };
        this.zoom = requestAnimationFrame(go);
      }
      this.paint();
    }

    grid(P, fade = 1) {
      const { s } = P, { x, y } = this.view;
      let d = "";
      for (let i = x % s; i < this.wide; i += s) d += `M${i.toFixed(1)} 0V${this.tall}`;
      for (let i = y % s; i < this.tall; i += s) d += `M0 ${i.toFixed(1)}H${this.wide}`;
      return P.path(d, "grid", `style="opacity:${fade}"`);
    }
    paint() {
      const { key, d, p } = this, P = pen(this.view), L = this.words(), last = M.last(key, d), i = Math.min(Math.floor(p), last), e = ease(p - i), at = (k) => i > k ? 1 : i === k ? e : 0;
      const face = outline(P, key, d), moved = p > 0;
      // Triangle and trapezoid, from step 1 to 2: first the cut, then the extra piece goes over the top to the other side.
      const box = last === 3 && key !== "circle" && p > 1, knife = box ? clamp((p - 1) * 4) : 0, go = box ? ease(clamp((p - 1.25) / .75)) : 0, B = box ? M.boxed(key, d) : null;
      let h = "", base = "";
      this.count = 0;
      if (key === "rect" || key === "square") {
        // One square at a time in the bottom row, then copies of that row slide up.
        const [l, w] = key === "rect" ? [d.l, d.w] : [d.s, d.s], full = clamp(p) * l;
        h += P.path(face, moved ? "bare" : "skin");
        for (let k = 0; k < l && k < full; k += 1) { const q = Math.min(1, full - k), m = (1 - q) / 2; h += P.path(P.poly([[k + m, m], [k + 1 - m, m], [k + 1 - m, 1 - m], [k + m, 1 - m]]), "unit"); }
        const up = clamp(p - 1) * (w - 1);
        let rows = "";
        for (let j = Math.ceil(up); j >= 1; j -= 1) { const y = j <= up ? j : j - 1 + ease(up - j + 1); rows += Array.from({ length: l }, (_, k) => P.path(P.poly([[k, y], [k + 1, y], [k + 1, y + 1], [k, y + 1]]), "unit")).join(""); }
        h = h + rows + this.grid(P) + P.path(face, "edge");
        this.count = Math.floor(full) + Math.floor(up + 1e-9) * (up > 0 ? 1 : 0);
      } else if (key === "para") {
        const [body, bit] = M.cutAndSlide(d, i >= 1 ? i + e : 0);
        if (p < 1) h += P.path(face, "skin") + P.path(face, "edge");
        else h += (p < 2 || p === 2 ? P.path(face, "home") : "") + P.path(P.poly(body), "skin") + P.path(P.poly(body), "edge") + P.path(P.poly(bit), "copy") + P.path(P.poly(bit), "copyedge");
        h += this.grid(P);
        if (p > 1) base = [body, bit].map((l) => l[1][0] > l[0][0] ? P.line(l[0], l[1], "a") : "").join("");
        if (p > 0 && p <= 1) h += P.path(`M${P.pt([d.k, 0])}L${P.pt([d.k, d.h * at(0)])}`, "knife");
      } else if (isTri(key) || key === "trap") {
        const ghost = 1 - .75 * at(last - 1), faded = (s) => `<g style="opacity:${ghost}">${s}</g>`;
        if (!box) {
          const copy = P.poly(M.turnedCopy(key, d, i >= 1 ? 1 : e));
          h += P.path(face, "skin") + (moved ? faded(P.path(copy, "copy") + P.path(copy, "copyedge")) : "") + this.grid(P) + P.path(face, "edge");
        } else {
          const top = M.corners(key, d).at(-1)[1], room = Math.min(top * 1.1, Math.max(0, P.Y([0, top]) - 8) / P.s);      // how high a piece can go
          const ways = [...new Set(B.pieces.map((c) => c.by).filter(Boolean))], turn = (by) => ease(clamp((p - 1.25) / .75 * ways.length - ways.indexOf(by)));      // one side after the other
          const pieces = B.pieces.map((c) => { const q = c.by ? turn(c.by) : 0; return { ...c, now: c.pts.map(([x, y]) => [x + c.by * q, y + room * Math.sin(Math.PI * q)]) }; }), stay = pieces.filter((c) => !c.by), move = pieces.filter((c) => c.by);
          const skins = (l) => faded(l.filter((c) => c.copy).map((c) => P.path(P.poly(c.now), "copy") + P.path(P.poly(c.now), "copyedge")).join("")) + l.filter((c) => !c.copy).map((c) => P.path(P.poly(c.now), "skin") + P.path(P.poly(c.now), "edge")).join("");
          if (go) h += move.map((c) => P.path(P.poly(c.pts), "home")).join("") + skins(stay) + skins(move) + this.grid(P);
          else h += P.path(face, "skin") + faded(P.path(P.poly(M.turnedCopy(key, d, 1)), "copy") + P.path(P.poly(M.turnedCopy(key, d, 1)), "copyedge")) + this.grid(P) + P.path(face, "edge");
          for (const by of go ? [] : ways) {
            const pts = move.filter((c) => c.by === by).flatMap((c) => c.pts), x = (by > 0 ? Math.max : Math.min)(...pts.map((q) => q[0])), high = Math.max(...pts.filter((q) => q[0] === x).map((q) => q[1]));
            h += P.path(`M${P.pt([x, 0])}L${P.pt([x, high * knife])}`, "knife");
          }
          // Each part of the base goes with its own piece.
          for (const c of go ? pieces.filter((c) => !c.copy) : []) { const xs = c.pts.flatMap((q, n) => q[1] ? [] : [c.now[n]]).sort((q, r) => q[0] - r[0]); if (xs.length > 1) base += P.line(xs[0], xs.at(-1), "a"); }
          if (p >= 2) h += P.path(P.poly([[B.from, 0], [B.from + B.base, 0], [B.from + B.base, top], [B.from, top]]), "aim");
        }
      } else if (key === "circle") {
        h += p < 1 ? P.path(face, "skin") + this.grid(P, 1 - at(0)) + P.path(face, "edge") : "";
        if (p > 0 && p < 1) h += P.path(M.slices(d.r, this.n, 0).map((c) => `M${P.pt([0, 0])}L${P.pt(P.on([0, 0], d.r * at(0), c.turn - c.half))}`).join(""), "cut");
        if (p >= 1) h += M.slices(d.r, this.n, i + e).map((c, k) => P.path(P.wedge(c.tip, d.r, c.turn - c.half, c.turn + c.half), `${c.top ? "copy" : "skin"} slice${k % 4 > 1 ? " deep" : ""}`)).join("");
      } else if (key === "semi") {
        const a = Math.PI * at(0), copy = P.wedge([0, 0], d.r, a, a + Math.PI);
        h += P.path(face, "skin") + (moved ? `<g style="opacity:${1 - .75 * at(1)}">${P.path(copy, "copy")}${P.path(copy, "copyedge")}</g>` : "") + this.grid(P) + P.path(face, "edge");
      } else {
        const a = d.q * RAD, rest = moved ? P.wedge([0, 0], d.r, a, a + (TAU - a) * at(0)) : "";
        h += P.path(face, "skin") + (moved ? `<g style="opacity:${1 - .6 * at(1)}">${P.path(rest, "copy")}${P.path(rest, "copyedge")}</g>` : "") + this.grid(P);
        if (at(1) && 360 % d.q === 0) h += `<g style="opacity:${at(1)}">${P.path(Array.from({ length: 360 / d.q }, (_, k) => `M${P.pt([0, 0])}L${P.pt(P.on([0, 0], d.r, a * k))}`).join(""), "cut")}</g>`;
        h += P.path(face, "edge");
      }

      // Names. They step aside while pieces are moving across them.
      if (key === "circle" && p >= 1) {
        const r = d.r, H = r * Math.cos(Math.PI / this.n), half = Math.PI * r / 2;
        if (p === 1) h += P.line([0, 0], [r, 0], "r") + P.dot([0, 0]) + P.text([r / 2, 0], 0, -18, "r", L.r);
        if (p === 2) h += P.text([0, -1.12 * r], 0, 18, "a", "πr") + P.text([0, 1.12 * r], 0, -16, "a", "πr");
        if (p === 3) h += P.path(P.poly([[-half, -r / 2], [half, -r / 2], [half, r / 2], [-half, r / 2]]), "aim") + P.line([-half, -r / 2], [half, -r / 2], "a") + P.line([half, -r / 2], [half, r / 2], "r") + P.text([0, -H / 2], 0, 26, "a", "πr") + P.text([half, 0], 12, 0, "r", "r", "start");
      } else h += marks(P, key, d, key === "trap" && go ? { ...L, b: "" } : L, { shift: key === "para" ? d.k * at(1) : box && isTri(key) ? B.from * go : 0, quiet: moved, base, box: go > 0 });
      if (key === "trap" && p >= 1) {
        h += P.line([d.b, 0], [d.b + d.a, 0], "b") + (go ? "" : P.text([d.b + d.a / 2, 0], 0, 22, "b", L.a));
        if (p >= 2 && last === 3) h += P.line([d.k + d.a, d.h], [d.k + d.a + d.b, d.h], "a") + P.text([d.k + d.a + d.b / 2, d.h], 0, -20, "a", L.b) + P.text([d.k + (d.a + d.b) / 2, 0], 0, 22, "sum", L.sum);
      }
      this.art.innerHTML = h;

      this.svg.setAttribute("aria-label", L.stage);
      const list = grips(key, d);
      this.grips.forEach((g, k) => {
        const q = list[k], off = !q || moved;
        g.style.display = off ? "none" : "";
        if (off) return;
        const name = q.turn ?? q.y ?? q.x, [lo, hi] = M.limits(key, d, name);
        g.setAttribute("class", `grip ${q.turn ? "b" : name === "h" || name === "r" || name === "w" || name === "a" && key === "right" ? "r" : name === "a" && key === "trap" ? "b" : "a"} ${q.x || q.turn ? "" : "no-ew"} ${q.y ? "" : "no-ns"}`);
        g.setAttribute("transform", `translate(${P.pt(q.at)})`);
        for (const [n, v] of Object.entries({ "aria-label": L.grip(q), "aria-valuemin": lo, "aria-valuemax": hi, "aria-valuenow": d[name], "aria-valuetext": [q.x, q.y, q.turn].filter((x, n, l) => x && x !== "k" && l.indexOf(x) === n).map((x) => `${x === "q" ? "θ" : x} = ${d[x]}${x === "q" ? "°" : ""}`).join(", ") })) g.setAttribute(n, v);
      });
    }
  };

  /* A still picture. Very long, thin shapes are drawn wider so the names fit. */
  window.areaFigure = (key, dims, L, alt = "") => {
    const W = 340, H = 214, keep = (a, b) => { const k = clamp(b / a, .42, 1.3); return [1, k]; };
    let d = { ...dims };
    if (key === "rect") { const [l, w] = keep(d.l, d.w); d = { l, w }; }
    else if (key === "para") { const [b, h] = keep(d.b, d.h); d = { b, h, k: d.k ? clamp(d.k / dims.b, .2, .8) : .3 }; }
    else if (key === "tri") { const [b, h] = keep(d.b, d.h); d = { b, h, k: d.k === undefined ? .35 : clamp(d.k / dims.b, .2, .8) }; }
    else if (key === "iso") { const [b, h] = keep(d.b, d.h); d = { b, h }; }
    else if (key === "right") { const [b, a] = keep(d.b, d.a); d = { a, b }; }
    else if (key === "trap") { const m = Math.max(d.a, d.b), [, h] = keep(m, d.h); d = { a: clamp(d.a / m, .3, 1), b: clamp(d.b / m, .3, 1), h, k: d.a < d.b ? Math.min(.15, (1 - clamp(d.a / m, .3, 1)) / 2) : 0 }; }
    else d = { ...d, ...(d.a ? { a: 1 } : d.s ? { s: 1 } : { r: 1 }) };
    const q = d.q * RAD, pts = key === "circle" ? [[-1, -1], [1, 1]] : key === "semi" ? [[-1, 0], [1, 1]] : key === "sector" ? [[0, 0], [1, 0], [Math.cos(q), Math.sin(q)], ...[90, 180, 270].filter((a) => a < d.q).map((a) => [Math.round(Math.cos(a * RAD)), Math.round(Math.sin(a * RAD))])] : M.corners(key, d);
    const xs = pts.map((c) => c[0]), ys = pts.map((c) => c[1]), l = Math.min(...xs), r = Math.max(...xs), b = Math.min(...ys), t = Math.max(...ys);
    const side = key === "circle" ? 10 : Math.max(84, ...Object.values(L).map((x) => x.length * 10.4 + 16)), s = Math.min((W - 2 * side) / (r - l), (H - 74) / (t - b), key === "circle" ? 86 : 999), P = pen({ s, x: W / 2 - (l + r) / 2 * s, y: 34 + (H - 74) / 2 + (t + b) / 2 * s });
    return `<svg class="fig" viewBox="0 0 ${W} ${H}" role="img" aria-label="${alt}">${P.path(outline(P, key, d), "skin")}${P.path(outline(P, key, d), "edge")}${marks(P, key, d, L)}</svg>`;
  };

  /* Small pictures for the picker and the Vocabulary cards */
  const PIC = {
    rect: "M5 14H43V34H5Z", square: "M10 10H38V38H10Z", para: "M15 13H44L33 35H4Z", tri: "M16 9L43 37H5Z", right: "M9 9V37H41Z", iso: "M24 8L39 38H9Z", equi: "M24 9L41 38H7Z", trap: "M15 13H32L43 35H5Z",
    circle: "M24 7A17 17 0 1 0 24 41A17 17 0 1 0 24 7Z", semi: "M5 33A19 19 0 0 1 43 33Z", sector: "M10 38V8A30 30 0 0 1 40 38Z",
  };
  window.areaIcon = (key) => `<svg class="pic" viewBox="0 0 48 48" aria-hidden="true"><path d="${PIC[key]}"/></svg>`;
  window.areaCard = (key) => {
    const svg = (s) => `<svg class="card-pic" viewBox="0 0 120 76" aria-hidden="true">${s}</svg>`, p = (d, c) => `<path class="${c}" d="${d}"/>`, disc = "M60 6A32 32 0 1 0 60 70A32 32 0 1 0 60 6Z", mark = "M47 60v-9h-9";
    const grid = (x, y, w, h, s) => { let d = ""; for (let i = 1; i < w; i += 1) d += `M${x + i * s} ${y}v${h * s}`; for (let i = 1; i < h; i += 1) d += `M${x} ${y + i * s}h${w * s}`; return p(d, "thin"); };
    const slope = "M38 12H102L82 60H18Z", c = '<circle class="dot" cx="60" cy="38" r="3.5"/>';
    return svg({
      vArea: () => p("M24 11H96V65H24Z", "skin") + grid(24, 11, 4, 3, 18) + p("M24 11H96V65H24Z", "edge"),
      vUnit: () => p("M42 16H78V52H42Z", "skin") + p("M42 16H78V52H42Z", "edge") + '<text class="d" x="60" y="67">1</text><text class="d" x="89" y="35">1</text>',
      vBase: () => p("M50 10L98 60H22Z", "skin") + p("M50 10L98 60H22Z", "edge") + p("M22 60H98", "line a"),
      vHeight: () => p(slope, "skin") + p(slope, "edge") + p("M38 12V60", "line r") + p(mark, "right"),
      vPerp: () => p("M20 60H100", "line a") + p("M60 8V60", "line r") + p("M60 48h12v12", "right"),
      vParal: () => p("M16 24H104M16 54H104", "line a"),
      vRadius: () => p(disc, "skin") + p(disc, "edge") + p("M60 38H92", "line r") + c,
      vDiam: () => p(disc, "skin") + p(disc, "edge") + p("M28 38H92", "line r") + c,
      vPi: () => '<text class="d big-pi" x="60" y="37">π ≈ 3.14</text>',
    }[key]?.() ?? `<svg x="26" y="4" width="68" height="68" viewBox="0 0 48 48">${p(PIC[key], "skin")}${p(PIC[key], "edge")}${key === "right" ? p("M9 31h6v6", "right") : key === "iso" ? p("M13 21l7 4M35 21l-7 4", "tick") : key === "equi" ? p("M12 22l7 4M36 22l-7 4M24 34v8", "tick") : ""}</svg>`);
  };
})();
