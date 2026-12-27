// Proyectos destacados (curados). Los demás se cargan desde la API de GitHub.
const RELEASES = (repo) => `https://github.com/D13G0ARJ/${repo}/releases/latest`

export const featuredProjects = [
  {
    id: 'nexus-wms',
    repo: 'nexus-wms',
    code: 'WMS',
    diagram: true,
    image: '/projects/nexus-wms.webp',
    title: {
      es: 'Nexus WMS',
      en: 'Nexus WMS',
    },
    kicker: {
      es: 'Gestión de almacenes multi-sucursal',
      en: 'Multi-branch warehouse management',
    },
    problem: {
      es: 'Controlar inventario entre varias sucursales con trazabilidad total, sin bloquear la operación durante cargas masivas.',
      en: 'Track inventory across several branches with full traceability, without blocking operations during bulk loads.',
    },
    description: {
      es: 'Core transaccional en Laravel 13 con movimientos de inventario atómicos, RBAC granular (Spatie) y una base de datos por empresa. API REST, webhooks firmados y planes con Stripe; correos y PDF en segundo plano con colas, y un microservicio Flask de predicción de demanda. Todo containerizado con Docker.',
      en: 'Laravel 13 transactional core with atomic inventory movements, granular RBAC (Spatie) and one database per company. REST API, signed webhooks and Stripe plans; emails and PDFs run in the background on queues, plus a Flask demand-forecasting microservice. Fully containerized with Docker.',
    },
    highlights: {
      es: ['Transacciones atómicas', 'API + webhooks', 'RBAC granular'],
      en: ['Atomic transactions', 'API + webhooks', 'Granular RBAC'],
    },
    html_url: 'https://github.com/D13G0ARJ/nexus-wms',
    homepage: null,
    topics: ['Laravel 13', 'Alpine.js', 'MySQL 8', 'Redis', 'Docker', 'Flask'],
  },
  {
    id: 'doclibre',
    repo: 'doclibre',
    code: 'DOC',
    image: '/projects/doclibre.webp',
    title: {
      es: 'DocLibre',
      en: 'DocLibre',
    },
    kicker: {
      es: 'Editor de documentos para Android',
      en: 'Document editor for Android',
    },
    problem: {
      es: 'Editar PDF, Word y Excel en el teléfono sin anuncios, sin cuenta y sin depender de internet.',
      en: 'Edit PDF, Word and Excel files on a phone with no ads, no account and no internet connection.',
    },
    description: {
      es: 'Aplicación Android hecha con React, TypeScript y Capacitor. Todo el procesamiento ocurre en el dispositivo: edición de PDF, documentos Word, hojas de cálculo y escáner con recorte de página.',
      en: 'Android app built with React, TypeScript and Capacitor. All processing happens on the device: PDF editing, Word documents, spreadsheets and a scanner with page cropping.',
    },
    highlights: {
      es: ['Funciona sin conexión', 'Sin anuncios', 'Escáner'],
      en: ['Works offline', 'No ads', 'Scanner'],
    },
    html_url: 'https://github.com/D13G0ARJ/doclibre',
    download: RELEASES('doclibre'),
    homepage: null,
    topics: ['React', 'TypeScript', 'Capacitor', 'Android'],
  },
  {
    id: 'aire',
    repo: 'aire',
    code: 'AIR',
    image: '/projects/aire.webp',
    title: {
      es: 'Aire',
      en: 'Aire',
    },
    kicker: {
      es: 'Analizador de disco para Windows',
      en: 'Disk analyzer for Windows',
    },
    problem: {
      es: 'Saber qué está llenando el disco y liberar espacio sin riesgo de borrar algo que el sistema necesita.',
      en: 'Find out what is filling the disk and free up space without the risk of deleting something the system needs.',
    },
    description: {
      es: 'Aplicación de escritorio en Electron que analiza millones de archivos y los muestra en un mapa visual. Las carpetas del sistema están protegidas y todo lo que se elimina va a la Papelera. Incluye instalador y actualización automática.',
      en: 'Electron desktop app that scans millions of files and shows them on a visual map. System folders are protected and everything removed goes to the Recycle Bin. Ships with an installer and automatic updates.',
    },
    highlights: {
      es: ['Mapa visual', 'Modo seguro', 'Auto-actualización'],
      en: ['Visual map', 'Safe mode', 'Auto-update'],
    },
    html_url: 'https://github.com/D13G0ARJ/aire',
    download: RELEASES('aire'),
    homepage: null,
    topics: ['Electron', 'JavaScript', 'Windows'],
  },
  {
    id: 'notas',
    repo: 'notas',
    code: 'NTS',
    image: { es: '/projects/notas-es.webp', en: '/projects/notas-en.webp' },
    title: {
      es: 'Notas',
      en: 'Notas',
    },
    kicker: {
      es: 'Notas adhesivas con recordatorios',
      en: 'Sticky notes with reminders',
    },
    problem: {
      es: 'Que una nota escrita a la carrera se convierta sola en un recordatorio, sin rellenar formularios de fecha y hora.',
      en: 'Turn a quickly typed note into a reminder on its own, without filling in date and time forms.',
    },
    description: {
      es: 'Aplicación de escritorio en Electron que entiende frases como «todos los lunes a las 9» en español e inglés, programa el aviso y lo sincroniza con un bot de Telegram.',
      en: 'Electron desktop app that understands phrases like “every Monday at 9” in Spanish and English, schedules the reminder and syncs it with a Telegram bot.',
    },
    highlights: {
      es: ['Lenguaje natural', 'Bot de Telegram', 'Bilingüe'],
      en: ['Natural language', 'Telegram bot', 'Bilingual'],
    },
    html_url: 'https://github.com/D13G0ARJ/notas',
    download: RELEASES('notas'),
    homepage: null,
    topics: ['Electron', 'JavaScript', 'Telegram Bot API'],
  },
]

// Ajustes para repos cargados desde GitHub (claves en minúsculas)
export const repoOverrides = {
  'mining-supervisor-scheduler': {
    topics: ['React 18', 'Algoritmos', 'Scheduling', 'Vite'],
    description: {
      es: 'Motor de planificación de turnos bajo restricciones estrictas (regla N×M), con validaciones en tiempo real y autocorrección.',
      en: 'Shift-scheduling engine under strict constraints (N×M rule), with real-time validation and self-correction.',
    },
  },
  'horario-universidad-': {
    title: { es: 'Gestión Académica', en: 'Academic Management' },
    topics: ['Laravel 10', 'MySQL', 'MVC', 'AdminLTE'],
    description: {
      es: 'Planificación universitaria: asigna docentes, aulas y horarios con validaciones que previenen choques, auditoría y permisos por rol.',
      en: 'University scheduling: assigns teachers, classrooms and timetables with validations that prevent conflicts, auditing and role-based access.',
    },
  },
  'caja-tv': {
    title: { es: 'Caja TV', en: 'Caja TV' },
  },
  ingechatbot360: {
    title: { es: 'IngeChat 360°', en: 'IngeChat 360°' },
    topics: ['Python', 'Gemini API', 'CustomTkinter', 'RAG'],
    description: {
      es: 'Asistente con lógica híbrida: responde desde una base de conocimiento local y solo recurre a Google Gemini en consultas complejas.',
      en: 'Assistant with hybrid logic: answers from a local knowledge base and only calls Google Gemini for complex queries.',
    },
  },
}

// Repos que se muestran aunque no tengan descripción en GitHub
export const forcedRepoNames = ['mining-supervisor-scheduler', 'horario-universidad-', 'IngeChatBot360']

// Orden de "Más repositorios": estos primero; el resto, por fecha de actualización
export const repoPriority = [
  'horario-universidad-',
  'IngeChatBot360',
  'puente',
  'caja-tv',
  'windows-shutdown-timer',
  'mining-supervisor-scheduler',
]
