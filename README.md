# trastealabs.com

La web de Trastea Labs, el estudio donde publico las aplicaciones que hago.

Tiene una portada, el catálogo de las aplicaciones, una página para cada una (con su descarga cuando ya está publicada), las páginas de «Cómo se hacen», el blog, una página sobre mí que cuenta también el proyecto y otra de privacidad. Está en español y, en `/en/`, en inglés.

No lleva analíticas ni pide nada a otros dominios. Las letras y las librerías se sirven desde la propia web.

## Arrancarla

Hace falta Node 22.12 o más.

- `npm install` la primera vez.
- `npm run dev` abre el servidor de desarrollo en http://localhost:4321.
- `npm run build` genera la web compilada en `dist/`, y `npm run preview` la sirve en http://localhost:4322.
- `node tools/check.mjs` comprueba que nada llame a terceros, que los textos sigan la voz, que el inglés esté al día con el español, que compile y que pasen los tests.

Cómo se publica está en `docs/publicar.md`.

## Licencia

El código tiene licencia MIT (mira `LICENSE`). El nombre «Trastea Labs», el logo, los textos y los nombres e iconos de las aplicaciones quedan fuera de esa licencia, como explica `AVISO.md`.

El código lo escriben modelos de inteligencia artificial, sobre todo Claude. La investigación, el diseño y el gusto son míos.

Álvaro García · Córdoba · [hola@trastealabs.com](mailto:hola@trastealabs.com)
