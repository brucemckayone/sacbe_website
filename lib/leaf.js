// Cacao leaves: long, with a drip tip.
import { INK, PAPER, clamp, cubic } from "./draw";

// each edge is a run of cubic curves from the stalk along the top to the tip, and back along the bottom
export const LEAVES = [
  { edge: [[0, 0], [13, -19], [44, -31], [71, -19], [84, -12], [91, -5], [103, -4], [91, 2], [84, 11], [67, 18], [42, 27], [14, 17], [0, 0]], rib: [0, -3, -3, -4] },
  { edge: [[0, 0], [15, -15], [40, -25], [67, -19], [83, -14], [90, -3], [103, 5], [89, 5], [80, 13], [65, 17], [41, 24], [12, 19], [0, 0]], rib: [0, -1, -1, 4] },
];
const curve = (p) => `M${p[0]}` + p.slice(1).map((q, i) => (i % 3 ? " " : "C") + q.join(" ")).join("");
/** The paths of one leaf, 100 long, lying to the right of its stalk. solid: black with pale veins. */
export function leafParts({ edge, rib }, solid) {
  const line = solid ? PAPER : INK;
  // how far the edge is from the middle at x, so a vein always stops inside the leaf
  const outline = [];
  for (let i = 0; i + 3 < edge.length; i += 3) for (let k = 0; k <= 16; k++) outline.push([i < 6, ...cubic(edge[i], edge[i + 1], edge[i + 2], edge[i + 3], k / 16)]);
  const reach = (x, top) => outline.filter((o) => o[0] === top).reduce((best, o) => (Math.abs(o[1] - x) < Math.abs(best[1] - x) ? o : best))[2];
  const ribAt = (x) => cubic([0, rib[0]], [30, rib[1]], [64, rib[2]], [97, rib[3]], clamp(x / 97))[1];
  let veins = "";
  for (let i = 0; i < 6; i++) for (const top of [true, false]) {
    const x = 11 + i * 12.5 + (top ? 0 : 4), y = ribAt(x), run = 12 - i * 0.6, end = y + (reach(x + run, top) - y) * 0.7;
    veins += `M${x} ${y.toFixed(1)}q${(run * 0.45).toFixed(1)} ${((end - y) * 0.42).toFixed(1)} ${run.toFixed(1)} ${(end - y).toFixed(1)}`;
  }
  return { edge: `${curve(edge)}Z`, rib: `M0 0C30 ${rib[1]} 64 ${rib[2]} ${solid ? 93 : 98} ${rib[3]}`, veins, line, fill: solid ? INK : PAPER };
}
