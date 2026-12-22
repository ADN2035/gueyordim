import type { APIContext } from 'astro';
import { SLOGAN, TITRE, articles, lien } from '../../site';
const x = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const GET = async ({ site }: APIContext) => {
  const url = (c: string) => new URL((process.env.BASE || '').replace(/\/$/, '') + c, site).href;
  const items = (await articles()).slice(0, 20).map((a) => `<item><title>${x(a.data.title)}</title><link>${url(lien(a))}</link><guid>${url(lien(a))}</guid><pubDate>${a.data.date.toUTCString()}</pubDate><description>${x(a.data.description)}</description></item>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${TITRE}</title><link>${url('/')}</link><description>${SLOGAN}</description><language>fr</language>${items.join('')}</channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
