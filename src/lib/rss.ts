// El canal RSS del blog, uno por idioma, hecho a mano: un XML que se genera al compilar. No carga nada en el navegador.
import { entradas } from './blog';
import { enIdioma, type Idioma } from './idiomas.mjs';
import { textos } from '../textos';

const escapar = (t: string) =>
  t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');

export async function canalRss(idioma: Idioma, site?: URL) {
  const t = textos[idioma];
  const base = site ?? new URL('https://trastealabs.com');
  const url = (ruta: string) => new URL(enIdioma(ruta, idioma), base).href;
  const lista = await entradas(idioma);
  const items = lista
    .map(
      (e) => `    <item>
      <title>${escapar(e.data.titulo)}</title>
      <link>${url(e.ruta)}</link>
      <guid isPermaLink="true">${url(e.ruta)}</guid>
      <pubDate>${e.data.fecha.toUTCString()}</pubDate>
      <description>${escapar(e.data.resumen)}</description>
    </item>`,
    )
    .join('\n');
  const ultima = lista[0]?.data.fecha ?? new Date(0);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${t.comun.canalRss}</title>
    <link>${url('/blog/')}</link>
    <atom:link href="${url('/rss.xml')}" rel="self" type="application/rss+xml" />
    <description>${escapar(t.blog.rssDescripcion)}</description>
    <language>${t.blog.rssIdioma}</language>
    <lastBuildDate>${ultima.toUTCString()}</lastBuildDate>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
