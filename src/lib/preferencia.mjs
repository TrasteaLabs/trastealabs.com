// Qué idioma prefiere quien llega, español o inglés. La usan el Worker (con Accept-Language) y el aviso del navegador
// (con navigator.languages). Solo mira el idioma, nunca el país ni la dirección de la conexión.

// Quien tiene el navegador en otra lengua de España entiende la web en español mejor que en inglés.
const COMO_ESPANOL = new Set(['es', 'ca', 'gl', 'eu', 'ast']);

/**
 * De una lista de idiomas en orden de preferencia, el primero que se conoce. Si no hay ninguno, inglés.
 * @param {readonly string[]} lista
 * @returns {'es' | 'en'}
 */
export function preferido(lista) {
  for (const codigo of lista) {
    const base = codigo.trim().toLowerCase().split(/[-_]/)[0];
    if (COMO_ESPANOL.has(base)) return 'es';
    if (base === 'en') return 'en';
  }
  return 'en';
}

/**
 * Los idiomas de una cabecera Accept-Language, del que más pesa al que menos. Los que pesan cero no se quieren.
 * @param {string} cabecera
 */
export function porPeso(cabecera) {
  return cabecera
    .split(',')
    .map((trozo) => {
      const [codigo, ...resto] = trozo.split(';').map((t) => t.trim());
      const q = resto.find((r) => /^q\s*=/i.test(r));
      const peso = q ? Number(q.split('=')[1]) : 1;
      return { codigo, peso: Number.isFinite(peso) ? peso : 0 };
    })
    .filter((i) => i.codigo && i.peso > 0)
    .sort((a, b) => b.peso - a.peso)
    .map((i) => i.codigo);
}
