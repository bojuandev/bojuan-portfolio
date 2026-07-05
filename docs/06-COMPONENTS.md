# 06-COMPONENTS.md

## Components Overview

Inventario de todos los componentes Astro en `src/components/`.

---

## Layout Components

### Layout.astro

**Props:** Ninguna (layout principal)

**Descripcion:** Layout HTML base con metadata SEO, fonts, y estilos globales.

**Ubicacion:** `src/layouts/Layout.astro`

---

## Header Components

### Header.astro

**Props:** Ninguna

**Descripcion:** Navegacion principal del sitio. Incluye logo y links de seccion.

---

### Footer.astro

**Props:** Ninguna

**Descripcion:** Footer con links a redes sociales y copyright.

---

### BottomNavigation.astro

**Props:** Ninguna

**Descripcion:** Navegacion inferior fija para mobile. Solo visible en pantallas pequenas.

---

## Section Components

### MainInfo.astro

**Props:** Ninguna

**Descripcion:** Seccion principal con presentacion. Incluye titulo y descripcion breve.

---

### AboutMe.astro

**Props:** Ninguna

**Descripcion:** Seccion "Sobre mi" con descripcion personal.

---

### ProfilePicture.astro

**Props:** Ninguna

**Descripcion:** Componente para mostrar foto de perfil.

---

### WorkExperience.astro

**Props:** Ninguna

**Descripcion:** Seccion de experiencia laboral. Renderiza lista de `ExperienceItem`.

---

### ExperienceItem.astro

**Props:** `experience: Experience`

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

**Descripcion:** Card individual de experiencia laboral.

---

### Projects.astro

**Props:** Ninguna

**Descripcion:** Seccion de proyectos. Renderiza grid de `ProjectItem`.

---

### TitleSection.astro

**Props:** `title: string`

**Descripcion:** Titulo decorativo de seccion con linea.

---

## Project Components

### ProjectItem.astro

**Props:** `project: Project`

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

**Descripcion:** Card de proyecto con imagen, descripcion, y links.

---

### ProjectPhoto.astro

**Props:** `src: string, alt: string`

**Descripcion:** Wrapper para fotos de proyecto con estilos consistentes.

---

### DetailProject.astro

**Props:** `project: Project`

**Descripcion:** Vista expandida de detalle de proyecto (usado en modal/overlay).

---

## UI Components

### Button.astro

**Props:**
- `variant?: 'primary' | 'secondary'` (default: 'primary')
- `href?: string`
- `target?: string`

**Descripcion:** Boton estilizado. Si tiene `href`, renderiza como `<a>`.

---

### LinkButton.astro

**Props:** `href: string, icon?: string`

**Descripcion:** Link estilizado como boton con icono opcional.

---

### LinkIcon.astro

**Props:** `href: string, icon: string`

**Descripcion:** Icono clickeable (GitHub, LinkedIn, etc).

---

### Tag.astro

**Props:** `text: string`

**Descripcion:** Chip/tag simple para labels.

---

### TechLabel.astro

**Props:** `tech: TechType`

**Descripcion:** Label especial para tecnologias con colores predefinidos.

---

## Usage Examples

### Renderizar Projects

```astro
---
import Projects from '../components/Projects.astro';
---
<Projects />
```

### Renderizar WorkExperience

```astro
---
import WorkExperience from '../components/WorkExperience.astro';
---
<WorkExperience />
```

### Usar Button

```astro
---
import Button from '../components/Button.astro';
---
<Button variant="primary" href="https://github.com">GitHub</Button>
```

---

## AI-First Changelog (Jul 2026)

- Initial documentation creation
