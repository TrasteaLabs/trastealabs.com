# 011 · Dosier (antes PersonalOS)

Aprobado: 04-12-2026 · Uso semanal al empezar: 82 %

## Qué se quiere y por qué

La aplicación que la web llama PersonalOS ya no existe con ese nombre. Desde el 04-12-2026 se llama **Dosier**, es pública (`TrasteaLabs/dosier`, versión 0.6.0, código abierto GPL-3.0, se baja desde GitHub) y está dada de alta en Play Console, en revisión por Google. La web sigue contándola como «aparcada, no se puede descargar», con su diseño antiguo en las capturas.

Álvaro pide «actualizar la web con lo nuevo del dosier, actualizar todo lo que se refiera a la antigua app: la web, repos, todo». Cuando esto esté hecho, quien entre en trastealabs.com verá Dosier como una aplicación publicada, con su ficha al día, capturas nuevas (ya en Cristal) y su botón de descarga, igual que Cuaderno. Y en el PC no quedará nada vivo que la llame PersonalOS: ni la carpeta, ni los documentos de la casa que la describen hoy.

## Qué no entra

- El código de Dosier. Sus identificadores internos con «personalos» (el formato de la copia `personalos-backup`, la base de datos, las pruebas de la mudanza, los datos inventados) se quedan como están **a propósito**: cambiarlos rompería las copias de seguridad. Ver «Cuidado con» en `../Dosier/ESTADO.md`.
- La historia: planes y entregas de encargos ya cerrados, decisiones numeradas, auditorías y `tmp/` de cualquier repo. Cuentan lo que pasó con el nombre de entonces.
- El enlace a la Play Store: Google aún no ha aprobado el registro. Cuando lo haga, será un retoque.
- Cambiar el diseño de la web.

## Cómo se hace

**Cómo está hoy.** `src/content/apps/personalos.md` (estado «en camino», sin descarga), capturas viejas en `public/apps/personalos/`, página en `/apps/personalos/`. La ficha que sirve de patrón es `src/content/apps/cuaderno.md` (publicada, con `descarga`, `repoApi`, `codigo`, `privacidad`, `licencia`, `androidMinimo` e `instalar`). Lo que hace Dosier hoy está en `../PersonalOS/README.md` (se toma de ahí, no de la ficha vieja) y su diseño en `../PersonalOS/DESIGN.md`.

**La ficha de Dosier** (`src/content/apps/dosier.md`, sustituye a `personalos.md`):
- `nombre: Dosier`, `estado: publicada`, `orden` igual que ahora. `descarga: https://github.com/TrasteaLabs/dosier/releases/latest`, `repoApi: repos/TrasteaLabs/dosier`, `codigo`, `licencia: GPL-3.0`, `androidMinimo: Android 7`, `privacidad` → el `PRIVACY.md` del repo en GitHub (no hay página propia y no se crea).
- `color`, `colorTexto` y `acento` desde el icono de Dosier (salvia profundo `#2C463B`/`#6A8A7A` con crema), con el contraste del texto comprobado como en las demás.
- **«Lo que la hace distinta», los cuatro que eligió Álvaro**, en este orden: *Todo enlazado* (cada papel unido a su cosa o vehículo y visible desde los dos lados), *Lo que vence, con aviso* (garantías, ITV, seguros y papeles que caducan, en Inicio y con aviso en el móvil si se encienden), *Vehículos a fondo* (historial de mantenimiento y averías, kilómetros en el tiempo, ITV, seguro e impuesto) y *Privada y sin internet* (sin cuentas ni datos recogidos, todo en el móvil, la copia es un `.zip` que guardas tú; solo se conecta para mirar en GitHub si hay versión nueva).
- `tambien`, `aProposito` y `falta` con lo que dice el README (documentos por persona y tipo, escáner, «Compartir», buscador, Hogar por estancias; no hace diagnósticos de nada ni decide qué guardar; falta: no está todavía en la Play Store, Drive e inteligencia artificial pensadas pero no hechas, solo en Android).
- `instalar`: los pasos de Cuaderno adaptados (sin iPhone; Dosier mira actualizaciones al abrir Ajustes y deja pedir betas). Quien venía de PersonalOS no es público: no se menciona la mudanza.
- `lema`, `frase`, `idea`, `tarjeta`, `punto` y el **texto en primera persona**: los reescribe Claude con la voz de `../Estudio/voz/guia-voz.md`, partiendo del texto actual de Álvaro (empezó como una idea enorme, un sistema operativo de casa, y se quedó en un archivador) y contando que ya está publicada y que la usa a diario. Es borrador: Álvaro lo lee tras la entrega. Se conserva todo lo que siga siendo verdad de su texto.
- `/apps/personalos/` redirige con 301 a `/apps/dosier/` en `public/_redirects` (mismo formato que `/proyecto/`).

**Capturas nuevas.** Las de hoy son del diseño anterior a Cristal. Se repiten con los datos inventados de `../PersonalOS/src/dev/datos-inventados.seed.ts`, en «Dosier (pruebas)» en el emulador o, si se complica, en su web (`npm run dev`, puerto 5173) a tamaño de móvil, a 720 px y con las de 360 (`node tools/capturas.mjs`). Cuatro, que enseñen los puntos fuertes: Inicio con lo que vence, una ficha con papeles enlazados, un vehículo con su historial y Documentos por tipo. Van a `public/apps/dosier/`; la carpeta vieja se borra. Cada captura se mira antes de guardarla (nada de casa, ni notificaciones, ni restos de desarrollo). `alt` y `pie` nuevos.

**Todo lo demás de la web que la nombra**: `src/content/detras/cristal.md` (Dosier ya sigue Cristal: la frase «PersonalOS todavía lleva su propio diseño» deja de ser verdad), el comentario de `src/styles/global.css` (el nombre más largo ya no es PersonalOS: recalcular la medida o quitar la referencia), `tests/apps.test.mjs` y `tests/rediseno.test.mjs`, el blog, «Sobre mí», los datos estructurados y cualquier texto visible. `grep -ri personalos` en `src/`, `public/` y `tests/` debe salir vacío salvo el redirect.

**Fuera de la web, lo vivo** (no la historia, ver «Qué no entra»):
- **La carpeta** `../PersonalOS` pasa a `../Dosier`. Antes, con `list_sessions`, comprobar que ninguna sesión abierta trabaja allí; si Windows no deja renombrarla (algo abierto dentro), no se fuerza: queda como tarea de Álvaro en la entrega con el paso exacto. La memoria de Claude de ese proyecto (`~/.claude/projects/C--Users-alvar-Desktop-Proyectos-PersonalOS/memory/`) se copia a la carpeta que tocará con el nombre nuevo (`C--Users-alvar-Desktop-Proyectos-Dosier/memory/`), sin borrar la vieja.
- Dentro de Dosier: sus `.claude/launch.json` y `settings.json` si llevan la ruta, y los documentos que describen el presente (`CLAUDE.md`, `CLAUDE.local.md`, `DESIGN.md`, `ESTADO.md`, `docs/VISION.md`) donde digan PersonalOS como nombre actual de la app. Su `check` (`npm run check`) en verde, commit y push a su `main`.
- Rutas `../PersonalOS` y menciones actuales en: `CLAUDE.local.md` y `CLAUDE.md` de la web (añadir `~/.dosier` a las claves que no se leen, y su `deny` en `.claude/settings.json`), `../Estudio` (`CLAUDE.md`, `guia-marca.md`, `web/contenido.md`, `web/creditos-borrador.md`, `reddit/post.md` si aún no se ha publicado), `../plugins/becario` (`estilo/` y los ejemplos de la guía donde PersonalOS sea una app de hoy; en `manual/lecciones*.md` el origen entre paréntesis pasa a «Dosier»), `../Finanzas/CLAUDE.md`, `../WeatherApp/CLAUDE.local.md` y `docs/plantilla-publicacion.md`, `../Cuaderno` (una mención). Cada repo con su `check` si lo tiene, commit y push a su `main`. Lo que esté fuera de git (los `CLAUDE.local.md`) se edita sin commit.
- `~/.personalos` sigue en las listas de claves que no se leen (la clave vieja existe).

## Bloques

Construcción: Opus, esfuerzo medio. Una sesión.

1. **Ficha de Dosier y redirect** · normal · `dosier.md`, textos en la voz, colores, tests y el resto de menciones de la web.
2. **Capturas nuevas en Cristal** · normal · siembra inventada, cuatro pantallas, 720 y 360 px.
3. **Menciones vivas en los otros repos** · rutinario · Estudio, Becario, Finanzas, Tiempo, Cuaderno y la documentación de Dosier, con la lista de arriba.
4. **Renombrar la carpeta** · normal · al final, después de todos los commits de los otros repos; memoria de Claude copiada.

## Cómo se comprueba

- `node tools/check.mjs` en verde, y el `check` de cada repo tocado.
- Tests: la colección lista `dosier` y no `personalos`; Dosier, publicada, tiene descarga y código; el lema nuevo queda fijado en `rediseno.test.mjs`; `_redirects` lleva la línea de `/apps/personalos/`.
- Sobre la web compilada (`web-compilada`): portada, catálogo y `/apps/dosier/` con capturas nuevas, botón de descarga con versión y tamaño leídos de GitHub al compilar, el visor abre cada captura, a 390 px nada se rompe, y `/detras/cristal/` ya no dice que lleve diseño propio.
- `grep -ri personalos` en los documentos vivos de cada repo: solo quedan los identificadores del código de Dosier, la historia y la clave vieja.

## Ayudas externas

Ninguna.

## Trampas

- La versión y el tamaño se leen de la API de GitHub al compilar: el repo `TrasteaLabs/dosier` tiene release estable `v0.6.0` con `.apk`. Si el test que apunta a una API inexistente espera algo de las apps publicadas, Dosier entra en ese caso igual que Cuaderno.
- Renombrar la carpeta con algo abierto dentro falla en Windows. No se borra ni se copia la carpeta entera para «renombrar»: o se renombra o se deja.
- Las menciones históricas son muchas (encargos de Becario, de Tiempo, de Finanzas): no se tocan. Se cambia solo lo que hoy describe la app.
- La voz: «inteligencia artificial» con todas las letras, sin dos puntos anunciando, tamaños de la escala.

## Del usuario

- Antes de que acabe la construcción, no tener nada abierto dentro de la carpeta `PersonalOS` (explorador, terminal, editor), para que se pueda renombrar.
- Después de la entrega: leer la ficha nueva de Dosier y el texto en primera persona, y mirar las capturas.
- Cuando Google apruebe Dosier en la Play Store, pedir el retoque para poner el enlace.
