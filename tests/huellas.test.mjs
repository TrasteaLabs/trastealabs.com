// Que el inglés no se quede viejo: la huella cambia cuando cambia lo que se lee, y solo entonces.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { huella, parejas, revisarHuellas } from '../tools/huellas.mjs';
import { unirApp } from '../src/content/unir.mjs';
import { PARES } from '../src/lib/idiomas.mjs';

const tiempo = readFileSync('src/content/apps/tiempo.md', 'utf8');
const cambia = (de, a) => {
  assert.ok(tiempo.includes(de), `ya no está «${de}» en tiempo.md`);
  return huella(tiempo.replace(de, a), 'apps') !== huella(tiempo, 'apps');
};

test('todo el inglés está al día con su español', () => {
  assert.ok(parejas().length >= 14, 'faltan textos en el control');
  assert.deepEqual(revisarHuellas(), []);
});

test('la huella cambia al tocar lo que se lee', () => {
  assert.ok(cambia('simple por fuera', 'sencillo por fuera'), 'el lema');
  assert.ok(cambia('No tiene anuncios', 'Sin anuncios'), 'una línea de una lista');
  assert.ok(cambia('pie: Ajustes', 'pie: Opciones'), 'el pie de una captura');
  assert.ok(cambia('por si quieres ver cómo funciona', 'para que veas cómo funciona'), 'la historia');
  assert.ok(cambia('El mapa de la Luna', 'El plano de la Luna'), 'el detalle de una fuente');
});

test('la huella no cambia por un dato que se hereda ni por los finales de línea', () => {
  assert.equal(cambia("color: '#3D5A8A'", "color: '#000000'"), false, 'el color');
  assert.equal(cambia('orden: 1', 'orden: 3'), false, 'el orden');
  assert.equal(cambia('latest/download/tiempo.apk', 'latest/download/otro.apk'), false, 'la descarga');
  const lf = tiempo.replace(/\r\n/g, '\n');
  assert.equal(huella(lf.replace(/\n/g, '\r\n'), 'apps'), huella(lf, 'apps'));
});

test('al juntar los dos idiomas, falla si falta una captura o una línea', () => {
  const es = { capturas: [{ src: '/a/uno.webp', alt: 'x', pie: 'y', ancho: 1, alto: 2 }], tambien: ['a', 'b'] };
  const en = { capturas: { uno: { alt: 'X', pie: 'Y' } }, tambien: ['A', 'B'] };
  assert.deepEqual(unirApp('p', es, en).capturas, [{ src: '/a/uno.webp', alt: 'X', pie: 'Y', ancho: 1, alto: 2 }]);
  assert.throws(() => unirApp('p', es, { ...en, capturas: {} }), /no tiene «uno»/);
  assert.throws(() => unirApp('p', es, { ...en, capturas: { ...en.capturas, dos: { alt: 'Z' } } }), /tiene «dos»/);
  assert.throws(() => unirApp('p', es, { ...en, tambien: ['A'] }), /tambien/);
});

test('cada entrada del blog tiene su dirección inglesa escrita en la tabla', () => {
  const enTabla = new Set(PARES.map(([es]) => es));
  for (const { es, tipo } of parejas()) {
    if (tipo !== 'blog') continue;
    const ruta = `/blog/${es.split(/[\\/]/).pop().replace(/\.md$/, '')}/`;
    assert.ok(enTabla.has(ruta), `falta ${ruta} en PARES (src/lib/idiomas.mjs)`);
  }
});
