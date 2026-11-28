// Datos comunes de la web: secciones del menú y contacto.

export const secciones = [
  { nombre: 'Inicio', href: '/' },
  { nombre: 'Aplicaciones', href: '/apps/' },
  { nombre: 'Sobre mí', href: '/sobre-mi/' },
  { nombre: 'El proyecto', href: '/proyecto/' },
] as const;

export const contacto = {
  correo: 'hola@trastealabs.com',
  github: 'https://github.com/TrasteaLabs',
} as const;

/** «Lo que hay detrás»: las filas de la portada. Cada una lleva a su apartado de /proyecto/ (el `id` es el ancla). */
export const detras = [
  {
    id: 'becario',
    nombre: 'Becario',
    tipo: 'Plugin',
    texto:
      'Es mi forma de trabajar con la inteligencia artificial. Le cuento una idea, me hace preguntas hasta tenerla clara y luego la construye.',
  },
  {
    id: 'cristal',
    nombre: 'Cristal',
    tipo: 'Lenguaje de diseño',
    texto: 'Las reglas de diseño que siguen todas las aplicaciones, para que formen parte de un mismo ecosistema.',
  },
  {
    id: 'consumo',
    nombre: 'Consumo',
    tipo: 'Plugin',
    texto: 'Un panel para tener controlado cuánto me cuesta cada proyecto mientras lo construyo.',
  },
  {
    id: 'investigacion',
    nombre: 'Investigación',
    tipo: 'Método',
    texto: 'Antes de construir nada miro cómo lo han resuelto otros y qué me encaja a mí. Aquí lo voy contando.',
  },
] as const;
