# trastealabs.com

La web de Trastea Labs, el estudio de aplicaciones de Álvaro García (Córdoba). Enseña las aplicaciones, deja descargarlas y cuenta quién hay detrás y cómo se hacen. Repo público. Español en todo.

Se lleva con **Becario** (plugin `becario@alvaro`): lo nuevo o grande empieza con `/becario:encargo`; lo pequeño se pide directamente.

## Comandos
- `node tools/check.mjs` → el `check`. Mira que nada llame a terceros, que los textos sigan la voz y, cuando hay proyecto, compila y pasa los tests. Tiene que pasar antes de dar nada por hecho, y el commit depende de su código de salida real (sin tuberías detrás).
- El resto de comandos (arrancar, compilar, medir) los deja escritos aquí el primer encargo.

## Cómo está organizado
- `DESIGN.md` → el diseño de la web, decidido por Álvaro. Es lo que leen la construcción e Impeccable.
- `docs/encargos/` → planes y entregas de Becario.
- `tools/` → el `check` y lo que haga falta para medir.

## No se toca
- **Nada que avise a terceros de quien visita.** Ni analíticas, ni fuentes servidas desde fuera, ni vídeos incrustados, ni peticiones del navegador a otros dominios. Las fuentes y las librerías se sirven desde la propia web.
- **Repo público.** Aquí no entra nada privado, ni datos de casa, ni correos personales, ni rutas con nombres de usuario. Las capturas se miran antes de guardarlas.
- Las decisiones de `DESIGN.md` son de Álvaro. No se reabren ni se cambian sin él.
- El logo y sus colores salen del kit del estudio. No se redibujan ni se retocan aquí.
- De las webs de otros se aprende la técnica. No se copian su código, sus imágenes, sus modelos 3D ni sus fuentes de pago.
- Las claves de firma de las aplicaciones (`~/.weatherapp`, `~/.cuaderno`, `~/.personalos`, `~/.balootv`) no se leen.

## Trampas
- Todo texto visible sigue la voz de `DESIGN.md`. Se escribe «inteligencia artificial», no las siglas, y no se usan dos puntos en mitad de frase para anunciar lo que viene.
- Los commits van firmados como `Trastea Labs <hola@trastealabs.com>` (ya está en la configuración local del repo).
- En Windows, las barras invertidas de un script escrito desde la terminal pueden perderse por el camino. Los scripts se escriben con la herramienta de ficheros y se prueban.

## Cómo trabajar aquí
- `ESTADO.md` dice dónde está el proyecto: léelo al empezar y reescríbelo (corto) al terminar una tarea.
- Todo va a `main`: commit y push al acabar, con el `check` en verde. Cada push a `main` publica la web.
- Trabaja en silencio y avisa solo si hay una decisión de quien mantiene, un bloqueo o riesgo de perder algo. Al terminar, pocas líneas en lenguaje llano.
- En comandos de borrado, rutas escritas tal cual, sin variables ni `$(…)`.
