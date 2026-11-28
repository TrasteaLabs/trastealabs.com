// La voz de la web: el test caza lo que promete y la web compilada no lo lleva.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { revisarTexto, textosVisibles } from '../tools/voz.mjs';
import { hayDist, paginas, SIN_DIST } from './_dist.mjs';

test('las reglas cazan un texto malo de ejemplo', () => {
  const malos = [
    'Lo que yo quería saber: si me llevo chaqueta.',
    'La IA escribe el código.',
    'Una aplicación —hecha en casa— para el tiempo.',
    'Hecho con cariño en Córdoba.',
    'Descubre la nueva forma de ver el tiempo.',
    'No es solo una aplicación, es una forma de vida.',
    'No es solo para el diseño. Lo que cuenta es otra cosa.',
    'Cargando…',
    '¡Ups! Algo ha ido mal.',
    'Llegará pronto a la tienda.',
    'En nuestro equipo cuidamos cada detalle.',
    'En definitiva, la mejor aplicación.',
  ];
  for (const t of malos) assert.ok(revisarTexto(t).length > 0, `debería fallar: ${t}`);
});

test('las reglas dejan pasar lo que está bien', () => {
  const buenos = [
    'Tiempo empezó porque ninguna aplicación del tiempo me terminaba de encajar.',
    'Jueves, 26 de noviembre · 19:39, hora de allí.',
    'Para lo demás:',
    'Lo dijo así: «con que le sirva a una persona ya me vale».',
    'Escríbeme a hola@trastealabs.com o mira el código en https://github.com/TrasteaLabs.',
    'Datos: Open-Meteo.',
  ];
  for (const t of buenos) assert.deepEqual(revisarTexto(t), [], t);
});

test('ningún texto visible de la web rompe la voz', () => {
  assert.ok(hayDist(), SIN_DIST);
  const fallos = [];
  for (const p of paginas()) {
    for (const t of textosVisibles(p.html)) for (const f of revisarTexto(t)) fallos.push(`${p.ruta} ${f}`);
  }
  assert.deepEqual(fallos, []);
});
