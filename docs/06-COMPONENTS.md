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

**Descripcion:** Seccion "Sobre mi" con descripcion personal y educacion. Anios de experiencia se calculan automaticamente desde 2019.

---

### ProfilePicture.astro

**Props:** Ninguna

**Descripcion:** Componente para mostrar foto de perfil con animaciones SVG.

---

### WorkExperience.astro

**Props:** Ninguna

**Descripcion:** Seccion de experiencia laboral. Renderiza lista de `ExperienceItem` en orden cronologico inverso.

---

### ExperienceItem.astro

**Props:** `experience: Experience`

```typescript
interface Experience {
  company: string;
  companyLogo?: string;
  positionInTheCompany: string;
  isCurrentCompany?: boolean;
  startDate: Date;
  endDate: Date;
  description: string;
  redirectLink?: string;
}
```

**Descripcion:** Card individual de experiencia laboral con timeline visual. Logo con fondo negro para visibilidad.

---

### Freelance.astro

**Props:** Ninguna

**Descripcion:** Seccion de proyectos freelance/personales. Incluye Our Llacta, Atlas San Juan, y Scoreboard EcuaVoley. Los proyectos pueden ocultarse con `visible: false`.

---

### TitleSection.astro

**Props:** `title: string, icon?: "briefcase" | "link" | "code" | "user-check"`

**Descripcion:** Titulo decorativo de seccion con icono.

---

## Project Components

### ProjectItem.astro

**Props:** `project: Project`

```typescript
interface Project {
  photo: string;
  title: string;
  detail: string;
  githubLink?: string;
  projectLink?: string;
  tags?: TechType[];
  hideCode?: boolean;
  visible?: boolean;
}
```

**Descripcion:** Card de proyecto con imagen, descripcion, y links. El campo `visible: false` oculta el proyecto.

---

### ProjectPhoto.astro

**Props:** `photo: string, alt?: string`

**Descripcion:** Wrapper para fotos de proyecto con hover effect. Usa `object-contain` para evitar cortes en logos.

---

### DetailProject.astro

**Props:** `title: string, detail: string, githubLink?: string, projectLink?: string, tags?: TechType[], hideCode?: boolean`

**Descripcion:** Vista expandida de detalle de proyecto con tech labels. El campo `hideCode: true` oculta el boton de Code.

---

## UI Components

### Button.astro

**Props:**
- `variant?: 'primary' | 'secondary'` (default: 'primary')
- `showLeftIcon?: boolean`
- `leftIcon?: 'github' | 'link'`

**Descripcion:** Boton estilizado con soporte para iconos.

---

### LinkButton.astro

**Props:** `href: string, label: string`

**Descripcion:** Link estilizado como boton con flecha.

---

### LinkIcon.astro

**Props:** `href: string, icon?: "github" | "linkedin" | "mail"`

**Descripcion:** Icono circular clickeable para redes sociales.

---

### Tag.astro

**Props:** Ninguna (usa slot)

**Descripcion:** Chip/tag simple para labels.

---

### TechLabel.astro

**Props:** `tech: TechType`

**Descripcion:** Label especial para tecnologias con colores y logos predefinidos.

**Colores por tecnologia:**
- `Next.js`, `Three.js`, `Expo`: fondo negro
- `React`, `React Native`: fondo azul `#0074a6`
- `AI`: fondo amarillo `bg-yellow-500`
- otras: fondo azul oscuro `#133258`

---

## Usage Examples

### Renderizar Freelance

```astro
---
import Freelance from '../components/Freelance.astro';
---
<Freelance />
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

- Add Freelance.astro component (replaces Projects.astro)
- Add sparkles.svg for AI tag
- AI tag now uses golden background (yellow-500) with sparkles icon
- Add visible and hideCode props for ProjectItem and DetailProject
- ProjectPhoto uses object-contain for logos
- AboutMe calculates years of experience automatically from April 2019
- ExperienceItem logo has black background for visibility
