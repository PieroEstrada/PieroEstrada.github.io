// Íconos de tecnologías (Simple Icons, CC0). Solo se importan los que se usan: el resto no entra al bundle.
// Lo que no tiene marca (conceptos como "APIs REST" o marcas sin ícono libre o muy pesado) usa un monograma.
import {
  siPhp,
  siLaravel,
  siNodedotjs,
  siHtml5,
  siCss,
  siJavascript,
  siJquery,
  siBootstrap,
  siTailwindcss,
  siReact,
  siMysql,
  siMongodb,
  siPostgresql,
  siWordpress,
  siElementor,
  siGit,
  siGithub,
  siNpm,
  siPostman,
  siGoogleads,
  siPython,
  siVuedotjs,
  siSpringboot,
  siOpenjdk,
  siCplusplus,
  siKotlin,
  siWoocommerce,
  siFirebase,
  siChartdotjs,
  siCpanel,
  siXampp,
  siTensorflow,
  siScikitlearn,
  siClaude,
  siGooglegemini,
  siElevenlabs,
} from 'simple-icons';
import { esc } from '../lib/dom.js';

// Nombre (o inicio del nombre) → ícono. Colores muy oscuros se aclaran para que se vean sobre el fondo.
const MAP = [
  ['PHP', siPhp],
  ['Laravel', siLaravel],
  ['Node.js', siNodedotjs],
  ['HTML5', siHtml5],
  ['CSS3', siCss],
  ['JavaScript', siJavascript],
  ['jQuery', siJquery],
  ['Bootstrap', siBootstrap],
  ['Tailwind', siTailwindcss],
  ['React', siReact],
  ['Chart.js', siChartdotjs],
  ['MySQL', siMysql],
  ['MongoDB', siMongodb],
  ['PostgreSQL', siPostgresql],
  ['Firebase', siFirebase],
  ['WordPress', siWordpress],
  ['Elementor', siElementor],
  ['WooCommerce', siWoocommerce],
  ['GitHub', siGithub],
  ['Git', siGit],
  ['npm', siNpm],
  ['Postman', siPostman],
  ['cPanel', siCpanel],
  ['XAMPP', siXampp],
  ['Google Ads', siGoogleads],
  ['Python', siPython],
  ['Vue', siVuedotjs],
  ['Spring', siSpringboot],
  ['Java', siOpenjdk],
  ['C++', siCplusplus],
  ['Kotlin', siKotlin],
  ['TensorFlow', siTensorflow],
  ['scikit-learn', siScikitlearn],
  ['Claude', siClaude],
  ['Gemini', siGooglegemini],
  ['ElevenLabs', siElevenlabs],
];

// Monogramas para lo que no tiene ícono de marca.
const MONO = {
  MVC: 'MVC',
  APIs: 'API',
  REST: 'API',
  PDO: 'PDO',
  AJAX: 'AJX',
  HostGator: 'HG',
  Composer: 'CMP', // el ícono oficial pesa ~40 KB: no compensa
  'Power BI': 'BI',
  ChatGPT: 'GPT', // sin ícono libre de marca
  PhpWord: 'DOC', // PhpWord / FPDF: generación de documentos Word y PDF
};

const tooDark = (hex) => {
  const n = parseInt(hex, 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 70;
};

export function techIcon(name) {
  const hit = MAP.find(([k]) => name === k || name.startsWith(`${k} `) || name.startsWith(`${k}/`) || name.startsWith(k));
  if (hit) {
    const icon = hit[1];
    const color = tooDark(icon.hex) ? '#e9e6ff' : `#${icon.hex}`;
    return {
      color,
      svg: `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true" focusable="false"><path d="${icon.path}"/></svg>`,
    };
  }
  const key = Object.keys(MONO).find((k) => name.includes(k));
  const label = key ? MONO[key] : name.slice(0, 2).toUpperCase();
  return { color: '#b9a8ff', svg: `<span class="tech-mono" aria-hidden="true">${esc(label)}</span>` };
}
