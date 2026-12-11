// Cursor en escritorio: el puntero nativo se mantiene (usabilidad) y se suma un anillo que lo sigue
// con inercia y crece sobre elementos interactivos, más una luz ambiental. Además, las tarjetas con
// data-spot reciben la posición del cursor (--mx/--my) para su brillo interno.
// Solo con puntero fino y sin reduced motion. Se inicia una vez (no depende del idioma).
import { allowPointerMotion } from '../lib/motion.js';

const INTERACTIVE = 'a, button, [role="button"], input, textarea, label, summary, [data-node]';

export function initCursor() {
  if (!allowPointerMotion()) return;
  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(ring);
  const light = document.querySelector('.spotlight');

  let x = -100;
  let y = -100;
  let rx = -100;
  let ry = -100;
  let raf = 0;
  let spot = null;

  const tick = () => {
    rx += (x - rx) * 0.2;
    ry += (y - ry) * 0.2;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
    if (light) light.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    raf = Math.abs(x - rx) + Math.abs(y - ry) > 0.2 ? requestAnimationFrame(tick) : 0;
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return;
      x = e.clientX;
      y = e.clientY;
      ring.classList.add('is-on');
      light?.classList.add('is-on');
      if (!raf) raf = requestAnimationFrame(tick);

      const target = e.target instanceof Element ? e.target : null;
      ring.classList.toggle('is-hover', !!target?.closest(INTERACTIVE));

      const card = target?.closest('[data-spot]');
      if (card !== spot) {
        spot?.classList.remove('is-spot');
        spot = card;
        spot?.classList.add('is-spot');
      }
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty('--mx', `${x - r.left}px`);
        spot.style.setProperty('--my', `${y - r.top}px`);
      }
    },
    { passive: true },
  );
  window.addEventListener('pointerdown', () => ring.classList.add('is-down'));
  window.addEventListener('pointerup', () => ring.classList.remove('is-down'));
  document.documentElement.addEventListener('pointerleave', () => {
    ring.classList.remove('is-on');
    light?.classList.remove('is-on');
  });
}
