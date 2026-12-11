// Paleta de comandos (Ctrl/Cmd+K): <dialog> modal con combobox + listbox.
import { esc, qs, on } from '../lib/dom.js';
import { links } from '../content.js';
import { icons } from './icons.js';
import { prefersReducedMotion } from '../lib/motion.js';

export function renderPalette(t) {
  const p = t.palette;
  return `
  <dialog class="palette" id="palette" role="dialog" aria-modal="true" aria-labelledby="palette-title">
    <h2 id="palette-title" class="sr-only">${esc(p.title)}</h2>
    <div class="flex items-center gap-3 border-b border-line px-4 focus-within:border-accent-soft">
      <span class="text-muted">${icons.search(18)}</span>
      <input id="palette-input" type="text" role="combobox" aria-expanded="true" aria-controls="palette-list"
        aria-autocomplete="list" aria-labelledby="palette-title" autocomplete="off" spellcheck="false"
        placeholder="${esc(p.placeholder)}" class="h-14 min-w-0 flex-1 bg-transparent text-base text-ink placeholder:text-muted focus-visible:outline-none" />
      <button type="button" class="btn btn-ghost btn-sm font-mono text-xs" data-palette-close aria-label="${esc(p.close)} (Esc)">Esc</button>
    </div>
    <ul id="palette-list" role="listbox" aria-labelledby="palette-title" class="max-h-[min(20rem,55dvh)] overflow-y-auto p-2"></ul>
    <p class="border-t border-line px-4 py-2.5 font-mono text-xs text-muted" aria-hidden="true">${esc(p.hint)}</p>
  </dialog>`;
}

const normalize = (s) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

function buildItems(t) {
  const g = t.palette.groups;
  return [
    ...t.projects.items.map((p) => ({
      label: p.name,
      group: g.project,
      section: `proyecto-${p.id}`,
      focus: `p-${p.id}`,
    })),
    ...t.ui.nav
      .filter((n) => n.id !== 'proyectos')
      .map((n) => ({ label: n.label, group: g.section, section: n.id, focus: `${n.id}-title` })),
    { label: t.palette.downloadCv, group: g.action, download: true },
  ];
}

export function initPalette({ t }) {
  const dialog = qs('#palette');
  if (!dialog) return () => {};
  const input = qs('#palette-input', dialog);
  const list = qs('#palette-list', dialog);
  const closeBtn = qs('[data-palette-close]', dialog);
  const openers = document.querySelectorAll('[data-palette-open]');
  const items = buildItems(t);
  const offs = [];
  let visible = items;
  let active = 0;
  let opener = null;
  let restoreFocus = true;

  // Atajo mostrado según la plataforma.
  const isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  document.querySelectorAll('[data-shortcut]').forEach((k) => (k.textContent = isMac ? '⌘ K' : 'Ctrl K'));

  const paint = () => {
    if (!visible.length) {
      list.innerHTML = `<li class="px-3 py-6 text-center text-muted" role="presentation">${esc(t.palette.empty)}</li>`;
      input.removeAttribute('aria-activedescendant');
      return;
    }
    list.innerHTML = visible
      .map(
        (it, i) => `
        <li id="palette-opt-${i}" role="option" aria-selected="${i === active}" data-index="${i}"
          class="palette-option flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5">
          <span>${esc(it.label)}</span><span class="font-mono text-xs text-muted">${esc(it.group)}</span>
        </li>`,
      )
      .join('');
    highlight();
  };

  // Cambia la opción activa sin volver a pintar la lista.
  const highlight = () => {
    list.querySelectorAll('[role="option"]').forEach((li, i) => li.setAttribute('aria-selected', String(i === active)));
    input.setAttribute('aria-activedescendant', `palette-opt-${active}`);
    qs(`#palette-opt-${active}`, list)?.scrollIntoView({ block: 'nearest' });
  };

  const filter = () => {
    const q = normalize(input.value.trim());
    visible = q ? items.filter((it) => normalize(`${it.label} ${it.group}`).includes(q)) : items;
    active = 0;
    paint();
  };

  const open = () => {
    if (dialog.open) return;
    opener = document.activeElement;
    restoreFocus = true;
    input.value = '';
    filter();
    dialog.showModal();
    input.focus();
  };
  const close = () => dialog.open && dialog.close();

  const run = (it) => {
    if (!it) return;
    restoreFocus = false;
    close();
    if (it.download) {
      const a = Object.assign(document.createElement('a'), { href: links.cv, download: '' });
      document.body.append(a);
      a.click();
      a.remove();
      opener?.focus();
      return;
    }
    const target = document.getElementById(it.section);
    target?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', `#${it.section}`);
    document.getElementById(it.focus)?.focus({ preventScroll: true });
  };

  offs.push(on(dialog, 'close', () => restoreFocus && opener?.focus()));
  offs.push(on(input, 'input', filter));
  offs.push(
    on(input, 'keydown', (e) => {
      const n = visible.length;
      if (e.key === 'ArrowDown' && n) {
        e.preventDefault();
        active = (active + 1) % n;
        highlight();
      } else if (e.key === 'ArrowUp' && n) {
        e.preventDefault();
        active = (active - 1 + n) % n;
        highlight();
      } else if (e.key === 'Home' && n && !input.value) {
        active = 0;
        highlight();
      } else if (e.key === 'End' && n && !input.value) {
        active = n - 1;
        highlight();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        run(visible[active]);
      }
    }),
  );
  // Focus trap: el Tab circula solo entre el buscador y el botón de cerrar.
  offs.push(
    on(dialog, 'keydown', (e) => {
      if (e.key !== 'Tab') return;
      e.preventDefault();
      (document.activeElement === input ? closeBtn : input).focus();
    }),
  );
  offs.push(
    on(list, 'click', (e) => {
      const li = e.target.closest('[data-index]');
      if (li) run(visible[Number(li.dataset.index)]);
    }),
  );
  offs.push(
    on(list, 'mousemove', (e) => {
      const li = e.target.closest('[data-index]');
      if (li && Number(li.dataset.index) !== active) {
        active = Number(li.dataset.index);
        highlight();
      }
    }),
  );
  // Clic fuera del panel: el evento llega al propio <dialog> (el backdrop).
  offs.push(on(dialog, 'click', (e) => e.target === dialog && close()));
  offs.push(on(closeBtn, 'click', close));
  openers.forEach((b) => offs.push(on(b, 'click', open)));
  offs.push(
    on(document, 'keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        dialog.open ? close() : open();
      }
    }),
  );

  return () => {
    offs.forEach((fn) => fn());
    if (dialog.open) {
      restoreFocus = false;
      dialog.close();
    }
  };
}
