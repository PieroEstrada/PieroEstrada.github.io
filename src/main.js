// Fuentes autoalojadas, solo subset latino y los pesos que se usan.
import '@fontsource/bricolage-grotesque/latin-700.css';
import '@fontsource/bricolage-grotesque/latin-800.css';
import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/jetbrains-mono/latin-400.css';
import './styles/main.css';

import images from 'virtual:img-manifest';
import { content } from './content.js';
import { renderApp } from './sections/index.js';
import { detectLang, saveLang } from './lib/i18n.js';
import { qs } from './lib/dom.js';
import { initHeader } from './components/header.js';
import { initDiagram } from './components/diagram.js';
import { initMagnetic } from './components/magnetic.js';
import { initCounters } from './components/counter.js';
import { initTilt } from './components/frame.js';
import { initCompare } from './components/compare.js';
import { initContactForm } from './components/contactForm.js';
import { initPalette } from './components/palette.js';
import { initPrivateContact } from './components/privateContact.js';
import { initCarousel } from './components/carousel.js';
import { initReveal } from './components/reveal.js';
import { initScrollFx } from './components/scrollfx.js';
import { initParticles } from './components/particles.js';
import { initDepth } from './components/depth.js';
import { initCursor } from './components/cursor.js';

const root = document.documentElement;
root.classList.add('js', 'app-ready'); // app-ready: el JS cargó y los revelados al hacer scroll funcionarán

// Comportamientos que dependen del DOM renderizado; cada uno devuelve su función de limpieza.
const behaviors = [
  initHeader,
  initReveal,
  initScrollFx,
  initParticles,
  initDepth,
  initDiagram,
  initMagnetic,
  initCounters,
  initTilt,
  initCompare,
  initCarousel,
  initContactForm,
  initPalette,
  initPrivateContact,
];
let cleanups = [];
let lang = 'es';

function applyMeta(t) {
  root.lang = lang;
  document.title = t.meta.title;
  qs('meta[name="description"]').setAttribute('content', t.meta.description);
  qs('meta[property="og:locale"]').setAttribute('content', t.meta.ogLocale);
  qs('#skip-link').textContent = t.ui.skip;
}

function mount({ render }) {
  cleanups.forEach((fn) => fn && fn());
  const t = content[lang];
  if (render) {
    const parts = renderApp(t, { images, lang });
    qs('#site-header').innerHTML = parts.header;
    qs('#main').innerHTML = parts.main;
    qs('#site-footer').innerHTML = parts.footer;
    qs('#palette-root').innerHTML = parts.palette;
  }
  applyMeta(t);
  const ctx = { t, lang, setLang };
  cleanups = behaviors.map((init) => init(ctx));
}

function setLang(next) {
  if (next === lang) return;
  lang = next;
  saveLang(lang);
  root.classList.add('intro-done'); // no repetir la entrada del hero al cambiar idioma
  mount({ render: true });
  qs('[data-lang-toggle]')?.focus();
}

lang = detectLang();
// El HTML llega prerenderizado en español: solo se vuelve a renderizar si hace falta.
mount({ render: lang !== 'es' });
initCursor();
