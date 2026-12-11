import { qs, on } from '../lib/dom.js';
import { openWhatsapp } from '../lib/private-contact.js';

const FIELDS = ['name', 'contact', 'message'];

/** Formulario corto: abre WhatsApp con el texto codificado con encodeURIComponent. */
export function initContactForm({ t }) {
  const form = qs('[data-wa-form]');
  if (!form) return () => {};
  return on(form, 'submit', (e) => {
    e.preventDefault();
    const value = (k) => form.elements[k].value.trim();
    FIELDS.forEach((k) => form.elements[k].removeAttribute('aria-invalid'));
    const missing = FIELDS.find((k) => !value(k));
    if (missing) {
      const el = form.elements[missing];
      el.setAttribute('aria-invalid', 'true');
      el.focus();
      el.reportValidity();
      return;
    }
    const text = t.contact.form.template(value('name'), value('contact'), value('message'));
    openWhatsapp(text);
  });
}
