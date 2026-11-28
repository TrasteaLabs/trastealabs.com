// Las aplicaciones de la colección, en su orden.
import { getCollection, type CollectionEntry } from 'astro:content';

export type App = CollectionEntry<'apps'>;

export async function apps(): Promise<App[]> {
  return (await getCollection('apps')).sort((a, b) => a.data.orden - b.data.orden);
}

/** Nombre de la transición de vista que une la ficha con la cabecera de su página. */
export const transicion = (app: App) => `app-${app.id}`;

export const textoEstado = (app: App) => (app.data.estado === 'publicada' ? 'Publicada' : 'En camino');

/** El estado con el aparato detrás, como sale en la portada: «Publicada · Android». */
export const textoEstadoLargo = (app: App) =>
  app.data.estado === 'publicada' ? `Publicada · ${app.data.plataforma.split(' ')[0].replace(/[,.;]$/, '')}` : 'En camino';
