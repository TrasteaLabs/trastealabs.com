# 012 · La web en inglés

Aprobado: 22-12-2026 · Uso semanal al empezar: 23 %

## Qué se quiere y por qué

Álvaro va a publicar la web por ahí para que la gente le eche un vistazo a su portfolio, y quiere que la entienda también quien lee en inglés. «Una versión internacional», hecha «de la manera más profesional posible». Las aplicaciones siguen solo en español. Lo que se traduce es la web.

Cuando esté hecho, quien entre en trastealabs.com con el móvil o el navegador en inglés (o en cualquier idioma que no sea el español) verá la web entera en inglés, escrita como la escribiría una persona y no como una traducción. Quien lo tenga en español no notará ningún cambio, salvo un botón para cambiar de idioma. Cada página tiene su gemela y se pasa de una a otra sin perder el sitio.

Decidido por Álvaro el 22-12-2026:
- El idioma se elige por el del navegador, **no por el país**.
- Se traduce **todo**: portada, aplicaciones, «Cómo se hacen» con sus dibujos, blog, «Sobre mí», privacidad y 404. Desde ahora, cada texto nuevo sale en los dos idiomas.
- En inglés se escribe **«AI»**. En español sigue la norma de siempre, «inteligencia artificial».
- Se publica sin que lea antes los textos. Los corrige después si quiere.

## Qué no entra

- Traducir las aplicaciones o repetir capturas con textos en inglés. Las capturas salen en español y se dice.
- Más idiomas. La estructura no debe impedirlos, pero no se construye nada para ellos.
- Cambiar el diseño o los textos españoles, salvo las líneas que se dicen abajo.
- Los README de los repos de las aplicaciones y sus políticas de privacidad.

## Cómo se hace

**Cómo está hoy.** Astro 7 estático, `i18n` declarado solo con `es`. Los textos viven en tres sitios: las colecciones (`src/content/apps`, `detras`, `blog`), los `.astro` de `src/pages` y `src/components` (también los seis esquemas de `components/esquemas/`, con texto dentro de los SVG y en los `aria-label`) y algo en `src/lib` y `src/scripts/sitio.ts` («Desliza», «Parar el movimiento»). El Worker de Cloudflare sirve `dist/` sin código. Son unas 8.700 palabras más la interfaz.

**Direcciones.** El español se queda exactamente donde está. El inglés cuelga de `/en/`, con las direcciones en inglés:

| Español | Inglés |
|---|---|
| `/` | `/en/` |
| `/apps/`, `/apps/<app>/` | `/en/apps/`, `/en/apps/<app>/` (mismo nombre) |
| `/detras/` | `/en/how-theyre-made/` |
| `/detras/becario/`, `cristal`, `consumo` | `/en/how-theyre-made/becario/`, `cristal`, `consumo` |
| `/detras/investigacion/` | `/en/how-theyre-made/research/` |
| `/blog/`, `/blog/como-se-ha-hecho-esta-web/` | `/en/blog/`, `/en/blog/how-this-site-was-made/` |
| `/sobre-mi/` y `#proyecto` | `/en/about/` y `#project` |
| `/privacidad/` | `/en/privacy/` |
| `/rss.xml` | `/en/rss.xml` |

La correspondencia vive en un solo sitio y de ahí salen el menú, el cambio de idioma, `hreflang`, el mapa del sitio y los enlaces internos. Las anclas de las páginas de aplicación también van en inglés.

**Una plantilla, dos idiomas.** Cada página y cada componente existe una sola vez y recibe el idioma. Las rutas de `src/pages/` y `src/pages/en/` son ficheros finos que llaman a la misma vista. Los textos de interfaz salen a un diccionario por idioma con la misma forma (que falte una clave rompe la compilación). Los textos largos de página («Sobre mí», privacidad) pueden ir en un fichero por idioma si queda más claro que trocearlos en claves. Descartado duplicar los `.astro`, porque el diseño se separaría al primer retoque.

**El contenido en inglés lleva solo texto.** El fichero inglés de una aplicación trae los campos que se leen (frase, lema, idea, alt, pies…). Los datos (colores, orden, estado, rutas de capturas, enlaces, versión) se heredan del español, para que publicar una versión o cambiar una captura se haga en un solo sitio. Los alt y pies casan por captura, no por posición a ciegas: si falta uno, falla.

**Que no se quede viejo.** Cada fichero traducido guarda una huella del español del que salió. Si el español cambia y la huella no, el `check` falla y dice qué fichero hay que repasar. Lo mismo si una aplicación, pieza o entrada no tiene su gemela (los borradores no cuentan). Un comando pequeño pone la huella al día después de repasar la traducción. Los textos largos que no estén en colecciones entran en el mismo control. Se apunta en `CLAUDE.md`, en Comandos y en Trampas.

**Elegir el idioma al entrar.** Google recomienda no redirigir según el idioma supuesto, porque puede esconder versiones al buscador y molestar a la gente. Por eso solo se redirige en un caso, y en lo demás se ofrece:

1. **La portada `/`, viniendo de fuera.** Un Worker mínimo que corre solo ahí (`"main"`, `assets.binding: "ASSETS"`, `run_worker_first: ["/"]`). Redirige con 302 a `/en/`, conservando la consulta, si se cumple todo: la petición es una navegación (`Sec-Fetch-Dest: document`), `Sec-Fetch-Site` existe y no es `same-origin`, y `Accept-Language` existe y prefiere otra cosa antes que el español. En cualquier otro caso, `env.ASSETS.fetch(request)`. La respuesta 302 lleva `Cache-Control: private, no-store` y `Vary`. Ante cualquier error, se sirve la portada española.
   - Sin esas cabeceras no se redirige: ahí caen los buscadores, los lectores de RSS y los navegadores muy viejos.
   - `same-origin` es lo que permite que pulsar «ES» desde `/en/` funcione sin cookies.
   - Preferencia: se recorre `Accept-Language` por orden de peso. Si antes que ningún otro conocido sale `es`, `ca`, `gl`, `eu` o `ast`, español. Si sale `en`, o no hay ninguno de esos, inglés.
   - La regla es una función pura con sus tests. No se mira ni la IP ni el país, y no se guarda ni se registra nada.
2. **Las demás páginas no se redirigen nunca.** Si alguien abre un enlace en un idioma que no es el de su navegador, sale una línea discreta en su idioma, «This page is also available in English» o «Esta página también está en español», con enlace a la gemela y botón de cerrar. No mueve el contenido al aparecer, no tapa nada, se usa con teclado y sin JavaScript no sale.
3. **Si la persona elige con el botón**, el navegador lo recuerda (`localStorage`) y esa elección manda sobre la detección en las visitas siguientes, también en `/en/`. Sin cookies. Cuidado con los bucles entre el Worker y ese recuerdo: van en test o recorridos a mano.

Comprobado el 22-12-2026 con `wrangler dev` en una prueba suelta: `env.ASSETS.fetch` conserva las cabeceras de `public/_headers` (la CSP llega), el 302 funciona, `/en/404.html` se sirve solo para lo que cuelga de `/en/`, los `_redirects` siguen valiendo y `/en` va a `/en/`. En el plan gratis de Cloudflare, lo que pasa por el Worker cuenta para su tope y al superarlo da 429. Por eso corre solo en `/`.

**El cambio de idioma.** En la cabecera, junto al botón del menú, un «EN» (o «ES») en la letra de las etiquetas, y también en el menú y en el pie. Enlaza a la gemela de la página en la que estás, es un `<a>` normal con `hreflang` y `lang`, y su nombre accesible va en el idioma de destino («Read this page in English», «Leer esta página en español»). Sin banderas. Se retira al bajar igual que el logo y respeta la entrada de la portada. En 360 px no aprieta el logo ni el botón. Es lo único que se añade al diseño; se apunta en `DESIGN.md`, en Piezas.

**Buscadores.** `<html lang>`, `canonical` propia, `hreflang` recíproco `es` y `en` con `x-default` apuntando a la inglesa, `og:locale` y su alternativa, `inLanguage` en los datos estructurados (la aplicación, `es`; la página, el suyo), el mapa del sitio con las dos y sus alternativas, y RSS inglés. El 404 inglés, sin indexar. Imágenes de compartir en inglés para las cinco (`public/compartir/en/`, ampliando `tools/compartir.mjs`).

**La voz en inglés.** La misma persona: primera persona, frases hiladas, la necesidad antes que la función, límites dichos, cifras y no adjetivos. Lee antes `DESIGN.md` › Voz y `../Estudio/voz/guia-voz.md`. Se reescribe la idea en inglés, no se traduce palabra por palabra. Ortografía de Estados Unidos, contracciones, comillas “ ”, «or later» para las versiones de Android, `8.6 MB`, «November 28, 2026». Cosas propias de España (ITV, la AEMET, comunidades autónomas, mostrador de la tarjeta sanitaria) se explican en dos palabras. Nada de rayas largas, «not just X but Y», «seamless», «delve», «dive in», «unlock», «elevate», «powerful», «effortless», «passionate», ni «we». `tools/voz.mjs` gana su lista inglesa con sus ejemplos malos, y cada página se mira con las reglas de su idioma. Es también norma para `DESIGN.md` › Voz, en un apartado corto.

**Nombres.** Tiempo, Cuaderno, Dosier, Finanzas, Becario, Cristal y Consumo no se traducen, y la primera vez en su página y en el catálogo se dice qué significan (weather, notebook, dossier, finances, intern, glass, usage). «Investigación» sí pasa a «Research», porque es un método y no un nombre.

**Lo primero que tiene que saber quien lee en inglés**, dicho claro y sin disculparse: las aplicaciones están solo en español. En el catálogo, en una línea; en cada aplicación, junto al botón de descarga y en «Necesita»; y en la nota de las capturas («Screens are in Spanish»).

**Frases de partida.** En español las eligió Álvaro una a una. Se usan estas en inglés salvo que al verlas en su sitio haya una mejor, y quedan fijadas en test como las españolas:

- Portada: “I’ve spent my whole life tinkering with technology. Now I’m tinkering with AI.”
- Qué es: “I’ve always had a head full of ideas. Now AI helps me build them.” y en gris “*Trastear* is Spanish for tinkering, and Trastea Labs is my digital portfolio, where I show the apps and the way I work with this technology.”
- Menú: Apps · How they’re made · Blog · About.
- La sección: “The apps are the result.” / “Behind each one there’s research, a plan and a way of working that I keep refining.”
- Tiempo: “Today’s weather, simple on the outside and precise on the inside.”
- Cuaderno: “What matters about your baby, at their own pace and with room for the memories.”
- Dosier: “The papers that matter, linked to the things you own and always at hand.”
- Finanzas: “Your household finances in one place, on a small scale.”
- Todas las `idea` empiezan por “The idea is”.
- 404: “There’s nothing here.” / “I must have been tinkering and moved it.”

**Lo que cambia en español**, mínimo y nada más:
- «Sobre mí» › «En español»: se conserva su texto y se le añade que ahora la web también está en inglés. La inglesa cuenta lo mismo desde el otro lado (la web nació en español a propósito, y por qué).
- Privacidad, en los dos idiomas: que la portada mira el idioma que dice tu navegador para abrirse en el tuyo y no lo guarda, y que si cambias de idioma con el botón, tu navegador lo recuerda en tu aparato. La frase de «lo único que guarda tu navegador» y la de «se borra al cerrar la pestaña» dejan de ser exactas tal cual. Fecha al día.
- La entrada del blog es de noviembre y no se toca. En la inglesa, el inglés sale de la lista de lo que queda.

## Bloques

Construcción: Opus, esfuerzo medio. Una sesión.

1. **La base en dos idiomas** · normal · rutas, diccionarios, vistas compartidas y contenido heredado, con el español saliendo igual que antes. Antes de empezar se guarda el `dist/` de hoy para comparar.
2. **Sacar los textos de los esquemas y la interfaz** · rutinario · con el patrón ya hecho en uno de los esquemas en el bloque 1.
3. **Los textos en inglés** · normal · aplicaciones, «Cómo se hacen» con sus esquemas, blog, «Sobre mí», privacidad, 404 y los cambios mínimos en español. Lo escribe Opus: es lo que más se va a notar.
4. **Elegir idioma** · normal · el Worker con su regla, el botón, el aviso y el recuerdo de la elección.
5. **Buscadores y compartir** · normal · `hreflang`, mapa, RSS, datos estructurados e imágenes.
6. **Que no se quede viejo, y la voz inglesa** · normal · huellas, gemelas y reglas en el `check`.
7. **Documentación** · rutinario · `CLAUDE.md`, `DESIGN.md`, `docs/publicar.md` (ahora hay un Worker en `/`, qué hace y cómo se quita), `README.md` y `ESTADO.md`.

## Cómo se comprueba

- `check` en verde. Los tests que hoy recorren todas las páginas se revisan uno a uno: los que fijan textos españoles miran las españolas, y los generales (terceros, enlaces, menú, buscadores) miran las dos.
- Tests nuevos: la regla del idioma con cabeceras reales (`es-ES`, `en-GB,en;q=0.9`, `en-US,es;q=0.8`, `ca,es;q=0.9`, `fr-FR`, `de,en;q=0.5,es;q=0.3`, pesos desordenados, `*`, vacía, ausente, sin `Sec-Fetch-*`, `same-origin`); toda página tiene gemela y sus `hreflang` son recíprocos; en `/en/` no se cuela texto español ni enlaces a páginas españolas, salvo el cambio de idioma y los nombres; la huella detecta un cambio.
- El español de antes y el de después, comparados página a página: solo cambian lo previsto.
- Con `npx wrangler dev` sobre la compilada (la entrada `web-cloudflare` de `.claude/launch.json`): portada con navegador en inglés, en español y en francés; pulsar «ES» en `/en/` y quedarse en español, recargar y volver a entrar; sin bucles; la CSP llega en `/`; los dos 404.
- En el navegador, todas las páginas inglesas a 360, 768 y 1440 px: nada desborda (los textos de los SVG tienen sitio fijo, los nombres grandes no se parten, el menú con «How they’re made» cabe), el visor, los esquemas con «Repetir», el movimiento parado y sin JavaScript. Consola limpia.
- Una lectura del inglés con ojos frescos: un ayudante que recibe solo los textos ingleses, sin el español, y señala lo que suena a traducción, a anuncio o a máquina. Otro cotejo contra el español, para que no se haya inventado ni perdido ningún dato.
- Después de publicar, con `curl` contra https://trastealabs.com: las cabeceras de `/`, el 302 en inglés, que sin `Accept-Language` sale la española, y el mapa del sitio.

## Ayudas externas

Ninguna.

## Trampas

- Que el Worker falle deja la web sin portada. Va con su `try` y se prueba con `wrangler dev` antes de fusionar. El despliegue de Cloudflare usa `npx wrangler deploy` con `wrangler.jsonc`; el primer push con `main` se vigila hasta verlo publicado. Para volver atrás, quitar `main` y `run_worker_first`.
- `npm run preview` no pasa por el Worker ni por `_redirects`. La detección solo se ve con `wrangler dev`. `wrangler` no se añade a las dependencias.
- El `Referrer-Policy: no-referrer` impide usar la página anterior para saber de dónde viene alguien. Por eso se usa `Sec-Fetch-Site`.
- Sospecha sin comprobar: Astro puede sacar `src/pages/en/404.astro` como `/en/404/index.html`. Cloudflare necesita `/en/404.html`.
- La caché de contenido de Astro: al cambiar un esquema se cambia también `src/content.config.ts` (lo dice su comentario).
- El Cuaderno que enseña la web habla de salud. En inglés no se afirma nada que el español no diga.
- Repo público: nada privado, tampoco en el Worker ni en los tests.

## Del usuario

- Nada para construir. Después de la entrega, leer la web en inglés si quiere y decir qué no le suena a él.
