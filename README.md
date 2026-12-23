# Portfolio — Diego Rodríguez

Portafolio profesional construido como SPA moderna, con énfasis en **diseño propio**, **animaciones cuidadas en escritorio y móvil**, **modo claro/oscuro**, **i18n ES/EN** y una sección de proyectos “viva” que combina casos destacados curados + repositorios desde GitHub.

## Tecnologías

- **React 19 + Vite**: SPA por componentes.
- **Tailwind CSS**: sistema de diseño propio (paleta `cream / taupe / deep / night`, componentes `.btn`, `.chip`, `.surface`, `.eyebrow` en `src/index.css`). Modo oscuro con `darkMode: ['selector', '[data-theme="dark"]']`.
- **Framer Motion**: animaciones de entrada, scroll y micro-interacciones.
- **View Transition API**: revelado circular al cambiar de tema (si el navegador lo soporta).
- **i18next + react-i18next**: traducciones ES/EN persistidas en `localStorage`.
- **react-icons**: iconografía (Feather + Simple Icons).
- **GitHub REST API**: repos recientes y número de repos públicos, con caché en `sessionStorage` (1 h).

## Estructura de la página

1. **Hero**: monograma con órbita de tecnologías, nombre con revelado por palabras, cursor de terminal, CTA principal, descarga de CV (PDF en español o inglés según el idioma activo) y contadores animados.
2. **Servicios**: cuatro ofertas con lo que recibe el cliente, el stack de cada una y una llamada a contacto.
3. **Proyectos**: casos destacados (reto, stack, captura real y enlaces a código y descarga) + repos seleccionados de GitHub en orden curado.
4. **Experiencia y formación**: línea de tiempo de una columna que se dibuja con el scroll.
5. **Stack**: marquesina de tecnologías + skills por área (núcleo resaltado).
6. **Sobre mí**: principios de trabajo.
7. **Contacto**: CTA final con email, copiar al portapapeles y redes.

## Animaciones

- `Reveal` (`src/components/ui/Reveal.jsx`): aparición al hacer scroll; en móvil usa menos desplazamiento y duraciones más cortas.
- Header que se compacta al hacer scroll, barra de progreso de lectura e indicador de sección activa (scroll-spy).
- Inclinación 3D y brillo en tarjetas **solo con hover real** (`(hover: hover) and (pointer: fine)`); en táctil, efecto de pulsación.
- Menú móvil a pantalla completa con entrada escalonada.
- Todo respeta `prefers-reduced-motion` (`MotionConfig reducedMotion="user"` + reglas CSS).

## SEO y redes

- `meta description`, Open Graph y Twitter Card en `index.html`, con imagen `public/og-image.png` (1200×630).
- Favicon SVG con monograma y `apple-touch-icon.png`.
- **Pendiente al desplegar**: cambiar `/og-image.png` por la URL absoluta del dominio (LinkedIn/WhatsApp lo requieren) y añadir `og:url` / `canonical`.

## Accesibilidad

- Áreas táctiles mínimas de 44 px, enlace “saltar al contenido”, `focus-visible` visible, `aria-current` en la navegación y tema/idioma aplicados antes del primer pintado (sin parpadeo).

## Estructura de código

- `src/components`: secciones (`HeaderBar`, `HeroSection`, `ProjectsSection`, `ExperienceSection`, `SkillsSection`, `ValueProposition`, `FooterBar`).
- `src/components/ui`: piezas reutilizables (`Reveal`, `SectionHeading`, `TiltCard`, `Counter`, `Monogram`, `ThemeToggle`, `LangToggle`).
- `src/hooks`: `useTheme`, `useActiveSection`, `useMediaQuery`, `useGitHubProjects`, `useGitHubProfile`.
- `src/data`: traducciones, skills, proyectos destacados y redes.

## Scripts

```bash
npm run dev      # servidor de desarrollo
npm run build    # build de producción
npm run lint     # ESLint
```
