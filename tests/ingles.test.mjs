// La web en inglés (encargo 012): cada página con su gemela, nada en español por el camino y las frases de partida.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { decodificar, sinOtroIdioma, textosVisibles } from '../tools/voz.mjs';
import { enIdioma, gemela, idiomaDe } from '../src/lib/idiomas.mjs';
import { DIST, enIngles, es404, hayDist, paginas, SIN_DIST } from './_dist.mjs';

const pagina = (ruta) => {
  const p = paginas().find((x) => x.ruta === ruta);
  assert.ok(p, `falta la página ${ruta}`);
  return p.html;
};
const APPS = ['tiempo', 'cuaderno', 'dosier', 'finanzas'];
const PIEZAS = ['becario', 'cristal', 'consumo', 'research'];

test('la tabla de direcciones va y vuelve', () => {
  assert.equal(enIdioma('/', 'en'), '/en/');
  assert.equal(enIdioma('/apps/tiempo/', 'en'), '/en/apps/tiempo/');
  assert.equal(enIdioma('/detras/investigacion/', 'en'), '/en/how-theyre-made/research/');
  assert.equal(enIdioma('/detras/becario/', 'en'), '/en/how-theyre-made/becario/');
  assert.equal(enIdioma('/sobre-mi/', 'es'), '/sobre-mi/');
  assert.equal(gemela('/404/'), '/en/');
  assert.equal(gemela('/en/404/'), '/');
  assert.equal(idiomaDe('/entrada/'), 'es', '«/en» solo cuenta como carpeta');
  for (const p of paginas()) if (!es404(p)) assert.equal(gemela(gemela(p.ruta)), p.ruta);
});

test('toda página tiene gemela, y sus hreflang son recíprocos y completos', () => {
  assert.ok(hayDist(), SIN_DIST);
  const todas = paginas().filter((p) => !es404(p));
  const rutas = new Set(todas.map((p) => p.ruta));
  const alternativas = (html) =>
    Object.fromEntries([...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="https:\/\/trastealabs\.com([^"]*)"/g)].map((m) => [m[1], m[2]]));
  assert.equal(todas.filter(enIngles).length, todas.length / 2);
  for (const p of todas) {
    const otra = gemela(p.ruta);
    assert.ok(rutas.has(otra), `${p.ruta} no tiene gemela (${otra})`);
    const [es, en] = enIngles(p) ? [otra, p.ruta] : [p.ruta, otra];
    assert.deepEqual(alternativas(p.html), { es, en, 'x-default': en }, p.ruta);
    assert.match(p.html, new RegExp(`<html lang="${enIngles(p) ? 'en' : 'es'}"`), p.ruta);
    assert.match(p.html, new RegExp(`og:locale" content="${enIngles(p) ? 'en_US' : 'es_ES'}"`), p.ruta);
    assert.match(p.html, new RegExp(`og:locale:alternate" content="${enIngles(p) ? 'es_ES' : 'en_US'}"`), p.ruta);
  }
  const mapa = readFileSync(join(DIST, 'sitemap.xml'), 'utf8');
  for (const [, loc, resto] of mapa.matchAll(/<url><loc>https:\/\/trastealabs\.com([^<]*)<\/loc>([\s\S]*?)<\/url>/g)) {
    const suyas = [...resto.matchAll(/hreflang="([^"]+)" href="https:\/\/trastealabs\.com([^"]*)"/g)].map((m) => [m[1], m[2]]);
    assert.deepEqual(suyas, [['es', enIdioma(loc, 'es')], ['en', enIdioma(loc, 'en')], ['x-default', enIdioma(loc, 'en')]], loc);
  }
});

test('el cambio de idioma está en la cabecera, el menú y el pie, y lleva a la gemela', () => {
  assert.ok(hayDist(), SIN_DIST);
  for (const p of paginas()) {
    const otro = enIngles(p) ? 'es' : 'en';
    const enlaces = [...p.html.matchAll(/<a\b[^>]*\sdata-idioma="[^"]*"[^>]*>/g)].map((m) => m[0]);
    assert.equal(enlaces.length, 3, p.ruta);
    for (const a of enlaces) {
      for (const t of [`href="${gemela(p.ruta)}"`, `hreflang="${otro}"`, ` lang="${otro}"`]) assert.ok(a.includes(t), `${p.ruta}: ${a}`);
      assert.ok(a.includes(otro === 'en' ? 'aria-label="Read this page in English"' : 'aria-label="Leer esta página en español"'), a);
    }
    // El aviso sale oculto (sin JavaScript no aparece), y en el 404 no está, porque esa página no existe en ninguno.
    const aviso = p.html.match(/<div\b[^>]*data-aviso-idioma[^>]*>/)?.[0];
    if (es404(p)) assert.equal(aviso, undefined);
    else assert.match(aviso, /\shidden/, p.ruta);
  }
});

/** Todo lo que se lee o se oye de una página, también lo de los dibujos, los alt y las etiquetas de accesibilidad. */
function todoElTexto(html) {
  const cuerpo = sinOtroIdioma(html).replace(/<script\b(?![^>]*ld\+json)[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<!--[\s\S]*?-->/g, ' ');
  const atributos = [...cuerpo.matchAll(/\s(?:alt|aria-label|title|content|data-pie|data-pista|data-parar|data-seguir)="([^"]*)"/g)].map((m) => m[1]);
  return [...cuerpo.replace(/<\/?(?:a|b|em|small|code)\b[^>]*>/g, '').split(/<[^>]+>/), ...atributos].map((t) => decodificar(t).trim()).filter(Boolean);
}
const ESPANOL = /[¿¡ñ«»]|(?<!\p{L})(?:el|la|los|las|una|que|de|del|con|para|por|pero|más|también|está|están|qué|cómo|aplicaci[oó]n(?:es)?|captura|descargar|móvil|sin|su|se|y)(?!\p{L})/iu;
// Nombres propios que llevan una de esas palabras: ninguno hoy. Si algún día hace falta, se añade aquí entero.
const NOMBRES = [];
const enEspanol = (t) => ESPANOL.test(NOMBRES.reduce((x, n) => x.replaceAll(n, ''), t));

test('el detector de español caza lo que promete', () => {
  for (const t of ['Sigue bajando y verás', 'Qué hace', 'medido por aquí', 'Descargar', '«Adelante»', 'Una aplicación']) assert.ok(enEspanol(t), t);
  for (const t of ['Álvaro García · Córdoba, Spain', 'Under Ajustes, Actualizaciones (settings, updates)', 'Tiempo', 'Finanzas']) assert.ok(!enEspanol(t), t);
});

test('en /en/ no se cuela texto español ni enlaces a páginas españolas', () => {
  assert.ok(hayDist(), SIN_DIST);
  const fallos = [];
  for (const p of paginas().filter(enIngles)) {
    for (const t of todoElTexto(p.html)) if (enEspanol(t)) fallos.push(`${p.ruta}: ${t.slice(0, 90)}`);
    for (const m of sinOtroIdioma(p.html).matchAll(/<a\b[^>]*\shref="(\/[^"]*)"/g)) if (idiomaDe(m[1]) !== 'en') fallos.push(`${p.ruta} enlaza a ${m[1]}`);
  }
  assert.deepEqual(fallos, []);
});

// Lo que se escribe igual en los dos idiomas: nombres propios, cifras y etiquetas técnicas.
const IGUALES = new Set(
  (
    'Blog|GitHub|Trastea Labs|Tiempo|Cuaderno|Dosier|Finanzas|Becario|Cristal|Consumo|Plugin|plugins|GPL-3.0|Open-Meteo|AEMET|Copernicus|' +
    'GeoNames|NASA|Opus|Fable|Sonnet|Aa|#ebebe7|light|no-referrer|website|article|image/jpeg|en_US|es_ES|summary_large_image'
  ).split('|'),
);

test('ningún texto corto se queda igual que en la página española', () => {
  assert.ok(hayDist(), SIN_DIST);
  const iguales = new Set();
  for (const p of paginas().filter((x) => enIngles(x) && !es404(x))) {
    const es = new Set(todoElTexto(pagina(gemela(p.ruta))));
    for (const t of todoElTexto(p.html)) if (es.has(t) && /\p{L}{2}/u.test(t) && !/^[{\d]|https?:|@|width=/.test(t) && !IGUALES.has(t.replace(' · Trastea Labs', ''))) iguales.add(t);
  }
  assert.deepEqual([...iguales], []);
});

test('en las españolas, los enlaces internos siguen en español', () => {
  assert.ok(hayDist(), SIN_DIST);
  for (const p of paginas().filter((x) => !enIngles(x)))
    for (const m of sinOtroIdioma(p.html).matchAll(/<a\b[^>]*\shref="(\/[^"]*)"/g)) assert.equal(idiomaDe(m[1]), 'es', `${p.ruta} enlaza a ${m[1]}`);
});

test('las dos versiones de una página tienen las mismas piezas', () => {
  assert.ok(hayDist(), SIN_DIST);
  const cuenta = (html) => {
    const limpio = sinOtroIdioma(html);
    return Object.fromEntries(['section', 'h1', 'h2', 'h3', 'li', 'img', 'figure', 'button', 'dt'].map((e) => [e, limpio.split(`<${e}`).length - 1]));
  };
  for (const p of paginas().filter((x) => !enIngles(x) && !es404(x))) assert.deepEqual(cuenta(pagina(gemela(p.ruta))), cuenta(p.html), p.ruta);
});

// Las frases de partida del plan. En español las eligió Álvaro una a una; estas son sus gemelas y no se retocan sin él.
const LEMAS = {
  tiempo: 'Today’s weather, simple on the outside and precise on the inside.',
  cuaderno: 'What matters about your baby, at their own pace and with room for the memories.',
  dosier: 'The papers that matter, linked to the things you own and always at hand.',
  finanzas: 'Your household finances in one place, on a small scale.',
};

test('la portada, el menú, los lemas y el 404 llevan sus frases, tal cual', () => {
  assert.ok(hayDist(), SIN_DIST);
  const portada = textosVisibles(pagina('/en/'));
  for (const t of [
    'I’ve spent my whole life tinkering with technology. Now I’m tinkering with AI.',
    'I’ve always had a head full of ideas. Now AI helps me build them. Trastear is Spanish for tinkering, and Trastea Labs is my digital portfolio, where I show the apps and the way I work with this technology.',
    'The apps are the result. Behind each one there’s research, a plan and a way of working that I keep refining.',
    '04 apps',
    '02 plugins',
  ])
    assert.ok(portada.includes(t), `falta en /en/: «${t}»`);
  for (const donde of ['/en/', '/en/apps/']) {
    const todo = textosVisibles(pagina(donde)).join('\n');
    for (const l of Object.values(LEMAS)) assert.ok(todo.includes(l), `falta en ${donde}: «${l}»`);
  }
  const html = pagina('/en/');
  const menu = html.slice(html.indexOf('<nav aria-label="Sections"'));
  const nombres = [...menu.slice(0, menu.indexOf('</nav>')).matchAll(/<a href="([^"]+)"[\s\S]*?menu__nombre"[^>]*>([^<]+)</g)].map((m) => [m[2], m[1]]);
  assert.deepEqual(nombres, [
    ['Apps', '/en/apps/'],
    ['How they’re made', '/en/how-theyre-made/'],
    ['Blog', '/en/blog/'],
    ['About', '/en/about/'],
  ]);
  const perdida = textosVisibles(pagina('/en/404/'));
  for (const t of ['There’s nothing here.', 'I must have been tinkering and moved it.']) assert.ok(perdida.includes(t), t);
});

test('las ideas empiezan por «The idea is» y cada página dice qué significa su nombre', () => {
  assert.ok(hayDist(), SIN_DIST);
  const significa = { tiempo: 'weather', cuaderno: 'notebook', dosier: 'dossier', finanzas: 'finances', becario: 'intern', cristal: 'glass', consumo: 'usage' };
  for (const ruta of [...APPS.map((a) => `/en/apps/${a}/`), ...PIEZAS.map((p) => `/en/how-theyre-made/${p}/`)]) {
    const html = pagina(ruta);
    assert.match(html, /cabeza__idea"[^>]*>The idea is /, ruta);
    const id = ruta.split('/').at(-2);
    if (significa[id]) assert.ok(html.includes(`Spanish for “${significa[id]}”`), `${ruta}: no dice qué significa`);
  }
  const catalogo = textosVisibles(pagina('/en/apps/')).join('\n');
  for (const t of ['Tiempo is Spanish for weather', 'Cuaderno means notebook', 'Dosier means dossier', 'Finanzas means finances']) assert.ok(catalogo.includes(t), t);
});

test('se dice que las aplicaciones están solo en español', () => {
  assert.ok(hayDist(), SIN_DIST);
  assert.ok(textosVisibles(pagina('/en/apps/')).includes('The apps themselves are only in Spanish.'));
  for (const id of APPS) {
    const html = pagina(`/en/apps/${id}/`);
    const cabecera = html.slice(html.indexOf('id="primera"'), html.indexOf('</header>', html.indexOf('id="primera"')));
    assert.match(cabecera, /only in Spanish/i, `${id}: no lo dice junto a la descarga`);
    assert.match(html, /Screens are in Spanish\./, `${id}: no lo dice en las capturas`);
    if (id !== 'finanzas') assert.match(html, /<dt[^>]*>Needs<\/dt>\s*<dd[^>]*>[\s\S]{0,120}Only in Spanish/, `${id}: no lo dice en lo que necesita`);
  }
});

test('los datos estructurados dicen el idioma de la página y el de la aplicación', () => {
  assert.ok(hayDist(), SIN_DIST);
  const datos = (ruta) => JSON.parse(pagina(ruta).match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(datos('/en/').inLanguage, 'en');
  assert.equal(datos('/').inLanguage, 'es');
  assert.equal(datos('/en/blog/how-this-site-was-made/').inLanguage, 'en');
  for (const [ruta, idioma] of [['/en/apps/tiempo/', 'en'], ['/apps/tiempo/', 'es']]) {
    assert.equal(datos(ruta).inLanguage, 'es', 'la aplicación está en español');
    assert.equal(datos(ruta).mainEntityOfPage.inLanguage, idioma);
    assert.equal(datos(ruta).url, `https://trastealabs.com${ruta}`);
  }
});

test('el RSS inglés lleva las mismas entradas que el español, con sus direcciones', () => {
  assert.ok(hayDist(), SIN_DIST);
  const canal = (f) => readFileSync(join(DIST, f), 'utf8');
  const enlaces = (xml) => [...xml.matchAll(/<item>[\s\S]*?<link>https:\/\/trastealabs\.com([^<]+)<\/link>/g)].map((m) => m[1]);
  assert.match(canal('en/rss.xml'), /<language>en-US<\/language>/);
  assert.deepEqual(enlaces(canal('en/rss.xml')), enlaces(canal('rss.xml')).map((r) => enIdioma(r, 'en')));
  assert.ok(!ESPANOL.test(canal('en/rss.xml').replace(/<[^>]+>/g, ' ').replace(/https?:\S+/g, '')));
});

test('cada página inglesa comparte su imagen inglesa', () => {
  assert.ok(hayDist(), SIN_DIST);
  for (const p of paginas().filter(enIngles)) assert.match(p.html, /og:image" content="https:\/\/trastealabs\.com\/compartir\/en\//, p.ruta);
});
