// Ningún fichero de dist/ hace que el navegador de quien visita pida algo a otro dominio.
// Los enlaces normales (<a href>) a otras webs sí valen: solo se siguen si la persona pulsa.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hayDist, ficheros, SIN_DIST } from './_dist.mjs';

const PROPIO = /^https:\/\/trastealabs\.com(\/|$)/;

/** Busca peticiones a otros dominios en un HTML, CSS o JS. Devuelve la lista de lo que encuentra. */
export function peticionesFuera(texto, tipo) {
  const fuera = [];
  const anota = (url, por) => {
    const u = url.trim();
    if (/^(https?:)?\/\//i.test(u) && !PROPIO.test(u)) fuera.push(`${por}: ${u}`);
  };
  if (tipo === 'html') {
    // src, srcset, poster, data, action, formaction y los <link> que cargan algo.
    for (const m of texto.matchAll(/\s(?:src|poster|data|action|formaction)\s*=\s*["']([^"']+)["']/gi)) anota(m[1], 'atributo');
    for (const m of texto.matchAll(/\ssrcset\s*=\s*["']([^"']+)["']/gi))
      for (const parte of m[1].split(',')) anota(parte.trim().split(/\s+/)[0], 'srcset');
    for (const m of texto.matchAll(/<link\b[^>]*>/gi)) {
      const rel = (m[0].match(/\srel\s*=\s*["']([^"']+)["']/i) || [])[1] || '';
      const href = (m[0].match(/\shref\s*=\s*["']([^"']+)["']/i) || [])[1] || '';
      if (!/^(canonical|alternate|me|author|license)$/i.test(rel)) anota(href, `link ${rel}`);
    }
    for (const m of texto.matchAll(/<style[\s\S]*?<\/style>/gi)) fuera.push(...peticionesFuera(m[0], 'css'));
    for (const m of texto.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)) fuera.push(...peticionesFuera(m[1], 'js'));
  }
  if (tipo === 'css' || tipo === 'html') {
    for (const m of texto.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) anota(m[1], 'url() de CSS');
    for (const m of texto.matchAll(/@import\s+(?:url\()?\s*["']([^"']+)["']/gi)) anota(m[1], '@import');
  }
  if (tipo === 'js') {
    const llamadas = /(?:fetch|import|importScripts|sendBeacon|EventSource|WebSocket|open)\s*\(\s*["'`]((?:https?:|wss?:)?\/\/[^"'`]+)["'`]/gi;
    for (const m of texto.matchAll(llamadas)) anota(m[1].replace(/^wss?:/, 'https:'), 'petición en JavaScript');
    for (const m of texto.matchAll(/\.src\s*=\s*["'`]((?:https?:)?\/\/[^"'`]+)["'`]/gi)) anota(m[1], 'src en JavaScript');
  }
  return fuera;
}

test('el detector caza las peticiones a otros dominios', () => {
  assert.equal(peticionesFuera('<link rel="stylesheet" href="https://fonts.googleapis.com/css2">', 'html').length, 1);
  assert.equal(peticionesFuera('<script src="https://unpkg.com/three"></script>', 'html').length, 1);
  assert.equal(peticionesFuera('<img src="//cdn.ejemplo.com/a.png">', 'html').length, 1);
  assert.equal(peticionesFuera('@font-face{src:url(https://fonts.gstatic.com/x.woff2)}', 'css').length, 1);
  assert.equal(peticionesFuera('fetch("https://api.github.com/repos")', 'js').length, 1);
  assert.equal(peticionesFuera('<script>navigator.sendBeacon("https://stats.ejemplo.com")</script>', 'html').length, 1);
  // Lo que sí vale: enlaces que se pulsan, lo propio y lo relativo.
  assert.deepEqual(peticionesFuera('<a href="https://github.com/TrasteaLabs">GitHub</a>', 'html'), []);
  assert.deepEqual(peticionesFuera('<link rel="canonical" href="https://trastealabs.com/">', 'html'), []);
  assert.deepEqual(peticionesFuera('<img src="/logo/a.svg"><link rel="preload" href="/fuentes/m.woff2">', 'html'), []);
});

test('ningún fichero de dist/ pide nada a otro dominio', () => {
  assert.ok(hayDist(), SIN_DIST);
  const fallos = [];
  for (const f of ficheros()) {
    const tipo = f.endsWith('.html') ? 'html' : f.endsWith('.css') ? 'css' : /\.m?js$/.test(f) ? 'js' : null;
    if (!tipo) continue;
    for (const p of peticionesFuera(readFileSync(f, 'utf8'), tipo)) fallos.push(`${f} ${p}`);
  }
  assert.deepEqual(fallos, []);
});
