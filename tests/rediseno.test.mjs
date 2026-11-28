// El rediseño (encargo 002): el 3D se quitó entero y la portada lleva los textos que aprobó Álvaro, tal cual.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hayDist, ficheros, SIN_DIST } from './_dist.mjs';

/** Rastros de una librería de 3D o de WebGL en un fichero compilado. */
export function rastros3D(texto) {
  return ['WebGLRenderer', 'THREE.', 'three.module', "getContext('webgl", 'getContext("webgl', 'WebGL2RenderingContext'].filter((r) =>
    texto.includes(r),
  );
}

test('el detector de 3D caza lo que promete', () => {
  assert.ok(rastros3D('const r = new WebGLRenderer({ antialias: true })').length > 0);
  assert.ok(rastros3D('lienzo.getContext("webgl2")').length > 0);
  assert.deepEqual(rastros3D("lienzo.getContext('2d')"), []);
});

test('nada de dist/ carga ya la librería del 3D', () => {
  assert.ok(hayDist(), SIN_DIST);
  const fallos = [];
  for (const f of ficheros()) {
    if (!/\.(html|m?js)$/.test(f)) continue;
    for (const r of rastros3D(readFileSync(f, 'utf8'))) fallos.push(`${f}: ${r}`);
  }
  assert.deepEqual(fallos, []);
  const paquete = JSON.parse(readFileSync('package.json', 'utf8'));
  assert.equal(paquete.dependencies?.three, undefined, 'three sigue en package.json');
});
