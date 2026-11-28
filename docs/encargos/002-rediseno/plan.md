# 002 · Rediseño de la web

Aprobado: 28-11-2026 · Uso semanal al empezar: 69 % (Fable 83 %)

## Qué se quiere y por qué

La primera versión está publicada, pero a Álvaro no le gusta. El fondo crema le parece «demasiado de inteligencia artificial», el titular enorme y las tarjetas le sobran y la siente «ultra estática». Lo que quiere es una web clara y limpia, de fondo blanco roto, con algo vivo detrás hecho de puntitos y con mucho más movimiento, en la línea de lusion.co y vandanar.design, sin copiar a ninguna.

Después de varias pruebas dio por buena una portada, que está en `docs/encargos/002-rediseno/prueba.html`. Esa prueba es la referencia de aspecto, de movimiento y de textos. Este encargo la convierte en la portada de verdad y lleva el mismo aspecto al resto de páginas, para que la web no quede mitad nueva y mitad vieja.

La web cambia también de enfoque. Ya no es solo un catálogo de aplicaciones. Es el portfolio digital de Álvaro, y enseña las aplicaciones y también lo que hay detrás (Becario, Cristal, Consumo y la investigación). Con sus palabras, «las aplicaciones son el resultado».

## Qué no entra

- Páginas propias para Becario, Cristal, Consumo e Investigación. De momento las cuatro filas llevan a `/proyecto/`.
- Casos de estudio, blog e inglés.
- Capturas de las aplicaciones que aún no tienen. Siguen con el hueco y su nombre.
- Sonido, analíticas y cualquier cosa servida desde fuera.
- El símbolo en 3D. Se quita entero, con su librería. Los puntos ocupan su sitio.

## Cómo se hace

### Cómo está hoy

Astro, sin framework de interfaz. Portada en `src/pages/index.astro`, catálogo en `src/pages/apps/index.astro`, página de aplicación en `src/pages/apps/[app].astro`, y `sobre-mi`, `proyecto`, `privacidad` y `404`. Cabecera con menú en capa en `src/components/Cabecera.astro`, pie en `src/components/Pie.astro`, el 3D en `src/components/Giro.astro` y `src/scripts/giro.ts`. Estilos comunes en `src/styles/global.css`. Las aplicaciones son una colección (`src/content/apps/*.md`, esquema en `src/content/esquema.mjs`). El `check` es `node tools/check.mjs`, que compila y pasa los tests de `tests/` sobre `dist/`.

### La prueba aprobada

`docs/encargos/002-rediseno/prueba.html` es un solo fichero con todo dentro (estilos y código). Las marcas `{{MANROPE}}`, `{{MONO}}` y `{{TIEMPO}}` son huecos que un script rellenaba con las fuentes y la captura, así que el fichero no se abre tal cual. Para verlo, sustituirlas por las rutas de `public/` o leer el código. Trae restos de un «modo B» que se descartó (`pintaB`, `elegir`, `.sel`), que no se llevan a la web.

Lo que tiene, y que hay que conservar con el mismo comportamiento:

- **Carga.** Un contador grande de 0 a 100 abajo a la izquierda, con la palabra «Trasteando» y una línea que avanza. Mientras tanto los puntos flotan sueltos. Al llegar a 100, el número sube y desaparece, y los puntos van a formar el logo. Se probó que el 100 se deshiciera en puntos y se uniera al logo, y Álvaro lo rechazó. Se queda como en la prueba.
- **Portada.** El símbolo y el nombre «trastea labs» dibujados con miles de puntos en un lienzo (`pintaA`). Los puntos se apartan del puntero. Al bajar, el logo se disuelve rápido y solo queda un 5 % de puntos, muy tenues, flotando de fondo. La entrada es suave, sin tirones.
- **«Qué es Trastea Labs».** Texto grande que entra por líneas (`lineas`), con la segunda mitad en gris, y dos cifras debajo.
- **Aplicaciones.** Una por pantalla, con desplazamiento normal. Texto a un lado y captura al otro, alternando. La captura entra subiendo y se mueve un poco más despacio que la página.
- **«Lo que hay detrás».** Una frase y cuatro filas que se subrayan y se desplazan al pasar por encima.
- **Menú.** Botón en píldora con tres puntitos que hacen una ola, y que al pasar el ratón giran y cogen los colores del logo.

### Decisiones nuevas de diseño (sustituyen a las de `DESIGN.md`)

`DESIGN.md` se reescribe en el primer bloque con esto, que Álvaro ha aprobado sobre la prueba. Lo que no se nombra aquí (voz, accesibilidad, lo que no hacemos) sigue igual.

- **Color.** Papel `#ebebe7` de fondo, tinta `#15171c`, un gris para lo secundario, olivo `#7a8a48` y albero `#e0a83a` solo como detalle (el logo de la cabecera, el menú, el punto de «publicada»). Se acaba el fondo «Cal». El color propio de cada aplicación deja de teñir media página.
- **Letra.** Manrope en pesos 200 y 300 para casi todo, Geist Mono para las etiquetas pequeñas en mayúsculas. Nada de titular gigante en la portada. Los nombres de las aplicaciones sí van grandes y finos.
- **La portada es una página larga** que va enseñando cosas al bajar. Esto cambia la regla de «no es una web de bajar y bajar». Lo que sigue prohibido es secuestrar el desplazamiento y dejar secciones clavadas. Álvaro probó las aplicaciones fijadas y las rechazó.
- **Los puntos** son el motivo de la web. La regla es que el texto se lee siempre sobre fondo liso. Los puntos no pasan por encima con fuerza, no reaccionan al pulsar y nunca compiten con lo que se lee. Álvaro rechazó dos pruebas por esto («un portfolio se tiene que entender»).
- **El menú** conserva su despliegue en capa, que le gusta, con el botón de puntitos de la prueba.

### Textos

Son los de la prueba, elegidos por Álvaro uno a uno. No se reescriben ni se «mejoran».

- Portada. «Llevo toda la vida trasteando con la tecnología. Ahora trasteo con la inteligencia artificial.»
- Qué es Trastea Labs. «Siempre he tenido muchas ideas en la cabeza. Ahora la inteligencia artificial me ayuda a construirlas.» y en gris «Trastea Labs es mi portfolio digital, donde enseño las aplicaciones y el método de trabajo que sigo con esta nueva tecnología.»
- Cifras. «04 aplicaciones» (sale de la colección) y «02 plugins». Sin descargas.
- Lo que hay detrás. «Las aplicaciones son el resultado.» y en gris «Antes de cada una hay una investigación, un plan y una metodología de trabajo que se va puliendo.» Las filas de Becario, Cristal, Consumo e Investigación, como en la prueba.
- En la portada no se nombra a Claude. En `/proyecto/` y en «sobre mí» sí puede salir.

Cada aplicación lleva dos textos nuevos en su ficha de la colección, que se añaden al esquema.

| | `lema` (portada y catálogo) | `idea` (arranque de su página) |
|---|---|---|
| Tiempo | El tiempo de hoy, simple por fuera y preciso por dentro. | La idea es simplificar. Abrirla y tener el parte del día, si hace frío y si llueve, sin nada más. Por dentro combina varios modelos de previsión para acertar lo máximo posible. |
| Cuaderno | Lo que importa de tu bebé, a su ritmo y con sitio para los recuerdos. | La idea es apuntar solo lo que de verdad importa. Cada niño tiene su ritmo, así que Cuaderno sigue el de tu bebé en el sueño, la alimentación y el desarrollo, y guarda los recuerdos que algún día veréis juntos. |
| PersonalOS | Lo que algún día te hace falta y nunca encuentras, siempre a mano. | La idea es tener a mano todo lo que algún día te hace falta y nunca encuentras. El número de la póliza, el modelo del lavavajillas o los papeles de la hipoteca, ordenados en una carpeta digital que llevas encima. |
| Finanzas | Las finanzas de casa en un solo sitio, a pequeña escala. | La idea es ver las finanzas de casa de un vistazo. Cuánto tienes, cuánto estás gastando y en qué, con tus préstamos y suscripciones a la vista. Y te avisa si un recibo cambia, para que te enteres de que te han subido la luz. |

Los `lema` están aprobados. Las `idea` de Tiempo, Cuaderno y PersonalOS también. La de Finanzas es un borrador hecho con su explicación, que tiene que leer él (va en la entrega como pendiente suyo). Todas las `idea` empiezan por «La idea es», a propósito.

El resto de lo que ya dicen las páginas de aplicación (qué hace, qué no hace, en qué punto está, cómo se instala) se conserva. Si algo de PersonalOS o Finanzas contradice la `idea` nueva, manda la `idea` y se apunta en la entrega.

### Enfoque

Los puntos van en un módulo propio (por ejemplo `src/scripts/puntos.ts`) que lleva el lienzo y la carga, partiendo del código de la prueba. El resto de la portada es HTML y CSS normales, con un script pequeño para las entradas al llegar y el movimiento de las capturas. Alternativa descartada: una librería de animación o de 3D. No hace falta, pesa y la prueba ya funciona sin nada.

La carga solo sale en la portada y solo la primera vez de cada visita (se recuerda en `sessionStorage`). Al volver a la portada desde otra página, el logo se forma sin contador.

Las páginas interiores no llevan el lienzo a pantalla completa. Llevan el fondo, la letra, la cabecera y el pie nuevos, y como mucho el resto tenue de puntos si queda bien y no molesta al leer. La página de aplicación deja las dos mitades de color y pasa a ser clara, con el nombre grande y fino, la `idea` arriba, la captura con el mismo marco de la portada y debajo lo que ya contaba.

## Bloques

Construcción: Fable, esfuerzo medio, por decisión de Álvaro (quiere que lo que es de gusto lo haga Fable y no Opus). Una sesión.

1. **Base nueva** · normal · `DESIGN.md` reescrito con las decisiones de arriba, colores y letra nuevos en `global.css`, y el 3D fuera (componente, script y dependencia). La web compila y se ve entera con el fondo y la letra nuevos, aunque aún sin la portada.
2. **Puntos y carga** · normal · El módulo del lienzo con el logo en puntos, y la carga con su contador, igual que en la prueba, con sus repuestos de accesibilidad.
3. **Portada** · normal · Los tres tramos de la prueba (qué es, aplicaciones, lo que hay detrás) con los textos aprobados, saliendo de la colección. Campos `lema` e `idea` en el esquema y en las cuatro fichas.
4. **Cabecera, menú y pie** · normal · El botón de puntitos, la capa del menú con el aspecto nuevo y el pie a juego.
5. **Página de aplicación y catálogo** · normal · Con el aspecto nuevo y la `idea` arriba. La transición de la captura que crece se conserva si sale limpia; si no, se quita y se apunta.
6. **Resto de páginas** · rutinario · `sobre-mi`, `proyecto`, `privacidad` y `404` al aspecto nuevo, con la página de aplicación como patrón. En `proyecto`, un apartado corto por cada fila de «Lo que hay detrás», con anclas para que las filas lleven a su sitio. Los textos de esos apartados salen de lo que ya dice la página y de las frases de las filas.

## Cómo se comprueba

- `check` en verde.
- Tests nuevos o ajustados: que cada aplicación tenga `lema` e `idea`, que la portada compilada lleve los textos aprobados tal cual, y que nada de `dist/` cargue ya la librería del 3D. Los de voz, enlaces y terceros siguen pasando.
- En el navegador, sobre la compilada, a 375 de ancho y a 1440:
  - La carga llega a 100, el número sube y desaparece y los puntos forman el logo, sin saltos.
  - Al bajar, el logo se disuelve antes de que llegue el primer texto y todo el texto se lee sobre fondo liso.
  - Las cuatro aplicaciones pasan con desplazamiento normal y la captura de Tiempo se ve.
  - El menú se abre, se maneja con teclado y se cierra con Escape.
  - Con «reducir movimiento», no hay contador ni puntos moviéndose y el logo sale fijo. Sin JavaScript, la portada se lee entera y el logo sale en SVG.
  - Cada página interior cargada una vez, y el 404.
- Lighthouse en móvil simulado contra la compilada. Que accesibilidad no baje de lo que daba la primera versión y que el rendimiento no caiga por el lienzo.
- Capturas de la portada (móvil y ordenador) y de la página de Tiempo en la carpeta del encargo.

## Ayudas externas

- Modern Web Guidance, para las entradas al llegar, las transiciones de vista y «reducir movimiento».
- Impeccable, en modo auditoría al final, sobre la portada y la página de aplicación. No para rediseñar. El diseño ya está decidido.

## Trampas

- **El gris de la prueba no llega a contraste AA** sobre el papel (`#8b8c88` sobre `#ebebe7` se queda corto). Hay que oscurecerlo lo justo para que pase, sobre todo en las etiquetas pequeñas, sin perder el aire de la prueba. La mitad gris del texto grande también tiene que pasar.
- **El lienzo no puede ser lo único.** El nombre y el símbolo tienen que existir como HTML y SVG reales (para lectores de pantalla, sin JavaScript y con «reducir movimiento»), y el lienzo va marcado como decorativo.
- **Rendimiento en móvil.** Miles de puntos por cuadro. Se limita la densidad de píxeles a 2, se para el dibujo cuando la pestaña no se ve y, pasada la portada, solo se mueven los pocos puntos que quedan. Si un móvil modesto va a tirones, se bajan los puntos antes que quitar el efecto.
- **No dejarse llevar.** Álvaro rechazó dos propuestas más vistosas porque no se leían. Si hay duda entre un efecto y la lectura, gana la lectura.
- **Cada push a `main` publica.** No se sube a `main` nada a medias. Se trabaja en una rama y se fusiona al final, con el `check` en verde.
- **Repo público.** Nada de rutas con nombre de usuario, ni datos de casa. De la hija de Álvaro, ni nombre ni fecha. En los textos de Cuaderno se habla de «tu bebé».
- La regla de voz de los dos puntos sigue viva. Ninguno de los textos nuevos los lleva.

## Del usuario

- Después de la entrega: abrir la web publicada en su móvil y mirar la carga, la portada y cómo va de fluida.
- Leer la `idea` de Finanzas y decir si vale.
