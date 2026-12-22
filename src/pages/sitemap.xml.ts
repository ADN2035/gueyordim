import type { APIContext } from 'astro';
import { CATEGORIES, articles, lien } from '../site';
export const GET = async ({ site }: APIContext) => {
  const url = (c: string) => new URL((process.env.BASE || '').replace(/\/$/, '') + c, site).href;
  const pages = ['/', '/blog/', '/livre/', '/nous-suivre/', '/contact/', '/ebook-gratuit/', '/comment-etre-excellent-a-ngoa/', ...Object.keys(CATEGORIES).map((c) => `/category/${c}/`), ...(await articles()).map(lien)];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map((p) => `<url><loc>${url(p)}</loc></url>`).join('')}</urlset>`, { headers: { 'Content-Type': 'application/xml' } });
};
