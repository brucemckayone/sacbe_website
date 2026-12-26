// Lines that swell and taper. A line is points an even step apart, with the direction at each one.
import { random } from "./draw";

/** Smooth wandering between -1 and 1: the same place always gives the same answer. */
export function wander(seed) {
  const R = random(seed), v = Array.from({ length: 256 }, () => R() * 2 - 1);
  return (x) => { const i = Math.floor(x), f = x - i, k = f * f * (3 - 2 * f); return v[i & 255] * (1 - k) + v[(i + 1) & 255] * k; };
}

/** Turns any run of points into a line with even steps. */
export function even(points, step) {
  const xs = [points[0][0]], ys = [points[0][1]];
  let left = step;
  for (let i = 1; i < points.length; i++) {
    let [ax, ay] = points[i - 1]; const [bx, by] = points[i];
    let d = Math.hypot(bx - ax, by - ay);
    while (d >= left && d > 0) { const k = left / d; ax += (bx - ax) * k; ay += (by - ay) * k; xs.push(ax); ys.push(ay); d -= left; left = step; }
    left -= d;
  }
  // never fall short of the end by more than a hair
  const [ex, ey] = points.at(-1); if (Math.hypot(ex - xs.at(-1), ey - ys.at(-1)) > step * 0.35) { xs.push(ex); ys.push(ey); }
  return finish(xs, ys, step);
}
export function finish(xs, ys, step) {
  const n = xs.length, nx = new Float32Array(n), ny = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - 1), b = Math.min(n - 1, i + 1), dx = xs[b] - xs[a], dy = ys[b] - ys[a], l = Math.hypot(dx, dy) || 1;
    nx[i] = -dy / l; ny[i] = dx / l;
  }
  return { x: Float32Array.from(xs), y: Float32Array.from(ys), nx, ny, n, step, len: (n - 1) * step };
}

/** Cubic curves through the points, always leaving and arriving vertically, as falling water does. */
export function falling(points) {
  const out = [points[0]];
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1], [bx, by] = points[i], h = (by - ay) / 2, n = Math.max(8, Math.ceil(Math.hypot(bx - ax, by - ay) / 6));
    for (let k = 1; k <= n; k++) { const t = k / n, u = 1 - t, c0 = u * u * u, c1 = 3 * u * u * t, c2 = 3 * u * t * t, c3 = t * t * t; out.push([ax * (c0 + c1) + bx * (c2 + c3), ay * c0 + (ay + h) * c1 + (by - h) * c2 + by * c3]); }
  }
  return out;
}
export function cubicRun(a, b, c, d, n = 24) {
  return Array.from({ length: n + 1 }, (_, k) => { const t = k / n, u = 1 - t; return [0, 1].map((i) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); });
}

/** Adds the shape of a line between two distances along it to a path. width(s) is the full width there; shift(s) moves it sideways. */
export function ribbon(path, line, from, to, width, shift) {
  const { x, y, nx, ny, n, step } = line;
  const a = Math.max(0, from / step), b = Math.min(n - 1, to / step);
  if (b - a < 0.05) return;
  const first = Math.floor(a), last = Math.ceil(b), back = [];
  for (let i = first; i <= last; i++) {
    const p = Math.min(b, Math.max(a, i)), j = Math.min(n - 2, Math.floor(p)), k = p - j, s = p * step;
    const px = x[j] + (x[j + 1] - x[j]) * k, py = y[j] + (y[j + 1] - y[j]) * k, ux = nx[j] + (nx[j + 1] - nx[j]) * k, uy = ny[j] + (ny[j + 1] - ny[j]) * k;
    const w = width(s) / 2, o = shift ? shift(s) : 0;
    const X = px + ux * (o + w), Y = py + uy * (o + w);
    if (i === first) path.moveTo(X, Y); else path.lineTo(X, Y);
    back.push(px + ux * (o - w), py + uy * (o - w));
  }
  for (let i = back.length - 2; i >= 0; i -= 2) path.lineTo(back[i], back[i + 1]);
  path.closePath();
}
/** Where a line is at a distance along it. */
export function pointAt(line, s) {
  const p = Math.min(line.n - 1, Math.max(0, s / line.step)), j = Math.min(line.n - 2, Math.floor(p)), k = p - j;
  return { x: line.x[j] + (line.x[j + 1] - line.x[j]) * k, y: line.y[j] + (line.y[j + 1] - line.y[j]) * k, nx: line.nx[j], ny: line.ny[j] };
}
