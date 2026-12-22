// Los textos de la interfaz en español. Los de la portada los eligió Álvaro uno a uno y no se reescriben.
// Al cambiar algo aquí, repasa ../en/interfaz.ts y después `node tools/huellas.mjs --al-dia src/textos/es/interfaz.ts`.

const numero = (n: number, decimales = 0) =>
  n.toLocaleString('es-ES', { minimumFractionDigits: decimales, maximumFractionDigits: decimales });

export const locale = 'es_ES';

export const formato = {
  /** 9058054 → «8,6 MB» */
  megas: (bytes: number) => `${numero(bytes / 1024 / 1024, 1)} MB`,
  /** «28 de noviembre de 2026». Las fechas de los ficheros se leen en UTC, así que se escriben en UTC. */
  fechaLarga: (f: Date) => f.toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
  /** «28.11.2026», para la letra de las etiquetas. */
  fechaCorta: (f: Date) =>
    f.toLocaleDateString('es-ES', { day: '2-digit', month: '2-digit', year: 'numeric', timeZone: 'UTC' }).replaceAll('/', '.'),
};

/** El menú, el pie y los rótulos. El nombre de «Cómo se hacen» solo está aquí. */
export const secciones = {
  apps: 'Aplicaciones',
  detras: 'Cómo se hacen',
  blog: 'Blog',
  sobreMi: 'Sobre mí',
};

export const comun = {
  saltar: 'Saltar al contenido',
  logo: 'Trastea Labs, inicio',
  menu: 'Menú',
  cerrar: 'Cerrar',
  navSecciones: 'Secciones',
  navPie: 'Pie',
  privacidad: 'Privacidad',
  parar: 'Parar el movimiento',
  seguir: 'Reanudar el movimiento',
  pista: 'Sigue bajando',
  pistaTactil: 'Desliza',
  pieFrase: '¿Te ha servido algo, o ves algo que mejorar? Escríbeme.',
  pieLugar: 'Álvaro García · Córdoba',
  canalRss: 'Trastea Labs · Blog',
  compartirAlt: 'Trastea Labs, con las pantallas de Tiempo, Cuaderno y Dosier',
};

/** Cómo se ofrece esta página, en español, a quien está leyendo la otra. */
export const idioma = {
  corto: 'ES',
  nombre: 'Español',
  leer: 'Leer esta página en español',
  aviso: 'Esta página también está en español',
  cerrarAviso: 'Cerrar este aviso',
};

export const portada = {
  titulo: 'Trastea Labs · Aplicaciones de Álvaro García',
  descripcion:
    'Trastea Labs es el portfolio digital de Álvaro García, de Córdoba. Enseña sus aplicaciones y el método de trabajo que sigue con la inteligencia artificial.',
  frase: 'Llevo toda la vida trasteando con la tecnología. Ahora trasteo con la inteligencia artificial.',
  queEs: 'Qué es Trastea Labs',
  idea: 'Siempre he tenido muchas ideas en la cabeza. Ahora la inteligencia artificial me ayuda a construirlas.',
  ideaGris:
    'Trastea Labs es mi portfolio digital, donde enseño las aplicaciones y el método de trabajo que sigo con esta tecnología.',
  cifraApps: 'aplicaciones',
  cifraPlugins: 'plugins',
};

/** La frase de la sección «Cómo se hacen», en sus dos mitades (la segunda va en gris en la portada). */
export const detras = {
  frase: 'Las aplicaciones son el resultado.',
  fraseGris: 'Antes de cada una hay una investigación, un plan y una metodología de trabajo que se va puliendo.',
  historia: 'Su historia',
  como: 'Cómo funciona',
  hace: 'Qué hace y qué no',
  punto: 'En qué punto está',
  codigo: 'El código está abierto, en',
  otras: 'Las otras',
  anclas: { historia: 'historia', como: 'como', hace: 'hace', punto: 'punto', otras: 'otras' },
};

export const catalogo = {
  descripcion:
    'Las aplicaciones de Trastea Labs, cada una con su historia. Tiempo, Cuaderno y Dosier ya se pueden descargar, y Finanzas está en camino.',
  titular: 'Cada una nació de algo que necesitaba en casa',
  entrada:
    'Las hice primero para mí, porque lo que encontraba no se ajustaba a lo que quería. He decidido hacerlas públicas y las iré sacando poco a poco. De momento se pueden descargar Tiempo, Cuaderno y Dosier.',
  /** Solo en inglés: las aplicaciones están en español. */
  soloEspanol: '',
};

export const app = {
  publicada: 'Publicada',
  enCamino: 'En camino',
  historiaYDescarga: 'Su historia y la descarga',
  historia: 'Su historia',
  /** Detrás de «Su historia», solo para quien oye la página. */
  de: (nombre: string) => ` de ${nombre}`,
  significa: (que: string) => que,
  descargarVersion: (version: string) => `Descargar la ${version}`,
  descargarUltima: 'Descargar la última versión',
  descargar: (nombre: string) => `Descargar ${nombre}`,
  desdeGithub: '.apk desde GitHub',
  comoSeInstala: 'Cómo se instala',
  usarEnIphone: 'Usarla en el iPhone',
  sinDescarga: 'Todavía no se puede descargar. Aquí te cuento su historia y en qué punto está.',
  /** Solo en inglés: junto a la descarga y en «Necesita». */
  soloEspanol: '',
  capturas: 'Capturas',
  ampliar: (alt: string) => `Ampliar la captura. ${alt}`,
  hueco: 'captura en camino',
  notaCapturas: (nota?: string) => nota ?? 'Con datos de ejemplo',
  creditos: 'De dónde son las fotos',
  creditoDe: ', de ',
  ambientes: 'Ambientes',
  ambientesTexto: 'El fondo cambia con el tiempo que hace y con la hora del día.',
  descarga: 'Descarga',
  version: 'Versión',
  tamano: 'Tamaño',
  salio: 'Salió el',
  necesita: 'Necesita',
  oSuperior: (android: string) => `${android} o superior`,
  licencia: 'Licencia',
  precio: 'Precio',
  gratis: 'Gratis, sin anuncios',
  distinta: 'Lo que la hace distinta',
  tambien: 'También tiene',
  aProposito: 'Lo que no hace, a propósito',
  falta: 'Lo que le falta',
  hace: 'Qué hace',
  haceHoy: 'Qué hace hoy',
  noHace: 'Qué no hace',
  noHaceHoy: 'Qué le falta y qué no hace',
  fuentes: 'De dónde salen sus datos',
  punto: 'En qué punto está',
  codigo: 'El código está abierto, en',
  sinCodigo: 'El código todavía no es público. Lo abriré cuando la publique.',
  privacidadAntes: 'Su',
  privacidadEnlace: 'política de privacidad',
  privacidadDespues: 'cuenta qué guarda y qué sale del móvil.',
  otras: 'Las otras aplicaciones',
  anclas: {
    historia: 'historia',
    capturas: 'capturas',
    ambientes: 'ambientes',
    descarga: 'descarga',
    instalar: 'instalar',
    distinta: 'distinta',
    tambien: 'tambien',
    aProposito: 'a-proposito',
    falta: 'falta',
    hace: 'hace',
    noHace: 'no-hace',
    fuentes: 'fuentes',
    punto: 'punto',
    otras: 'otras',
  },
};

export const visor = {
  nombre: 'Capturas en grande',
  carril: 'Capturas, se pasan hacia los lados',
  anterior: 'Captura anterior',
  siguiente: 'Captura siguiente',
  cerrar: 'Cerrar',
};

export const blog = {
  descripcion:
    'El blog de Trastea Labs. Cada vez que construyo algo lo cuento aquí, con lo que salió bien y lo que no salió a la primera.',
  titular: 'Lo que voy construyendo, contado',
  entrada: 'Cada vez que construyo algo lo cuento aquí, con lo que quería conseguir y lo que no salió a la primera.',
  entradas: 'Entradas',
  rss: 'Seguir el blog por RSS',
  mas: 'Más entradas',
  siguiente: 'Siguiente',
  anterior: 'Anterior',
  todas: 'Todas las entradas',
  rssIdioma: 'es-ES',
  rssDescripcion:
    'Lo que voy construyendo con la inteligencia artificial y lo que aprendo por el camino. Desde Córdoba y en español.',
};

export const perdida = {
  titulo: 'Aquí no hay nada',
  descripcion: 'Esta página no existe.',
  rotulo: 'Error 404',
  titular: 'Aquí no hay nada.',
  texto: 'Habré estado trasteando y la he movido de sitio.',
  inicio: 'Ir al inicio',
  apps: 'Ver las aplicaciones',
};

export const sobreMi = {
  descripcion:
    'Álvaro García, de Córdoba. No soy programador, y Trastea Labs es mi manera de comprobar hasta dónde puedo llegar con la inteligencia artificial.',
  titular: 'Soy Álvaro, y llevo toda la vida trasteando con la tecnología',
  proyecto: 'El proyecto',
  proyectoTitular: 'Lo que me he propuesto con todo esto',
  proyectoEntrada:
    'Trastea Labs es un experimento. Quiero ver hasta dónde me puede acompañar la inteligencia artificial y cuánto es capaz hoy de convertir la idea que tiene una persona en un producto final. Esto es lo que tengo claro.',
  ancla: 'proyecto',
};

export const privacidad = {
  descripcion: 'Esta web no pone cookies ni scripts de terceros, y no carga nada de otros dominios.',
  titular: 'Esta web no sabe quién eres',
};
