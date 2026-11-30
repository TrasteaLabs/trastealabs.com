// La colección de aplicaciones: campos completos, y las «en camino» sin botón de descarga.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { esquemaApp } from '../src/content/esquema.mjs';
import { hayDist, paginas, SIN_DIST } from './_dist.mjs';

const CARPETA = 'src/content/apps';
const leer = (f) => {
  const texto = readFileSync(join(CARPETA, f), 'utf8');
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  assert.ok(m, `${f} no tiene frontmatter`);
  return { id: f.replace(/\.md$/, ''), datos: parse(m[1]), cuerpo: m[2].trim() };
};
const todas = readdirSync(CARPETA)
  .filter((f) => f.endsWith('.md'))
  .map(leer);

test('hay cuatro aplicaciones y cada una cumple el esquema y tiene su historia', () => {
  assert.deepEqual(todas.map((a) => a.id).sort(), ['cuaderno', 'finanzas', 'personalos', 'tiempo']);
  for (const a of todas) {
    const r = esquemaApp.safeParse(a.datos);
    assert.ok(r.success, `${a.id}: ${r.error?.issues.map((i) => `${i.path.join('.')} ${i.message}`).join('; ')}`);
    assert.ok(a.cuerpo.length > 200, `${a.id}: falta la historia`);
  }
});

test('el esquema no deja publicar sin descarga ni enseñar descarga en camino', () => {
  const tiempo = todas.find((a) => a.id === 'tiempo').datos;
  const sinDescarga = { ...tiempo, descarga: undefined };
  assert.equal(esquemaApp.safeParse(sinDescarga).success, false);
  const enCaminoConDescarga = { ...todas.find((a) => a.id === 'personalos').datos, descarga: 'https://ejemplo.com/a.apk' };
  assert.equal(esquemaApp.safeParse(enCaminoConDescarga).success, false);
  const sinFrase = { ...tiempo, frase: undefined };
  assert.equal(esquemaApp.safeParse(sinFrase).success, false);
});

test('cada aplicación tiene su lema y su idea, y la idea empieza por «La idea es»', () => {
  for (const a of todas) {
    assert.ok(typeof a.datos.lema === 'string' && a.datos.lema.length > 20, `${a.id}: falta el lema`);
    assert.ok(typeof a.datos.idea === 'string' && a.datos.idea.length > 60, `${a.id}: falta la idea`);
    assert.match(a.datos.idea, /^La idea es /, `${a.id}: la idea no empieza por «La idea es»`);
  }
  const tiempo = todas.find((a) => a.id === 'tiempo').datos;
  assert.equal(esquemaApp.safeParse({ ...tiempo, lema: undefined }).success, false);
  assert.equal(esquemaApp.safeParse({ ...tiempo, idea: undefined }).success, false);
  assert.equal(esquemaApp.safeParse({ ...tiempo, idea: 'Simplificar el tiempo de hoy.' }).success, false);
});

test('en la web, las publicadas llevan a su última versión y las «en camino» no enseñan descarga', () => {
  assert.ok(hayDist(), SIN_DIST);
  const porRuta = new Map(paginas().map((p) => [p.ruta, p.html]));
  for (const a of todas) {
    const html = porRuta.get(`/apps/${a.id}/`);
    assert.ok(html, `falta la página /apps/${a.id}/`);
    const descargas = [...html.matchAll(/<a\b[^>]*data-descarga[^>]*>/g)].map((m) => m[0]);
    if (a.datos.estado === 'publicada') {
      assert.ok(descargas.length > 0, `${a.id}: falta el botón de descarga`);
      for (const d of descargas) assert.ok(d.includes(`href="https://github.com/TrasteaLabs/${a.id}/releases/latest"`), `${a.id}: la descarga no lleva a su última versión`);
    } else {
      assert.equal(descargas.length, 0, `${a.id} está en camino y enseña descarga`);
      assert.doesNotMatch(html, /\.apk/i, `${a.id} habla de un .apk`);
    }
  }
});
