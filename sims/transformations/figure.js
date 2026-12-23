/* The coordinate plane with the shape that moves, and the small pictures for the buttons and the vocabulary.
   Dashed = where the shape starts (pre-image). Purple = where it lands (image). Orange = arrow, center or mirror line. */
(() => {
const M = window.MoveMath, SIZE = 588, H = SIZE / 2, EDGE = 6;          // EDGE: corners and the center can be dragged this far from 0
let U = 40;                                                             // how many units of the picture one square is wide. Each plane sets it before drawing.
const z = () => 40 / U;                                                 // keeps labels and small marks the same size when the grid zooms out
const sx = (x) => +(H + x * U).toFixed(2), sy = (y) => +(H - y * U).toFixed(2), at = ([x, y]) => `${sx(x)} ${sy(y)}`;
const calm = matchMedia("(prefers-reduced-motion:reduce)");
const ease = (t) => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
const num = (n) => String(n).replace("-", "−");
const pt = ([x, y]) => `(${num(x)}, ${num(y)})`;
// An arrow head at (x, y) in picture units. deg: which way it points, 0 = right, clockwise.
const head = (x, y, deg, c = "or", s = 1) => `<path class="hd ${c}" d="M0 0L${-17 * s} ${-9 * s}V${9 * s}Z" transform="translate(${x} ${y}) rotate(${deg})"/>`;
const line = (p, q, c) => `<path class="${c}" d="M${at(p)}L${at(q)}"/>`;

function backdrop(R) {
  const n = Math.floor(R), f = R + .2, step = n > 7 ? 5 : 2;
  let s = "";
  for (let i = -n; i <= n; i += 1) s += `<path class="gr" d="M${sx(i)} ${sy(-f)}V${sy(f)}M${sx(-f)} ${sy(i)}H${sx(f)}"/>`;
  s += `<path class="ax" d="M${sx(-f)} ${H}H${sx(f)}M${H} ${sy(-f)}V${sy(f)}"/>`;
  for (let i = step; i < R - .5 * z(); i += step) for (const k of [-i, i]) s += `<text class="n" x="${sx(k)}" y="${H + 19}">${num(k)}</text><text class="n" x="${H - 14}" y="${sy(k) + 6}">${num(k)}</text>`;
  return s + `<text class="axn x" x="${SIZE - 16}" y="${H + 26}">x</text><text class="axn y" x="${H + 16}" y="24">y</text>`;
}

class Plane {
  constructor(el, o = {}) {
    this.o = { names: ["A", "B", "C"], ...o };
    this.e = 1;
    el.innerHTML = `<svg class="plane" viewBox="0 0 ${SIZE} ${SIZE}" role="${o.drag ? "group" : "img"}"><g></g><g></g><g></g><g class="im"></g><g></g><g class="tags"></g></svg>`;
    this.svg = el.firstChild;
    [this.grid, this.help, this.pre, this.img, this.dots, this.tags] = this.svg.children;
    this.view(M.MAX);
    if (o.drag) this.draggable();
  }
  /* pts: the start. m: the move. bare: hide the arrow, center or mirror line. alone: hide the image.
     ready: the move has not started, so there is no image yet. Only the setup shows. */
  set(o) { this.stop(); Object.assign(this.o, o); this.e = 1; this.draw(); }
  // The grid goes from -R to R.
  view(R) { this.R = R; this.U = U = H / (R + .35); this.grid.innerHTML = backdrop(R); }
  // Zooms until the whole move fits.
  zoom(done) {
    const from = this.R, to = this.o.drag ? M.reach(this.o.m, this.o.pts, this.o.ready) : from;
    if (from === to) { this.draw(); done?.(); return; }
    this.run(380, (e) => { this.view(from + (to - from) * e); this.draw(); }, done);
  }
  // Moves the same path and dots instead of drawing new ones: a finger would lose its grip on a shape that is replaced.
  shape(g, pts, c) {
    const many = pts.length > 1;
    if (g.childElementCount !== pts.length + many) g.innerHTML = (many ? `<path class="${c}"/>` : "") + pts.map(() => `<circle class="${c} v" r="${many ? 5 : 8}"/>`).join("");
    if (many) g.firstChild.setAttribute("d", `M${pts.map(at).join("L")}Z`);
    pts.forEach((p, i) => { const o = g.children[i + many]; o.setAttribute("cx", sx(p[0])); o.setAttribute("cy", sy(p[1])); });
  }
  names(pts, c, prime) {
    const mx = pts.reduce((s, p) => s + p[0], 0) / pts.length, my = pts.reduce((s, p) => s + p[1], 0) / pts.length;
    return pts.map((p, i) => {
      let dx = p[0] - mx, dy = p[1] - my;
      const l = Math.hypot(dx, dy) || 1;
      if (pts.length === 1) { dx = .5; dy = .55; }
      return `<text class="nm ${c}" x="${sx(p[0] + dx / l * (pts.length > 1 ? this.o.drag ? .72 : .6 : 1) * z())}" y="${sy(p[1] + dy / l * (pts.length > 1 ? this.o.drag ? .68 : .55 : 1) * z()) + 9}">${this.o.names[i]}${prime}</text>`;
    }).join("");
  }
  draw() {
    U = this.U;
    const { pts, m, bare, alone, ready } = this.o, e = this.e, hide = alone || ready;
    const now = pts.map((p) => M.along(m, p, e)), end = pts.map((p) => M.apply(m, p));
    this.shape(this.pre, pts, "pre");
    if (hide) this.img.innerHTML = ""; else this.shape(this.img, now, "img");
    this.top = "";                                              // the angle, drawn over the image
    this.help.innerHTML = bare || alone ? "" : ready ? this.setup(pts, m) : this.helpers(pts, now, m, e);
    this.tags.innerHTML = this.top + this.names(pts, "old", "") + (hide ? "" : this.names(now, "new", "′"));
    this.svg.setAttribute("aria-label", `${pts.map((p, i) => `${this.o.names[i]} ${pt(p)}`).join(", ")}${hide ? "" : ` → ${end.map((p, i) => `${this.o.names[i]}′ ${pt(p)}`).join(", ")}`}`);
    if (!this.o.drag) return;
    const on = m.k === "t" && !ready;
    this.img.classList.toggle("grab", on);
    if (on) { this.img.setAttribute("tabindex", 0); this.img.setAttribute("role", "slider"); this.img.setAttribute("aria-valuenow", m.a); this.img.setAttribute("aria-valuetext", `${num(m.a)}, ${num(m.b)}`); this.img.setAttribute("aria-label", this.o.dragName || ""); }
    else ["tabindex", "role", "aria-valuenow", "aria-valuetext", "aria-label"].forEach((x) => this.img.removeAttribute(x));
    // The dots to drag: A, B, C and the center.
    this.spots().forEach((p, i) => {
      const d = this.dots.children[i];
      d.toggleAttribute("hidden", !p);
      d.classList.toggle("at", !!p && m.k === "r" && String(p) === String(m.c || [0, 0]));
      if (!p) return;
      d.setAttribute("transform", `translate(${sx(p[0])} ${sy(p[1])})`);
      d.setAttribute("aria-label", this.o.dotNames?.[i] || "");
      d.setAttribute("aria-valuenow", p[0]);
      d.setAttribute("aria-valuetext", pt(p));
    });
  }
  // The center has its own dot only when it is not one of the corners.
  spots() { const { pts, m } = this.o, c = m.c || [0, 0]; return [...pts, m.k === "r" && !pts.some((p) => String(p) === String(c)) ? c : null]; }
  // Before the start: the arrow, the center or the mirror line.
  setup(pts, m) {
    if (m.k === "t") return this.helpers(pts.slice(0, 1), [M.apply(m, pts[0])], m, 1);
    if (m.k === "f") return this.mirror(m);
    const c = m.c || [0, 0];
    return pts.map((p) => line(c, p, "ray")).join("") + this.center(c);
  }
  center(c) { return `<circle class="halo2" cx="${sx(c[0])}" cy="${sy(c[1])}" r="19"/><circle class="ctr" cx="${sx(c[0])}" cy="${sy(c[1])}" r="9"/>`; }
  mirror(m) {
    const f = this.R + .2, ends = { x: [[-f, 0], [f, 0]], y: [[0, -f], [0, f]], d: [[-f, -f], [f, f]] }[m.line], k = this.R - .45 * z();
    return line(...ends, "mir") + (m.line === "d" ? `<text class="leglab o" x="${sx(k - z())}" y="${sy(k)}">y = x</text>` : "");
  }
  helpers(pts, now, m, e) {
    if (m.k === "t") {
      // One big arrow, split into its right/left part (blue) and its up/down part (green).
      const p = pts[0], q = now[0], k = [q[0], p[1]], dx = q[0] - p[0], dy = q[1] - p[1];
      if (Math.hypot(dx, dy) < .2) return "";
      const w = Math.atan2(-dy, dx) * 180 / Math.PI, back = [q[0] - dx / Math.hypot(dx, dy) * .3 * z(), q[1] - dy / Math.hypot(dx, dy) * .3 * z()];
      let s = pts.slice(1).map((r, i) => line(r, now[i + 1], "thin")).join("");
      if (dx && dy) s += line(p, k, "leg x") + line(k, q, "leg y");
      s += line(p, back, "arr") + head(sx(q[0]), sy(q[1]), w, "or", 1.25);
      if (e === 1) {
        const sign = (n) => (n > 0 ? "+" : "") + num(n);
        if (dx) s += `<text class="leglab x" x="${sx(p[0] + dx / 2)}" y="${sy(p[1]) + (dy > 0 || !dy ? 27 : -12)}">${sign(dx)}</text>`;
        if (dy) s += `<text class="leglab y" x="${sx(q[0]) + (dx > 0 || !dx ? 24 : -24)}" y="${sy(p[1] + dy / 2) + 8}">${sign(dy)}</text>`;
      }
      return s;
    }
    if (m.k === "r") {
      const [h, k] = m.c || [0, 0], on = (r, w) => [h + r * Math.cos(w), k + r * Math.sin(w)];
      const way = m.cw ? -1 : 1, turn = m.deg * e * way, arc = (p, r, c) => {
        const w = Math.atan2(p[1] - k, p[0] - h), y = w + turn * Math.PI / 180;
        return [`<path class="${c}" d="M${at(on(r, w))}A${r * U} ${r * U} 0 ${Math.abs(turn) > 180 ? 1 : 0} ${m.cw ? 1 : 0} ${at(on(r, y))}"/>`, w];
      };
      const off = pts.map((p, i) => [p, now[i]]).filter(([p]) => p[0] !== h || p[1] !== k);          // a corner on the center does not move
      let s = off.map(([p]) => {
        const r = Math.hypot(p[0] - h, p[1] - k), [d, w] = arc(p, r, "arc");
        if (e < 1) return d;
        const mid = w + way * m.deg / 2 * Math.PI / 180, q = on(r, mid);          // an arrow head halfway shows the direction
        return d + head(sx(q[0]), sy(q[1]), -(mid * 180 / Math.PI) - way * 90);
      }).join("");
      const [p, q] = off[0], [d, w] = arc(p, 1.05 * z(), "arr"), mid = w + turn / 2 * Math.PI / 180, l = on(1.7 * z(), mid);
      s += line([h, k], p, "ray") + line([h, k], q, "ray");
      this.top = d;
      if (e === 1) this.top += `<text class="leglab o" x="${sx(l[0])}" y="${sy(l[1]) + 8}">${m.deg}°</text>`;
      return s + this.center([h, k]);
    }
    let s = this.mirror(m);
    s += pts.map((p, i) => {
      const q = M.apply(m, p), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
      if (!l) return "";                                          // a corner on the mirror line does not move
      let k = line(p, now[i], "seg");
      // The same little marks on both halves: the point and its image are equally far from the line.
      if (e === 1) for (const h of [.25, .75]) for (let j = 0; j <= i; j += 1) {
        const o = (j - i / 2) * .17 * z(), c = [p[0] + dx * h + ux * o, p[1] + dy * h + uy * o];
        k += line([c[0] - uy * .19 * z(), c[1] + ux * .19 * z()], [c[0] + uy * .19 * z(), c[1] - ux * .19 * z()], "tk");
      }
      return k;
    }).join("");
    return s;
  }
  stop() { cancelAnimationFrame(this.raf); this.raf = 0; }
  run(ms, step, done) {
    this.stop();
    if (calm.matches) { step(1); done?.(); return; }
    const t0 = performance.now(), go = (now) => {
      const t = Math.min(1, Math.max(0, (now - t0) / ms));
      step(ease(t));
      if (t < 1) this.raf = requestAnimationFrame(go); else { this.raf = 0; done?.(); }
    };
    step(0);
    this.raf = requestAnimationFrame(go);
  }
  // start: called when the shape begins to move, after any zoom.
  play({ start, done } = {}) {
    const { m } = this.o;
    this.stop();
    this.o.ready = false;
    this.e = 0;
    this.zoom(() => { start?.(); this.run(m.k === "r" ? 900 + m.deg * 6 : 1300, (e) => { this.e = e; this.draw(); }, done); });
  }
  // Drag a corner, the center, or the image of a slide. Fingers are not exact, so the nearest dot is taken.
  draggable() {
    this.dots.innerHTML = [0, 1, 2, 3].map((i) => `<g class="dot${i > 2 ? " mid" : ""}" tabindex="0" role="slider"><circle class="hit" r="34"/><circle class="knob" r="12"/></g>`).join("");
    const svg = this.svg, g = this.img;
    let hold = null;
    const spot = (e) => { const r = svg.getBoundingClientRect(), k = SIZE / r.width; return [((e.clientX - r.left) * k - H) / this.U, (H - (e.clientY - r.top) * k) / this.U]; };
    const find = (e) => {
      const q = spot(e), near = this.spots().map((p, i) => ({ i, p, d: p ? Math.hypot(p[0] - q[0], p[1] - q[1]) * this.U : 99 })).sort((a, b) => a.d - b.d)[0];
      if (near.d <= 34) return { i: near.i, dx: near.p[0] - q[0], dy: near.p[1] - q[1] };
      const { m, ready } = this.o;
      return m.k === "t" && !ready && g.contains(e.target) ? { i: -1, dx: m.a - q[0], dy: m.b - q[1] } : null;
    };
    const edge = (n) => Math.max(-EDGE, Math.min(EDGE, Math.round(n)));
    svg.addEventListener("pointerdown", (e) => {
      if (e.button || hold || !(hold = find(e))) return;
      e.preventDefault();
      hold.id = e.pointerId;
      (hold.i < 0 ? g : this.dots.children[hold.i]).focus({ preventScroll: true });
      svg.setPointerCapture(e.pointerId);
    });
    // Keeps the page from scrolling while a finger drags.
    svg.addEventListener("touchstart", (e) => { if (hold || find(e.changedTouches[0])) e.preventDefault(); }, { passive: false });
    svg.addEventListener("pointermove", (e) => {
      if (!hold || e.pointerId !== hold.id) return;
      const q = spot(e), x = q[0] + hold.dx, y = q[1] + hold.dy;
      if (hold.i < 0) this.o.drag(Math.round(x), Math.round(y)); else this.o.place(hold.i, [edge(x), edge(y)]);
    });
    for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) svg.addEventListener(n, (e) => { if (hold?.id !== e.pointerId) return; const { i } = hold; hold = null; if (i >= 0) this.o.drop(i); });
    svg.addEventListener("keydown", (e) => {
      const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key], { m } = this.o, i = [...this.dots.children].indexOf(e.target);
      if (!d || (i < 0 && e.target !== g)) return;
      e.preventDefault();
      if (i < 0) { this.o.drag(m.a + d[0], m.b + d[1]); return; }
      const p = this.spots()[i];
      // A corner skips a place where the three corners would be in one line.
      for (let n = 1; n < 3; n += 1) if (this.o.place(i, [edge(p[0] + d[0] * n), edge(p[1] + d[1] * n)])) break;
      this.o.drop(i);
    });
  }
}

/* ---------- Small pictures, 160 × 100 ---------- */
const tri = (c, pts, more = "") => `<path class="${c}" d="M${pts.map((p) => p.join(" ")).join("L")}Z"/>${more}`;
const txt = (x, y, s, c = "") => `<text class="${c}" x="${x}" y="${y}">${s}</text>`;
const L = (d, c) => `<path class="${c}" d="${d}"/>`;
const P1 = [[14, 90], [58, 90], [58, 66]], P2 = [[98, 44], [142, 44], [142, 20]];                      // slide
const R1 = [[90, 82], [136, 82], [136, 58]], R2 = [[74, 78], [74, 32], [50, 32]], C = [80, 88];          // turn about C
const F1 = [[14, 78], [64, 78], [64, 44]], F2 = [[146, 78], [96, 78], [96, 44]];                        // flip across x = 80
const dot = (x, y, r = 6) => `<circle class="ctr" cx="${x}" cy="${y}" r="${r}"/>`;
const abc = (p, q, c) => p.map(([x, y], i) => txt(x + q[i][0], y + q[i][1], "ABC"[i] + (c === "new" ? "′" : ""), c)).join("");
const slide = L("M66 64L88 50", "arr") + head(95, 45.5, -32, "or", .9);
const turn = L("M130 51.5A62 62 0 0 0 104 30.8", "arr") + head(96, 27.5, 200, "or", .9) + dot(...C);
const mirror = L("M80 6V96", "mir");
// A turning arrow. way: 1 = clockwise.
const spin = (way) => `<g transform="translate(80 50) scale(${way} 1)">${L("M-25 25A35 35 0 1 1 26 24", "arr")}${head(17, 32, 142, "or", 1.15)}</g><path class="hand" d="M80 50V30M80 50L94 57"/><circle class="tick" cx="80" cy="50" r="3"/>`;
const PICS = {
  t: tri("pre", P1) + tri("img", P2) + slide,
  r: tri("pre", R1) + tri("img", R2) + turn,
  f: mirror + tri("pre", F1) + tri("img", F2),
  pre: tri("pre hot", [[20, 78], [76, 78], [76, 44]], abc([[20, 78], [76, 78], [76, 44]], [[-10, 8], [10, 12], [6, -8]], "old")) + tri("img faint", [[104, 60], [146, 60], [146, 34]]),
  img: tri("pre faint", [[10, 84], [52, 84], [52, 58]]) + tri("img", [[76, 66], [132, 66], [132, 32]], abc([[76, 66], [132, 66], [132, 32]], [[-9, 10], [13, 14], [6, -7]], "new")),
  ctr: L("M80 88L136 82M80 88L74 32", "ray") + tri("pre faint", R1) + tri("img faint", R2) + `<circle class="halo2" cx="80" cy="88" r="11"/>` + dot(80, 88, 7),
  ang: L("M46 86H140M46 86V10", "ray") + L("M94 86A48 48 0 0 0 53 38.5", "arr") + head(46, 38, 180, "or", .9) + txt(104, 48, "90°", "big o") + dot(46, 86, 7),
  cw: spin(1),
  ccw: spin(-1),
  mir: tri("pre faint", F1) + tri("img faint", F2) + mirror,
  cong: tri("pre", [[12, 78], [68, 78], [68, 44]], L("M40 73v10M63 59h10M63 64h10M37 56l5 9M42 53l5 9M32 59l5 9", "tk")) + tri("img", [[92, 78], [148, 78], [148, 44]], L("M120 73v10M143 59h10M143 64h10M117 56l5 9M122 53l5 9M112 59l5 9", "tk")),
  rigid: tri("pre", [[10, 88], [46, 88], [46, 68]]) + tri("img", [[58, 62], [94, 62], [94, 42]]) + tri("img", [[134, 48], [134, 12], [114, 12]]) + L("M48 60L56 54M98 38L106 32", "arr"),
  co: L("M30 6V96M14 80H150", "ax") + L("M30 80H102", "leg x") + L("M102 80V32", "leg y") + `<circle class="img v" cx="102" cy="32" r="6"/>` + `<text x="124" y="24"><tspan>(</tspan><tspan class="x">3</tspan>, <tspan class="y">2</tspan>)</text>`,
  org: L("M80 6V94M20 50H140", "ax") + `<circle class="halo2" cx="80" cy="50" r="11"/>` + dot(80, 50, 7) + txt(112, 38, "(0, 0)"),
  pr: txt(38, 60, "A", "big old") + L("M62 50H92", "arr") + head(101, 50, 0, "or", .9) + txt(126, 60, "A′", "big new"),
  all: tri("pre", [[14, 88], [58, 88], [58, 64]]) + tri("img", [[136, 72], [136, 28], [112, 28]]) + L("M68 60Q80 40 96 41", "arr") + head(104, 41.5, 4, "or", .9),
};
const pic = (k) => `<svg class="pic" viewBox="0 0 160 100" aria-hidden="true" focusable="false">${PICS[k]}</svg>`;

Object.assign(window, { Plane, movePic: pic });
})();
