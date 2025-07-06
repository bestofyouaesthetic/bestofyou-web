/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Add trailing slash for Netlify
  trailingSlash: true,
  // Enable React Strict Mode
  reactStrictMode: true,
  // Disable image optimization for static export
  images: {
    unoptimized: true,
  },
  // Optional: Uncomment and modify if you need to set a base path
  // basePath: '/bestofyou-web',
  // Optional: Uncomment if you need to set an asset prefix
  // assetPrefix: process.env.NODE_ENV === 'production' ? 'https://your-cdn-url.com' : '',
  // Output directory for static export
  distDir: 'out',

  // Security: Disable source maps in production
  productionBrowserSourceMaps: false,

  // Security: Disable powered by header
  poweredByHeader: false,

  // Add Git info to environment
  env: {
    NEXT_PUBLIC_GIT_COMMIT:
      process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_SHA || process.env.GIT_COMMIT || 'local',
    NEXT_PUBLIC_GIT_BRANCH:
      process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_REF || process.env.BRANCH || 'local',
    NEXT_PUBLIC_GIT_TIMESTAMP:
      process.env.NEXT_PUBLIC_VERCEL_GIT_COMMIT_TIMESTAMP || new Date().toISOString(),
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
