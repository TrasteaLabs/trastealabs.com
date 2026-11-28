// Los esquemas animados de «cómo funciona» (encargo 004) y el viaje de la tarjeta de cada aplicación.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';
import { revisarTexto, textosVisibles } from '../tools/voz.mjs';
import { hayDist, paginas, SIN_DIST } from './_dist.mjs';

const pagina = (ruta) => {
  const p = paginas().find((x) => x.ruta === ruta);
  assert.ok(p, `falta la página ${ruta}`);
  return p.html;
};

/** Los <figure data-esquema> de una página, con su HTML entero (sin figuras anidadas). */
const esquemas = (html) => [...html.matchAll(/<figure\b[^>]*\bdata-esquema\b[\s\S]*?<\/figure>/g)].map((m) => m[0]);
const atributo = (html, nombre) => [...html.matchAll(new RegExp(`\\s${nombre}="([^"]*)"`, 'g'))].map((m) => m[1]);
const sinEntidades = (t) => t.replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#39;/g, "'");

const pasosDe = (id) => {
  const texto = readFileSync(join('src/content/detras', `${id}.md`), 'utf8');
  return parse(texto.match(/^---\r?\n([\s\S]*?)\r?\n---/)[1]).pasos ?? [];
};

test('cada página de «Lo que hay detrás» lleva un esquema con texto alternativo y sus pasos como pies que se pulsan', () => {
  assert.ok(hayDist(), SIN_DIST);
  for (const id of ['becario', 'cristal', 'consumo', 'investigacion']) {
    const figuras = esquemas(pagina(`/detras/${id}/`));
    assert.equal(figuras.length, 1, `/detras/${id}/ tiene que llevar un esquema`);
    const fig = figuras[0];
    assert.match(fig, /role="img"/, `/detras/${id}/: el dibujo no lleva role="img"`);
    const alt = atributo(fig, 'aria-label').map(sinEntidades);
    assert.ok(
      alt.some((t) => t.length > 60),
      `/detras/${id}/: el dibujo no cuenta lo mismo en su aria-label`,
    );
    for (const t of alt) assert.deepEqual(revisarTexto(t), [], `/detras/${id}/: aria-label «${t}»`);

    // Los pasos de siempre, tal cual, cada uno en un botón.
    const pasos = pasosDe(id);
    const botones = [...fig.matchAll(/<button\b[^>]*\bdata-paso="(\d+)"[^>]*>([\s\S]*?)<\/button>/g)];
    assert.equal(botones.length, pasos.length, `/detras/${id}/: hace falta un pie por paso`);
    const visibles = textosVisibles(fig).join(' ');
    for (const paso of pasos) assert.ok(visibles.includes(paso), `/detras/${id}/: falta el paso «${paso.slice(0, 40)}…», tal cual`);
  }
});

test('todo lo que se pulsa en un esquema es un <button type="button"> con nombre', () => {
  assert.ok(hayDist(), SIN_DIST);
  const rutas = ['/detras/becario/', '/detras/cristal/', '/detras/consumo/', '/detras/investigacion/', '/blog/como-se-ha-hecho-esta-web/'];
  for (const ruta of rutas) {
    for (const fig of esquemas(pagina(ruta))) {
      for (const [boton] of fig.matchAll(/<button\b[\s\S]*?<\/button>/g)) {
        assert.match(boton, /type="button"/, `${ruta}: botón sin type="button": ${boton.slice(0, 80)}`);
        const nombre = boton.replace(/<[^>]+>/g, '').trim() || (boton.match(/aria-label="([^"]+)"/) || [])[1];
        assert.ok(nombre, `${ruta}: botón sin nombre`);
      }
      // Nada de lo que se mueve depende de otro dominio.
      assert.doesNotMatch(fig, /\s(?:src|href|xlink:href)="(?:https?:)?\/\/(?!github\.com\/TrasteaLabs\/)/, `${ruta}: el esquema pide algo fuera`);
    }
  }
});

test('el panel de Consumo dibujado dice que lleva datos de ejemplo', () => {
  assert.ok(hayDist(), SIN_DIST);
  const fig = esquemas(pagina('/detras/consumo/'))[0];
  assert.ok(textosVisibles(fig).includes('Con datos de ejemplo'));
  assert.doesNotMatch(fig, /<img\b/, 'el panel se dibuja, no es una captura');
});

test('Cristal se cuenta en láminas numeradas, sin selector de aplicaciones ni desenfoques apilados', () => {
  assert.ok(hayDist(), SIN_DIST);
  const fig = esquemas(pagina('/detras/cristal/'))[0];
  const rotulos = textosVisibles(fig).filter((t) => /^Fig\. \d\d · /.test(t));
  assert.ok(rotulos.length >= 4 && rotulos.length <= 6, `hacen falta de cuatro a seis láminas y hay ${rotulos.length}`);
  assert.deepEqual(atributo(fig, 'data-elige'), [], 'sigue el selector de aplicaciones');
  // Un solo cristal de verdad, en la lámina del material.
  const css = readFileSync('src/components/esquemas/Cristal.astro', 'utf8');
  assert.equal((css.match(/^\s*backdrop-filter:\s*blur/gm) ?? []).length, 1, 'el desenfoque va en una sola pieza');
  assert.match(css, /prefers-reduced-transparency/, 'sin su versión opaca con «reducir transparencia»');
  // Las figuras de movimiento usan las curvas y duraciones del manual.
  for (const t of ['cubic-bezier(0.2, 0, 0, 1)', 'cubic-bezier(0.32, 0.72, 0, 1)', 'scale: 0.97', '160ms cubic-bezier(0.23, 1, 0.32, 1)']) {
    assert.ok(css.includes(t), `falta ${t}`);
  }
});

test('la entrada del blog lleva la línea de tiempo y el antes y después, sin marcas sueltas', () => {
  assert.ok(hayDist(), SIN_DIST);
  const html = pagina('/blog/como-se-ha-hecho-esta-web/');
  assert.doesNotMatch(html, /data-dibujo=/, 'ha quedado una marca de dibujo sin cambiar');
  const figuras = esquemas(html);
  assert.equal(figuras.length, 2);
  assert.ok(atributo(figuras[0], 'aria-label').some((t) => t.length > 60), 'la línea de tiempo no lleva texto alternativo');
  const imgs = [...figuras[1].matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  assert.equal(imgs.length, 2, 'el antes y después lleva dos capturas');
  for (const img of imgs) assert.match(img, /\salt="[^"]{20,}"/);
  // El visor ya está probado en el móvil.
  assert.doesNotMatch(html, /todavía tengo que probarlo/);
});

test('la tarjeta de cada aplicación lleva las mismas capturas en la portada, el catálogo y su página', () => {
  assert.ok(hayDist(), SIN_DIST);
  const marco = (html, id) => {
    const desde = html.indexOf(`view-transition-name:app-${id};`);
    assert.ok(desde >= 0, `no encuentro la tarjeta de ${id}`);
    // La tarjeta va dentro de su artículo (portada), su enlace (catálogo) o su cabecera (página): hasta ahí.
    const resto = html.slice(desde);
    const hasta = Math.min(...['</article>', '</a>', '</header>'].map((c) => resto.indexOf(c)).filter((i) => i >= 0));
    return [...resto.slice(0, hasta).matchAll(/<img\b[^>]*\ssrc="([^"]+)"/g)].map((x) => x[1]);
  };
  for (const f of readdirSync('src/content/apps').filter((n) => n.endsWith('.md'))) {
    const id = f.replace(/\.md$/, '');
    const enPagina = marco(pagina(`/apps/${id}/`), id);
    if (id === 'tiempo') assert.equal(enPagina.length, 2, 'Tiempo lleva dos móviles en su tarjeta');
    assert.deepEqual(marco(pagina('/'), id), enPagina, `${id}: la portada y su página no llevan las mismas capturas`);
    assert.deepEqual(marco(pagina('/apps/'), id), enPagina, `${id}: el catálogo y su página no llevan las mismas capturas`);
  }
});

test('el visor de capturas ya no se ladea al abrir y cerrar', () => {
  const visor = readFileSync('src/components/Visor.astro', 'utf8');
  assert.doesNotMatch(visor, /rotate|visor-coge|view-transition-image-pair/);
});
