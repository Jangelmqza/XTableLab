<div align="center">

# ⚗️ XTableLab — Tabla Periódica Interactiva / Interactive Periodic Table

[![Live Demo](https://img.shields.io/badge/Demo-xtablelab.vercel.app-0284c7?logo=vercel&logoColor=white)](https://xtablelab.vercel.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-WebGL_3D-000000?logo=threedotjs&logoColor=white)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

**[🇲🇽 Español](#español) · [🇬🇧 English](#english)**

</div>

---

## 🇲🇽 Español

### ¿Por qué construí esto?

Estudiar la tabla periódica siempre ha sido un reto, tanto para estudiantes de preparatoria que la ven por primera vez como para universitarios que necesitan comprenderla a un nivel más profundo (química general, inorgánica, ingeniería, biología, medicina). Las herramientas existentes suelen ser simples fichas de consulta: muestran los datos, pero no te ayudan a *entender* por qué la tabla está organizada así ni la lógica detrás de las tendencias periódicas.

Desarrollé **XTableLab** para cambiar eso. El objetivo no es que el estudiante *consulte* la tabla, sino que la *entienda*. Cada elemento, simulador y módulo fue diseñado con esa pregunta en mente: ¿cómo puedo hacer que esto haga clic en la cabeza del estudiante?

### ¿Para quién es?

| Nivel | Uso principal |
|---|---|
| 🏫 **Preparatoria** | Introducción visual e intuitiva a la tabla periódica y los conceptos básicos de química |
| 🎓 **Universidad** | Herramienta didáctica de estudio con profundidad universitaria: configuración electrónica, tendencias periódicas, enlaces, geometría molecular 3D y simulaciones |

### ✨ Funcionalidades

- **Tabla periódica interactiva** — 118 elementos (IUPAC & NIST), 18 columnas, 7 periodos, con lantánidos y actínidos correctamente posicionados y vista adaptable de **Fichas Móvil**
- **Filtros avanzados y búsqueda inteligente** — por categoría, bloque cuántico (s/p/d/f), radioactividad, buscador en tiempo real sin acentos con coincidencia exacta destacada y termostato de 0 K a 6 000 K para ver el estado de la materia
- **Mapa de calor de tendencias** — visualiza electronegatividad, radio atómico, energía de ionización, afinidad electrónica, densidad, puntos de fusión/ebullición y masa, incluyendo **paleta Cividis apta para daltonismo**
- **Ficha de elemento y enlaces directos** — vista rápida + sección universitaria «A fondo» + modelo de Bohr animado + *deep linking* (`?el=Fe`, `?tab=vsepr`) para compartir elementos o módulos
- **Comparador de elementos** — compara 2 o 3 elementos en paralelo con predicción de tipo de enlace
- **Simulador de átomo** — modelo de Bohr dinámico, isótopos más abundantes, carga neta y franja de estabilidad nuclear N/Z
- **Simulador de configuración electrónica** — diagrama de Moeller, Aufbau teórico vs. experimental, Pauli, regla de Hund, cajas de orbitales y explicación de anomalías reales (Cr, Cu, Pd, Au, Lr…)
- **Simulador de enlaces químicos** — diferencia de electronegatividad de Pauling, carácter iónico, enlace metálico y visualización vectorial de dipolos
- **Simulador de Moléculas 3D (VSEPR / RPECV)** — visualizador WebGL interactivo con Three.js, rotación táctil/ratón, nubes de pares solitarios, vector dipolar neto, hibridación orbital y constructor Sandbox AXE
- **Módulo de quiz** — 4 modalidades de autoevaluación con retroalimentación teórica inmediata y estadísticas persistidas en `localStorage`
- **Accesibilidad, temas y PWA** — Modo Claro/Oscuro persistido, navegación 2D por teclado, atajos globales (`T`, `/`, `1–7`, `?`, `Esc`) y soporte instalable sin conexión (PWA)

### 🚀 Cómo correrlo localmente

```bash
# Clonar el repositorio
git clone https://github.com/Jangelmqza/XTableLab.git
cd XTableLab

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

```bash
# Pruebas, linter y build de producción
npm run lint
npm test
npm run build
```

### 🛠️ Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| React | 19 | UI framework |
| TypeScript | 6 | Tipado estático (`strict: true`) |
| Vite | 8 | Bundler y dev server |
| Tailwind CSS | 4 | Estilos y temas claro/oscuro |
| Three.js | 0.186 | Visualización molecular 3D (WebGL) |
| Lucide React | latest | Íconos |
| vite-plugin-pwa | 1.3 | Soporte PWA y caché sin conexión |
| Vitest & Oxlint | 5 / 1 | Pruebas unitarias y linting (CI en GitHub Actions) |

### 📁 Estructura del proyecto

```text
src/
├── components/
│   ├── PeriodicTable/     # Tabla, fichas móviles, filtros, mapa de calor
│   ├── ElementModal/      # Ficha de elemento + modelo de Bohr
│   ├── Comparator/        # Comparador de elementos
│   ├── Simulators/        # Simuladores: átomo, config. electrónica, enlaces y moléculas 3D (VSEPR)
│   ├── Quiz/              # Módulo de quizzes
│   ├── Navbar/            # Barra de navegación responsive
│   └── InfoModal/         # Guía didáctica y atajos
├── data/
│   ├── elementsData.ts    # Dataset de 118 elementos (IUPAC/NIST)
│   └── vseprData.ts       # Catálogo de moléculas 3D VSEPR
├── hooks/
│   └── useModalFocusTrap.ts # Gestión de foco y accesibilidad en modales
├── types/
│   ├── element.ts         # Tipos de elementos
│   └── vsepr.ts           # Tipos del motor VSEPR
└── utils/
    ├── bonds.ts           # Clasificación de enlaces y carácter iónico
    ├── electronConfig.ts  # Aufbau teórico/real y formato cuántico
    ├── filters.ts         # Búsqueda sin acentos y coincidencia exacta
    ├── format.ts          # Convención IUPAC de masas atómicas
    ├── nuclear.ts         # Isótopos, estabilidad N/Z y capas de iones
    ├── quizGenerator.ts   # Generador de preguntas científicas
    ├── trends.ts          # Tendencias periódicas y paleta Cividis
    ├── vseprEngine.ts     # Motor geométrico 3D AXE
    └── __tests__/         # Pruebas unitarias con Vitest
```

### 🗺️ Roadmap

- [x] PWA — modo sin conexión
- [x] Visualización 3D de moléculas (VSEPR / Three.js)
- [x] Modo claro / oscuro y paleta para daltonismo (Cividis)
- [ ] Gráficas 2D de tendencias periódicas con escala lineal/logarítmica
- [ ] Espectros de emisión atómica y series espectrales (Lyman, Balmer, Paschen)
- [ ] Flashcards con repetición espaciada (SM-2) y quiz ampliado
- [ ] Internacionalización completa (ES / EN)
- [ ] Modo profesor: compartir ejercicios y filtros por enlace

---

## 🇬🇧 English

### Why I built this

Studying the periodic table has always been a challenge — for high school students encountering it for the first time, and for university students who need to understand it at a deeper level (general chemistry, inorganic chemistry, engineering, biology, medicine). Most existing tools are simple reference cards: they show the data, but they don't help you *understand* why the table is organized the way it is, or the logic behind periodic trends.

I built **XTableLab** to change that. The goal isn't for students to *look up* the table — it's for them to *understand* it. Every element card, simulator, and module was designed with one question in mind: how can I make this click in the student's head?

### Who is it for?

| Level | Main use |
|---|---|
| 🏫 **High School** | Visual and intuitive introduction to the periodic table and basic chemistry concepts |
| 🎓 **University** | Educational study tool with university-level depth: electron configuration, periodic trends, chemical bonding, 3D molecular geometry, and simulations |

### ✨ Features

- **Interactive periodic table** — 118 IUPAC/NIST elements, 18 columns, 7 periods, properly placed lanthanides and actinides, plus an adaptive **Mobile Cards** view
- **Advanced filters & smart search** — by category, quantum block (s/p/d/f), radioactivity, accent-insensitive real-time search with highlighted exact matches, and a 0K–6000K thermostat to visualize states of matter
- **Periodic trend heatmap** — visualize electronegativity, atomic radius, ionization energy, electron affinity, density, melting/boiling points, and atomic mass, including a **colorblind-friendly Cividis palette**
- **Element detail card & deep linking** — quick view + "In Depth" university section + animated Bohr model + shareable URLs (`?el=Fe`, `?tab=vsepr`)
- **Element comparator** — compare 2 or 3 elements side by side with bond type prediction
- **Atom simulator** — dynamic Bohr model, most abundant isotopes, net charge, and N/Z nuclear stability band
- **Electron configuration simulator** — Moeller diagram, ideal vs. experimental Aufbau, Pauli exclusion, Hund's rule, orbital boxes, and real quantum anomalies (Cr, Cu, Pd, Au, Lr…)
- **Chemical bond simulator** — Pauling electronegativity difference, ionic character percentage, metallic bonding, and dipole vector visualization
- **3D Molecules Simulator (VSEPR)** — interactive Three.js WebGL viewer with touch/mouse orbit, lone pair clouds, net dipole vector, orbital hybridization, and an interactive AXE Sandbox builder
- **Quiz module** — 4 self-assessment modes with immediate theoretical feedback and persistent stats in `localStorage`
- **Accessibility, themes & PWA** — persistent Light/Dark mode, 2D keyboard navigation, global shortcuts (`T`, `/`, `1–7`, `?`, `Esc`), and offline installable PWA support

### 🚀 Getting started

```bash
# Clone the repository
git clone https://github.com/Jangelmqza/XTableLab.git
cd XTableLab

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

```bash
# Lint, unit tests, and production build
npm run lint
npm test
npm run build
```

### 🛠️ Tech stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19 | UI framework |
| TypeScript | 6 | Static typing (`strict: true`) |
| Vite | 8 | Bundler & dev server |
| Tailwind CSS | 4 | Styling & light/dark themes |
| Three.js | 0.186 | 3D molecular visualization (WebGL) |
| Lucide React | latest | Icons |
| vite-plugin-pwa | 1.3 | Installable PWA & offline caching |
| Vitest & Oxlint | 5 / 1 | Unit testing & linting (GitHub Actions CI) |

---

<div align="center">

Hecho con ❤️ para alguien especial · Made with ❤️ for someone special

</div>
