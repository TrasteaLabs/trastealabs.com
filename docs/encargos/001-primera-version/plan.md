# 001 · Primera versión de la web

Aprobado: 27-11-2026 · Uso semanal al empezar: 62 %

## Qué se quiere y por qué
Trastea Labs ya tiene nombre, logo, dominio y una aplicación pública, Tiempo, pero no tiene web. Hoy la única forma de bajarse Tiempo es encontrar su repo en GitHub. Álvaro quiere una web que enseñe sus aplicaciones, cuente la historia de cada una y quién hay detrás, y la quiere «lo más sofisticada posible», con lusion.co como referencia.

Cuando esto esté hecho, quien entre en trastealabs.com tiene que poder hacer cuatro cosas. Ver de un vistazo qué es el estudio, con una portada vistosa donde el símbolo «Giro» está en 3D y responde al ratón. Ver las aplicaciones y entrar en la página de cada una a leer por qué nació y en qué punto está, y en la de Tiempo, descargarla. Leer el «sobre mí», donde Álvaro cuenta de dónde viene esto. Y leer «El proyecto», con los principios de todo esto dichos en claro.

Todo lo que Álvaro decidió sobre el aspecto y la voz está en `DESIGN.md`. Lo que quiere contar está ordenado en `../Estudio/web/contenido.md`. Lo que más le importa, con sus palabras: letra «fina, elegante»; que no sea de «las típicas webs estas que son todo el rato scrollear hacia abajo»; que tenga «su menú también»; que cada proyecto «tenga su página y su historia»; y ser «totalmente transparente» con que no es programador y con que el código lo escribe la inteligencia artificial.

## Qué no entra
Va en el encargo siguiente:
- Capturas de Cuaderno, PersonalOS y Finanzas, que se sacarán con datos de prueba. En esta versión sus páginas van sin pantallas.
- La página de créditos, con cada enlace y licencia comprobados.
- La página del método (Becario y Cristal), los casos de estudio y el blog.

No entra en ninguno de los dos:
- Inglés. La estructura queda preparada para añadirlo, pero solo se escribe en español.
- Donaciones o botón de apoyo.
- Sonido, analíticas, modo oscuro, formularios, foto de Álvaro.
- Tocar el logo o sus colores.

## Cómo se hace

### Punto de partida
La carpeta está preparada para Becario (`CLAUDE.md`, `DESIGN.md`, `ESTADO.md`, `tools/check.mjs`) y no tiene todavía ni una línea de la web. El repo es público desde el primer commit, en `github.com/TrasteaLabs/trastealabs.com`. Todo el material del estudio está fuera de este repo, en las rutas que da `CLAUDE.local.md`. Hay que leer, antes de escribir nada:

- `DESIGN.md` de este repo, entero.
- `../Estudio/web/contenido.md`, entero. Es la entrevista de contenido: lo que Álvaro quiere contar, cómo se dice cada cosa delicada, las tres tarjetas aprobadas y la historia de cada aplicación con sus palabras.
- `../Estudio/web/como-construirla.md`, entero. Trae la tecnología elegida con sus fuentes, lo que enseñó la prueba del símbolo en 3D, el presupuesto de peso y cómo se mide.
- `../Estudio/web/entrevista-diseno.md` y `../Estudio/web/propuesta.md`.
- `../Estudio/voz/guia-voz.md`. El apartado 8 trae el «sobre mí» aprobado por Álvaro y el 5 el párrafo de Tiempo.
- `../Estudio/logo/final/normas.md`.

### Tecnología
Astro, estático, sin motor de JavaScript en las páginas salvo donde haga falta (el 3D y el menú). Publicado en Cloudflare con Workers y ficheros estáticos, desde este repo, en cada push a `main`. three.js para el símbolo. Transiciones de vista del navegador para pasar de la tarjeta a la página. Animaciones en CSS. La alternativa descartada es Next.js o parecidos, que cargan su motor en todas las páginas y están pensados para aplicaciones.

Astro, three.js y Cloudflare cambian deprisa. Antes de usar una API de memoria se mira su documentación actual, y lo de HTML y CSS se consulta con Modern Web Guidance.

### Lo que se trae del estudio
- El logo y los iconos, copiados de `../Estudio/logo/final/` (`svg/` y `web/`). No se redibujan.
- Manrope, de `../Estudio/logo/fuentes/manrope/`, recortada a latín y pasada a `woff2`, con su `OFL.txt` al lado. La mono de las etiquetas, igual.
- La prueba del símbolo en 3D, de `../Estudio/tmp/prueba-3d/` (`main.js`), como punto de partida. Es desechable y tiene cuatro fallos conocidos, que están en `como-construirla.md`.
- `../Estudio/tools/despiece/` se usa desde donde está para medir. No se copia.

### Páginas
1. **Portada** (`/`). Titular grande en Manrope fina y el símbolo en 3D. Al entrar, las tres barras llegan girando hasta que encajan, una sola vez, que es la idea del logo. Después siguen al ratón con suavidad. Lleva el experimento dicho en una frase y la promesa de privacidad. Debajo, las cuatro aplicaciones y una entrada corta al «sobre mí». Cabe en dos o tres pantallas. Sin secciones clavadas ni desplazamiento propio.
2. **Aplicaciones** (`/apps/`). El catálogo. A Álvaro el listado de Sindre Sorhus le pareció feo, así que aquí son fichas grandes en dos mitades, no una rejilla de iconos. Cada tarjeta lleva su texto corto y lleva a su página.
3. **Una página por aplicación** (`/apps/tiempo/`, `/apps/cuaderno/`, `/apps/personalos/`, `/apps/finanzas/`). Media página con el color de la aplicación, media con el texto. La tarjeta crece hasta ser la cabecera de la página.
   - **Tiempo**, que está publicada. Por orden: qué es en una frase, su historia, capturas, botón de descarga, qué hace y qué no hace, datos (versión, tamaño, Android mínimo, licencia), cómo se instala, de dónde salen sus datos y enlace al código.
   - **Las otras tres**, «en camino». Su historia, qué hace hoy, qué le falta y en qué punto está. Sin botón de descarga y, en esta versión, sin capturas: en su lugar, el color y el nombre en grande. La plantilla deja hueco para añadir capturas y descarga sin rehacer la página.
4. **Sobre mí** (`/sobre-mi/`). El texto aprobado y, a continuación, lo que salió en la entrevista de contenido: que esto arrancó en verano, que lleva meses de trabajo y sesiones largas compaginadas con su vida, que está hecho en casa por una sola persona, y su trabajo. El contacto (`hola@trastealabs.com` y GitHub). Sin foto.
5. **El proyecto** (`/proyecto/`). Los principios, en prosa y no como rejilla de ventajas con iconos. Todo se va abriendo. No se recoge ningún dato y no hay que registrarse. No se busca ganar dinero, y lo de las donaciones dicho claro. En castellano, porque casi todo lo que hay sobre esto está en inglés. «Yo no he inventado nada», con una frase que anuncie la página de créditos que vendrá. Seguirá cuidando las aplicaciones porque las usa él, y tendrán cosas por pulir. Y cómo participar, que hoy es el correo y los avisos de GitHub.
6. **Privacidad** (`/privacidad/`). Corta y honesta. La web no pone cookies ni scripts de terceros. Cloudflare, que la sirve, cuenta las visitas en total sin identificar a nadie.
7. **Página que no existe.** Con el guiño aprobado, «Aquí no hay nada. Habré estado trasteando y la he movido de sitio».

Cabecera fija con el logo y el botón «Menú», que abre una capa con las secciones en letra grande. Pie con el correo, GitHub, «Álvaro García · Córdoba» y el enlace a privacidad.

### Datos de las aplicaciones
Una colección de contenido de Astro, un fichero por aplicación, con campos fijos (nombre, tarjeta, estado «publicada» o «en camino», color, capturas, enlace de descarga, enlace al código) y la historia como cuerpo del fichero. Así publicar una aplicación más adelante es cambiar su estado y añadirle capturas y descarga.

- **Tiempo.** Lo que hace y lo que no sale de `../WeatherApp/README.md` y `../WeatherApp/PRIVACY.md`, su color de `../WeatherApp/DESIGN.md` y sus capturas de `../WeatherApp/docs/capturas/`. La descarga apunta a `https://github.com/TrasteaLabs/tiempo/releases/latest`. La versión y el tamaño se leen de la API de GitHub al compilar, nunca desde el navegador de quien visita, y si la API falla la web compila igual sin esos dos datos. En su página se nombran sus fuentes de datos como ya hace la propia aplicación (Open-Meteo con su licencia y enlace, AEMET, Copernicus, GeoNames y el mapa de la Luna de la NASA); la lista está en `../Estudio/web/creditos-borrador.md`.
- **Cuaderno, PersonalOS y Finanzas.** La tarjeta de cada una está aprobada y va tal cual. La historia se escribe con lo que Álvaro contó (apartado «La historia de cada aplicación» de `contenido.md`) y con lo que diga el `CLAUDE.md` o el README de cada proyecto sobre qué hace hoy. El color sale del `DESIGN.md` de cada proyecto. De esos proyectos no se copia ningún dato de casa.

### Textos
Los escribe la construcción siguiendo el apartado «Voz» de `DESIGN.md` y la guía de voz.

- **Aprobados, van tal cual:** el «sobre mí» (guía de voz, apartado 8, versión 2), el texto de la página que no existe, el párrafo de Tiempo (guía de voz, apartado 5) y las tres tarjetas de `contenido.md`.
- **Todo lo demás es borrador.** Álvaro lo corrige sobre la web ya funcionando.

Lo delicado se dice como Álvaro pidió, y está escrito en el apartado «Cómo se dice cada cosa delicada» de `contenido.md`. En corto:
- «Todo es público» todavía no es verdad. Se cuenta que las aplicaciones las hizo primero para él, que ha decidido abrirlas del todo y que van saliendo. Se marca lo que ya está abierto.
- «Sin cuentas» quiere decir que no hay que registrarse. La copia en el Drive de cada uno, donde la haya, es opcional. En Tiempo se dice lo que cuenta su `PRIVACY.md`: solo sale la ubicación, redondeada, hacia el servicio de la previsión.
- La comunidad y Reddit aún no existen. Se invita a escribir, no se anuncia una comunidad.
- Su trabajo sale: casi seis años de consultor financiero en una multinacional. Se cuenta como que intenta aplicar esa experiencia a su manera de entender estas herramientas, no como que organiza a la inteligencia artificial como un equipo.
- Su hija sale como el origen de Cuaderno. Ni su nombre ni la fecha en que nació.
- PersonalOS está aparcada y se dice.

En la página de Tiempo se dice sin rodeos que al instalarla Android avisa de que no conoce la aplicación, porque no viene de la tienda, y qué hay que pulsar.

### Licencia
`LICENSE` con MIT para el código. Un `AVISO.md` corto que diga que el nombre, el logo y los textos de Trastea Labs no entran en esa licencia. Es una propuesta de la casa y Álvaro puede cambiarla.

### Publicación
El repo lleva la configuración de Cloudflare (`wrangler.jsonc` con los ficheros estáticos de `dist/`). Conectar Cloudflare con el repo y poner el dominio es un paso de Álvaro, que se hace después de la entrega con los pasos de `docs/publicar.md`. Hasta entonces la web se comprueba en local, con la versión compilada.

## Bloques
Construcción: Opus, esfuerzo medio. Una sesión.

1. **Cimientos** · normal · proyecto Astro, colores y letra de `DESIGN.md` como variables, Manrope y la mono servidas desde la web, plantilla común con cabecera, menú y pie, iconos del kit, `LICENSE`, configuración de Cloudflare y `.claude/launch.json` para verla en el navegador. El `check` se completa con la compilación, los tests y un repaso de enlaces internos sobre `dist/`. `CLAUDE.md` se queda con los comandos reales.
2. **Portada con el símbolo en 3D** · normal · la portada entera, con el símbolo extruido, sus colores exactos, la entrada girando, el seguimiento del ratón, la pausa cuando no se ve, la imagen fija con «reducir movimiento» y el SVG si no hay WebGL.
3. **Catálogo y página de Tiempo** · normal · la colección de contenido, el catálogo, la plantilla de página en dos mitades con sus dos estados, la página de Tiempo completa con su descarga y la transición de la tarjeta a la página.
4. **Las tres historias** · normal · las páginas de Cuaderno, PersonalOS y Finanzas, con su historia escrita en la voz de Álvaro.
5. **Sobre mí, El proyecto, privacidad y página que no existe** · normal · las cuatro páginas con sus textos.
6. **Medida y pulido** · normal · medir cada página como se midieron las referencias, corregir lo que no llegue al presupuesto, pasar la auditoría de Impeccable y la segunda lectura de los textos.
7. **Papeles** · rutinario · `README.md` con la voz de la casa, `docs/publicar.md` con los pasos de Cloudflare uno a uno y con enlaces, y `ESTADO.md`.

## Cómo se comprueba
- `check` en verde, con el código de salida real.
- Tests nuevos. Que cada aplicación de la colección tenga sus campos y que una «en camino» no enseñe botón de descarga. Que la web compile sin red hacia GitHub. Que ningún fichero de `dist/` pida nada a otro dominio. Que el test de voz cace lo que promete, con un texto malo de ejemplo.
- En el navegador, sobre la versión compilada, a 1440 px y a 390 px:
  - Portada. El símbolo entra, encaja y sigue al ratón. En móvil no se corta. Los colores son los del logo, comparados con el SVG al lado.
  - Menú. Se abre, se recorre con teclado y se cierra con Escape.
  - De cada tarjeta a su página, la tarjeta crece. En la de Tiempo, el botón de descarga lleva a la última versión. En las otras tres no hay botón de descarga.
  - Con «reducir movimiento», nada gira ni se desplaza. Sin WebGL, sale el SVG en su sitio. Sin JavaScript, se lee todo.
- Medido con `../Estudio/tools/despiece` y con Lighthouse en móvil simulado. Presupuesto: primera vista por debajo de 100 KB de HTML y CSS, la escena por debajo de 200 KB comprimida y cargada después del texto, la portada entera entre 1 y 2 MB como mucho, mayor contenido pintado en 2,5 s o menos y saltos de diseño por debajo de 0,1. Las cifras van a la entrega tal como salgan.
- Una segunda lectura de todos los textos visibles por un subagente que reciba solo los textos, el apartado «Voz» de `DESIGN.md` y el apartado «Cómo se dice cada cosa delicada» de `contenido.md`, para cazar tics y promesas de más.
- El 3D en un Android real no se puede comprobar aquí. Va en la entrega como pendiente de Álvaro.

## Ayudas externas
- Modern Web Guidance, en todo lo que sea HTML, CSS y JavaScript de cliente (transiciones de vista, fuentes, rendimiento, accesibilidad del menú).
- Impeccable, `audit` sobre cada página antes de la revisión. Obedece a `DESIGN.md`. Si su lanzador falla en Windows, se sigue sin él y se dice en la entrega.

## Trampas
- **El repo es público desde ya.** Nada privado en ningún commit. Ni rutas con el nombre de usuario del PC, ni correos personales, ni datos de casa. De Álvaro y su familia solo sale lo que este plan dice que sale. Las capturas de Tiempo se miran una a una antes de copiarlas. Los commits salen como `Trastea Labs <hola@trastealabs.com>`.
- **No prometer de más.** Cada frase sobre privacidad, apertura o comunidad tiene que ser verdad hoy. Ante la duda, se cuenta lo que hay y lo que está por venir se dice como intención.
- **Las tres historias son lo más personal de la web.** Se escriben con las palabras de Álvaro, sin adornarlas y sin inventar funciones. Lo que una aplicación no hace todavía, se dice.
- **Lo que enseñó la prueba 3D.** El mapeo de tonos lava el olivo y el albero, así que hay que ajustar la gestión de color hasta que salgan los del logo. En móvil el símbolo se cortaba, y la cámara tiene que ajustarse a la forma de su caja. El arranque bloqueaba más de un segundo, por eso la escena se carga después de que se vea el texto. La imagen de repuesto salía mal colocada.
- **Que no acabe siendo una web de bajar.** Si la portada pide una cuarta pantalla, sobra algo. Las páginas de historia sí pueden ser largas, porque son para leer.
- **Que no salga con aspecto de plantilla.** Titulares finos y grandes, mucho aire, una sola idea por pantalla. Lo «estándar» fue justo lo que Álvaro rechazó en la primera hoja de letras.
- **Páginas sin capturas que no parezcan vacías.** El color de la aplicación, el nombre en grande y la letra tienen que sostener la mitad visual hasta que lleguen las pantallas.
- **Las transiciones de vista no existen en todos los navegadores.** Donde falten, la página cambia de golpe y no se rompe nada. Van dentro de `prefers-reduced-motion: no-preference`.
- **Ni una petición a terceros desde el navegador.** three.js y las fuentes se empaquetan y se sirven desde la web. El `check` lo vigila en `src/` y `public/`, y el test nuevo en `dist/`.
- **La voz.** Lo que más le chirría a Álvaro son los dos puntos en mitad de frase para anunciar lo que viene. Tampoco las siglas de inteligencia artificial, que el `check` ya caza en páginas y contenido.
- **Windows.** Leer `lecciones/windows.md` y `lecciones/web.md` del plugin antes de empezar. Un script escrito desde la terminal puede perder barras invertidas por el camino.
- **No copiar de Lusion.** Se aprende la técnica. Ni su código, ni sus imágenes, ni sus sombreadores.

## Del usuario
- Nada antes de empezar.
- Después de la entrega: conectar Cloudflare con el repo y poner el dominio, siguiendo `docs/publicar.md`. Abrir la web en su móvil y decir si el 3D va fluido. Corregir sobre la web los textos que no le suenen.
