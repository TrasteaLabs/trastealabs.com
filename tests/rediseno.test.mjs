// El rediseño (encargo 002): el 3D se quitó entero y la portada lleva los textos que aprobó Álvaro, tal cual.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { hayDist, ficheros, SIN_DIST } from './_dist.mjs';

/** Rastros de una librería de 3D o de WebGL en un fichero compilado. */
export function rastros3D(texto) {
  return ['WebGLRenderer', 'THREE.', 'three.module', "getContext('webgl", 'getContext("webgl', 'WebGL2RenderingContext'].filter((r) =>
    texto.includes(r),
  );
}

test('el detector de 3D caza lo que promete', () => {
  assert.ok(rastros3D('const r = new WebGLRenderer({ antialias: true })').length > 0);
  assert.ok(rastros3D('lienzo.getContext("webgl2")').length > 0);
  assert.deepEqual(rastros3D("lienzo.getContext('2d')"), []);
});

test('nada de dist/ carga ya la librería del 3D', () => {
  assert.ok(hayDist(), SIN_DIST);
  const fallos = [];
  for (const f of ficheros()) {
    if (!/\.(html|m?js)$/.test(f)) continue;
    for (const r of rastros3D(readFileSync(f, 'utf8'))) fallos.push(`${f}: ${r}`);
  }
  assert.deepEqual(fallos, []);
  const paquete = JSON.parse(readFileSync('package.json', 'utf8'));
  assert.equal(paquete.dependencies?.three, undefined, 'three sigue en package.json');
});

// --- Los textos aprobados ---
// Son de Álvaro, elegidos uno a uno. Si alguien los «mejora», este test falla.
import { paginas } from './_dist.mjs';
import { textosVisibles } from '../tools/voz.mjs';

const PORTADA = [
  'Llevo toda la vida trasteando con la tecnología. Ahora trasteo con la inteligencia artificial.',
  'Siempre he tenido muchas ideas en la cabeza. Ahora la inteligencia artificial me ayuda a construirlas. Trastea Labs es mi portfolio digital, donde enseño las aplicaciones y el método de trabajo que sigo con esta tecnología.',
  'Las aplicaciones son el resultado. Antes de cada una hay una investigación, un plan y una metodología de trabajo que se va puliendo.',
  '04 aplicaciones',
  '02 plugins',
];
const FILAS = [
  'Es mi forma de trabajar con la inteligencia artificial. Le cuento una idea, me hace preguntas hasta tenerla clara y luego la construye.',
  'Las reglas de diseño que siguen todas las aplicaciones, para que formen parte de un mismo ecosistema.',
  'Un panel para tener controlado cuánto me cuesta cada proyecto mientras lo construyo.',
  'Antes de construir nada miro cómo lo han resuelto otros y qué me encaja a mí. Aquí lo voy contando.',
];
export const LEMAS = {
  tiempo: 'El tiempo de hoy, simple por fuera y preciso por dentro.',
  cuaderno: 'Lo que importa de tu bebé, a su ritmo y con sitio para los recuerdos.',
  dosier: 'Los papeles que importan, unidos a lo que tienes y siempre a mano.',
  finanzas: 'Las finanzas de casa en un solo sitio, a pequeña escala.',
};
export const IDEAS = {
  tiempo:
    'La idea es simplificar. Abrirla y tener el parte del día, si hace frío y si llueve, sin nada más. Por dentro combina varios modelos de previsión para acertar lo máximo posible.',
  cuaderno:
    'La idea es apuntar solo lo que de verdad importa. Cada niño tiene su ritmo, así que Cuaderno sigue el de tu bebé en el sueño, la alimentación y el desarrollo, y guarda los recuerdos que algún día veréis juntos.',
  dosier:
    'La idea es tener a mano lo que algún día te hace falta y nunca encuentras. La garantía de la lavadora, el seguro del coche o la última analítica, cada papel junto a la cosa o el vehículo al que pertenece, en un archivador que llevas en el móvil.',
  finanzas:
    'La idea es ver las finanzas de casa de un vistazo. Cuánto tienes, cuánto estás gastando y en qué, con tus préstamos y suscripciones a la vista. Y te avisa si un recibo cambia, para que te enteres de que te han subido la luz.',
};

const pagina = (ruta) => {
  const p = paginas().find((x) => x.ruta === ruta);
  assert.ok(p, `falta la página ${ruta}`);
  return p.html;
};

test('la portada lleva los textos aprobados, tal cual', () => {
  assert.ok(hayDist(), SIN_DIST);
  const html = pagina('/');
  const bloques = textosVisibles(html);
  for (const t of PORTADA) assert.ok(bloques.includes(t), `falta en la portada, tal cual: «${t}»`);
  // Las filas y los lemas comparten bloque con su nombre o su número, así que se buscan dentro.
  const todo = bloques.join('\n');
  for (const t of [...FILAS, ...Object.values(LEMAS)]) assert.ok(todo.includes(t), `falta en la portada, tal cual: «${t}»`);
});

test('la portada no nombra a Claude ni lleva ya el titular de la primera versión', () => {
  assert.ok(hayDist(), SIN_DIST);
  const todo = textosVisibles(pagina('/')).join('\n');
  assert.doesNotMatch(todo, /Claude/);
  assert.doesNotMatch(todo, /Hago en casa las aplicaciones que necesito/);
});

test('cada página de aplicación arranca con su idea, tal cual, y el catálogo lleva los lemas', () => {
  assert.ok(hayDist(), SIN_DIST);
  for (const [id, idea] of Object.entries(IDEAS)) {
    const bloques = textosVisibles(pagina(`/apps/${id}/`));
    assert.ok(bloques.includes(idea), `falta la idea en /apps/${id}/, tal cual`);
    // La idea va arriba: antes que la historia.
    assert.ok(bloques.indexOf(idea) < bloques.indexOf('Su historia'), `/apps/${id}/: la idea no va antes de la historia`);
  }
  const catalogo = textosVisibles(pagina('/apps/')).join('\n');
  for (const lema of Object.values(LEMAS)) assert.ok(catalogo.includes(lema), `falta en el catálogo: «${lema}»`);
});
