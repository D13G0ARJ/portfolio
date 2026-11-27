// Proyectos destacados (curados). Los demás se cargan desde la API de GitHub.
export const featuredProjects = [
  {
    id: 'nexus-wms',
    repo: 'nexus-wms',
    code: 'WMS',
    diagram: true,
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
      es: 'Core transaccional en Laravel 11 con movimientos de inventario atómicos y RBAC granular (Spatie). Importaciones masivas y reportes PDF en segundo plano con colas sobre Redis, y base para un microservicio Flask de predicción de demanda. Todo containerizado con Docker.',
      en: 'Laravel 11 transactional core with atomic inventory movements and granular RBAC (Spatie). Bulk imports and PDF reports run in the background on Redis queues, with a foundation for a Flask demand-forecasting microservice. Fully containerized with Docker.',
    },
    highlights: {
      es: ['Transacciones atómicas', 'Colas + Redis', 'RBAC granular'],
      en: ['Atomic transactions', 'Queues + Redis', 'Granular RBAC'],
    },
    html_url: 'https://github.com/D13G0ARJ/nexus-wms',
    homepage: null,
    topics: ['Laravel 11', 'Livewire 3', 'MySQL 8', 'Redis', 'Docker', 'Flask'],
  },
  {
    id: 'academic',
    repo: 'horario-universidad-',
    code: 'EDU',
    title: {
      es: 'Gestión Académica',
      en: 'Academic Management',
    },
    kicker: {
      es: 'Planificación universitaria',
      en: 'University scheduling',
    },
    problem: {
      es: 'Asignar docentes, aulas y horarios sin choques, con auditoría y permisos por rol.',
      en: 'Assign teachers, classrooms and schedules without conflicts, with auditing and role-based access.',
    },
    description: {
      es: 'Modela relaciones complejas docente-aula-horario e implementa validaciones que previenen conflictos de asignación en tiempo real.',
      en: 'Models complex teacher-classroom-schedule relationships and validates assignments in real time to prevent conflicts.',
    },
    highlights: {
      es: ['Detección de conflictos', 'Auditoría', 'Roles'],
      en: ['Conflict detection', 'Auditing', 'Roles'],
    },
    html_url: 'https://github.com/D13G0ARJ/horario-universidad-',
    homepage: null,
    topics: ['Laravel 10', 'MySQL', 'MVC', 'AdminLTE'],
  },
  {
    id: 'ingechat',
    repo: 'IngeChatBot360',
    code: 'AI',
    title: {
      es: 'IngeChat 360°',
      en: 'IngeChat 360°',
    },
    kicker: {
      es: 'Asistente inteligente de escritorio',
      en: 'Intelligent desktop assistant',
    },
    problem: {
      es: 'Orientar a estudiantes con respuestas rápidas sin disparar el costo ni la latencia de un LLM en cada consulta.',
      en: 'Guide students with fast answers without paying LLM cost and latency on every query.',
    },
    description: {
      es: 'Lógica NLP híbrida: responde primero desde una base de conocimiento local y solo recurre a Google Gemini para consultas complejas.',
      en: 'Hybrid NLP logic: answers from a local knowledge base first and only calls Google Gemini for complex queries.',
    },
    highlights: {
      es: ['NLP híbrido', 'Menor latencia', 'Menos tokens'],
      en: ['Hybrid NLP', 'Lower latency', 'Fewer tokens'],
    },
    html_url: 'https://github.com/D13G0ARJ/IngeChatBot360',
    homepage: null,
    topics: ['Python', 'Gemini API', 'CustomTkinter', 'RAG'],
  },
]

// Ajustes para repos cargados desde GitHub
export const repoOverrides = {
  'mining-supervisor-scheduler': {
    topics: ['React 18', 'Algoritmos', 'Scheduling', 'Vite'],
    description: {
      es: 'Motor de planificación de turnos bajo restricciones estrictas (regla N×M), con validaciones en tiempo real y autocorrección.',
      en: 'Shift-scheduling engine under strict constraints (N×M rule), with real-time validation and self-correction.',
    },
  },
}

export const forcedRepoNames = ['mining-supervisor-scheduler']
