// Correo y teléfono fuera del HTML y del código en texto plano (anti-spam).
// Se guardan invertidos y en base64, y solo se decodifican cuando una persona hace clic.
// No es cifrado: frena a los bots que recopilan correos y números leyendo el HTML.
const ENCODED = {
  email: 'bW9jLmxpYW1nQDUwMzJjZW5vdHJ5YQ==',
  phone: 'MDI1MTk2ODQ5MTU=',
};

const decode = (s) => atob(s).split('').reverse().join('');

export const getEmail = () => decode(ENCODED.email);

/** URL de WhatsApp, con texto opcional codificado con encodeURIComponent. */
export const whatsappUrl = (text = '') =>
  `https://wa.me/${decode(ENCODED.phone)}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const openWhatsapp = (text) => window.open(whatsappUrl(text), '_blank', 'noopener,noreferrer');
