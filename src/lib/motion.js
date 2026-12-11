// Preferencias del usuario que condicionan las animaciones.
const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches;

export const prefersReducedMotion = () => mq('(prefers-reduced-motion: reduce)');
export const hasFinePointer = () => mq('(hover: hover) and (pointer: fine)');
/** Movimiento ligado al puntero: solo con mouse/trackpad y sin reduced motion. */
export const allowPointerMotion = () => hasFinePointer() && !prefersReducedMotion();
