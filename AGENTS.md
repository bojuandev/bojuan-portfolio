# AGENTS.md - Single Source of Truth

## Project Overview

**bojuan-portfolio** is a personal portfolio website for Bryan Juanacio (bojuanDev). Showcases work experience, projects (including "Our Llacta" - 3D virtual tour, and "Scoreboard EcuaVoley" - mobile app), and personal information.

**Live URL:** https://bojuan.dev/

---

## Documentation Navigation Map

```
AGENTS.md (this file)
├── docs/01-ARCHITECTURE.md       → Complete system architecture
├── docs/02-CODE_CONVENTIONS.md  → Coding conventions and patterns
├── docs/03-PROJECT_STRUCTURE.md → Folder structure and organization
├── docs/04-DATA_MODELS.md       → TypeScript interfaces and data schemas
├── docs/05-STYLING.md           → Styles system and CSS variables
├── docs/06-COMPONENTS.md        → Astro components inventory
└── docs/07-CV_GENERATOR.md      → CV PDF generation system
```

---

## Quick Reference

### Available Scripts

```bash
npm run dev          # Development (http://localhost:4321)
npm run build        # Production build
npm run preview      # Preview build
npm run astro        # Astro CLI
npm run generate:cv  # Generate CV PDF
```

### Key Technologies

| Category | Technology | Version |
|----------|------------|---------|
| Framework | Astro | 7.0.6 |
| Language | TypeScript | 5 |
| Styling | Tailwind CSS | 4.3.2 |
| Vite Plugin | @tailwindcss/vite | 4.3.2 |
| Deployment | @astrojs/vercel | 11.0.2 |
| Fonts | @fontsource/poppins | 5.2.5 |
| Fonts | @fontsource/questrial | 5.2.5 |

---

## Methodology: Single Source of Truth

This documentation follows the **Single Source of Truth** pattern for AI-First projects:

1. **AGENTS.md** is the only document an AI agent must read first
2. All secondary documents are **modular and independent**
3. Documents are **human-generated, AI-consumable**
4. Code changes don't require updating this document (only specific docs)

### How to Use This Documentation with AI

When working with an AI agent on this project:

1. **Always reference AGENTS.md first** - Provides the navigation map
2. **Consult the specific document** according to the task:
   - UI changes → COMPONENTS.md
   - Architecture → ARCHITECTURE.md
   - Code conventions → CODE_CONVENTIONS.md
   - Data types → DATA_MODELS.md
   - File structure → PROJECT_STRUCTURE.md
   - Styles → STYLING.md
   - CV generation → CV_GENERATOR.md

---

## Project Characteristics

### Current State

- **Static site** - Generates static HTML/CSS/JS for Vercel
- **No backend/API** - Static portfolio without database
- **No tests** - No jest/vitest configuration
- **No ESLint/Prettier custom config** - Only basic Astro config
- **No error boundaries**

### Why Static?

The project is a personal portfolio that:
- Doesn't require user authentication
- Doesn't need data persistence
- Loads static content (CV PDF, project images)
- Is optimized for CDN (Vercel static)

---

## Important Implementation Notes

### Colors

The project uses custom CSS variables:

```css
--primary: #009dae    /* Primary color - turquoise */
--secondary: #ff4f6e  /* Secondary color - coral pink */
```

### Fonts

- **Poppins** - For titles and highlighted elements
- **Questrial** - For general text

---

## Contact

- **Developer:** bojuan.dev
- **Project URL:** https://bojuan.dev/
