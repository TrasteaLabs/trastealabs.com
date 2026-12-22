// Ayudas para los tests que miran la web compilada (dist/). El check compila antes de pasar los tests.
import { readdirSync, statSync, existsSync, readFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

export const DIST = 'dist';

export function hayDist() {
  return existsSync(join(DIST, 'index.html'));
}

export function* ficheros(dir = DIST) {
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) yield* ficheros(p);
    else yield p;
  }
}

/** Páginas HTML de dist/ con su ruta pública (/apps/tiempo/). */
export function paginas(dir = DIST) {
  return [...ficheros(dir)]
    .filter((f) => f.endsWith('.html'))
    .map((f) => {
      const rel = relative(dir, f).split(sep).join('/');
      const ruta = '/' + rel.replace(/index\.html$/, '').replace(/\.html$/, '/');
      return { fichero: f, ruta, html: readFileSync(f, 'utf8') };
    });
}

/** Solo las de un idioma, y sin su 404 si se pide. */
export const enIngles = (p) => p.ruta.startsWith('/en/');
export const es404 = (p) => /^(\/en)?\/404\/$/.test(p.ruta);

export const SIN_DIST = 'falta dist/: compila antes con «npm run build» (el check lo hace solo)';
