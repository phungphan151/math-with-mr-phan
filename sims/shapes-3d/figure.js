/* Draws the 3D Shapes simulation: a small 3D engine that makes SVG. Space has x and y on the floor and z going up. */
(() => {
  const M = window.ShapeMath, { sub, dot, cross, mean, unit } = M;
  const RAINBOW = ["#8b6cf6", "#ffc93c", "#3fc79a", "#ff8a5c", "#4c9bff", "#f472b6"], RED = "#f0525f";
  const n1 = (x) => Math.round(x * 10) / 10, line = (p) => p.map((q) => `${n1(q[0])} ${n1(q[1])}`).join("L");
  // k above 0 mixes in white, below 0 makes the color darker.
  const shade = (hex, k) => { const to = k > 0 ? 255 : 0, a = Math.abs(k); return `rgb(${[1, 3, 5].map((i) => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - a) + to * a)).join()})`; };

  /* ---------- What each side of a face is: a real edge, a cut, or a hidden seam on a curved side ---------- */
  function sides(m) {
    if (m.sides) return m.sides;
    const find = (list, a, b) => list.find((q) => q.a === a && q.b === b || q.a === b && q.b === a);
    m.sides = m.faces.map((f) => f.pts.map((a, i) => { const b = f.pts[(i + 1) % f.pts.length], s = find(m.smooth, a, b); return { cut: !!find(m.cuts, a, b), mate: s ? (s.i === f.id ? s.j : s.i) : -1 }; }));
    return m.sides;
  }
  const isCorner = (m, f, i) => !M.CURVED.includes(m.key) || (m.key === "cone" && f.kind === "curved" && i === 2);

  /* ---------- Back to front: a BSP tree. Faces that go through each other are split. ---------- */
  const EPS = 1e-4;
  function order(list, eye, out) {
    if (!list.length) return;
    const tries = Math.min(6, list.length);
    let best = list[0], cost = Infinity;
    for (let i = 0; i < tries; i += 1) {
      const p = list[Math.floor(i * list.length / tries)];
      let c = 0;
      for (const q of list) if (q !== p) { let up = false, down = false; for (const v of q.pts) { const d = dot(p.n, v) - p.d; if (d > EPS) up = true; else if (d < -EPS) down = true; } if (up && down) c += 1; }
      if (c < cost) { cost = c; best = p; }
    }
    const front = [], back = [], same = [];
    for (const q of list) {
      const d = q.pts.map((v) => dot(best.n, v) - best.d), up = d.some((x) => x > EPS), down = d.some((x) => x < -EPS);
      if (!up && !down) same.push(q);
      else if (!down) front.push(q);
      else if (!up) back.push(q);
      else {
        const A = { ...q, pts: [], real: [], dots: [] }, B = { ...q, pts: [], real: [], dots: [] }, put = (o, v, r, c) => { o.pts.push(v); o.real.push(r); o.dots.push(c); };
        q.pts.forEach((v, i) => {
          const j = (i + 1) % q.pts.length, a = d[i], b = d[j], r = q.real[i], c = q.dots[i];
          if (a >= -EPS) put(A, v, a <= EPS && b < -EPS ? false : r, c);
          if (a <= EPS) put(B, v, a >= -EPS && b > EPS ? false : r, c);
          if (a > EPS && b < -EPS || a < -EPS && b > EPS) { const k = a / (a - b), x = v.map((s, t) => s + (q.pts[j][t] - s) * k); put(A, x, a > 0 ? false : r, false); put(B, x, a > 0 ? r : false, false); }
        });
        front.push(A);
        back.push(B);
      }
    }
    const near = dot(best.n, eye) > best.d;
    order(near ? back : front, eye, out);
    out.push(...same);
    order(near ? front : back, eye, out);
  }

  /* ---------- One picture ----------
     look: yaw and pitch in degrees. opts: color, paint(face), label(face), clear (see through), mark ("V" or "E"), upright (numbers stand straight), shadow, bounds. */
  function render(m, t, look, W, H, opts = {}) {
    const faces = M.pose(m, t), all = faces.flatMap((f) => f.pts), S = sides(m);
    const lo = [0, 1, 2].map((i) => Math.min(...all.map((p) => p[i]))), hi = [0, 1, 2].map((i) => Math.max(...all.map((p) => p[i]))), C = lo.map((x, i) => (x + hi[i]) / 2), R = Math.max(...all.map((p) => Math.hypot(...sub(p, C))));
    const a = look.yaw * Math.PI / 180, b = look.pitch * Math.PI / 180, right = [Math.cos(a), -Math.sin(a), 0], back = [-Math.sin(a) * Math.cos(b), -Math.cos(a) * Math.cos(b), Math.sin(b)], up = cross(back, right), D = 5.5 * R;
    const eye = C.map((x, i) => x + back[i] * D);
    let k = Math.min(W * .47, H * .47) / R, X = W / 2, Y = H / 2;
    const flat = (p) => { const q = sub(p, C), s = D / (D - dot(q, back)); return [dot(q, right) * s, -dot(q, up) * s]; };
    if (opts.bounds) {                                   // small pictures: fill the frame exactly
      const P = all.map(flat), x = P.map((p) => p[0]), y = P.map((p) => p[1]), x0 = Math.min(...x), x1 = Math.max(...x), y0 = Math.min(...y), y1 = Math.max(...y);
      k = Math.min((W - 6) / (x1 - x0), (H - 6) / (y1 - y0));
      X = W / 2 - k * (x0 + x1) / 2;
      Y = H / 2 - k * (y0 + y1) / 2;
    }
    const at = (p) => { const q = flat(p); return [X + q[0] * k, Y + q[1] * k]; };
    const light = unit([right, up, back].reduce((s, v, i) => s.map((x, j) => x + v[j] * [-.4, .8, .75][i]), [0, 0, 0]));
    const facing = faces.map((f) => dot(f.n, sub(eye, f.pts[0])) > 0), parts = [];
    faces.forEach((f, i) => {
      const real = S[i].map((e) => e.mate < 0 || (e.cut && t > .02) || facing[i] !== facing[e.mate]);
      parts.push({ f, i, pts: f.pts, n: f.n, d: dot(f.n, f.pts[0]), real, dots: f.pts.map((_, j) => isCorner(m, f, j)) });
    });
    const sortedParts = [];
    order(parts, eye, sortedParts);
    const label = opts.label && faces.map((f) => opts.label(f)), last = {};
    if (label) sortedParts.forEach((p, i) => { last[p.i] = i; });
    let s = "";
    if (opts.shadow && look.pitch > 0) {
      const drop = (p) => at([p[0] + p[2] * .22, p[1] + p[2] * .16, -.05 * R]);
      s += `<g class="shadow" style="filter:blur(${n1(W / 90)}px)"><path d="${faces.map((f) => `M${line(f.pts.map(drop))}Z`).join("")}"/></g>`;
    }
    sortedParts.forEach((p, i) => {
      const P = p.pts.map(at), outside = facing[p.i], lit = dot(p.n, light) * (outside ? 1 : -1), base = (opts.paint && opts.paint(p.f)) || opts.color || RAINBOW[p.f.kind === "curved" ? 4 : p.i % 6];
      const fill = shade(base, (lit > .45 ? (lit - .45) * .55 : (lit - .45) * .34) + (outside ? 0 : .14));
      s += `<path d="M${line(P)}Z" fill="${fill}"${opts.clear ? ' fill-opacity=".34"' : ` stroke="${fill}" stroke-width=".8"`}/>`;
      const E = P.map((q, j) => p.real[j] ? `M${line([q, P[(j + 1) % P.length]])}` : "").join("");
      if (E) s += `<path class="edge${opts.mark === "E" ? " hot" : ""}" d="${E}"/>`;
      if (opts.mark === "V") P.forEach((q, j) => { if (p.dots[j]) s += `<circle class="dot" cx="${n1(q[0])}" cy="${n1(q[1])}" r="${n1(Math.max(5, Math.min(W, H) / 48))}"/>`; });
      if (label && label[p.i] && last[p.i] === i) s += opts.upright ? number(label[p.i], p.f, unit(sub(eye, mean(p.f.pts))), at, k) : letter(label[p.i], p.f, outside, at);
    });
    return s;
  }
  // A number that always stands straight. It gets smaller, then disappears, when its face turns away.
  function number(text, f, view, at, k) {
    const c = mean(f.pts), size = Math.min(...f.pts.map((p, i) => Math.hypot(...sub(mean([p, f.pts[(i + 1) % f.pts.length]]), c)))), seen = Math.abs(dot(f.n, view)), [x, y] = at(c);
    return seen < .18 ? "" : `<text x="${n1(x)}" y="${n1(y)}" font-size="${n1(Math.min(46, k * size * Math.min(1, .35 + seen * .75)))}">${text}</text>`;
  }
  // A letter that lies on its face. Seen from the other side it is turned over, so it always reads the right way.
  function letter(text, f, outside, at) {
    const c = mean(f.pts), size = Math.min(...f.pts.map((p, i) => Math.hypot(...sub(mean([p, f.pts[(i + 1) % f.pts.length]]), c)))), u = unit(sub(f.pts[1], f.pts[0])), v = cross(f.n, u).map((x) => (outside ? x : -x));
    const O = at(c), A = at(c.map((x, i) => x + u[i] * size)), B = at(c.map((x, i) => x - v[i] * size)), m = [A[0] - O[0], A[1] - O[1], B[0] - O[0], B[1] - O[1]].map((x) => Math.round(x * 10) / 1000);
    return `<text transform="matrix(${m.join()},${n1(O[0])},${n1(O[1])})" y="4" font-size="${text.length > 1 ? 88 : 108}">${text}</text>`;
  }

  /* ---------- Small pictures ---------- */
  const VIEW = { yaw: -28, pitch: 24 }, svg = (W, H, s, alt, cls = "") => `<svg class="fig ${cls}" viewBox="0 0 ${W} ${H}" ${alt ? `role="img" aria-label="${alt}"` : 'aria-hidden="true"'}>${s}</svg>`;
  const picture = (key, o = {}) => svg(o.W || 96, o.H || 72, render(M.firstNet(key), o.t || 0, { ...VIEW, ...o.look }, o.W || 96, o.H || 72, { bounds: true, color: o.color, clear: o.clear, mark: o.mark, label: o.label, upright: true, paint: o.paint }), o.alt, o.cls || "mini");
  // A flat net seen from right above
  function netPicture(m, o = {}) {
    const f = M.pose(m, 1), S = sides(m), all = f.flatMap((x) => x.pts), x0 = Math.min(...all.map((p) => p[0])), y1 = Math.max(...all.map((p) => p[1])), w = Math.max(...all.map((p) => p[0])) - x0, h = y1 - Math.min(...all.map((p) => p[1]));
    const W = o.W || 120, H = o.H || 90, k = Math.min((W - 6) / w, (H - 6) / h), X = (W - w * k) / 2, Y = (H - h * k) / 2, at = (p) => [X + (p[0] - x0) * k, Y + (y1 - p[1]) * k];
    const s = f.map((x, i) => {
      const P = x.pts.map(at), c = at(mean(x.pts)), E = P.map((q, j) => S[i][j].mate < 0 || S[i][j].cut ? `M${line([q, P[(j + 1) % P.length]])}` : "").join(""), text = o.label && o.label(x), fill = (o.paint && o.paint(x)) || o.color || "#c9b9ff";
      return `<path d="M${line(P)}Z" fill="${fill}" stroke="${fill}" stroke-width=".6"/><path class="edge" d="${E}"/>${text ? `<text x="${n1(c[0])}" y="${n1(c[1])}" font-size="${n1(k * 1.1)}">${text}</text>` : ""}`;
    }).join("");
    return svg(W, H, s, o.alt, o.cls || "mini");
  }

  /* ---------- A net to print, cut and glue: solid lines to cut, dashed lines to fold, tabs for glue ---------- */
  function sheet(m) {
    const f = M.pose(m, 1), S = sides(m), curved = M.CURVED.includes(m.key), flat = f.map((x) => x.pts), tabs = [];
    const near = (P) => flat.some((q) => M.cover(P, q)) || tabs.some((q) => M.cover(P, q));
    const tab = (i, j, big) => {                            // a tab on side j of face i, pointing away from the face
      const a = flat[i][j], b = flat[i][(j + 1) % flat[i].length], c = mean(flat[i]), l = Math.hypot(...sub(b, a)), u = unit(sub(b, a));
      let n = [u[1], -u[0], 0];
      if (dot(n, sub(a, c)) < 0) n = n.map((x) => -x);
      const h = big * (curved ? (l > 1 ? .3 : .22) : Math.min(.36, l * .24)), s = l > 1 ? h * .8 : l * .2, move = (p, x, y) => p.map((q, k) => q + u[k] * x + n[k] * y);
      return [a, move(a, s, h), move(b, -s, h), b];
    };
    const edge = (q) => [q.i, q.j].map((i) => [i, m.faces[i].pts.findIndex((p, j) => { const r = m.faces[i].pts[(j + 1) % m.faces[i].pts.length]; return p === q.a && r === q.b || p === q.b && r === q.a; })]).sort((x, y) => (m.faces[y[0]].kind === "curved") - (m.faces[x[0]].kind === "curved"));
    m.cuts.forEach((q) => {                               // the first tab that covers nothing: full size, then half
      const P = [1, .5].flatMap((big) => edge(q).map(([i, j]) => tab(i, j, big))).find((x) => !near(x));
      if (P) tabs.push(P);
    });
    let all = [...flat, ...tabs].flat();
    const size = (i) => Math.max(...all.map((p) => p[i])) - Math.min(...all.map((p) => p[i])), turn = size(0) > size(1), go = (p) => (turn ? [p[1], p[0]] : [p[0], -p[1]]);
    all = all.map(go);
    const x0 = Math.min(...all.map((p) => p[0])), y0 = Math.min(...all.map((p) => p[1])), w = Math.max(...all.map((p) => p[0])) - x0, h = Math.max(...all.map((p) => p[1])) - y0, k = Math.min(700 / w, 850 / h), at = (p) => { const q = go(p); return [8 + (q[0] - x0) * k, 8 + (q[1] - y0) * k]; };
    const cut = [], fold = [];
    f.forEach((x, i) => x.pts.forEach((p, j) => { const e = S[i][j], d = `M${line([at(p), at(x.pts[(j + 1) % x.pts.length])])}`; if (e.cut) cut.push(d); else if (e.mate < 0) fold.push(d); }));
    const W = n1(w * k + 16), H = n1(h * k + 16);
    // On a letter page the drawing can use 7.3 by 8.8 inches.
    return `<svg viewBox="0 0 ${W} ${H}" style="width:${n1(W * 7.3 / 716 * 100) / 100}in">${tabs.map((P) => `<path class="tab-glue" d="M${line(P.map(at))}Z"/>`).join("")}<path class="cut" d="${cut.join("")}"/><path class="fold" d="${[...new Set(fold)].join("")}"/></svg>`;
  }

  /* ---------- The stage: a shape you can turn, open and close ---------- */
  class Stage {
    constructor(box, { calm, onMove, onTap, height = .7 }) {
      Object.assign(this, { box, calm, onMove, onTap, height, t: 0, look: { ...VIEW }, opts: {}, spin: false });
      box.classList.add("stage3d");
      box.tabIndex = 0;
      box.setAttribute("role", "img");
      let from = null;
      box.addEventListener("touchstart", (e) => e.preventDefault(), { passive: false });
      box.addEventListener("pointerdown", (e) => { if (from || e.button) return; from = { id: e.pointerId, x: e.clientX, y: e.clientY, far: 0 }; box.setPointerCapture(e.pointerId); box.classList.add("held"); });
      box.addEventListener("pointermove", (e) => {
        if (!from || e.pointerId !== from.id) return;
        const dx = e.clientX - from.x, dy = e.clientY - from.y;
        from.x = e.clientX;
        from.y = e.clientY;
        from.far += Math.abs(dx) + Math.abs(dy);
        if (from.far > 5) this.turn(dx * .55, dy * .55);
      });
      const drop = (e) => { if (!from || e.pointerId !== from.id) return; const tap = e.type === "pointerup" && from.far <= 5; from = null; box.classList.remove("held"); if (tap && this.onTap) this.onTap(); };
      ["pointerup", "pointercancel", "lostpointercapture"].forEach((n) => box.addEventListener(n, drop));
      box.addEventListener("keydown", (e) => {
        const d = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -10], ArrowDown: [0, 10] }[e.key];
        if (d) { e.preventDefault(); this.turn(...d); } else if ((e.key === "Enter" || e.key === " ") && this.onTap) { e.preventDefault(); this.onTap(); }
      });
      new ResizeObserver(() => { if (box.clientWidth && box.clientWidth !== this.wide) this.draw(); }).observe(box);
    }
    set(m, t = this.t) { cancelAnimationFrame(this.run); this.moving = false; this.m = m; this.t = t; this.draw(); }
    turn(x, y) { this.steer = false; this.look.yaw -= x; this.look.pitch = Math.max(-89, Math.min(89, this.look.pitch + y)); this.draw(); }
    // Opens or closes in a smooth move. view: where the camera should be at the end.
    go(to, { time = 1500, view, done } = {}) {
      cancelAnimationFrame(this.run);
      const from = this.t, start = performance.now(), look = { ...this.look };
      this.steer = !!view;
      if (view) look.yaw = view.yaw + ((look.yaw - view.yaw) % 360 + 540) % 360 - 180;
      const step = (now) => {
        const k = this.calm.matches ? 1 : Math.min(1, Math.max(0, (now - start) / time)), e = k < .5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2;
        this.t = from + (to - from) * e;
        if (this.steer) this.look = { yaw: look.yaw + (view.yaw - look.yaw) * e, pitch: look.pitch + (view.pitch - look.pitch) * e };
        this.draw();
        this.moving = k < 1;
        if (this.onMove) this.onMove(this.t);
        if (k < 1) this.run = requestAnimationFrame(step); else if (done) done();
      };
      this.moving = true;
      step(start);
    }
    setSpin(on) {
      this.spin = on;
      cancelAnimationFrame(this.round);
      let last = 0;
      const step = (now) => { if (last && this.box.offsetParent) { this.look.yaw -= Math.min(50, now - last) * .03; if (!this.moving) this.draw(); } last = now; this.round = requestAnimationFrame(step); };
      if (on) this.round = requestAnimationFrame(step);
    }
    draw() {
      const W = this.box.clientWidth;
      if (!W || !this.m) return;
      const H = Math.round(Math.max(230, Math.min(W * this.height, 470)));
      this.wide = W;
      this.box.innerHTML = `<svg class="fig" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true">${render(this.m, this.t, this.look, W, H, { shadow: true, ...this.opts })}</svg>`;
    }
  }
  window.ShapeFigure = { Stage, picture, netPicture, sheet, VIEW, RAINBOW, RED };
})();
