// «Lo que hay detrás»: Becario, Cristal, Consumo e Investigación, de la colección `detras`, en su orden.
// Las filas de la portada, del índice /detras/ y de /proyecto/ y las páginas /detras/<pieza>/ salen de aquí.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Pieza = CollectionEntry<'detras'>;

export async function piezas(): Promise<Pieza[]> {
  return (await getCollection('detras')).sort((a, b) => a.data.orden - b.data.orden);
}

export const enlace = (p: Pieza) => `/detras/${p.id}/`;

/** La frase de la sección, aprobada por Álvaro, en sus dos mitades (la segunda va en gris en la portada). */
export const frase = [
  'Las aplicaciones son el resultado.',
  'Antes de cada una hay una investigación, un plan y una metodología de trabajo que se va puliendo.',
] as const;
