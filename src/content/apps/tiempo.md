---
nombre: Tiempo
orden: 1
estado: publicada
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
  - src: /apps/tiempo/widget-4x2.webp
    alt: El widget grande de Tiempo, con 24 grados en Madrid, una frase con el parte del día, la máxima y la mínima, y las seis horas siguientes.
    ancho: 1000
    alto: 633
    pie: El widget grande
  - src: /apps/tiempo/widget-4x1.webp
    alt: El widget pequeño de Tiempo, con 24 grados y despejado en Madrid, la máxima y la mínima, y las tres horas siguientes.
    ancho: 1000
    alto: 296
    pie: El widget pequeño
  - src: /apps/tiempo/ajustes.webp
    alt: Los ajustes de Tiempo, con el registro de actualizaciones y el aviso de que hay una versión nueva para instalar.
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
descarga: https://github.com/TrasteaLabs/tiempo/releases/latest
repoApi: repos/TrasteaLabs/tiempo
codigo: https://github.com/TrasteaLabs/tiempo
licencia: GPL-3.0
androidMinimo: Android 12
hace:
  - La previsión de donde estás y de los sitios que quieras guardar.
  - Dos widgets para el escritorio, de 4×1 y de 4×2. Pintan lo último que se descargó y no descargan nada por su cuenta, así que no gastan batería de más.
  - Por la mañana te manda una notificación con el parte del día.
  - Los avisos oficiales de AEMET, explicados en claro.
  - Te dice cuánto te puedes fiar de la previsión de cada día.
  - La calidad del aire y los niveles de polen.
  - Si pegas tu propia clave de un proveedor de inteligencia artificial, escribe el parte del día y contesta tus preguntas sobre el tiempo. Sin clave, el parte lo escribe con sus propias reglas y funciona igual.
  - Te avisa cuando hay una versión nueva y la instala cuando tú se lo pides.
noHace:
  - No tiene cuentas, ni anuncios, ni analíticas, ni rastreo.
  - No manda tu ubicación exacta. Open-Meteo, que da la previsión, la recibe redondeada a dos decimales, que es más o menos un kilómetro. Ni AEMET, ni GitHub, ni el proveedor de inteligencia artificial reciben tu ubicación.
  - No está en la Play Store. Se baja desde GitHub.
  - No hay versión para iPhone.
punto: Es la primera aplicación que he publicado, y los cambios nuevos salen primero como beta para quien quiera probarlos.
instalar:
  - Pulsa «Descargar» y baja el fichero que acaba en .apk.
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
