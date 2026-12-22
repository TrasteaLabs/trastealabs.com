// Los idiomas de la web y qué página es gemela de cuál, en un solo sitio. De aquí salen el menú, el cambio de idioma,
// hreflang, el mapa del sitio y los enlaces internos. Por dentro todo se nombra con la dirección española, y al pintar
// se pasa por `enIdioma`. Es un .mjs para que lo usen también los tests y tools/.

export const IDIOMAS = /** @type {const} */ (['es', 'en']);
/** @typedef {'es' | 'en'} Idioma */

/**
 * Cada dirección española con la inglesa. Lo que cuelga de una sección hereda su pareja (/apps/tiempo/ y
 * /en/apps/tiempo/), así que solo se escriben las que cambian de nombre. Una entrada nueva del blog se añade aquí
 * (lo mira un test).
 */
export const PARES = [
  ['/', '/en/'],
  ['/detras/', '/en/how-theyre-made/'],
  ['/detras/investigacion/', '/en/how-theyre-made/research/'],
  ['/blog/como-se-ha-hecho-esta-web/', '/en/blog/how-this-site-was-made/'],
  ['/sobre-mi/', '/en/about/'],
  ['/privacidad/', '/en/privacy/'],
];

/** @returns {Idioma} */
export const idiomaDe = (/** @type {string} */ ruta) => (/^\/en(\/|$)/.test(ruta) ? 'en' : 'es');

/** @returns {Idioma} */
export const otroIdioma = (/** @type {Idioma} */ idioma) => (idioma === 'es' ? 'en' : 'es');

/**
 * La misma página en el idioma que se pida: enIdioma('/sobre-mi/', 'en') → '/en/about/'.
 * @param {string} ruta
 * @param {Idioma} idioma
 */
export function enIdioma(ruta, idioma) {
  if (idiomaDe(ruta) === idioma) return ruta;
  const [de, a] = idioma === 'en' ? [0, 1] : [1, 0];
  const par = PARES.filter((p) => ruta.startsWith(p[de])).sort((x, y) => y[de].length - x[de].length)[0];
  return par ? par[a] + ruta.slice(par[de].length) : ruta;
}

/** La gemela de una página en el otro idioma. La de un 404 es la portada, porque la página que se buscaba no existe. */
export function gemela(/** @type {string} */ ruta) {
  const otro = otroIdioma(idiomaDe(ruta));
  return enIdioma(/^(\/en)?\/404(\/|\.html)?$/.test(ruta) ? enIdioma('/', idiomaDe(ruta)) : ruta, otro);
}
