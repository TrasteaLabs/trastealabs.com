---
nombre: Tiempo
orden: 1
estado: publicada
tituloSeo: Tiempo, aplicación del tiempo para Android
frase: Una aplicación del tiempo para Android que te dice de un vistazo qué tiempo hace y qué tiempo va a hacer, también en un widget.
lema: El tiempo de hoy, simple por fuera y preciso por dentro.
idea: La idea es simplificar. Abrirla y tener el parte del día, si hace frío y si llueve, sin nada más. Por dentro combina varios modelos de previsión para acertar lo máximo posible.
tarjeta: Quería abrir la aplicación del tiempo y tener el parte del día sin ir mirando hora por hora. Así que hice la mía, sin anuncios y sin recoger ningún dato.
plataforma: Android 12 o superior
color: '#3D5A8A'
colorTexto: '#FFFFFF'
acento: '#FFD27A'
capturas:
  - src: /apps/tiempo/principal.webp
    alt: La pantalla principal de Tiempo, con 24 grados y despejado en Madrid, el resumen, las próximas 24 horas y los próximos días.
    ancho: 720
    alto: 1603
    pie: Principal
  - src: /apps/tiempo/parte.webp
    alt: La ventana de un día de lluvia, con el resumen del día escrito, la temperatura y la lluvia hora a hora, el viento y la humedad.
    ancho: 720
    alto: 1603
    pie: El día
  - src: /apps/tiempo/widgets.webp
    alt: El escritorio de un móvil con dos widgets de Tiempo, el grande con la temperatura, las seis horas siguientes y los próximos días y el pequeño con la temperatura y tres horas, encima de otras aplicaciones.
    ancho: 720
    alto: 1603
    pie: Los widgets
  - src: /apps/tiempo/ajustes.webp
    alt: Los ajustes de Tiempo, con la notificación de cada mañana, la clave de inteligencia artificial y lo que ha gastado, y la versión al día con la opción de recibir versiones beta.
    ancho: 720
    alto: 1603
    pie: Ajustes
ambientes:
  - src: /apps/tiempo/ambiente-tormenta.webp
    alt: La pantalla principal con tormenta, con el fondo morado y la lluvia cayendo.
    ancho: 720
    alto: 1603
    pie: Tormenta
  - src: /apps/tiempo/ambiente-nieve.webp
    alt: La pantalla principal nevando a cero grados, con el fondo blanco y copos.
    ancho: 720
    alto: 1603
    pie: Nieve
  - src: /apps/tiempo/ambiente-noche.webp
    alt: La pantalla principal de noche, con el fondo azul oscuro, la luna y las estrellas.
    ancho: 720
    alto: 1603
    pie: Noche
  - src: /apps/tiempo/ambiente-calor.webp
    alt: La pantalla principal con 41 grados, con el fondo naranja del calor fuerte.
    ancho: 720
    alto: 1603
    pie: Calor
descarga: https://github.com/TrasteaLabs/tiempo/releases/latest/download/tiempo.apk
repoApi: repos/TrasteaLabs/tiempo
codigo: https://github.com/TrasteaLabs/tiempo
privacidad: https://github.com/TrasteaLabs/tiempo/blob/main/PRIVACY.md
licencia: GPL-3.0
androidMinimo: Android 12
distinta:
  - titulo: El resumen del día
    texto: Lo primero que ves al abrirla es el parte del día ya escrito, con la mínima y la máxima, si va a llover y a qué hora. Por la mañana te llega también en una notificación, así que lo miras rápido y no tienes que ir hora por hora.
  - titulo: Varios modelos de previsión, gratis
    texto: Combina varios modelos de previsión y, comparando lo que dice cada uno, te cuenta cuánto te puedes fiar de la previsión de cada día. Sin pagos ni suscripciones.
  - titulo: Muy ligera
    texto: Ocupa {peso}. No lleva nada que no haga falta, y los widgets enseñan lo último que se descargó sin pedir nada por su cuenta, así que no gastan batería de más.
pesoAprox: menos de 10 MB
tambien:
  - El tiempo de donde estás y de los sitios que quieras guardar.
  - Tres widgets para el escritorio, de distintos tamaños.
  - Los avisos oficiales de AEMET, explicados en claro.
  - La calidad del aire y el polen.
  - El fondo cambia con el tiempo que hace y con la hora.
  - Si le pones tu propia clave de inteligencia artificial, el parte lo escribe ella y le puedes preguntar por el tiempo. Sin clave funciona igual.
  - Te avisa cuando hay una versión nueva y la instala cuando tú se lo pides.
aProposito:
  - No tiene anuncios, ni cuentas, ni analíticas.
  - No manda tu ubicación exacta. La previsión se pide con la ubicación redondeada, que es más o menos un kilómetro, y nadie más la recibe.
falta:
  - No está en la Play Store. Se baja desde GitHub.
  - No hay versión para iPhone.
punto: Es la primera aplicación que he publicado, y los cambios nuevos salen primero como beta para quien quiera probarlos.
instalar:
  - Pulsa «Descargar» y se baja el fichero, que acaba en .apk.
  - Ábrelo en el móvil. La primera vez, Android te pide permiso para instalar aplicaciones desde el navegador o el gestor de ficheros que uses.
  - Android te avisará de que no conoce la aplicación, porque no viene de la Play Store y Google todavía no tiene registrado al desarrollador. Si Google Play Protect dice «Aplicación bloqueada para proteger tu dispositivo», toca «Más detalles» y después «Instalar de todas formas». Puede volver a salir en cada actualización.
  - Si prefieres comprobar antes lo que instalas, el código está abierto y cada versión trae su huella SHA-256 en GitHub.
  - Después no hace falta volver aquí. La aplicación avisa sola de las versiones nuevas.
fuentes:
  - nombre: Open-Meteo
    detalle: La previsión, la calidad del aire y el polen, con licencia CC BY 4.0.
    url: https://open-meteo.com/
  - nombre: AEMET
    detalle: Los avisos, de la Agencia Estatal de Meteorología, que no participa en esta aplicación ni la patrocina.
    url: https://www.aemet.es/
  - nombre: Copernicus
    detalle: Los datos de calidad del aire (CAMS), a través de Open-Meteo.
    url: https://atmosphere.copernicus.eu/
  - nombre: GeoNames
    detalle: Los nombres de los lugares, con licencia CC BY 4.0. La lista va dentro de la aplicación.
    url: https://www.geonames.org/
  - nombre: NASA
    detalle: El mapa de la Luna, del CGI Moon Kit, hecho con datos de la sonda LRO. Es de dominio público.
    url: https://svs.gsfc.nasa.gov/4720
---

Tiempo junta en un solo sitio el parte completo, la temperatura y la lluvia, pero lo primero que ves es un resumen del día. Lo escribe la propia aplicación con sus reglas o, si le pones la clave de tu proveedor de inteligencia artificial, te hace un parte de meteorología cada día. Por la mañana te llega en una notificación con lo que para mí es esencial, que es la mínima y la máxima, si va a llover y a qué hora, y si hay algo que destacar. Así lo miras rápido y no tienes que ir hora por hora.

No recoge ningún dato tuyo y el código está abierto, por si quieres ver cómo funciona o cambiarlo a tu gusto.
