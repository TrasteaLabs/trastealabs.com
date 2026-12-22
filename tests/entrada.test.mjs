// La regla de la portada (worker/): a quién se lleva a /en/ y a quién no, con cabeceras de navegadores reales.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/index.mjs';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { hayDist, paginas, SIN_DIST } from './_dist.mjs';
import { vaAlIngles } from '../worker/entrada.mjs';
import { porPeso, preferido } from '../src/lib/preferencia.mjs';

const deFuera = (idiomas, mas = {}) => {
  const h = new Headers({ 'Sec-Fetch-Dest': 'document', 'Sec-Fetch-Site': 'none', ...mas });
  if (idiomas !== undefined) h.set('Accept-Language', idiomas);
  return h;
};

test('el idioma del navegador decide', () => {
  const casos = [
    ['es-ES', false],
    ['es-ES,es;q=0.9,en;q=0.8', false],
    ['ca,es;q=0.9', false],
    ['gl-ES,en;q=0.5', false],
    ['eu', false],
    ['ast,en;q=0.9', false],
    ['fr-FR,es;q=0.8,en;q=0.5', false],
    ['en-GB,en;q=0.9', true],
    ['en-US,es;q=0.8', true],
    ['fr-FR', true],
    ['de,en;q=0.5,es;q=0.3', true],
    // Los pesos desordenados: manda el peso, no el sitio.
    ['en;q=0.3,es;q=0.9', false],
    ['es;q=0.2,en;q=0.7', true],
    // Con peso cero es que no lo quiere.
    ['es;q=0,en;q=0.5', true],
    ['*', true],
    // Empieza por «es» pero no es español.
    ['est', true],
  ];
  for (const [idiomas, ingles] of casos) assert.equal(vaAlIngles(deFuera(idiomas)), ingles, idiomas);
});

test('sin saber el idioma, o sin ser una persona que llega de fuera, no se redirige', () => {
  assert.equal(vaAlIngles(deFuera(undefined)), false, 'sin Accept-Language');
  assert.equal(vaAlIngles(deFuera('')), false, 'Accept-Language vacía');
  assert.equal(vaAlIngles(new Headers({ 'Accept-Language': 'en-US' })), false, 'sin Sec-Fetch-*, como un buscador');
  assert.equal(vaAlIngles(new Headers({ 'Accept-Language': 'en-US', 'Sec-Fetch-Dest': 'document' })), false, 'sin Sec-Fetch-Site');
  assert.equal(vaAlIngles(deFuera('en-US', { 'Sec-Fetch-Site': 'same-origin' })), false, 'ha pulsado «ES» desde /en/');
  assert.equal(vaAlIngles(deFuera('en-US', { 'Sec-Fetch-Dest': 'empty' })), false, 'no es una navegación');
  assert.equal(vaAlIngles(deFuera('en-US', { 'Sec-Fetch-Site': 'cross-site' })), true, 'desde un enlace de otra web');
});

test('la preferencia es la misma con la lista del navegador', () => {
  assert.equal(preferido(['es-MX', 'en']), 'es');
  assert.equal(preferido(['en-US', 'es']), 'en');
  assert.equal(preferido(['pt-BR']), 'en');
  assert.equal(preferido([]), 'en');
  assert.deepEqual(porPeso('a;q=0.1, b , c;q=0.5,d;q=nada'), ['b', 'c', 'a']);
});

const ASSETS = { fetch: async (r) => new Response(`fichero de ${new URL(r.url).pathname}`) };
const pide = (ruta, headers) => worker.fetch(new Request(`https://trastealabs.com${ruta}`, { headers }), { ASSETS });

test('el Worker lleva la portada a /en/ con su consulta y sin que se guarde', async () => {
  const r = await pide('/?de=reddit', deFuera('en-US'));
  assert.equal(r.status, 302);
  assert.equal(r.headers.get('location'), '/en/?de=reddit');
  assert.equal(r.headers.get('cache-control'), 'private, no-store');
  assert.match(r.headers.get('vary'), /Accept-Language/);
  assert.match(r.headers.get('vary'), /Sec-Fetch-Site/);
  assert.equal(r.headers.get('set-cookie'), null);
});

test('el Worker no toca nada más que la portada, y si algo falla sirve el fichero', async () => {
  for (const ruta of ['/en/', '/apps/', '/no-existe/']) assert.equal((await pide(ruta, deFuera('en-US'))).status, 200, ruta);
  assert.equal(await (await pide('/', deFuera('es-ES'))).text(), 'fichero de /');
  const rota = { url: 'https://trastealabs.com/', get headers() { throw new Error('rota'); } };
  assert.equal((await worker.fetch(rota, { ASSETS })).status, 200);
});

test('Cloudflare pasa la portada por el Worker', () => {
  const conf = JSON.parse(readFileSync('wrangler.jsonc', 'utf8').replace(/^\s*\/\/.*$/gm, ''));
  assert.equal(conf.main, './worker/index.mjs');
  assert.deepEqual(conf.assets.run_worker_first, ['/']);
  assert.equal(conf.assets.binding, 'ASSETS');
});

/** Corre el primer script de una portada como lo haría el navegador, y devuelve a dónde salta. */
function salto(ruta, { idioma, tipo = 'navigate', redirectCount = 0, name = '' }) {
  const { html } = paginas().find((p) => p.ruta === ruta);
  const codigo = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]).find((c) => c.includes('salto-idioma'));
  let destino = null;
  const ventana = { name };
  const parado = new Error('sigue la página');
  const contexto = {
    window: ventana,
    location: { search: '?a=1', hash: '', replace: (a) => (destino = a) },
    localStorage: { getItem: () => idioma ?? null },
    performance: { getEntriesByType: () => [{ type: tipo, redirectCount }] },
    document: {
      documentElement: {
        lang: ruta === '/en/' ? 'en' : 'es',
        hasAttribute: () => true,
        classList: { add: () => { throw parado; } },
      },
    },
  };
  try {
    runInNewContext(codigo, contexto);
  } catch (e) {
    if (e !== parado) throw e;
  }
  return { destino, name: ventana.name };
}

test('la elección guardada manda en las dos portadas, sin bucles', () => {
  assert.ok(hayDist(), SIN_DIST);
  assert.equal(salto('/', {}).destino, null, 'sin elección no salta');
  assert.equal(salto('/', { idioma: 'en' }).destino, '/en/?a=1');
  assert.equal(salto('/en/', { idioma: 'es' }).destino, '/?a=1');
  assert.equal(salto('/en/', { idioma: 'es', redirectCount: 1 }).destino, '/?a=1', 'aunque la haya traído el Worker');
  assert.equal(salto('/en/', { idioma: 'en' }).destino, null);
  assert.equal(salto('/en/', { idioma: 'es', tipo: 'back_forward' }).destino, null, 'al volver atrás se respeta la página');
  assert.equal(salto('/', { idioma: 'otra cosa' }).destino, null);
  const { name } = salto('/en/', { idioma: 'es' });
  assert.deepEqual(salto('/en/', { idioma: 'es', name }), { destino: null, name: '' }, 'devuelto al mismo sitio, no insiste');
});
