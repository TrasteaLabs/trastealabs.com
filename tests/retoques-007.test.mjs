// Retoques del encargo 007: «qué hace y qué no» con las palabras de Álvaro, tal cual, y el catálogo con una tarjeta
// en cada fila y sin la plataforma debajo del nombre (que sigue en la página de cada aplicación).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { textosVisibles } from '../tools/voz.mjs';
import { hayDist, paginas, SIN_DIST } from './_dist.mjs';

const pagina = (ruta) => {
  const p = paginas().find((x) => x.ruta === ruta);
  assert.ok(p, `falta la página ${ruta}`);
  return p.html;
};

// Redactados por Álvaro el 28-11-2026. Si alguien los «mejora», este test falla.
const QUE_HACE = {
  becario: [
    'Con Becario convierto una idea en una aplicación que funciona. Yo solo digo lo que quiero y cómo me gusta, y él se encarga de construirla y de comprobar que funciona antes de enseñármela. Si algo no me convence, se puede deshacer y volver a como estaba. Y lo que aprende en un proyecto le sirve para el siguiente.',
    'No decide por mí qué tiene que hacer una aplicación ni cómo tiene que verse. Eso lo decido yo. Tampoco toca nada privado, como los datos de casa. Y hoy funciona con los modelos de Anthropic, aunque se puede adaptar a cualquier otro.',
  ],
  cristal: [
    'Cristal recoge lo que comparten todas mis aplicaciones, como la letra o la manera de hablarte, para que se note que son de la misma casa. Por ejemplo, si algo falla, la aplicación te explica qué ha pasado y qué puedes hacer. Y si algo tarda en cargar, ves dónde va a aparecer en vez de una pantalla en blanco. Cada aplicación se revisa antes de publicarla, y hay una guía con ejemplos para ver cómo queda cada pieza.',
    'No obliga a que todas sean iguales. Cada una tiene algo propio, como la temperatura de Tiempo, que al abrirlo va subiendo o bajando desde la última que viste hasta la de ahora. Tampoco son piezas hechas para copiar y pegar de una aplicación a otra. Y no cambia sin mí, porque lo que es cuestión de gusto lo decido yo.',
  ],
  consumo: [
    'Me dice cuánto llevo gastado del uso de la semana y cuánto me queda. Veo qué parte se lleva cada proyecto y cuándo se renueva, y si los datos están desactualizados me avisa. Con eso decido si sigo con algo o lo dejo para otro día.',
    'No mide dinero, porque pago una cuota fija. Lo que se gasta es el uso de la semana. Tampoco enseña nada de lo que hablo con la inteligencia artificial, solo cifras. Y no guarda las semanas anteriores, así que no sirve para comparar un mes con otro.',
  ],
  investigacion: [
    'Me sirve para no empezar a ciegas. Cuando me pongo a construir ya sé qué funciona y cuánto trabajo lleva. Y lo que se puede medir lo mido en vez de suponerlo, como lo que pesa una web o lo que tarda en abrirse en un móvil lento.',
    'No copio el trabajo de nadie. De otras webs y aplicaciones aprendo cómo están hechas, pero sus imágenes y su código no los uso. Tampoco sustituye a probarlo en un móvil de verdad, porque simularlo en el ordenador no es lo mismo. Y las notas de cada investigación me las quedo yo y las voy contando aquí poco a poco.',
  ],
};

test('«qué hace y qué no» lleva los textos de Álvaro, tal cual', () => {
  assert.ok(hayDist(), SIN_DIST);
  for (const [id, textos] of Object.entries(QUE_HACE)) {
    const bloques = textosVisibles(pagina(`/detras/${id}/`));
    for (const t of textos) assert.ok(bloques.includes(t), `/detras/${id}/: falta, tal cual, «${t.slice(0, 40)}…»`);
  }
});

test('en el catálogo cada fila lleva su tarjeta y no lleva la plataforma, que sigue en la página de la aplicación', () => {
  assert.ok(hayDist(), SIN_DIST);
  const catalogo = pagina('/apps/');
  assert.doesNotMatch(catalogo, /fila__plataforma/, 'el catálogo sigue con la plataforma');
  assert.equal((catalogo.match(/class="marco marco--mini/g) ?? []).length, 4, 'no hay una tarjeta por fila');
  const fuente = readFileSync('src/pages/apps/index.astro', 'utf8');
  assert.doesNotMatch(fuente, /marco--hueco\)\s*\{\s*display:\s*none/, 'el catálogo vuelve a esconder la tarjeta sin capturas');
  assert.ok(textosVisibles(pagina('/apps/tiempo/')).join('\n').includes('Android 12 o superior'), 'la página de Tiempo perdió su plataforma');
});
