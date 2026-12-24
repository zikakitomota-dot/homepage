// Sent on every page the app renders. Static files (public/) get the same set
// from public/_headers, because Cloudflare serves those without running the app.
// Keep the two lists in step.
const securityHeaders = [
  // No includeSubDomains: other subdomains (mail sending, old health site) are not checked for HTTPS.
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: __dirname },
  images: { unoptimized: true },
  async rewrites() {
    return {
      afterFiles: [
        { source: '/health', destination: '/health/index.html' },
        { source: '/health/:path+', destination: '/health/:path+/index.html' },
      ],
    };
  },
  async redirects() {
    return [
      { source: '/images/english-games-social', destination: '/images/english-games-social.png', permanent: true },
      { source: '/images/english-games-pinterest', destination: '/images/english-games-pinterest.png', permanent: true },
      { source: '/games/english/academy', destination: '/games/english', permanent: true },
      { source: '/privacy', destination: '/privacy-policy', permanent: true },
      { source: '/terms', destination: '/terms-of-use', permanent: true },
      { source: '/money', destination: '/finance', permanent: true },
      { source: '/money/:path+', destination: '/finance/:path+', permanent: true },
    ];
  },
  async headers() {
    return [
      { source: '/:path*', headers: securityHeaders },
      {
        source: '/api/:path*',
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },
};

module.exports = nextConfig;
