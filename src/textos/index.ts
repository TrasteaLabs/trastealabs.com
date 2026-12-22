// Los textos de la interfaz, un diccionario por idioma con la misma forma. Si a uno le falta una clave, la web no compila.
import { idiomaDe, enIdioma, type Idioma } from '../lib/idiomas.mjs';
import * as interfazEs from './es/interfaz';
import * as esquemasEs from './es/esquemas';
import * as interfazEn from './en/interfaz';
import * as esquemasEn from './en/esquemas';

const es = { ...interfazEs, esquemas: { ...esquemasEs } };
export type Textos = typeof es;
const en: Textos = { ...interfazEn, esquemas: { ...esquemasEn } };

/** Falla si dos diccionarios no tienen las mismas claves, con el camino de la primera que no cuadra. */
function mismaForma(a: unknown, b: unknown, camino: string) {
  if (typeof a !== typeof b || Array.isArray(a) !== Array.isArray(b)) throw new Error(`textos: «${camino}» no es igual en los dos idiomas`);
  if (typeof a !== 'object' || a === null || b === null) return;
  const [ka, kb] = [Object.keys(a), Object.keys(b as object)];
  for (const k of new Set([...ka, ...kb])) {
    if (!ka.includes(k) || !kb.includes(k)) throw new Error(`textos: falta «${camino}.${k}» en ${ka.includes(k) ? 'inglés' : 'español'}`);
    mismaForma((a as any)[k], (b as any)[k], `${camino}.${k}`);
  }
}
mismaForma(es, en, 'textos');

export const textos: Record<Idioma, Textos> = { es, en };

/** Todo lo que un componente necesita para hablar en el idioma de la página en la que está. */
export function deLaPagina(url: URL) {
  const idioma = idiomaDe(url.pathname);
  return { idioma, t: textos[idioma], ir: (ruta: string) => enIdioma(ruta, idioma) };
}
