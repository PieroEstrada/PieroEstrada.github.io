// Campo de partículas del hero en <canvas> 2D: puntos que derivan lentamente y se conectan
// cerca del cursor. Pocas partículas en móvil, se pausa fuera de pantalla o con la pestaña oculta,
// y con reduced motion se dibuja un solo cuadro estático.
import { qs, on } from '../lib/dom.js';
import { prefersReducedMotion, hasFinePointer } from '../lib/motion.js';

const COLORS = ['167,139,250', '96,165,250', '200,255,61', '255,138,61'];
const LINK = 120;

export function initParticles() {
  const canvas = qs('[data-particles]');
  if (!canvas || !canvas.getContext) return () => {};
  const ctx = canvas.getContext('2d');
  const reduced = prefersReducedMotion();
  const fine = hasFinePointer();
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let w = 0;
  let h = 0;
  let parts = [];
  let raf = 0;
  let visible = true;
  const mouse = { x: -9999, y: -9999 };
  const offs = [];

  const seed = () => {
    const area = w * h;
    const count = Math.round(Math.min(fine ? 90 : 36, area / (fine ? 15000 : 22000)));
    parts = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.18,
      vy: (Math.random() - 0.5) * 0.18,
      r: Math.random() * 1.6 + 0.4,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      a: Math.random() * 0.5 + 0.25,
    }));
  };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
    if (reduced) draw();
  };

  const draw = () => {
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      if (!reduced) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < -10) p.x = w + 10;
        else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        else if (p.y > h + 10) p.y = -10;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.c},${p.a})`;
      ctx.fill();
      // Líneas solo hacia el cursor: barato (O(n)) y le da vida al movimiento del mouse.
      const dx = p.x - mouse.x;
      const dy = p.y - mouse.y;
      const d = Math.hypot(dx, dy);
      if (d < LINK * 1.6) {
        ctx.strokeStyle = `rgba(${p.c},${(1 - d / (LINK * 1.6)) * 0.45})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.stroke();
      }
    }
  };

  const loop = () => {
    draw();
    raf = visible && !document.hidden ? requestAnimationFrame(loop) : 0;
  };
  const start = () => {
    if (!raf && !reduced && visible && !document.hidden) raf = requestAnimationFrame(loop);
  };

  const ro = new ResizeObserver(resize);
  ro.observe(canvas);
  offs.push(() => ro.disconnect());

  if (!reduced) {
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      start();
    });
    io.observe(canvas);
    offs.push(() => io.disconnect());
    offs.push(on(document, 'visibilitychange', start));
    if (fine) {
      const hero = canvas.parentElement;
      offs.push(
        on(hero, 'pointermove', (e) => {
          const r = canvas.getBoundingClientRect();
          mouse.x = e.clientX - r.left;
          mouse.y = e.clientY - r.top;
        }),
      );
      offs.push(on(hero, 'pointerleave', () => ((mouse.x = -9999), (mouse.y = -9999))));
    }
    // Arranca cuando la página terminó de cargar: no compite con el primer render.
    if (document.readyState === 'complete') start();
    else offs.push(on(window, 'load', start, { once: true }));
  }

  return () => {
    offs.forEach((fn) => fn());
    cancelAnimationFrame(raf);
    raf = 0;
  };
}
