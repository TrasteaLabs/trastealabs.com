// El repaso del 22-12-2026: la imagen al compartir, la galería sin capturas sueltas, el botón del menú que no pisa el
// texto, el peso de la letra, las capturas ligeras y la privacidad de cada aplicación.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { parse } from 'yaml';
import { DIST, hayDist, ficheros, paginas, SIN_DIST } from './_dist.mjs';

const dirApps = join('src', 'content', 'apps');
const apps = readdirSync(dirApps).map((f) => ({
  id: f.replace(/\.md$/, ''),
  ...parse(readFileSync(join(dirApps, f), 'utf8').split(/^---\r?$/m)[1]),
}));
const pagina = (ruta) => paginas().find((p) => p.ruta === ruta)?.html ?? '';
const css = () => [...ficheros()].filter((f) => f.endsWith('.css')).map((f) => readFileSync(f, 'utf8')).join('\n');

test('cada página lleva una imagen para compartir de 1200 × 630, y cada aplicación la suya', async () => {
  assert.ok(hayDist(), SIN_DIST);
  const vistas = new Set();
  for (const p of paginas()) {
    const src = p.html.match(/property="og:image" content="https:\/\/trastealabs\.com([^"]+)"/)?.[1];
    assert.ok(src, `${p.ruta}: sin imagen para compartir`);
    assert.ok(existsSync(join(DIST, src)), `${p.ruta}: no existe ${src} (se hace con node tools/compartir.mjs)`);
    vistas.add(src);
  }
  for (const a of apps) assert.ok(vistas.has(`/compartir/${a.id}.jpg`), `${a.id}: sin imagen propia`);
  for (const src of vistas) {
    const { width, height } = await sharp(join(DIST, src)).metadata();
    assert.deepEqual([width, height], [1200, 630], src);
  }
});

test('la galería de capturas no deja ninguna suelta en la última fila', () => {
  for (const a of apps) {
    const n = (a.capturas ?? []).length;
    assert.ok(n < 2 || n % 4 === 0 || n % 3 === 0, `${a.id}: ${n} capturas no llenan filas de tres ni de cuatro`);
  }
});

test('las capturas van en WebP y con su versión pequeña', () => {
  for (const a of apps)
    for (const c of [...(a.capturas ?? []), ...(a.ambientes ?? [])]) {
      assert.match(c.src, /\.webp$/, `${c.src}: pásala a WebP`);
      assert.ok(existsSync(join('public', c.src.replace(/\.webp$/, '-360.webp'))), `${c.src}: falta la de 360 (node tools/capturas.mjs)`);
    }
});

test('el botón del menú desenfoca lo que tiene detrás y se retira al bajar en pantallas estrechas', () => {
  assert.ok(hayDist(), SIN_DIST);
  assert.match(css(), /\.pildora[^{}]*\{[^{}]*(?<!-webkit-)backdrop-filter:\s*blur/, 'el compilador se ha comido el desenfoque del botón');
  assert.match(css(), /html\.leyendo[^{}]*\.pildora[^{}]*:not\(:focus-visible\)/);
});

test('lo que se lee de seguido va en 400', () => {
  const global = readFileSync('src/styles/global.css', 'utf8');
  assert.match(global, /--p-lectura:\s*400;/);
  assert.match(global, /body\s*\{[^}]*font-weight:\s*var\(--p-lectura\)/);
});

test('Privacidad enlaza la política de cada aplicación que la tiene', () => {
  assert.ok(hayDist(), SIN_DIST);
  const html = pagina('/privacidad/');
  for (const a of apps) if (a.privacidad) assert.ok(html.includes(`href="${a.privacidad}"`), `falta la de ${a.nombre}`);
});
