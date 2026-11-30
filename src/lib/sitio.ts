// Datos comunes de la web: secciones del menú y contacto.
// Las piezas de «Cómo se hacen» (Becario, Cristal, Consumo e Investigación) salen de la colección
// src/content/detras/ (ver lib/detras.ts).

// El nombre de la sección «Cómo se hacen», en un solo sitio: el menú, el pie, su índice y los rótulos salen de aquí.
// Por dentro (la colección, las direcciones /detras/ y los nombres de fichero) sigue llamándose «detrás».
export const nombreDetras = 'Cómo se hacen';

// El logo ya lleva a la portada, así que «Inicio» no va en el menú. «El proyecto» es la segunda mitad de «Sobre mí».
export const secciones = [
  { nombre: 'Aplicaciones', href: '/apps/' },
  { nombre: nombreDetras, href: '/detras/' },
  { nombre: 'Blog', href: '/blog/' },
  { nombre: 'Sobre mí', href: '/sobre-mi/' },
] as const;

export const contacto = {
  correo: 'hola@trastealabs.com',
  github: 'https://github.com/TrasteaLabs',
} as const;
