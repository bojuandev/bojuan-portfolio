# 04-DATA_MODELS.md

## Overview

This document defines the TypeScript types of the project. All types are in `src/types/`.

---

## TechType

**File:** `src/types/tech.ts`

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

Used to type technologies used in each project:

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

**File:** `src/utils/date-formatter.ts`

Function to format work experience dates:

```typescript
export function formatDate(date: string): string;
```

---

## AI-First Changelog (Jul 2026)

- Initial documentation creation
