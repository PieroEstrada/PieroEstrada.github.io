import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import portfolio from './build/portfolio-plugin.js';

// Sitio de usuario de GitHub Pages (repo PieroEstrada.github.io) → se sirve en la raíz.
export const SITE = 'https://pieroestrada.github.io/';

export default defineConfig({
  base: '/',
  plugins: [tailwindcss(), portfolio({ site: SITE })],
  build: {
    target: 'es2020',
    assetsInlineLimit: 0,
  },
});
