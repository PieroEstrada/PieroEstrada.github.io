import { esc, join, qsa, qs, on } from '../lib/dom.js';
import { icons } from './icons.js';

/**
 * Comparador Antes/Después: dos paneles a ancho completo; el de "antes" se recorta con
 * clip-path: inset() (el texto nunca se deforma). Lo controla un <input type="range"> real.
 */
export function renderCompare(c, id) {
  const start = 50;
  return `
  <div class="compare" data-compare style="--pos:${start}%">
    <div class="compare-panel bg-surface-2 p-5 sm:p-7">
      <div class="ml-auto flex w-1/2 flex-col gap-3 pl-4 sm:pl-6">
        <p class="status is-live">${esc(c.after.label)}</p>
        <p class="font-display text-[1.625rem] font-extrabold leading-none text-ink sm:text-4xl">${esc(c.after.title)}</p>
        ${join(c.after.lines, (l) => `<p class="text-sm text-muted sm:text-[0.9375rem]">${esc(l)}</p>`)}
        <ol class="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-accent-soft">
          ${join(c.after.flow, (s, i) => `<li>${i ? '<span aria-hidden="true" class="mr-2 text-muted">→</span>' : ''}${esc(s)}</li>`)}
        </ol>
        <p class="font-mono text-xs text-muted">${esc(c.after.versions)}</p>
      </div>
    </div>
    <div class="compare-panel compare-before frame-empty-bg bg-surface p-5 sm:p-7">
      <div class="flex w-1/2 flex-col gap-3 pr-4 sm:pr-6">
        <p class="status">${esc(c.before.label)}</p>
        <p class="font-display text-[1.625rem] font-extrabold leading-none text-muted sm:text-4xl">${esc(c.before.title)}</p>
        <p class="text-sm text-muted sm:text-[0.9375rem]">${esc(c.before.time)}</p>
      </div>
    </div>
    <div class="compare-divider" aria-hidden="true"><span class="compare-handle">${icons.drag(20)}</span></div>
    <label for="${id}" class="sr-only">${esc(c.rangeLabel)}</label>
    <input id="${id}" class="compare-range" type="range" min="0" max="100" step="1" value="${start}" aria-valuetext="${esc(c.valueText(start))}" data-compare-range />
  </div>`;
}

export function initCompare({ t }) {
  const offs = [];
  qsa('[data-compare]').forEach((box) => {
    const input = qs('[data-compare-range]', box);
    const project = t.projects.items.find((p) => p.compare);
    const update = () => {
      const v = Number(input.value);
      box.style.setProperty('--pos', `${v}%`);
      input.setAttribute('aria-valuetext', project.compare.valueText(v));
    };
    offs.push(on(input, 'input', update));
    update();
  });
  return () => offs.forEach((fn) => fn());
}
