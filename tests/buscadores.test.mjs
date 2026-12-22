// Lo que leen los buscadores: el mapa del sitio lleva todas las páginas, el 404 no se indexa
// y los datos estructurados son JSON válido.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, es404, hayDist, paginas, SIN_DIST } from './_dist.mjs';

test('el mapa del sitio lleva todas las páginas menos el 404', () => {
  assert.ok(hayDist(), SIN_DIST);
  const mapa = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  const enMapa = new Set([...mapa.matchAll(/<loc>https:\/\/trastealabs\.com([^<]*)<\/loc>/g)].map((m) => m[1]));
  const deVerdad = new Set(paginas().filter((p) => !es404(p)).map((p) => p.ruta));
  assert.deepEqual([...enMapa].sort(), [...deVerdad].sort());
});

test('robots.txt señala el mapa del sitio', () => {
  assert.ok(hayDist(), SIN_DIST);
  assert.ok(existsSync(join(DIST, 'robots.txt')));
  assert.match(readFileSync(join(DIST, 'robots.txt'), 'utf8'), /^Sitemap: https:\/\/trastealabs\.com\/sitemap\.xml$/m);
});

test('el 404 no se indexa y las demás páginas tienen su dirección canónica', () => {
  assert.ok(hayDist(), SIN_DIST);
  for (const p of paginas()) {
    assert.equal(/<meta name="robots" content="noindex"/.test(p.html), es404(p), p.ruta);
    const canonica = p.html.match(/<link rel="canonical" href="https:\/\/trastealabs\.com([^"]*)"/)?.[1];
    assert.equal(canonica, es404(p) ? undefined : p.ruta, `${p.ruta}: su dirección canónica no es la suya`);
  }
});

test('los datos estructurados son JSON válido', () => {
  assert.ok(hayDist(), SIN_DIST);
  let vistos = 0;
  for (const p of paginas()) {
    for (const m of p.html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
      const datos = JSON.parse(m[1]);
      assert.equal(datos['@context'], 'https://schema.org', p.ruta);
      vistos++;
    }
  }
  assert.ok(vistos >= 3, 'faltan datos estructurados en la portada, Tiempo o el blog');
});
