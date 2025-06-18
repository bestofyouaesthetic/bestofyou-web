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
  // Optional: Enable static HTML export
  distDir: 'out',
  // Optional: Configure webpack
  webpack: (config, { isServer }) => {
    // Important: return the modified config
    return config;
  },
};

module.exports = nextConfig;
