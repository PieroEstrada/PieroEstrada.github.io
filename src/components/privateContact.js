import { qsa, on } from '../lib/dom.js';
import { getEmail, openWhatsapp } from '../lib/private-contact.js';

const TOAST_MS = 2600;

/**
 * Botones de contacto que no exponen datos en el HTML (el correo y el número solo se
 * decodifican al hacer clic):
 * - "Enviar correo": copia el correo al portapapeles (por si el visitante no tiene una
 *   app de correo configurada), avisa con un toast y abre mailto.
 * - WhatsApp: abre el chat.
 */
export function initPrivateContact({ t }) {
  const offs = [];

  // Región viva creada antes de usarse, para que los lectores de pantalla anuncien el aviso.
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.append(toast);
  let timer = 0;
  const notify = (msg) => {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('is-visible'), TOAST_MS);
  };

  const sendEmail = async () => {
    const email = getEmail();
    try {
      await navigator.clipboard.writeText(email);
      notify(t.ui.emailCopied);
    } catch {
      /* sin permiso de portapapeles: igual se abre el correo */
    }
    window.location.href = `mailto:${email}`;
  };

  qsa('[data-email]').forEach((btn) => offs.push(on(btn, 'click', sendEmail)));
  qsa('[data-whatsapp]').forEach((btn) => offs.push(on(btn, 'click', () => openWhatsapp())));

  return () => {
    offs.forEach((fn) => fn());
    clearTimeout(timer);
    toast.remove();
  };
}
