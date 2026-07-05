# AGENTS.md - Single Source of Truth

## Project Overview

**bojuan-portfolio** es un sitio web de portfolio personal para Bryan Juanacio (bojuanDev). Muestra experiencia laboral, proyectos (incluyendo "Our Llacta" - tour virtual 3D, y "Scoreboard EcuaVoley" - app móvil), e información personal.

**Live URL:** https://bojuan.dev/

---

## Documentation Navigation Map

```
AGENTS.md (este archivo)
├── docs/01-ARCHITECTURE.md       → Arquitectura del sistema completo
├── docs/02-CODE_CONVENTIONS.md  → Convenciones y patrones de codigo
├── docs/03-PROJECT_STRUCTURE.md → Estructura de carpetas y organizacion
├── docs/04-DATA_MODELS.md       → Interfaces TypeScript y schemas de datos
├── docs/05-STYLING.md           → Sistema de estilos y variables CSS
└── docs/06-COMPONENTS.md        → Inventario de componentes Astro
```

---

## Quick Reference

### Available Scripts

```bash
npm run dev      # Desarrollo (http://localhost:4321)
npm run build    # Build para produccion
npm run preview  # Preview del build
npm run astro    # CLI de Astro
```

### Key Technologies

| Categoria | Tecnologia | Version |
|-----------|------------|---------|
| Framework | Astro | 7.0.6 |
| Lenguaje | TypeScript | 5 |
| Styling | Tailwind CSS | 4.3.2 |
| Vite Plugin | @tailwindcss/vite | 4.3.2 |
| Deployment | @astrojs/vercel | 11.0.2 |
| Fonts | @fontsource/poppins | 5.2.5 |
| Fonts | @fontsource/questrial | 5.2.5 |

---

## Methodology: Single Source of Truth

Esta documentacion sigue el patron **Single Source of Truth** para proyectos AI-First:

1. **AGENTS.md** es el unico documento que un agente AI debe leer primero
2. Todos los documentos secundarios son **modulares e independientes**
3. Los documentos son **generados por humanos, consumidos por AI**
4. Cambios en codigo no requieren actualizar este documento (solo los docs especificos)

### How to Use This Documentation with AI

Cuando trabajes con un agente AI en este proyecto:

1. **Siempre referenciar AGENTS.md primero** - Proporciona el mapa de navegacion
2. **Consultar el documento especifico** segun la tarea:
   - Cambios en UI → COMPONENTS.md
   - Arquitectura → ARCHITECTURE.md
   - Convenciones de codigo → CODE_CONVENTIONS.md
   - Tipos de datos → DATA_MODELS.md
   - Estructura de archivos → PROJECT_STRUCTURE.md
   - Estilos → STYLING.md

---

## Project Characteristics

### Current State

- **Sitio estatico** - Genera HTML/CSS/JS estatico para Vercel
- **No tiene backend/API** - Portfolio estatico sin base de datos
- **No tiene tests** - Sin configuracion de jest/vitest
- **No tiene ESLint/Prettier personalizado** - Solo configuracion basica de Astro
- **No tiene error boundaries**

### Why Static?

El proyecto es un portfolio personal que:
- No requiere autenticacion de usuarios
- No necesita persistencia de datos
- Carga contenido estatico (CV PDF, imagenes de proyectos)
- Esta optimizado para CDN (Vercel static)

---

## Important Implementation Notes

### Colors

El proyecto usa variables CSS personalizadas:

```css
--primary: #009dae    /* Color principal - turquesa */
--secondary: #ff4f6e  /* Color secundario - rosa coral */
```

### Fonts

- **Poppins** - Para titulos y elementos destacados
- **Questrial** - Para texto general

---

## Contact

- **Developer:** bojuan.dev
- **Project URL:** https://bojuan.dev/
