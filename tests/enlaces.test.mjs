// Los enlaces internos de dist/ llevan a una página o fichero que existe, y los #anclas a un id de esa página.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, hayDist, paginas, SIN_DIST } from './_dist.mjs';

function ids(html) {
  return new Set([...html.matchAll(/\sid\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]));
}

test('cada enlace interno lleva a algo que existe', () => {
  assert.ok(hayDist(), SIN_DIST);
  const todas = paginas();
  const porRuta = new Map(todas.map((p) => [p.ruta, p]));
  const fallos = [];
  for (const p of todas) {
    const propios = ids(p.html);
    for (const m of p.html.matchAll(/\s(?:href|src)\s*=\s*["']([^"']+)["']/gi)) {
      const url = m[1];
      if (/^(https?:|mailto:|tel:|data:|\/\/)/i.test(url)) continue;
      const [camino, ancla] = url.split('#');
      if (!camino) {
        if (ancla && !propios.has(ancla)) fallos.push(`${p.ruta} → #${ancla} (no hay ese id)`);
        continue;
      }
      if (!camino.startsWith('/')) {
        fallos.push(`${p.ruta} → ${url} (enlace relativo: mejor desde la raíz)`);
        continue;
      }
      const limpio = camino.split('?')[0];
      if (porRuta.has(limpio)) {
        if (ancla && !ids(porRuta.get(limpio).html).has(ancla)) fallos.push(`${p.ruta} → ${url} (no hay ese id)`);
        continue;
      }
      if (limpio.endsWith('/') ? false : existsSync(join(DIST, limpio))) continue;
      fallos.push(`${p.ruta} → ${url} (no existe)`);
    }
  }
  assert.deepEqual(fallos, []);
});

test('cada página tiene su primera pantalla marcada (#primera) para las transiciones', () => {
  assert.ok(hayDist(), SIN_DIST);
  const sin = paginas()
    .filter((p) => !ids(p.html).has('primera'))
    .map((p) => p.ruta);
  assert.deepEqual(sin, []);
});
