# 003 · Las páginas de «Lo que hay detrás» y el blog

Aprobado: 28-11-2026 · Uso semanal al empezar: 74 % (el de Fable, 92 %; por eso se construye en Opus)

## Qué se quiere y por qué
La web ya enseña las aplicaciones. Falta contar lo que hay detrás, que es la otra mitad de lo que Álvaro quiere enseñar. Hoy la portada tiene cuatro filas en «Lo que hay detrás» (Becario, Cristal, Consumo e Investigación) que llevan a un ancla de `/proyecto/` con una frase cada una. Tiene que haber **una página propia para cada una**, igual que cada aplicación tiene la suya.

Además se estrena el **blog**, y su primera entrada cuenta cómo se ha hecho esta web. Con palabras de Álvaro: «para ir alimentando lo que es el blog podríamos empezar documentando el desarrollo de esta página web». La idea es que el blog vaya creciendo con entradas así, una por cada cosa que se construye.

Quien visita tiene que poder, al terminar: pulsar cualquiera de las cuatro filas de la portada y leer una página entera sobre eso, y entrar en «Blog» desde el menú, ver la lista de entradas y leer la primera.

## Qué no entra
- Inglés, créditos, casos de estudio y vídeos de las aplicaciones.
- Comentarios, buscador, etiquetas o paginación en el blog. Con una entrada no hacen falta.
- Tocar la portada (salvo adónde llevan las cuatro filas), el catálogo, las páginas de aplicación o el visor de capturas.
- Cambiar textos ya aprobados: las frases de `detras` en `src/lib/sitio.ts`, los lemas, las «ideas» y lo que comprueba `tests/rediseno.test.mjs`.
- Nada servido desde terceros. Ni fuentes, ni vídeos incrustados, ni analíticas.

## Cómo se hace
**Cómo está hoy.** Astro sin framework. Las aplicaciones son una colección (`src/content.config.ts`, esquema en `src/content/esquema.mjs`, un `.md` por aplicación en `src/content/apps/`) y `src/pages/apps/[app].astro` las pinta. `src/lib/sitio.ts` tiene el menú (`secciones`) y las cuatro filas (`detras`, con `id`, `nombre`, `tipo` y `texto`). La portada enlaza cada fila a `/proyecto/#<id>` y `/proyecto/` las repite al final. El diseño está en `DESIGN.md` y los estilos comunes en `src/styles/global.css` (`.rotulo`, `.etiqueta`, `.prosa`, `.bloque`, `.fila`, `.texto-cabeza`, `.envoltura`, `data-entra` para las entradas). Todo se lee y se respeta: estas páginas tienen que parecer de la misma web, no una plantilla nueva.

**Las cuatro páginas.** Una colección nueva `detras` (un `.md` por página en `src/content/detras/`), con su esquema al lado del de aplicaciones, y una plantilla `src/pages/detras/[pieza].astro`. Direcciones: `/detras/becario/`, `/detras/cristal/`, `/detras/consumo/`, `/detras/investigacion/`. Los cuatro datos que hoy están en `sitio.ts` pasan a salir de la colección, para que no vivan en dos sitios, y sus frases no cambian ni una letra. Las filas de la portada y las de `/proyecto/` pasan a enlazar a la página nueva. La plantilla sigue la de aplicación: arriba, número, tipo, nombre grande y una entrada que empieza por «La idea es» (como las aplicaciones, a propósito); debajo, bloques con rótulo a la izquierda. Bloques orientativos: su historia, cómo funciona (pasos numerados), qué hace y qué no, en qué punto está y, si lo hay, dónde está el código. Al pie, las otras tres, como «Las otras aplicaciones». No hay una página índice `/detras/`: el índice es la sección de la portada.

**De dónde sale lo que se cuenta.** No se inventa nada: se lee y se resume.
- Becario: `../plugins/becario/` (README, `skills/`, `manual/`, `conocimiento/`). Es un plugin que conversa hasta tener clara la idea, escribe un plan, y con un solo «adelante» lanza la construcción, que se comprueba sola y deja una entrega.
- Cristal: `../plugins/DESIGN.md` y lo que el manual de Becario diga del lenguaje de diseño. Es el lenguaje que comparten las aplicaciones.
- Consumo: `../plugins/consumo/README.md`. Un panel con lo que cuesta cada proyecto.
- Investigación: `../Estudio/web/` (`propuesta.md`, `despiece.md`, `herramientas.md`, `fuentes.md`, `contenido.md`) y los planes de `docs/encargos/`. Es el método de mirar antes cómo lo han resuelto otros.
- Si de alguno no hay material para una página honesta, se hace más corta y se dice en la entrega. Mejor corta que rellena.

**El blog.** Colección `blog` (`src/content/blog/*.md`, con `titulo`, `fecha`, `resumen` y `borrador`), lista en `/blog/` y entrada en `/blog/<slug>/`. «Blog» entra en `secciones` (menú y pie). La lista son filas como las de la portada: fecha en la letra de etiquetas, título grande y resumen. La entrada es texto largo para leer, con `.prosa`, ancho de lectura cómodo y las imágenes que hagan falta dentro de la web. Un canal RSS en `/rss.xml` hecho a mano o con `@astrojs/rss` (no carga nada en el navegador), enlazado en el `<head>`.

**La primera entrada: cómo se ha hecho esta web.** Sale de `docs/encargos/001-primera-version/` y `002-rediseno/` (planes y entregas), `ESTADO.md`, `DESIGN.md`, el historial de git y `../Estudio/web/`. El hilo: por qué una web propia, la primera versión con el símbolo en 3D y por qué se quitó, el rediseño (fondo claro, letra fina, puntos, la carga con contador), las decisiones que no se negocian (nada de terceros, no recoger datos), cómo se trabajó (investigar referencias, probar en un fichero suelto antes de construir, un plan y una sesión que construye) y lo que no salió a la primera (ideas descartadas, la animación del visor de capturas que iba a tirones por el desenfoque del fondo). Entre 700 y 1.100 palabras. Imágenes: las capturas que ya hay en `docs/encargos/` convertidas a webp, miradas antes de usarlas.

**La voz, que es lo que más importa.** Todo texto visible sigue `DESIGN.md` y `../Estudio/voz/guia-voz.md` (su apartado 8 es el «sobre mí» aprobado y sirve de patrón). Primera persona, llano, sin vender. «Inteligencia artificial», nunca las siglas. Sin dos puntos en mitad de frase para anunciar lo que viene, sin rayas largas, sin tríos de adjetivos. «Aplicación», no «app». **No se nombra a Claude en las frases de portada**; dentro de estas páginas y del blog sí se puede decir con qué se trabaja, con naturalidad y sin repetirlo. Álvaro no es programador y no presume de ello ni lo subraya: lo que cuenta es hasta dónde llega con sus ideas y esta herramienta, y que el gusto y las decisiones son suyos. `../Estudio/voz/corpus.md` no se lee.

**Los textos son borradores.** Álvaro valida cada texto, así que todo lo nuevo sale publicado pero se lista en la entrega, página por página, para que lo repase.

## Bloques
Construcción: Opus, esfuerzo alto. Una sesión.

1. **Colección y plantilla de «Lo que hay detrás»** · normal · esquema, `[pieza].astro`, `sitio.ts` leyendo de la colección, enlaces de la portada y de `/proyecto/`.
2. **Los cuatro contenidos** · normal · leer las fuentes y escribir Becario, Cristal, Consumo e Investigación con la voz de la casa.
3. **El blog** · normal · colección, lista, plantilla de entrada, RSS, «Blog» en el menú y en el mapa del sitio si lo hay.
4. **La primera entrada** · normal · «cómo se ha hecho esta web», con sus imágenes.
5. **Tests y documentación** · rutinario · ampliar los tests existentes a las colecciones nuevas (patrón: los de `tests/` para aplicaciones), `ESTADO.md` y una línea en `CLAUDE.md` sobre dónde vive cada cosa.

## Cómo se comprueba
- `node tools/check.mjs` en verde, con su código de salida real.
- Tests nuevos: que las cuatro páginas y la entrada se generan, que los esquemas rechazan un fichero mal hecho, que los enlaces de la portada llevan a las páginas nuevas, que el RSS es válido, y que la voz y «nada de terceros» cubren también lo nuevo.
- En el navegador, sobre la compilada, a 1440 px y a 375 px: la portada (las cuatro filas llevan a su página), cada una de las cuatro páginas, `/blog/` y la entrada. Que nada se salga de ancho en móvil, que las entradas animadas se vean, que «Parar el movimiento» siga funcionando y que el menú enseñe «Blog».
- Lighthouse en móvil simulado en una página nueva y en la entrada. No bajar de lo que hay hoy.
- La revisión (`becario:revisor`) una vez al final.

## Ayudas externas
Modern Web Guidance para lo que sea HTML y CSS nuevo. Impeccable solo como auditoría final de una página, sin rediseñar.

## Trampas
- **La caché de contenido.** Al cambiar un esquema, Astro puede servir datos antiguos desde `node_modules/.astro/data-store.json` y la compilación falla aquí o en Cloudflare con «Cannot read properties of undefined». Ya pasó. Al tocar un esquema, cambia también `src/content.config.ts` y da valores por defecto en la página a los campos nuevos.
- **Cada push a `main` publica.** Se trabaja en una rama y se fusiona al final, con el `check` en verde. Después del push se comprueba que la publicación ha salido bien (`gh api repos/TrasteaLabs/trastealabs.com/commits/HEAD/check-runs`).
- **Repo público.** Ni rutas con nombre de usuario, ni correos personales, ni datos de casa. De la hija de Álvaro, ni nombre ni fecha. De BalooTV solo lo que citan sus `NOTICE.md`. Las imágenes se miran antes de guardarlas.
- **Los estilos de Astro tienen ámbito.** Una regla de página sobre algo de un componente necesita `:global(...)`.
- **El navegador integrado** pilla las animaciones a medias en las capturas. Se espera unos segundos o se mide con JavaScript. Para servir la compilada vale `python -m http.server` sobre `dist/`.
- **No alargar.** Si una página se queda sin material, se cierra corta. No se rellena con frases de folleto.

## Del usuario
- Nada antes de empezar.
- Después: leer los textos nuevos, que salen como borradores, y decir qué cambia.
