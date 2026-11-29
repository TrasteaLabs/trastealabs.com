// El mapa del sitio para los buscadores, hecho a mano como el RSS: un XML que se genera al compilar.
// Las páginas fijas van escritas aquí y las demás salen de las colecciones. Un test mira que no falte ninguna.
import type { APIRoute } from 'astro';
import { apps } from '../lib/apps';
import { piezas, enlace } from '../lib/detras';
import { entradas, enlaceEntrada } from '../lib/blog';

const FIJAS = ['/', '/apps/', '/detras/', '/blog/', '/sobre-mi/', '/proyecto/', '/privacidad/'];

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://trastealabs.com');
  const blog = await entradas();
  const rutas = [
    ...FIJAS,
    ...(await apps()).map((a) => `/apps/${a.id}/`),
    ...(await piezas()).map(enlace),
    ...blog.map(enlaceEntrada),
  ];
  const fechas = new Map(blog.map((e) => [enlaceEntrada(e), e.data.fecha.toISOString().slice(0, 10)]));
  const urls = rutas
    .map((r) => {
      const fecha = fechas.get(r);
      return `  <url><loc>${new URL(r, base).href}</loc>${fecha ? `<lastmod>${fecha}</lastmod>` : ''}</url>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
