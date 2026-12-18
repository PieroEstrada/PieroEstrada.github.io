import { esc, join, extLink } from '../lib/dom.js';
import { icons } from '../components/icons.js';
import { renderFrame } from '../components/frame.js';
import { renderCompare } from '../components/compare.js';
import { renderCarousel } from '../components/carousel.js';
import { renderCount } from '../components/counter.js';
import { sectionHead, words } from './shared.js';

const pad = (n) => String(n).padStart(2, '0');

const status = (s) => `<p class="status${s.live ? ' is-live' : ''}">${esc(s.label)}</p>`;

const paragraphs = (list = [], cls = 'mt-4 text-muted') => join(list, (b) => `<p class="${cls}">${esc(b)}</p>`);

const stackTags = (p, t) =>
  `<div class="mt-7">
    <p class="sr-only">${esc(t.projects.stackLabel)}:</p>
    <ul class="tags">${join(p.stack.split(' · '), (s) => `<li class="tag">${esc(s)}</li>`)}</ul>
  </div>`;

const buttons = (p, t, primaryFirst = true) =>
  p.links?.length
    ? `<div class="mt-8 flex flex-wrap gap-3">${join(p.links, (l, i) =>
        extLink(
          l.href,
          `<span>${esc(l.label)}</span>${icons.arrowUpRight()}`,
          t,
          `btn ${i === 0 && primaryFirst ? 'btn-primary' : 'btn-ghost'}`,
        ).replace('<a ', '<a data-magnetic '),
      )}</div>`
    : '';

const metrics = (p) =>
  p.metrics?.length
    ? `<dl class="metrics">${join(
        p.metrics,
        (m) => `
        <div class="metric">
          <dt class="label-mono">${esc(m.label)}</dt>
          <dd class="metric-value">${m.value ? `<span class="nums">${esc(m.value)}</span>` : renderCount(m)}</dd>
        </div>`,
      )}</dl>`
    : '';

const featureList = (p) =>
  p.features?.length
    ? `<h4 class="mt-9 label-mono">${esc(p.featuresLabel)}</h4>
       <ul class="feature-list">${join(p.features, (f) => `<li>${esc(f)}</li>`)}</ul>`
    : '';

const shotAlt = (p, s, t) => `${t.ui.shotAlt} ${p.name}: ${s.caption}`;

/** Mapa esquemático con las funciones reales del sistema (cuando todavía no hay capturas). */
function moduleMap(p, t) {
  return `
  <div class="tilt">
    <div class="frame module-map" data-tilt>
      <div class="frame-bar" aria-hidden="true">
        <span class="frame-dots"><i></i><i></i><i></i></span>
        <span class="truncate font-mono text-xs text-muted">${esc(p.host || '')}</span>
      </div>
      <div class="mm-body">
        <p class="label-mono mm-title">${esc(t.ui.moduleMap)}</p>
        <ul class="mm-grid">
          ${join(
            p.features,
            (f, i) => `
            <li class="mm-tile" style="--d:${i}">
              <span class="nums mm-index">${pad(i + 1)}</span>
              <span class="mm-name">${esc(f)}</span>
            </li>`,
          )}
        </ul>
      </div>
    </div>
  </div>
  <p class="mt-4 label-mono">${esc(t.ui.moduleMapNote)}</p>`;
}

const SERVICE_ICONS = ['globe', 'layers', 'bolt', 'chart'];

function servicesMap(p, t) {
  return `
  <div class="services-map glass">
    <div class="services-orbit" aria-hidden="true"><i></i><i></i></div>
    <p class="label-mono">${esc(t.ui.servicesMap)}</p>
    <ul class="services-grid">
      ${join(
        p.services,
        (s, i) => `
        <li class="service" data-spot>
          <span class="service-icon">${icons[SERVICE_ICONS[i % SERVICE_ICONS.length]](22)}</span>
          <h4 class="mt-5 font-display text-xl font-bold">${esc(s.name)}</h4>
          <p class="mt-1 text-[0.9375rem] text-muted">${esc(s.desc)}</p>
        </li>`,
      )}
    </ul>
  </div>`;
}

/** Elige la mejor presentación según las capturas que existen de verdad en public/img/. */
function visual(p, t, ctx) {
  const shots = (p.shots || []).filter((s) => ctx.images?.[s.file]);
  if (shots.length > 1 || (p.carousel && shots.length)) {
    const slides = shots.map((s) => ({ ...s, alt: shotAlt(p, s, t) }));
    const c = p.carousel || { label: p.name };
    return renderCarousel({ id: `carousel-${p.id}`, host: p.host, ...c, slides }, t, ctx);
  }
  if (shots.length === 1) {
    const s = shots[0];
    return renderFrame({ file: s.file, host: p.host, alt: shotAlt(p, s, t) }, t, ctx);
  }
  if (p.services) return servicesMap(p, t);
  if (p.features?.length) return moduleMap(p, t);
  return renderFrame({ host: p.host }, t, ctx);
}

/** Proyecto principal: caso de estudio grande con su color de acento. */
function feature(p, t, ctx, i) {
  const vis = visual(p, t, ctx);
  // Si las funciones ya se muestran en el mapa de módulos, no se repiten en el texto.
  const showsFeatures = vis.includes('module-map');
  return `
  <article id="proyecto-${p.id}" class="feature accent-${p.accent}${i % 2 ? ' is-flipped' : ''}" aria-labelledby="p-${p.id}" data-spot>
    <div class="feature-bg" aria-hidden="true"></div>
    <span class="feature-index nums" aria-hidden="true" data-parallax="0.08">${pad(i + 1)}</span>
    <div class="feature-grid">
      <div class="feature-copy" data-reveal>
        <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span class="feature-num nums" aria-hidden="true">${pad(i + 1)}</span>
          ${status(p.status)}
        </div>
        ${p.kicker ? `<p class="mt-6 label-mono accent-text">${esc(p.kicker)}</p>` : ''}
        <h3 id="p-${p.id}" tabindex="-1" class="feature-title">${words(p.name)}</h3>
        <p class="mt-5 text-lg md:text-xl">${esc(p.summary)}</p>
        ${paragraphs(p.body)}
        ${metrics(p)}
        ${showsFeatures ? '' : featureList(p)}
        ${stackTags(p, t)}
        ${buttons(p, t)}
      </div>
      <div class="feature-visual" data-reveal style="--d:2">${vis}</div>
    </div>
    ${
      p.compare
        ? `<div class="feature-compare" data-reveal>
            <h4 class="font-display text-2xl font-bold md:text-3xl">${esc(p.compare.heading)}</h4>
            <p class="mt-2 mb-6 text-muted">${esc(p.compare.intro)}</p>
            ${renderCompare(p.compare, `compare-${p.id}`)}
          </div>`
        : ''
    }
  </article>`;
}

/** Sitios para clientes: tarjetas con captura (fila deslizable en móvil, cuadrícula en escritorio). */
function row(p, t, ctx) {
  return `
  <article id="proyecto-${p.id}" class="more-block" aria-labelledby="p-${p.id}">
    <div class="grid gap-6 lg:grid-cols-12 lg:items-end" data-reveal>
      <div class="lg:col-span-6">
        ${status(p.status)}
        <h3 id="p-${p.id}" tabindex="-1" class="mt-4 font-display text-3xl font-extrabold md:text-5xl">${esc(p.name)}</h3>
      </div>
      <div class="lg:col-span-5 lg:col-start-8">
        <p class="text-lg">${esc(p.summary)}</p>
      </div>
    </div>
    <ul class="site-grid mt-10" aria-label="${esc(p.rowLabel)}">
      ${join(
        p.sites,
        (s, i) => `
        <li class="site-card glass" data-reveal data-spot style="--d:${i}">
          ${ctx.images?.[s.file] ? renderFrame({ file: s.file, host: s.domain, alt: `${t.ui.shotAlt} ${s.domain}` }, t, ctx) : ''}
          <h4 class="${ctx.images?.[s.file] ? 'mt-5' : 'mt-1.5'} font-mono text-[0.9375rem] text-ink">${esc(s.domain)}</h4>
          <p class="mt-2 grow text-[0.9375rem] text-muted">${esc(s.desc)}</p>
          <p class="mt-4">${extLink(
            s.href,
            `${esc(p.visit)}<span class="sr-only">: ${esc(s.domain)}</span> ${icons.arrowUpRight(14)}`,
            t,
            'u-link inline-flex items-center gap-1 text-[0.9375rem] font-semibold accent-text',
          )}</p>
        </li>`,
      )}
    </ul>
    ${stackTags(p, t)}
  </article>`;
}

/** Proyectos secundarios: tarjetas compactas. */
function compact(p, t, ctx, i) {
  const s = p.shots?.find((x) => ctx.images?.[x.file]);
  return `
  <article id="proyecto-${p.id}" class="compact-card glass" aria-labelledby="p-${p.id}" data-reveal data-spot style="--d:${i}">
    ${s ? `<figure class="mb-7">${renderFrame({ file: s.file, host: p.host, alt: shotAlt(p, s, t) }, t, ctx)}</figure>` : `<div class="compact-art" aria-hidden="true">${icons.code(40)}</div>`}
    ${status(p.status)}
    <h3 id="p-${p.id}" tabindex="-1" class="mt-4 font-display text-3xl font-extrabold">${esc(p.name)}</h3>
    <p class="mt-4 text-lg">${esc(p.summary)}</p>
    ${paragraphs(p.body)}
    ${stackTags(p, t)}
    ${buttons(p, t, false)}
  </article>`;
}

export function renderProjects(t, ctx) {
  const items = t.projects.items;
  const featured = items.filter((p) => p.layout === 'feature');
  const rows = items.filter((p) => p.layout === 'row');
  const compacts = items.filter((p) => p.layout === 'compact');
  return `
  <section id="proyectos" class="section" aria-labelledby="proyectos-title">
    <div class="container-page">
      ${sectionHead('proyectos', { index: '01', kicker: t.projects.kicker, title: t.projects.title, intro: t.projects.intro })}
      <div class="features">${join(featured, (p, i) => feature(p, t, ctx, i))}</div>
      <div class="more">
        <p class="kicker" data-reveal><span class="kicker-line" aria-hidden="true"></span>${esc(t.projects.moreTitle)}</p>
        ${join(rows, (p) => row(p, t, ctx))}
        <div class="mt-16 grid gap-6 lg:grid-cols-2">${join(compacts, (p, i) => compact(p, t, ctx, i))}</div>
      </div>
    </div>
  </section>`;
}
