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
├── docs/                          # AI-first documentation
├── scripts/                        # Build scripts (CV generator)
├── public/                        # Static assets (copied to dist)
│   ├── bojuan-logo.svg
│   ├── favicon.svg
│   ├── files/
│   │   └── Bryan_Juanacio_CV.pdf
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

Static files that are copied directly to `dist/`:
- Project images
- CV PDF
- Logos and favicon

### `src/assets/`

Resources imported in code (SVG):
- Used in components via `<img>` or `import`

---

## Pages Routing

Astro uses file-based routing. Each `.astro` file in `src/pages/` becomes a route:

| File | Route |
|------|-------|
| `src/pages/index.astro` | `/` |
| `src/pages/scoreboard-ecuavoley/privacy-policy.astro` | `/scoreboard-ecuavoley/privacy-policy` |

---

## Component Categories

### Layout Components
- `Layout.astro` - Main layout with HTML, head, fonts

### Section Components
- `Header.astro` - Header navigation
- `Footer.astro` - Footer
- `BottomNavigation.astro` - Mobile navigation
- `MainInfo.astro` - Main info section
- `AboutMe.astro` - About section
- `ProfilePicture.astro` - Profile photo
- `WorkExperience.astro` - Work experience section
- `ExperienceItem.astro` - Individual experience item
- `Freelance.astro` - Freelance projects section
- `TitleSection.astro` - Section title

### Project Components
- `ProjectItem.astro` - Project item
- `ProjectPhoto.astro` - Project photo
- `DetailProject.astro` - Expanded project detail

### UI Components
- `Button.astro` - Button
- `LinkButton.astro` - Link styled as button
- `LinkIcon.astro` - Link with icon
- `Tag.astro` - Tag/chip
- `TechLabel.astro` - Technology label

---

## AI-First Changelog (Jul 2026)

- Add Freelance.astro component (replaces Projects.astro)
- Add condorsoft-logo.svg and logo-atlas-san-juan.webp
- Add scripts/ directory for CV generator
