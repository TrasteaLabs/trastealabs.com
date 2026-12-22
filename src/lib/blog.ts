// Las entradas del blog, de la más nueva a la más antigua, en el idioma que se pida. Los borradores no se publican.
import { getCollection } from 'astro:content';
import { enSuIdioma, type Ficha } from './colecciones';
import { unirEntrada } from '../content/unir.mjs';
import type { Idioma } from './idiomas.mjs';

export type Entrada = Ficha<'blog'>;

export async function entradas(idioma: Idioma): Promise<Entrada[]> {
  const es = (await getCollection('blog', (e) => !e.data.borrador)).sort(
    (a, b) => b.data.fecha.getTime() - a.data.fecha.getTime(),
  );
  return enSuIdioma<'blog'>(idioma, 'blog', es, await getCollection('blogEn'), unirEntrada);
}
