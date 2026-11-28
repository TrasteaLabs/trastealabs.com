// «Lo que hay detrás» (encargo 003): cuatro piezas con su página y la portada enlazando a ellas.
// Desde el encargo 005 tiene índice en /detras/, entrada en el menú y «qué hace y qué no» en prosa.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { esquemaDetras } from '../src/content/esquema.mjs';
import { textosVisibles } from '../tools/voz.mjs';
import { hayDist, paginas, SIN_DIST } from './_dist.mjs';

const CARPETA = 'src/content/detras';
const IDS = ['becario', 'cristal', 'consumo', 'investigacion'];
const leer = (f) => {
  const texto = readFileSync(join(CARPETA, f), 'utf8');
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  assert.ok(m, `${f} no tiene frontmatter`);
  return { id: f.replace(/\.md$/, ''), datos: parse(m[1]), cuerpo: m[2].trim() };
};
const todas = readdirSync(CARPETA)
  .filter((f) => f.endsWith('.md'))
  .map(leer);
const pieza = (id) => todas.find((p) => p.id === id);

// Las frases aprobadas por Álvaro para las filas de la portada, en el orden de `orden`. Mismas que en rediseno.test.mjs.
const FILAS = [
  'Es mi forma de trabajar con la inteligencia artificial. Le cuento una idea, me hace preguntas hasta tenerla clara y luego la construye.',
  'Las reglas de diseño que siguen todas las aplicaciones, para que formen parte de un mismo ecosistema.',
  'Un panel para tener controlado cuánto me cuesta cada proyecto mientras lo construyo.',
  'Antes de construir nada miro cómo lo han resuelto otros y qué me encaja a mí. Aquí lo voy contando.',
];

const pagina = (ruta) => {
  const p = paginas().find((x) => x.ruta === ruta);
  assert.ok(p, `falta la página ${ruta}`);
  return p.html;
};
const cuenta = (html, texto) => html.split(texto).length - 1;

test('hay cuatro piezas y cada una cumple el esquema, tiene historia y su idea empieza por «La idea es »', () => {
  assert.deepEqual(todas.map((p) => p.id).sort(), [...IDS].sort());
  for (const p of todas) {
    const r = esquemaDetras.safeParse(p.datos);
    assert.ok(r.success, `${p.id}: ${r.error?.issues.map((i) => `${i.path.join('.')} ${i.message}`).join('; ')}`);
    assert.ok(p.cuerpo.length > 200, `${p.id}: falta la historia`);
    assert.ok(p.datos.idea.startsWith('La idea es '), `${p.id}: la idea no empieza por «La idea es »`);
  }
});

test('el esquema rechaza un fichero mal hecho', () => {
  const bueno = pieza('becario').datos;
  assert.equal(esquemaDetras.safeParse(bueno).success, true);
  assert.equal(esquemaDetras.safeParse({ ...bueno, texto: undefined }).success, false, 'sin texto');
  assert.equal(esquemaDetras.safeParse({ ...bueno, idea: 'Simplificar el trabajo.' }).success, false, 'idea sin «La idea es»');
  assert.equal(esquemaDetras.safeParse({ ...bueno, idea: 'La idea es' }).success, false, 'idea sin el espacio de después');
  assert.equal(esquemaDetras.safeParse({ ...bueno, codigo: 'no es una url' }).success, false, 'codigo que no es una URL');
});

test('las frases «texto» de los ficheros son, tal cual, las cuatro aprobadas', () => {
  const ordenadas = [...todas].sort((a, b) => a.datos.orden - b.datos.orden);
  assert.deepEqual(
    ordenadas.map((p) => p.datos.texto),
    FILAS,
  );
});

test('en la web existe la página de cada pieza, con su idea arriba y enlaces a las otras tres', () => {
  assert.ok(hayDist(), SIN_DIST);
  for (const id of IDS) {
    const html = pagina(`/detras/${id}/`);
    const bloques = textosVisibles(html);
    const idea = pieza(id).datos.idea;
    assert.ok(bloques.includes(idea), `falta la idea en /detras/${id}/, tal cual`);
    assert.ok(bloques.indexOf('Su historia') >= 0, `/detras/${id}/: falta el rótulo «Su historia»`);
    assert.ok(bloques.indexOf(idea) < bloques.indexOf('Su historia'), `/detras/${id}/: la idea no va antes de la historia`);
    for (const otra of IDS.filter((o) => o !== id)) {
      assert.ok(html.includes(`href="/detras/${otra}/"`), `/detras/${id}/ no enlaza a /detras/${otra}/`);
    }
  }
});

test('la portada enlaza una vez a cada pieza y ya no a /proyecto/#…; /proyecto/ también enlaza a cada una', () => {
  assert.ok(hayDist(), SIN_DIST);
  const portada = pagina('/');
  for (const id of IDS) {
    assert.equal(cuenta(portada, `href="/detras/${id}/"`), 1, `la portada tiene que enlazar exactamente una vez a /detras/${id}/`);
    assert.doesNotMatch(portada, new RegExp(`href="/proyecto/#${id}"`), `la portada sigue enlazando a /proyecto/#${id}`);
  }
  const proyecto = pagina('/proyecto/');
  for (const id of IDS) assert.ok(proyecto.includes(`href="/detras/${id}/"`), `/proyecto/ no enlaza a /detras/${id}/`);
});

test('«qué hace» y «qué no hace» van en prosa, un párrafo cada uno, sin listas', () => {
  assert.ok(hayDist(), SIN_DIST);
  for (const p of todas) {
    for (const campo of ['queHace', 'queNoHace']) {
      assert.equal(typeof p.datos[campo], 'string', `${p.id}: falta ${campo}`);
      assert.ok(p.datos[campo].length > 80, `${p.id}: ${campo} se ha quedado corto`);
    }
    assert.equal(p.datos.hace, undefined, `${p.id}: sigue la lista «hace»`);
    assert.equal(p.datos.noHace, undefined, `${p.id}: sigue la lista «noHace»`);
    const html = pagina(`/detras/${p.id}/`);
    const bloques = textosVisibles(html);
    assert.ok(bloques.includes('Qué hace y qué no'), `/detras/${p.id}/: falta el rótulo «Qué hace y qué no»`);
    assert.ok(bloques.includes(p.datos.queHace), `/detras/${p.id}/: falta el párrafo de lo que hace`);
    assert.ok(bloques.includes(p.datos.queNoHace), `/detras/${p.id}/: falta el párrafo de lo que no hace`);
    assert.doesNotMatch(html, /class="lista/, `/detras/${p.id}/ sigue teniendo listas de viñetas`);
  }
});

test('existe el índice /detras/, con la frase de la portada y un enlace a cada pieza', () => {
  assert.ok(hayDist(), SIN_DIST);
  const html = pagina('/detras/');
  const bloques = textosVisibles(html);
  assert.ok(bloques.includes('Las aplicaciones son el resultado.'), '/detras/: falta el titular');
  assert.ok(
    bloques.includes('Antes de cada una hay una investigación, un plan y una metodología de trabajo que se va puliendo.'),
    '/detras/: falta la entrada',
  );
  for (const id of IDS) assert.equal(cuenta(html, `href="/detras/${id}/"`), 1, `/detras/ tiene que enlazar una vez a /detras/${id}/`);
});

test('«Lo que hay detrás» está en el menú y en el pie, entre «Aplicaciones» y «Blog»', () => {
  assert.ok(hayDist(), SIN_DIST);
  const html = pagina('/');
  const menu = html.slice(html.indexOf('<dialog'), html.indexOf('</dialog>'));
  const pie = html.slice(html.lastIndexOf('<footer'));
  for (const [donde, trozo] of [['menú', menu], ['pie', pie]]) {
    const a = trozo.indexOf('href="/apps/"');
    const d = trozo.indexOf('href="/detras/"');
    const b = trozo.indexOf('href="/blog/"');
    assert.ok(a >= 0 && d > a && b > d, `en el ${donde}, /detras/ no va entre /apps/ y /blog/`);
    assert.ok(trozo.includes('Lo que hay detrás'), `en el ${donde} falta «Lo que hay detrás»`);
  }
});
