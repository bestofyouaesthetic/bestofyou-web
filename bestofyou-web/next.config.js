const { getGitInfo } = require('./lib/gitInfo');
const git = getGitInfo();

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // Optional: Uncomment and modify if you need to set a base path
  // basePath: '/bestofyou-web',
  // Optional: Uncomment if you need to set an asset prefix
  // assetPrefix: process.env.NODE_ENV === 'production' ? 'https://your-cdn-url.com' : '',
  distDir: 'out',

  // Security: Disable source maps in production
  productionBrowserSourceMaps: false,

  // Security: Disable powered by header
  poweredByHeader: false,

  // Add Git info to environment
  env: {
    NEXT_PUBLIC_GIT_BRANCH: git.branch,
    NEXT_PUBLIC_GIT_COMMIT: git.commit,
    NEXT_PUBLIC_GIT_TIMESTAMP: new Date().toISOString(),
  },

  // Webpack configuration with security settings
  webpack: (config, { isServer }) => {
    // Security: Disable source maps in production
    if (!isServer) {
      config.devtool = false; // Disable source maps in production
    }
    return config;
  },
};

module.exports = nextConfig;
