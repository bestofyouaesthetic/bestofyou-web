/** @type {import('next').NextConfig} */
const nextConfig = {
  // Removed 'output: export' for Vercel deployment with API routes
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },

  // Security: Disable source maps in production
  productionBrowserSourceMaps: false,

  // Security: Disable powered by header
  poweredByHeader: false,

  // Security headers (migrated from netlify.toml)
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value:
              'camera=(), microphone=(), geolocation=(), payment=(self https://connect.shore.com)',
          },
          {
            key: 'Content-Security-Policy',
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://connect.shore.com https://booking-widget.shore-cdn.com https://cdnjs.cloudflare.com; style-src 'self' 'unsafe-inline' https://booking-widget.shore-cdn.com; img-src 'self' data: blob: https:; font-src 'self' data: https://booking-widget.shore-cdn.com https://fonts.gstatic.com; connect-src 'self' https:; frame-src 'self' https://www.google.com https://maps.google.com https://connect.shore.com; frame-ancestors 'none'; form-action 'self'; base-uri 'self'; object-src 'none';",
          },
        ],
      },
      {
        source: '/_next/static/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ];
  },

  // Webpack configuration with security settings
  webpack: (config, { isServer }) => {
    // Security: Disable source maps in production
    if (!isServer) {
      config.devtool = false;
    }
    return config;
  },
};

module.exports = nextConfig;

