/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  distDir: 'out',

  // Security: Disable source maps in production
  productionBrowserSourceMaps: false,

  // Security: Disable powered by header
  poweredByHeader: false,

  webpack: (config, { isServer }) => {
    // Add security-related webpack configurations
    if (!isServer) {
      config.devtool = false; // Disable source maps in production
    }
    return config;
  },
};

module.exports = nextConfig;
