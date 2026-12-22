# trastealabs.com

La web de Trastea Labs, el estudio de aplicaciones de Álvaro García (Córdoba). Enseña las aplicaciones, deja descargarlas y cuenta quién hay detrás y cómo se hacen. Repo público. La web está en español y, en `/en/`, en inglés. Todo lo demás, en español.

Se lleva con **Becario** (plugin `becario@alvaro`): lo nuevo o grande empieza con `/becario:encargo`; lo pequeño se pide directamente.

## Comandos
- `node tools/check.mjs` → el `check`. Mira que nada llame a terceros, que los textos sigan la voz y, cuando hay proyecto, compila y pasa los tests. Tiene que pasar antes de dar nada por hecho, y el commit depende de su código de salida real (sin tuberías detrás).
- `npm install` la primera vez. Node 22.12 o más.
- `npm run dev` → servidor de desarrollo en http://localhost:4321 (en el navegador integrado, `web-dev` de `.claude/launch.json`).
- `npm run build` → la web compilada en `dist/`. `npm run preview` la sirve en http://localhost:4322 (`web-compilada`). Lo que se comprueba, sobre la compilada.
- `npm test` → los tests de `tests/` (necesitan `dist/`; el `check` compila antes). Miran la colección de aplicaciones, «Cómo se hacen», el menú, el blog y el RSS, que compile sin red hacia GitHub, que nada de `dist/` pida nada a otro dominio, la voz de los textos visibles y los enlaces internos.
- La versión y el tamaño de Tiempo se leen de la API de GitHub al compilar (`src/lib/github.ts`). `TRASTEA_GITHUB_API` cambia la dirección (los tests la apuntan a una que no existe).
- `node tools/huellas.mjs` → mira que cada texto inglés esté al día con su español (el `check` también lo hace). Con `--al-dia [ficheros]` se marca como repasado, y solo después de haber repasado el inglés.
- `node tools/capturas.mjs` → la versión de 360 px de cada captura. Al añadir o cambiar capturas, que van siempre en WebP.
- `node tools/compartir.mjs` → las imágenes que salen al compartir un enlace (`public/compartir/`, y en inglés `public/compartir/en/`), con el Chrome del ordenador. Al añadir una aplicación o cambiar su lema, en cualquiera de los dos idiomas, o sus dos primeras capturas. Nada avisa si se olvida.
- Medir: `../Estudio/tools/despiece` (procedimiento en `../Estudio/web/despiece.md`) y Lighthouse en móvil simulado, contra la compilada.
- Ver la elección de idioma: `web-cloudflare` de `.claude/launch.json` (http://localhost:4323, sobre la compilada). `npm run preview` no pasa por el Worker.
- Publicar: cada push a `main` publica la web en https://trastealabs.com (Cloudflare conectado desde el 27-11-2026; detalles en `docs/publicar.md`).

## Cómo está organizado
- `DESIGN.md` → el diseño de la web, decidido por Álvaro. Es lo que leen la construcción e Impeccable.
- `src/content/` → las colecciones: `apps/`, `detras/` («Cómo se hacen») y `blog/`. Sus campos están en `src/content/esquema.mjs` y se registran en `src/content.config.ts`.
- Los dos idiomas (encargo 012): la página española en `src/pages/`, la inglesa en `src/pages/en/`, y las dos usan la misma plantilla de `src/vistas/`. Los textos de la interfaz, en `src/textos/<idioma>/`; los de las colecciones inglesas, en `src/content/en/`, que solo llevan texto y heredan los datos del español (`src/content/unir.mjs`). Las direcciones de cada idioma, en `src/lib/idiomas.mjs`.
- `worker/` → el único código que corre en Cloudflare. Solo en `/`, lleva a `/en/` a quien llega de fuera con el navegador en otro idioma. La regla está en `src/lib/preferencia.mjs`.
- Páginas de contenido: `/detras/` (índice, con entrada en el menú) y `/detras/<pieza>/`, `/blog/`, `/blog/<entrada>/` y `/rss.xml`. «El proyecto» ya no es una página, es la segunda mitad de `/sobre-mi/` (`#proyecto`), y `/proyecto/` redirige allí desde `public/_redirects`. El nombre de la sección en el menú sigue en un solo sitio por idioma, `secciones` de `src/textos/<idioma>/interfaz.ts`. Las imágenes de una entrada van en `public/blog/<entrada>/`.
- `docs/encargos/` → planes y entregas de Becario.
- `tools/` → el `check` y lo que haga falta para medir.

## No se toca
- **Nada que avise a terceros de quien visita.** Ni analíticas, ni fuentes servidas desde fuera, ni vídeos incrustados, ni peticiones del navegador a otros dominios. Las fuentes y las librerías se sirven desde la propia web.
- **Repo público.** Aquí no entra nada privado, ni datos de casa, ni correos personales, ni rutas con nombres de usuario. Las capturas se miran antes de guardarlas.
- Las decisiones de `DESIGN.md` son de Álvaro. No se reabren ni se cambian sin él.
- El logo y sus colores salen del kit del estudio. No se redibujan ni se retocan aquí.
- De las webs de otros se aprende la técnica. No se copian su código, sus imágenes, sus modelos 3D ni sus fuentes de pago.
- Las claves de firma de las aplicaciones (`~/.weatherapp`, `~/.cuaderno`, `~/.dosier`, `~/.personalos` (la de Dosier antes de cambiar de nombre), `~/.balootv`) no se leen.

## Trampas
- **Cambiar un texto español obliga a repasar su inglés.** Si no, el `check` falla y dice cuál. Se repasa el fichero gemelo y se pasa `node tools/huellas.mjs --al-dia <fichero>`.
- Una entrada nueva del blog necesita su gemela en `src/content/en/blog/` y su dirección inglesa en `PARES` de `src/lib/idiomas.mjs`. Los borradores no cuentan.
- El tamaño del texto corrido sale de la escala de `src/styles/global.css` (`--t-entrada`, `--t-lectura`, `--t-secundario`, `--t-etiqueta`). Nada de tamaños sueltos ni de primer párrafo más grande. Los nombres grandes usan `--t-nombre-cabe` dentro de una caja con `container-type: inline-size`, para que no se partan.
- `backdrop-filter` se escribe solo, sin su versión `-webkit-`. Con las dos, el compilador se queda con una y en Chrome desaparece el desenfoque.
- Todo texto visible sigue la voz de `DESIGN.md`. Se escribe «inteligencia artificial», no las siglas, y no se usan dos puntos en mitad de frase para anunciar lo que viene.
- Los commits van firmados como `Trastea Labs <hola@trastealabs.com>` (ya está en la configuración local del repo).
- En Windows, las barras invertidas de un script escrito desde la terminal pueden perderse por el camino. Los scripts se escriben con la herramienta de ficheros y se prueban.

## Cómo trabajar aquí
- `ESTADO.md` dice dónde está el proyecto: léelo al empezar y reescríbelo (corto) al terminar una tarea.
- Todo va a `main`: commit y push al acabar, con el `check` en verde. Cada push a `main` publica la web.
- Trabaja en silencio y avisa solo si hay una decisión de quien mantiene, un bloqueo o riesgo de perder algo. Al terminar, pocas líneas en lenguaje llano.
- En comandos de borrado, rutas escritas tal cual, sin variables ni `$(…)`.
