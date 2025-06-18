/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  // Optional: Add a trailing slash for Netlify
  trailingSlash: true,
  // Enable React Strict Mode
  reactStrictMode: true,
  // Optional: Add assetPrefix if you're serving from a subdirectory
  // assetPrefix: '/',
  // Optional: Add basePath if you're serving from a subdirectory
  // basePath: '/bestofyou-web',
}

module.exports = nextConfig
