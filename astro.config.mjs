// Configuración de Astro. Web estática: cada página sale como HTML en dist/.
import { rename, rmdir } from 'node:fs/promises';
import { defineConfig } from 'astro/config';

// Astro saca el 404 inglés como /en/404/index.html y Cloudflare busca /en/404.html para lo que cuelga de /en/.
const perdidaEnSuSitio = {
  name: 'perdida-en-ingles',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      await rename(new URL('en/404/index.html', dir), new URL('en/404.html', dir));
      await rmdir(new URL('en/404/', dir));
    },
  },
};

export default defineConfig({
  site: 'https://trastealabs.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Español en la raíz e inglés en /en/. Qué página es gemela de cuál está en src/lib/idiomas.mjs.
  i18n: { locales: ['es', 'en'], defaultLocale: 'es', routing: { prefixDefaultLocale: false } },
  integrations: [perdidaEnSuSitio],
  // Sin barra de herramientas de desarrollo: así lo que se ve en local es lo que se publica.
  devToolbar: { enabled: false },
  // Nada de prefetch ni otras peticiones automáticas.
  prefetch: false,
});
