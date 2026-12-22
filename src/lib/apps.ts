// Las aplicaciones de la colección, en su orden y en el idioma que se pida.
import { getCollection } from 'astro:content';
import { enSuIdioma, type Ficha } from './colecciones';
import { unirApp } from '../content/unir.mjs';
import type { Idioma } from './idiomas.mjs';
import type { Textos } from '../textos';

export type App = Ficha<'apps'>;

export async function apps(idioma: Idioma): Promise<App[]> {
  const es = (await getCollection('apps')).sort((a, b) => a.data.orden - b.data.orden);
  return enSuIdioma<'apps'>(idioma, 'apps', es, await getCollection('appsEn'), unirApp);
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

export const textoEstado = (app: App, t: Textos) => (app.data.estado === 'publicada' ? t.app.publicada : t.app.enCamino);

/** El estado con el aparato detrás, como sale en la portada: «Publicada · Android». */
export const textoEstadoLargo = (app: App, t: Textos) =>
  app.data.estado === 'publicada'
    ? `${t.app.publicada} · ${app.data.plataforma.split(' ')[0].replace(/[,.;]$/, '')}`
    : t.app.enCamino;
