// Datos comunes de la web: secciones del menú y contacto.
// Las piezas de «Lo que hay detrás» (Becario, Cristal, Consumo e Investigación) salen de la colección
// src/content/detras/ (ver lib/detras.ts).

// El nombre de la sección de «Lo que hay detrás», en un solo sitio: el menú, el pie, su índice y los rótulos salen de aquí.
export const nombreDetras = 'Lo que hay detrás';

export const secciones = [
  { nombre: 'Inicio', href: '/' },
  { nombre: 'Aplicaciones', href: '/apps/' },
  { nombre: nombreDetras, href: '/detras/' },
  { nombre: 'Blog', href: '/blog/' },
  { nombre: 'Sobre mí', href: '/sobre-mi/' },
  { nombre: 'El proyecto', href: '/proyecto/' },
] as const;

export const contacto = {
  correo: 'hola@trastealabs.com',
  github: 'https://github.com/TrasteaLabs',
} as const;
