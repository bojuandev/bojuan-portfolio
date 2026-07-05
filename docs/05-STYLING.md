# 05-STYLING.md

## Styling System

El proyecto usa **Tailwind CSS v4** combinado con **CSS Variables** personalizadas.

---

## Tailwind CSS Configuration

Tailwind se configura via el plugin de Vite en `astro.config.mjs`:

```javascript
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  }
});
```

No hay archivo `tailwind.config.js` - Tailwind 4 no lo requiere.

---

## Global Styles

**Archivo:** `src/styles/global.css`

```css
@import "tailwindcss";

@theme {
  /* Custom fonts */
  --font-poppins: "Poppins", sans-serif;
  --font-questrial: "Questrial", sans-serif;
}

:root {
  --primary: #009dae;
  --secondary: #ff4f6e;
}

body {
  font-family: var(--font-questrial);
  background-color: #ffffff;
  color: #000000;
}
```

---

## Color Palette

### CSS Variables

| Variable | Hex | Uso |
|----------|-----|-----|
| `--primary` | `#009dae` | Color principal - turquesa |
| `--secondary` | `#ff4f6e` | Color secundario - rosa coral |

### Usage in HTML

```html
<div style="color: var(--primary); background-color: var(--secondary);">
  Content
</div>
```

### Usage in Tailwind

```html
<div class="bg-[--primary] text-[--secondary]">
  Content
</div>
```

---

## Fonts

### Poppins
- **Uso:** Titulos, headings, elementos destacados
- **Peso:** Varios (400, 500, 600, 700)
- **Import:** `@fontsource/poppins`

### Questrial
- **Uso:** Texto general, body copy
- **Peso:** 400 (regular)
- **Import:** `@fontsource/questrial`

---

## Font Classes

Tailwind usa estas fuentes via `@theme` en global.css:

```html
<h1 class="font-poppins font-bold">Title</h1>
<p class="font-questrial">Body text</p>
```

---

## Layout

### Max Width
- Contenedor principal: `max-w-5xl` (Astro default)

### Spacing
- Seccion padding: `px-4 py-8` (mobile), `px-8 py-16` (desktop)
- Gap entre secciones: `gap-8`

### Responsive
- Mobile first approach
- Breakpoints: default (mobile), `md:` (768px+), `lg:` (1024px+)

---

## AI-First Changelog (Jul 2026)

- Initial documentation creation
