// Reglas de voz para los textos que lee la gente (DESIGN.md › Voz y Cristal § 9).
// Las usa el test de voz sobre la web compilada. Cada regla devuelve por qué falla.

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

/** Devuelve la lista de fallos de voz de un texto (vacía si está bien). */
export function revisarTexto(texto) {
  const fallos = [];
  for (const [regla, por] of REGLAS) {
    const m = texto.match(regla);
    if (m) fallos.push(`${por}: «…${texto.slice(Math.max(0, m.index - 30), m.index + 40)}…»`);
  }
  return fallos;
}

/** Saca los trozos de texto visible de un HTML, uno por bloque (párrafo, título, elemento de lista…). */
export function textosVisibles(html) {
  const limpio = html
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

function decodificar(t) {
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
