# S. Sivanandan - Academic & Research Portfolio

A modern, dark-themed, responsive academic portfolio template built with **Astro**, **Tailwind CSS**, and deployed via **GitHub Pages**. Designed for researchers, academics, and professionals in STEM fields.

## 🎨 Features

- **Dark Theme Design**: Modern dark-themed UI with cyan and blue gradients
- **Responsive**: Fully responsive design optimized for mobile, tablet, and desktop
- **Content Collections**: Markdown-based content management for easy long-term maintenance
- **Fast Performance**: Static site generation with Astro for optimal speed
- **SEO Optimized**: Meta tags and structured content
- **GitHub Pages Ready**: Pre-configured for deployment
- **Dynamic Content**: Automatic content generation from markdown files

## 📁 Project Structure

```
├── src/
│   ├── pages/
│   │   ├── index.astro              # Homepage with featured content
│   │   ├── research/
│   │   │   └── [slug].astro        # Dynamic research detail pages
│   │   └── awards/
│   │       └── [slug].astro        # Dynamic award detail pages
│   ├── layouts/
│   │   └── Layout.astro            # Main layout with nav & footer
│   ├── components/
│   │   ├── Hero.astro              # Hero section component
│   │   ├── Section.astro           # Reusable section wrapper
│   │   └── Card.astro              # Content card component
│   ├── content/
│   │   ├── config.ts               # Content collection schemas
│   │   ├── research/               # Research & discovery content
│   │   ├── awards/                 # Honors & recognition content
│   │   └── education/              # Education & degrees content
│   ├── styles/
│   │   └── global.css              # Global Tailwind styles
│   └── env.d.ts                    # TypeScript declarations
├── public/                          # Static assets (favicon, resume, etc.)
├── astro.config.mjs                # Astro configuration
├── tailwind.config.mjs             # Tailwind CSS configuration
├── tsconfig.json                   # TypeScript configuration
├── package.json                    # Dependencies & scripts
└── README.md                       # This file
```

## 📝 Content Collections

### 1. Research (`/src/content/research/`)

Store research projects, publications, and discoveries. Each file should be a markdown file with the following frontmatter:

```markdown
---
title: "Project/Publication Title"
date: 2024-06-15
category: "publication" | "discovery" | "preprint" | "project"
tags: ["tag1", "tag2", "tag3"]
abstract: "Brief abstract of the research"
featured: true
externalLink: "https://example.com"
doi: "DOI or reference"
institution: "Institution name"
coauthors: ["Author 1", "Author 2"]
---

# Markdown content here...
```

### 2. Awards (`/src/content/awards/`)

Document honors, certifications, and recognitions:

```markdown
---
title: "Award Title"
date: 2025-01-20
category: "honor" | "record" | "essay" | "certification" | "ambassador"
tags: ["tag1", "tag2"]
description: "Brief description of the award"
featured: true
issuer: "Organization name"
certificateLink: "https://example.com/certificate"
---

# Markdown content here...
```

### 3. Education (`/src/content/education/`)

List educational background and coursework:

```markdown
---
institution: "University Name"
degree: "M.Sc." | "B.Tech" | "Ph.D."
field: "Field of Study"
startDate: 2024-07-15
endDate: 2029-06-30  # Optional for current studies
status: "current" | "completed"
description: "Program description"
coursework:
  - "Course 1"
  - "Course 2"
---

# Markdown content here...
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

The site will be available at `http://localhost:3000`

## 🛠️ Development

### Adding Content

1. Create a new markdown file in the appropriate content directory:
   - `src/content/research/my-project.md`
   - `src/content/awards/my-award.md`
   - `src/content/education/my-degree.md`

2. Add frontmatter with required fields (see Content Collections above)

3. Write markdown content below the frontmatter

4. Changes are reflected instantly during development

### Customization

#### Colors & Theme

Edit `tailwind.config.mjs` to customize:
- Primary color scheme
- Dark mode colors
- Typography settings

#### Navigation

Modify navigation links in `src/layouts/Layout.astro`

#### Homepage Content

Edit `src/pages/index.astro` to customize:
- Hero section text and bio
- Featured content limits
- Call-to-action sections

## 🌐 Deployment

### GitHub Pages

1. Update `site` URL in `astro.config.mjs`:
   ```javascript
   site: 'https://yourusername.github.io',
   ```

2. Push to GitHub:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

3. Enable GitHub Pages in repository settings:
   - Source: GitHub Actions
   - The site will build and deploy automatically

4. Your portfolio will be live at `https://yourusername.github.io`

### Other Hosting

Build the static site:
```bash
npm run build
```

Deploy the `dist/` folder to any static hosting service (Netlify, Vercel, etc.)

## 📋 Configuration Files

### `astro.config.mjs`

Main Astro configuration with GitHub Pages setup and Tailwind integration.

### `tailwind.config.mjs`

Tailwind CSS configuration with:
- Dark theme colors
- Custom primary colors
- Typography styling
- Extended utilities

### `tsconfig.json`

TypeScript configuration with path aliases for cleaner imports:
- `@/*` → `src/*`
- `@components/*` → `src/components/*`
- `@layouts/*` → `src/layouts/*`

## 🎯 Featured Content

The homepage automatically displays:
- **Latest Research**: Items marked as `featured: true`, sorted by date
- **Recent Awards**: Featured awards sorted by date
- **Education**: All education entries with current status

To feature content, set `featured: true` in frontmatter.

## 📱 Responsive Design

The template is fully responsive with breakpoints:
- Mobile: 640px and below
- Tablet: 641px - 1024px
- Desktop: 1025px and above

## ⚡ Performance

- **Static Generation**: All pages pre-rendered at build time
- **Optimized Assets**: Automatic image optimization
- **Fast Page Loads**: Minimal CSS/JS footprint
- **Core Web Vitals**: Optimized for performance metrics

## 🔒 SEO

- Meta descriptions for all pages
- Open Graph tags support
- Structured content for search engines
- Automatic sitemap generation

## 📄 License

This template is provided as-is for personal portfolio use.

## 🤝 Support

For issues or questions:
1. Check existing documentation
2. Review Astro documentation: https://docs.astro.build
3. Check Tailwind CSS documentation: https://tailwindcss.com

## 🎓 About S. Sivanandan

- **Status**: Incoming Integrated M.Sc. Physics & Astrophysics Student at RV University
- **Focus**: Observational Astronomy, Computational Physics, Data Analysis
- **Key Achievement**: Main-Belt Asteroid Discovery (2022 U0118)
- **Recognition**: IAAC Honors, UNESCO Essay Winner, India Book of Records

---

**Built with ❤️ using Astro & Tailwind CSS**