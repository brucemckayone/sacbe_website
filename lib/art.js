// @ts-nocheck
// The drawings and their movement. Draws into the empty <svg> elements the page renders.
export default function art() {
let seed = 5;
const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const INK = '#000', SUN = '#f9a72a', PAPER = '#f6ead2';
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = v => v * v * (3 - 2 * v);
const span = (t, a, b) => ease(clamp((t - a) / (b - a)));
const mix = (a, b, k) => a + (b - a) * k;

// an engraved leaf, drawn pointing right from its stalk at 0,0
function leafShape(len, solid) {
  const w = len * .25, fg = solid ? PAPER : INK;
  let s = `<path d="M0 0C${len * .25} ${-w} ${len * .7} ${-w} ${len} 0C${len * .7} ${w} ${len * .25} ${w} 0 0Z" fill="${solid ? INK : PAPER}" stroke="${INK}" stroke-width="2.2"/><path d="M0 0L${len * .9} 0" stroke="${fg}" stroke-width="1.4"/>`;
  for (let i = 1; i < 6; i++) { const x = len * i / 7.5, h = w * .62 * Math.sin(Math.PI * (i + 1) / 8); s += `<path d="M${x} 0q${len * .08} ${-h * .5} ${len * .15} ${-h}M${x} 0q${len * .08} ${h * .5} ${len * .15} ${h}" stroke="${fg}" stroke-width="1" fill="none"/>`; }
  return s;
}
const leafAt = (x, y, len, deg, solid, cls = 'leaf on') => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${deg.toFixed(0)})"><g class="${cls}">${leafShape(len, solid)}</g></g>`;

// the pod, in two halves so it can open. Drawn around 0,0.
const half = u => `M0 -130C${u * 52} -120 ${u * 80} -60 ${u * 78} 4C${u * 76} 70 ${u * 34} 118 0 132C${u * 4} 60 ${u * 4} -60 0 -130Z`;
function podHalf(u) {
  let s = `<path d="${half(u)}" fill="${SUN}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  for (const k of [.36, .68]) s += `<path d="M0 -130C${u * 52 * k} -116 ${u * 80 * k} -60 ${u * 78 * k} 4C${u * 76 * k} 70 ${u * 34 * k} 112 0 132" fill="none" stroke="${INK}" stroke-width="3"/>`;
  for (let i = 0; i < 90; i++) { const y = -105 + R() * 215, x = u * R() * 68 * Math.sqrt(1 - (y / 132) ** 2); s += `<path d="M${x.toFixed(1)} ${y.toFixed(1)}q${u * 4} 3 ${u * 7} 9" stroke="${INK}" stroke-width="1.4" fill="none"/>`; }
  return s;
}
const wholePod = (x, y, k, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${k})">${podHalf(-1)}${podHalf(1)}</g>`;

// ---------- the crown of the tree, above the headline ----------
function crown() {
  let s = `<circle cx="500" cy="190" r="112" fill="${SUN}"/>`;
  const limbs = [[[500, 330], [500, 232], [390, 190], [210, 196]], [[500, 330], [505, 220], [620, 170], [800, 190]], [[500, 300], [498, 190], [430, 110], [335, 82]], [[500, 300], [505, 190], [575, 105], [680, 76]], [[500, 260], [500, 180], [500, 110], [500, 62]]];
  const at = (p, t) => [0, 1].map(i => (1 - t) ** 3 * p[0][i] + 3 * (1 - t) ** 2 * t * p[1][i] + 3 * (1 - t) * t * t * p[2][i] + t ** 3 * p[3][i]);
  for (const p of limbs) {
    for (let t = .28; t <= 1; t += .085) for (const side of [-1, 1]) { const [x, y] = at(p, t), [a, b] = at(p, Math.max(0, t - .03)), dir = Math.atan2(y - b, x - a) * 180 / Math.PI; s += leafAt(x, y, 46 + R() * 34, dir + side * (35 + R() * 40), R() > .62); }
    s += `<path d="M${p[0]}C${p[1]} ${p[2]} ${p[3]}" fill="none" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`;
    const [ex, ey] = at(p, 1); s += leafAt(ex, ey, 56, Math.atan2(ey - p[2][1], ex - p[2][0]) * 180 / Math.PI, true);
  }
  for (const [x, y, k, r] of [[330, 236, .3, 6], [668, 228, .34, -5], [432, 156, .24, 3], [600, 138, .22, -4], [226, 236, .22, 8]]) s += `<path d="M${x} ${y - 40 * k / .3}l0 -14" stroke="${INK}" stroke-width="4"/>` + wholePod(x, y, k, r);
  return s;
}

// ---------- one small drawing beside each part of the story ----------
const beans = Array.from({ length: 14 }, (_, i) => {
  const row = Math.floor(i / 2), side = i % 2 ? 1 : -1, a = i / 14 * Math.PI * 2 - Math.PI / 2;
  return { open: [side * 17, -84 + row * 28 + (side > 0 ? 13 : 0), 90 + side * 14], ring: a * 180 / Math.PI + 90 };
});
function stage() {
  let rays = ''; for (let i = 0; i < 72; i++) { const a = i / 72 * Math.PI * 2, r = i % 2 ? 150 : 160; rays += `M${Math.cos(a) * 136} ${Math.sin(a) * 136}L${Math.cos(a) * r} ${Math.sin(a) * r}`; }
  const rings = [178, 190, 204].map((r, i) => `<circle r="${r}" fill="none" stroke="${INK}" stroke-width="${3 - i * .7}"/>`).join('');
  let disc = `<circle r="132" fill="${INK}"/><circle r="114" fill="none" stroke="${PAPER}" stroke-width="2"/><circle r="122" fill="none" stroke="${PAPER}" stroke-width="1"/>`;
  for (let i = 0; i < 220; i++) { const a = R() * 6.283, r = Math.sqrt(R()) * 108; disc += `<path d="M${Math.cos(a) * r} ${Math.sin(a) * r}l${4 + R() * 7} ${-2 - R() * 4}" stroke="${PAPER}" stroke-width="1.2" opacity=".55"/>`; }
  let swirl = 'M0 0'; for (let i = 1; i <= 160; i++) { const a = i / 160 * Math.PI * 7, r = i / 160 * 86; swirl += `L${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }
  const cup = `<circle r="182" fill="${PAPER}" stroke="${INK}" stroke-width="6"/><circle r="168" fill="none" stroke="${INK}" stroke-width="2"/><path d="M106 -34C200 -62 212 62 106 36" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M106 -34C200 -62 212 62 106 36" fill="none" stroke="${PAPER}" stroke-width="20" stroke-linecap="round"/><circle r="128" fill="${PAPER}" stroke="${INK}" stroke-width="8"/><circle r="108" fill="${INK}"/>`;
  return `<circle class="sun" r="136" fill="${SUN}"/><g class="rays"><path d="${rays}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g><g class="rings">${rings}</g><g class="cup">${cup}</g><g class="disc">${disc}<g transform="scale(.42)">${podHalf(-1)}${podHalf(1)}</g></g><g class="swirl"><path d="${swirl}" fill="none" stroke="${PAPER}" stroke-width="4" stroke-linecap="round"/></g><g class="husk"><g class="hl">${podHalf(-1)}</g><g class="hr">${podHalf(1)}</g></g><g class="beans">${beans.map(() => `<g><ellipse rx="19" ry="13" fill="${INK}" stroke="${PAPER}" stroke-width="2"/><path d="M-12 1q12 -7 24 0" fill="none" stroke="${PAPER}" stroke-width="1.4"/></g>`).join('')}</g>`;
}
// t: -1 bud, 0 whole pod, 1 keepers, 2 opened, 3 disc, 4 cup
function pose(svg, t) {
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

// ---------- the root that runs like a river from the tree to the last roots ----------
const NS = 'http://www.w3.org/2000/svg';
const smooth = pts => { let d = `M${pts[0]}`; for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], c = pts[i], h = (c[1] - a[1]) / 2; d += `C${a[0]} ${a[1] + h} ${c[0]} ${c[1] - h} ${c[0]} ${c[1]}`; } return d; };
let reveal, main, total = 0, samples = [], arms = [], rootsAt = 0;
function lay() {
  const flow = $('.flow'), svg = $('#river'); if (!svg) return;
  const box = flow.getBoundingClientRect(), W = box.width, H = box.height, phone = W < 720;
  const rel = el => { const r = el.getBoundingClientRect(); return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, w: r.width, h: r.height, top: r.top - box.top }; };
  seed = 29;
  const mid = W / 2, w = phone ? 12 : 20, amp = phone ? 9 : 26, left = phone ? 22 : mid;
  const crown = rel($('.crown')), rootTop = rel($('.roots .space')).top;
  const scale = crown.w / $('#crown').viewBox.baseVal.width, spring = crown.top + (388 + 10) * scale;
  const pts = [[mid, spring], [mid, spring + 90 * scale], [mid, rel($('.hero .foot')).top + 30]];
  // meander between the words and the drawings, leaning towards each drawing it feeds
  const marks = [...$$('.chapter'), ...$$('.branch')];
  marks.forEach((m, i) => { const r = rel(m), v = m.querySelector('.vig'), u = v ? Math.sign(rel(v).x - mid) || 1 : i % 2 ? 1 : -1;
    const y = v ? rel(v).y - rel(v).h * .62 : r.y; pts.push([phone ? left + (i % 2 ? 6 : -6) : mid + u * 34, y]); if (v && !phone) pts.push([mid - u * 30, rel(v).y + r.h * .3]); });
  pts.push([mid, rootTop + 30]);
  const d = smooth(pts);
  const probe = document.createElementNS(NS, 'path'); probe.setAttribute('d', d); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.replaceChildren(probe);
  total = probe.getTotalLength();
  const at = l => probe.getPointAtLength(clamp(l, 0, total));
  samples = []; for (let l = 0; l <= total; l += 10) samples.push([at(l).y, l]);
  // thinner roots weaving around the main one
  const strand = (phase, freq, far) => { let s = 'M'; for (let l = 0; l <= total; l += 9) { const p = at(l), q = at(l + 2), a = at(l - 2), nx = -(q.y - a.y), ny = q.x - a.x, n = Math.hypot(nx, ny) || 1, k = Math.sin(l * freq + phase) * far * Math.min(1, Math.max(0, l - 90) / 220, (total - l) / 200); s += `${(p.x + nx / n * k).toFixed(1)} ${(p.y + ny / n * k).toFixed(1)}L`; } return s.slice(0, -1); };
  let hairs = '';
  for (let l = 190; l < total - 90; l += phone ? 62 : 48) { const p = at(l), u = R() > .5 ? 1 : -1, len = (phone ? 12 : 34) + R() * (phone ? 12 : 40), x = p.x + u * len, y = p.y + len * (.4 + R() * .7);
    hairs += `<path data-y="${p.y}" pathLength="1" d="M${p.x} ${p.y}Q${p.x + u * len * .8} ${p.y + 4} ${x} ${y}m0 0q${u * 3} ${len * .25} ${u * len * .35} ${len * .4}M${p.x + u * len * .6} ${p.y + len * .2}q${u * 4} ${len * .3} ${-u * 2} ${len * .55}"/>`; }
  // a tendril leaves the river, reaches each drawing and curls round it
  let tendrils = ''; const vigs = $$('.vig');
  vigs.forEach(v => {
    const c = rel(v), r = c.w * (phone ? .5 : .51), u = Math.sign(c.x - mid) || 1;
    let from = samples.find(s => s[0] >= c.y - c.h * (phone ? .55 : .42)) || samples.at(-1); const p = at(from[1]);
    const a0 = phone ? Math.PI * 1.08 : u > 0 ? Math.PI * 1.12 : -Math.PI * .12, turn = phone ? -1 : u > 0 ? 1 : -1;
    const sx = c.x + Math.cos(a0) * r, sy = c.y + Math.sin(a0) * r;
    let t = `M${p.x} ${p.y}C${p.x} ${p.y + 46} ${sx - Math.sin(a0) * -turn * 46} ${sy + Math.cos(a0) * -turn * 46} ${sx} ${sy}`;
    for (let i = 1; i <= 60; i++) { const k = i / 60, a = a0 + turn * k * Math.PI * 1.55, rr = r + Math.sin(k * 17) * 2.5 + k * 9; t += `L${(c.x + Math.cos(a) * rr).toFixed(1)} ${(c.y + Math.sin(a) * rr).toFixed(1)}`; }
    tendrils += `<g class="arm" data-from="${p.y}"><path pathLength="1" d="${t}" stroke="${INK}" stroke-width="${phone ? 4 : 6}"/><path pathLength="1" d="${t}" stroke="${PAPER}" stroke-width="1"/></g>`;
  });
  const end = pts.at(-1); let roots = '';
  const root = (x, y, a, len, wd) => { if (len < 16) return; const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len; roots += `<path d="M${x.toFixed(0)} ${y.toFixed(0)}Q${((x + x2) / 2 + (R() - .5) * len * .4).toFixed(0)} ${((y + y2) / 2).toFixed(0)} ${x2.toFixed(0)} ${y2.toFixed(0)}" stroke="${INK}" stroke-width="${wd.toFixed(1)}" fill="none" stroke-linecap="round"/>`; root(x2, y2, a - .25 - R() * .45, len * .74, wd * .66); root(x2, y2, a + .25 + R() * .45, len * .74, wd * .66); };
  const spread = phone ? 48 : 86;
  for (const a of [.3, 1.1, Math.PI / 2, 2.05, 2.85]) root(end[0], end[1] - 4, a, spread * (a === Math.PI / 2 ? .8 : 1), w * .75);
  rootsAt = rootTop;
  svg.innerHTML = `<defs><mask id="grown" maskUnits="userSpaceOnUse" x="0" y="0" width="${W}" height="${H}"><path id="reveal" d="${d}" fill="none" stroke="#fff" stroke-width="${amp * 2 + w}" stroke-linecap="round"/></mask></defs>
<g fill="none" stroke-linecap="round" stroke-linejoin="round"><g mask="url(#grown)"><path d="${strand(0, .021, amp)}" stroke="${INK}" stroke-width="${w * .3}"/><path d="${strand(2.4, .013, amp * .8)}" stroke="${INK}" stroke-width="${w * .22}"/><path id="main" d="${d}" stroke="${INK}" stroke-width="${w}"/><path class="water" d="${d}" stroke="${SUN}" stroke-width="${w * .3}"/><path class="water slow" d="${strand(0, .007, w * .28)}" stroke="${PAPER}" stroke-width="1.2"/></g>
<g class="hairs" stroke="${INK}" stroke-width="${phone ? 1.4 : 1.8}">${hairs}</g>${tendrils}</g><g class="endroots" style="transform-origin:${end[0]}px ${end[1]}px">${roots}</g><circle class="drop" r="${w * .55}" fill="${SUN}" stroke="${INK}" stroke-width="3"/>`;
  reveal = $('#reveal'); main = $('#main'); reveal.style.strokeDasharray = total;
  arms = [...svg.querySelectorAll('.arm')];
  flowOn();
}
// everything is tied straight to the scroll position, so it runs forwards and back
function flowOn() {
  const vigs = $$('.vig'), vh = innerHeight;
  if (!reveal) return;
  const tip = still ? Infinity : vh * .78 - $('.flow').getBoundingClientRect().top;
  // a tendril only sets off once the river has reached it, and the drawing wakes when the tendril touches
  vigs.forEach((v, i) => {
    if (!arms[i]) return;
    const k = still ? 1 : clamp((tip - +arms[i].dataset.from) / (vh * .42));
    arms[i].querySelectorAll('path').forEach(p => p.style.strokeDashoffset = 1 - span(k, 0, .55));
    arms[i].style.visibility = k > 0 ? '' : 'hidden';
    pose(v, i - 1 + span(k, .35, 1));
  });
  let l = 0; for (const [y, len] of samples) { if (y > tip) break; l = len; }
  reveal.style.strokeDashoffset = total - l;
  const p = main.getPointAtLength(l), drop = $('#river .drop');
  drop.setAttribute('cx', p.x); drop.setAttribute('cy', p.y); drop.style.display = l > 4 && l < total - 30 ? '' : 'none';
  $$('#river .hairs path').forEach(h => h.classList.toggle('on', +h.dataset.y < tip));
  $('#river .endroots').classList.toggle('on', rootsAt < tip);
}

// ---------- the source: the logo in the arms of the cacao tree, where the river begins ----------
const img = f => `<image href="/site/${f}.png" width="500" height="500"/>`;
function source() {
  // limbs arch out from the foot of the mountains and hold the logo
  const base = [[[500, 384], [300, 392], [215, 318], [72, 322]], [[500, 384], [285, 372], [262, 196], [140, 130]], [[500, 384], [318, 330], [278, 62], [405, 38]]];
  const limbs = [...base, ...base.map(p => p.map(([x, y]) => [1000 - x, y]))];
  const at = (p, t) => [0, 1].map(i => (1 - t) ** 3 * p[0][i] + 3 * (1 - t) ** 2 * t * p[1][i] + 3 * (1 - t) * t * t * p[2][i] + t ** 3 * p[3][i]);
  let wood = '', green = '';
  const later = (s, d) => s.replace('class="leaf"', `class="leaf" style="transition-delay:${d.toFixed(2)}s"`);
  for (const p of limbs) {
    wood += `<path class="limb" pathLength="1" d="M${p[0]}C${p[1]} ${p[2]} ${p[3]}"/>`;
    for (let t = .3; t <= 1; t += .09) for (const side of [-1, 1]) { const [x, y] = at(p, t), [a, b] = at(p, t - .03), dir = Math.atan2(y - b, x - a) * 180 / Math.PI; green += later(leafAt(x, y, 40 + R() * 30, dir + side * (35 + R() * 42), R() > .62, 'leaf'), 1.5 + t * 1.3); }
    const [x, y] = at(p, 1); green += later(leafAt(x, y, 52, Math.atan2(y - p[2][1], x - p[2][0]) * 180 / Math.PI, true, 'leaf'), 2.9);
  }
  const fruit = [[150, 352, .3, 7], [850, 352, .3, -7], [212, 214, .26, -5], [788, 214, .26, 5]].map(([x, y, k, r], i) => `<g transform="translate(${x} ${y})"><g class="pop" style="animation-delay:${(2.5 + i * .16).toFixed(2)}s"><path d="M0 ${-132 * k - 14}v18" stroke="${INK}" stroke-width="4"/>${wholePod(0, 0, k, r)}</g></g>`).join('');
  let rays = ''; for (let i = 0; i < 64; i++) { const a = i / 64 * Math.PI * 2, r = i % 2 ? 214 : 232; rays += `M${250 + Math.cos(a) * 200} ${230 + Math.sin(a) * 200}L${250 + Math.cos(a) * r} ${230 + Math.sin(a) * r}`; }
  return `<g class="wood" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round">${wood}</g>${green}${fruit}
<g transform="translate(280 20) scale(.88)">
 <clipPath id="sky"><rect x="-60" y="-60" width="620" height="474"/></clipPath><clipPath id="west"><rect x="0" y="0" width="250" height="415"/></clipPath><clipPath id="east"><rect x="250" y="0" width="250" height="415"/></clipPath>
 <g clip-path="url(#sky)"><g class="rays"><path d="${rays}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/></g><g class="sun"><circle cx="250" cy="230" r="188" fill="${SUN}"/></g><g class="pod"><g class="sway">${img('pod')}</g></g></g>
 <g clip-path="url(#west)"><g class="hill">${img('mountains')}</g></g><g clip-path="url(#east)"><g class="hill late">${img('mountains')}</g></g>
 <path class="horizon" pathLength="1" d="M250 415H-10M250 415H510" stroke="${INK}" stroke-width="5" fill="none"/>
 <g class="left"><svg x="4" y="432" width="200" height="68" viewBox="76 424 169 64">${img('logo')}</svg></g><g class="right"><svg x="296" y="432" width="200" height="68" viewBox="250 424 170 64">${img('logo')}</svg></g>
</g>
<g class="spring" transform="translate(500 388)" fill="none" stroke="${INK}" stroke-width="2.5"><ellipse rx="30" ry="8"/><ellipse rx="30" ry="8" style="animation-delay:.9s"/><ellipse rx="30" ry="8" style="animation-delay:1.8s"/></g>`;
}
function wake() {
  const c = $('#crown');
  const fit = () => c.setAttribute('viewBox', innerWidth < 720 ? '130 -10 740 480' : '0 -10 1000 480');
  seed = 5; c.innerHTML = source(); fit(); addEventListener('resize', fit);
  new IntersectionObserver((es, io) => { if (!es[0].isIntersecting) return; io.disconnect(); c.classList.add('play'); c.querySelectorAll('.leaf').forEach(l => l.classList.add('on')); }, { threshold: .45 }).observe(c);
}

if ($('#crown')) wake();
if ($('#river')) {
  seed = 5; $$('.vig').forEach((v, i) => { v.innerHTML = stage(); pose(v, i - 1); });
  let queued = false;
  addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; flowOn(); }); } }, { passive: true });
  let t; new ResizeObserver(() => { clearTimeout(t); t = setTimeout(lay, 80); }).observe($('.flow'));
  document.fonts.ready.then(lay);
}
}
