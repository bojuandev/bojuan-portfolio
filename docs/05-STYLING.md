# 05-STYLING.md

## Styling System

The project uses **Tailwind CSS v4** combined with **custom CSS Variables**.

---

## Tailwind CSS Configuration

Tailwind is configured via the Vite plugin in `astro.config.mjs`:

```javascript
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  vite: {
    plugins: [tailwindcss()]
  }
});
```

No `tailwind.config.js` file - Tailwind 4 doesn't require it.

---

## Global Styles

**File:** `src/styles/global.css`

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

| Variable | Hex | Use |
|----------|-----|-----|
| `--primary` | `#009dae` | Primary color - turquoise |
| `--secondary` | `#ff4f6e` | Secondary color - coral pink |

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
- **Use:** Titles, headings, highlighted elements
- **Weight:** Various (400, 500, 600, 700)
- **Import:** `@fontsource/poppins`

### Questrial
- **Use:** General text, body copy
- **Weight:** 400 (regular)
- **Import:** `@fontsource/questrial`

---

## Font Classes

Tailwind uses these fonts via `@theme` in global.css:

```html
<h1 class="font-poppins font-bold">Title</h1>
<p class="font-questrial">Body text</p>
```

---

## Layout

### Max Width
- Main container: `max-w-5xl` (Astro default)

### Spacing
- Section padding: `px-4 py-8` (mobile), `px-8 py-16` (desktop)
- Gap between sections: `gap-8`

### Responsive
- Mobile first approach
- Breakpoints: default (mobile), `md:` (768px+), `lg:` (1024px+)

---

## AI-First Changelog (Jul 2026)

- Initial documentation creation
