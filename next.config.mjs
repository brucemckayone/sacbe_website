/** Old addresses lead somewhere sensible instead of a dead end. */
const moved = [
  ...["/affiliates", "/facilitator-training", "/newsletter", "/test", "/finish-signin"].map((source) => [source, "/"]),
  ...["/portal/:path*", "/auth/:path*", "/complete/:path*", "/cancelled/:path*", "/bespoke/:path*"].map((source) => [source, "/"]),
  ["/products/:path*", "/#jungle-gold"],
  ["/practioner/:path*", "/facilitators"],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  redirects: async () => moved.map(([source, destination]) => ({ source, destination, permanent: false })),
};

export default nextConfig;
