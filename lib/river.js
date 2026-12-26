// The river. It rises at the foot of the logo, feeds each drawing, parts round the last words, becomes the outline of
// the form and goes to ground beneath it. All of it is one growth, pulled along by the scroll, forwards and back.
//
// Two canvases, a little taller than the screen, lie in the page and move down it in steps as needed: they scroll with
// the words by themselves, so nothing can lag. The lower holds the black; the upper only the light on the water.
import { INK, PAPER, SUN, clamp, mix, random, span } from "./draw";
import { LEAVES, leafParts } from "./leaf";
import { cubicRun, even, falling, finish, pointAt, ribbon, wander } from "./line";
import { growRoots, rootWidth } from "./roots";
import { pose } from "./vignettes";

const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const TAU = Math.PI * 2;

export default function river({ still }) {
  const flow = $(".flow"), body = $("#river"), light = $("#water");
  if (!flow || !body || !light) return;
  const ink = body.getContext("2d"), glow = light.getContext("2d");
  const drift = wander(91);
  let geo = null, top0 = -1, tall = 0, dpr = 1;
  let at = 0, ground = 0, before = 0, dirty = true;      // how far down the page the water has come, and how far into the ground
  let joined = 0, surge = 0, buds = [];
  const poses = [];

  // ---------- where everything goes ----------
  function lay() {
    const box = flow.getBoundingClientRect(), W = flow.clientWidth, H = box.height, phone = W < 720;
    const rel = (el) => { const r = el.getBoundingClientRect(); return { x: r.left - box.left + r.width / 2, y: r.top - box.top + r.height / 2, w: r.width, h: r.height, top: r.top - box.top, bottom: r.bottom - box.top, left: r.left - box.left, right: r.right - box.left }; };
    const mid = W / 2, w = phone ? 12 : 20, lane = phone ? 22 : mid;

    const logo = rel($(".front .box")), spring = logo.top + (logo.h * 416) / 494;
    const points = [[mid, spring], [mid, logo.bottom + (phone ? 18 : 40)]];
    const parts = $$(".chapter, .branch");
    parts.forEach((el, i) => {
      const r = rel(el), v = el.querySelector(".vig"), d = v && rel(v), u = v ? Math.sign(d.x - mid) || 1 : i % 2 ? 1 : -1;
      points.push([phone ? lane + (i % 2 ? 6 : -6) : mid + u * 34, v ? d.y - d.h * 0.62 : r.y]);
      if (v && !phone) points.push([mid - u * 30, d.y + r.h * 0.3]);
    });

    // the last words are an island: measure the words themselves, not their boxes
    const end = $(".roots"), form = end.querySelector(".join"), row = form.querySelector(".row");
    const words = [...end.querySelectorAll(":scope > h2, :scope > p"), ...[...form.children].filter((c) => c !== row && !c.classList.contains("hp"))];
    let half = 0, wordsTop = Infinity, wordsEnd = 0;
    for (const el of words) { const r = document.createRange(); r.selectNodeContents(el); const b = r.getBoundingClientRect(); if (!b.width) continue; half = Math.max(half, b.width / 2); wordsTop = Math.min(wordsTop, b.top - box.top); wordsEnd = Math.max(wordsEnd, b.bottom - box.top); }
    const pills = getComputedStyle(row).flexDirection === "column" && !row.classList.contains("done") ? [...row.children].map(rel) : [rel(row)];
    const out = Math.min(mid - (phone ? 9 : 30), half + (phone ? 20 : 84));
    const split = wordsTop - (phone ? 88 : 150), meet = pills[0].top - (phone ? 26 : 36), under = pills.at(-1).bottom + (phone ? 26 : 34);
    if (phone) { const b = parts.at(-1).querySelector(".btn") ?? parts.at(-1); points.push([lane, rel(b).bottom + 4]); }
    points.push([mid, split]);
    const main = even(falling(points), 5);

    const round = (side) => {
      // on a phone the two arms run down the gutters; with more room they open like an eye round the words
      const x0 = mid + side * w * 0.24, x1 = mid + side * out, wide = (wordsTop + wordsEnd) / 2 - 8, up = wide - split, dn = meet - wide;
      const p = phone
        ? falling([[x0, split - 10], [x0, split], [x1, wordsTop + 4], [x1, wordsEnd - 4], [mid + side * 2, meet]])
        : [[x0, split - 12], ...cubicRun([x0, split], [x0, split + up * 0.34], [x1, split + up * 0.12], [x1, wide], 40), ...cubicRun([x1, wide], [x1, wide + dn * 0.86], [mid + side * 2, meet - dn * 0.42], [mid + side * 2, meet], 40).slice(1)];
      // a hand's unsteadiness, nowhere near the ends
      const arms = even(p, 5), xs = Array.from(arms.x), ys = Array.from(arms.y);
      for (let i = 0; i < arms.n; i++) { const s = i * 5, k = Math.min(1, s / 90, (arms.len - s) / 90) * (phone ? 1.6 : 4.5); xs[i] += arms.nx[i] * drift(s / 105 + side * 20) * k; ys[i] += arms.ny[i] * drift(s / 105 + side * 20) * k; }
      const line = xs.map((x, i) => [x, ys[i]]), turnsAt = arms.len;
      pills.forEach((b, i) => {
        const r = b.h / 2, T = b.top - 0.6, B = b.bottom + 0.6, R = mid + side * (b.w / 2 + 0.6), last = i === pills.length - 1;
        const from = line.at(-1), gapIn = i ? (b.top - pills[i - 1].bottom) / 2 : b.top - meet, gapOut = last ? under - b.bottom : (pills[i + 1].top - b.bottom) / 2;
        const F = Math.min(i ? 26 : 58, b.w * 0.24), G = Math.min(last ? 58 : 26, b.w * 0.24);
        line.push(...cubicRun(from, [from[0], T - gapIn * 0.2], [mid + side * F * 0.36, T], [mid + side * F, T]).slice(1));
        line.push([R - side * r, T]);
        for (let k = 1; k < 24; k++) { const a = -Math.PI / 2 + (Math.PI * k) / 24; line.push([R - side * r + side * Math.cos(a) * (r + 0.6), (T + B) / 2 + Math.sin(a) * (r + 0.6)]); }
        line.push([R - side * r, B], [mid + side * G, B]);
        line.push(...cubicRun([mid + side * G, B], [mid + side * G * 0.36, B], [mid + side * (last ? w * 0.24 : 1.5), B + gapOut * 0.2], [mid + side * (last ? w * 0.24 : 1.5), B + gapOut]).slice(1));
      });
      return Object.assign(even(line, 4), { turnsAt });
    };
    const sides = [round(-1), round(1)];
    const thinEdge = phone ? 4.2 : 5.2;
    const sideWidth = (s) => {
      const line = sides[0], t = line.turnsAt, wob = 1 + drift(s / 60) * 0.14;
      if (s < t) return w * mix(0.52, 0.5, clamp(s / 140)) * mix(1, wob, clamp((s - 20) / 80));
      return mix(mix(w * 0.5, thinEdge, span(s, t, t + 70)), w * 0.52, span(s, line.len - 46, line.len - 6)) * (1 + drift(s / 26) * 0.2 * clamp((line.len - s) / 60));
    };

    // the ground. It keeps the same roots wherever the form ends up
    const soil = rel(end.querySelector(".soil")), depth = Math.max(180, soil.bottom - under - 14), reachX = phone ? mid - 6 : Math.min(mid - 24, 640), key = `${Math.round(reachX)}.${phone}.${Math.round(depth / 24)}`;
    const roots = geo && geo.key === key ? geo.roots : growRoots({ half: reachX, depth, width: w * 1.02, seed: phone ? 33 : 27, fine: !phone });

    // fine roots off the river itself
    const R = random(29), hairs = [], text = [...$$(".chapter .text"), ...$$(".branch > div"), ...$$(".vig"), ...$$(".photo")].map(rel);
    const clear = (h) => !h.some((l) => { for (let i = 0; i < l.n; i += 3) if (text.some((t) => l.x[i] > t.left - 12 && l.x[i] < t.right + 12 && l.y[i] > t.top - 8 && l.y[i] < t.bottom + 8)) return true; return false; });
    for (let s = 230; s < main.len - 40; s += (phone ? 58 : 44) * (0.7 + R() * 0.6)) {
      const p = pointAt(main, s), side = R() < 0.5 ? -1 : 1;
      for (const long of [1, 0.55]) { const h = hair(p.x, p.y, side, ((phone ? 13 : 34) + R() * (phone ? 12 : 46)) * long, s, phone ? 1.9 : 3, R); if (clear(h)) { hairs.push(...h); break; } }
    }

    // a tendril to each drawing, and once round it
    const arms = $$(".vig").map((v) => {
      const c = rel(v), u = Math.sign(c.x - mid) || 1, r = c.w * (phone ? 0.5 : 0.51), y = c.y - c.h * (phone ? 0.55 : 0.42), from = distanceTo(main, y), p = pointAt(main, from);
      const a0 = phone ? Math.PI * 1.08 : u > 0 ? Math.PI * 1.12 : -Math.PI * 0.12, turn = phone ? -1 : u > 0 ? 1 : -1;
      const s0 = [c.x + Math.cos(a0) * r, c.y + Math.sin(a0) * r];
      const run = cubicRun([p.x, p.y], [p.x, p.y + 46], [s0[0] + Math.sin(a0) * turn * 46, s0[1] - Math.cos(a0) * turn * 46], s0);
      for (let i = 1; i <= 60; i++) { const k = i / 60, a = a0 + turn * k * Math.PI * 1.55, rr = r + Math.sin(k * 17) * 2.5 + k * 9; run.push([c.x + Math.cos(a) * rr, c.y + Math.sin(a) * rr]); }
      return { line: even(run, 4), y: p.y, wide: phone ? 5 : 8 };
    });

    // ---------- how far down the page each stretch of water is drawn ----------
    const stops = [], ends = meet + (pills.at(-1).bottom - pills[0].top) + (phone ? 150 : 130);
    for (let i = 0; i < main.n; i += 2) stops.push([main.y[i], i * 5]);
    const L = main.len, s0 = sides[0];
    for (let i = 1; i * 4 < s0.turnsAt; i += 2) stops.push([Math.max(stops.at(-1)[0], s0.y[i]), L + i * 4]);
    const turnY = stops.at(-1)[0];
    for (let k = 1; k <= 10; k++) stops.push([turnY + ((ends - turnY) * k) / 10, L + s0.turnsAt + ((s0.len - s0.turnsAt) * k) / 10]);

    // photographs without a drawing of their own open as the water comes level with them
    const opens = $$(".photo").filter((f) => !f.parentNode.querySelector(".vig")).map((f) => { const r = rel(f); return { el: f.closest(".chapter, .branch"), y: r.top + r.h * 0.3 }; });

    dpr = Math.min(window.devicePixelRatio || 1, phone ? 2.5 : 2);
    tall = Math.min(H, Math.ceil(innerHeight * 1.7)); top0 = -1;
    for (const c of [body, light]) { c.width = Math.round(W * dpr); c.height = Math.round(tall * dpr); c.style.height = `${tall}px`; }

    // the page can end before the roots have had their full scroll: then the last stretch simply runs quicker
    const deepest = document.documentElement.scrollHeight - innerHeight - (scrollY + box.top) + innerHeight * 0.78, wanted = ends + depth * 1.15;
    geo = { W, H, phone, w, mid, main, sides, sideWidth, roots, key, hairs, arms, stops, opens, spring, turnY, under, soilFrom: ends - 34, soilTo: wanted, hurry: Math.max(0, wanted - (deepest - 16)), deepest, glints: glints(L + s0.len, phone) };
    body.style.opacity = light.style.opacity = "1";
    dirty = true;
  }

  const distanceTo = (line, y) => { let a = 0, b = line.n - 1; while (a < b) { const m = (a + b) >> 1; if (line.y[m] < y) a = m + 1; else b = m; } return a * line.step; };
  function hair(x, y, side, len, s, wide, R) {
    const grow = (px, py, a, n, w0, born) => { const xs = [px], ys = [py], bend = side * -0.035 * (0.5 + R()), k = R() * 90; for (let i = 0; i < n; i++) { a += bend + drift(k + i / 5) * 0.12; px += Math.cos(a) * 3; py += Math.sin(a) * 3; xs.push(px); ys.push(py); } return Object.assign(finish(xs, ys, 3), { wide: w0, born, end: a }); };
    const main = grow(x, y, Math.PI / 2 - side * (0.75 + R() * 0.5), Math.round(len / 3), wide, s), all = [main];
    for (let i = 0; i < (len > 30 ? 3 : 1); i++) { const j = Math.round(main.n * (0.3 + 0.22 * i)), a = Math.atan2(-main.nx[j], main.ny[j]); if (main.n > 6) all.push(grow(main.x[j], main.y[j], a + (i % 2 ? 0.5 : -0.5), Math.round((len * (0.5 - i * 0.1)) / 3), wide * 0.6, s + j * 3)); }
    return all;
  }

  // light on moving water: streaks of every length, each at its own pace, never in step
  function glints(total, phone) {
    const R = random(63), list = [];
    for (let i = 0; i < total / (phone ? 46 : 38); i++) {
      const long = R() ** 1.6, pale = i % 6 === 0;
      list.push({ s: R() * total, speed: 60 + R() * 130 * (1 - long * 0.4), len: pale ? 80 + R() * 120 : 26 + long * 170, wide: pale ? 0.06 : 0.09 + R() * 0.13, off: ((i % 3) - 1) * 0.46 + (R() - 0.5) * 0.24, sway: R() * 90, pale, side: i % 2 });
    }
    return list;
  }

  // ---------- drawing ----------
  const upTo = (y) => { const s = geo.stops; let a = 0, b = s.length - 1; if (y <= s[0][0]) return 0; if (y >= s[b][0]) return s[b][1]; while (b - a > 1) { const m = (a + b) >> 1; if (s[m][0] <= y) a = m; else b = m; } const [p, q] = [s[a], s[b]]; return q[0] === p[0] ? q[1] : mix(p[1], q[1], (y - p[0]) / (q[0] - p[0])); };
  const mainWidth = (s) => geo.w * (1 + drift(s / 85) * 0.17 * clamp((geo.main.len - s) / 80)) * mix(0.72, 1, clamp(s / 130));

  function drawBody() {
    const { main, sides, w, W, phone } = geo, lo = top0 - 60, hi = top0 + tall + 60, front = upTo(at), L = main.len;
    ink.setTransform(dpr, 0, 0, dpr, 0, -top0 * dpr); ink.clearRect(0, top0, W, tall);
    const P = new Path2D(), total = L + sides[0].len, tip = front + span(front, total - 70, total) * 400, nose = (s, reach) => Math.min(1, 0.1 + Math.max(0, tip - s) / reach);
    const a = Math.max(0, distanceTo(main, lo) - 20), b = Math.min(L, front, distanceTo(main, hi) + 20);
    if (b > a) {
      ribbon(P, main, a, b, (s) => mainWidth(s) * nose(s, 110));
      const amp = phone ? 9 : 25;
      for (const [freq, phase, far, wide] of [[0.0205, 0, 1, 0.3], [0.0131, 2.4, 0.8, 0.22]]) {
        const swing = (s) => Math.sin(s * freq + phase + drift(s / 160) * 1.2) * amp * far * Math.min(1, Math.max(0, s - 90) / 220, Math.max(0, L - s) / 160);
        ribbon(P, main, a, b, (s) => w * wide * (1 + drift(s / 50 + 40) * 0.3) * nose(s, 170), swing);
      }
      for (const h of geo.hairs) { if (h.born > b || h.born < a - 80) continue; const g = Math.min(h.len, (front - h.born) * 0.6); if (g > 2) ribbon(P, h, 0, g, (s) => h.wide * Math.min(1, g / 26) * (1 - s / g) ** 0.8 + 0.7); }
    }
    if (front > L && hi > main.y[main.n - 1] - 40) for (const line of sides) ribbon(P, line, 0, Math.min(line.len, front - L), (s) => geo.sideWidth(s) * nose(L + s, 70));
    ink.fillStyle = INK;
    // tendrils, with the pale thread that runs through them
    const threads = [];
    geo.arms.forEach((t, i) => {
      const g = span(poses[i] ?? 0, 0, 0.55) * t.line.len; if (g < 3 || t.y > hi + 400 || t.y < lo - 700) return;
      ribbon(P, t.line, 0, g, (s) => mix(t.wide, 1.6, s / t.line.len) * Math.min(1, (g - s) / 40 + 0.15)); threads.push([t, g]);
    });
    ink.fill(P);
    const Q = new Path2D(); for (const [t, g] of threads) ribbon(Q, t.line, 6, g - 8, (s) => mix(1.5, 0.5, s / t.line.len)); ink.fillStyle = PAPER; ink.fill(Q);
    if (ground > 0 && hi > geo.under) drawRoots();
  }
  function drawRoots() {
    const { roots, mid, under } = geo;
    ink.save(); ink.translate(mid, under - 9);
    if (ground >= roots.reach) {
      roots.whole ??= paths(roots, roots.reach);
      ink.fillStyle = INK; ink.fill(roots.whole[0]); ink.fillStyle = PAPER; ink.fill(roots.whole[1]);
    } else { const [black, pale] = paths(roots, ground); ink.fillStyle = INK; ink.fill(black); ink.fillStyle = PAPER; ink.fill(pale); }
    ink.restore();
  }
  function paths({ roots }, grown) {
    const black = new Path2D(), pale = new Path2D();
    for (const r of roots) {
      const g = Math.min(r.len, grown - r.born); if (g < 2) continue;
      const width = rootWidth(r, g); ribbon(black, r, 0, g, width);
      // the engraver's highlight, broken here and there, on roots thick enough to carry it
      if (r.level < 2) for (let s = 14; s < g * 0.72; ) { const run = 16 + Math.abs(r.noise(s)) * 46, w0 = width(s); if (w0 > 4.2) ribbon(pale, r, s, Math.min(s + run, g * 0.72), (q) => Math.max(0.2, 1.25 * Math.sin((Math.PI * (q - s)) / run)), () => -w0 * 0.22); s += run + 7 + Math.abs(r.noise(s + 3)) * 16; }
    }
    return [black, pale];
  }

  const streak = (u) => Math.sin(Math.PI * clamp(u) ** 1.7) ** 0.85;     // long tail, rounded head
  function drawLight(now, dt) {
    const { main, sides, W, w } = geo, seen = -flow.getBoundingClientRect().top, lo = Math.max(top0, seen - 30), hi = Math.min(top0 + tall, seen + innerHeight + 30), front = upTo(at), L = main.len, total = L + sides[0].len;
    glow.setTransform(dpr, 0, 0, dpr, 0, -top0 * dpr); glow.clearRect(0, top0, W, tall);
    const gold = new Path2D(), pale = new Path2D(), a = distanceTo(main, lo), b = distanceTo(main, hi), fast = 1 + surge * 3.4;
    for (const g of geo.glints) {
      g.s += g.speed * fast * dt; if (g.s - g.len > total) { g.s = -Math.random() * 120; }
      const from = Math.max(2, g.s - g.len), to = Math.min(g.s, front - 5); if (to - from < 4) continue;
      const P = g.pale ? pale : gold, shape = (s) => streak((s - (g.s - g.len)) / g.len);
      if (from < L && to > a && from < b) ribbon(P, main, from, Math.min(to, L), (s) => mainWidth(s) * g.wide * shape(s) + 0.25, (s) => mainWidth(s) * (g.off * 0.62 + Math.sin(s / 95 + g.sway) * 0.09));
      if (to > L && !g.pale && hi > geo.turnY - 500) ribbon(P, sides[g.side], Math.max(0, from - L), to - L, (s) => Math.min(geo.sideWidth(s) * 0.32, w * g.wide * 0.8) * shape(L + s) + 0.2, (s) => geo.sideWidth(s) * g.off * 0.35);
    }
    geo.arms.forEach((t, i) => {     // a little water crosses to each drawing
      const k = poses[i] ?? 0; if (k < 0.12) return;
      const g = span(k, 0, 0.55) * t.line.len, head = ((now * 0.11 + i * 210) % (t.line.len + 520)), len = 70; if (head - len > g) return;
      ribbon(gold, t.line, Math.max(0, head - len), Math.min(head, g - 4), (s) => mix(3.2, 0.9, s / t.line.len) * streak((s - head + len) / len) + 0.1);
    });
    glow.fillStyle = SUN; glow.fill(gold); glow.fillStyle = PAPER; glow.fill(pale);

    // the drop that leads the way
    if (front > 6 && front < total - 4) for (const p of front < L ? [pointAt(main, front - 4)] : sides.map((l) => pointAt(l, front - L - 3))) { glow.beginPath(); glow.arc(p.x, p.y, w * (front < L ? 0.46 : 0.3), 0, TAU); glow.fillStyle = SUN; glow.fill(); glow.lineWidth = front < L ? 3 : 2.4; glow.strokeStyle = INK; glow.stroke(); }
    if (ground > 30 && hi > geo.under) drawRootLight(now, dt);
  }

  // ---------- water in the ground, and what a new name does to it ----------
  const runs = [];
  function way(r) { const list = []; let to = r.len; while (r) { list.unshift([r, to]); to = r.from * 4; r = r.parent; } return list; }
  function wash(path, list, head, len, width) {
    for (const [r, to] of list) { const a = Math.max(0, head - len - r.born), b = Math.min(to, head - r.born, ground - r.born); if (b - a < 1.5) continue; const own = rootWidth(r, Math.min(r.len, Math.max(4, ground - r.born))); ribbon(path, r, a, b, (s) => width(own(s)) * streak((r.born + s - head + len) / len)); }
  }
  function drawRootLight(now, dt) {
    const { roots: { roots, reach }, mid, under, phone } = geo, gold = new Path2D();
    glow.save(); glow.translate(mid, under - 9);
    const many = phone ? 9 : 18;
    while (runs.length < many) { const r = roots[Math.floor(Math.random() * roots.length)]; if (r.level === 0 || r.level > 3) continue; runs.push({ list: way(r), end: r.born + r.len, head: -Math.random() * reach * 1.4, len: 26 + Math.random() * 78, speed: 95 + Math.random() * 110 }); }
    for (let i = runs.length - 1; i >= 0; i--) { const q = runs[i]; q.head += q.speed * dt * (1 + surge); if (q.head - q.len > q.end || q.head - q.len > ground) { runs.splice(i, 1); continue; } if (q.head > 0) wash(gold, q.list, q.head, q.len, (w0) => Math.min(4.4, Math.max(1, w0 * 0.42))); }
    if (joined) {
      // round the outline first, then down every root at once
      const t = (now - joined) / 1000, down = span(t, 0.32, 1.9) * (reach + 260);
      if (down > 0 && down < reach + 260) for (const r of roots) { const a = Math.max(0, down - 250 - r.born), b = Math.min(r.len, down - r.born, ground - r.born); if (b - a < 1.5) continue; const own = rootWidth(r, r.len); ribbon(gold, r, a, b, (s) => (own(s) * 0.74 + 0.9) * streak((r.born + s - down + 250) / 250)); }
      buds.forEach((bud) => { if (!bud.open && (still || down > bud.reach)) bud.open = now + bud.wait; });
    }
    glow.fillStyle = SUN; glow.fill(gold);
    for (const bud of buds) if (bud.open) drawBud(bud, still ? 1 : clamp((now - bud.open) / 720));
    glow.restore();
    if (joined && !still) { const t = (now - joined) / 1000, k = span(t, 0, 0.62); if (k < 1 || t < 0.9) { const P = new Path2D(); for (const l of geo.sides) { const from = l.turnsAt, head = from + (l.len - from + 200) * k; ribbon(P, l, Math.max(from, head - 200), Math.min(l.len, head), (s) => geo.sideWidth(s) * 0.8 * streak((s - head + 200) / 200)); } glow.fillStyle = SUN; glow.fill(P); } }
  }
  const leaf = [false, true].map((solid) => LEAVES.map((l) => { const p = leafParts(l, solid); return { edge: new Path2D(p.edge), rib: new Path2D(p.rib), veins: new Path2D(p.veins), fill: p.fill, line: p.line }; }));
  function drawBud(bud, k) {
    if (k <= 0) return;
    const pop = still ? 1 : 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;       // opens a touch too far, then rests
    for (const l of bud.leaves) {
      glow.save(); glow.translate(bud.x, bud.y); glow.rotate(l.a + (1 - pop) * l.turn); const s = (l.size / 100) * Math.max(0, pop); glow.scale(s, s * l.flip);
      const p = leaf[l.solid][l.kind]; glow.lineJoin = "round"; glow.fillStyle = p.fill; glow.fill(p.edge); glow.lineWidth = 5; glow.strokeStyle = INK; glow.stroke(p.edge); glow.lineWidth = 3; glow.strokeStyle = p.line; glow.stroke(p.rib); glow.lineWidth = 2; glow.stroke(p.veins); glow.restore();
    }
    glow.beginPath(); glow.arc(bud.x, bud.y, 3.4 * Math.max(0, pop), 0, TAU); glow.fillStyle = SUN; glow.fill(); glow.lineWidth = 1.6; glow.strokeStyle = INK; glow.stroke();
  }
  function setBuds() {
    const { roots: { roots }, phone } = geo, R = random(12), gap = phone ? 40 : 62; buds = [];
    const tipOf = (r) => Math.hypot(r.x[r.n - 1] * (phone ? 1.5 : 0.62), r.y[r.n - 1]);       // the outermost tips first
    for (const r of [...roots].sort((a, b) => tipOf(b) - tipOf(a))) {
      if (r.level > 3 || buds.length >= (phone ? 17 : 26)) continue;
      const x = r.x[r.n - 1], y = r.y[r.n - 1]; if (y < 46 || buds.some((b) => Math.hypot(b.x - x, b.y - y) < gap)) continue;
      const a = Math.atan2(-r.nx[r.n - 1], r.ny[r.n - 1]), size = (phone ? 19 : 25) + R() * 9, solid = R() < 0.5 ? 1 : 0;
      buds.push({ x, y, reach: r.born + r.len, wait: R() * 90, leaves: [-1, 1].map((u) => ({ a: a + u * (0.5 + R() * 0.25), turn: -u * 0.9, size: size * (u < 0 ? 1 : 0.86), flip: u, solid: u < 0 ? solid : 1 - solid, kind: R() < 0.5 ? 0 : 1 })) });
    }
  }

  // ---------- time ----------
  // the river waits for the tree: it breaks out as the two words are pushed apart
  const word = $(".sacbe");
  const released = () => { const a = still || !word?.getAnimations ? null : word.getAnimations()[0]; return !a || a.currentTime === null || a.currentTime > 2330; };
  const wantedAt = () => {
    const seen = -flow.getBoundingClientRect().top, vh = innerHeight;
    if (!released()) return geo.spring;
    // at the very top the water runs off the bottom of the screen; further down it keeps just ahead of the reader
    const y = seen + vh * mix(1.32, 0.78, clamp((scrollY || 0) / (vh * 0.75)));
    return y + geo.hurry * span(y, geo.deepest - Math.max(500, geo.hurry * 1.6), geo.deepest - 16);
  };
  function frame(now) {
    if (geo) {
      const dt = Math.min(0.05, (now - before) / 1000 || 0.016), seen = -flow.getBoundingClientRect().top, vh = innerHeight; before = now;
      const goal = still ? 1e9 : Math.max(geo.spring, wantedAt()), was = at, sank = ground;
      if (!at) at = geo.spring;
      let step = (goal - at) * (1 - Math.exp(-dt * 7.5));
      // round the form and into the ground it takes its time, however fast you arrive
      if (Math.max(at, at + step) > geo.turnY - 60) step = clamp(step, -900 * dt, Math.max(430 * dt, (geo.turnY - 60 - at) * 0.5));
      at = still ? goal : Math.abs(goal - at) < 0.4 ? goal : at + step;
      const under = joined ? geo.roots.reach : clamp((at - geo.soilFrom) / (geo.soilTo - geo.soilFrom)) * geo.roots.reach, pace = geo.roots.reach * dt / (joined ? 0.8 : 1.25);
      ground = still ? geo.roots.reach : ground + clamp(under - ground, -pace, pace);
      surge = Math.max(0, surge - dt * 0.6);

      // the canvases step down the page before the reader reaches their edge
      const room = clamp(seen - (tall - vh) / 2, 0, Math.max(0, geo.H - tall));
      if (top0 < 0 || ((seen < top0 + vh * 0.12 || seen + vh > top0 + tall - vh * 0.12) && Math.abs(room - top0) > 2)) { top0 = Math.round(room); body.style.transform = light.style.transform = `translateY(${top0}px)`; dirty = true; }

      $$(".vig").forEach((v, i) => { const t = geo.arms[i]; if (!t) return; const k = still ? 1 : clamp((at - t.y) / (vh * 0.42)); if (k === poses[i]) return; poses[i] = k; pose(v, i - 1 + span(k, 0.35, 1)); if (k > 0.3) v.closest(".chapter").classList.add("lit"); dirty = true; });
      for (const o of geo.opens) if (at > o.y) o.el.classList.add("lit");
      if (dirty || Math.abs(at - was) > 0.05 || ground !== sank) { drawBody(); dirty = false; if (still) drawLight(now, 0); }
      if (!still) drawLight(now, dt);
    }
    if (!still) requestAnimationFrame(frame);
  }

  flow.classList.add("live");
  let soon; const again = () => { clearTimeout(soon); soon = setTimeout(() => { lay(); if (still) frame(performance.now()); }, 90); };
  const watch = new ResizeObserver(again); watch.observe(flow); watch.observe($(".roots .join"));
  addEventListener("resize", again);
  if (still) addEventListener("scroll", () => requestAnimationFrame(frame), { passive: true });
  document.addEventListener("joined", (e) => {
    surge = 1;
    if (!e.target.closest?.(".roots")) return;
    // wait for the thank-you to take the form's place, then send the light down
    setTimeout(() => { clearTimeout(soon); lay(); setBuds(); joined = performance.now(); if (still) frame(joined); }, 60);
  });
  document.fonts.ready.then(() => { lay(); requestAnimationFrame(frame); });
}
