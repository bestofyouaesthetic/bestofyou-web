const { writeFileSync, readdirSync, existsSync } = require('fs');
const { join } = require('path');

const getAvailableLanguages = () => ['de', 'en', 'ar'];

// Get all page routes from the app directory
const getPageRoutes = (dir, prefix = '') => {
  const results = [];
  const items = readdirSync(dir, { withFileTypes: true });

  for (const item of items) {
    if (item.isDirectory()) {
      // Skip API routes, internal Next.js folders, and dashboard
      if (item.name.startsWith('_') || item.name === 'api' || item.name === 'dashboard') continue;

      // Recursively get routes from subdirectories
      results.push(...getPageRoutes(join(dir, item.name), `${prefix}/${item.name}`));
    } else if (item.name === 'page.tsx' || item.name === 'page.js') {
      // This is a page component
      const route = prefix || '/';
      results.push(route);
    }
  }

  return results;
};

const generateSitemap = () => {
  const baseUrl = 'https://www.bestofyou-aesthetic.de';
  const languages = getAvailableLanguages();

  // Get all page routes from the app directory
  const pagesDir = join(process.cwd(), 'src/app/[lang]');
  const pageRoutes = getPageRoutes(pagesDir);

  // Filter out dynamic routes that don't exist yet
  const validPages = pageRoutes.filter(route => !route.includes('[') && !route.includes(']'));

  const urls = [];

  // Add localized routes for each language
  languages.forEach(lang => {
    validPages.forEach(page => {
      const path = page === '/' ? '' : page;
      urls.push({
        loc: lang === 'de' ? `${baseUrl}${path}` : `${baseUrl}/${lang}${path}`,
        lastmod: new Date().toISOString().split('T')[0],
        changefreq: path === '' ? 'weekly' : 'monthly',
        priority: path === '' ? 1.0 : 0.8,
      });
    });
  });

  // Generate sitemap XML
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" 
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9" 
        xmlns:xhtml="http://www.w3.org/1999/xhtml" 
        xmlns:mobile="http://www.google.com/schemas/sitemap-mobile/1.0" 
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" 
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls
  .map(
    url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  // Write sitemap to public directory
  writeFileSync(join(process.cwd(), 'public/sitemap.xml'), sitemap);
  console.log('Sitemap generated successfully!');
  console.log('Pages included:', validPages);
};

generateSitemap();
