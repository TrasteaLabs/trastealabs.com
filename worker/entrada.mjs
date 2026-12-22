// La regla de la portada: cuándo se lleva a alguien de / a /en/. Es una función pura, con sus tests (tests/entrada.test.mjs).
// No mira la IP ni el país, y no guarda ni apunta nada.
import { porPeso, preferido } from '../src/lib/preferencia.mjs';

/**
 * Solo se redirige a una persona que llega de fuera con un navegador que prefiere otro idioma antes que el español.
 * - Sin Sec-Fetch-* no se toca nada: ahí caen los buscadores, los lectores de RSS y los navegadores muy viejos.
 * - «same-origin» es quien ya está en la web y ha pulsado «ES». Por eso no hacen falta cookies ni hay bucles.
 * @param {Headers} cabeceras
 */
export function vaAlIngles(cabeceras) {
  if (cabeceras.get('Sec-Fetch-Dest') !== 'document') return false;
  const sitio = cabeceras.get('Sec-Fetch-Site');
  if (!sitio || sitio === 'same-origin') return false;
  const idiomas = cabeceras.get('Accept-Language')?.trim();
  return !!idiomas && preferido(porPeso(idiomas)) === 'en';
}
