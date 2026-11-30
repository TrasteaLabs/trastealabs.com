// El menú y el nombre de la sección (encargo 010): cuatro entradas en su orden y «Cómo se hacen» en lugar de
// «Lo que hay detrás» en todo lo que se ve.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { DIST, hayDist, paginas, SIN_DIST } from './_dist.mjs';

const ENTRADAS = [
  ['Aplicaciones', '/apps/'],
  ['Cómo se hacen', '/detras/'],
  ['Blog', '/blog/'],
  ['Sobre mí', '/sobre-mi/'],
];

const pagina = (ruta) => {
  const p = paginas().find((x) => x.ruta === ruta);
  assert.ok(p, `falta la página ${ruta}`);
  return p.html;
};

/** Los enlaces de un trozo de HTML, como [texto visible, href], en su orden. */
function enlaces(trozo) {
  return [...trozo.matchAll(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => [
    m[2]
      .replace(/<span[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/span>/g, '')
      .replace(/<i[^>]*>[\s\S]*?<\/i>/g, '')
      .replace(/<[^>]+>/g, '')
      .replace(/\s+/g, ' ')
      .trim(),
    m[1],
  ]);
}

test('el menú y el pie llevan exactamente las cuatro entradas, en su orden', () => {
  assert.ok(hayDist(), SIN_DIST);
  const html = pagina('/');
  const menu = html.slice(html.indexOf('<nav aria-label="Secciones"'), html.indexOf('</nav>', html.indexOf('<nav aria-label="Secciones"')));
  assert.deepEqual(enlaces(menu), ENTRADAS, 'el menú no lleva las cuatro entradas en su orden');
  const pie = html.slice(html.lastIndexOf('<footer'));
  const lista = pie.slice(pie.indexOf('<ul'),pie.indexOf('</ul>'));
  assert.deepEqual(enlaces(lista), ENTRADAS, 'el pie no lleva las cuatro entradas en su orden');
});

test('en el menú, la sección en la que se está va marcada', () => {
  assert.ok(hayDist(), SIN_DIST);
  for (const [, href] of ENTRADAS) {
    const html = pagina(href);
    const menu = html.slice(html.indexOf('<nav aria-label="Secciones"'));
    const marcadas = [...menu.slice(0, menu.indexOf('</nav>')).matchAll(/<a\b[^>]*href="([^"]*)"[^>]*aria-current="page"/g)];
    assert.deepEqual(marcadas.map((m) => m[1]), [href], `${href}: no va marcada solo su entrada`);
  }
});

// El nombre viejo de la sección: con mayúscula, entre comillas angulares, o en minúscula junto al blog (como
// decía la línea de tiempo de la entrada). La frase normal de Cristal («deja ver lo que hay detrás») no es el
// nombre y tiene que pasar.
const NOMBRE_VIEJO = /Lo que hay detrás|«lo que hay detrás»|lo que hay detrás y (?:el|este) blog/;

test('la expresión del nombre viejo caza el nombre y deja pasar la frase normal', () => {
  for (const s of [
    'Lo que hay detrás',
    'Las páginas de «Lo que hay detrás» y el blog',
    '<h2>Lo que hay detrás</h2>',
    'en «lo que hay detrás»',
    'y, por último, lo que hay detrás y este blog.',
  ]) {
    assert.match(s, NOMBRE_VIEJO, `no caza «${s}»`);
  }
  for (const s of ['una capa translúcida que deja ver lo que hay detrás.', 'Lo demás que hay detrás', 'quién hay detrás']) {
    assert.doesNotMatch(s, NOMBRE_VIEJO, `caza de más «${s}»`);
  }
});

test('ninguna página enseña el nombre viejo de la sección', () => {
  assert.ok(hayDist(), SIN_DIST);
  for (const p of paginas()) {
    const visible = p.html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
    assert.doesNotMatch(visible, NOMBRE_VIEJO, `${p.ruta} sigue enseñando «Lo que hay detrás»`);
  }
  for (const f of ['rss.xml', 'sitemap.xml']) {
    assert.doesNotMatch(readFileSync(join(DIST, f), 'utf8'), NOMBRE_VIEJO, `${f} sigue con «Lo que hay detrás»`);
  }
});

test('el índice, cada pieza y la portada llevan el rótulo «Cómo se hacen»', () => {
  assert.ok(hayDist(), SIN_DIST);
  assert.match(pagina('/detras/'), /<p class="rotulo etiqueta"[^>]*>Cómo se hacen<\/p>/, '/detras/: falta el rótulo');
  assert.match(pagina('/detras/becario/'), /<a href="\/detras\/"[^>]*>Cómo se hacen<\/a>/, '/detras/becario/: falta la miga');
  assert.match(pagina('/'), /id="t-detras"[^>]*>Cómo se hacen</, 'la portada: falta el rótulo del último bloque');
});
