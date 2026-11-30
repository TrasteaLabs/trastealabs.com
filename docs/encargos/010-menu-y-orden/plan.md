# 010 · Menú y orden de la web

Aprobado: 30-11-2026 · Uso semanal al empezar: 36 %

## Qué se quiere y por qué
Álvaro siente que el menú «ha quedado desordenado y con mucho texto» y que la web parece centrarse solo en las aplicaciones cuando hay más. Quiere «orden y coherencia». Lo que tiene que entender quien entra por primera vez es que Trastea Labs es un estudio con método: hace aplicaciones y enseña cómo las hace, y las dos cosas pesan igual.

Hoy el menú tiene seis entradas del mismo tamaño (Inicio, Aplicaciones, Lo que hay detrás, Blog, Sobre mí, El proyecto). «Inicio» sobra porque el logo ya lleva a la portada. «Lo que hay detrás» es tan largo que en el móvil obliga a encoger la letra de todo el menú. «Sobre mí» y «El proyecto» cuentan cosas parecidas, y «El proyecto» repite entero el bloque de «Lo que hay detrás».

Lo que Álvaro ha decidido en la conversación (30-11-2026):

- **El menú se queda en cuatro entradas, en este orden:** Aplicaciones, Cómo se hacen, Blog, Sobre mí.
- **«Lo que hay detrás» pasa a llamarse «Cómo se hacen»** en todo lo que se ve.
- **«El proyecto» deja de ser una página y pasa a ser la segunda mitad de «Sobre mí»**, en una sola página.
- **La portada le gusta como está y no se toca.** Solo cambia el rótulo de su último bloque, que sale del nombre de la sección.

## Qué no entra
- La portada: ni el orden, ni los bloques, ni las aplicaciones una por pantalla. No se le añade blog ni «sobre mí».
- Reescribir textos aprobados. Los párrafos de «Sobre mí» y de «El proyecto» se mueven tal cual.
- Cambiar direcciones que ya funcionan: `/detras/` y `/detras/<pieza>/` siguen igual, y también los nombres internos (colección `detras`, `nombreDetras`, `FilasDetras.astro`, `lib/detras.ts`).
- El pie del menú (correo, GitHub, Privacidad y «Parar el movimiento») se queda como está.
- Los pendientes de la auditoría que siguen en `ESTADO.md` (el botón del menú que pisa texto en el móvil, etc.).

## Cómo se hace

**Menú y nombre.** Las entradas salen de `secciones` en `src/lib/sitio.ts`, y el nombre de la sección de `nombreDetras`, en el mismo fichero. De ahí beben el menú (`src/components/Cabecera.astro`), el pie (`src/components/Pie.astro`), el índice `/detras/`, la miga de cada pieza y el rótulo de la portada. Con cambiar esos dos datos cambia casi todo. Después hay que repasar:

- En `Cabecera.astro`, el tope de letra del menú en el móvil está calculado para «Lo que hay detrás» (`calc(13.5cqi - 7px)`, con su comentario). Con cuatro entradas y el nombre más corto, se recalcula para que el nombre más largo de ahora quepa en una línea a 320 px de ancho sin encoger de más. Con dos filas menos, se mira que el menú no quede descompensado en pantallas altas (la lista ya va centrada en vertical).
- Los textos visibles que nombran «Lo que hay detrás» fuera de `nombreDetras`: el título de la hoja del esquema de Becario (`src/components/esquemas/Becario.astro`) y la línea de tiempo de la entrada del blog (`src/components/esquemas/LineaWeb.astro`, también su `aria-label`). Pasan a «Cómo se hacen». Ojo: en `src/content/detras/cristal.md` «deja ver lo que hay detrás» es una frase normal, no el nombre de la sección, y no se toca. Lo mismo con otros «detrás» sueltos del blog y de las aplicaciones.
- Los comentarios del código que dicen «Lo que hay detrás» se ponen al día de paso.

**Sobre mí con el proyecto dentro.** `src/pages/sobre-mi/index.astro` se queda con todo y `src/pages/proyecto/index.astro` desaparece. La página queda así:

1. Cabecera de hoy (rótulo «Sobre mí» y su titular) y la primera parte tal cual: los cuatro párrafos, «Cómo empezó» y «Lo que hago fuera de esto».
2. Segunda parte, con `id="proyecto"`, que se lee como un capítulo nuevo dentro de la misma página: el rótulo «El proyecto», «Lo que me he propuesto con todo esto» como titular de la parte y su párrafo de entrada. Debajo, los apartados de hoy en su orden (Todo se va abriendo, No recojo ningún dato, Es gratis y sin anuncios, En español, De dónde viene la inspiración, Tendrán cosas por pulir, Cómo participar), bajando un nivel sus encabezados para que la jerarquía sea correcta.
3. Un solo cierre: «Cómo participar» con los botones de correo y GitHub. El apartado «Si quieres escribirme» de «Sobre mí» se quita (su párrafo mandaba a «El proyecto», que ahora está justo debajo, y repite lo de «Cómo participar»).

El bloque que repetía las cuatro piezas en «El proyecto» no se lleva. En su lugar, como mucho un enlace corto a `/detras/` donde encaje, sin frase nueva si no hace falta. Los tamaños salen de la escala de `global.css` y las piezas de las clases que ya existen (`texto-cabeza`, `texto-cuerpo`, `prosa`, `rotulo`). La `descripcion` de la página recoge también el proyecto.

**La dirección vieja.** `/proyecto/` redirige a `/sobre-mi/#proyecto`. Primera opción: un fichero `public/_redirects` con una redirección 301, que Cloudflare aplica al servir los ficheros estáticos del Worker (hay que confirmarlo en la documentación de Workers y, tras publicar, con `curl -I https://trastealabs.com/proyecto/`). Si no lo aplica, la opción `redirects` de Astro, que deja una página que salta sola. `/proyecto/` sale de `src/pages/sitemap.xml.ts` y ningún enlace interno apunta ya a ella.

**Documentos.** `DESIGN.md` (líneas que nombran «Lo que hay detrás» y «El proyecto», y la pieza del menú) y `CLAUDE.md` (el apartado «Cómo está organizado») se ponen al día con lo decidido. Son decisiones de Álvaro de esta conversación, no se reabre nada más.

## Bloques
Construcción: Opus, esfuerzo medio. Una sesión.

1. **Menú de cuatro y nombre nuevo** · normal · `sitio.ts`, el ajuste del menú en el móvil, los textos visibles que nombran la sección y los tests que fijan el menú y el nombre.
2. **«Sobre mí» con «El proyecto» dentro** · normal · la página unida, la redirección de `/proyecto/`, el mapa del sitio, los enlaces y los tests de textos aprobados apuntando a la página nueva.
3. **Documentos al día** · rutinario · `DESIGN.md`, `CLAUDE.md`, comentarios del código y `ESTADO.md`.

## Cómo se comprueba
- `check` en verde.
- Tests que cambian o nacen:
  - El menú y el pie llevan exactamente las cuatro entradas, en su orden (hoy `tests/detras.test.mjs` fija «entre Aplicaciones y Blog» y el nombre viejo).
  - Ninguna página de `dist/` enseña el nombre viejo de la sección. La expresión tiene que cazar «Lo que hay detrás» como nombre y dejar pasar la frase de Cristal, y lleva su prueba de que caza lo que promete.
  - Los textos aprobados de «El proyecto» y «Sobre mí» (`tests/retoques.test.mjs`) siguen tal cual, ahora todos en `/sobre-mi/`.
  - `/proyecto/` no está en el mapa del sitio y ningún enlace interno apunta a ella. `/sobre-mi/` tiene el ancla `proyecto`.
  - `tests/detras.test.mjs` ya no espera que `/proyecto/` enlace a cada pieza.
- En el navegador, sobre la compilada, a 1280 y a 375 de ancho (y el menú también a 320):
  - El menú abierto: cuatro entradas, cada una en una línea, numeradas del 01 al 04, la actual marcada.
  - El pie con las mismas cuatro.
  - `/sobre-mi/` de arriba abajo: se nota dónde empieza «El proyecto», nada se pisa y solo hay un bloque de contacto.
  - `/detras/`, una pieza y el último bloque de la portada con el rótulo «Cómo se hacen».
  - Con teclado, el menú se abre, se recorre y se cierra con Escape.
- Tras publicar: `curl -I https://trastealabs.com/proyecto/` devuelve la redirección.

## Ayudas externas
Ninguna.

## Trampas
- El test de «textos aprobados» compara frases tal cual. Al mover párrafos, cuidado con los saltos de línea y los `{' '}` del marcado, que no cambien el texto que sale.
- `astro preview` no aplica `public/_redirects`. La redirección solo se ve en la web publicada, por eso se comprueba con `curl` después del push. El test de enlaces internos no debe dar por rota la dirección `/proyecto/` si queda en algún documento.
- Los titulares de la página unida. Solo un `h1`. La segunda parte abre con `h2` y sus apartados van en `h3`. Los estilos de `.prosa h2` no deben dejar los `h3` sin estilo.
- El nombre «Cómo se hacen» va siempre así, sin dos puntos ni añadidos. En los rótulos en mayúsculas se lee igual.
- No tocar la portada más allá de lo que cambia solo por `nombreDetras`.

## Del usuario
- Nada antes de empezar.
- Después de la entrega: leer `/sobre-mi/` entera para ver si el paso de una parte a otra le suena bien, y abrir el menú en el móvil.
