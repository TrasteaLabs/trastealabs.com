// Las colecciones de la web. Los campos de cada una están en content/esquema.mjs.
// - apps: un fichero por aplicación en src/content/apps/, con la historia como cuerpo (el último campo, `ambientes`).
// - detras: Becario, Cristal, Consumo e Investigación, en src/content/detras/, con su historia como cuerpo.
// - blog: una entrada por fichero en src/content/blog/; el nombre del fichero es su dirección.
// Al cambiar un esquema, cambia también este fichero: así Astro rehace su caché de contenido.
// - En inglés, los mismos nombres de fichero en src/content/en/, solo con lo que se lee.
// Último cambio: encargo 012, las colecciones en inglés.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { esquemaApp, esquemaDetras, esquemaBlog, esquemaAppEn, esquemaDetrasEn, esquemaBlogEn } from './content/esquema.mjs';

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

const enIngles = (carpeta: string) => glob({ pattern: '*.md', base: `./src/content/en/${carpeta}` });
const appsEn = defineCollection({ loader: enIngles('apps'), schema: esquemaAppEn });
const detrasEn = defineCollection({ loader: enIngles('detras'), schema: esquemaDetrasEn });
const blogEn = defineCollection({ loader: enIngles('blog'), schema: esquemaBlogEn });

export const collections = { apps, detras, blog, appsEn, detrasEn, blogEn };
