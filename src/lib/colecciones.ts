// Lo común de las tres colecciones: la lista en el idioma que se pida. En inglés, cada fichero español se junta con su
// gemelo de src/content/en/ (content/unir.mjs) y, si no lo tiene, la web no compila.
import type { CollectionEntry, CollectionKey } from 'astro:content';
import { enIdioma, type Idioma } from './idiomas.mjs';

export interface Ficha<C extends CollectionKey, Datos = CollectionEntry<C>['data'] & { significa?: string }> {
  id: string;
  data: Datos;
  /** El fichero del que sale el texto largo, para `render`. */
  entrada: CollectionEntry<CollectionKey>;
  /** Su dirección en este idioma. */
  ruta: string;
}

export function enSuIdioma<C extends CollectionKey>(
  idioma: Idioma,
  seccion: string,
  es: CollectionEntry<C>[],
  en: CollectionEntry<CollectionKey>[],
  unir: (id: string, es: any, en: any) => any,
): Ficha<C>[] {
  return es.map((e) => {
    const ruta = enIdioma(`/${seccion}/${e.id}/`, idioma);
    if (idioma === 'es') return { id: e.id, data: e.data as any, entrada: e as any, ruta };
    const gemela = en.find((x) => x.id === e.id);
    if (!gemela) throw new Error(`falta src/content/en/ de «${e.id}» (${seccion})`);
    return { id: e.id, data: unir(e.id, e.data, gemela.data), entrada: gemela, ruta };
  });
}
