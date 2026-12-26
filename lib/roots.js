// Grows a root system. Each root is one wandering curve that thins to nothing; a branch leaves along its parent's own
// direction and only then turns away, so there is no elbow and no bulge; and a root that meets another turns aside or stops.
import { random } from "./draw";
import { finish, wander } from "./line";

const STEP = 4, DOWN = Math.PI / 2;

/**
 * Coordinates are relative to where the trunk begins: x to either side, y downwards.
 * Every root knows `born`, how far growth has travelled from the start when it sets out.
 */
export function growRoots({ half, depth, width, seed, fine }) {
  const R = random(seed), cell = 9, taken = new Map(), roots = [];
  const key = (x, y) => Math.round(x / cell) * 4096 + Math.round(y / cell);
  const claim = (id, x, y) => { const k = key(x, y), was = taken.get(k); if (was) was.push(id, x, y); else taken.set(k, [id, x, y]); };
  // the nearest other root within reach, ignoring the ones given
  const crowded = (x, y, gap, own, parent, far) => {
    const n = Math.ceil(gap / cell), cx = Math.round(x / cell), cy = Math.round(y / cell);
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
      const c = taken.get((cx + i) * 4096 + cy + j); if (!c) continue;
      for (let k = 0; k < c.length; k += 3) if (c[k] !== own && !(c[k] === parent && !far) && Math.hypot(c[k + 1] - x, c[k + 2] - y) < gap) return true;
    }
    return false;
  };

  function grow({ parent, from, side, aim, length, level, wide }) {
    const id = roots.length, noise = wander(seed + id * 7 + 3);
    let x = 0, y = 0, a = DOWN, born = 0;
    if (parent) { x = parent.x[from]; y = parent.y[from]; a = Math.atan2(-parent.nx[from], parent.ny[from]) + side * 0.12; born = parent.born + from * STEP; }
    const xs = [x], ys = [y], n = Math.round(length / STEP), gap = level < 2 ? 15 : level < 3 ? 10 : 7, sway = level < 1 ? 0.5 : 0.85;
    const bend = level < 2 ? 0.055 : 0.1;
    let goal = aim;
    const set = aim, ragged = R() * 0.13;
    for (let i = 1; i <= n; i++) {
      const s = i * STEP;
      // ease round to the way it wants to go, wander as it goes, and sink a little with its own weight
      goal += (DOWN - goal) * (level < 2 ? 0.0028 : 0.004);
      a += (goal + noise(s / 46) * sway + noise(s / 15 + 50) * 0.22 - a) * bend * Math.min(1, 0.35 + s / 60);
      const look = gap + 4, px = x + Math.cos(a) * look, py = y + Math.sin(a) * look;
      // the ground is a bowl: at its edge a root simply ends. It never climbs back up to the form
      if (s > 10 && (Math.pow(Math.abs(px / half) ** 2.7 + Math.abs(py / depth) ** 2.7, 1 / 2.7) > 1 - ragged || (py < 24 && a < 0.1))) { if (py < 24 && s < length * 0.5) { goal = level < 2 ? goal * 0.7 + DOWN * 0.3 : goal; a += (DOWN - a) * 0.08; } else break; }
      const free = (b) => !crowded(x + Math.cos(b) * look, y + Math.sin(b) * look, gap, id, parent ? parent.id : -1, s > gap * 2.6);
      if (s > 10 && !free(a)) {
        const turn = [0.35, -0.35, 0.7, -0.7, 1.05, -1.05].find((t) => free(a + t));
        if (turn === undefined || Math.abs(a + turn - set) > 1.5) break;
        a += turn * 0.45; goal += turn * 0.4;
      }
      x += Math.cos(a) * STEP; y += Math.sin(a) * STEP;
      xs.push(x); ys.push(y);
    }
    if (xs.length < (level < 2 ? 9 : 5)) return null;
    const root = Object.assign(finish(xs, ys, STEP), { id, level, born, parent, from, wide: Math.min(wide, parent ? parent.wide * thin(from / parent.n) * 0.8 : wide), noise });
    for (let i = 0; i < root.n; i++) if (!parent || i * STEP > 8) claim(id, root.x[i], root.y[i]);
    roots.push(root);
    return root;
  }

  const tap = grow({ aim: DOWN, length: depth * 0.97, level: 0, wide: width });
  // the big side roots: the highest go out furthest and flattest
  const pairs = fine ? 6 : 5, sides = [];
  for (let i = 0; i < pairs; i++) for (const side of i % 2 ? [1, -1] : [-1, 1]) {
    const down = i / (pairs - 1), from = Math.round((8 + down * depth * 0.52 + (side > 0 ? 9 : 0) + R() * 8) / STEP);
    if (from >= tap.n - 6) continue;
    // side: which way it turns off; with y pointing down, turning right means a smaller angle
    const aim = DOWN - side * (1.4 - down * 0.92 + (R() - 0.5) * 0.12);
    const r = grow({ parent: tap, from, side: -side, aim, length: (half * 1.12 * (1 - down * 0.52) + depth * 0.2) * (0.94 + R() * 0.12), level: 1, wide: width * (0.74 - down * 0.2) });
    if (r) sides.push(r);
  }
  let last = [tap, ...sides];
  for (let level = 2; level <= (fine ? 4 : 3); level++) {
    const next = [];
    // take turns, so no one root fills the ground before its neighbours have started
    const jobs = [];
    for (const parent of last) {
      const every = [0, 0, 40, 28, 25][level] * (fine ? 1 : 0.82);
      let side = R() < 0.5 ? 1 : -1;
      for (let s = level === 2 ? 46 : 22; s < parent.len * 0.93; s += every * (0.6 + R() * 0.8)) { jobs.push({ parent, from: Math.round(s / STEP), side, order: s / parent.len + R() * 0.3 }); if (R() < 0.82) side = -side; }
    }
    jobs.sort((a, b) => a.order - b.order);
    for (const { parent, from, side } of jobs) {
      const rest = parent.len - from * STEP, along = Math.atan2(-parent.nx[from], parent.ny[from]);
      const length = Math.min([0, 0, 230, 110, 46][level] * (fine ? 1 : 0.72), rest * (0.5 + R() * 0.45) + 14);
      const r = grow({ parent, from, side, aim: along + side * (0.62 + R() * 0.45), length, level, wide: [0, 0, 0.36, 0.2, 0.11][level] * width });
      if (r) next.push(r);
    }
    last = next;
  }
  const reach = Math.max(...roots.map((r) => r.born + r.len));
  return { roots, reach };
}

/** How much of its full width a root keeps, from 1 at the base to a hair at the tip. */
export const thin = (k) => Math.pow(Math.max(0, 1 - k), 0.82);
/** The width of a root at s, when only `grown` of it is out of the ground yet. It thickens as it lengthens. */
export const rootWidth = (root, grown) => {
  const start = root.level ? 0.4 : 0.8, age = (start + (1 - start) * Math.min(1, grown / root.len)) * Math.min(1, (root.level ? 0.15 : 0.7) + grown / 45), hair = root.level > 2 ? 0.7 : 0.9;
  return (s) => { const k = s / grown; return (root.wide * age * thin(k) * (1 + root.noise(s / 30 + 9) * 0.09) + hair * Math.min(1, (1 - k) * 9)); };
};
