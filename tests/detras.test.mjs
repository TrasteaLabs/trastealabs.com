// «Lo que hay detrás» (encargo 003): cuatro piezas con su página, sin índice, y la portada enlazando a ellas.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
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
  assert.equal(esquemaDetras.safeParse({ ...bueno, hace: [] }).success, false, 'hace vacío');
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

test('no existe página índice /detras/', () => {
  assert.ok(hayDist(), SIN_DIST);
  assert.equal(
    paginas().some((p) => p.ruta === '/detras/'),
    false,
    'hay una página /detras/',
  );
  assert.equal(existsSync('dist/detras/index.html'), false);
});
