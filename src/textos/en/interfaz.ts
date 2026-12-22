// Los textos de la interfaz en inglés, con la misma forma que ../es/interfaz.ts.
// huella: 019fd242be0d

const number = (n: number, decimals = 0) =>
  n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

export const locale = 'en_US';

export const formato = {
  megas: (bytes: number) => `${number(bytes / 1024 / 1024, 1)} MB`,
  fechaLarga: (f: Date) => f.toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }),
  /** El mes con letras, porque 11.28 y 28.11 se confunden entre países. */
  fechaCorta: (f: Date) => f.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }),
};

export const secciones = {
  apps: 'Apps',
  detras: 'How they’re made',
  blog: 'Blog',
  sobreMi: 'About',
};

export const comun = {
  saltar: 'Skip to content',
  logo: 'Trastea Labs, home',
  menu: 'Menu',
  cerrar: 'Close',
  navSecciones: 'Sections',
  navPie: 'Footer',
  privacidad: 'Privacy',
  parar: 'Stop the motion',
  seguir: 'Resume the motion',
  pista: 'Keep scrolling',
  pistaTactil: 'Swipe up',
  pieFrase: 'Did any of this help you, or do you see something I could do better? Write to me.',
  pieLugar: 'Álvaro García · Córdoba, Spain',
  canalRss: 'Trastea Labs · Blog in English',
  compartirAlt: 'Trastea Labs, with screens from Tiempo, Cuaderno and Dosier',
};

export const idioma = {
  corto: 'EN',
  nombre: 'English',
  leer: 'Read this page in English',
  aviso: 'This page is also available in English',
  cerrarAviso: 'Close this notice',
};

export const portada = {
  titulo: 'Trastea Labs · Apps by Álvaro García',
  descripcion:
    'Trastea Labs is the digital portfolio of Álvaro García, from Córdoba, Spain. It shows his apps and the way he works with AI.',
  frase: 'I’ve spent my whole life tinkering with technology. Now I’m tinkering with AI.',
  queEs: 'What Trastea Labs is',
  idea: 'I’ve always had a head full of ideas. Now AI helps me build them.',
  ideaGris:
    'Trastear is Spanish for tinkering, and Trastea Labs is my digital portfolio, where I show the apps and the way I work with this technology.',
  cifraApps: 'apps',
  cifraPlugins: 'plugins',
};

export const detras = {
  frase: 'The apps are the result.',
  fraseGris: 'Behind each one there’s research, a plan and a way of working that I keep refining.',
  historia: 'Its story',
  como: 'How it works',
  hace: 'What it does and doesn’t do',
  punto: 'Where it stands',
  codigo: 'The code is open, at',
  otras: 'The others',
  anclas: { historia: 'story', como: 'how', hace: 'what', punto: 'status', otras: 'others' },
};

export const catalogo = {
  descripcion:
    'The Trastea Labs apps, each with its own story. You can already download Tiempo, Cuaderno and Dosier, and Finanzas is on its way.',
  titular: 'Each one started with something I needed at home',
  entrada:
    'I made them for myself first, because what I found out there wasn’t quite what I wanted. I’ve decided to make them public, and I’ll be releasing them little by little. For now you can download Tiempo, Cuaderno and Dosier.',
  soloEspanol: 'The apps themselves are only in Spanish.',
};

export const app = {
  publicada: 'Released',
  enCamino: 'On its way',
  historiaYDescarga: 'Its story and the download',
  historia: 'Its story',
  de: (nombre: string) => ` (${nombre})`,
  significa: (que: string) => `Spanish for “${que}”`,
  descargarVersion: (version: string) => `Download ${version}`,
  descargarUltima: 'Download the latest version',
  descargar: (nombre: string) => `Download ${nombre}`,
  desdeGithub: '.apk from GitHub',
  comoSeInstala: 'How to install it',
  usarEnIphone: 'Use it on an iPhone',
  sinDescarga: 'You can’t download it yet, and it’s only in Spanish. Here’s its story and where it stands.',
  soloEspanol: 'Only in Spanish',
  capturas: 'Screenshots',
  ampliar: (alt: string) => `Enlarge the screenshot. ${alt}`,
  hueco: 'screenshot on its way',
  notaCapturas: (nota?: string) => `${nota ?? 'With sample data.'} Screens are in Spanish.`,
  creditos: 'Where the photos come from',
  creditoDe: ', by ',
  ambientes: 'Backgrounds',
  ambientesTexto: 'The background changes with the weather and the time of day.',
  descarga: 'Download',
  version: 'Version',
  tamano: 'Size',
  salio: 'Released on',
  necesita: 'Needs',
  oSuperior: (android: string) => `${android} or later`,
  licencia: 'License',
  precio: 'Price',
  gratis: 'Free, no ads',
  distinta: 'What makes it different',
  tambien: 'It also has',
  aProposito: 'What it doesn’t do, on purpose',
  falta: 'What it’s missing',
  hace: 'What it does',
  haceHoy: 'What it does today',
  noHace: 'What it doesn’t do',
  noHaceHoy: 'What it’s missing and what it doesn’t do',
  fuentes: 'Where its data comes from',
  punto: 'Where it stands',
  codigo: 'The code is open, at',
  sinCodigo: 'The code isn’t public yet. I’ll open it when I release the app.',
  privacidadAntes: 'Its',
  privacidadEnlace: 'privacy policy',
  privacidadDespues: '(in Spanish) covers what it stores and what leaves your phone.',
  otras: 'The other apps',
  anclas: {
    historia: 'story',
    capturas: 'screenshots',
    ambientes: 'backgrounds',
    descarga: 'download',
    instalar: 'install',
    distinta: 'different',
    tambien: 'also',
    aProposito: 'on-purpose',
    falta: 'missing',
    hace: 'does',
    noHace: 'doesnt',
    fuentes: 'sources',
    punto: 'status',
    otras: 'others',
  },
};

export const visor = {
  nombre: 'Screenshots, full size',
  carril: 'Screenshots, swipe sideways to move through them',
  anterior: 'Previous screenshot',
  siguiente: 'Next screenshot',
  cerrar: 'Close',
};

export const blog = {
  descripcion:
    'The Trastea Labs blog. Whenever I build something I write about it here, including what worked and what didn’t work the first time.',
  titular: 'What I’m building, in writing',
  entrada: 'Whenever I build something I write about it here, with what I was after and what didn’t work the first time.',
  entradas: 'Posts',
  rss: 'Follow the blog by RSS',
  mas: 'More posts',
  siguiente: 'Next',
  anterior: 'Previous',
  todas: 'All posts',
  rssIdioma: 'en-US',
  rssDescripcion: 'What I’m building with AI and what I learn along the way. From Córdoba, Spain.',
};

export const perdida = {
  titulo: 'There’s nothing here',
  descripcion: 'This page doesn’t exist.',
  rotulo: 'Error 404',
  titular: 'There’s nothing here.',
  texto: 'I must have been tinkering and moved it.',
  inicio: 'Go to the home page',
  apps: 'See the apps',
};

export const sobreMi = {
  descripcion:
    'Álvaro García, from Córdoba, Spain. I’m not a programmer, and Trastea Labs is my way of finding out how far I can get with AI.',
  titular: 'I’m Álvaro, and I’ve spent my whole life tinkering with technology',
  proyecto: 'The project',
  proyectoTitular: 'What I’ve set out to do with all this',
  proyectoEntrada:
    'Trastea Labs is an experiment. I want to see how far AI can go with me, and how good it is today at turning one person’s idea into a finished product. This is what I’m sure about.',
  ancla: 'project',
};

export const privacidad = {
  descripcion: 'This site sets no cookies, runs no third-party scripts and loads nothing from other domains.',
  titular: 'This site doesn’t know who you are',
};
