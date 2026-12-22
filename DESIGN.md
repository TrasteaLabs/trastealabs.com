# Diseño de trastealabs.com

Decidido por Álvaro. La voz y la accesibilidad vienen de las entrevistas del 27-11-2026. El aspecto es el del rediseño del 28-11-2026, que aprobó sobre una prueba de portada (`docs/encargos/002-rediseno/prueba.html`). Es una web de presentación. Según Cristal, el lenguaje de diseño de la casa, aquí la letra, el color y el dibujo son libres, pero la voz y la accesibilidad no.

## La idea

El portfolio digital de Álvaro. Enseña las aplicaciones y también lo que hay detrás (Becario, Cristal, Consumo y la investigación). Con sus palabras, «las aplicaciones son el resultado».

Una web clara y limpia, de fondo blanco roto, con algo vivo detrás hecho de puntitos y con movimiento. Las referencias son lusion.co y vandanar.design, por su limpieza, su letra fina y cómo responde todo. No se copia a ninguna.

**La portada es una página larga** que va enseñando cosas al bajar. El desplazamiento es siempre el normal del navegador. No se secuestra ni se dejan secciones clavadas (Álvaro probó las aplicaciones fijadas y las rechazó).

**Si hay duda entre un efecto y la lectura, gana la lectura.** Álvaro rechazó dos pruebas más vistosas porque no se leían («un portfolio se tiene que entender»).

## Color

| Nombre | Hex | Uso |
|---|---|---|
| Papel | `#ebebe7` | Fondo de la web |
| Tinta | `#15171c` | Texto, puntos, la capa del menú |
| Gris | `#666763` | Texto secundario y etiquetas. Pasa AA sobre papel |
| Olivo | `#7a8a48` | Solo detalle (el menú, el punto de «publicada») |
| Albero | `#e0a83a` | Solo detalle. Nunca texto sobre claro |

No hay fondo «Cal» ni fichas de color. El color propio de cada aplicación ya no tiñe su página. El logo de la cabecera sale del kit del estudio con sus colores, sin retocar. No hay modo oscuro.

## Letra

**Manrope** (licencia OFL), la misma del logo, servida desde la propia web. Lo grande va fino, en 200 y 300, y lo que se lee de seguido en 400, porque en 300 costaba leerlo (lo aprobó Álvaro el 06-12-2026). Los nombres de las aplicaciones van grandes y finos (200). El texto grande de la portada va en 300, con la segunda mitad en gris. No hay titular gigante en la portada.

**Geist Mono** (OFL) para las etiquetas pequeñas, en mayúsculas y con aire entre letras.

El texto corrido tiene cuatro tamaños y no más (encargo 005): la entrada de la cabecera de cada página, el texto de lectura, el secundario de las filas y las notas, y la etiqueta. Todos los párrafos de un mismo bloque van iguales. Un nombre nunca se parte por dentro de la palabra: si no cabe, se hace más pequeño.

## Los puntos

Son el motivo de la web. Un lienzo fijo detrás de todo, con miles de puntos de tinta.

- **Entrada**, solo en la portada y solo la primera vez de cada visita. No hay contador ni pantalla de carga (Álvaro los quitó el 03-12-2026). Todos los puntos salen de un punto en el centro, se abren girando en un remolino y van cayendo a su sitio por turnos, primero las tres barras y después el nombre de izquierda a derecha, hasta formar el logo. Dura unos tres segundos y no bloquea la página. Las demás veces el logo se forma despacio desde los puntos sueltos.
- **Portada.** El símbolo y el nombre «trastea labs» dibujados con puntos. Se apartan del puntero. Al bajar, el logo se disuelve rápido y solo queda un 5 % de puntos, muy tenues, flotando de fondo.
- **El texto se lee siempre sobre fondo liso.** Los puntos no pasan por encima con fuerza, no estallan al pulsar y nunca compiten con lo que se lee.
- En las páginas interiores solo queda el resto tenue de puntos.

## Piezas

- **Cabecera** sin fondo, con el logo a la izquierda y el botón del menú a la derecha. El logo se retira al bajar para no pisar el texto.
- **Cambio de idioma.** «EN» o «ES» junto al menú, en letra de etiqueta y sin caja. Se retira al bajar igual que el logo. También está, con la palabra entera, en el menú y en el pie. Lleva a la misma página en el otro idioma y la web recuerda la elección.
- **Aviso de idioma.** Una línea pequeña con su cierre, en la cabecera, para quien tiene el navegador en el otro idioma. No mueve ni tapa nada, y nunca cambia de página sola.
- **Botón del menú**, en píldora clara, con tres puntitos que hacen una ola. Al pasar el ratón giran y cogen los colores del logo. En el móvil y la tablet se retira al bajar, para no pisar el texto, y vuelve en cuanto se sube un poco. Abre una capa con las secciones en letra grande, cuatro entradas numeradas del 01 al 04 (Aplicaciones, Cómo se hacen, Blog y Sobre mí). No hay «Inicio»: el logo lleva a la portada.
- **«Qué es Trastea Labs».** Texto grande que entra por líneas, con la segunda mitad en gris, y dos cifras debajo.
- **Aplicaciones en la portada.** Una por pantalla. Texto a un lado y captura al otro, alternando. La captura va en un marco de móvil, entra subiendo y se mueve un poco más despacio que la página. Mientras una aplicación no tenga captura, el marco lleva su nombre.
- **«Cómo se hacen».** Una frase y cuatro filas que se subrayan y se desplazan al pasar por encima.
- **Página de aplicación**, clara. El nombre grande y fino, la idea arriba, la captura en el mismo marco de la portada y debajo lo que hace, lo que no hace, en qué punto está y cómo se instala.
- **Galería de capturas.** En filas de cuatro o de tres, sin que quede ninguna suelta, con el pie debajo del móvil.
- **Imagen al compartir.** Una del estudio y una por aplicación, con su nombre, su lema y dos pantallas.
- **Transición.** El marco de la captura crece desde la portada o el catálogo hasta la página de la aplicación, con las transiciones de vista del navegador. Donde no existan, la página cambia de golpe.
- **Botones en píldora.** Curvas que arrancan rápido y frenan largo. Las entradas al llegar duran alrededor de un segundo.

## Accesibilidad (no se negocia)

- Con «reducir movimiento» no hay contador ni puntos moviéndose, y nada entra ni se desplaza. El logo sale fijo, en SVG.
- El lienzo es decorativo. El nombre y el símbolo existen siempre como HTML y SVG reales.
- La web se lee y se usa sin JavaScript. Sin él, el logo sale en SVG y todo el texto está a la vista.
- Foco visible con teclado en todo lo que se pulsa. El menú se maneja con teclado y se cierra con Escape.
- Contraste AA en todos los textos, también en el gris.
- Lo que se mueve solo más de cinco segundos lleva pausa. Hay un botón para parar el movimiento en el menú y en el pie.

## Rendimiento

- La densidad de píxeles del lienzo se limita a 2.
- El dibujo se para cuando la pestaña no se ve.
- Pasada la portada, solo se mueven los pocos puntos que quedan.
- Si un móvil modesto va a tirones, se bajan los puntos antes que quitar el efecto.

## Lo que no hacemos

- Sonido.
- Analíticas, cookies, fuentes o librerías servidas desde fuera.
- Desplazamiento suave o secuestrado, secciones que se quedan clavadas al bajar.
- 3D. El símbolo en 3D de la primera versión se quitó entero.
- Tríos de ventajas con icono, fotos de banco, degradados morados y demás aspecto de plantilla.
- Sombras, contornos o degradados sobre el logo.
- Nombrar a Claude en la portada. En «Sobre mí», que incluye «El proyecto» como segunda mitad, sí puede salir.

## Voz

Habla Álvaro en primera persona del singular y de tú a quien lee. El estudio es una persona.

- Se empieza por la necesidad real de la que nació cada aplicación, con un ejemplo de casa.
- Cifras y hechos en vez de adjetivos. Se dice lo que la aplicación no hace y lo que está a medias.
- Frases de largo medio unidas con «porque», «pero», «así que».
- Se escribe **«inteligencia artificial»**, no las siglas.
- Se cuenta claro el reparto: el código lo escriben modelos de inteligencia artificial, sobre todo Claude. La investigación, el diseño y el gusto son de Álvaro.
- Humor en guiños sueltos, tirando de «trastear».
- «Aplicación» antes que «app» en texto corrido. «Con mucha dedicación», nunca «hecho con cariño».
- Los textos de la portada y el `lema` y la `idea` de cada aplicación los eligió Álvaro uno a uno. No se reescriben. Todas las `idea` empiezan por «La idea es», a propósito.

Lo que delata a un texto hecho por una máquina, y no se publica:

- Dos puntos en mitad de frase para anunciar lo que viene. Solo para abrir una lista o una cita.
- Tríos de adjetivos o de ventajas. «No es solo X, es Y».
- Rayas largas para incisos.
- «Cabe destacar», «en definitiva», «sin duda», «descubre», «sumérgete», «siguiente nivel».
- Emojis como viñetas, negritas por todas partes, párrafos todos iguales.

### En inglés

La misma persona contando lo mismo, no una traducción literal.

- Primera persona, contracciones y ortografía de Estados Unidos. Comillas “ ” y ’. «Android 12 or later», «8.6 MB», «November 28, 2026».
- «AI» sí se escribe con siglas, y «app» es la palabra normal.
- Los nombres no se traducen y cada página dice qué significan. Solo «Investigación» pasa a «Research».
- Lo que solo se entiende en España se explica en pocas palabras. Donde se habla de descargar se dice que las aplicaciones están en español.
- No se publica «we», rayas largas, «not just X but Y», «seamless», «delve», «dive in», «unlock», «elevate», «powerful», «effortless» ni «passionate». La lista entera, en `tools/voz.mjs`.

## Excepciones aceptadas

Ninguna todavía.
