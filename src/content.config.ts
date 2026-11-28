// La colección de aplicaciones: un fichero por aplicación en src/content/apps/, con la historia como cuerpo.
// Campos: los de content/esquema.mjs (el último añadido, `ambientes`).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { esquemaApp } from './content/esquema.mjs';

const apps = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/apps' }),
  schema: esquemaApp,
});

export const collections = { apps };
