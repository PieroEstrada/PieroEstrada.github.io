// Profundidad del hero: las capas con data-depth se desplazan según la posición del cursor.
import { qs, qsa, on } from '../lib/dom.js';
import { allowPointerMotion } from '../lib/motion.js';

const RANGE = 26; // px máximos para depth = 1

export function initDepth() {
  const hero = qs('[data-hero]');
  if (!hero || !allowPointerMotion()) return () => {};
  const layers = qsa('[data-depth]', hero);
  let tx = 0;
  let ty = 0;
  let x = 0;
  let y = 0;
  let raf = 0;

  const tick = () => {
    x += (tx - x) * 0.08;
    y += (ty - y) * 0.08;
    layers.forEach((el) => {
      const d = Number(el.dataset.depth);
      el.style.translate = `${(x * d * RANGE).toFixed(2)}px ${(y * d * RANGE).toFixed(2)}px`;
    });
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => {
    if (!raf) raf = requestAnimationFrame(tick);
  };

  const offs = [
    on(hero, 'pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      kick();
    }),
    on(hero, 'pointerleave', () => {
      tx = 0;
      ty = 0;
      kick();
    }),
  ];
  return () => {
    offs.forEach((fn) => fn());
    cancelAnimationFrame(raf);
    layers.forEach((el) => (el.style.translate = ''));
  };
}
