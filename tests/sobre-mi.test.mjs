// «Sobre mí» con «El proyecto» dentro (encargo 010): una sola página, /proyecto/ redirige a su segunda mitad.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { textosVisibles } from '../tools/voz.mjs';
import { DIST, hayDist, paginas, SIN_DIST } from './_dist.mjs';

const pagina = (ruta) => {
  const p = paginas().find((x) => x.ruta === ruta);
  assert.ok(p, `falta la página ${ruta}`);
  return p.html;
};
const cuenta = (texto, trozo) => texto.split(trozo).length - 1;

test('/proyecto/ ya no es una página y redirige a /sobre-mi/#proyecto', () => {
  assert.ok(hayDist(), SIN_DIST);
  assert.ok(!paginas().some((p) => p.ruta === '/proyecto/'), '/proyecto/ sigue siendo una página');
  const fichero = join(DIST, '_redirects');
  assert.ok(existsSync(fichero), 'falta dist/_redirects');
  const reglas = readFileSync(fichero, 'utf8')
    .split(/\r?\n/)
    .filter((l) => l.trim() && !l.startsWith('#'))
    .map((l) => l.trim().split(/\s+/));
  for (const origen of ['/proyecto/', '/proyecto']) {
    assert.ok(
      reglas.some(([de, a, codigo]) => de === origen && a === '/sobre-mi/#proyecto' && codigo === '301'),
      `falta la redirección 301 de ${origen} a /sobre-mi/#proyecto`,
    );
  }
});

test('/proyecto/ no está en el mapa del sitio y ningún enlace interno apunta a ella', () => {
  assert.ok(hayDist(), SIN_DIST);
  const mapa = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  assert.doesNotMatch(mapa, /\/proyecto\//, 'el mapa del sitio sigue con /proyecto/');
  assert.match(mapa, /\/sobre-mi\//, 'al mapa del sitio le falta /sobre-mi/');
  for (const p of paginas()) {
    assert.doesNotMatch(p.html, /href="\/proyecto\/?(#[^"]*)?"/, `${p.ruta} sigue enlazando a /proyecto/`);
  }
});

test('/sobre-mi/ tiene el ancla «proyecto», un solo h1 y los apartados del proyecto como h3', () => {
  assert.ok(hayDist(), SIN_DIST);
  const html = pagina('/sobre-mi/');
  assert.match(html, /<section[^>]*\sid="proyecto"/, 'falta la parte con id="proyecto"');
  assert.equal(cuenta(html, '<h1'), 1, 'tiene que haber un solo h1');
  const parte = html.slice(html.indexOf('id="proyecto"'));
  assert.match(parte, /<h2[^>]*>Lo que me he propuesto con todo esto<\/h2>/, 'el titular del proyecto no es un h2');
  for (const h of [
    'Todo se va abriendo',
    'No recojo ningún dato',
    'Es gratis y sin anuncios',
    'En español',
    'De dónde viene la inspiración',
    'Tendrán cosas por pulir',
    'Cómo participar',
  ]) {
    assert.match(parte, new RegExp(`<h3[^>]*>${h}</h3>`), `«${h}» no va como h3 dentro de la parte del proyecto`);
  }
  const bloques = textosVisibles(html);
  assert.ok(bloques.indexOf('Lo que hago fuera de esto') < bloques.indexOf('El proyecto'), '«El proyecto» no va después de «Sobre mí»');
});

test('/sobre-mi/ tiene un solo bloque de contacto, el de «Cómo participar»', () => {
  assert.ok(hayDist(), SIN_DIST);
  const html = pagina('/sobre-mi/');
  const principal = html.slice(html.indexOf('<main'), html.indexOf('</main>'));
  assert.equal(cuenta(principal, 'class="contacto"'), 1, 'tiene que haber un solo bloque de contacto');
  assert.ok(!textosVisibles(html).includes('Si quieres escribirme'), 'sigue el apartado «Si quieres escribirme»');
  assert.ok(principal.indexOf('class="contacto"') > principal.indexOf('Cómo participar'), 'el contacto no va tras «Cómo participar»');
});
