/* The Triangle Angle Sum simulation. The geometry is in math.js and every word in words.js. */
{
const M = window.TriangleMath, WORDS = window.TRIANGLE_WORDS, { RAD } = M;
const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)];
const CODES = ["en", "vi", "es", "km", "hmn"], NAMES = ["A", "B", "C"], TINT = ["a", "b", "c"];
let LG = "en";
const t = (k, v = {}) => WORDS[k][CODES.indexOf(LG)].replace(/\{(\w+)\}/g, (_, n) => v[n]);
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch { return null; } };
const calm = matchMedia("(prefers-reduced-motion:reduce)");

/* ---------- Sound ---------- */
let soundOn = store("triangle-sound") !== "0", rang = false;
const beep = (f, d, wait) => { rang = true; if (soundOn) SimKit.note(f, d, wait); };
const tune = (notes, d = .14, gap = .09) => notes.forEach((f, i) => beep(f, d, i * gap));
document.addEventListener("click", () => { rang = false; }, true);
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (b && !rang) tune(b.matches(".tab") ? [587, 740] : b.matches(".primary") ? [523, 784] : [560]);
});
function soundText() {
  const b = $("#snd"), s = t(soundOn ? "sndOn" : "sndOff");
  b.innerHTML = SimKit.icon(soundOn ? "soundOn" : "soundOff");
  b.title = s;
  b.setAttribute("aria-label", s);
  b.setAttribute("aria-pressed", soundOn);
}
$("#snd").onclick = () => { soundOn = !soundOn; store("triangle-sound", soundOn ? "1" : "0"); soundText(); };

/* ---------- Drawing pieces. Directions are in degrees on the screen: 0 is right, 90 is down. ---------- */
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v)), mix = (a, b, e) => a + (b - a) * e;
const ease = (e) => { e = clamp(e, 0, 1); return e * e * (3 - 2 * e); };
const at = (v, d, r) => ({ x: v.x + r * Math.cos(d * RAD), y: v.y + r * Math.sin(d * RAD) });
const besides = (v, d, r) => at(v, d, r + 13 * Math.abs(Math.cos(d * RAD)));   // labels are wide, so they need more room on the left and right
const xy = (p) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
const poly = (list) => "M" + list.map(xy).join("L");
const dirTo = (p, q) => Math.atan2(q.y - p.y, q.x - p.x) / RAD;
// A corner piece. `rag` gives it a torn paper edge.
function wedge(v, from, size, r, rag = 0) {
  const n = Math.max(3, Math.round(Math.abs(size) / 5));
  return `${poly([v, ...Array.from({ length: n + 1 }, (_, i) => at(v, from + size * i / n, r * (1 + rag * (i % 2 ? 1 : -1))))])}Z`;
}
// Corner i of a triangle: the direction it starts from and its size (with a sign).
const corner = (p, i) => { const a = dirTo(p[i], p[(i + 1) % 3]); return { from: a, size: M.norm(dirTo(p[i], p[(i + 2) % 3]) - a) }; };
function pill(p, text, c, o = 1) {
  if (o < .02) return "";
  const w = text.length > 4 ? 64 : 48;
  return `<g class="pill ${c}" opacity="${o.toFixed(2)}"><rect x="${(p.x - w / 2).toFixed(1)}" y="${(p.y - 14).toFixed(1)}" width="${w}" height="28" rx="14"/><text x="${p.x.toFixed(1)}" y="${(p.y + 6).toFixed(1)}">${text}</text></g>`;
}
// The label sits outside the corner, so it stays readable in a very thin triangle. It never leaves the picture.
function outside(p, i, W, hw = 24) {
  const c = corner(p, i), d = (c.from + c.size / 2 + 180) * RAD, cx = Math.cos(d), cy = Math.sin(d), v = p[i];
  const k = Math.min((hw + 14) / Math.abs(cx), 29 / Math.abs(cy)), x = clamp(v.x + k * cx, hw + 2, W - hw - 2);
  return { x, y: Math.abs(x - v.x) < hw + 13 ? v.y + (cy < 0 ? -29 : 29) : v.y + k * cy };
}
const svg = (W, H, body, label) => `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${label}">${body}</svg>`;

/* ---------- Tab 1: See it ---------- */
const SHAPES = { acute: [65, 55, 60], right: [40, 90, 50], obtuse: [35, 120, 25], thin: [80, 20, 80] };
const S = { pts: null, at: 0, p: 0, playing: false, W: 0, flat: false };
const LAST = 6, LONG = [700, 2600, 1900, 1700, 1700, 700], READ = [0, 900, 0, 4200, 4200, 3200, 0];
const stage = $("#stage");
stage.innerHTML = `<svg><g id="art"></g>${NAMES.map((n, i) => `<g class="pin ${TINT[i]}" data-pin="${i}" role="slider" aria-valuemin="0" aria-valuemax="180"><circle class="hit" r="26"/><circle class="ring" r="18"/><circle class="dot" r="13"/><text y="5.5">${n}</text></g>`).join("")}</svg>`;
const pins = $$("[data-pin]");

function layout(W) {
  const small = W < 480, area = Math.round(W * (small ? .74 : .5)), R = small ? 62 : 90;
  return { W, small, area, R, O: { x: W / 2, y: area + 38 }, H: area + 38 + R + 42, box: { x: 32, y: 44, w: W - 64, h: area - 88 } };
}
const wedgeR = (p, cap) => Math.min(cap, .85 * Math.min(...M.heights(p)), .46 * Math.min(...M.sides(p)));
const whyPose = (L) => M.stand(S.pts, { x: 34, y: 62, w: L.W - 68, h: L.H - 114 }, L.small ? 80 : 136);
const placeAll = (deg) => M.fit(M.fromAngles(deg), layout(S.W).box);

// Everything in the picture follows from the triangle and one number p: 0 whole, 1 torn, 2 on the line, 3 parallel line, 4 and 5 the two copies, 6 the end.
function draw() {
  const W = stage.clientWidth;
  if (!W) return;
  if (W !== S.W) {
    const old = S.W, L = layout(W);
    S.W = W;
    S.pts = S.pts ? M.fit(S.pts.map((v) => ({ x: v.x / old, y: v.y / old })), L.box) : placeAll(SHAPES.acute);
  }
  const { p, pts } = S, L = layout(W), { O, R, H, small } = L, seg = (n) => clamp(p - n, 0, 1);
  const u = M.upright(pts), { left, right } = u, order = [left, 0, right];
  const deg = M.angles(pts), whole = M.round180(deg), name = (i) => `${NAMES[i]} ${whole[i]}°`;
  const middles = (v) => [180 - deg[v.left] / 2, deg[v.right] + deg[v.top] / 2, deg[v.right] / 2], mids = middles(u);
  const fan = (r, list = mids) => M.spread(list, 2 * Math.asin(34 / r) / RAD);

  // Turn the triangle upright for the reason, so one side is flat and the corner across from it is on top.
  const wcap = small ? 50 : 76, why = whyPose(L), { flat, top } = why;
  const move = ease((seg(2) - .45) / .35), mid = (q) => ({ x: (q[0].x + q[1].x + q[2].x) / 3, y: (q[0].y + q[1].y + q[2].y) / 3 });
  const m0 = mid(pts), m1 = mid(flat), k = Math.exp(mix(0, Math.log(M.dist(flat[1], flat[2]) / M.dist(pts[1], pts[2])), move));
  const tri = move === 0 ? pts : M.rotate(pts.map((v) => ({ x: (v.x - m0.x) * k, y: (v.y - m0.y) * k })), why.turn * move).map((v) => ({ x: v.x + mix(m0.x, m1.x, move), y: v.y + mix(m0.y, m1.y, move) }));
  const r = mix(wedgeR(pts, small ? 50 : 80), wedgeR(flat, wcap), move);
  const back = ease(seg(2) / .45), rag = .045 * ease(seg(0)) * (1 - back), torn = ease(seg(0)) * (1 - back);
  const c = [0, 1, 2].map((i) => corner(tri, i)), paths = c.map((q, i) => wedge(tri[i], q.from, q.size, r, rag));
  let s = "";

  // The empty place for the three pieces
  const strip = 1 - ease(seg(2) / .5), done = ease((seg(1) - .9) / .1);
  if (strip > 0) s += `<g opacity="${strip.toFixed(2)}"><path class="slot" d="${wedge(O, 0, 180, R)}"/>${done < 1 ? `<text class="ask" x="${O.x}" y="${O.y + R * .62}" opacity="${(1 - ease(seg(1) * 4)).toFixed(2)}">?</text>` : ""}</g>`;

  s += `<path class="tri" d="${poly(tri)}Z"/>`;
  if (torn > 0) s += c.map((q, i) => `<path class="hole" opacity="${torn.toFixed(2)}" d="${wedge(tri[i], q.from, q.size, r)}"/>`).join("");

  // The reason: the parallel line, the Z and a copy of each bottom angle turned half a circle
  const line = ease((seg(2) - .78) / .22), A = tri[top], Rf = Math.max(r + 26, 62), mids2 = middles(why), labels = fan(Rf, mids2);
  if (line > 0) {
    const len = (W / 2 - 8) * line, v = (x, y) => `M${x - 5} ${y - 6}l7 6l-7 6`;
    s += `<path class="par" d="M${W / 2 - len} ${A.y}H${W / 2 + len}"/><path class="par thin" opacity="${line.toFixed(2)}" d="${v(W - 34, A.y)}${v((tri[why.left].x + tri[why.right].x) / 2, tri[why.left].y)}"/>`;
    [[why.left, 3, 14], [why.right, 4, W - 14]].forEach(([i, n, end]) => {
      const e = seg(n), far = tri[3 - top - i];
      if (e <= 0) return;
      const z = ease(e * 4) * (1 - ease(seg(n + 1) * 3));
      if (z > 0) s += `<path class="zed ${TINT[i]}" opacity="${(z * .55).toFixed(2)}" d="${poly([far, tri[i], A, { x: end, y: A.y }])}"/>`;
      s += `<path class="piece ${TINT[i]}" transform="rotate(${((i === why.left ? 180 : -180) * ease((e - .2) / .7)).toFixed(2)} ${xy({ x: (A.x + tri[i].x) / 2, y: (A.y + tri[i].y) / 2 })})" d="${paths[i]}"/>`;
    });
  }

  // The three corner pieces, at home or on their way to the line
  const spots = fan(R + 26);
  let tags = "";
  order.forEach((i, n) => {
    const e = ease((seg(1) - [.3, 0, .6][n]) / .4) * (1 - back), v = tri[i], q = c[i], out = (q.from + q.size / 2 + 180) * RAD, away = 12 * torn * (1 - e);
    let turn = M.norm(u.turn + (i ? 180 : 0));
    if (n === 2 && turn > 179.9) turn = -180;
    const pos = { x: mix(v.x + Math.cos(out) * away, O.x, e), y: mix(v.y + Math.sin(out) * away, O.y, e) };
    s += `<path class="piece ${TINT[i]}" transform="translate(${xy(pos)}) rotate(${(turn * e).toFixed(2)}) scale(${mix(1, R / r, e).toFixed(4)}) translate(${xy({ x: -v.x, y: -v.y })})" d="${paths[i]}"/>`;
    const home = outside(tri, i, W), spot = besides(O, spots[n], R + 26);
    if (e > .97 && Math.abs(spots[n] - mids[n]) > 7) tags += `<path class="lead ${TINT[i]}" d="M${xy(at(O, mids[n], R * .8))}L${xy(spot)}"/>`;
    if (i === top && line > 0) return;
    tags += pill({ x: mix(home.x + Math.cos(out) * away, spot.x, e), y: mix(home.y + Math.sin(out) * away, spot.y, e) }, e > .5 ? name(i) : `${whole[i]}°`, TINT[i]);
  });
  if (line > 0) [[why.left, seg(3), 0], [top, line * 9, 1], [why.right, seg(4), 2]].forEach(([i, e, n]) => {
    const o = clamp((e - .85) / .15, 0, 1), spot = besides(A, labels[n], Rf);
    spot.x = clamp(spot.x, 26, W - 26);
    if (o > .5 && Math.abs(labels[n] - mids2[n]) > 7) tags += `<path class="lead ${TINT[i]}" d="M${xy(at(A, mids2[n], r * .8))}L${xy(spot)}"/>`;
    tags += pill(spot, name(i), TINT[i], o);
  });
  const sum = (x, y, e, half) => e > 0 ? `<g opacity="${e.toFixed(2)}"><path class="straight" d="M${x - half} ${y}H${x + half}"/><text class="sum" x="${x}" y="${y - 15}">180°</text></g>` : "";
  s += sum(O.x, O.y, done * strip, R + 14) + sum(A.x, A.y, ease(seg(5)), r + 22) + tags;
  // Without this the line of the parts not yet on it would look missing
  if (strip > 0 && done < 1) s += `<path class="base" opacity="${strip.toFixed(2)}" d="M${O.x - R - 14} ${O.y}H${O.x + R + 14}"/>`;

  const el = stage.firstElementChild;
  el.setAttribute("viewBox", `0 0 ${W} ${H}`);
  el.setAttribute("height", H);
  $("#art").innerHTML = s;
  pins.forEach((g, i) => {
    g.setAttribute("transform", `translate(${xy(tri[i])})`);
    if (S.at < 3) g.setAttribute("tabindex", 0); else g.removeAttribute("tabindex");
    g.setAttribute("aria-valuenow", whole[i]);
    g.setAttribute("aria-valuetext", t("deg", { n: whole[i] }));
  });
  $("#eq").innerHTML = `${whole.map((n, i) => `<b class="${TINT[i]}">${n}°</b>`).join(" + ")} <span class="nb">= <b class="d">${S.p >= 2 ? "180°" : "?"}</b></span>`;
  S.grown = R / r > 1.2;
}

function caption() {
  const u = whyPose(layout(S.W)), nm = (i) => `<b class="${TINT[i]}">${NAMES[i]}</b>`, L = nm(u.left), R = nm(u.right);
  const [h, p] = [["s0", "s0p"], ["s1", "s1p"], ["s2", "s2p"], ["s3", "s3p"], ["s4", "s4p"], ["s4", "s5p"], ["s6", "s6p"], ["s12", "s1p"]][S.at === 2 && S.p < 2 ? 7 : S.at];
  const v = { v: S.at === 4 ? L : R, a: nm(u.top), l: NAMES[Math.min(u.left, u.right)], r: NAMES[Math.max(u.left, u.right)] };
  const extra = S.flat ? `<p class="warn">${t("flat")}</p>` : S.at === 2 && S.grown ? `<p class="sub">${t("big")}</p>` : "";
  const html = `<h2>${t(h, v)}</h2><p>${t(p, v)}</p>${extra}`;
  if ($("#cap").dataset.html !== html) { $("#cap").innerHTML = html; $("#cap").dataset.html = html; }
  const b = S.playing ? ["pause", "pause"] : S.at === 0 ? ["play", "tear"] : S.at === 2 ? ["play", "why"] : S.at === LAST ? ["replay", "restart"] : ["play", "resume"];
  $("#play").innerHTML = SimKit.icon(b[0]) + `<span>${t(b[1])}</span>`;
  $("#prev").disabled = S.at === 0;
  $("#next").disabled = S.at === LAST;
  $("#sdots").innerHTML = Array.from({ length: LAST + 1 }, (_, i) => `<i class="${i <= S.at ? "y" : ""}"></i>`).join("");
}
const show = () => { draw(); caption(); };

let frame = 0, wait = 0;
const stop = () => { cancelAnimationFrame(frame); clearTimeout(wait); S.playing = false; S.p = S.at; };
function go(n, then) {
  cancelAnimationFrame(frame);
  const from = S.p, long = n > from ? LONG[n - 1] : 500, start = performance.now();
  S.at = n;
  S.flat = false;
  if (n === 1 && n > from) tune([220, 185, 247], .07, .06);
  if (n === 2 && n > from && !calm.matches) [.4, .7, 1].forEach((x, i) => beep([523, 659, 784][i], .16, x * long / 1000 - .1));
  if (n > 3 && n > from) beep([587, 659, 784][n - 4], .2, calm.matches ? 0 : long / 1000 * .85);
  caption();
  const step = (now) => {
    const e = calm.matches ? 1 : clamp((now - start) / long, 0, 1);
    S.p = mix(from, n, e);
    draw();
    if (e < 1) { frame = requestAnimationFrame(step); return; }
    S.p = n;
    if (n === 2 && from < 2) { tune([784, 1047], .2, .1); confetti(stage); }
    caption();
    then?.();
  };
  frame = requestAnimationFrame(step);
}
function play(goal) {
  S.playing = true;
  go(S.at + 1, () => {
    if (S.at >= goal) { S.playing = false; return caption(); }
    wait = setTimeout(() => play(goal), READ[S.at]);
  });
}
$("#play").onclick = () => {
  if (S.playing) { stop(); return show(); }
  stop();
  if (S.at === LAST) { S.at = S.p = 0; return show(); }
  play(S.at < 2 ? 2 : LAST);
};
$("#next").onclick = () => { stop(); if (S.at < LAST) go(S.at + 1); };
$("#prev").onclick = () => { stop(); if (S.at) go(S.at - 1); };

// Moves one corner. If that would make a flat or tiny triangle, it goes to the nearest place that works.
function moveCorner(i, to, near = true) {
  const L = layout(S.W), keep = (v) => ({ x: clamp(v.x, 28, L.W - 28), y: clamp(v.y, 44, L.area - 44) });
  const test = (v) => { const p = [...S.pts]; p[i] = v; return M.valid(p, L.W) ? p : null; }, goal = keep(to);
  let p = test(goal);
  S.flat = !p;
  for (let r = 3; !p && near && r < L.W; r += 3) {
    let best = Infinity;
    for (let d = 0; d < 360; d += 10) {
      const v = keep(at(goal, d, r)), q = test(v), far = M.dist(v, goal);
      if (q && far < best) { best = far; p = q; }
    }
  }
  if (p) S.pts = p;
  show();
}
pins.forEach((g, i) => {
  let grab = null;
  // touch-action has no effect on a <g>, so without this the page scrolls instead of the corner moving
  g.addEventListener("touchstart", (e) => { if (S.at <= 2) e.preventDefault(); }, { passive: false });
  g.onpointerdown = (e) => {
    if (S.at > 2 || e.button) return;
    stop();
    const box = stage.getBoundingClientRect(), v = S.pts[i];
    grab = { x: v.x - (e.clientX - box.left), y: v.y - (e.clientY - box.top) };
    g.setPointerCapture(e.pointerId);
    g.focus({ preventScroll: true });
    show();
    e.preventDefault();
  };
  g.onpointermove = (e) => {
    if (!grab) return;
    const box = stage.getBoundingClientRect();
    moveCorner(i, { x: e.clientX - box.left + grab.x, y: e.clientY - box.top + grab.y });
  };
  g.onpointerup = g.onpointercancel = () => { if (grab) { grab = null; S.flat = false; caption(); beep(520, .07); } };
  g.onkeydown = (e) => {
    const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!d || S.at > 2) return;
    e.preventDefault();
    stop();
    const n = e.shiftKey ? 1 : 8;
    moveCorner(i, { x: S.pts[i].x + d[0] * n, y: S.pts[i].y + d[1] * n }, false);
  };
});
function drawShapes() {
  $("#shapes").innerHTML = Object.keys(SHAPES).map((k) => `<button data-shape="${k}">${t(k)}</button>`).join("");
  $$("[data-shape]").forEach((b) => b.onclick = () => {
    stop();
    if (S.at > 2) S.at = S.p = 0;
    S.pts = placeAll(SHAPES[b.dataset.shape]);
    S.flat = false;
    show();
  });
}

/* ---------- Still pictures for the other two tabs ---------- */
// tags: what each corner shows (null for nothing). ticks marks the two equal sides that meet at that corner.
function triangle(el, deg, tags, ticks) {
  const W = Math.min(el.clientWidth, 460), H = W < 400 ? 210 : 250, p = M.fit(M.fromAngles(deg), { x: 32, y: 40, w: W - 64, h: H - 80 });
  const r = Math.max(9, wedgeR(p, 44));
  let s = `<path class="tri" d="${poly(p)}Z"/>`;
  deg.forEach((d, i) => {
    const c = corner(p, i), a = at(p[i], c.from, 20), b = at(p[i], c.from + c.size, 20);
    s += `<path class="piece ${TINT[i]}" d="${tags[i] === "90°" ? `${poly([p[i], a, { x: a.x + b.x - p[i].x, y: a.y + b.y - p[i].y }, b])}Z` : wedge(p[i], c.from, c.size, r)}"/>`;
  });
  s += `<path class="edge" d="${poly(p)}Z"/>`;
  if (ticks !== undefined) [1, 2].forEach((n) => {
    const q = p[(ticks + n) % 3], m = { x: (q.x + p[ticks].x) / 2, y: (q.y + p[ticks].y) / 2 }, d = dirTo(p[ticks], q) + 90;
    s += `<path class="edge" d="M${xy(at(m, d, 9))}L${xy(at(m, d, -9))}"/>`;
  });
  s += tags.map((x, i) => x === null ? "" : pill(outside(p, i, W), x, TINT[i])).join("");
  el.innerHTML = svg(W, H, s, t("picture", { a: tags[0]?.replace("°", "") ?? "?", b: tags[1]?.replace("°", "") ?? "?", c: tags[2]?.replace("°", "") ?? "?" }).replace("x°", "x").replace(/\?°/g, "?"));
}
// Two sides that never meet, when the two angles use up 180° or more
function rays(el, b, c) {
  const W = Math.min(el.clientWidth, 460), H = W < 400 ? 210 : 250, y = H - 44, B = { x: W * .33, y }, C = { x: W * .67, y };
  const ray = (v, d) => { const cx = Math.cos(d * RAD), sy = Math.sin(d * RAD), q = at(v, d, Math.min((v.y - 12) / Math.max(.001, -sy), cx < 0 ? (v.x - 10) / -cx : cx > 0 ? (W - 10 - v.x) / cx : 1e4)); return `${poly([v, q])}M${xy(at(q, d + 150, 13))}L${xy(q)}L${xy(at(q, d - 150, 13))}`; };
  el.innerHTML = svg(W, H, `<path class="edge" d="${poly([B, C])}${ray(B, -b)}${ray(C, c - 180)}"/><path class="piece b" d="${wedge(B, -b, b, 34)}"/><path class="piece c" d="${wedge(C, 180, c, 34)}"/>${pill({ x: B.x, y: y + 24 }, `${b}°`, "b")}${pill({ x: C.x, y: y + 24 }, `${c}°`, "c")}`, t("noMeet"));
}
// Three angles side by side on a line: a gap, a perfect fit, or too much
function fanOf(el, set) {
  const W = Math.min(el.clientWidth, 460), R = 74, s = set.reduce((x, y) => x + y), O = { x: W / 2, y: s > 180 ? 62 : 24 }, H = O.y + R + 44;
  let from = 180, out = `<path class="slot" d="${wedge(O, 0, 180, R)}"/>`;
  const mids = set.map((d, i) => { out += `<path class="piece ${TINT[i]}" d="${wedge(O, from, -d, R)}"/>`; from -= d; return from + d / 2; });
  out += `<path class="base" d="M${O.x - R - 24} ${O.y}H${O.x + R + 24}"/>`;
  out += M.spread(mids, 36, Math.min(12, 170 - s), 168).map((d, i) => pill(besides(O, d, R + 24), `${set[i]}°`, TINT[i])).join("");
  el.innerHTML = svg(W, H, out, t("fan", { s }));
}

/* ---------- Tab 2: Find the missing angle ---------- */
const F = { b: 50, c: 70, step: 0 };
const okNum = (n) => Number.isInteger(n) && n >= 1 && n <= 178;
const cards = (steps, upTo, extra = "") => steps.map((s, i) => `<li class="${i > upTo ? "wait" : i === upTo ? `now${i === steps.length - 1 ? " last" : ""}` : ""}"><span class="t">${i + 1}. ${s.t}</span>${i > upTo ? "" : `<span class="m">${s.m}</span><span class="why">${s.w}</span>`}</li>`).join("") + extra;
function findSteps() {
  const { b, c } = F, s = b + c, x = 180 - s, X = '<b class="a">x</b>', T = '<b class="d">180°</b>', B = `<b class="b">${b}°</b>`, C = `<b class="c">${c}°</b>`;
  return [{ t: t("t1"), m: `${B} + ${C} + ${X} = ${T}`, w: t("w1") },
    { t: t("t2"), m: `${B} + ${C} = ${s}°<br>${s}° + ${X} = ${T}`, w: t("w2", { s }) },
    { t: t("t3"), m: `${X} = ${T} − ${s}°<br>${X} = <b class="a">${x}°</b>`, w: t("w3", { b, c, x }) }];
}
function drawFind() {
  const { b, c, step } = F, typed = okNum(b) && okNum(c), good = typed && b + c < 180;
  $$("#inputs input").forEach((e) => { const v = F[e.dataset.in]; if (document.activeElement !== e) e.value = Number.isNaN(v) ? "" : v; e.setAttribute("aria-invalid", !okNum(v) || (typed && !good)); });
  $$("#inputs button").forEach((e) => { const v = F[e.dataset.go] + +e.dataset.d; e.disabled = !okNum(v); });
  $("#fmsg").textContent = good ? "" : !typed ? t("range") : t(b + c === 180 ? "equal" : "over", { b, c, s: b + c });
  $("#fsteps").innerHTML = good ? cards(findSteps(), step) : "";
  $("#fnext").innerHTML = `<span>${t("stepBtn")}</span>${SimKit.icon("next")}`;
  $("#fnext").hidden = !good || step === 2;
  $("#fnew").classList.toggle("primary", good && step === 2);
  const el = $("#ffig");
  if (!el.clientWidth) return;
  if (good) triangle(el, [180 - b - c, b, c], [step === 2 ? `${180 - b - c}°` : "x", `${b}°`, `${c}°`]);
  else if (typed) rays(el, b, c);
  else el.innerHTML = "";
}
const setAngle = (k, v) => { F[k] = v; F.step = 0; drawFind(); };
function drawInputs() {
  $("#inputs").innerHTML = ["b", "c"].map((k) => { const v = k.toUpperCase(); return `<div class="stepbox ${k}"><label class="name" for="in-${k}">${t("angle", { v })}</label><button data-go="${k}" data-d="-1" aria-label="${t("less", { v })}">${SimKit.icon("down")}</button><input type="text" inputmode="numeric" maxlength="3" autocomplete="off" id="in-${k}" data-in="${k}" aria-describedby="fmsg"><button data-go="${k}" data-d="1" aria-label="${t("more", { v })}">${SimKit.icon("up")}</button></div>`; }).join("");
  $$("#inputs input").forEach((e) => {
    e.oninput = () => setAngle(e.dataset.in, /^\s*\d+\s*$/.test(e.value) ? +e.value : NaN);
    e.onfocus = () => e.select();
  });
  // Hold a button to keep going
  $$("#inputs button").forEach((e) => {
    let timer, held = false;
    const one = () => { const v = F[e.dataset.go] + +e.dataset.d; if (okNum(v)) setAngle(e.dataset.go, v); else clearInterval(timer); };
    const end = () => clearInterval(timer);
    e.onpointerdown = () => { held = false; clearInterval(timer); timer = setTimeout(() => { held = true; timer = setInterval(one, 60); }, 400); };
    e.onpointerup = e.onpointerleave = e.onpointercancel = end;
    e.onclick = () => { if (!held) one(); held = false; };
  });
}
$("#fnext").onclick = () => {
  F.step += 1;
  drawFind();
  if (F.step === 2) { tune([523, 659, 784]); $("#fnew").focus({ preventScroll: true }); }
};
$("#fnew").onclick = () => { do { F.b = M.int(20, 120); F.c = M.int(20, 120); } while (F.b + F.c > 165); F.step = 0; drawFind(); if (!$("#fnext").hidden) $("#fnext").focus({ preventScroll: true }); };

/* ---------- Tab 3: Practice ---------- */
const P = { list: null, n: 0, marks: [], pick: null };
const newRound = () => Object.assign(P, { list: M.round(), n: 0, marks: [], pick: null });
const ASK = { miss: "qMiss", wide: "qMiss", right: "qRight", apex: "qIso", base: "qIso", half: "qHalf", can: "qCan", pick: "qPick" };
const degs = (set) => set.map((n, i) => `<b class="${TINT[i]}">${n}°</b>`);
function reason(q) {
  const { b, c, a, x } = q, s = b + c, X = `<b class="a">x</b>`, sum = (set) => set.reduce((m, n) => m + n), eq = (m, w) => ({ m, w });
  if (q.type === "can") { const n = sum(q.set); return [eq(`${degs(q.set).join(" + ")} = ${n}°`, t(n === 180 ? "eYes" : n < 180 ? "eLess" : "eMore"))]; }
  if (q.type === "pick") return [eq(q.opts.map((o) => `<span class="${sum(o.set) === 180 ? "hit" : ""}">${o.set.map((n) => n + "°").join(" + ")} = ${sum(o.set)}°</span>`).join("<br>"), t("ePick"))];
  if (q.type === "apex") return [eq(`180° − ${a}° = ${180 - a}°`, t("eApex")), eq(`<b class="b">x</b> = ${180 - a}° ÷ 2 = <b class="b">${x}°</b>`, t("eHalf"))];
  if (q.type === "half") return [eq("180° − 90° = 90°", t("eHalf0")), eq(`${X} = 90° ÷ 2 = <b class="a">45°</b>`, t("eHalf"))];
  return [eq(`${b}° + ${c}° = ${s}°`, q.type === "right" ? t("eRight") : q.type === "base" ? t("eBase", { b }) : t("eAdd")), eq(`${X} = 180° − ${s}° = <b class="a">${x}°</b>`, t("eSub"))];
}
function drawPractice() {
  if (!P.list) newRound();
  const right = P.marks.filter(Boolean).length, card = $("#pcard");
  if (P.n === 10) return drawScore(right);
  const q = P.list[P.n], over = P.pick !== null, won = P.pick === q.x, label = (o) => o.set ? o.set.map((n) => n + "°").join(", ") : typeof o.v === "number" ? o.v + "°" : t(o.v);
  card.innerHTML = `<div class="topline"><span>${t("qn", { n: P.n + 1 })}</span><span>${t("score", { n: right })}</span></div>
<div class="dots" aria-hidden="true">${Array.from({ length: 10 }, (_, i) => `<i class="${i < P.marks.length ? (P.marks[i] ? "y" : "n") : i === P.n ? "at" : ""}"></i>`).join("")}</div>
<div id="ask">${t(ASK[q.type])}${q.type === "can" ? `<span class="big">${degs(q.set).join('<span class="plus">, </span>')}</span>` : ""}</div><div class="fig" id="pfig"></div>
<div id="ans" class="${q.type === "pick" ? "wide" : ""}">${q.opts.map((o, i) => `<button class="pick${over ? (o.v === q.x ? " good" : o.v === P.pick ? " wrong" : "") : ""}" data-pick="${i}" ${over ? "disabled" : ""}>${over && o.v === q.x ? "✓ " : over && o.v === P.pick ? "✗ " : ""}${label(o)}</button>`).join("")}</div>
<div id="fb" aria-live="polite"></div>`;
  $$("[data-pick]").forEach((b) => b.onclick = () => answer(q.opts[+b.dataset.pick].v));
  if (over) {
    const note = q.opts.find((o) => o.v === P.pick).note;
    $("#fb").innerHTML = `<div class="note ${won ? "ok" : "no"}"><b>${won ? t("good") : t("bad", { x: label(q.opts.find((o) => o.v === q.x)) })}</b>${note ? ` ${t(note)}` : ""}</div><h3>${t("whyT")}</h3><ol class="steps">${reason(q).map((s) => `<li><span class="m">${s.m}</span><span class="why">${s.w}</span></li>`).join("")}</ol><div class="row"><button class="primary" id="go">${t(P.n === 9 ? "finish" : "nextQ")}</button></div>`;
    $("#go").onclick = () => { P.n += 1; P.pick = null; drawPractice(); ($("[data-pick]") || $("#again")).focus({ preventScroll: true }); card.scrollIntoView({ block: "nearest" }); };
  }
  const el = $("#pfig");
  if (!el.clientWidth) return;
  const X = over ? `${q.x}°` : "x", d = (n) => `${n}°`;
  if (q.type === "apex") triangle(el, q.tri, [d(q.a), X, null], 0);
  else if (q.type === "base") triangle(el, q.tri, [X, d(q.b), null], 0);
  else if (q.type === "half") triangle(el, q.tri, [X, "90°", null], 1);
  else if (q.tri) triangle(el, q.tri, [X, d(q.b), d(q.c)]);
  else if (over) fanOf(el, q.set);
}
function answer(v) {
  const q = P.list[P.n];
  P.pick = v;
  P.marks.push(v === q.x);
  drawPractice();
  if (v === q.x) { tune([523, 659, 784, 1047]); confetti($("#ans .good")); } else tune([330, 262], .18, .14);
  $("#go").focus({ preventScroll: true });
}
function drawScore(right) {
  const stars = right >= 9 ? 3 : right >= 7 ? 2 : right >= 4 ? 1 : 0;
  $("#pcard").innerHTML = `<div class="score"><h2>${t("done")}</h2><div class="stars" aria-hidden="true">${[1, 2, 3].map((i) => `<svg viewBox="0 0 24 24" class="${i <= stars ? "on" : ""}"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3 6.1 20.6l1.3-6.6L2.5 9.4l6.6-.8z"/></svg>`).join("")}</div><p class="say">${t("doneN", { n: right })}</p><button class="primary" id="again">${t("again")}</button></div>`;
  $("#again").onclick = () => { newRound(); drawPractice(); $("[data-pick]").focus({ preventScroll: true }); };
}
function confetti(from) {
  if (calm.matches || !from) return;
  const { left, top, width } = from.getBoundingClientRect(), y = from === stage ? from.getBoundingClientRect().bottom - 140 : top;
  for (let i = 0; i < 26; i += 1) {
    const bit = document.createElement("i");
    bit.className = "bit";
    bit.style.cssText = `left:${left + width / 2}px;top:${y}px;background:${["#3b82f6", "#ffc93c", "#22b573", "#ff8a3d"][i % 4]};--x:${Math.random() * 360 - 180}px;--y:${Math.random() * -220 + 40}px;--r:${Math.random() * 720}deg`;
    bit.onanimationend = () => bit.remove();
    document.body.append(bit);
  }
}

/* ---------- Tabs, guide, language ---------- */
const TABS = ["see", "find", "prac"];
const DRAW = { see: show, find: drawFind, prac: drawPractice };
let open = "see";
function openTab(name) {
  open = name;
  TABS.forEach((s) => { $("#" + s).hidden = s !== name; const b = $("#t-" + s); b.setAttribute("aria-selected", s === name); b.tabIndex = s === name ? 0 : -1; });
  if (name !== "see" && (S.playing || S.p !== S.at)) stop();
  DRAW[name]();                                            // a hidden picture has no width, so draw it now
}
$$(".tab").forEach((b, i) => {
  b.onclick = () => openTab(b.dataset.t);
  b.onkeydown = (e) => {
    const d = { ArrowLeft: 2, ArrowRight: 1 }[e.key];
    if (d) { const n = TABS[(i + d) % 3]; openTab(n); $("#t-" + n).focus(); }
  };
});
$("#guide").onclick = () => $("#gd").showModal();
$("#gx").onclick = () => $("#gd").close();
$("#gd").onclick = (e) => { if (e.target === $("#gd")) $("#gd").close(); };
function setLang(l) {
  LG = CODES.includes(l) ? l : "en";
  document.documentElement.lang = LG;
  $("#lang").value = LG;
  store("triangle-lang", LG);
  $$("[data-i]").forEach((e) => { e.innerHTML = t(e.dataset.i); });
  $$("[data-ia]").forEach((e) => e.setAttribute("aria-label", t(e.dataset.ia)));
  pins.forEach((g, i) => g.setAttribute("aria-label", t("corner", { v: NAMES[i] })));
  $("#gl").innerHTML = [1, 2, 3, 4].map((n) => `<li>${t("g" + n)}</li>`).join("");
  soundText();
  drawShapes();
  drawInputs();
  show();
  drawFind();
  if (P.list || open === "prac") drawPractice();
}
$("#lang").onchange = (e) => setLang(e.target.value);
let wide = 0;
new ResizeObserver(() => { const w = document.querySelector("main").clientWidth; if (w !== wide) { wide = w; DRAW[open](); } }).observe($("main"));
S.W = 0;
S.pts = null;
draw();
setLang(store("triangle-lang") || "en");
}
