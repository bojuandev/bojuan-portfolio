# 02-CODE_CONVENTIONS.md

## General Guidelines

### File Naming

- **Components:** PascalCase (`Header.astro`, `ProjectItem.astro`)
- **Utils/Types:** camelCase (`date-formatter.ts`, `tech.ts`)
- **Styles:** camelCase (`global.css`)
- **Pages:** lowercase with hyphens (`index.astro`, `privacy-policy.astro`)

### Astro Components

`.astro` components follow this structure:

```astro
---
// 1. Frontmatter: imports and server logic
import Component from './Component.astro';
const title = 'Hello';

---

<!-- 2. HTML template with {title} expressions -->
<div class="container">
  <h1>{title}</h1>
  <Component />
</div>

<!-- 3. Client script (optional, vanilla JS) -->
<script>
  // Client-side interactivity
</script>

<style>
  /* 4. Scoped styles (optional) */
  .container {
    max-width: 1200px;
  }
</style>
```

### TypeScript in Astro

```astro
---
// Native Astro types
interface Props {
  title: string;
  count?: number;
}

const { title, count = 0 }: Props = Astro.props;

// You can also use type imports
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

The project uses **Tailwind CSS v4** with the Vite plugin:

```javascript
// astro.config.mjs
vite: {
  plugins: [tailwindcss()]
}
```

### CSS Variables

Variables defined in `src/styles/global.css`:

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

`--primary` and `--secondary` can be used directly in Tailwind:

```html
<div class="bg-[--primary] text-[--secondary]">
  Styled content
</div>
```

---

## Component Patterns

### Props Interface

Define Props interfaces for reusable components:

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
├── components/      # Reusable components
├── layouts/         # Page layouts
├── pages/          # Routes/pages
├── styles/         # Global CSS
├── types/          # TypeScript types
└── utils/          # Utility functions
```

---

## AI-First Changelog (Jul 2026)

- Initial documentation creation
