/* The coordinate plane with the shape that moves, and the small pictures for the buttons and the vocabulary.
   Dashed = where the shape starts (pre-image). Purple = where it lands (image). Orange = arrow, center or mirror line. */
(() => {
const M = window.MoveMath, U = 40, SIZE = 588, H = SIZE / 2;            // U: how many units of the picture one square is wide
const sx = (x) => +(H + x * U).toFixed(2), sy = (y) => +(H - y * U).toFixed(2), at = ([x, y]) => `${sx(x)} ${sy(y)}`;
const calm = matchMedia("(prefers-reduced-motion:reduce)");
const ease = (t) => t < .5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2;
const num = (n) => String(n).replace("-", "−");
const pt = ([x, y]) => `(${num(x)}, ${num(y)})`;
// An arrow head at (x, y) in picture units. deg: which way it points, 0 = right, clockwise.
const head = (x, y, deg, c = "or", s = 1) => `<path class="hd ${c}" d="M0 0L${-17 * s} ${-9 * s}V${9 * s}Z" transform="translate(${x} ${y}) rotate(${deg})"/>`;
const line = (p, q, c) => `<path class="${c}" d="M${at(p)}L${at(q)}"/>`;

function backdrop() {
  let s = "";
  for (let i = -M.MAX; i <= M.MAX; i += 1) s += `<path class="gr" d="M${sx(i)} ${sy(-7.2)}V${sy(7.2)}M${sx(-7.2)} ${sy(i)}H${sx(7.2)}"/>`;
  s += `<path class="ax" d="M${sx(-7.2)} ${H}H${sx(7.2)}M${H} ${sy(-7.2)}V${sy(7.2)}"/>`;
  for (let i = -6; i <= 6; i += 2) if (i) s += `<text class="n" x="${sx(i)}" y="${H + 19}">${num(i)}</text><text class="n" x="${H - 14}" y="${sy(i) + 6}">${num(i)}</text>`;
  return s + `<text class="axn x" x="${sx(6.95)}" y="${H + 26}">x</text><text class="axn y" x="${H + 16}" y="${sy(6.75)}">y</text>`;
}

class Plane {
  constructor(el, o = {}) {
    this.o = { names: ["A", "B", "C"], ...o };
    this.e = 1;
    el.innerHTML = `<svg class="plane" viewBox="0 0 ${SIZE} ${SIZE}" role="${o.drag ? "group" : "img"}"><g>${backdrop()}</g><g></g><g></g><g class="im"></g><g></g></svg>`;
    this.svg = el.firstChild;
    [, this.help, this.pre, this.img, this.tags] = this.svg.children;
    if (o.drag) this.draggable();
  }
  /* pts: the start. m: the move. bare: hide the arrow, center or mirror line. alone: hide the image. */
  set(o) { this.stop(); Object.assign(this.o, o); this.v = null; this.e = 1; this.draw(); }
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
      return `<text class="nm ${c}" x="${sx(p[0] + dx / l * (pts.length > 1 ? .6 : 1))}" y="${sy(p[1] + dy / l * (pts.length > 1 ? .55 : 1)) + 9}">${this.o.names[i]}${prime}</text>`;
    }).join("");
  }
  draw() {
    const { pts, m, bare, alone } = this.o, e = this.e, v = this.v || m;
    const now = pts.map((p) => M.along(v, p, e)), end = pts.map((p) => M.apply(m, p));
    this.shape(this.pre, pts, "pre");
    if (alone) this.img.innerHTML = ""; else this.shape(this.img, now, "img");
    this.tags.innerHTML = this.names(pts, "old", "") + (alone ? "" : this.names(now, "new", "′"));
    this.help.innerHTML = bare || alone ? "" : this.helpers(pts, now, v, e);
    this.svg.setAttribute("aria-label", `${pts.map((p, i) => `${this.o.names[i]} ${pt(p)}`).join(", ")}${alone ? "" : ` → ${end.map((p, i) => `${this.o.names[i]}′ ${pt(p)}`).join(", ")}`}`);
    if (this.o.drag) {
      const on = m.k === "t";
      this.img.classList.toggle("grab", on);
      if (on) { this.img.setAttribute("tabindex", 0); this.img.setAttribute("role", "slider"); this.img.setAttribute("aria-valuenow", m.a); this.img.setAttribute("aria-valuetext", `${num(m.a)}, ${num(m.b)}`); this.img.setAttribute("aria-label", this.o.dragName || ""); }
      else ["tabindex", "role", "aria-valuenow", "aria-valuetext", "aria-label"].forEach((x) => this.img.removeAttribute(x));
    }
  }
  helpers(pts, now, m, e) {
    if (m.k === "t") {
      // One big arrow, split into its right/left part (blue) and its up/down part (green).
      const p = pts[0], q = now[0], k = [q[0], p[1]], dx = q[0] - p[0], dy = q[1] - p[1];
      if (Math.hypot(dx, dy) < .2) return "";
      const w = Math.atan2(-dy, dx) * 180 / Math.PI, back = [q[0] - dx / Math.hypot(dx, dy) * .3, q[1] - dy / Math.hypot(dx, dy) * .3];
      let s = pts.slice(1).map((r, i) => line(r, now[i + 1], "thin")).join("");
      if (dx && dy) s += line(p, k, "leg x") + line(k, q, "leg y");
      s += line(p, back, "arr") + head(sx(q[0]), sy(q[1]), w, "or", 1.25);
      if (e === 1 && !this.v) {
        const sign = (n) => (n > 0 ? "+" : "") + num(n);
        if (dx) s += `<text class="leglab x" x="${sx(p[0] + dx / 2)}" y="${sy(p[1]) + (dy > 0 || !dy ? 27 : -12)}">${sign(dx)}</text>`;
        if (dy) s += `<text class="leglab y" x="${sx(q[0]) + (dx > 0 || !dx ? 24 : -24)}" y="${sy(p[1] + dy / 2) + 8}">${sign(dy)}</text>`;
      }
      return s;
    }
    if (m.k === "r") {
      const way = m.cw ? -1 : 1, turn = m.deg * e * way, arc = (p, r, c) => {
        const w = Math.atan2(p[1], p[0]), z = w + turn * Math.PI / 180;
        return [`<path class="${c}" d="M${at([r * Math.cos(w), r * Math.sin(w)])}A${r * U} ${r * U} 0 ${Math.abs(turn) > 180 ? 1 : 0} ${m.cw ? 1 : 0} ${at([r * Math.cos(z), r * Math.sin(z)])}"/>`, w, z];
      };
      let s = pts.map((p) => {
        const r = Math.hypot(...p), [d, w] = arc(p, r, "arc");
        if (e < 1) return d;
        const mid = w + way * m.deg / 2 * Math.PI / 180;          // an arrow head halfway shows the direction
        return d + head(sx(r * Math.cos(mid)), sy(r * Math.sin(mid)), -(mid * 180 / Math.PI) - way * 90);
      }).join("");
      const [d, w] = arc(pts[0], 1.05, "arr"), mid = w + turn / 2 * Math.PI / 180;
      s += line([0, 0], pts[0], "ray") + line([0, 0], now[0], "ray") + d;
      if (e === 1) s += `<text class="leglab o" x="${sx(1.75 * Math.cos(mid))}" y="${sy(1.6 * Math.sin(mid)) + 8}">${m.deg}°</text>`;
      return s + `<circle class="ctr" cx="${H}" cy="${H}" r="8"/>`;
    }
    const f = 7.2, ends = { x: [[-f, 0], [f, 0]], y: [[0, -f], [0, f]], d: [[-f, -f], [f, f]] }[m.line];
    let s = line(...ends, "mir") + (m.line === "d" ? `<text class="leglab o" x="${sx(5.55)}" y="${sy(6.55)}">y = x</text>` : "");
    s += pts.map((p, i) => {
      const q = M.apply(m, p), dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
      let k = line(p, now[i], "seg");
      // The same little marks on both halves: the point and its image are equally far from the line.
      if (e === 1) for (const h of [.25, .75]) for (let j = 0; j <= i; j += 1) {
        const o = (j - i / 2) * .17, c = [p[0] + dx * h + ux * o, p[1] + dy * h + uy * o];
        k += line([c[0] - uy * .19, c[1] + ux * .19], [c[0] + uy * .19, c[1] - ux * .19], "tk");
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
  play(done) {
    const { m } = this.o;
    this.v = null;
    this.run(m.k === "r" ? 900 + m.deg * 6 : 1300, (e) => { this.e = e; this.draw(); }, done);
  }
  // A small slide from where the image is now to its new place.
  glide(m) {
    const a = this.v || this.o.m;
    this.o.m = m;
    this.e = 1;
    this.run(220, (e) => { this.v = e < 1 ? { k: "t", a: a.a + (m.a - a.a) * e, b: a.b + (m.b - a.b) * e } : null; this.draw(); });
  }
  draggable() {
    const g = this.img;
    let from = null;
    g.addEventListener("pointerdown", (e) => {
      if (this.o.m.k !== "t" || e.button) return;
      e.preventDefault();
      g.focus({ preventScroll: true });
      g.setPointerCapture(e.pointerId);
      from = { x: e.clientX, y: e.clientY, a: this.o.m.a, b: this.o.m.b };
    });
    // Keeps the page from scrolling while a finger drags the shape.
    g.addEventListener("touchstart", (e) => { if (this.o.m.k === "t") e.preventDefault(); }, { passive: false });
    g.addEventListener("pointermove", (e) => {
      if (!from) return;
      const u = this.svg.getBoundingClientRect().width / SIZE * U;
      this.o.drag(from.a + Math.round((e.clientX - from.x) / u), from.b - Math.round((e.clientY - from.y) / u));
    });
    for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) g.addEventListener(n, () => { from = null; });
    g.addEventListener("keydown", (e) => {
      const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key], { m } = this.o;
      if (!d || m.k !== "t") return;
      e.preventDefault();
      this.o.drag(m.a + d[0], m.b + d[1]);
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
