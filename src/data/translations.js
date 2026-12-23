export const resources = {
  es: {
    translation: {
      brand: 'Diego Rodríguez',
      skip: 'Saltar al contenido',
      hero: {
        greeting: 'Hola, soy',
        name: 'Diego Rodríguez',
        role: 'Ingeniero de Sistemas · Full Stack & Web Ops',
        lead:
          'Construyo y opero sistemas web que no se caen. Soy Ingeniero de Sistemas y combino desarrollo Full Stack (Laravel, Node.js, Python, Vue, React) con mentalidad DevOps para convertir requerimientos de negocio complejos en software rápido, seguro y mantenible.',
        location: 'Venezuela · Remoto',
        stats: {
          years: 'años de experiencia',
          repos: 'repos públicos',
          tech: 'tecnologías',
        },
        cta: {
          contact: 'Hablemos',
          cv: 'Descargar CV',
          projects: 'Ver proyectos',
        },
        scroll: 'Desliza',
      },
      toggles: {
        theme: 'Cambiar tema',
        lang: 'Cambiar idioma',
        menu: 'Abrir menú',
        close: 'Cerrar menú',
      },
      nav: {
        home: 'Inicio',
        services: 'Servicios',
        projects: 'Proyectos',
        experience: 'Experiencia',
        stack: 'Stack',
        about: 'Sobre mí',
        contact: 'Contacto',
      },
      services: {
        eyebrow: 'Servicios',
        title: 'En qué puedo ayudarte',
        subtitle: 'Trabajo por proyecto o por horas, en remoto. Estas son las cuatro cosas que mejor hago y lo que recibes en cada una.',
        items: {
          custom: {
            title: 'Sistemas web a medida',
            text: 'Aplicaciones de gestión hechas para tu proceso: inventario, ventas, facturación, reservas o paneles administrativos. En Laravel, Node.js o Python, según lo que convenga al proyecto.',
            points: [
              'Usuarios, roles y permisos por módulo',
              'Reportes en PDF y Excel, importaciones masivas',
              'Diseño adaptable a móvil y escritorio',
            ],
            stack: ['Laravel', 'Node.js', 'Python', 'Vue 3', 'React', 'PostgreSQL'],
          },
          maintenance: {
            title: 'Mantenimiento y rescate de aplicaciones Laravel',
            text: 'Tomo el relevo de un sistema que ya está en producción: corrijo errores, lo actualizo y lo dejo estable.',
            points: [
              'Diagnóstico de incidencias a partir de logs y trazas',
              'Actualización de versiones de PHP y Laravel',
              'Despliegue, cron jobs, certificados SSL y copias de seguridad',
            ],
            stack: ['PHP 8', 'Laravel', 'Docker', 'Nginx', 'Plesk'],
          },
          apps: {
            title: 'Aplicaciones de escritorio y móviles',
            text: 'Programas para Windows y apps para Android a partir de una sola base de código web, listos para instalar.',
            points: [
              'Instalador y actualización automática',
              'Funcionan sin conexión',
              'Publicación de versiones en GitHub',
            ],
            stack: ['Electron', 'Capacitor', 'React', 'TypeScript'],
          },
          integrations: {
            title: 'Integraciones y automatización',
            text: 'Conecto tu sistema con otros servicios y automatizo las tareas repetitivas.',
            points: [
              'APIs REST y servicios de terceros',
              'Asistentes con IA (OpenAI, Gemini) y bots de Telegram',
              'Pruebas automatizadas e integración continua',
            ],
            stack: ['API REST', 'OpenAI', 'Gemini', 'GitHub Actions'],
          },
        },
        cta: {
          title: '¿Tienes un proyecto en mente?',
          text: 'Cuéntame qué necesitas y te respondo con un alcance, un plazo y un presupuesto claros.',
          button: 'Hablemos',
        },
      },
      projects: {
        eyebrow: 'Trabajo seleccionado',
        title: 'Proyectos',
        subtitle: 'Productos terminados y publicados, con el reto que resuelven y el stack. Debajo, más repositorios desde GitHub.',
        featured: 'Destacado',
        problem: 'Reto',
        viewCode: 'Ver código',
        privateRepo: 'Código privado',
        download: 'Descargar',
        screenshot: 'Captura de pantalla',
        demo: 'Ver demo',
        otherSection: 'Más repositorios',
        loading: 'Cargando repositorios…',
        error: 'No se pudieron cargar los repositorios desde GitHub.',
        empty: 'No hay más repositorios para mostrar.',
        allRepos: 'Ver todo en GitHub',
        updated: 'Actualizado',
        architecture: 'Arquitectura',
        architectureLabel: 'Diagrama de arquitectura de Nexus WMS: navegador, Laravel, MySQL, Redis, workers de colas y microservicio Flask dentro de Docker.',
        archHintHover: 'Pasa el cursor sobre un componente para ver qué hace y cómo se conecta.',
        archHintTap: 'Toca un componente para ver qué hace y cómo se conecta.',
      },
      experience: {
        eyebrow: 'Trayectoria',
        now: 'Actual',
        title: 'Experiencia y formación',
        subtitle:
          'Experiencia orientada a producción: desarrollo Full Stack, estabilidad operativa y mejora continua en entornos reales.',
        items: [
          {
            role: 'Desarrollador Full Stack Freelance',
            company: 'Networks Mayan Solutions',
            place: 'Remoto · Proyectos puntuales',
            date: '2025 — 2026',
            description:
              'Proyectos web freelance puntuales para distintos clientes de la empresa, desde el análisis de requerimientos hasta la entrega.',
            bullets: [
              'Aplicaciones a medida: Laravel en el backend y Vue 3, React o Angular en el frontend, con MySQL y PostgreSQL.',
              'Despliegue y calidad: contenedores Docker, Nginx y pruebas automatizadas con integración continua en GitHub Actions.',
              'Varios proyectos en paralelo: entregas por objetivos y comunicación directa con el equipo.',
            ],
            tags: ['Laravel', 'Vue 3', 'React', 'Docker', 'PostgreSQL'],
          },
          {
            role: 'Desarrollador Full Stack & Web Ops',
            company: 'Grupo Unifema',
            place: 'España · Remoto',
            date: 'Nov 2025 — Nov 2026',
            description:
              'Gestión integral del ciclo de vida del software y de la estabilidad del ecosistema empresarial.',
            bullets: [
              'Arquitectura multitenant: operación técnica y mantenimiento del sistema central «Gestinity», optimizando recursos para múltiples clientes.',
              'Mantenimiento crítico: diagnóstico y resolución de incidencias en producción (Laravel/PHP), asegurando la disponibilidad del servicio.',
              'Infraestructura: administración de entornos en Plesk, CRON jobs, bases de datos y despliegue seguro (SSL/TLS).',
            ],
            tags: ['Laravel', 'PHP 8+', 'Plesk', 'Multitenancy', 'MySQL'],
          },
          {
            role: 'Desarrollador Full Stack Junior',
            company: 'IVIC',
            place: 'Instituto Venezolano de Investigaciones Científicas',
            date: '2023 — 2024',
            description:
              'Operatividad de la plataforma educativa EDUQUIM (basada en Moodle): mantenimiento correctivo y evolutivo, gestión de bases de datos y soporte técnico para más de 200 estudiantes.',
            tags: ['PHP', 'SQL', 'Moodle', 'Linux'],
          },
          {
            role: 'Ingeniero de Sistemas',
            company: 'UNEFA',
            place: 'Miranda, Venezuela',
            date: '2021 — Dic 2026',
            description:
              'Título de Ingeniero de Sistemas. Trabajo de grado: sistema de monitoreo y control de tecnologías autónomas con interfaz gráfica tipo radar en un entorno simulado.',
            tags: ['Ingeniería de Sistemas', 'Python'],
          },
        ],
      },
      stack: {
        eyebrow: 'Herramientas',
        title: 'Stack técnico',
        subtitle: 'Lo que uso a diario, agrupado por área. En negrita, mi núcleo de trabajo.',
        languages: 'Lenguajes',
        frameworks: 'Frameworks y librerías',
        web: 'Frontend y web',
        dbDevops: 'Datos, DevOps y herramientas',
        data: 'Análisis de datos',
      },
      about: {
        eyebrow: 'Sobre mí',
        title: 'Más allá del código',
        subtitle: 'No solo programo funcionalidades: construyo soluciones que mueven el negocio.',
        cards: {
          architecture: {
            title: 'Arquitectura sólida',
            text: 'Sistemas modulares en Laravel, Node.js, Vue y React pensados para escalar, con código limpio y mantenible a largo plazo.',
          },
          ops: {
            title: 'Estabilidad operativa',
            text: 'Monitorización proactiva y despliegues seguros. Las aplicaciones en producción se mantienen rápidas, seguras y disponibles.',
          },
          async: {
            title: 'Comunicación asíncrona',
            text: 'Nativo del trabajo remoto: documento procesos, gestiono tickets en Jira y mantengo la información clara sin reuniones constantes.',
          },
          business: {
            title: 'Visión de negocio',
            text: 'Traduzco requerimientos técnicos complejos en soluciones tangibles que resuelven problemas reales y optimizan costos.',
          },
        },
      },
      contact: {
        eyebrow: 'Contacto',
        title: '¿Construimos algo juntos?',
        subtitle:
          'Estoy abierto a roles remotos y proyectos Full Stack / Web Ops.',
        email: 'Escríbeme',
        copy: 'Copiar email',
        copied: '¡Copiado!',
        whatsapp: 'WhatsApp',
      },
      footer: {
        rights: 'Diego Rodríguez. Todos los derechos reservados.',
        built: 'Hecho con React, Tailwind y Framer Motion.',
        top: 'Volver arriba',
      },
    },
  },
  en: {
    translation: {
      brand: 'Diego Rodríguez',
      skip: 'Skip to content',
      hero: {
        greeting: "Hi, I'm",
        name: 'Diego Rodríguez',
        role: 'Systems Engineer · Full Stack & Web Ops',
        lead:
          'I build and run web systems that stay up. I am a Systems Engineer who combines Full Stack development (Laravel, Node.js, Python, Vue, React) with a DevOps mindset to turn complex business requirements into fast, secure, maintainable software.',
        location: 'Venezuela · Remote',
        stats: {
          years: 'years of experience',
          repos: 'public repos',
          tech: 'technologies',
        },
        cta: {
          contact: "Let's talk",
          cv: 'Download CV',
          projects: 'See projects',
        },
        scroll: 'Scroll',
      },
      toggles: {
        theme: 'Toggle theme',
        lang: 'Switch language',
        menu: 'Open menu',
        close: 'Close menu',
      },
      nav: {
        home: 'Home',
        services: 'Services',
        projects: 'Projects',
        experience: 'Experience',
        stack: 'Stack',
        about: 'About',
        contact: 'Contact',
      },
      services: {
        eyebrow: 'Services',
        title: 'How I can help',
        subtitle: 'I work per project or hourly, remotely. These are the four things I do best and what you get with each one.',
        items: {
          custom: {
            title: 'Custom web systems',
            text: 'Management applications built around your process: inventory, sales, invoicing, bookings or admin dashboards. In Laravel, Node.js or Python, whichever fits the project.',
            points: [
              'Users, roles and per-module permissions',
              'PDF and Excel reports, bulk imports',
              'Responsive design for mobile and desktop',
            ],
            stack: ['Laravel', 'Node.js', 'Python', 'Vue 3', 'React', 'PostgreSQL'],
          },
          maintenance: {
            title: 'Laravel maintenance and rescue',
            text: 'I take over a system that is already in production: I fix bugs, upgrade it and leave it stable.',
            points: [
              'Incident diagnosis from logs and error traces',
              'PHP and Laravel version upgrades',
              'Deployment, cron jobs, SSL certificates and backups',
            ],
            stack: ['PHP 8', 'Laravel', 'Docker', 'Nginx', 'Plesk'],
          },
          apps: {
            title: 'Desktop and mobile apps',
            text: 'Windows programs and Android apps from a single web codebase, ready to install.',
            points: [
              'Installer and automatic updates',
              'Work offline',
              'Releases published on GitHub',
            ],
            stack: ['Electron', 'Capacitor', 'React', 'TypeScript'],
          },
          integrations: {
            title: 'Integrations and automation',
            text: 'I connect your system with other services and automate repetitive tasks.',
            points: [
              'REST APIs and third-party services',
              'AI assistants (OpenAI, Gemini) and Telegram bots',
              'Automated tests and continuous integration',
            ],
            stack: ['REST API', 'OpenAI', 'Gemini', 'GitHub Actions'],
          },
        },
        cta: {
          title: 'Have a project in mind?',
          text: 'Tell me what you need and I will reply with a clear scope, timeline and budget.',
          button: "Let's talk",
        },
      },
      projects: {
        eyebrow: 'Selected work',
        title: 'Projects',
        subtitle: 'Finished, published products, with the challenge they solve and the stack. Below, more repositories from GitHub.',
        featured: 'Featured',
        problem: 'Challenge',
        viewCode: 'View code',
        privateRepo: 'Private code',
        download: 'Download',
        screenshot: 'Screenshot',
        demo: 'Live demo',
        otherSection: 'More repositories',
        loading: 'Loading repositories…',
        error: 'Could not load repositories from GitHub.',
        empty: 'No more repositories to show.',
        allRepos: 'See all on GitHub',
        updated: 'Updated',
        architecture: 'Architecture',
        architectureLabel: 'Nexus WMS architecture diagram: browser, Laravel, MySQL, Redis, queue workers and a Flask microservice inside Docker.',
        archHintHover: 'Hover over a component to see what it does and how it connects.',
        archHintTap: 'Tap a component to see what it does and how it connects.',
      },
      experience: {
        eyebrow: 'Career',
        now: 'Current',
        title: 'Experience & education',
        subtitle:
          'Production-oriented experience: Full Stack delivery, operational stability and continuous improvement in real environments.',
        items: [
          {
            role: 'Freelance Full Stack Developer',
            company: 'Networks Mayan Solutions',
            place: 'Remote · Occasional projects',
            date: '2025 — 2026',
            description:
              "Occasional freelance web projects for several of the company's clients, from requirements analysis to delivery.",
            bullets: [
              'Custom applications: Laravel on the backend and Vue 3, React or Angular on the frontend, with MySQL and PostgreSQL.',
              'Deployment and quality: Docker containers, Nginx and automated tests with continuous integration on GitHub Actions.',
              'Several projects in parallel: goal-based deliveries and direct communication with the team.',
            ],
            tags: ['Laravel', 'Vue 3', 'React', 'Docker', 'PostgreSQL'],
          },
          {
            role: 'Full Stack Developer & Web Ops',
            company: 'Grupo Unifema',
            place: 'Spain · Remote',
            date: 'Nov 2025 — Nov 2026',
            description:
              'End-to-end ownership of the software lifecycle and the stability of the company ecosystem.',
            bullets: [
              'Multi-tenant architecture: technical operations and maintenance of the core “Gestinity” system, optimizing resources across multiple clients.',
              'Critical maintenance: diagnosis and resolution of production incidents (Laravel/PHP), keeping the service available.',
              'Infrastructure: Plesk environments, CRON jobs, databases and secure deployment (SSL/TLS).',
            ],
            tags: ['Laravel', 'PHP 8+', 'Plesk', 'Multitenancy', 'MySQL'],
          },
          {
            role: 'Junior Full Stack Developer',
            company: 'IVIC',
            place: 'Venezuelan Institute for Scientific Research',
            date: '2023 — 2024',
            description:
              'Kept the EDUQUIM learning platform (Moodle-based) running: corrective and evolutionary maintenance, database management and technical support for 200+ students.',
            tags: ['PHP', 'SQL', 'Moodle', 'Linux'],
          },
          {
            role: 'Systems Engineer (degree)',
            company: 'UNEFA',
            place: 'Miranda, Venezuela',
            date: '2021 — Dec 2026',
            description:
              'Systems Engineering degree. Thesis: a monitoring and control system for autonomous technologies with a radar-style graphical interface in a simulated environment.',
            tags: ['Systems Engineering', 'Python'],
          },
        ],
      },
      stack: {
        eyebrow: 'Toolbox',
        title: 'Tech stack',
        subtitle: 'What I use day to day, grouped by area. In bold, my core stack.',
        languages: 'Languages',
        frameworks: 'Frameworks & libraries',
        web: 'Frontend & web',
        dbDevops: 'Data, DevOps & tooling',
        data: 'Data analysis',
      },
      about: {
        eyebrow: 'About',
        title: 'Beyond the code',
        subtitle: "I don't just ship features: I build solutions that move the business forward.",
        cards: {
          architecture: {
            title: 'Solid architecture',
            text: 'Modular Laravel, Node.js, Vue and React systems built to scale, with clean code that stays maintainable over time.',
          },
          ops: {
            title: 'Operational stability',
            text: 'Proactive monitoring and safe deployments. Production apps stay fast, secure and available.',
          },
          async: {
            title: 'Async communication',
            text: 'Remote-native: I document processes, manage Jira tickets and keep information flowing without constant meetings.',
          },
          business: {
            title: 'Business mindset',
            text: 'I translate complex technical requirements into tangible solutions that solve real problems and cut costs.',
          },
        },
      },
      contact: {
        eyebrow: 'Contact',
        title: "Let's build something together",
        subtitle: "I'm open to remote roles and Full Stack / Web Ops projects.",
        email: 'Email me',
        copy: 'Copy email',
        copied: 'Copied!',
        whatsapp: 'WhatsApp',
      },
      footer: {
        rights: 'Diego Rodríguez. All rights reserved.',
        built: 'Built with React, Tailwind and Framer Motion.',
        top: 'Back to top',
      },
    },
  },
}
