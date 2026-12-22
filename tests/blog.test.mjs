// El blog (encargo 003): entradas con su esquema, páginas, imágenes con tamaño, RSS bien formado y el menú en todas las páginas.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { esquemaBlog } from '../src/content/esquema.mjs';
import { textosVisibles } from '../tools/voz.mjs';
import { enIngles, hayDist, paginas, SIN_DIST } from './_dist.mjs';

const CARPETA = 'src/content/blog';
const leer = (f) => {
  const texto = readFileSync(join(CARPETA, f), 'utf8');
  const m = texto.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  assert.ok(m, `${f} no tiene frontmatter`);
  return { id: f.replace(/\.md$/, ''), datos: parse(m[1]), cuerpo: m[2] };
};
const todas = readdirSync(CARPETA)
  .filter((f) => f.endsWith('.md'))
  .map(leer);
const publicadas = todas.filter((e) => e.datos.borrador !== true);
const borradores = todas.filter((e) => e.datos.borrador === true);

const pagina = (ruta) => {
  const p = paginas().find((x) => x.ruta === ruta);
  assert.ok(p, `falta la página ${ruta}`);
  return p.html;
};
const leerDist = (f) => {
  assert.ok(hayDist(), SIN_DIST);
  const ruta = join('dist', f);
  assert.ok(existsSync(ruta), `falta dist/${f}`);
  return readFileSync(ruta, 'utf8');
};

test('cada entrada cumple el esquema y borrador vale false por defecto', () => {
  assert.ok(todas.length > 0, 'no hay entradas');
  for (const e of todas) {
    const r = esquemaBlog.safeParse(e.datos);
    assert.ok(r.success, `${e.id}: ${r.error?.issues.map((i) => `${i.path.join('.')} ${i.message}`).join('; ')}`);
  }
  const { borrador, ...sinBorrador } = todas[0].datos;
  const r = esquemaBlog.safeParse(sinBorrador);
  assert.equal(r.success, true);
  assert.equal(r.data.borrador, false);
});

test('el esquema rechaza una entrada sin título, sin resumen o con una fecha que no es fecha', () => {
  const buena = { titulo: 'Una entrada', fecha: '2026-11-28', resumen: 'Qué cuenta.' };
  assert.equal(esquemaBlog.safeParse(buena).success, true);
  assert.equal(esquemaBlog.safeParse({ ...buena, titulo: undefined }).success, false, 'sin titulo');
  assert.equal(esquemaBlog.safeParse({ ...buena, resumen: undefined }).success, false, 'sin resumen');
  assert.equal(esquemaBlog.safeParse({ ...buena, fecha: 'no es una fecha' }).success, false, 'fecha que no es fecha');
});

test('en la web, /blog/ enlaza a cada entrada publicada y cada una tiene su página con su título en el h1', () => {
  assert.ok(hayDist(), SIN_DIST);
  assert.ok(publicadas.length > 0, 'no hay entradas publicadas');
  const indice = pagina('/blog/');
  for (const e of publicadas) {
    assert.ok(indice.includes(`href="/blog/${e.id}/"`), `/blog/ no enlaza a /blog/${e.id}/`);
    const html = pagina(`/blog/${e.id}/`);
    const h1 = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/);
    assert.ok(h1, `/blog/${e.id}/ no tiene h1`);
    assert.ok(textosVisibles(h1[0]).includes(e.datos.titulo), `/blog/${e.id}/: el h1 no lleva el título «${e.datos.titulo}»`);
  }
});

test('ninguna entrada en borrador tiene página, ni sale en /blog/ ni en el RSS', () => {
  assert.ok(hayDist(), SIN_DIST);
  const rutas = new Set(paginas().map((p) => p.ruta));
  const indice = pagina('/blog/');
  const rss = leerDist('rss.xml');
  for (const e of borradores) {
    assert.equal(rutas.has(`/blog/${e.id}/`), false, `${e.id} es un borrador y tiene página`);
    assert.equal(indice.includes(`/blog/${e.id}/`), false, `${e.id} es un borrador y sale en /blog/`);
    assert.equal(rss.includes(`/blog/${e.id}/`), false, `${e.id} es un borrador y sale en el RSS`);
  }
});

test('cada imagen de una entrada lleva ancho, alto y un alt que dice algo', () => {
  assert.ok(hayDist(), SIN_DIST);
  let vistas = 0;
  for (const e of publicadas) {
    const html = pagina(`/blog/${e.id}/`);
    // Solo las del artículo: las del logo de la cabecera son decorativas y llevan alt vacío a propósito.
    const articulo = html.match(/<article\b[\s\S]*<\/article>/);
    assert.ok(articulo, `/blog/${e.id}/ no tiene <article>`);
    for (const [img] of articulo[0].matchAll(/<img\b[^>]*>/g)) {
      vistas++;
      assert.match(img, /\swidth="\d+"/, `/blog/${e.id}/: imagen sin width: ${img}`);
      assert.match(img, /\sheight="\d+"/, `/blog/${e.id}/: imagen sin height: ${img}`);
      assert.match(img, /\salt="[^"]+"/, `/blog/${e.id}/: imagen sin alt: ${img}`);
    }
  }
  assert.ok(vistas > 0, 'no se ha encontrado ninguna imagen en las entradas');
});

// --- RSS ---
const ETIQUETA = /<(\/?)([A-Za-z][\w:.-]*)\b[^>]*?(\/?)>/g;

/** Para cada nombre de etiqueta, cuántas aperturas y cuántos cierres hay (sin contar <?xml ni las que se cierran solas). */
export function equilibrio(xml) {
  const cuentas = new Map();
  for (const [, cierra, nombre, sola] of xml.matchAll(ETIQUETA)) {
    if (sola) continue;
    const c = cuentas.get(nombre) ?? { abre: 0, cierra: 0 };
    if (cierra) c.cierra++;
    else c.abre++;
    cuentas.set(nombre, c);
  }
  return [...cuentas].filter(([, c]) => c.abre !== c.cierra).map(([n, c]) => `${n}: ${c.abre} aperturas y ${c.cierra} cierres`);
}

test('el comprobador de etiquetas caza lo que promete', () => {
  assert.deepEqual(equilibrio('<?xml version="1.0"?><a><b>x</b><c href="y" /></a>'), []);
  assert.deepEqual(equilibrio('<a><b>x</a>'), ['b: 1 aperturas y 0 cierres']);
});

test('rss.xml es un RSS 2.0 bien formado con una entrada por cada publicada', () => {
  const xml = leerDist('rss.xml');
  assert.ok(xml.startsWith('<?xml'), 'no empieza por <?xml');
  assert.match(xml, /<rss version="2\.0"/);
  const canal = xml.match(/<channel>([\s\S]*)<\/channel>/);
  assert.ok(canal, 'falta <channel>');
  const cabecera = canal[1].split('<item>')[0];
  for (const t of ['title', 'link', 'description']) assert.match(cabecera, new RegExp(`<${t}>[^<]+</${t}>`), `el canal no tiene <${t}>`);

  const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => m[1]);
  assert.equal(items.length, publicadas.length, 'tiene que haber un <item> por entrada publicada');
  const enlaces = [];
  for (const item of items) {
    for (const t of ['title', 'link', 'guid', 'pubDate', 'description']) {
      assert.match(item, new RegExp(`<${t}\\b[^>]*>[^<]+</${t}>`), `un <item> no tiene <${t}>`);
    }
    enlaces.push(item.match(/<link>([^<]+)<\/link>/)[1]);
    const fecha = item.match(/<pubDate>([^<]+)<\/pubDate>/)[1];
    assert.notEqual(String(new Date(fecha)), 'Invalid Date', `pubDate ilegible: ${fecha}`);
  }
  assert.deepEqual(
    enlaces.sort(),
    publicadas.map((e) => `https://trastealabs.com/blog/${e.id}/`).sort(),
  );
  for (const l of enlaces) {
    const ruta = l.replace('https://trastealabs.com', '');
    assert.ok(
      paginas().some((p) => p.ruta === ruta),
      `el RSS enlaza a ${ruta} y no existe en dist/`,
    );
  }

  assert.doesNotMatch(xml, /&(?!amp;|lt;|gt;|quot;|apos;|#)/, 'hay un & sin escapar');
  assert.deepEqual(equilibrio(xml), []);
});

test('todas las páginas anuncian el RSS en su head y enseñan «Blog» en el menú', () => {
  assert.ok(hayDist(), SIN_DIST);
  const todasLasPaginas = paginas();
  assert.ok(todasLasPaginas.length > 5);
  for (const p of todasLasPaginas) {
    const cabeza = p.html.match(/<head[\s\S]*?<\/head>/i)?.[0] ?? '';
    const alterna = [...cabeza.matchAll(/<link\b[^>]*>/g)].map((m) => m[0]).find((l) => l.includes('rel="alternate"') && l.includes('type="application/rss+xml"'));
    assert.ok(alterna, `${p.ruta}: falta el <link rel="alternate" type="application/rss+xml"> en el head`);
    const raiz = enIngles(p) ? '/en/' : '/';
    assert.ok(alterna.includes(`href="${raiz}rss.xml"`), `${p.ruta}: el enlace al RSS no apunta a ${raiz}rss.xml`);
    const menu = [...p.html.matchAll(/<a\b[^>]*href="(?:\/en)?\/blog\/"[^>]*>([\s\S]*?)<\/a>/g)].map((m) => m[1].replace(/<[^>]+>/g, '').trim());
    assert.ok(
      menu.some((t) => t.includes('Blog')),
      `${p.ruta}: el menú no enseña «Blog»`,
    );
  }
});
