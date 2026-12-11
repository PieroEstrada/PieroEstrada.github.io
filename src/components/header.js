import { qs, qsa, on } from '../lib/dom.js';

/** Header: resaltado de la sección activa, toggle de idioma y menú móvil. */
export function initHeader({ setLang }) {
  const offs = [];

  // Idioma
  const langBtn = qs('[data-lang-toggle]');
  offs.push(on(langBtn, 'click', () => setLang(langBtn.dataset.langToggle)));

  // Sección activa en la navegación
  const links = qsa('[data-nav]');
  const sections = [...new Set(links.map((a) => a.dataset.nav))]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const visible = new Map();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
      const current = sections.find((s) => visible.get(s.id))?.id;
      links.forEach((a) =>
        a.dataset.nav === current ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'),
      );
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((s) => io.observe(s));
  offs.push(() => io.disconnect());

  // Menú móvil
  const toggle = qs('[data-menu-toggle]');
  const menu = qs('#mobile-menu');
  const setMenu = (open, { focusToggle = false } = {}) => {
    menu.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? toggle.dataset.labelClose : toggle.dataset.labelOpen);
    qs('[data-menu-icon="open"]', toggle).hidden = open;
    qs('[data-menu-icon="close"]', toggle).hidden = !open;
    if (focusToggle) toggle.focus();
  };
  offs.push(on(toggle, 'click', () => setMenu(menu.hidden)));
  offs.push(on(menu, 'click', (e) => e.target.closest('a') && setMenu(false)));
  offs.push(
    on(document, 'keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) setMenu(false, { focusToggle: true });
    }),
  );
  const desktop = window.matchMedia('(min-width: 1024px)');
  offs.push(on(desktop, 'change', (e) => e.matches && setMenu(false)));

  return () => offs.forEach((fn) => fn());
}
