# 02-CODE_CONVENTIONS.md

## General Guidelines

### File Naming

- **Components:** PascalCase (`Header.astro`, `ProjectItem.astro`)
- **Utils/Types:** camelCase (`date-formatter.ts`, `tech.ts`)
- **Styles:** camelCase (`global.css`)
- **Pages:** lowercase con guiones (`index.astro`, `privacy-policy.astro`)

### Astro Components

Los componentes `.astro` siguen esta estructura:

```astro
---
// 1. Frontmatter: imports y logica de servidor
import Component from './Component.astro';
const title = 'Hello';

---

<!-- 2. Template HTML con expresiones {title} -->
<div class="container">
  <h1>{title}</h1>
  <Component />
</div>

<!-- 3. Script del cliente (opcional, vanilla JS) -->
<script>
  // Client-side interactivity
</script>

<style>
  /* 4. Scoped styles (opcional) */
  .container {
    max-width: 1200px;
  }
</style>
```

### TypeScript in Astro

```astro
---
// Tipos nativos de Astro
interface Props {
  title: string;
  count?: number;
}

const { title, count = 0 }: Props = Astro.props;

// Tambien puedes usar type imports
import type { TechType } from '../types/tech';
---
```

---

## Import Patterns

### Components

```astro
---
import Header from '../components/Header.astro';
import ProjectItem from '../components/ProjectItem.astro';
---
```

### Types

```astro
---
import type { TechType } from '../types/tech';
---
```

### Utils

```astro
---
import { formatDate } from '../utils/date-formatter';
---
```

---

## CSS Conventions

### Tailwind CSS

El proyecto usa **Tailwind CSS v4** con el plugin de Vite:

```javascript
// astro.config.mjs
vite: {
  plugins: [tailwindcss()]
}
```

### CSS Variables

Variables definidas en `src/styles/global.css`:

```css
:root {
  --primary: #009dae;
  --secondary: #ff4f6e;
}
```

### Using CSS Variables

```html
<div style="color: var(--primary)">
  Content
</div>
```

### Tailwind Custom Colors

Los colores `--primary` y `--secondary` pueden ser usados directamente en Tailwind:

```html
<div class="bg-[--primary] text-[--secondary]">
  Styled content
</div>
```

---

## Component Patterns

### Props Interface

Definir interfaces de Props para componentes reutilizables:

```astro
---
interface Props {
  title: string;
  subtitle?: string;
  variant?: 'primary' | 'secondary';
}

const { title, subtitle = '', variant = 'primary' }: Props = Astro.props;
---
```

### Slot Usage

```astro
<div class="card">
  <slot name="header" />
  <div class="content">
    <slot />
  </div>
  <slot name="footer" />
</div>
```

---

## File Organization

```
src/
├── components/      # Componentes reutilizables
├── layouts/         # Layouts de pagina
├── pages/          # Rutas/paginas
├── styles/         # CSS global
├── types/          # Tipos TypeScript
└── utils/          # Funciones de utilidad
```

---

## AI-First Changelog (Jul 2026)

- Initial documentation creation
