// Las colecciones de la web. Los campos de cada una están en content/esquema.mjs.
// - apps: un fichero por aplicación en src/content/apps/, con la historia como cuerpo (el último campo, `ambientes`).
// - detras: Becario, Cristal, Consumo e Investigación, en src/content/detras/, con su historia como cuerpo.
// - blog: una entrada por fichero en src/content/blog/; el nombre del fichero es su dirección.
// Al cambiar un esquema, cambia también este fichero: así Astro rehace su caché de contenido.
// Último cambio: encargo 005, «qué hace» y «qué no hace» de `detras` pasan de listas a prosa (queHace, queNoHace).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { esquemaApp, esquemaDetras, esquemaBlog } from './content/esquema.mjs';

const apps = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/apps' }),
  schema: esquemaApp,
});

const detras = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/detras' }),
  schema: esquemaDetras,
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: esquemaBlog,
});

export const collections = { apps, detras, blog };
