const { writeFileSync } = require('fs');
const { join } = require('path');

const getAvailableLanguages = () => ['de', 'en', 'ar'];

const generateSitemap = () => {
  const baseUrl = 'https://www.bestofyou-aesthetic.de';
  const pages = ['', '/about', '/services', '/contact', '/blog'];
  const languages = getAvailableLanguages();

  const urls = [];

  // Add default language routes
  pages.forEach(page => {
    urls.push({
      loc: `${baseUrl}${page}`,
      lastmod: new Date().toISOString().split('T')[0],
      changefreq: 'weekly',
      priority: page === '' ? 1.0 : 0.8,
    });
  });

  // Add localized routes
  languages.forEach(lang => {
    pages.forEach(page => {
      // Skip root path for default language (already added above)
      if (lang === 'de' && page === '') return;

      urls.push({
        loc: `${baseUrl}/${lang}${page}`,
        lastmod: new Date().toISOString().split('T')[0],
        changefreq: 'weekly',
        priority: page === '' ? 1.0 : 0.8,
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
  const sitemapPath = join(process.cwd(), 'public', 'sitemap.xml');
  writeFileSync(sitemapPath, sitemap);
  console.log(`Sitemap generated at: ${sitemapPath}`);
};

generateSitemap();
