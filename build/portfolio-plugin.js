// Plugin de Vite del portafolio:
// 1. `virtual:img-manifest`: qué capturas existen en public/img/ y sus medidas reales.
// 2. Prerender: inyecta el HTML en español en index.html (SEO + LCP sin esperar al JS).
// 3. Meta tags que dependen de archivos opcionales (og.png) y preload de la fuente del h1.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderApp } from '../src/sections/index.js';
import { content } from '../src/content.js';

const VIRTUAL_ID = 'virtual:img-manifest';
const RESOLVED_ID = '\0' + VIRTUAL_ID;

/** Lee ancho y alto de la cabecera de un WebP (VP8, VP8L o VP8X). */
export function webpSize(buf) {
  if (buf.toString('ascii', 0, 4) !== 'RIFF' || buf.toString('ascii', 8, 12) !== 'WEBP') return null;
  const chunk = buf.toString('ascii', 12, 16);
  if (chunk === 'VP8X') {
    return { w: 1 + buf.readUIntLE(24, 3), h: 1 + buf.readUIntLE(27, 3) };
  }
  if (chunk === 'VP8 ') {
    return { w: buf.readUInt16LE(26) & 0x3fff, h: buf.readUInt16LE(28) & 0x3fff };
  }
  if (chunk === 'VP8L') {
    const b = buf.subarray(21, 25);
    return {
      w: 1 + (((b[1] & 0x3f) << 8) | b[0]),
      h: 1 + (((b[3] & 0x0f) << 10) | (b[2] << 2) | ((b[1] & 0xc0) >> 6)),
    };
  }
  return null;
}

function readManifest(imgDir) {
  const manifest = {};
  if (!existsSync(imgDir)) return manifest;
  for (const file of readdirSync(imgDir)) {
    if (!file.endsWith('.webp')) continue;
    const size = webpSize(readFileSync(resolve(imgDir, file)));
    if (size) manifest[file] = size;
  }
  return manifest;
}

/** Preload de la fuente del h1 (la que pinta el LCP), con su nombre final con hash. */
function fontPreloadPlugin() {
  return {
    name: 'portfolio:font-preload',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        const font = Object.keys(ctx.bundle || {}).find((f) =>
          /bricolage-grotesque-latin-800-normal-[\w-]+\.woff2$/.test(f),
        );
        if (!font) return html;
        return html.replace(
          '</title>',
          `</title>
    <link rel="preload" href="/${font}" as="font" type="font/woff2" crossorigin />`,
        );
      },
    },
  };
}

export default function portfolioPlugin({ site }) {
  return [mainPlugin({ site }), fontPreloadPlugin()];
}

function mainPlugin({ site }) {
  let root = process.cwd();
  const imgDir = () => resolve(root, 'public/img');

  return {
    name: 'portfolio',
    configResolved(config) {
      root = config.root;
    },
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
    },
    load(id) {
      if (id === RESOLVED_ID) return `export default ${JSON.stringify(readManifest(imgDir()))};`;
    },
    configureServer(server) {
      // En desarrollo: si agregas o borras una captura, se recarga el manifiesto.
      server.watcher.add(imgDir());
      const refresh = (file) => {
        if (!file.replace(/\\/g, '/').includes('/public/img/')) return;
        const mod = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (mod) server.moduleGraph.invalidateModule(mod);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', refresh);
      server.watcher.on('unlink', refresh);
    },
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        const images = readManifest(imgDir());
        const parts = renderApp(content.es, { images, lang: 'es' });
        const hasOg = existsSync(resolve(root, 'public/og.png'));
        const ogTags = hasOg
          ? `<meta property="og:image" content="${site}og.png" />
    <meta property="og:image:alt" content="${content.es.meta.title}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:image" content="${site}og.png" />`
          : `<!-- TODO: agrega public/og.png (1200×630) y se generan og:image y twitter:image automáticamente -->
    <meta name="twitter:card" content="summary" />`;

        return html
          .replace('<!--ssr:header-->', parts.header)
          .replace('<!--ssr:main-->', parts.main)
          .replace('<!--ssr:footer-->', parts.footer)
          .replace('<!--ssr:palette-->', parts.palette)
          .replace('<!--og-image-->', ogTags);
      },
    },
  };
}
