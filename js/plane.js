/* A coordinate plane drawn as SVG, shared by Coordinate Plane and Systems of Equations. Load after js/lesson.js. Styles: css/plane.css.
     const P = SimPlane({ G: 6, U: 34 });   G: the axes go from −G to G. U: the size of one square. */
window.SimPlane = ({ G, U, every = 1 }) => {
  const EDGE = G + 1e-9, { minus } = window.SimLesson, PAD = 24, SIZE = 2 * G * U + 2 * PAD, X = (x) => PAD + (x + G) * U, Y = (y) => PAD + (G - y) * U;
  const at = (x, y) => `${X(x).toFixed(1)} ${Y(y).toFixed(1)}`;
  function grid(mini) {
    let s = "";
    for (let i = -G; i <= G; i += 1) s += `<path class="cell" d="M${at(i, -G)}V${Y(G)}M${at(-G, i)}H${X(G)}"/>`;
    s += `<path class="axis" d="M${at(-G - .4, 0)}H${X(G + .4)}M${at(0, -G - .4)}V${Y(G + .4)}"/>`;
    for (let i = -G; i <= G; i += every) if (i && (!mini || i % 2 === 0)) s += `<text x="${X(i)}" y="${Y(0) + 14}">${minus(i)}</text><text x="${X(0) - 13}" y="${Y(i)}">${minus(i)}</text>`;
    return mini ? s : s + `<text class="ax" x="${X(G) + 13}" y="${Y(0) - 15}">x</text><text class="ay" x="${X(0) + 16}" y="${Y(G) - 10}">y</text>`;
  }
  const svg = (s, alt = "", cls = "") => `<svg class="fig plane ${cls}" viewBox="0 0 ${SIZE} ${SIZE}" role="group" aria-label="${alt}">${s}</svg>`;
  const pt = (x, y, cls = "") => `<circle class="pt ${cls}" cx="${X(x)}" cy="${Y(y)}" r="8.5"/>`;
  // A label above a point, or under it in the lower half, so it never covers a walk from the x-axis
  function tag(x, y, text, cls = "") {
    const w = text.length * 5 + 6;
    return `<text class="tag ${cls}" x="${Math.max(w, Math.min(SIZE - w, X(x)))}" y="${Y(y) + (y < 0 ? 25 : -22)}">${text}</text>`;
  }
  // A dot to drag. It works with a mouse, a finger and the arrow keys.
  const grab = (x, y, label) => `<circle class="halo" cx="${X(x)}" cy="${Y(y)}" r="17"/><circle class="grab" data-grab="dot" tabindex="0" role="img" aria-label="${label}" cx="${X(x)}" cy="${Y(y)}" r="24"/>`;
  // The part of y = mx + b that fits on the plane
  function line(m, b, cls) {
    const xs = [-G, G].map((x) => { const y = m * x + b; return Math.abs(y) <= EDGE ? x : (Math.sign(y) * G - b) / m; });
    return Math.abs(b) > G && !m || xs[0] >= xs[1] || xs.some((x) => Math.abs(x) > EDGE) ? "" : `<path class="line ${cls}" d="M${at(xs[0], m * xs[0] + b)}L${at(xs[1], m * xs[1] + b)}"/>`;
  }
  // Drawing again makes new shapes, so the one with the keyboard focus gets it back.
  function put(box, html) {
    const had = box.contains(document.activeElement) && document.activeElement.dataset.grab;
    box.innerHTML = html;
    if (had) box.querySelector(`[data-grab="${had}"]`)?.focus({ preventScroll: true });
  }
  /* moved(name, x, y, first): name is the data-grab of the shape. x and y are not rounded. first is true when the drag starts.
     tapped(x, y): a tap on an empty place. key(name, dx, dy): an arrow key. */
  function drag(box, { moved, tapped, key }) {
    let held = null, dragged = false;
    const where = (e) => { const r = box.firstElementChild.getBoundingClientRect(), k = SIZE / r.width; return [((e.clientX - r.left) * k - PAD) / U - G, G - ((e.clientY - r.top) * k - PAD) / U]; };
    box.addEventListener("touchstart", (e) => { if (e.target.dataset.grab) e.preventDefault(); }, { passive: false });
    box.addEventListener("pointerdown", (e) => { held = e.target.dataset.grab || null; dragged = !!held; if (held) { box.setPointerCapture(e.pointerId); moved(held, ...where(e), true); } });
    box.addEventListener("pointermove", (e) => { if (held) moved(held, ...where(e), false); });
    ["pointerup", "pointercancel"].forEach((n) => box.addEventListener(n, () => { held = null; }));
    if (tapped) box.addEventListener("click", (e) => { if (!dragged) { const [x, y] = where(e); if (Math.abs(x) < G + .5 && Math.abs(y) < G + .5) tapped(x, y); } });
    box.addEventListener("keydown", (e) => {
      const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key], g = e.target.dataset.grab;
      if (d && g) { e.preventDefault(); key(g, ...d); }
    });
  }
  const snap = (v) => Math.max(-G, Math.min(G, Math.round(v))) || 0;
  return { G, X, Y, SIZE, at, grid, svg, pt, tag, grab, line, put, drag, snap };
};
