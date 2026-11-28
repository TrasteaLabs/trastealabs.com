// El canal RSS del blog, hecho a mano: un XML que se genera al compilar. No carga nada en el navegador.
import type { APIRoute } from 'astro';
import { entradas, enlaceEntrada } from '../lib/blog';

const escapar = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://trastealabs.com');
  const url = (ruta: string) => new URL(ruta, base).href;
  const lista = await entradas();
  const items = lista
    .map(
      (e) => `    <item>
      <title>${escapar(e.data.titulo)}</title>
      <link>${url(enlaceEntrada(e))}</link>
      <guid isPermaLink="true">${url(enlaceEntrada(e))}</guid>
      <pubDate>${e.data.fecha.toUTCString()}</pubDate>
      <description>${escapar(e.data.resumen)}</description>
    </item>`,
    )
    .join('\n');
  const ultima = lista[0]?.data.fecha ?? new Date(0);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Trastea Labs · Blog</title>
    <link>${url('/blog/')}</link>
    <atom:link href="${url('/rss.xml')}" rel="self" type="application/rss+xml" />
    <description>Lo que voy construyendo con la inteligencia artificial y lo que aprendo por el camino. Desde Córdoba y en castellano.</description>
    <language>es-ES</language>
    <lastBuildDate>${ultima.toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
