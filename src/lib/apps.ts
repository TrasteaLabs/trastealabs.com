// Las aplicaciones de la colección, en su orden.
import { getCollection, type CollectionEntry } from 'astro:content';

export type App = CollectionEntry<'apps'>;

export async function apps(): Promise<App[]> {
  return (await getCollection('apps')).sort((a, b) => a.data.orden - b.data.orden);
}

/**
 * Las capturas de la tarjeta de cabecera: las dos primeras pantallas enteras (o, si no hay, la primera captura).
 * La portada, el catálogo y la página de la aplicación pintan exactamente estas, así la tarjeta que viaja de una
 * página a otra es la misma en los dos lados. Sin capturas, la tarjeta lleva el nombre.
 */
export function capturasCabecera(app: App) {
  const capturas = app.data.capturas ?? [];
  const pantallas = capturas.filter((c) => c.alto > c.ancho).slice(0, 2);
  return pantallas.length > 0 ? pantallas : capturas.slice(0, 1);
}

/** Nombre de la transición de vista que une la ficha con la cabecera de su página. */
export const transicion = (app: App) => `app-${app.id}`;

export const textoEstado = (app: App) => (app.data.estado === 'publicada' ? 'Publicada' : 'En camino');

/** El estado con el aparato detrás, como sale en la portada: «Publicada · Android». */
export const textoEstadoLargo = (app: App) =>
  app.data.estado === 'publicada' ? `Publicada · ${app.data.plataforma.split(' ')[0].replace(/[,.;]$/, '')}` : 'En camino';
