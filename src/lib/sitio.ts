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
