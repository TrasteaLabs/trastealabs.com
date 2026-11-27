// Configuración de Astro. Web estática: cada página sale como HTML en dist/.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://trastealabs.com',
  trailingSlash: 'always',
  build: { format: 'directory' },
  // Español primero. El inglés se añadirá como otro idioma con sus textos traducidos a mano.
  i18n: { locales: ['es'], defaultLocale: 'es', routing: { prefixDefaultLocale: false } },
  // Sin barra de herramientas de desarrollo: así lo que se ve en local es lo que se publica.
  devToolbar: { enabled: false },
  // Nada de prefetch ni otras peticiones automáticas.
  prefetch: false,
  // three.js va en su propio trozo, que solo carga la portada y después del texto.
  vite: { build: { chunkSizeWarningLimit: 700 } },
});
