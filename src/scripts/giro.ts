// El símbolo «Giro» en 3D: las tres barras del logo, extruidas, con sus colores exactos.
// Llegan girando hasta que encajan (una sola vez) y después siguen al ratón con suavidad.
// Se carga después del texto y solo pinta cuando hay algo que cambiar y el símbolo se ve.
import {
  AmbientLight,
  Color,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  Mesh,
  MeshPhongMaterial,
  NoToneMapping,
  PerspectiveCamera,
  Scene,
  Shape,
  SRGBColorSpace,
  WebGLRenderer,
} from 'three';

/** Medidas del SVG del logo (viewBox de 295): así el 3D en reposo coincide con la imagen fija. */
const LADO_SVG = 295;
const BARRAS = [
  { color: '#1F2430', x: -87.5, giro: 0 },
  { color: '#7C8B4A', x: -21.5, giro: 20 },
  { color: '#E3A93C', x: 48.5, giro: 40 },
];
const ANCHO = 40;
const ALTO = 136;
const BISEL = 5;
const FONDO = 22;
const ENTRADA_MS = 1900;
const RETRASO_MS = 140;

const rad = (g: number) => (g * Math.PI) / 180;
const salida = (t: number) => 1 - Math.pow(1 - t, 4);

export interface Opciones {
  /** «Reducir movimiento»: una sola imagen, quieta y ya encajada. */
  quieto: boolean;
}

export function montar(caja: HTMLElement, lienzo: HTMLCanvasElement, { quieto }: Opciones): boolean {
  let renderer: WebGLRenderer;
  try {
    const context = lienzo.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' });
    if (!context) return false; // Sin WebGL se queda el SVG.
    renderer = new WebGLRenderer({ canvas: lienzo, context, antialias: true, alpha: true });
  } catch {
    return false; // Sin WebGL se queda el SVG.
  }
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = NoToneMapping; // El mapeo de tonos lavaba el olivo y el albero.
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const escena = new Scene();
  // Luz repartida para que la cara de delante salga con el color exacto del logo: (ambiente + directa) / π = 1.
  escena.add(new AmbientLight(0xffffff, Math.PI * 0.62));
  const luz = new DirectionalLight(0xffffff, Math.PI * 0.38);
  luz.position.set(-0.6, 0.9, 2.2);
  escena.add(luz);

  // Una barra: un estadio de 40 × 136 contando el bisel, como en el SVG.
  const forma = new Shape();
  const r = ANCHO / 2 - BISEL;
  const recto = ALTO / 2 - ANCHO / 2;
  forma.absarc(0, recto, r, 0, Math.PI, false);
  forma.absarc(0, -recto, r, Math.PI, Math.PI * 2, false);
  const geo = new ExtrudeGeometry(forma, {
    depth: FONDO,
    bevelEnabled: true,
    bevelThickness: BISEL,
    bevelSize: BISEL,
    bevelSegments: 4,
    curveSegments: 18,
  });
  geo.translate(0, 0, -(FONDO + BISEL)); // La cara de delante en z = 0, como el plano del SVG.

  const simbolo = new Group();
  const piezas = BARRAS.map((b) => {
    const color = new Color(b.color);
    const m = new Mesh(geo, new MeshPhongMaterial({ color, shininess: 140, specular: new Color(0x0d0d0d) }));
    m.position.x = b.x;
    m.rotation.z = -rad(b.giro);
    simbolo.add(m);
    return m;
  });
  escena.add(simbolo);

  const camara = new PerspectiveCamera(24, 1, 10, 5000);

  // La cámara se ajusta a la forma de la caja: el símbolo ocupa lo mismo que el SVG con object-fit: contain.
  const ajusta = () => {
    const w = Math.max(1, caja.clientWidth);
    const h = Math.max(1, caja.clientHeight);
    renderer.setSize(w, h, false);
    camara.aspect = w / h;
    const s = Math.min(w, h);
    const altoVisible = (LADO_SVG * h) / s;
    camara.position.set(0, 0, altoVisible / 2 / Math.tan(rad(camara.fov / 2)));
    camara.lookAt(0, 0, 0);
    camara.updateProjectionMatrix();
  };

  // Estado del movimiento
  const destino = { x: 0, y: 0 };
  const ahora = { x: 0, y: 0 };
  let inicio = -1;
  let visible = true;
  let pidiendo = 0;
  let ultimo = 0;

  const pose = (t: number) => {
    piezas.forEach((p, i) => {
      const k = salida(Math.min(1, Math.max(0, (t - i * RETRASO_MS) / ENTRADA_MS)));
      const final = -rad(BARRAS[i].giro);
      p.rotation.z = final + (1 - k) * rad(150 + i * 55);
      p.position.y = (1 - k) * -60;
      p.position.z = (1 - k) * -120;
    });
    const k = salida(Math.min(1, t / (ENTRADA_MS + RETRASO_MS * 2)));
    simbolo.rotation.y = (1 - k) * 0.7 + ahora.x;
    simbolo.rotation.x = (1 - k) * -0.25 + ahora.y;
  };

  const entrando = (t: number) => t < ENTRADA_MS + RETRASO_MS * 2;

  const cuadro = (ms: number) => {
    pidiendo = 0;
    if (!visible || document.hidden) return;
    if (inicio < 0) inicio = ms;
    const dt = ultimo ? Math.min(64, ms - ultimo) : 16;
    ultimo = ms;
    const f = 1 - Math.exp(-dt / 140);
    ahora.x += (destino.x - ahora.x) * f;
    ahora.y += (destino.y - ahora.y) * f;
    const t = ms - inicio;
    pose(t);
    renderer.render(escena, camara);
    const quedaRaton = Math.abs(destino.x - ahora.x) + Math.abs(destino.y - ahora.y) > 0.0005;
    if (entrando(t) || quedaRaton) pide();
    else ultimo = 0;
  };

  const pide = () => {
    if (!pidiendo) pidiendo = requestAnimationFrame(cuadro);
  };

  const pintaQuieto = () => {
    pose(Infinity);
    renderer.render(escena, camara);
  };

  ajusta();
  new ResizeObserver(() => {
    ajusta();
    if (quieto || inicio >= 0) pintaQuieto();
    if (!quieto) pide();
  }).observe(caja);

  // Si el móvil se queda sin el contexto (pestaña dormida, poca memoria), vuelve el SVG.
  lienzo.addEventListener('webglcontextlost', () => caja.classList.remove('giro--listo', 'giro--espera'));

  if (quieto) {
    pintaQuieto();
    caja.classList.add('giro--listo');
    return true;
  }

  // Seguir al ratón (no al dedo: en el móvil, el símbolo se queda quieto después de encajar).
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      destino.x = (e.clientX / window.innerWidth - 0.5) * 0.9;
      destino.y = (e.clientY / window.innerHeight - 0.5) * 0.6;
      pide();
    },
    { passive: true },
  );

  // Pausa cuando no se ve.
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) pide();
  }).observe(caja);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) pide();
  });

  pose(0);
  renderer.render(escena, camara);
  caja.classList.replace('giro--espera', 'giro--listo') || caja.classList.add('giro--listo');
  pide();
  return true;
}
