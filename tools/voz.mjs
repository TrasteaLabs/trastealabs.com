// Reglas de voz para los textos que lee la gente (DESIGN.md › Voz y Cristal § 9).
// Las usa el test de voz sobre la web compilada, cada página con las de su idioma. Cada regla devuelve por qué falla.

const REGLAS = [
  [/\bIA\b/, 'se escribe «inteligencia artificial», no «IA»'],
  [/—/, 'raya larga para incisos'],
  [/hech[oa]s? con cariño/i, '«hecho con cariño» no; la dedicación sí'],
  [/cabe destacar|en definitiva|sin duda|sumérgete|siguiente nivel|revolucionari|potenciar/i, 'muletilla de anuncio'],
  [/\bdescubre\b/i, '«descubre», de anuncio'],
  // «No es solo X, es Y», también partido en dos frases («No es solo X. Es Y»): basta con el arranque.
  [/\bno es s[oó]lo\b/i, '«no es solo X, es Y»'],
  [/cargando…|cargando\.\.\./i, '«Cargando…»; mejor un esqueleto o nada'],
  [/¡ups|¡atención|¿estás seguro/i, 'alarma o exclamación de app'],
  [/\bpronto\b/i, '«pronto»; mejor una fecha o «más adelante»'],
  [/\bnosotros\b|\bnuestro equipo\b/i, 'el estudio es una persona, nada de «nosotros»'],
  // Dos puntos en mitad de frase para anunciar lo que viene. Se permiten al final del texto (abren una lista),
  // delante de una cita o de una mayúscula, y en horas como 19:39.
  [/[^\d\s]:\s+(?![«"“A-ZÁÉÍÓÚÑ¿¡\d])\S/, 'dos puntos en mitad de frase para anunciar lo que viene'],
];

// En inglés manda lo mismo (primera persona, hechos y no adjetivos), con los tics que allí delatan a una máquina o a un
// anuncio, la ortografía de Estados Unidos y las comillas curvas.
const REGLAS_EN = [
  [/[—–]/, 'raya larga; una coma, «because» o un punto'],
  [/\bartificial intelligence\b|\bIA\b/i, 'en inglés se escribe «AI»'],
  [/\b(?:not|isn[’']t|aren[’']t|more than) just\b|\bnot only\b[^.]*\bbut\b/i, '«not just X but Y»'],
  [/\b(?:seamless|effortless|passionate|powerful|robust|cutting-edge|game-chang|revolutioni|state-of-the-art)\w*/i, 'adjetivo de anuncio'],
  [/\b(?:delv(?:e|es|ing)|div(?:e|es|ing) (?:in|into|deep)|unlock\w*|elevat\w+|empower\w*|leverag\w+|streamlin\w+|supercharg\w+|harness\w*)\b/i, 'verbo de anuncio'],
  [/\b(?:next level|look no further|say goodbye|at the end of the day|in today[’']s world|it[’']s worth noting|coming soon|made with love)\b/i, 'muletilla de anuncio'],
  [/\b(?:[Ww]e|[Oo]urs?|[Oo]urselves)\b|\b[Ww]e[’'](?:re|ve|ll|d)\b|\bLet[’']s\b/, 'el estudio es una persona, nada de «we»'],
  [/\b(?:colour|centre|favourite|behaviour|licence|catalogue|organis|realis|analys(?:e|ing)\b)/i, 'ortografía británica'],
  [/\bor (?:higher|above|superior)\b/i, 'versiones de Android con «or later»'],
  [/["'«»]/, 'comillas rectas o españolas; van “ ” y ’'],
  [/\b(?:oops|whoops|loading…|are you sure)/i, 'alarma o exclamación de app'],
  [/[^\d\s]:\s+(?![“A-Z\d])\S/, 'dos puntos en mitad de frase para anunciar lo que viene'],
];

/** Devuelve la lista de fallos de voz de un texto (vacía si está bien), con las reglas de su idioma. */
export function revisarTexto(texto, idioma = 'es') {
  const fallos = [];
  for (const [regla, por] of idioma === 'en' ? REGLAS_EN : REGLAS) {
    const m = texto.match(regla);
    if (m) fallos.push(`${por}: «…${texto.slice(Math.max(0, m.index - 30), m.index + 40)}…»`);
  }
  return fallos;
}

/** Quita lo que una página lleva a propósito en el otro idioma: el cambio de idioma y el aviso que ofrece la gemela. */
export const sinOtroIdioma = (html) =>
  html
    .replace(/<a\b[^>]*\sdata-idioma="[^"]*"[^>]*>[\s\S]*?<\/a>/g, '')
    .replace(/<div\b[^>]*\sdata-aviso-idioma\b[\s\S]*?<\/div>/g, '');

/** Saca los trozos de texto visible de un HTML, uno por bloque (párrafo, título, elemento de lista…). */
export function textosVisibles(html) {
  const limpio = sinOtroIdioma(html)
    .replace(/<head[\s\S]*?<\/head>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');
  return limpio
    .split(/<\/?(?:p|h[1-6]|li|dt|dd|div|section|header|footer|nav|main|figcaption|blockquote|td|th|ul|ol|dl|button|dialog|figure|article|aside)\b[^>]*>/i)
    .map((t) => decodificar(t.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

export function decodificar(t) {
  return t
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}
