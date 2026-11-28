// Los esquemas de «cómo funciona» (src/components/esquemas/). Cada uno es un <figure data-esquema>.
// - Entrar al llegar: como [data-entra], recibe «on» al verse y cada esquema anima a sus piezas desde su CSS.
//   Solo con movimiento («mov» en <html>); sin él, o con «pausa», el CSS enseña directamente el estado final.
// - Los pies: cada [data-paso="n"] es un <button>. Al pasar, enfocar o pulsar, se encienden las partes del dibujo
//   con [data-parte] que incluyen «n». Pulsar lo deja fijo (aria-pressed) hasta volver a pulsar. Al pasar por una
//   parte del dibujo se enciende también su pie. Con las flechas se va de un pie a otro.
// - Al entrar se avisa con el evento «esquema:entra», para los que tienen algo más que hacer (el antes y después).
//   Las láminas de Cristal llevan su propio vigía, una a una, porque la figura entera es más alta que la pantalla.

const clases = document.documentElement.classList;
/** Hay movimiento: lo permite el sistema y no se ha parado. */
export const vivo = () => clases.contains('mov') && !clases.contains('pausa');

const figuras = [...document.querySelectorAll<HTMLElement>('[data-esquema]')];

for (const fig of figuras) {
  const pies = [...fig.querySelectorAll<HTMLButtonElement>('[data-paso]')];
  const partes = [...fig.querySelectorAll<Element>('[data-parte]')];
  if (!pies.length) continue;
  let fijo: string | null = null;

  const enciende = (n: string | null) => {
    if (n) fig.dataset.activo = n;
    else delete fig.dataset.activo;
    for (const p of partes) p.classList.toggle('activo', !!n && (p.getAttribute('data-parte') ?? '').split(' ').includes(n));
    for (const b of pies) b.classList.toggle('activo', b.dataset.paso === n);
  };
  const fija = (n: string | null) => {
    fijo = n;
    for (const b of pies) b.setAttribute('aria-pressed', String(b.dataset.paso === n));
    enciende(n);
  };

  pies.forEach((b, i) => {
    const n = b.dataset.paso ?? null;
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', () => fija(fijo === n ? null : n));
    b.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && enciende(n));
    b.addEventListener('pointerleave', (e) => e.pointerType === 'mouse' && enciende(fijo));
    b.addEventListener('focus', () => enciende(n));
    b.addEventListener('blur', () => enciende(fijo));
    b.addEventListener('keydown', (e) => {
      const salto = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!salto) return;
      const otro = pies[i + salto];
      if (!otro) return;
      e.preventDefault();
      otro.focus();
    });
  });

  // Al pasar el ratón por el dibujo se enciende el paso de esa parte (el primero, si es de varios).
  for (const p of partes) {
    if (p.closest('[data-paso]')) continue;
    const n = (p.getAttribute('data-parte') ?? '').split(' ')[0];
    p.addEventListener('pointerenter', (e) => (e as PointerEvent).pointerType === 'mouse' && enciende(n));
    p.addEventListener('pointerleave', (e) => (e as PointerEvent).pointerType === 'mouse' && enciende(fijo));
  }
}

// --- Parar el movimiento a mitad ---
// Al pulsar «Parar el movimiento», lo que estaba entrando salta a su estado final (las transiciones ya
// lanzadas no se cortan solas al cambiar el CSS).
new MutationObserver(() => {
  if (!clases.contains('pausa')) return;
  for (const fig of figuras) {
    for (const a of fig.getAnimations({ subtree: true })) {
      try {
        a.finish();
      } catch {
        a.cancel();
      }
    }
    if (fig.classList.contains('on')) fig.classList.add('hecho');
  }
}).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

// --- Entrar al llegar ---
// Al acabar la entrada («hecho», a los data-dura milisegundos) se quitan sus retardos, para que encender
// una parte con los pies responda al momento.
const entra = (fig: HTMLElement) => {
  fig.classList.add('on');
  fig.dispatchEvent(new CustomEvent('esquema:entra'));
  setTimeout(() => fig.classList.add('hecho'), Number(fig.dataset.dura ?? 5000));
};
if (clases.contains('mov') && 'IntersectionObserver' in window) {
  const ojo = new IntersectionObserver(
    (entradas) =>
      entradas.forEach((e) => {
        if (!e.isIntersecting) return;
        ojo.unobserve(e.target);
        entra(e.target as HTMLElement);
      }),
    { threshold: 0.35 },
  );
  figuras.forEach((f) => ojo.observe(f));
} else figuras.forEach(entra);
