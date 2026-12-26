// The first screen's picture: the logo held in a cacao tree. Pure strings, so the server puts it straight into the page.
// Everything uses the logo's own coordinates: middle at x = 250, sun at 250,230, ground at y = 414.
import { CACAO, MOUNTAINS, POD_BODY, SACBE } from "./logo-paths";
import { INK, SUN, cubic, random } from "./draw";
import { LEAVES, leafParts } from "./leaf";

const VIEW = 'viewBox="0 -4 500 494"';
const deg = (r) => (r * 180) / Math.PI;

const leafSymbol = (i, solid) => {
  const { edge, rib, veins, line, fill } = leafParts(LEAVES[i], solid);
  return `<g id="leaf${solid ? "s" : "o"}${i}"><path d="${edge}" fill="${fill}" stroke="${INK}" stroke-width="2.8" stroke-linejoin="round"/><path d="${rib}" stroke="${line}" stroke-width="2" fill="none" stroke-linecap="round"/><path d="${veins}" stroke="${line}" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>`;
};

// ---------- limbs, for the right-hand side: distances from the middle, mirrored for the left ----------
// p: a chain of cubic curves. on: [limb, how far along it] when it grows out of another. leaves: [from, to, how many]
const WIDE = [
  { p: [[206, 398], [360, 398], [456, 250], [516, 92], [564, -36], [596, -150], [536, -296]], w: [25, 3], leaves: [0.3, 0.98, 13], size: [70, 112] },
  { p: [[196, 402], [350, 412], [480, 352], [640, 354], [770, 354], [862, 322], [980, 268]], w: [19, 3], leaves: [0.26, 0.98, 13], size: [74, 118] },
  { on: [0, 0.2], p: [[372, 250], [392, 190], [366, 104]], w: [7, 2], leaves: [0.3, 0.98, 5], size: [58, 76] },
  { on: [0, 0.45], p: [[640, 72], [730, 96], [866, 178]], w: [10, 2.2], leaves: [0.22, 0.98, 8], size: [70, 104], back: true },
  { on: [0, 0.63], p: [[656, -92], [744, -98], [900, -34]], w: [9, 2.2], leaves: [0.22, 0.98, 8], size: [70, 102], back: true },
  { on: [0, 0.81], p: [[636, -218], [724, -262], [880, -222]], w: [7, 2], leaves: [0.22, 0.98, 8], size: [64, 94], back: true },
];
const TALL = [
  { p: [[196, 403], [312, 400], [362, 296], [338, 150], [328, 84], [300, 24], [226, 10]], w: [16, 2.4], leaves: [0.26, 0.98, 11], size: [54, 82] },
  { p: [[190, 406], [290, 414], [350, 352], [480, 356]], w: [13, 2.6], leaves: [0.3, 0.98, 6], size: [60, 90] },
  { on: [0, 0.44], p: [[380, 214], [430, 214], [490, 262]], w: [7, 2], leaves: [0.2, 0.98, 5], size: [56, 76], back: true },
  { on: [0, 0.66], p: [[372, 84], [418, 76], [480, 116]], w: [6, 1.8], leaves: [0.2, 0.98, 5], size: [52, 72], back: true },
];
const FRUIT = {
  wide: [[0, 0.3, 0.38], [1, 0.4, 0.36], [1, 0.74, 0.29], [3, 0.6, 0.31], [4, 0.46, 0.28]],
  tall: [[0, 0.34, 0.3], [1, 0.66, 0.29], [2, 0.6, 0.22]],
};

function chain(p) {
  const pts = [];
  for (let i = 0; i + 3 < p.length; i += 3) for (let k = i ? 1 : 0; k <= 24; k++) pts.push(cubic(p[i], p[i + 1], p[i + 2], p[i + 3], k / 24));
  const run = [0];
  for (let i = 1; i < pts.length; i++) run.push(run[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const len = run.at(-1);
  const at = (t) => {
    const s = t * len; let i = run.findIndex((v) => v >= s); if (i < 1) i = 1;
    const k = (s - run[i - 1]) / (run[i] - run[i - 1] || 1), [a, b] = [pts[i - 1], pts[i]];
    return { x: a[0] + (b[0] - a[0]) * k, y: a[1] + (b[1] - a[1]) * k, dir: Math.atan2(b[1] - a[1], b[0] - a[0]) };
  };
  return { len, at };
}

// the outline of a tapering limb: the same curves, pushed out to either side by half its width
function taper(p, thick, thin, X) {
  const n = (p.length - 1) / 3, sides = [[], []];
  for (let i = 0; i < n; i++) {
    const q = p.slice(i * 3, i * 3 + 4), wide = (k) => (thick + (thin - thick) * ((i + k / 3) / n)) / 2;
    q.forEach(([x, y], k) => {
      if (i && !k) return;
      const [a, b] = k < 2 ? [q[0], q[1]] : [q[2], q[3]], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = (-(b[1] - a[1]) / l) * wide(k), ny = ((b[0] - a[0]) / l) * wide(k);
      sides[0].push([x + nx, y + ny]); sides[1].push([x - nx, y - ny]);
    });
  }
  const run = (s) => s.map(([x, y], i) => (i ? (i % 3 === 1 ? "C" : " ") : "") + `${X(x)} ${y.toFixed(1)}`).join("");
  return `M${run(sides[0])}L${run(sides[1].reverse())}Z`;
}

// growth: every limb lengthens at the same pace, and nothing opens before the wood has reached it
const SPROUT = 1.12, PACE = 820;

// where nothing may grow: over the words, across the sun, or through the lettering
const keepOut = {
  wide: (x, y) => (Math.abs(x) < 486 && y < 16) || Math.hypot(x, y - 230) < 247 || (Math.abs(x) < 262 && y > 404) || y < -386,
  tall: (x, y) => y < -2 || Math.hypot(x, y - 230) < 243 || (Math.abs(x) < 258 && y > 404),
};

function tree(kind) {
  const R = random(kind === "wide" ? 41 : 17), limbs = kind === "wide" ? WIDE : TALL, blocked = keepOut[kind];
  const wood = ["", ""], green = ["", ""], fruit = [];
  for (const side of [1, -1]) {
    const grown = [];
    limbs.forEach((limb, n) => {
      const parent = limb.on && grown[limb.on[0]], root = parent && parent.at(limb.on[1]);
      // the two sides are close, not mirror images
      const shake = (q, i) => (i === 0 ? q : [q[0] + (R() - 0.5) * 26, q[1] + (R() - 0.5) * 22]);
      const p = [...(root ? [[root.x, root.y]] : []), ...limb.p.map((q, i) => (root ? shake(q, i + 1) : shake(q, i)))];
      const line = chain(p), start = parent ? parent.start + (parent.len * limb.on[1]) / PACE : SPROUT + n * 0.05, took = line.len / PACE;
      grown.push({ ...line, start });
      const X = (x) => (250 + side * x).toFixed(1), layer = limb.back ? 0 : 1, id = `${kind[0]}${n}${side > 0 ? "r" : "l"}`;
      // while it grows: six strokes on one curve, each a little shorter and thicker than the last. Once grown: the true taper
      const d = `M${X(p[0][0])} ${p[0][1].toFixed(1)}` + p.slice(1).map((q, i) => (i % 3 ? " " : "C") + `${X(q[0])} ${q[1].toFixed(1)}`).join(""), [thick, thin] = limb.w;
      let strokes = `<g style="--f:1;stroke-width:${(thin * 0.8).toFixed(1)}" stroke-linecap="round"><path id="${id}" pathLength="1" d="${d}"/></g>`;
      for (let k = 1; k < 6; k++) strokes += `<use href="#${id}" style="--f:${(1 - k / 6).toFixed(3)};stroke-width:${((thin + ((thick - thin) * k) / 6) * 0.86).toFixed(1)}"/>`;
      wood[layer] += `<g class="limb" style="--at:${start.toFixed(2)}s;--for:${took.toFixed(2)}s">${strokes}<path class="grown" d="${taper(p, thick, thin, X)}"/></g>`;

      const [from, to, count] = limb.leaves, placed = [];
      for (let i = 0; i <= count; i++) {
        const last = i === count, t = last ? 1 : from + ((to - from) * (i + (R() - 0.5) * 0.5)) / count, q = line.at(Math.min(1, t));
        for (const turn of last ? [0] : [i % 2 ? 1 : -1, i % 2 ? -1 : 1]) {
          if (!last && turn === (i % 2 ? -1 : 1) && R() < 0.42) continue;
          for (let tries = 0; tries < 4; tries++) {
            let a = q.dir + turn * (0.62 + R() * 0.5);
            // leaves are heavy: they lean towards the ground
            a += Math.sin(Math.PI / 2 - a) * 0.3;
            const size = (limb.size[0] + R() * (limb.size[1] - limb.size[0])) * (1 - tries * 0.14), at = (k, off) => [q.x + Math.cos(a) * size * k - Math.sin(a) * off, q.y + Math.sin(a) * size * k + Math.cos(a) * off];
            if ([[1.05, 0], [0.75, size * 0.2], [0.75, -size * 0.2], [0.4, size * 0.27], [0.4, -size * 0.27]].some(([k, off]) => blocked(...at(k, off)))) continue;
            const [mx, my] = at(0.55, 0);
            if (placed.some(([x, y]) => Math.hypot(x - mx, y - my) < size * 0.36)) continue;
            placed.push([mx, my]);
            const solid = limb.back ? R() < 0.16 : R() < 0.44, turned = side > 0 ? deg(a) : 180 - deg(a);
            const open = start + took * t + 0.06 + R() * 0.12;
            green[layer] += `<g transform="translate(${X(q.x)} ${q.y.toFixed(1)}) rotate(${turned.toFixed(0)}) scale(${(size / 100).toFixed(2)}${side < 0 ? ` ${(-size / 100).toFixed(2)}` : ""})"><use href="#leaf${solid ? "s" : "o"}${R() < 0.5 ? 0 : 1}" class="leaf" style="--at:${open.toFixed(2)}s"/></g>`;
            break;
          }
        }
      }
      for (const [on, t, k] of FRUIT[kind]) {
        if (on !== n || (side < 0 && R() < 0.12)) continue;
        const q = line.at(t + (R() - 0.5) * 0.06);
        fruit.push(`<g transform="translate(${X(q.x)} ${(q.y - 2).toFixed(1)}) rotate(${((R() - 0.5) * 12).toFixed(0)}) scale(${k})"><use href="#fruit" class="fruit" style="--at:${(start + took * t + 0.7 + R() * 0.25).toFixed(2)}s"/></g>`);
      }
    });
  }
  const layer = (i, more = "") => `<svg class="${i ? "near" : "far"}" ${VIEW}><g fill="none" stroke="${INK}">${wood[i]}</g>${green[i]}${more}</svg>`;
  return `<div class="${kind}">${layer(0)}${layer(1, fruit.join(""))}</div>`;
}

// the leaves nearest to you: huge, black, and cut off by the corners of the screen
const corner = (side) => `<svg class="edge ${side}" viewBox="0 0 240 240">${[[-34, 118, -52, 1.75, 2.02], [-30, 214, -24, 2.05, 1.9], [40, 268, -62, 1.7, 2.14]].map(([x, y, a, k, at], i) => `<g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><use href="#leafs${i % 2}" class="leaf" style="--at:${at}s"/></g>`).join("")}</svg>`;

const rays = () => {
  let d = "";
  for (let i = 0; i < 64; i++) { const a = (i / 64) * Math.PI * 2, far = i % 2 ? 214 : 232; d += `M${(250 + Math.cos(a) * 200).toFixed(1)} ${(230 + Math.sin(a) * 200).toFixed(1)}L${(250 + Math.cos(a) * far).toFixed(1)} ${(230 + Math.sin(a) * far).toFixed(1)}`; }
  return d;
};
export const SUN_SHAPE = "M211.4 414A188 188 0 1 1 288.6 414Z";
const POD = `<path d="${POD_BODY}" fill="${SUN}"/><image href="/site/pod-ink.webp" x="178" y="100" width="140" height="256"/>`;

/** Behind the words: the tree. In front of them, for the first second only: the night. Then the logo. */
export function heroPicture() {
  const symbols = `<svg width="0" height="0" class="kit" aria-hidden="true"><defs>${[0, 1].map((i) => leafSymbol(i, false) + leafSymbol(i, true)).join("")}<g id="fruit"><path d="M0-6V14" stroke="${INK}" stroke-width="14"/><g transform="translate(-262 -98)"><path d="${POD_BODY}" fill="${SUN}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><image href="/site/pod-ink.webp" x="178" y="100" width="140" height="256"/></g></g></defs></svg>`;
  return `${symbols}<div class="fit back"><div class="box">${tree("wide")}${tree("tall")}</div>${corner("west")}${corner("east")}</div>
<div class="fit front"><div class="box"><div class="night"></div><i class="horizon"></i>
<div class="sky"><svg class="rays" ${VIEW}><path d="${rays()}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></svg><svg class="sun" ${VIEW}><circle cx="250" cy="230" r="188" fill="${SUN}"/></svg><svg class="pod" ${VIEW}>${POD}</svg></div>
<svg class="land" ${VIEW} fill="${INK}" fill-rule="evenodd"><path d="${MOUNTAINS}"/><g class="sacbe"><path d="${SACBE}"/></g><g class="cacao-word"><path d="${CACAO}"/></g></svg></div></div>`;
}

/** The whole mark, small, for the header. */
export const markPicture = () => `<path d="${SUN_SHAPE}" fill="${SUN}"/>${POD}<path d="${MOUNTAINS}" fill-rule="evenodd"/>`;
export const wordPicture = () => `<path d="${SACBE}${CACAO}" fill-rule="evenodd"/>`;
