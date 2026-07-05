# 03-PROJECT_STRUCTURE.md

## Directory Tree

```
bojuan-portfolio/
├── .git/                          # Git repository
├── .gitignore
├── .vscode/                       # VSCode settings
│   ├── extensions.json
│   └── launch.json
├── astro.config.mjs               # Astro configuration
├── package.json
├── package-lock.json
├── tsconfig.json
├── README.md
├── AGENTS.md                      # AI-first documentation entry point
├── public/                        # Static assets (copied to dist)
│   ├── bojuan-logo.svg
│   ├── favicon.svg
│   ├── files/
│   │   └── Bryan_Juanacio _CV_2025.pdf
│   └── pictures/
│       ├── banco-pichincha.png
│       ├── bryan-juanacio.webp
│       ├── condorsoft-logo.svg
│       ├── devsu.png
│       ├── image-seo.webp
│       ├── itzam.png
│       ├── logo-atlas-san-juan.webp
│       ├── logo-bojuan.webp
│       └── Macbook-Air-localhost.png
└── src/
    ├── assets/                    # SVG assets for components
    ├── components/                # Astro components
    ├── layouts/                   # Page layouts
    ├── pages/                     # Static pages (routing)
    ├── styles/                    # CSS files
    ├── types/                     # TypeScript types
    └── utils/                     # Utility functions
```

---

## Public vs Src Assets

### `public/`

Archivos estaticos que se copian directamente a `dist/`:
- Imagenes de proyectos
- PDF del CV
- Logos y favicon

### `src/assets/`

Recursos importados en codigo (SVG):
- Usados en componentes como `<img>` o via `import`

---

## Pages Routing

Astro usa file-based routing. Cada archivo `.astro` en `src/pages/` se convierte en una ruta:

| Archivo | Ruta |
|---------|------|
| `src/pages/index.astro` | `/` |
| `src/pages/scoreboard-ecuavoley/privacy-policy.astro` | `/scoreboard-ecuavoley/privacy-policy` |

---

## Component Categories

### Layout Components
- `Layout.astro` - Layout principal con HTML, head, fonts

### Section Components
- `Header.astro` - Navegacion header
- `Footer.astro` - Footer
- `BottomNavigation.astro` - Navegacion mobile
- `MainInfo.astro` - Seccion info principal
- `AboutMe.astro` - Seccion about
- `ProfilePicture.astro` - Foto de perfil
- `WorkExperience.astro` - Seccion experiencia laboral
- `ExperienceItem.astro` - Item individual de experiencia
- `Freelance.astro` - Seccion de proyectos freelance
- `TitleSection.astro` - Titulo de seccion

### Project Components
- `ProjectItem.astro` - Item de proyecto
- `ProjectPhoto.astro` - Foto de proyecto
- `DetailProject.astro` - Detalle expandido de proyecto

### UI Components
- `Button.astro` - Boton
- `LinkButton.astro` - Link estilizado como boton
- `LinkIcon.astro` - Link con icono
- `Tag.astro` - Tag/chip
- `TechLabel.astro` - Label de tecnologia

---

## AI-First Changelog (Jul 2026)

- Add Freelance.astro component (replaces Projects.astro)
- Add condorsoft-logo.svg and logo-atlas-san-juan.webp
