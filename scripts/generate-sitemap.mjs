import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const base = (process.env.VITE_SITE_URL || '').replace(/\/$/, '');
if (!base) {
  console.log('Skipping sitemap.xml: set VITE_SITE_URL to the production origin.');
  process.exit(0);
}

const paths = ['/', '/about', '/programs', '/membership', '/gallery', '/contact', '/privacy', '/terms'];
const entries = paths.map(path => `  <url><loc>${base}${path === '/' ? '' : path}</loc></url>`).join('\n');
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
await mkdir(resolve('dist'), { recursive: true });
await writeFile(resolve('dist/sitemap.xml'), xml);
await writeFile(resolve('dist/robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
console.log(`Wrote sitemap.xml for ${base}`);
