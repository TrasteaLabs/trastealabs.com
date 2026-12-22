// Los textos de los dibujos en inglés, con la misma forma que ../es/esquemas.ts.
// huella: a31da425bd8a

const coma = (n: number) => n.toFixed(1);

export const antesDespues = {
  antes: {
    boton: 'Before · Nov 27',
    alt: 'The home page of the first version, in Spanish, with a cream background, a headline in large type that says “At home I make the apps I need” and the Trastea Labs symbol in 3D on the right.',
    pie: 'The first version, from November 27. Cream background, big headline and the symbol in 3D.',
  },
  despues: {
    boton: 'After · Nov 28',
    alt: 'The redesigned home page, in Spanish, with an off-white background, the Trastea Labs logo drawn with dots in the center and the opening line at the bottom left.',
    pie: 'The redesign, from November 28. The logo is made of dots.',
  },
  elegir: 'Choose which version of the home page to see',
};

export const lineaWeb = {
  alt: 'The timeline of this site. On November 27, the first version, with the symbol in 3D. On the 28th, the redesign with the logo made of dots, the screenshots you can enlarge and, last of all, the “How they’re made” pages and this blog.',
  hitos: [
    { fecha: 'Nov 27', nombre: 'First version', nota: 'With the symbol in 3D' },
    { fecha: 'Nov 28', nombre: 'Redesign', nota: 'The logo, made of dots' },
    { fecha: 'Nov 28', nombre: 'Larger screenshots', nota: 'The phone grows to the center' },
    { fecha: 'Nov 28', nombre: 'How they’re made and the blog', nota: 'This post' },
  ],
};

export const becario = {
  alt: 'The path of a job through six stations, from the idea to the delivery. I’m there for the first four, which are the conversation, and for the last one, when I try it out. The build runs on its own.',
  estaciones: ['The idea', 'The questions', 'The plan', '“Go ahead”', 'The build', 'The delivery'],
  conmigo: 'With me',
  sola: 'On its own',
  conversacion: 'the conversation',
  construye: 'builds and checks',
  prueba: 'I try it out',
  hojaMeta: 'A real plan · job 003',
  hojaTitulo: 'The “How they’re made” pages and the blog',
  apartados: ['What I want and why', 'What’s left out', 'How it gets done', 'Blocks', 'How it gets checked', 'What’s up to me'],
  leer: 'Read the whole plan (in Spanish)',
};

export const consumo = {
  coma,
  porciento: (n: number) => `${n}%`,
  sesionesNombres: ['Job plan', 'Build', 'Review', 'Routine block'],
  ejemplo: 'With sample data',
  alt: (total: number, modelos: string) =>
    `Drawing of the Consumo card with sample data. At the top, 6.2% of the weekly limit, approx. Below it, four sessions that add up to ${coma(total)} million tokens, the split by model (${modelos}) and the account limits, the weekly one at 41% and the five-hour one at 18%.`,
  proyecto: 'Sample project',
  sesiones: 'sessions',
  delLimite: 'of the weekly limit, approx.',
  desde: (total: number) => `${coma(total)} M tokens since Mon 09:00`,
  tituloSesiones: 'Sessions',
  trabajando: 'working',
  acabada: 'finished',
  modelos: 'Models',
  limites: 'Account limits',
  semanal: 'Weekly · resets Mon 09:00',
  cincoHoras: '5 hours · resets at 15:10',
  ordenador: 'On this computer',
  semana: 'This week',
  esteProyecto: 'this project',
};

export const cristal = {
  fig: 'Fig.',
  titulos: ['The scene', 'The material', 'The contrast', 'A screen comes in', 'On press', 'The sheet'],
  repetir: 'Replay',
  escena: {
    alt: 'The same screen twice, at 08:15 and at 21:40. Behind it there’s a still scene made of light, which crossfades when the data changes, in this case the time.',
    fundido: 'fade',
    pie: 'The same screen in the morning and at night. What changes is the light behind it, with a fade.',
  },
  material: {
    alt: 'Three layers over the same scene of dots. At the top, a glass bar that blurs what’s behind it. In the middle, a translucent card with no blur. At the bottom, an opaque sheet.',
    cristal: 'Glass · fixed bars',
    translucido: 'Translucent · cards',
    opaco: 'Opaque · sheets, menus',
    pie: 'Glass, with its blur, only goes on things that stay put. Anything that moves, like a sheet, is opaque.',
  },
  contraste: {
    alt: 'A scene that goes from dark to light, with text on top. Contrast is measured at the lightest point behind the text, and it has to reach 4.5 to 1.',
    medido: 'measured here',
    minimo: '4.5:1 at least',
    escala: 'dark to light →',
    pie: 'It asks for a contrast of at least 4.5 to 1, measured at the lightest point of the scene and not on the average.',
  },
  entra: {
    alt: 'A phone where a new screen comes in from the side, shifted 30 points and with a fade, using the standard Material 3 curve. Going back, it takes the same path in reverse.',
    eje: 'X axis',
    curva: 'curve 0.2 · 0 · 0 · 1',
    pie: 'A new screen comes in from the side, with a fade, and going back it takes the same path in reverse. It never rises from the bottom.',
  },
  pulsar: {
    boton: 'Press',
    nota: 'Scale 0.97 · 160 ms',
    pie: 'On the web, what you press sinks a little, without following your finger. The line marks its usual size.',
  },
  hoja: {
    alt: 'A phone where a sheet rises from the bottom edge in half a second, without bouncing, while what’s behind it dims to 35 percent.',
    velo: 'dimmed',
    veloCuanto: 'to 35%',
    rebote: 'no bounce',
    pie: 'The sheet does rise from the bottom, in half a second and without bouncing, and it darkens what’s behind it a little.',
  },
};

export const investigacion = {
  alt: 'A funnel of dots in five stages. I start with lots of loose references, look inside a few of them, write down which ones I’m taking and which I’m not, try the idea in a throwaway file and end up with a plan, with the dots now lined up in a row.',
  etapas: ['References', 'Look inside', 'What I take', 'The test', 'The plan'],
};
