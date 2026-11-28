---
titulo: Cómo se ha hecho esta web
fecha: 2026-11-28
resumen: La primera versión salió en una tarde y no me gustó. Esta es la historia de la web, desde lo que miré antes de empezar hasta lo que no salió a la primera.
---

Tiempo ya estaba publicada, pero la única forma de bajársela era encontrar su repo en GitHub. Me faltaba un sitio donde enseñar las aplicaciones, contar por qué nació cada una y quién hay detrás. Y como Trastea Labs es un experimento para ver hasta dónde llego con la inteligencia artificial, la web también tenía que hacerse así, con Claude escribiendo el código y yo decidiendo todo lo demás.

## Primero, mirar

Antes de escribir una línea me puse a mirar webs. La que más me gustaba era lusion.co, de un estudio que hace experiencias en 3D, y en vez de quedarme en los pantallazos la miré por dentro con una herramienta hecha para eso. Pesa 12 MB, pinta casi medio millón de triángulos en cada fotograma, trae 16 sonidos y lleva Google Analytics. Además no hace caso a «reducir movimiento» y se queda en negro si el navegador no tiene 3D.

Me quedé con lo que me gustaba de ella, que es la letra fina, las etiquetas pequeñas y lo rápido que responde todo al pasar el ratón. Dejé fuera el sonido, las analíticas y el desplazamiento secuestrado, ese en el que la web decide por ti cuánto bajas.

Con la letra pasó algo parecido. La primera hoja de muestras tenía nueve parejas de fuentes libres al lado del logo, y todas me parecieron muy estándar. En la segunda elegí Manrope, que es fina y tiene todos los signos del español, y el logo pasó a escribirse con ella.

## La primera versión, con el símbolo en 3D

El plan era una web cuidada con una sola pieza en 3D, el símbolo de Trastea Labs girando en la portada y siguiendo al ratón. Antes de construirla se probó en un fichero suelto que se podía tirar, para ver cuánto pesaba y cómo se movía. Hacía 3 llamadas de dibujo por fotograma, frente a las 85 de Lusion.

<figure>
  <img src="/blog/como-se-ha-hecho-esta-web/primera-version.webp" alt="La portada de la primera versión, con fondo crema, el titular «Hago en casa las aplicaciones que necesito» en letra grande y el símbolo de Trastea Labs en 3D a la derecha." width="900" height="562" loading="lazy" decoding="async" />
  <figcaption>La primera versión, del 27 de noviembre. Fondo crema, titular grande y el símbolo en 3D.</figcaption>
</figure>

Se construyó y se publicó la misma tarde del 27 de noviembre. Funcionaba, y en Lighthouse, la prueba de Google para webs, sacaba 100 en accesibilidad y casi 90 en velocidad en el móvil. Pero al verla publicada no me gustó. El fondo crema me parecía demasiado de inteligencia artificial, el titular enorme y las tarjetas me sobraban, y la sentía muy estática.

## El rediseño

A la mañana siguiente empecé de nuevo, con una idea más clara. Quería una web limpia, de fondo blanco roto, con algo vivo detrás. En vez de pedir la web entera, pedí una prueba de la portada en un solo fichero y la fui ajustando hasta que me convenció.

Por el camino se quedaron cosas fuera. Rechacé dos pruebas más vistosas porque no se leían bien, y un portfolio se tiene que entender. Probé que las aplicaciones se quedaran fijas en pantalla mientras bajas, y tampoco. Y el contador de la carga, al llegar a 100, se deshacía en puntos que se unían al logo, que en la cabeza sonaba bien y en la pantalla no me convenció.

<figure>
  <img src="/blog/como-se-ha-hecho-esta-web/rediseno.webp" alt="La portada del rediseño, con fondo blanco roto, el logo de Trastea Labs dibujado con puntos en el centro y la frase de entrada abajo a la izquierda." width="900" height="562" loading="lazy" decoding="async" />
  <figcaption>El rediseño, del 28 de noviembre. El logo está hecho de puntos.</figcaption>
</figure>

La portada que se quedó es la que ves ahora. El logo está dibujado con miles de puntos que se apartan del puntero, y al bajar se disuelve y solo queda un resto muy tenue de fondo. El símbolo en 3D se quitó entero, con su librería.

## Lo que no se negocia

Hay cosas que decidí al principio y que el rediseño no ha cambiado. La web no carga nada de otros dominios, ni fuentes, ni analíticas, ni vídeos, así que nadie más se entera de que la visitas salvo Cloudflare, que es quien la sirve. No pone cookies ni recoge ningún dato tuyo.

También se tiene que poder leer de cualquier manera. Funciona sin JavaScript, y con «reducir movimiento» activado no hay contador ni puntos moviéndose. Hay un botón para parar el movimiento, en el menú y en el pie, porque los puntos no paran y lo que se mueve solo más de cinco segundos tiene que poder detenerse.

Para no depender de acordarme, antes de publicar se pasa una comprobación. Mira que ningún fichero pida nada a otro dominio, que los textos no lleven las muletillas que delatan a una máquina y que los textos que elegí uno a uno sigan tal cual.

## Cómo se ha trabajado

Todo se ha hecho con [Becario](/detras/becario/), mi forma de trabajar con Claude. Yo cuento lo que quiero, se escribe un plan de una página, lo apruebo y otra sesión lo construye por partes, lo prueba en el navegador y pasa una revisión antes de publicarlo. La web va por el tercer plan, y este es el que ha traído el blog.

La revisión del rediseño cazó un fallo que yo no habría visto. Al pulsar «Parar el movimiento», el logo de puntos se quedaba clavado detrás del texto. Ahora, al parar, vuelve el logo de verdad y los puntos se quedan quietos de fondo.

## Lo que no salió a la primera

Lo último antes de este blog fue el visor de capturas. En la página de cada aplicación, al pulsar una captura, el móvil crece hasta el centro y dentro se pasan todas. La primera versión iba a tirones, porque el fondo de detrás se desenfocaba mientras el móvil crecía y desenfocar algo que se mueve cuesta mucho. Se quitó el desenfoque, la imagen se prepara antes de empezar y en el ordenador ya va mucho más fluido. En el móvil todavía tengo que probarlo.

Lo curioso es que [Cristal](/detras/cristal/), el lenguaje de diseño de mis aplicaciones, ya tiene esa regla. Lo que se desenfoca no se mueve. Me la salté en mi propia web y el visor me lo recordó.

## Lo que queda

La web es pública y su código está en GitHub, en [TrasteaLabs/trastealabs.com](https://github.com/TrasteaLabs/trastealabs.com). Quedan cosas por hacer, como la página de créditos, el inglés, las capturas de las aplicaciones que aún no he publicado y un vídeo corto de cada una. Las iré contando aquí. Y si ves algo que mejorar, escríbeme.
