# 01-ARCHITECTURE.md

## Stack Overview

| Category | Technology | Version |
|----------|------------|---------|
| Framework | Astro | 7.0.6 |
| Language | TypeScript | 5 |
| Styling | Tailwind CSS | 4.3.2 |
| Vite Plugin | @tailwindcss/vite | 4.3.2 |
| Adapter | @astrojs/vercel (static) | 11.0.2 |

---

## Astro Configuration

**File:** `astro.config.mjs`

```javascript
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel/static';

export default defineConfig({
  output: 'static',
  adapter: vercel({}),
  vite: {
    plugins: [tailwindcss()]
  }
});
```

### Config Key Points

- **output: 'static'** - Generates static site (pre-rendered HTML)
- **adapter: vercel** - Deploy to Vercel with Edge Network support
- **tailwindcss via vite** - Vite plugin for Tailwind 4

---

## TypeScript Configuration

**File:** `tsconfig.json`

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

### TypeScript Notes

- Uses `astro/tsconfigs/strict` - Strict Astro configuration
- `.astro` files have native TypeScript support
- Files in `src/types/` contain shared types

---

## Project Output

```
dist/
├── _astro/              # Compiled assets (CSS, JS)
├── index.html           # Main page
└── scoreboard-ecuavoley/
    └── privacy-policy.html
```

---

## Deployment

- **Platform:** Vercel
- **Type:** Static Site
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

---

## AI-First Changelog (Jul 2026)

- Initial documentation creation
