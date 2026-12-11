import { qsa } from '../lib/dom.js';

/**
 * Revelado progresivo: los elementos con data-reveal reciben .is-in al entrar en pantalla.
 * Sin JS, el CSS los deja visibles (las clases de estado inicial solo aplican con .js).
 */
export function initReveal() {
  const els = qsa('[data-reveal]');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return () => {};
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      }),
    { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
  );
  els.forEach((el) => io.observe(el));
  return () => io.disconnect();
}
