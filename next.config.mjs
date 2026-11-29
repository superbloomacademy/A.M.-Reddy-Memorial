import redirectMap from './content/redirects.json' with { type: 'json' };

const DOCS_BASE = process.env.NEXT_PUBLIC_DOCS_BASE || 'https://amreddyengineering.ac.in';

/**
 * Security headers applied to every response. The Content-Security-Policy is
 * set per request (with a nonce) in proxy.js.
 */
const securityHeaders = [
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false, // do not advertise the framework (old site leaked PHP/7.2.34)
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' },
    },
  },
  // Clean URLs without a trailing slash: /about, not /about/ (no extra redirect hop).
  trailingSlash: false,
  reactStrictMode: true,
  experimental: {
    // Grievance attachments are capped at 3 MB in the action (Vercel's request limit is 4.5 MB); allow form overhead.
    serverActions: { bodySizeLimit: '4mb' },
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [60, 75, 85],
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  async redirects() {
    // Old-site URLs (.php) go straight to their new home in one hop. See scripts/remap-redirects.mjs.
    const legacy = redirectMap.map((r) => ({ source: r.source, destination: r.destination, permanent: true }));
    return [
      ...legacy,
      // Old PDF/asset URLs keep working: they are served from the document store.
      ...(DOCS_BASE.includes('amreddyengineering.ac.in') && !process.env.DOCS_MIGRATED
        ? []
        : [{ source: '/assets/pdfs/:path*', destination: `${DOCS_BASE}/assets/pdfs/:path*`, permanent: false }]),
    ];
  },
};

export default nextConfig;
