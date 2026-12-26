// The small drawing beside each part of the story: one cacao pod, changing as you read.
import { INK, PAPER, SUN, mix, random, span } from "./draw";

let R = random(5);

// the pod, in two halves so it can open. Drawn around 0,0.
const half = u => `M0 -130C${u * 52} -120 ${u * 80} -60 ${u * 78} 4C${u * 76} 70 ${u * 34} 118 0 132C${u * 4} 60 ${u * 4} -60 0 -130Z`;
function podHalf(u) {
  let s = `<path d="${half(u)}" fill="${SUN}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  for (const k of [.36, .68]) s += `<path d="M0 -130C${u * 52 * k} -116 ${u * 80 * k} -60 ${u * 78 * k} 4C${u * 76 * k} 70 ${u * 34 * k} 112 0 132" fill="none" stroke="${INK}" stroke-width="3"/>`;
  for (let i = 0; i < 90; i++) { const y = -105 + R() * 215, x = u * R() * 68 * Math.sqrt(1 - (y / 132) ** 2); s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${u * 4} 3 ${u * 7} 9" stroke="${INK}" stroke-width="1.4" fill="none"/>`; }
  return s;
}

const beans = Array.from({ length: 14 }, (_, i) => {
  const row = Math.floor(i / 2), side = i % 2 ? 1 : -1, a = i / 14 * Math.PI * 2 - Math.PI / 2;
  return { open: [side * 17, -84 + row * 28 + (side > 0 ? 13 : 0), 90 + side * 14], ring: a * 180 / Math.PI + 90 };
});
/** All the parts, ready to be posed. */
export function stage(seed) {
  R = random(seed);
  let rays = ''; for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, r = i % 2 ? 150 : 160; rays += `M${Math.cos(a) * 136} ${Math.sin(a) * 136}L${Math.cos(a) * r} ${Math.sin(a) * r}`; }
  const rings = [178, 190, 204].map((r, i) => `<circle r="${r}" fill="none" stroke="${INK}" stroke-width="${3 - i * .7}"/>`).join('');
  let disc = `<circle r="132" fill="${INK}"/><circle r="114" fill="none" stroke="${PAPER}" stroke-width="2"/><circle r="122" fill="none" stroke="${PAPER}" stroke-width="1"/>`;
  for (let i = 0; i < 220; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * 108; disc += `<path d="M${Math.cos(a) * r} ${Math.sin(a) * r}l${4 + R() * 7} ${-2 - R() * 4}" stroke="${PAPER}" stroke-width="1.2" opacity=".55"/>`; }
  let swirl = 'M0 0'; for (let i = 1; i <= 160; i++) { const a = i / 160 * Math.PI * 7, r = i / 160 * 86; swirl += `L${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }
  const cup = `<circle r="182" fill="${PAPER}" stroke="${INK}" stroke-width="6"/><circle r="168" fill="none" stroke="${INK}" stroke-width="2"/><path d="M106 -34C200 -62 212 62 106 36" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M106 -34C200 -62 212 62 106 36" fill="none" stroke="${PAPER}" stroke-width="20" stroke-linecap="round"/><circle r="128" fill="${PAPER}" stroke="${INK}" stroke-width="8"/><circle r="108" fill="${INK}"/>`;
  return `<circle class="sun" r="136" fill="${SUN}"/><g class="rays"><path d="${rays}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g><g class="rings">${rings}</g><g class="cup">${cup}</g><g class="disc">${disc}<g transform="scale(.42)">${podHalf(-1)}${podHalf(1)}</g></g><g class="swirl"><path d="${swirl}" fill="none" stroke="${PAPER}" stroke-width="4" stroke-linecap="round"/></g><g class="husk"><g class="hl">${podHalf(-1)}</g><g class="hr">${podHalf(1)}</g></g><g class="beans">${beans.map(() => `<g><ellipse rx="19" ry="13" fill="${INK}" stroke="${PAPER}" stroke-width="2"/><path d="M-12 1q12 -7 24 0" fill="none" stroke="${PAPER}" stroke-width="1.4"/></g>`).join('')}</g>`;
}
// t: -1 bud, 0 whole pod, 1 keepers, 2 opened, 3 disc, 4 cup
export function pose(svg, t) {
  const set = (c, at) => { const e = svg.querySelector('.' + c); for (const k in at) e.setAttribute(k, at[k]); };
  const ripe = span(t, -1, 0), gather = span(t, .15, .85), split = span(t, 1.2, 2), press = span(t, 2.25, 2.95), pour = span(t, 3.2, 3.95);
  set('sun', { r: mix(mix(64, 136, ripe), 205, pour) });
  set('rays', { opacity: ripe * (1 - pour), transform: `rotate(${t * 40})` });
  set('rings', { opacity: gather * (1 - press), transform: `rotate(${t * -25}) scale(${mix(.7, 1, gather)})` });
  for (const [c, u] of [['hl', -1], ['hr', 1]]) set(c, { transform: `translate(${u * split * 112} ${split * 14}) rotate(${u * split * 24})` });
  set('husk', { opacity: 1 - span(t, 2.2, 2.6), transform: `rotate(${mix(-30, 0, ripe)}) scale(${mix(.3, 1, ripe) * mix(1, .9, gather * (1 - split))})` });
  svg.querySelectorAll('.beans>g').forEach((g, i) => {
    const b = beans[i];
    g.setAttribute('transform', `translate(${mix(b.open[0], 0, press)} ${mix(b.open[1], 0, press)}) rotate(${mix(b.open[2], b.ring, press)}) scale(${mix(1, .45, press)})`);
    g.setAttribute('opacity', span(t, 1.15, 1.6) * (1 - span(t, 2.7, 2.95)));
  });
  set('disc', { opacity: press * (1 - span(t, 3.3, 3.7)), transform: `scale(${mix(.1, 1, press) * mix(1, .82, pour)}) rotate(${mix(-90, 0, press) + pour * 90})` });
  set('cup', { opacity: span(t, 3.15, 3.6), transform: `scale(${mix(.72, 1, pour)})` });
  set('swirl', { opacity: span(t, 3.55, 4), transform: `rotate(${t * 220}) scale(${mix(.3, 1, pour)})` });
}
