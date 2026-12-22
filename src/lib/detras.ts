// «Cómo se hacen»: Becario, Cristal, Consumo e Investigación, de la colección `detras`, en su orden y en el idioma que
// se pida. Las filas de la portada y del índice /detras/ y las páginas de cada pieza salen de aquí.
import { getCollection } from 'astro:content';
import { enSuIdioma, type Ficha } from './colecciones';
import { unirPieza } from '../content/unir.mjs';
import type { Idioma } from './idiomas.mjs';

export type Pieza = Ficha<'detras'>;

export async function piezas(idioma: Idioma): Promise<Pieza[]> {
  const es = (await getCollection('detras')).sort((a, b) => a.data.orden - b.data.orden);
  return enSuIdioma<'detras'>(idioma, 'detras', es, await getCollection('detrasEn'), unirPieza);
}
