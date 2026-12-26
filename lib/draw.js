// Shared by every drawing: the three colours, repeatable randomness and a few curves of time.
export const INK = "#000", SUN = "#f9a72a", PAPER = "#f6ead2";
/** The same seed always gives the same drawing. */
export const random = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, k) => a + (b - a) * k;
/** A point on a cubic curve. */
export const cubic = (a, b, c, d, t) => { const u = 1 - t; return [0, 1].map((i) => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); };
const ease = (v) => v * v * (3 - 2 * v);
/** 0 before a, 1 after b, smooth between. */
export const span = (t, a, b) => ease(clamp((t - a) / (b - a)));
