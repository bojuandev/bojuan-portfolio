# 01-ARCHITECTURE.md

## Stack Overview

| Categoria | Tecnologia | Version |
|-----------|------------|---------|
| Framework | Astro | 7.0.6 |
| Lenguaje | TypeScript | 5 |
| Styling | Tailwind CSS | 4.3.2 |
| Vite Plugin | @tailwindcss/vite | 4.3.2 |
| Adapter | @astrojs/vercel (static) | 11.0.2 |

---

## Astro Configuration

**Archivo:** `astro.config.mjs`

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

- **output: 'static'** - Genera sitio estatico (HTML pre-rendered)
- **adapter: vercel** - Despliegue en Vercel con soporte para Edge Network
- **tailwindcss via vite** - Plugin de Vite para Tailwind 4

---

## TypeScript Configuration

**Archivo:** `tsconfig.json`

```json
{
  "extends": "astro/tsconfigs/strict",
  "include": [".astro/types.d.ts", "**/*"],
  "exclude": ["dist"]
}
```

### TypeScript Notes

- Usa `astro/tsconfigs/strict` - Configuracion estricta de Astro
- Archivos `.astro` tienen suporte nativo para TypeScript
- Archivos en `src/types/` contienen tipos compartidos

---

## Project Output

```
dist/
├── _astro/              # Assets compilados (CSS, JS)
├── index.html           # Pagina principal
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
