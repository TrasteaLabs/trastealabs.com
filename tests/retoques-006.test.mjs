// Retoques del encargo 006: la pista de que hay más abajo, Cristal sin pasos, «qué hace y qué no» sin jerga,
// Becario sin el «solo para mí» y el embudo de Investigación como un flujo que no para.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { textosVisibles } from '../tools/voz.mjs';
import { hayDist, paginas, SIN_DIST } from './_dist.mjs';

const pagina = (ruta) => {
  const p = paginas().find((x) => x.ruta === ruta);
  assert.ok(p, `falta la página ${ruta}`);
  return p.html;
};
const datos = (id) => {
  const texto = readFileSync(join('src/content/detras', `${id}.md`), 'utf8');
  return parse(texto.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]);
};
const PIEZAS = ['becario', 'cristal', 'consumo', 'investigacion'];
const APPS = readdirSync('src/content/apps')
  .filter((n) => n.endsWith('.md'))
  .map((n) => n.replace(/\.md$/, ''));

test('las páginas de «detrás» y de aplicación llevan la pista de que hay más abajo, dentro de su cabecera', () => {
  assert.ok(hayDist(), SIN_DIST);
  for (const ruta of [...PIEZAS.map((id) => `/detras/${id}/`), ...APPS.map((id) => `/apps/${id}/`)]) {
    const html = pagina(ruta);
    const cabecera = html.slice(html.indexOf('id="primera"'), html.indexOf('</header>', html.indexOf('id="primera"')));
    assert.match(cabecera, /class="pista[^"]*"[^>]*aria-hidden="true"/, `${ruta}: falta la pista al pie de la cabecera`);
    assert.match(cabecera, /data-pista[^>]*>Sigue bajando</, `${ruta}: la pista no dice «Sigue bajando»`);
  }
  const css = readFileSync('src/components/Pista.astro', 'utf8');
  assert.match(css, /html\.mov:not\(\.pausa\)\)\s*\.pista__raya/, 'la raya solo se mueve con movimiento');
  assert.match(css, /html\.bajada\)\s*\.pista/, 'la pista no se va al bajar');
});

test('Cristal se cuenta solo con sus láminas, sin pasos que se iluminan ni la coletilla de la tele', () => {
  assert.ok(hayDist(), SIN_DIST);
  assert.equal(datos('cristal').pasos, undefined, 'Cristal sigue con pasos');
  const html = pagina('/detras/cristal/');
  assert.doesNotMatch(html, /data-paso=/, 'quedan pies que se iluminan');
  assert.ok(textosVisibles(html).includes('Cómo funciona'), 'falta «Cómo funciona»');
  assert.doesNotMatch(html, /\bla tele\b|lleva la suya/i, 'sigue la coletilla de la tele');
});

test('«qué hace y qué no» se entiende sin saber del tema y Becario ya no dice que es solo para mí', () => {
  const jerga = /\b(hooks?|skills?|tokens?|repos?|worktrees?|scripts?|plugins?|commits?|versi[oó]n \d)/i;
  for (const id of PIEZAS) {
    const d = datos(id);
    for (const campo of ['queHace', 'queNoHace']) {
      assert.doesNotMatch(d[campo], jerga, `${id}.${campo} lleva jerga`);
      const frases = d[campo].split(/(?<=\.)\s+/).length;
      assert.ok(frases >= 2 && frases <= 4, `${id}.${campo}: ${frases} frases, y van de dos a cuatro`);
    }
  }
  const becario = Object.values(datos('becario')).join(' ');
  assert.doesNotMatch(becario, /una sola persona|para mi ordenador/, 'Becario sigue diciendo que es solo para mí');
  assert.match(datos('becario').punto, /entrevista/, 'falta la entrevista del principio');
});

test('el embudo de Investigación fluye solo en pantalla, con la pestaña a la vista y con movimiento', () => {
  assert.ok(hayDist(), SIN_DIST);
  assert.match(pagina('/detras/investigacion/'), /data-embudo="/, 'el embudo no lleva sus datos');
  const fuente = readFileSync('src/components/esquemas/Investigacion.astro', 'utf8');
  for (const t of ['IntersectionObserver', 'visibilitychange', 'vivo()', 'requestAnimationFrame', 'cancelAnimationFrame']) {
    assert.ok(fuente.includes(t), `falta ${t}`);
  }
});
