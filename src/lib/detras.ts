// «Lo que hay detrás»: Becario, Cristal, Consumo e Investigación, de la colección `detras`, en su orden.
// Las filas de la portada y de /proyecto/ y las páginas /detras/<pieza>/ salen de aquí.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Pieza = CollectionEntry<'detras'>;

export async function piezas(): Promise<Pieza[]> {
  return (await getCollection('detras')).sort((a, b) => a.data.orden - b.data.orden);
}

export const enlace = (p: Pieza) => `/detras/${p.id}/`;
