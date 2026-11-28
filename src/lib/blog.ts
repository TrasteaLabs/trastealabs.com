// Las entradas del blog, de la más nueva a la más antigua. Los borradores no se publican.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Entrada = CollectionEntry<'blog'>;

export async function entradas(): Promise<Entrada[]> {
  return (await getCollection('blog', (e) => !e.data.borrador)).sort(
    (a, b) => b.data.fecha.getTime() - a.data.fecha.getTime(),
  );
}

export const enlaceEntrada = (e: Entrada) => `/blog/${e.id}/`;

/** «28 de noviembre de 2026». La fecha del fichero (2026-11-28) se lee en UTC, así que se escribe
 *  en UTC: así no cambia de día según dónde se compile. */
export const fechaLarga = (f: Date) =>
  f.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** «28.11.2026», para la letra de las etiquetas. */
export const fechaCorta = (f: Date) =>
  f.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }).replaceAll('/', '.');
