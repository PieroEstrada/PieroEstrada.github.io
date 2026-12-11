import { LANGS } from '../content.js';

const KEY = 'lang';

/** Idioma inicial: el guardado, o el del navegador la primera vez. */
export function detectLang() {
  try {
    const saved = localStorage.getItem(KEY);
    if (LANGS.includes(saved)) return saved;
  } catch {
    /* almacenamiento bloqueado: se usa el del navegador */
  }
  const nav = (navigator.languages?.[0] || navigator.language || 'es').toLowerCase();
  return nav.startsWith('es') ? 'es' : 'en';
}

export function saveLang(lang) {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    /* sin persistencia: el idioma vale solo para esta visita */
  }
}
