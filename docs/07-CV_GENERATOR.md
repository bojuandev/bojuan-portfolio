# CV Generator

PDF generation system for Bryan Juanacio's CV (bojuanDev).

---

## Usage

```bash
npm run generate:cv
```

Generates PDF at: `public/files/Bryan_Juanacio_CV.pdf`

---

## Architecture

```
scripts/
├── cv-data.cjs          # CV data (name, experience, etc.)
├── cv-template.html     # HTML template with EJS syntax
└── generate-cv.cjs     # PDF generation script
```

### Dependencies

| Package | Version | Use |
|---------|---------|-----|
| html-pdf-node | ^1.0.8 | PDF generation from HTML |
| ejs | ^6.0.1 | Template engine for data interpolation |

---

## Data Flow

```
cv-data.cjs (JS data)
    ↓
generate-cv.cjs (compiles template with EJS)
    ↓
cv-template.html (HTML with <%= %> placeholders)
    ↓
html-pdf-node (converts HTML → PDF)
    ↓
public/files/Bryan_Juanacio_CV.pdf
```

---

## Template System

The template uses **EJS** for data interpolation:

```ejs
<%= name %>           → Variables
<% experience.forEach(function(exp) { %>
<%= exp.company %>    → Arrays/Objects
<% }); %>
```

### Available Variables

| Variable | Type | Description |
|----------|------|-------------|
| `name` | string | Full name |
| `title` | string | Professional title |
| `yearsExperience` | number | Years of experience (auto-calculated) |
| `summary` | string | Professional summary |
| `email` | string | Contact email |
| `phone` | string | Phone number |
| `website` | string | Website URL |
| `location` | string | Location |
| `linkedin` | string | LinkedIn URL |
| `photo` | string | Photo URL (base64 or URL) |
| `experience` | array | Work experience list |
| `education` | array | Education list |
| `projects` | array | Projects list |
| `technologies` | array | Technologies list |
| `languages` | array | Languages list |

---

## Design System

### Colors

| Color | Hex | Use |
|-------|-----|-----|
| Turquoise | `#009DAE` | Primary, names, titles, borders |
| Coral Red | `#FF4F6E` | Accents, title, position, links |
| Gold | `#D4AF37` | Section icons, decorative borders |
| Gray | `#555`, `#666`, `#888` | Secondary text, descriptions |

### Fonts

| Font | Use | Weight |
|------|-----|--------|
| Poppins | Names, titles, sections | 600, 800 |
| Questrial | Body, descriptions | 400 |

**CDN:** Google Fonts (automatically downloaded on generation)

---

## Modifying Data

To update the CV, edit `scripts/cv-data.cjs`:

```javascript
const cvData = {
  name: "Bryan Juanacio",
  title: "Full Stack Developer & AI Specialist",
  experience: [
    {
      company: "CondorSoft",
      position: "Full Stack Developer",
      period: "Apr 2019 - Present",
      isCurrent: true,
      description: "..."
    },
    // More experiences...
  ],
  // More fields...
};
```

---

## PDF Output

| Property | Value |
|-----------|-------|
| Format | A4 |
| Orientation | Portrait |
| Margin | html-pdf-node default |
| File size | ~3.4 MB |

---

## Deployment

The PDF is generated locally and uploaded to Vercel as a static file in `public/files/`.

**Note:** Not generated at build time, it's a manual process:
1. Edit `cv-data.cjs`
2. Run `npm run generate:cv`
3. Commit + push (PDF is automatically uploaded to Vercel)

---

## Troubleshooting

### PDF not generated
```bash
node scripts/generate-cv.cjs
```
Check console for errors.

### Photo not showing
Verify that the photo path in `cv-data.cjs` is valid (base64 or absolute URL).

### Fonts not loading
The template uses Google Fonts CDN. Requires internet connection to generate.
