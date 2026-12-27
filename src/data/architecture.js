// Diagrama de arquitectura de Nexus WMS (coordenadas en el viewBox 420×390 del SVG).
export const archNodes = [
  {
    id: 'client',
    x: 150, y: 12, w: 120, h: 42,
    title: 'Browser',
    sub: { es: 'Usuarios por sucursal', en: 'Branch users' },
    detail: {
      es: 'Operadores de cada sucursal trabajan desde el navegador, en la oficina o en el móvil del pasillo, con Blade y Alpine.js.',
      en: 'Operators at each branch work from the browser, at a desk or on a phone in the aisle, with Blade and Alpine.js.',
    },
  },
  {
    id: 'laravel',
    x: 128, y: 168, w: 142, h: 60,
    core: true,
    title: 'Laravel 13',
    sub: { es: 'API REST · RBAC', en: 'REST API · RBAC' },
    detail: {
      es: 'Núcleo transaccional: valida permisos granulares (Spatie), registra cada movimiento de inventario dentro de una transacción atómica y delega lo pesado a colas.',
      en: 'Transactional core: checks granular permissions (Spatie), records every inventory movement inside an atomic transaction and hands heavy work to queues.',
    },
  },
  {
    id: 'mysql',
    x: 16, y: 300, w: 116, h: 46,
    title: 'MySQL 8',
    sub: { es: 'Fuente de verdad', en: 'Source of truth' },
    detail: {
      es: 'Inventario por sucursal y trazabilidad completa de cada entrada, salida y transferencia.',
      en: 'Per-branch inventory with full traceability of every inbound, outbound and transfer.',
    },
  },
  {
    id: 'redis',
    x: 296, y: 176, w: 112, h: 44,
    title: 'Redis',
    sub: { es: 'Colas de jobs', en: 'Job queues' },
    detail: {
      es: 'Las importaciones masivas y los reportes se encolan, así la interfaz responde al instante aunque el trabajo tarde minutos.',
      en: 'Bulk imports and reports are queued, so the UI responds instantly even when the work takes minutes.',
    },
  },
  {
    id: 'workers',
    x: 292, y: 300, w: 116, h: 46,
    title: 'Queue workers',
    short: 'Workers',
    sub: { es: 'Imports · PDF', en: 'Imports · PDF' },
    detail: {
      es: 'Procesan en segundo plano las importaciones masivas y generan reportes PDF sin bloquear a los usuarios.',
      en: 'Process bulk imports and generate PDF reports in the background without blocking users.',
    },
  },
  {
    id: 'flask',
    x: 296, y: 96, w: 112, h: 44,
    title: 'Flask',
    sub: { es: 'Predicción', en: 'Forecasting' },
    detail: {
      es: 'Microservicio en Python preparado para analítica predictiva de demanda, desacoplado del core.',
      en: 'Python microservice ready for demand-forecasting analytics, decoupled from the core.',
    },
  },
]

export const archEdges = [
  { id: 'e-client', from: 'client', to: 'laravel', d: 'M210 54 L210 168', dur: 2.2 },
  { id: 'e-db', from: 'laravel', to: 'mysql', d: 'M160 228 C160 270 74 262 74 300', dur: 2.6 },
  { id: 'e-queue', from: 'laravel', to: 'redis', d: 'M270 198 L296 198', dur: 1.2 },
  { id: 'e-workers', from: 'redis', to: 'workers', d: 'M352 220 L352 300', dur: 1.8 },
  { id: 'e-bulk', from: 'workers', to: 'mysql', d: 'M292 323 L132 323', dur: 2.4 },
  { id: 'e-flask', from: 'laravel', to: 'flask', d: 'M250 168 C250 130 270 118 296 118', dur: 2 },
]
