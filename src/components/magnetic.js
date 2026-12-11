import { qsa, on } from '../lib/dom.js';
import { allowPointerMotion } from '../lib/motion.js';

const MAX_X = 6;
const MAX_Y = 4;
const clamp = (v, m) => Math.max(-m, Math.min(m, v));

/** Micro-interacción magnética sutil en botones marcados con data-magnetic. */
export function initMagnetic() {
  if (!allowPointerMotion()) return () => {};
  const offs = [];
  qsa('[data-magnetic]').forEach((el) => {
    offs.push(
      on(el, 'pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = clamp((e.clientX - r.left - r.width / 2) * 0.25, MAX_X);
        const y = clamp((e.clientY - r.top - r.height / 2) * 0.35, MAX_Y);
        el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      }),
    );
    offs.push(on(el, 'pointerleave', () => (el.style.transform = '')));
  });
  return () => offs.forEach((fn) => fn());
}
