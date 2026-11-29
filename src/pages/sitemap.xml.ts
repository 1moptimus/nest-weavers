// sitemap.xml, generated at build time: every top-level page in src/pages plus each published project.
// New pages and projects are picked up automatically; drafts are left out.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// Static .astro pages (index -> "/", about-us -> "/about-us/", projects/index -> "/projects/").
// Dynamic routes like [id] are skipped; projects are added from the collection below.
// Pages kept out of search results (they also set `noindex` on BaseLayout).
const EXCLUDE = ['thank-you'];
const pageFiles = Object.keys(import.meta.glob('./**/*.astro'));
const pagePaths = pageFiles
  .map((f) =>
    f
      .replace(/^\.\//, '')
      .replace(/\.astro$/, '')
      .replace(/(^|\/)index$/, ''),
  )
  .filter((name) => !name.includes('[') && !EXCLUDE.includes(name))
  .map((name) => (name === '' ? '/' : `/${name}/`))
  .sort((a, b) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)));

export const GET: APIRoute = async ({ site }) => {
  if (!site)
    throw new Error('Set `site` in astro.config.mjs to build the sitemap.');
  const projects = await getCollection('projects', (p) => !p.data.draft);
  const paths = [...pagePaths, ...projects.map((p) => `/projects/${p.id}/`)];

  const urls = paths
    .map((path) => `  <url><loc>${new URL(path, site).toString()}</loc></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
