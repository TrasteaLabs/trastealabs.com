// Datos comunes de la web: secciones del menú y contacto.
// «Lo que hay detrás» (Becario, Cristal, Consumo e Investigación) ya no vive aquí: sale de la colección
// src/content/detras/ (ver lib/detras.ts).

export const secciones = [
  { nombre: 'Inicio', href: '/' },
  { nombre: 'Aplicaciones', href: '/apps/' },
  { nombre: 'Blog', href: '/blog/' },
  { nombre: 'Sobre mí', href: '/sobre-mi/' },
  { nombre: 'El proyecto', href: '/proyecto/' },
] as const;

export const contacto = {
  correo: 'hola@trastealabs.com',
  github: 'https://github.com/TrasteaLabs',
} as const;
