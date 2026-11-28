# 004 · Entrega

28-11-2026 · rama `encargo-004`, fusionada en `main` · vuelta atrás: etiqueta `antes-004`

## Qué hace ahora
Las cuatro páginas de «Lo que hay detrás» y la entrada «Cómo se ha hecho esta web» llevan un esquema de «cómo funciona» dibujado con líneas finas y puntos, que se mueve una vez al entrar en pantalla y se queda quieto y legible. Los pasos de siempre son ahora sus pies. Al pasar el ratón, el dedo o el teclado por un paso, se enciende su parte del dibujo (y al revés).

- **Becario.** El recorrido de un encargo como una línea con seis estaciones (la idea, las preguntas, el plan, «adelante», la construcción y la entrega). Un punto verde la recorre y cada estación se enciende al pasar. Encima, quién está en cada tramo: «Conmigo» en la conversación, «Sola» en la construcción y «Conmigo» en la prueba. Al lado, la hoja del plan del encargo 003 con sus apartados y el enlace al plan entero en GitHub. En el móvil la línea va en vertical.
- **Cristal.** La misma tarjeta (escena, tarjeta translúcida, cifra y botón en píldora) con un selector de Tiempo, Cuaderno y Finanzas. Al entrar se monta por capas y pasa una vez por las tres aplicaciones. Al lado, lo que cambia (color de la escena y acento, con su valor) y lo que no (tarjeta de radio 28, acción en píldora, contraste del texto medido, mínimo 4,5:1). PersonalOS no sale, porque todavía lleva su propio diseño.
- **Consumo.** La tarjeta dibujada, con cifras inventadas que cuadran entre sí y la etiqueta «Con datos de ejemplo». Las barras de sesiones, modelos, límites y ordenador crecen al entrar. Cada paso enciende la parte de la tarjeta que sale de él. No hay ninguna captura del panel real.
- **Investigación.** Un embudo de puntos en cinco etapas. Muchas referencias sueltas, unas pocas miradas por dentro, lo que me llevo (lleno) y lo que no (hueco), la prueba en una caja de raya y el plan con los puntos en fila. Al entrar, los puntos de cada etapa salen volando de la anterior. En el móvil, vertical.
- **La entrada del blog.** Arriba, una línea de tiempo con cuatro hitos (primera versión con 3D, rediseño con puntos, capturas ampliables, «Lo que hay detrás» y el blog), cada uno con su dibujito que se mueve (un cubo que se dibuja, puntos que se juntan, un móvil que crece y renglones que salen). En «El rediseño», un antes y después de la portada con dos botones, que al entrar funde una vez del antes al después.

Además, dos cambios pedidos por el camino, cada uno en su commit:
- **Visor de capturas sin balanceo.** Al abrir y cerrar una captura ya no se ladea. Solo crece y vuelve con un zoom suave (0,7 s).
- **La tarjeta de cada aplicación es la misma en la portada, el catálogo y su página.** Las tres llevan ahora las mismas dos capturas (las dos primeras pantallas), y al pasar de una página a otra la tarjeta se mueve y cambia de tamaño sin deformarse ni fundirse con otra distinta, a la ida y a la vuelta. Mientras viaja no se aplica el desplazamiento lento de las capturas, que se coloca despacio al llegar. Cuaderno, sin capturas, viaja con su nombre.

## Cómo verlo
https://trastealabs.com/detras/becario/, `/detras/cristal/`, `/detras/consumo/`, `/detras/investigacion/` y `/blog/como-se-ha-hecho-esta-web/`, bajando hasta «Cómo funciona». Para el viaje de la tarjeta, la portada → «Su historia y la descarga» de Tiempo → atrás.

Capturas en esta carpeta: `captura-becario-escritorio.jpg`, `captura-consumo-escritorio.jpg`, `captura-investigacion-movil.jpg` y `captura-entrada-movil.jpg`.

## Textos
**Cambiados o quitados**
- Becario, Cristal, Consumo e Investigación: ninguna frase cambia. Los pasos de «Cómo funciona» salen tal cual, ahora como pies del esquema (lo vigila un test).
- La entrada del blog:
  - «En el móvil todavía tengo que probarlo.» pasa a «Luego lo probé en mi móvil y también va bien.»
  - Las dos fotos con su pie se juntan en el antes y después de «El rediseño». La foto de la primera versión deja de estar sola en «La primera versión». Los dos pies y los textos alternativos no cambian.

**Nuevos (para repasar)**
- Becario: «Conmigo», «la conversación», «Sola», «construye y comprueba», «la prueba», los nombres de las seis estaciones, «Un plan de verdad · encargo 003» y «Leer el plan entero».
- Cristal: «Hoy», «Ver más» (dentro del dibujo), «Cambia con cada aplicación», «Color de la escena», «Acento», «Igual en todas», «Tarjeta translúcida · Radio 28», «Acción principal · En píldora», «Contraste del texto · mínimo 4,5:1».
- Consumo: «Con datos de ejemplo» y todo el texto de la tarjeta dibujada («Proyecto de ejemplo», las sesiones «Plan del encargo», «Construcción», «Revisión», «Bloque rutinario», «En este ordenador»…).
- Investigación: «Referencias», «Por dentro», «Qué me llevo», «La prueba», «El plan».
- Blog: los cuatro hitos con su nota («Con el símbolo en 3D», «El logo, hecho de puntos», «El móvil crece hasta el centro», «Esta entrada») y los botones «Antes · 27 nov» y «Después · 28 nov».
- Los textos alternativos de cada dibujo (cuentan lo mismo que el dibujo).

## Comprobado
- `check`: `check: bien` (38 tests, 7 nuevos en `tests/esquemas.test.mjs`): cada página lleva su esquema con texto alternativo y sus pasos tal cual en botones, todo lo que se pulsa es un botón con nombre, ningún esquema pide nada fuera, Consumo dice que son datos de ejemplo, Cristal lleva los colores de la colección, la entrada no deja marcas sueltas, la tarjeta de cada aplicación lleva las mismas capturas en los tres sitios y el visor ya no gira.
- Sobre la compilada, con Chrome sin ventana a 1440 y 375 px: sin errores de consola ni fallos de red, nada se sale de ancho, el estado final legible. Con «Parar el movimiento» (también pulsándolo a mitad) y con «reducir movimiento», todo se ve ya en su estado final. Con teclado: el foco se ve, las flechas pasan de un paso a otro y Enter lo deja fijo (`aria-pressed`).
- Viaje de la tarjeta: portada → Tiempo → atrás y catálogo → Tiempo → atrás, a 1440 y 375, también con Cuaderno. Capturas a mitad de viaje: la tarjeta se mueve con sus dos móviles y no se estira.
- Visor: al abrir y cerrar en `/apps/tiempo/` solo se animan el tamaño y el sitio, sin giro.
- Lighthouse en móvil simulado: 100 en las cuatro categorías en las cuatro páginas de «detrás», la entrada, la portada, `/apps/` y `/apps/tiempo/`. CLS 0 en todas. LCP de 1,1 a 1,7 s (Becario pasa de 1,3 a 1,7 s, sigue en 100).

## Lo que ha quedado flojo o sin probar
- No lo he visto en un móvil de verdad, solo emulado. Lo que más conviene mirar en el OPPO es el viaje de la tarjeta de Tiempo y que los esquemas no den tirones.
- Las capturas a mitad de viaje se toman a saltos, así que la suavidad del viaje la he juzgado por fotogramas sueltos y por las animaciones que lanza el navegador, no viéndolo entero.
- En el catálogo del móvil la tarjeta pequeña lleva ahora dos móviles muy pequeños. Se entiende, pero es justo.
- Mientras viaja una tarjeta, las demás tarjetas de la portada que estén a medio entrar se ven enteras un momento.
- Cristal enseña el contraste del texto sobre el color plano de la escena, no sobre su punto más claro, que es como lo mide el manual.

## Decisiones tomadas por el camino
- Cada esquema es un componente en `src/components/esquemas/` y comparten `src/scripts/esquemas.ts` (entrar al llegar, pies que encienden partes, parar a mitad). Los estilos comunes (`.esquema`, `.pies`) están en `global.css`.
- Seis estaciones en Becario en vez de siete, para que cada una sea un paso de los que ya hay. La comprobación va dentro de «La construcción», como dice su paso.
- En la entrada, los dibujos se meten en el texto con una marca (`<div data-dibujo="…">`) que la plantilla cambia por el componente, sin añadir MDX.
- La tarjeta del catálogo también lleva dos móviles, para que el viaje desde ahí sea igual que desde la portada.
- Lo de las tarjetas que viajan está en `capturasCabecera()` (`src/lib/apps.ts`), en las reglas `::view-transition-*(*.tarjeta)` de `global.css` y en dos avisos del viaje en el script de cabecera de `Base.astro`.

## Quién hizo qué
| Bloque | Quién | Modelo |
|---|---|---|
| Plan y los cinco esquemas | construcción | Opus |
| Visor sin balanceo | construcción | Opus |
| Viaje de la tarjeta | construcción | Opus |
| Tests y comprobación | construcción | Opus |

No hubo revisión aparte ni subagentes.
