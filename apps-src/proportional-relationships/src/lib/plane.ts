export interface Bounds {
  x0: number;
  x1: number;
  y0: number;
  y1: number;
  xs: number; // grid step on x
  ys: number; // grid step on y
}

function niceStep(range: number, target: number) {
  const raw = range / target;
  const p = 10 ** Math.floor(Math.log10(raw));
  return [1, 2, 5, 10].map((m) => m * p).find((s) => s >= raw - 1e-9)!;
}

function axis(values: number[], target: number) {
  const lo = Math.min(0, ...values);
  const hi = Math.max(0, ...values);
  const step = niceStep(hi - lo || 1, target);
  // Leave a little room past the last point so it never sits on the edge.
  const end = hi > 0 || lo === 0 ? Math.floor(hi / step + 1e-9) * step + step : 0;
  const start = lo < 0 ? Math.ceil(lo / step - 1e-9) * step - step : 0;
  return { start, end, step };
}

/** A window that fits every point and always includes the origin. */
export function fitBounds(points: { x: number; y: number }[]): Bounds {
  if (points.length === 0) return { x0: 0, x1: 10, xs: 2, y0: 0, y1: 10, ys: 2 };
  const x = axis(points.map((p) => p.x), 5);
  const y = axis(points.map((p) => p.y), 5);
  return { x0: x.start, x1: x.end, xs: x.step, y0: y.start, y1: y.end, ys: y.step };
}

/** Where y = kx + b enters and leaves the window. */
export function clipLine(k: number, b: number, w: Bounds) {
  let a = w.x0;
  let z = w.x1;
  if (k !== 0) {
    const p = (w.y0 - b) / k;
    const q = (w.y1 - b) / k;
    a = Math.max(a, Math.min(p, q));
    z = Math.min(z, Math.max(p, q));
  }
  return { x1: a, y1: k * a + b, x2: z, y2: k * z + b };
}
