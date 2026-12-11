import { esc, join, extLink } from '../lib/dom.js';
import { links } from '../content.js';
import { icons } from '../components/icons.js';

// Posiciones de los chips flotantes alrededor del núcleo (en % del contenedor) y su profundidad.
const CHIP_POS = [
  { x: 4, y: 14, d: 0.9 },
  { x: 70, y: 6, d: 0.6 },
  { x: 72, y: 60, d: 1.1 },
  { x: 2, y: 66, d: 0.7 },
  { x: 30, y: -3, d: 0.5 },
];

// Degradado letra por letra (violeta → azul → lima): cada letra tiene su color propio porque
// background-clip: text no se lleva bien con letras transformadas por la animación.
const STOPS = [
  [167, 139, 250],
  [96, 165, 250],
  [198, 255, 61],
];
const mix = (t) => {
  const seg = Math.min(STOPS.length - 2, Math.floor(t * (STOPS.length - 1)));
  const k = t * (STOPS.length - 1) - seg;
  const [a, b] = [STOPS[seg], STOPS[seg + 1]];
  return `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(' ')})`;
};

const letters = (word, offset, colored = false) =>
  join([...word], (ch, i, all) => {
    const c = colored ? `;--c:${mix(all.length > 1 ? i / (all.length - 1) : 0)}` : '';
    return `<span class="hero-char" style="--ci:${offset + i}${c}">${esc(ch)}</span>`;
  });

export function renderHero(t) {
  const h = t.hero;
  const [first, last] = h.name;
  return `
  <section id="inicio" class="hero" aria-labelledby="hero-title" data-hero>
    <canvas class="hero-canvas" aria-hidden="true" data-particles></canvas>
    <div class="hero-aurora" aria-hidden="true"><i></i><i></i><i></i></div>

    <div class="container-page hero-grid">
      <div class="hero-copy">
        <p class="hero-eyebrow intro" style="--d:0">
          <span class="status is-live">${esc(h.eyebrow)}</span>
        </p>
        <h1 id="hero-title" class="hero-title">
          <span class="sr-only">${esc(`${first} ${last}.`)} ${esc(h.role)}.</span>
          <span class="hero-name" aria-hidden="true">
            <span class="hero-word">${letters(first.toUpperCase(), 0)}</span>
            <span class="hero-word hero-word--grad">${letters(last.toUpperCase(), first.length, true)}</span>
          </span>
        </h1>
        <p class="hero-role intro" style="--d:5" aria-hidden="true">
          <span class="hero-role-bracket">&lt;</span>${esc(h.roleTag)}<span class="hero-role-bracket"> /&gt;</span>
        </p>
        <p class="hero-sub intro" style="--d:6">${esc(h.subtitle)}</p>
        <p class="hero-intro intro" style="--d:7">${esc(h.intro)}</p>
        <div class="intro mt-9 flex flex-wrap gap-3" style="--d:8">
          <a class="btn btn-primary btn-lg" href="#proyectos" data-magnetic><span>${esc(h.primary)}</span>${icons.arrowDown()}</a>
          <a class="btn btn-ghost btn-lg" href="${links.cv}" download data-magnetic>${icons.download()}<span>${esc(h.secondary)}</span></a>
        </div>
        <ul class="intro hero-links" style="--d:9">
          <li>${extLink(links.github, `${icons.github()}<span>GitHub</span>`, t, 'hero-link')}</li>
          <li>${extLink(links.linkedin, `${icons.linkedin()}<span>LinkedIn</span>`, t, 'hero-link')}</li>
          <li><button type="button" class="hero-link" data-email>${icons.mail()}<span>${esc(t.ui.emailCta)}</span></button></li>
        </ul>
      </div>

      <div class="hero-visual" aria-hidden="true" data-depth-root>
        <div class="core" data-depth="0.35">
          <div class="core-glow"></div>
          <div class="core-rings">
            <i class="ring ring-1"></i><i class="ring ring-2"></i><i class="ring ring-3"></i>
          </div>
          <div class="core-orb"><span>&lt;/&gt;</span></div>
        </div>
        ${join(
          h.chips,
          (c, i) => {
            const p = CHIP_POS[i % CHIP_POS.length];
            return `<span class="float-chip" style="left:${p.x}%;top:${p.y}%;--fd:${i}" data-depth="${p.d}"><i></i>${esc(c)}</span>`;
          },
        )}
        <div class="hero-stats" data-depth="0.8">
          ${join(
            h.stats,
            (s) => `<div class="hero-stat"><b class="nums">${esc(s.value)}</b><span>${esc(s.label)}</span></div>`,
          )}
        </div>
      </div>
    </div>

    <a href="#proyectos" class="scroll-cue intro" style="--d:10" aria-label="${esc(h.primary)}">
      <span class="scroll-mouse" aria-hidden="true"><i></i></span>
      <span class="label-mono" aria-hidden="true">${esc(t.ui.scroll)}</span>
    </a>
  </section>`;
}
