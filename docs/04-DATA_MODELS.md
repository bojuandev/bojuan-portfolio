# 04-DATA_MODELS.md

## Overview

Este documento define los tipos TypeScript del proyecto. Todos los tipos estan en `src/types/`.

---

## TechType

**Archivo:** `src/types/tech.ts`

```typescript
export type TechType =
  | 'React'
  | 'Node.js'
  | 'Three.js'
  | 'TypeScript'
  | 'Java'
  | 'Spring Boot'
  | 'PostgreSQL'
  | 'Docker'
  | 'Figma'
  | 'Astro'
  | 'TailwindCSS'
  | 'Vercel'
  | 'Next.js'
  | 'Expo'
  | 'React Native'
  | 'SQLite'
  | 'AWS'
  | 'Python'
  | 'GraphQL'
  | 'MongoDB'
  | 'CI/CD'
  | 'Git'
  | 'Scrum'
  | 'NextUI'
  | 'Framer Motion'
  | 'R3F'
  | 'Rapier'
  | 'Blender';
```

### TechType Usage

Se usa para tipar las tecnologias usadas en cada proyecto:

```astro
---
import type { TechType } from '../types/tech';

interface ProjectProps {
  name: string;
  technologies: TechType[];
}
---
```

---

## Project Data Structure

```typescript
interface Project {
  name: string;
  description: string;
  image: string;
  technologies: TechType[];
  demoUrl?: string;
  repoUrl?: string;
}
```

---

## Work Experience Structure

```typescript
interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
  technologies: TechType[];
  logo?: string;
}
```

---

## Date Formatting

**Archivo:** `src/utils/date-formatter.ts`

Funcion para formatear fechas de experiencia laboral:

```typescript
export function formatDate(date: string): string;
```

---

## AI-First Changelog (Jul 2026)

- Initial documentation creation
