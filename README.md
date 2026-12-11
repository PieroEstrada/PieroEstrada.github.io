# Portafolio · Piero Estrada

Sitio estático del portafolio: https://pieroestrada.github.io

**Stack:** Vite 8 · JavaScript vanilla (ES modules) · Tailwind CSS v4 (`@tailwindcss/vite`) · fuentes autoalojadas con `@fontsource`, íconos de tecnologías de `simple-icons` (solo los usados). Sin dependencias de runtime ni librerías de animación: todo es CSS, IntersectionObserver y canvas.

## Correr en local

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # genera dist/
npm run preview   # sirve dist/ en http://localhost:4173
```

Requiere Node 20.19+ (probado con Node 22).

## Estructura

```
index.html                 HTML base: meta, Open Graph, JSON-LD (el contenido se inyecta en el build)
build/portfolio-plugin.js  Plugin de Vite: prerender en español, manifiesto de capturas, preload de fuente
src/content.js             TODO el texto del sitio: { es, en }
src/sections/              Funciones puras render(t, ctx) → HTML (se usan en build y al cambiar idioma)
src/components/            Diagrama, marco + tilt, comparador, contadores, paleta Ctrl/Cmd+K, etc.
src/lib/                   Utilidades DOM, i18n y preferencias de movimiento
src/styles/main.css        Tokens (@theme) y componentes
public/                    favicon, robots.txt, sitemap.xml, CV en PDF y capturas (public/img/)
```

## Contenido y capturas

- Para editar textos, cambia solo `src/content.js` (ambos idiomas).
- Las capturas van en `public/img/` en formato `.webp`, con estos nombres: `bellkairos-pos`, `bellkairos-kardex`, `bellkairos-agenda`, `bellkairos-reportes`, `esystem-informe`, `esystem-dashboard`, `simm-pipeline`, `cartoneria`, `saludimm`, `inmuconsultor`, `inmuno`, `aybrit`. El build detecta cuáles existen y lee su ancho y alto reales. Las que faltan se muestran como "Captura próximamente".
- Si agregas `public/og.png` (1200×630), el build genera `og:image` y `twitter:image` solo.
- El CV está en `public/cv-piero-estrada.pdf`.

## Desplegar en GitHub Pages

El sitio es de usuario (`pieroestrada.github.io`), así que se sirve en la raíz y `base` es `/`.

1. Crea en GitHub el repositorio **`PieroEstrada.github.io`**.
2. Sube este proyecto a la rama `main`:
   ```bash
   git remote add origin https://github.com/PieroEstrada/PieroEstrada.github.io.git
   git branch -M main
   git push -u origin main
   ```
3. En el repo, ve a **Settings → Pages → Build and deployment → Source** y elige **GitHub Actions**.
4. El workflow `.github/workflows/deploy.yml` compila y publica en cada push a `main`. El primer despliegue tarda 1–2 minutos y luego queda en https://pieroestrada.github.io.

Para publicarlo en otro repo (por ejemplo `github.com/PieroEstrada/portfolio` → `/portfolio/`), habría que cambiar `base` en `vite.config.js` y las rutas absolutas (`/cv-piero-estrada.pdf`, `/img/`, canonical, sitemap).
