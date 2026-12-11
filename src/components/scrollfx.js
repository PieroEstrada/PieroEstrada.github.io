// Efectos ligados al scroll, todos en un único listener con requestAnimationFrame:
// - barra de progreso de lectura (header),
// - parallax vertical de elementos con data-parallax="factor" (solo escritorio y sin reduced motion),
// - relleno de la línea de tiempo de experiencia.
import { qs, qsa, on } from '../lib/dom.js';
import { prefersReducedMotion } from '../lib/motion.js';

export function initScrollFx() {
  const bar = qs('[data-scroll-progress]');
  const timeline = qs('[data-timeline]');
  const fill = qs('[data-timeline-fill]');
  const tlItems = qsa('[data-tl-item]');
  const reduced = prefersReducedMotion();
  const wide = window.matchMedia('(min-width: 768px)');
  const parallax = reduced ? [] : qsa('[data-parallax]');
  let raf = 0;

  const update = () => {
    raf = 0;
    const vh = window.innerHeight;
    const doc = document.documentElement;
    const max = doc.scrollHeight - vh;
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;

    if (parallax.length && wide.matches) {
      parallax.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < -200 || r.top > vh + 200) return;
        const offset = (r.top + r.height / 2 - vh / 2) * Number(el.dataset.parallax);
        el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      });
    }

    if (timeline && fill) {
      const r = timeline.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh * 0.6 - r.top) / r.height));
      fill.style.transform = `scaleY(${p.toFixed(3)})`;
      const edge = r.top + p * r.height;
      tlItems.forEach((it) => it.classList.toggle('is-passed', it.getBoundingClientRect().top + 24 <= edge));
    }
  };

  const schedule = () => {
    if (!raf) raf = requestAnimationFrame(update);
  };
  const offs = [on(window, 'scroll', schedule, { passive: true }), on(window, 'resize', schedule)];
  schedule();

  return () => {
    offs.forEach((fn) => fn());
    cancelAnimationFrame(raf);
    parallax.forEach((el) => (el.style.transform = ''));
  };
}
