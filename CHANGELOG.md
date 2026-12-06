# Changelog

Todos los cambios relevantes de **XTableLab** se documentan en este archivo.
El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/) y el proyecto sigue [Versionado Semántico](https://semver.org/lang/es/).

## [2.3.0] — 2026-12-05

### Añadido
- Hook reutilizable `useModalFocusTrap` con trampa de foco (`Tab` / `Shift+Tab`), bloqueo de scroll del fondo, restauración de foco y `aria-labelledby` enlazado en `ElementModal` e `InfoModal`.
- Workflow de integración continua en GitHub Actions (`.github/workflows/ci.yml`) con `oxlint`, `tsc --noEmit`, `vitest` y `vite build`.
- Metadatos SEO, OpenGraph, Twitter Card, enlace `canonical` y `<meta name="theme-color">` dinámico según el tema claro/oscuro.
- Licencia MIT ([LICENSE](LICENSE)) y enlace correspondiente en el pie de página.
- Archivo formal `CHANGELOG.md` y caché bajo demanda (`CacheFirst`) en la PWA para los chunks 3D (`three-vendor` y `Vsepr3DSimulator`).

### Cambiado
- Centralización de los colores de Modo Claro en variables CSS dentro de `src/index.css`.
- Extracción de `generateQuestion`, `QuizCategory` y `Question` a `src/utils/quizGenerator.ts` (eliminando el warning `react/only-export-components`).
- Unificación del formato de configuración electrónica (`formatElectronConfiguration`) en Comparador, Simulador Aufbau y Quiz.
- Separación de `three` en un chunk independiente (`three-vendor`) mediante `manualChunks`.
- Actualización de `README.md` (español e inglés) con enlace en vivo, funcionalidades recientes, stack, estructura y roadmap.
- Actualización de dependencias menores y parches de seguridad (`vite` 8.4.1, `terser` 5.51.4, etc.).

### Corregido
- Evitado el apilamiento de modales al pulsar `?` o `F1` con la ficha de un elemento abierta.
- Contraste en Modo Claro para la barra «Coincidencia exacta» (`bg-emerald-950/50`, `text-emerald-100`) y degradados laterales de desplazamiento (`from-slate-950/85`).
- Exclusión explícita de `dist`, `node_modules` y `public` en `.oxlintrc.json` para el runner de CI.

## [2.2.0] — 2026-11-12

### Cambiado
- Barra de acciones del modal de elemento en móvil movida al final del scroll con `flex-wrap` para no tapar el «Análisis Cuántico» ni desbordarse horizontalmente.
- Coincidencia exacta destacada en la vista Tabla (barra superior de acceso rápido, insignia `★` y atenuación de coincidencias parciales).
- Ajustes de márgenes en navegación (`min-[1680px]`) y tipografía de celdas largas en resoluciones intermedias.
- Placeholder del buscador acortado para lectura completa en móvil.

### Corregido
- Botones laterales de desplazamiento (`‹` / `›`) elevados a `z-40` para no quedar cubiertos por celdas en hover/focus, y scroll táctil reforzado (`touch-pan-x touch-pan-y`).
- Espacio tras el año en el pie de página (`© 2026 Jose Angel Márquez Ramírez`).
- Eliminación del retraso de opacidad inicial en la primera apertura de la ficha.

## [2.1.1] — 2026-11-11

### Corregido
- Contraste completo en Modo Claro en fichas, constantes, periodo/grupo, electrones por capa, botón Compartir, modelo de Bohr y Fichas Móvil.
- Priorización de coincidencias exactas en el buscador (`Fe` → Hierro, `Oro` → Oro).
- Convención IUPAC para masas atómicas (Polonio `[209]`), corrección del descubridor del Hierro y unificación del orden de configuración electrónica entre «Resumen» y «A Fondo».
- Navegación superior responsive con menú colapsable y desplazamiento horizontal asistido en la cuadrícula.

## [2.0.0] — 2026-10-19

### Añadido
- **Módulo de Geometría Molecular 3D (VSEPR / RPECV):** visualizador WebGL interactivo con Three.js, rotación táctil/ratón, zoom, auto-rotación, catálogo de moléculas reales (SN 2 a 6), nubes de pares solitarios, vector dipolar neto, ángulos reales vs. ideales, hibridación orbital (`sp` a `sp³d²`) y constructor Sandbox AXE.

## [1.3.0] — 2026-10-19

### Añadido
- Suite de pruebas unitarias con Vitest (`chemistry.test.ts`).
- Paleta **Cividis** apta para daltonismo en el mapa de calor.
- Carga diferida (`React.lazy` + `Suspense`) por módulo y memoización (`React.memo`) en celdas.
- Extracción de utilidades científicas (`bonds.ts`, `electronConfig.ts`, `filters.ts`, `nuclear.ts`).

### Corregido
- Anomalías cuánticas reales vs. Aufbau ideal y orden de notación cuántica.
- Alineación de textos de radio atómico y electronegatividad, y sublimación del Arsénico.
- Isótopos más abundantes, estabilidad nuclear (Tc, Pm, Bi) y llenado cuántico de iones.
- Clasificación unificada de enlaces químicos (incluyendo enlace metálico).

## [1.2.1] — 2026-10-18

### Corregido
- Respuesta de enlace `C–H` en el módulo de quiz (`Enlace Covalente No Polar`).
- Diseño a 2 columnas y formato de densidades bajas (`mg/cm³`) en el comparador.
- Búsqueda insensible a acentos, orientación libre en PWA y activación de `strict: true` en TypeScript.

## [1.2.0] — 2026-10-02

### Añadido
- Modo Claro / Oscuro persistido en `localStorage`.
- Navegación bidimensional por teclado en la tabla (flechas, `Home`, `End`), atajos globales y mejoras de accesibilidad WCAG.

## [1.1.0] — 2026-10-01

### Añadido
- Vista adaptable de **Fichas Móvil**, *deep linking* por URL (`?el=`, `?tab=`), botón para compartir elemento, persistencia del quiz en `localStorage` y soporte instalable PWA.

## [1.0.0] — 2026-10-01

### Añadido
- Lanzamiento inicial: tabla periódica interactiva de 118 elementos, filtros, mapa de calor, ficha con modelo de Bohr, comparador, simuladores (átomo, configuración electrónica, enlaces) y módulo de quizzes.
