// Única fuente de contenido del sitio. Estructura: { es: {...}, en: {...} }.
// Regla: solo datos confirmados. Lo que falta se marca con TODO; lo que debe validarse, con REVISAR.

// El correo y el teléfono NO van aquí en texto plano: ver src/lib/private-contact.js.
export const links = {
  linkedin: 'https://linkedin.com/in/piero-estrada-2305',
  linkedinDisplay: 'linkedin.com/in/piero-estrada-2305',
  github: 'https://github.com/PieroEstrada',
  githubDisplay: 'github.com/PieroEstrada',
  cv: '/cv-piero-estrada.pdf',
};

const SECTION_IDS = ['proyectos', 'experiencia', 'stack', 'sobre-mi', 'certificaciones', 'contacto'];

const es = {
  meta: {
    title: 'Piero Estrada · Desarrollador web full stack',
    description:
      'Piero Estrada, desarrollador web full stack en Lima, Perú. Construyo sistemas de gestión en PHP y MySQL que operan en producción.',
    ogLocale: 'es_PE',
  },

  ui: {
    skip: 'Saltar al contenido',
    nav: ['Proyectos', 'Experiencia', 'Stack', 'Sobre mí', 'Certificaciones', 'Contacto'].map((label, i) => ({
      id: SECTION_IDS[i],
      label,
    })),
    navLabel: 'Principal',
    home: 'Piero Estrada, ir al inicio',
    cv: 'CV (PDF)',
    langButton: { short: 'EN', label: 'Switch to English', target: 'en' },
    menuOpen: 'Abrir menú',
    menuClose: 'Cerrar menú',
    paletteButton: 'Buscar',
    paletteButtonLabel: 'Buscar secciones y proyectos',
    external: '(se abre en otra pestaña)',
    shotSoon: 'Captura próximamente',
    shotAlt: 'Captura de',
    shotOf: 'de',
    carouselPrev: 'Captura anterior',
    carouselNext: 'Captura siguiente',
    carouselSlide: 'Captura',
    carouselRole: 'carrusel',
    slideRole: 'diapositiva',
    emailCta: 'Enviar correo',
    emailCopied: 'Correo copiado al portapapeles',
    whatsappCta: 'Escribir por WhatsApp',
    scroll: 'Desliza',
    progress: 'Progreso de lectura',
    backToTop: 'Volver arriba',
    moduleMap: 'Mapa de módulos',
    moduleMapNote: 'Vista esquemática de las funciones reales del sistema.',
    servicesMap: 'Servicios',
  },

  palette: {
    title: 'Ir a…',
    placeholder: 'Buscar proyecto o sección…',
    empty: 'Sin resultados',
    hint: '↑ ↓ para moverte · Enter para ir · Esc para cerrar',
    close: 'Cerrar',
    groups: { project: 'Proyecto', section: 'Sección', action: 'Acción' },
    downloadCv: 'Descargar CV',
  },

  hero: {
    eyebrow: 'Lima, Perú · Disponibilidad inmediata · Remoto, híbrido o presencial',
    // El h1 accesible es "Piero Estrada. Desarrollador web full stack."; el nombre grande es solo visual.
    name: ['Piero', 'Estrada'],
    role: 'Desarrollador web full stack',
    roleTag: 'Full Stack Developer',
    subtitle: 'Construyo sistemas de gestión en PHP y MySQL que operan en producción.',
    intro: 'Del punto de venta al ERP corporativo: analizo, diseño, desarrollo y despliego.',
    primary: 'Ver proyectos',
    secondary: 'Descargar CV',
    // Chips flotantes del hero: solo datos que ya están en el sitio.
    chips: ['PHP 8.2', 'MySQL', 'Laravel', 'Tailwind CSS', 'JavaScript'],
    stats: [
      { value: '18', label: 'módulos · Bell Kairos' },
      { value: '900+', label: 'archivos PHP · ERP' },
    ],
  },

  diagram: {
    // Proceso de trabajo general (pasos indicados por Piero). La parte técnica (CSRF, PDO) está en el proyecto Bell Kairos.
    caption: 'De la idea del cliente a la solución tecnológica',
    title: 'Diagrama: De la idea del cliente a la solución tecnológica',
    desc: 'El proceso pasa por análisis, casos de uso, diagramas y sprints hasta llegar a producción.',
    hint: 'Pasa el cursor, enfoca o toca un paso para ver qué incluye.',
    nodes: [
      {
        id: 'analisis',
        name: 'Análisis',
        tag: 'requerimientos',
        desc: 'Converso con el cliente para entender su negocio, cómo trabaja hoy y qué problema quiere resolver. De ahí salen los requerimientos y sus prioridades.', // REVISAR
      },
      {
        id: 'casos',
        name: 'Casos de uso',
        tag: 'roles y flujos',
        desc: 'Identifico quién usará el sistema y qué necesita hacer cada rol. Cada caso de uso describe un flujo completo, con sus pasos y sus excepciones.', // REVISAR
      },
      {
        id: 'diagramas',
        name: 'Diagramas',
        tag: 'datos y arquitectura',
        desc: 'Antes de programar, diseño el modelo de datos y la arquitectura. Así la solución se valida cuando cambiarla todavía es barato.', // REVISAR
      },
      {
        id: 'sprints',
        name: 'Sprints',
        tag: 'entregas iterativas',
        desc: 'Desarrollo por módulos en ciclos cortos. Al cierre de cada uno, el cliente prueba algo funcional y ajustamos sobre la marcha.', // REVISAR
      },
      {
        id: 'produccion',
        name: 'Producción',
        tag: 'despliegue y mejoras',
        desc: 'Despliego el sistema y acompaño su puesta en marcha. Con el uso real llegan las mejoras y los nuevos módulos.', // REVISAR
      },
    ],
  },

  facts: {
    title: 'En cifras',
    items: [
      { value: '900+', count: { to: 900, suffix: '+' }, text: 'archivos PHP en un ERP usado por ~15 personas' },
      { value: 'Hasta 1 semana → al instante', text: 'en la generación de informes técnicos' },
      { value: '3+', count: { to: 3, suffix: '+' }, text: 'años desarrollando sistemas en PHP y MySQL' },
    ],
  },

  projects: {
    kicker: 'Trabajo seleccionado',
    title: 'Proyectos',
    intro: 'Sistemas en producción, un ERP corporativo y sitios para clientes.',
    moreTitle: 'Más proyectos',
    capture: 'Captura',
    stackLabel: 'Stack',
    items: [
      {
        id: 'bell-kairos',
        name: 'Bell Kairos',
        kicker: 'Sistema de gestión',
        status: { label: 'En producción', live: true },
        layout: 'feature',
        accent: 'violet',
        // TODO: tipo de negocio que atiende Bell Kairos (pendiente de confirmar, no escribirlo aún).
        summary: 'Sistema de gestión de 18 módulos.',
        body: [
          'Sobre una arquitectura MVC propia, sin framework, con protección CSRF y consultas preparadas.',
          'Control de acceso por roles con 27 permisos y bitácora de auditoría.',
        ],
        metrics: [
          { to: 18, label: 'módulos' },
          { to: 27, label: 'permisos' },
        ],
        featuresLabel: 'Funciones',
        features: [
          'Punto de venta con pagos mixtos, descuentos y cupones',
          'Inventario en dos niveles con kárdex',
          'Compras con lote y vencimiento',
          'Agenda de citas',
          'Reportes de ventas, rentabilidad y caja',
          'Exportación a CSV y Excel',
          'Carga masiva desde Excel',
        ],
        stack: 'PHP 8.2 · MySQL/MariaDB con PDO · Tailwind CSS · JavaScript · Apache',
        links: [{ label: 'Ver demo', href: 'https://bk.saludimm.com' }],
        host: 'bk.saludimm.com',
        carousel: { label: 'Recorrido por Bell Kairos' },
        shots: [
          { file: 'bellkairos-dashboard.webp', caption: 'Dashboard: ventas, clientes atendidos, servicios y stock bajo' },
          { file: 'bellkairos-pos.webp', caption: 'Punto de venta con catálogo, descuentos y cupones' },
          { file: 'bellkairos-ventas.webp', caption: 'Historial de ventas con filtros y exportación a CSV' },
          { file: 'bellkairos-inventario.webp', caption: 'Control de inventario en cajas cerradas y sachets' },
          { file: 'bellkairos-kardex.webp', caption: 'Kárdex: movimientos de inventario por lote' },
          { file: 'bellkairos-agenda.webp', caption: 'Agenda de citas por especialista' },
          { file: 'bellkairos-fidelizacion.webp', caption: 'Programa de fidelización por compras acumuladas' },
          { file: 'bellkairos-reportes.webp', caption: 'Reportes de rendimiento comercial y rentabilidad' },
          { file: 'bellkairos-web.webp', caption: 'Sitio web del negocio' },
        ],
      },
      {
        id: 'e-system',
        name: 'E-SYSTEM TIC PERU',
        kicker: 'ERP corporativo',
        status: { label: 'Proyecto privado', live: false },
        layout: 'feature',
        accent: 'blue',
        summary:
          'Lideré a 2 desarrolladores (uno practicante, a quien capacité) y coordiné requisitos con gerencia, en un ERP de más de 900 archivos PHP usado por unas 15 personas.',
        body: [],
        metrics: [
          { to: 900, suffix: '+', label: 'archivos PHP' },
          { to: 15, prefix: '~', label: 'usuarios' },
          { to: 2, label: 'desarrolladores a cargo' },
          { to: 7, label: 'perfiles de acceso' },
        ],
        compare: {
          heading: 'Caso: informe técnico de mantenimiento',
          intro: 'Automaticé el informe técnico de mantenimiento.',
          rangeLabel: 'Comparar antes y después',
          valueText: (v) => `${v}% antes, ${100 - v}% ahora`,
          before: { label: 'Antes', title: 'Proceso manual', time: 'Hasta una semana' },
          after: {
            label: 'Ahora',
            title: 'Al instante',
            lines: [
              'Los técnicos de campo registran fotos, observaciones y recomendaciones.',
              'El sistema genera el informe completo, listo para enviar al cliente.',
            ],
            flow: ['En Revisión', 'Por Corregir', 'Aprobado'],
            versions: 'Con historial de versiones',
          },
        },
        featuresLabel: 'Otros módulos',
        features: [
          'Catálogo de procedimientos de mantenimiento para 7 tipos de equipo',
          'Certificados de operatividad, protocolos de puesta a tierra e informes termográficos en PDF',
          'Inspecciones técnicas (ITSE) con fotos desde el celular',
          'Asistencia con geolocalización GPS (MySQL y Firebase)',
          'Logística con inventario, EPPs y calibraciones con alertas',
          'Dashboard ejecutivo y acceso por roles con 7 perfiles',
        ],
        stack: 'PHP 8 · MySQL · jQuery · AJAX · Bootstrap 5 · Chart.js · PhpWord · FPDF · Firebase · Git',
        links: [],
        host: 'Proyecto privado',
        carousel: { label: 'Recorrido por el ERP', note: 'Capturas con datos de demostración.' },
        shots: [
          { file: 'esystem-dashboard.webp', caption: 'Dashboard ejecutivo: estado de los servicios y totales del año' },
          { file: 'esystem-graficos.webp', caption: 'Dashboard: requerimientos, compras y flujo de servicios a informes' },
          { file: 'esystem-servicios.webp', caption: 'Servicios: órdenes de trabajo por zona, cliente y estado' },
          { file: 'esystem-evidencias.webp', caption: 'Evidencias de mantenimiento organizadas por empresa' },
          { file: 'esystem-asistencia.webp', caption: 'Asistencia con geolocalización GPS' },
          { file: 'esystem-epps.webp', caption: 'Control de entrega de EPPs por trabajador' },
        ],
      },
      {
        id: 'simm-crm',
        name: 'SIMM CRM',
        kicker: 'CRM comercial',
        status: { label: 'Código en GitHub', live: false },
        layout: 'feature',
        accent: 'lime',
        summary: 'CRM para consultores de ventas: gestión de prospectos y clientes, con seguimiento comercial.',
        body: [
          'Cada consultor ve solo sus contactos y ventas; contraseñas con bcrypt; parser con expresiones regulares que extrae datos de contacto desde texto libre.',
        ],
        featuresLabel: 'Funciones',
        features: [
          'Prospectos, clientes y afiliados',
          'Agenda de seguimientos',
          'Registro de ventas',
          'Catálogo de productos',
          'Alertas de agotamiento',
        ],
        stack: 'PHP 8 · Laravel 8 (Eloquent, Blade, migraciones y seeders) · MySQL · JavaScript',
        links: [{ label: 'Ver código', href: 'https://github.com/PieroEstrada/simm-crm' }],
        host: 'github.com/PieroEstrada/simm-crm',
        shots: [{ file: 'simm-pipeline.webp', caption: 'SIMM CRM' }],
      },
      {
        id: 'pixsellway',
        name: 'PixSellWay',
        kicker: 'Marca propia · desde 2022',
        status: { label: 'Trabajo independiente', live: true },
        layout: 'feature',
        accent: 'orange',
        summary: 'Mi marca de trabajo independiente: desarrollo de soluciones digitales para negocios.',
        body: ['Sitios web, sistemas empresariales, automatización y soluciones tecnológicas.'],
        metrics: [{ value: '2022', label: 'activa desde' }],
        services: [
          { name: 'Sitios web', desc: 'WordPress y Elementor' },
          { name: 'Sistemas empresariales', desc: 'Sistemas a medida en PHP' },
          { name: 'Automatización', desc: 'Integración con WhatsApp' },
          { name: 'Soluciones tecnológicas', desc: 'SEO on-page y campañas de Google Ads' },
        ],
        stack: 'WordPress · Elementor · PHP · WhatsApp · SEO on-page · Google Ads',
        links: [
          { label: 'LinkedIn', href: 'https://www.linkedin.com/company/pixsellway/' },
          { label: 'Instagram', href: 'https://www.instagram.com/pixsellway' },
          { label: 'TikTok', href: 'https://www.tiktok.com/@pixsellway' },
        ],
        host: 'PixSellWay',
        shots: [],
      },
      {
        id: 'sitios-wordpress',
        name: 'Sitios WordPress / Elementor',
        status: { label: 'En producción', live: true },
        layout: 'row',
        summary: 'Sitios en producción, con SEO on-page y campañas de Google Ads para captación de clientes.',
        stack: 'WordPress · Elementor · SEO on-page · Google Ads',
        visit: 'Visitar sitio',
        rowLabel: 'Sitios (desliza horizontalmente)',
        sites: [
          {
            domain: 'cartoneriaangelgabriel.lat',
            href: 'https://cartoneriaangelgabriel.lat',
            file: 'cartoneria.webp',
            desc: 'Landing de una fábrica de cajas de cartón, con metadatos y Open Graph, galería de productos, preguntas frecuentes y cotización por WhatsApp.',
          },
          {
            domain: 'saludimm.com',
            href: 'https://saludimm.com',
            file: 'saludimm.webp',
            desc: 'Desarrollado en 2024, rediseñado en 2025.',
          },
          {
            domain: 'inmuconsultor.com',
            href: 'https://inmuconsultor.com',
            file: 'inmuconsultor.webp',
            desc: 'Desarrollado en 2024, rediseñado en 2025.',
          },
          {
            domain: 'inmuno.lat',
            href: 'https://inmuno.lat',
            file: 'inmuno.webp',
            desc: 'Sitio informativo con biblioteca de estudios en PDF y versión en inglés.',
          },
        ],
      },
      {
        id: 'aybrit',
        name: 'AyBrit',
        status: { label: 'E-commerce', live: false },
        layout: 'compact',
        summary:
          'E-commerce de moda en PHP con catálogo filtrable, carrito, favoritos, cuentas de usuario, seguimiento de pedidos y compra por WhatsApp.',
        stack: 'PHP',
        links: [{ label: 'Ver sitio', href: 'https://aybritblessed.com' }],
        host: 'aybritblessed.com',
        shots: [{ file: 'aybrit.webp', caption: 'AyBrit' }],
      },
      {
        id: 'botsyto',
        name: 'BotSyto',
        status: { label: 'Proyecto en equipo · UNI · 2021', live: false },
        layout: 'compact',
        summary: 'Chatbot con panel web.',
        body: ['Mi parte: frontend en React con gráficos en Chart.js y participación en la API REST.'],
        stack: 'Node.js · Express · MongoDB · React · Chart.js · Python · NLTK',
        links: [{ label: 'Ver repositorio', href: 'https://github.com/BotSyto' }],
        shots: [],
      },
    ],
  },

  experience: {
    kicker: 'Trayectoria',
    title: 'Experiencia',
    current: 'Actual',
    items: [
      {
        period: 'Sep 2025 – hoy',
        org: 'Freelance',
        role: 'Marca PixSellWay · trabajo independiente desde 2022',
        text: 'Sitios WordPress/Elementor, sistemas PHP, integración con WhatsApp, SEO on-page y campañas de Google Ads.',
        tags: ['PixSellWay', 'Independiente', 'WordPress', 'PHP'],
        current: true,
      },
      {
        period: 'Nov 2023 – Ago 2025',
        org: 'E-SYSTEM TIC PERU',
        role: 'Full Stack Developer – Responsable del equipo de desarrollo',
        text: 'Lideré la evolución del sistema de almacén a un ERP a medida para Operaciones, RRHH, SGI, Sistemas, Logística y Gerencia, dirigiendo a 2 desarrolladores y trabajando en sprints. Automaticé los informes técnicos de mantenimiento (de hasta una semana a generarse al instante), desarrollé asistencia con GPS (MySQL + Firebase), mesa de ayuda con indicadores y dashboard gerencial.',
        tags: ['Liderazgo técnico', 'ERP', 'Sprints', 'PHP'],
      },
      {
        period: 'Ene 2023 – Oct 2023',
        org: 'E-SYSTEM TIC PERU',
        role: 'Desarrollador Web – Asistente de Sistemas',
        text: 'La empresa tenía dos almacenes sin control en tiempo real y se perdían herramientas. Desarrollé el módulo de almacén y logística: entradas, salidas y devoluciones, control de merma, entrega de EPPs y herramientas al personal, y calibración de equipos con alertas de vencimiento.',
        tags: ['PHP', 'AJAX', 'Logística'],
      },
    ],
  },

  stack: {
    kicker: 'Herramientas de trabajo',
    title: 'Stack',
    intro: 'Agrupado por área, sin porcentajes: lo que uso está en los proyectos.',
    groups: [
      { id: 'backend', label: 'Backend', items: ['PHP', 'MVC propio (sin framework)', 'Laravel', 'Node.js con Express', 'APIs REST', 'PDO', 'PhpWord / FPDF'] },
      {
        id: 'frontend',
        label: 'Frontend',
        items: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'AJAX', 'Bootstrap', 'Tailwind CSS', 'React', 'Chart.js'],
      },
      { id: 'db', label: 'Bases de datos', items: ['MySQL/MariaDB', 'MongoDB', 'PostgreSQL', 'Firebase'] },
      { id: 'cms', label: 'CMS', items: ['WordPress', 'Elementor', 'WooCommerce'] },
      { id: 'tools', label: 'Herramientas', items: ['Git', 'GitHub', 'Composer', 'npm', 'Postman', 'HostGator', 'cPanel', 'XAMPP'] },
      { id: 'data', label: 'Datos y analítica', items: ['Power BI (Power Query, DAX)', 'Python (pandas)'] },
      { id: 'marketing', label: 'Marketing', items: ['Google Ads'] },
      { id: 'ai', label: 'Herramientas de IA', items: ['Claude', 'ChatGPT', 'Gemini', 'ElevenLabs'] },
    ],
    courses: {
      label: 'Por cursos',
      items: [
        'scikit-learn',
        'TensorFlow (entrenamiento de modelos)',
        'Vue.js',
        'Spring Boot',
        'Java',
        'C++',
        'Kotlin – Android con Google Maps, Firebase, Supabase y despliegue en Render',
      ],
    },
  },

  process: {
    kicker: 'Método',
    title: 'Cómo trabajo',
    intro: 'De la conversación con el cliente al sistema en producción.',
  },

  about: {
    kicker: 'Perfil',
    title: 'Sobre mí',
    photoAlt: 'Foto de Piero Estrada',
    statement: 'Me interesa construir software que resuelva problemas reales de negocio.',
    cards: [
      { value: 'UNI', label: 'Ciencia de la Computación · 8 ciclos culminados' },
      { value: '1.er', label: 'puesto de ingreso · Facultad de Ciencias (2019-1)' },
      { value: 'EN', label: 'Inglés: intermedio (lectura de documentación técnica)' },
    ],
    lines: [
      'Ciencia de la Computación en la UNI, con 8 ciclos culminados.',
      'Primer puesto de ingreso en la Facultad de Ciencias (2019-1). Inglés: intermedio (lectura de documentación técnica).',
      'Me encargo del ciclo completo: levanto requerimientos, diseño la base de datos y la arquitectura, desarrollo y despliego en producción.',
    ],
  },

  certifications: {
    kicker: 'Formación complementaria',
    title: 'Certificaciones',
    view: 'Ver certificado',
    items: [
      {
        course: 'Procesamiento de Imágenes con OpenCV + IA',
        org: 'Universidad Nacional de Ingeniería (UNI)',
        year: '2025',
        hours: '18 h',
        file: 'certificados/opencv-ia-uni-2025.pdf',
        topics: 'Segmentación · Mapas de profundidad · Tracking con IA',
        icon: 'opencv',
      },
      {
        course: 'Power BI',
        org: 'CECAP – Cámara de Comercio e Industria de Apurímac',
        year: '2024',
        hours: '160 h',
        file: 'certificados/powerbi-cecap-2024.pdf',
        topics: 'DAX · Seguridad de informes · Dataflows · Servicio Power BI',
        icon: 'powerbi',
      },
      {
        course: 'Power BI Básico',
        org: 'Universidad Nacional de Ingeniería (UNI)',
        year: '2024',
        hours: '16 h',
        file: 'certificados/powerbi-basico-uni-2024.pdf',
        topics: 'Power Query · ETL · Modelado de datos',
        icon: 'powerbi',
      },
    ],
    request: 'Certificado disponible a solicitud',
    // Sin enlace ni archivo: el certificado contiene datos personales y no se publica.
    private: {
      course: 'Programación Web PHP',
      org: 'Polo TIC Misiones',
      year: '2021',
      hours: '30 h',
      icon: 'php',
    },
  },

  contact: {
    kicker: 'Hablemos',
    title: 'Contacto',
    headline: ['¿Tienes un proyecto', 'en mente?'],
    intro: 'Escríbeme por el canal que prefieras.',
    recruiters: '¿Buscas un desarrollador para tu equipo? Tengo disponibilidad inmediata.',
    cv: 'Descargar CV',
    channels: { email: 'Correo', whatsapp: 'WhatsApp', linkedin: 'LinkedIn', github: 'GitHub' },
    form: {
      title: 'Mensaje rápido por WhatsApp',
      name: 'Nombre',
      contact: 'Correo o teléfono',
      message: 'Mensaje',
      submit: 'Abrir en WhatsApp',
      note: 'Se abre WhatsApp con tu mensaje listo para enviar.',
      template: (name, contact, message) => `Hola, soy ${name} (${contact}).\n\n${message}`,
    },
  },

  footer: {
    rights: 'Piero Estrada',
    social: 'Redes',
    built: 'Hecho con Vite, JavaScript y Tailwind CSS.',
  },
};

const en = {
  meta: {
    title: 'Piero Estrada · Full Stack Web Developer',
    description:
      'Piero Estrada, Full Stack Web Developer based in Lima, Peru. I build PHP and MySQL management systems that run in production.',
    ogLocale: 'en_US',
  },

  ui: {
    skip: 'Skip to content',
    nav: ['Projects', 'Experience', 'Stack', 'About', 'Certifications', 'Contact'].map((label, i) => ({
      id: SECTION_IDS[i],
      label,
    })),
    navLabel: 'Main',
    home: 'Piero Estrada, back to top',
    cv: 'CV (PDF)',
    langButton: { short: 'ES', label: 'Cambiar a español', target: 'es' },
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    paletteButton: 'Search',
    paletteButtonLabel: 'Search sections and projects',
    external: '(opens in a new tab)',
    shotSoon: 'Screenshot coming soon',
    shotAlt: 'Screenshot of',
    shotOf: 'of',
    carouselPrev: 'Previous screenshot',
    carouselNext: 'Next screenshot',
    carouselSlide: 'Screenshot',
    carouselRole: 'carousel',
    slideRole: 'slide',
    emailCta: 'Send email',
    emailCopied: 'Email copied to clipboard',
    whatsappCta: 'Message on WhatsApp',
    scroll: 'Scroll',
    progress: 'Reading progress',
    backToTop: 'Back to top',
    moduleMap: 'Module map',
    moduleMapNote: 'A schematic view of the system’s real features.',
    servicesMap: 'Services',
  },

  palette: {
    title: 'Go to…',
    placeholder: 'Search a project or section…',
    empty: 'No results',
    hint: '↑ ↓ to move · Enter to go · Esc to close',
    close: 'Close',
    groups: { project: 'Project', section: 'Section', action: 'Action' },
    downloadCv: 'Download CV',
  },

  hero: {
    eyebrow: 'Lima, Peru · Available immediately · Remote, hybrid or on-site',
    name: ['Piero', 'Estrada'],
    role: 'Full Stack Web Developer',
    roleTag: 'Full Stack Developer',
    subtitle: 'I build PHP and MySQL management systems that run in production.',
    intro: 'From point of sale to corporate ERP: I analyze, design, build and deploy.',
    primary: 'View projects',
    secondary: 'Download CV',
    chips: ['PHP 8.2', 'MySQL', 'Laravel', 'Tailwind CSS', 'JavaScript'],
    stats: [
      { value: '18', label: 'modules · Bell Kairos' },
      { value: '900+', label: 'PHP files · ERP' },
    ],
  },

  diagram: {
    // Proceso de trabajo general (pasos indicados por Piero). La parte técnica (CSRF, PDO) está en el proyecto Bell Kairos.
    caption: 'From the client’s idea to a working solution',
    title: 'Diagram: From the client’s idea to a working solution',
    desc: 'The process goes through analysis, use cases, diagrams and sprints until it reaches production.',
    hint: 'Hover, focus or tap a step to see what it includes.',
    nodes: [
      {
        id: 'analisis',
        name: 'Analysis',
        tag: 'requirements',
        desc: 'I talk with the client to understand their business, how they work today and what problem they want to solve. That becomes the requirements and their priorities.', // REVISAR
      },
      {
        id: 'casos',
        name: 'Use cases',
        tag: 'roles and flows',
        desc: 'I identify who will use the system and what each role needs to do. Each use case describes a complete flow, with its steps and its exceptions.', // REVISAR
      },
      {
        id: 'diagramas',
        name: 'Diagrams',
        tag: 'data and architecture',
        desc: 'Before coding, I design the data model and the architecture, so the solution is validated while changing it is still cheap.', // REVISAR
      },
      {
        id: 'sprints',
        name: 'Sprints',
        tag: 'iterative delivery',
        desc: 'I build module by module in short cycles. At the end of each one, the client tests something that works and we adjust along the way.', // REVISAR
      },
      {
        id: 'produccion',
        name: 'Production',
        tag: 'deployment and improvements',
        desc: 'I deploy the system and support its rollout. Real use brings improvements and new modules.', // REVISAR
      },
    ],
  },

  facts: {
    title: 'By the numbers',
    items: [
      { value: '900+', count: { to: 900, suffix: '+' }, text: 'PHP files in an ERP used by ~15 people' },
      { value: 'Up to 1 week → instant', text: 'to generate technical reports' },
      { value: '3+', count: { to: 3, suffix: '+' }, text: 'years building systems with PHP and MySQL' },
    ],
  },

  projects: {
    kicker: 'Selected work',
    title: 'Projects',
    intro: 'Systems in production, a corporate ERP and client websites.',
    moreTitle: 'More projects',
    capture: 'Screenshot',
    stackLabel: 'Stack',
    items: [
      {
        id: 'bell-kairos',
        name: 'Bell Kairos',
        kicker: 'Management system',
        status: { label: 'In production', live: true },
        layout: 'feature',
        accent: 'violet',
        summary: 'A management system with 18 modules.',
        body: [
          'Built on a custom MVC architecture, without a framework, with CSRF protection and prepared statements.',
          'Role-based access control with 27 permissions and an audit log.',
        ],
        metrics: [
          { to: 18, label: 'modules' },
          { to: 27, label: 'permissions' },
        ],
        featuresLabel: 'Features',
        features: [
          'Point of sale with split payments, discounts and coupons',
          'Two-level inventory with stock ledger (kardex)',
          'Purchases with batch and expiry date',
          'Appointment scheduling',
          'Sales, profitability and cash reports',
          'CSV and Excel export',
          'Bulk import from Excel',
        ],
        stack: 'PHP 8.2 · MySQL/MariaDB with PDO · Tailwind CSS · JavaScript · Apache',
        links: [{ label: 'View demo', href: 'https://bk.saludimm.com' }],
        host: 'bk.saludimm.com',
        carousel: { label: 'A tour of Bell Kairos' },
        shots: [
          { file: 'bellkairos-dashboard.webp', caption: 'Dashboard: sales, clients served, services and low stock' },
          { file: 'bellkairos-pos.webp', caption: 'Point of sale with catalog, discounts and coupons' },
          { file: 'bellkairos-ventas.webp', caption: 'Sales history with filters and CSV export' },
          { file: 'bellkairos-inventario.webp', caption: 'Inventory control in sealed boxes and sachets' },
          { file: 'bellkairos-kardex.webp', caption: 'Stock ledger (kardex): inventory movements by batch' },
          { file: 'bellkairos-agenda.webp', caption: 'Appointment scheduling by specialist' },
          { file: 'bellkairos-fidelizacion.webp', caption: 'Loyalty program based on accumulated purchases' },
          { file: 'bellkairos-reportes.webp', caption: 'Sales performance and profitability reports' },
          { file: 'bellkairos-web.webp', caption: 'The business’s website' },
        ],
      },
      {
        id: 'e-system',
        name: 'E-SYSTEM TIC PERU',
        kicker: 'Corporate ERP',
        status: { label: 'Private project', live: false },
        layout: 'feature',
        accent: 'blue',
        summary:
          'I led 2 developers (one an intern, whom I trained) and coordinated requirements with management, on an ERP with more than 900 PHP files used by about 15 people.',
        body: [],
        metrics: [
          { to: 900, suffix: '+', label: 'PHP files' },
          { to: 15, prefix: '~', label: 'users' },
          { to: 2, label: 'developers led' },
          { to: 7, label: 'access profiles' },
        ],
        compare: {
          heading: 'Case: technical maintenance report',
          intro: 'I automated the technical maintenance report.',
          rangeLabel: 'Compare before and after',
          valueText: (v) => `${v}% before, ${100 - v}% now`,
          before: { label: 'Before', title: 'Manual process', time: 'Up to one week' },
          after: {
            label: 'Now',
            title: 'Instant',
            lines: [
              'Field technicians record photos, observations and recommendations.',
              'The system generates the complete report, ready to send to the client.',
            ],
            flow: ['In Review', 'To Correct', 'Approved'],
            versions: 'With version history',
          },
        },
        featuresLabel: 'Other modules',
        features: [
          'Maintenance procedure catalog for 7 equipment types',
          'Operability certificates, grounding protocols and thermographic reports in PDF',
          'Technical inspections (ITSE) with photos from a phone',
          'Attendance with GPS geolocation (MySQL and Firebase)',
          'Logistics with inventory, PPE and calibrations with alerts',
          'Executive dashboard and role-based access with 7 profiles',
        ],
        stack: 'PHP 8 · MySQL · jQuery · AJAX · Bootstrap 5 · Chart.js · PhpWord · FPDF · Firebase · Git',
        links: [],
        host: 'Private project',
        carousel: { label: 'A tour of the ERP', note: 'Screenshots with demo data.' },
        shots: [
          { file: 'esystem-dashboard.webp', caption: 'Executive dashboard: service status and yearly totals' },
          { file: 'esystem-graficos.webp', caption: 'Dashboard: requirements, purchases and the service-to-report flow' },
          { file: 'esystem-servicios.webp', caption: 'Services: work orders by zone, client and status' },
          { file: 'esystem-evidencias.webp', caption: 'Maintenance evidence organized by company' },
          { file: 'esystem-asistencia.webp', caption: 'Attendance with GPS geolocation' },
          { file: 'esystem-epps.webp', caption: 'PPE delivery control per worker' },
        ],
      },
      {
        id: 'simm-crm',
        name: 'SIMM CRM',
        kicker: 'Sales CRM',
        status: { label: 'Code on GitHub', live: false },
        layout: 'feature',
        accent: 'lime',
        summary: 'A CRM for sales consultants: lead and client management, with sales follow-up.',
        body: [
          'Each consultant sees only their own contacts and sales; passwords hashed with bcrypt; a regular-expression parser extracts contact details from free text.',
        ],
        featuresLabel: 'Features',
        features: ['Leads, clients and affiliates', 'Follow-up scheduling', 'Sales records', 'Product catalog', 'Low-stock alerts'],
        stack: 'PHP 8 · Laravel 8 (Eloquent, Blade, migrations and seeders) · MySQL · JavaScript',
        links: [{ label: 'View code', href: 'https://github.com/PieroEstrada/simm-crm' }],
        host: 'github.com/PieroEstrada/simm-crm',
        shots: [{ file: 'simm-pipeline.webp', caption: 'SIMM CRM' }],
      },
      {
        id: 'pixsellway',
        name: 'PixSellWay',
        kicker: 'My own brand · since 2022',
        status: { label: 'Independent work', live: true },
        layout: 'feature',
        accent: 'orange',
        summary: 'My independent work brand: building digital solutions for businesses.',
        body: ['Websites, business systems, automation and technology solutions.'],
        metrics: [{ value: '2022', label: 'active since' }],
        services: [
          { name: 'Websites', desc: 'WordPress and Elementor' },
          { name: 'Business systems', desc: 'Custom systems in PHP' },
          { name: 'Automation', desc: 'WhatsApp integration' },
          { name: 'Technology solutions', desc: 'On-page SEO and Google Ads campaigns' },
        ],
        stack: 'WordPress · Elementor · PHP · WhatsApp · On-page SEO · Google Ads',
        links: [
          { label: 'LinkedIn', href: 'https://www.linkedin.com/company/pixsellway/' },
          { label: 'Instagram', href: 'https://www.instagram.com/pixsellway' },
          { label: 'TikTok', href: 'https://www.tiktok.com/@pixsellway' },
        ],
        host: 'PixSellWay',
        shots: [],
      },
      {
        id: 'sitios-wordpress',
        name: 'WordPress / Elementor sites',
        status: { label: 'In production', live: true },
        layout: 'row',
        summary: 'Sites in production, with on-page SEO and Google Ads campaigns for client acquisition.',
        stack: 'WordPress · Elementor · On-page SEO · Google Ads',
        visit: 'Visit site',
        rowLabel: 'Sites (scroll horizontally)',
        sites: [
          {
            domain: 'cartoneriaangelgabriel.lat',
            href: 'https://cartoneriaangelgabriel.lat',
            file: 'cartoneria.webp',
            desc: 'Landing page for a cardboard box factory, with metadata and Open Graph, a product gallery, FAQs and quotes via WhatsApp.',
          },
          {
            domain: 'saludimm.com',
            href: 'https://saludimm.com',
            file: 'saludimm.webp',
            desc: 'Built in 2024, redesigned in 2025.',
          },
          {
            domain: 'inmuconsultor.com',
            href: 'https://inmuconsultor.com',
            file: 'inmuconsultor.webp',
            desc: 'Built in 2024, redesigned in 2025.',
          },
          {
            domain: 'inmuno.lat',
            href: 'https://inmuno.lat',
            file: 'inmuno.webp',
            desc: 'Informational site with a library of studies in PDF and an English version.',
          },
        ],
      },
      {
        id: 'aybrit',
        name: 'AyBrit',
        status: { label: 'E-commerce', live: false },
        layout: 'compact',
        summary:
          'A fashion e-commerce site in PHP with a filterable catalog, cart, favorites, user accounts, order tracking and checkout via WhatsApp.',
        stack: 'PHP',
        links: [{ label: 'View site', href: 'https://aybritblessed.com' }],
        host: 'aybritblessed.com',
        shots: [{ file: 'aybrit.webp', caption: 'AyBrit' }],
      },
      {
        id: 'botsyto',
        name: 'BotSyto',
        status: { label: 'Team project · UNI · 2021', live: false },
        layout: 'compact',
        summary: 'A chatbot with a web dashboard.',
        body: ['My part: the React frontend with Chart.js charts, and contributions to the REST API.'],
        stack: 'Node.js · Express · MongoDB · React · Chart.js · Python · NLTK',
        links: [{ label: 'View repository', href: 'https://github.com/BotSyto' }],
        shots: [],
      },
    ],
  },

  experience: {
    kicker: 'Career',
    title: 'Experience',
    current: 'Current',
    items: [
      {
        period: 'Sep 2025 – present',
        org: 'Freelance',
        role: 'PixSellWay brand · independent work since 2022',
        text: 'WordPress/Elementor sites, PHP systems, WhatsApp integration, on-page SEO and Google Ads campaigns.',
        tags: ['PixSellWay', 'Independent', 'WordPress', 'PHP'],
        current: true,
      },
      {
        period: 'Nov 2023 – Aug 2025',
        org: 'E-SYSTEM TIC PERU',
        role: 'Full Stack Developer – Development Team Lead',
        text: 'Led the evolution of the warehouse system into a custom ERP for Operations, HR, Integrated Management, IT, Logistics and Management, leading 2 developers and working in sprints. Automated technical maintenance reports (from up to a week to instant), built GPS-based attendance (MySQL + Firebase), an internal help desk with metrics and an executive dashboard.',
        tags: ['Technical leadership', 'ERP', 'Sprints', 'PHP'],
      },
      {
        period: 'Jan 2023 – Oct 2023',
        org: 'E-SYSTEM TIC PERU',
        role: 'Web Developer – IT Assistant',
        text: 'The company had two warehouses with no real-time control and tools were getting lost. I built the warehouse and logistics module: entries, exits and returns, shrinkage control, PPE and tool assignment to staff, and equipment calibration with expiration alerts.',
        tags: ['PHP', 'AJAX', 'Logistics'],
      },
    ],
  },

  stack: {
    kicker: 'Working tools',
    title: 'Stack',
    intro: 'Grouped by area, no percentages: what I use shows up in the projects.',
    groups: [
      {
        id: 'backend',
        label: 'Backend',
        items: ['PHP', 'Custom MVC (no framework)', 'Laravel', 'Node.js with Express', 'REST APIs', 'PDO'],
      },
      {
        id: 'frontend',
        label: 'Frontend',
        items: ['HTML5', 'CSS3', 'JavaScript', 'jQuery', 'AJAX', 'Bootstrap', 'Tailwind CSS', 'React', 'Chart.js'],
      },
      { id: 'db', label: 'Databases', items: ['MySQL/MariaDB', 'MongoDB', 'PostgreSQL', 'Firebase'] },
      { id: 'cms', label: 'CMS', items: ['WordPress', 'Elementor', 'WooCommerce'] },
      { id: 'tools', label: 'Tools', items: ['Git', 'GitHub', 'Composer', 'npm', 'Postman', 'HostGator', 'cPanel', 'XAMPP'] },
      { id: 'data', label: 'Data and analytics', items: ['Power BI (Power Query, DAX)', 'Python (pandas)'] },
      { id: 'marketing', label: 'Marketing', items: ['Google Ads'] },
      { id: 'ai', label: 'AI tools', items: ['Claude', 'ChatGPT', 'Gemini', 'ElevenLabs'] },
    ],
    courses: {
      label: 'From coursework',
      items: [
        'scikit-learn',
        'TensorFlow (model training)',
        'Vue.js',
        'Spring Boot',
        'Java',
        'C++',
        'Kotlin – Android with Google Maps, Firebase, Supabase and Render deployment',
      ],
    },
  },

  process: {
    kicker: 'Method',
    title: 'How I work',
    intro: 'From the first conversation with the client to a system in production.',
  },

  about: {
    kicker: 'Profile',
    title: 'About',
    photoAlt: 'Photo of Piero Estrada',
    statement: 'I care about building software that solves real business problems.',
    cards: [
      { value: 'UNI', label: 'Computer Science · 8 semesters completed' },
      { value: '1st', label: 'place in admission · Faculty of Sciences (2019-1)' },
      { value: 'EN', label: 'English: intermediate (technical documentation reading)' },
    ],
    lines: [
      'Computer Science at UNI, with 8 semesters completed.',
      'Ranked 1st in admission to the Faculty of Sciences (2019-1). English: intermediate (technical documentation reading).',
      'I own the full cycle: gathering requirements, designing the database and architecture, building and deploying to production.',
    ],
  },

  certifications: {
    kicker: 'Additional training',
    title: 'Certifications',
    view: 'View certificate',
    items: [
      {
        course: 'Image Processing with OpenCV + AI',
        org: 'National University of Engineering (UNI)',
        year: '2025',
        hours: '18 h',
        file: 'certificados/opencv-ia-uni-2025.pdf',
        topics: 'Segmentation · Depth maps · AI tracking',
        icon: 'opencv',
      },
      {
        course: 'Power BI',
        org: 'CECAP – Chamber of Commerce and Industry of Apurímac',
        year: '2024',
        hours: '160 h',
        file: 'certificados/powerbi-cecap-2024.pdf',
        topics: 'DAX · Report security · Dataflows · Power BI Service',
        icon: 'powerbi',
      },
      {
        course: 'Power BI Basics',
        org: 'National University of Engineering (UNI)',
        year: '2024',
        hours: '16 h',
        file: 'certificados/powerbi-basico-uni-2024.pdf',
        topics: 'Power Query · ETL · Data modeling',
        icon: 'powerbi',
      },
    ],
    request: 'Certificate available on request',
    // No link or file: the certificate contains personal data and is not published.
    private: {
      course: 'PHP Web Programming',
      org: 'Polo TIC Misiones',
      year: '2021',
      hours: '30 h',
      icon: 'php',
    },
  },

  contact: {
    kicker: 'Let’s talk',
    title: 'Contact',
    headline: ['Got a project', 'in mind?'],
    intro: 'Reach me through whichever channel you prefer.',
    recruiters: 'Looking for a developer for your team? I’m available immediately.',
    cv: 'Download CV',
    channels: { email: 'Email', whatsapp: 'WhatsApp', linkedin: 'LinkedIn', github: 'GitHub' },
    form: {
      title: 'Quick message via WhatsApp',
      name: 'Name',
      contact: 'Email or phone',
      message: 'Message',
      submit: 'Open in WhatsApp',
      note: 'WhatsApp opens with your message ready to send.',
      template: (name, contact, message) => `Hi, I'm ${name} (${contact}).\n\n${message}`,
    },
  },

  footer: {
    rights: 'Piero Estrada',
    social: 'Social',
    built: 'Built with Vite, JavaScript and Tailwind CSS.',
  },
};

export const content = { es, en };
export const LANGS = ['es', 'en'];
