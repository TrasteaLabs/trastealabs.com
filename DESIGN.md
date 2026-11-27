# Diseño de trastealabs.com

Decidido por Álvaro en la entrevista de diseño y en la de voz, el 27-11-2026. Es una web de presentación. Según Cristal, el lenguaje de diseño de la casa, aquí la letra, el color y el dibujo son libres, pero la voz y la accesibilidad no.

## La idea

Una web cuidada, clara y con ambición, con una sola pieza en 3D, que es el símbolo del estudio. La referencia es lusion.co por su letra grande, su limpieza, cómo responde todo al ratón y cómo una ficha crece hasta ser la página siguiente. De ella no nos llevamos el desplazamiento secuestrado, el sonido ni las analíticas.

**No es una web de bajar y bajar.** La portada puede ser vistosa, pero cabe en dos o tres pantallas y tiene su menú. Lo importante está a un clic, no al final de un recorrido.

## Color

| Nombre | Hex | Uso |
|---|---|---|
| Cal | `#F4EEE2` | Fondo de la web |
| Tinta | `#1F2430` | Texto, fichas oscuras, botones |
| Olivo | `#7C8B4A` | Etiquetas y detalles. En texto, solo grande |
| Albero | `#E3A93C` | Acento. Nunca texto sobre claro |

Clara de base, con fichas oscuras o con el color de cada aplicación. Albero y olivo son los colores del estudio, no de las aplicaciones, y cada una conserva el suyo en su ficha. No hay modo oscuro en esta versión.

## Letra

**Manrope** (licencia OFL), la misma del logo, servida desde la propia web y recortada a latín. Titulares muy grandes en peso fino (300), con poco aire entre letras e interlineado apretado. Texto en 400. Botones y nombres en 500. Una mono libre para las etiquetas pequeñas en mayúsculas (Geist Mono o IBM Plex Mono, las dos OFL).

A Álvaro le gusta la letra «fina, elegante», de producto digital. Los titulares gordos le parecen estándar.

## Piezas

- **Cabecera** fija con el logo y un botón «Menú», que abre una capa con las secciones en letra grande.
- **Portada.** Titular grande, el símbolo «Giro» en 3D que sigue al ratón, las aplicaciones a la vista y una entrada al «sobre mí».
- **Cada aplicación tiene su página y su historia**, también las que aún no se pueden descargar. La tarjeta del catálogo es corta y lleva a la página.
- **Página de aplicación en dos mitades.** Una con el color de la aplicación y su captura, otra con el texto. Mientras una aplicación no tenga capturas, esa mitad la sostienen el color y el nombre en grande. Estructura de la página de cada app como en sindresorhus.com (qué es, capturas, descarga, qué hace y qué no), con nuestro aspecto.
- **Transición.** La imagen de una ficha crece hasta ser la cabecera de la página siguiente, con las transiciones de vista del navegador. Donde no existan, la página cambia de golpe.
- **Botones en píldora**, radios de 10 a 18 px, respuestas de 100 a 400 ms con una curva que arranca rápido y frena largo.

## El símbolo en 3D

Tres barras redondeadas, la misma pieza girando hasta que encaja. En 3D conserva los colores exactos del logo (tinta, olivo, albero). Se carga después del texto, se para cuando no se ve y tiene una imagen fija de repuesto.

## Accesibilidad (no se negocia)

- Con «reducir movimiento», nada se desplaza ni gira. El 3D queda en una imagen fija.
- Sin WebGL, sale el símbolo en SVG, bien colocado.
- Foco visible con teclado en todo lo que se pulsa. El menú se maneja con teclado y se cierra con Escape.
- Contraste AA en todos los textos.
- Lo que se mueva solo más de cinco segundos lleva pausa.
- La web se lee y se usa sin JavaScript, salvo el 3D.

## Lo que no hacemos

- Sonido.
- Analíticas, cookies, fuentes o librerías servidas desde fuera.
- Desplazamiento suave o secuestrado, secciones que se quedan clavadas al bajar.
- Tríos de ventajas con icono, fotos de banco, degradados morados y demás aspecto de plantilla.
- Sombras, contornos o degradados sobre el logo.

## Voz

Habla Álvaro en primera persona del singular y de tú a quien lee. El estudio es una persona.

- Se empieza por la necesidad real de la que nació cada aplicación, con un ejemplo de casa.
- Cifras y hechos en vez de adjetivos. Se dice lo que la aplicación no hace y lo que está a medias.
- Frases de largo medio unidas con «porque», «pero», «así que».
- Se escribe **«inteligencia artificial»**, no las siglas.
- Se cuenta claro el reparto: el código lo escriben modelos de inteligencia artificial, sobre todo Claude. La investigación, el diseño y el gusto son de Álvaro.
- Humor en guiños sueltos, tirando de «trastear».
- «Aplicación» antes que «app» en texto corrido. «Con mucha dedicación», nunca «hecho con cariño».

Lo que delata a un texto hecho por una máquina, y no se publica:

- Dos puntos en mitad de frase para anunciar lo que viene. Solo para abrir una lista o una cita.
- Tríos de adjetivos o de ventajas. «No es solo X, es Y».
- Rayas largas para incisos.
- «Cabe destacar», «en definitiva», «sin duda», «descubre», «sumérgete», «siguiente nivel».
- Emojis como viñetas, negritas por todas partes, párrafos todos iguales.

## Excepciones aceptadas

Ninguna todavía.
