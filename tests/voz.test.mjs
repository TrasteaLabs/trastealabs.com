// La voz de la web: el test caza lo que promete y la web compilada no lo lleva.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { revisarTexto, textosVisibles } from '../tools/voz.mjs';
import { enIngles, hayDist, paginas, SIN_DIST } from './_dist.mjs';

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

test('las reglas inglesas cazan un texto malo de ejemplo', () => {
  const malos = [
    'The app — made at home — tells you the weather.',
    'Artificial intelligence writes the code.',
    'It’s not just an app, it’s a way of life.',
    'It’s not only simple but also precise.',
    'A seamless experience.',
    'Let me delve into the details.',
    'Dive into the story.',
    'Unlock your potential.',
    'A powerful and effortless tool.',
    'I’m passionate about design.',
    'We built this app for families.',
    'Our apps are free.',
    'Choose your favourite colour.',
    'Android 12 or higher.',
    "It's the first app I made.",
    'What I wanted to know: whether I need a jacket.',
    'Coming soon to the store.',
  ];
  for (const t of malos) assert.ok(revisarTexto(t, 'en').length > 0, `debería fallar: ${t}`);
});

test('las reglas inglesas dejan pasar lo que está bien', () => {
  const buenos = [
    'I’ve spent my whole life tinkering with technology. Now I’m tinkering with AI.',
    'It says “Go ahead”, and that’s the only approval I give.',
    'Android 12 or later',
    'Released on November 28, 2026 at 19:39.',
    'You get the forecast and nothing else.',
    'It’s useful every week.',
  ];
  for (const t of buenos) assert.deepEqual(revisarTexto(t, 'en'), [], t);
});

test('ningún texto visible de la web rompe la voz', () => {
  assert.ok(hayDist(), SIN_DIST);
  const fallos = [];
  for (const p of paginas()) {
    for (const t of textosVisibles(p.html)) for (const f of revisarTexto(t, enIngles(p) ? 'en' : 'es')) fallos.push(`${p.ruta} ${f}`);
  }
  assert.deepEqual(fallos, []);
});
