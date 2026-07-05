# 06-COMPONENTS.md

## Components Overview

Inventory of all Astro components in `src/components/`.

---

## Layout Components

### Layout.astro

**Props:** None (main layout)

**Description:** Base HTML layout with SEO metadata, fonts, and global styles.

**Location:** `src/layouts/Layout.astro`

---

## Header Components

### Header.astro

**Props:** None

**Description:** Main site navigation. Includes logo and section links.

---

### Footer.astro

**Props:** None

**Description:** Footer with social media links and copyright.

---

### BottomNavigation.astro

**Props:** None

**Description:** Fixed bottom navigation for mobile. Only visible on small screens.

---

## Section Components

### MainInfo.astro

**Props:** None

**Description:** Main presentation section. Includes title and brief description.

---

### AboutMe.astro

**Props:** None

**Description:** "About me" section with personal description and education. Years of experience are calculated automatically from 2019.

---

### ProfilePicture.astro

**Props:** None

**Description:** Component to display profile photo with SVG animations.

---

### WorkExperience.astro

**Props:** None

**Description:** Work experience section. Renders list of `ExperienceItem` in reverse chronological order.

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

**Description:** Individual work experience card with visual timeline. Logo has black background for visibility.

---

### Freelance.astro

**Props:** None

**Description:** Freelance/personal projects section. Includes Our Llacta, Atlas San Juan, and Scoreboard EcuaVoley. Projects can be hidden with `visible: false`.

---

### TitleSection.astro

**Props:** `title: string, icon?: "briefcase" | "link" | "code" | "user-check"`

**Description:** Decorative section title with icon.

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

**Description:** Project card with image, description, and links. The `visible: false` field hides the project.

---

### ProjectPhoto.astro

**Props:** `photo: string, alt?: string`

**Description:** Wrapper for project photos with hover effect. Uses `object-contain` to avoid cropping logos.

---

### DetailProject.astro

**Props:** `title: string, detail: string, githubLink?: string, projectLink?: string, tags?: TechType[], hideCode?: boolean`

**Description:** Expanded project detail view with tech labels. The `hideCode: true` field hides the Code button.

---

## UI Components

### Button.astro

**Props:**
- `variant?: 'primary' | 'secondary'` (default: 'primary')
- `showLeftIcon?: boolean`
- `leftIcon?: 'github' | 'link'`

**Description:** Styled button with icon support.

---

### LinkButton.astro

**Props:** `href: string, label: string`

**Description:** Link styled as button with arrow.

---

### LinkIcon.astro

**Props:** `href: string, icon?: "github" | "linkedin" | "mail"`

**Description:** Clickable circular icon for social networks.

---

### Tag.astro

**Props:** None (uses slot)

**Description:** Simple tag/chip for labels.

---

### TechLabel.astro

**Props:** `tech: TechType`

**Description:** Special label for technologies with predefined colors and logos.

**Colors by technology:**
- `Next.js`, `Three.js`, `Expo`: black background
- `React`, `React Native`: blue background `#0074a6`
- `AI`: yellow background `bg-yellow-500`
- others: dark blue background `#133258`

---

## Usage Examples

### Render Freelance

```astro
---
import Freelance from '../components/Freelance.astro';
---
<Freelance />
```

### Render WorkExperience

```astro
---
import WorkExperience from '../components/WorkExperience.astro';
---
<WorkExperience />
```

### Use Button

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
