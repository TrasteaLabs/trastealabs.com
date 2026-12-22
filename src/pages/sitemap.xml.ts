// El mapa del sitio para los buscadores, hecho a mano como el RSS: un XML que se genera al compilar. Lleva cada página en
// los dos idiomas, cada una con sus alternativas. Las páginas fijas van escritas aquí y las demás salen de las
// colecciones. Un test mira que no falte ninguna.
import type { APIRoute } from 'astro';
import { apps } from '../lib/apps';
import { piezas } from '../lib/detras';
import { entradas } from '../lib/blog';
import { IDIOMAS, enIdioma } from '../lib/idiomas.mjs';

const FIJAS = ['/', '/apps/', '/detras/', '/blog/', '/sobre-mi/', '/privacidad/'];

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://trastealabs.com');
  const url = (ruta: string) => new URL(ruta, base).href;
  const blog = await entradas('es');
  const rutas = [...FIJAS, ...[...(await apps('es')), ...(await piezas('es')), ...blog].map((f) => f.ruta)];
  const fechas = new Map(blog.map((e) => [e.ruta, e.data.fecha.toISOString().slice(0, 10)]));
  const urls = IDIOMAS.flatMap((idioma) =>
    rutas.map((r) => {
      const fecha = fechas.get(r);
      const alternativas = [...IDIOMAS.map((i) => [i, i] as const), ['x-default', 'en'] as const]
        .map(([codigo, i]) => `<xhtml:link rel="alternate" hreflang="${codigo}" href="${url(enIdioma(r, i))}"/>`)
        .join('');
      return `  <url><loc>${url(enIdioma(r, idioma))}</loc>${fecha ? `<lastmod>${fecha}</lastmod>` : ''}${alternativas}</url>`;
    }),
  ).join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
