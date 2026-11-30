// Retoques del encargo 005: textos dictados y aprobados de «El proyecto» y «Sobre mí», la escala de letra del texto
// corrido y que los nombres de las aplicaciones no se partan por dentro de la palabra.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { textosVisibles } from '../tools/voz.mjs';
import { hayDist, paginas, SIN_DIST } from './_dist.mjs';

const pagina = (ruta) => {
  const p = paginas().find((x) => x.ruta === ruta);
  assert.ok(p, `falta la página ${ruta}`);
  return textosVisibles(p.html);
};

test('«El proyecto» y «Sobre mí» llevan los textos aprobados, tal cual', () => {
  assert.ok(hayDist(), SIN_DIST);
  // Desde el encargo 010, «El proyecto» es la segunda mitad de /sobre-mi/.
  const proyecto = pagina('/sobre-mi/');
  for (const t of [
    'Trastea Labs es un experimento. Quiero ver hasta dónde me puede acompañar la inteligencia artificial y cuánto es capaz hoy de convertir la idea que tiene una persona en un producto final. Esto es lo que tengo claro.',
    'Es gratis y sin anuncios',
    'Lo que publico se puede usar sin pagar y su código queda abierto. Si algún día esto crece, puede que abra donaciones para quien quiera apoyarlo. Hoy no hay nada que pagar.',
    'En español',
    'Casi todo lo que he leído para aprender a trabajar con inteligencia artificial está en inglés. A mí me apetecía contarlo en español, por si le sirve a alguien que esté empezando como empecé yo.',
    'De dónde viene la inspiración',
    'Detrás de cada aplicación hay diseñadores que comparten su trabajo con licencia libre, skills que ha hecho otra gente y mucha lectura en GitHub, en Reddit y en las guías de Anthropic. Lo mío es el método, el gusto y la manera de juntarlo todo. La siguiente página que quiero añadir es la de créditos, para reconocer a cada uno lo suyo.',
  ]) {
    assert.ok(proyecto.includes(t), `/sobre-mi/ (El proyecto): falta, tal cual, «${t.slice(0, 60)}…»`);
  }
  for (const viejo of ['No busco ganar dinero', 'En castellano', 'Yo no he inventado nada']) {
    assert.ok(!proyecto.includes(viejo), `/sobre-mi/ (El proyecto) sigue con «${viejo}»`);
  }
  assert.ok(pagina('/sobre-mi/').includes('Soy Álvaro, y llevo toda la vida trasteando con la tecnología'), '/sobre-mi/: falta el titular nuevo');
});

/** Todos los .astro y .css de src/, con su texto. */
function fuentes(dir = 'src') {
  return readdirSync(dir).flatMap((n) => {
    const f = join(dir, n);
    if (statSync(f).isDirectory()) return fuentes(f);
    return /\.(astro|css)$/.test(n) ? [[f, readFileSync(f, 'utf8')]] : [];
  });
}

test('el texto corrido usa la escala de global.css y ningún primer párrafo va más grande', () => {
  const css = readFileSync('src/styles/global.css', 'utf8');
  for (const v of ['--t-entrada', '--t-lectura', '--t-secundario', '--t-etiqueta']) {
    assert.match(css, new RegExp(`${v}:`), `falta ${v} en global.css`);
  }
  for (const [f, texto] of fuentes()) {
    assert.doesNotMatch(texto, /p:first-child\)?\s*\{[^}]*font-size/, `${f}: un primer párrafo con otro tamaño`);
    assert.doesNotMatch(texto, /class="primero"/, `${f}: sigue el primer párrafo más grande`);
  }
});

test('los nombres grandes no se parten por dentro de la palabra', () => {
  for (const [f, texto] of fuentes()) {
    if (f.endsWith('Pie.astro')) continue; // el correo del pie sí puede partirse en un móvil estrecho
    assert.doesNotMatch(texto, /overflow-wrap:\s*anywhere/, `${f}: overflow-wrap: anywhere parte los nombres`);
  }
});
