// Datos comunes de la web: secciones del menú y contacto.
// Los nombres de las secciones están en los textos de cada idioma (src/textos/<idioma>/interfaz.ts, `secciones`).

// El logo ya lleva a la portada, así que «Inicio» no va en el menú. «El proyecto» es la segunda mitad de «Sobre mí».
export const secciones = [
  { clave: 'apps', ruta: '/apps/' },
  { clave: 'detras', ruta: '/detras/' },
  { clave: 'blog', ruta: '/blog/' },
  { clave: 'sobreMi', ruta: '/sobre-mi/' },
] as const;

export const contacto = {
  correo: 'hola@trastealabs.com',
  github: 'https://github.com/TrasteaLabs',
} as const;
