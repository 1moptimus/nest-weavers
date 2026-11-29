// robots.txt: allow everything except the content editor, and point crawlers at the sitemap.
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const sitemap = site
    ? new URL('/sitemap.xml', site).toString()
    : '/sitemap.xml';
  return new Response(
    `User-agent: *\nDisallow: /admin/\n\nSitemap: ${sitemap}\n`,
    {
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    },
  );
};
