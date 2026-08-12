# Project Directory Structure

```
Sivanandan_Portfoilio/
├── .git/                              # Git repository
├── .github/
│   └── workflows/
│       └── deploy.yml                 # GitHub Actions deployment workflow
├── src/
│   ├── components/
│   │   ├── Hero.astro                 # Hero section with biography
│   │   ├── Section.astro              # Reusable section container
│   │   └── Card.astro                 # Content card component
│   ├── content/
│   │   ├── config.ts                  # Content collection schemas
│   │   ├── research/
│   │   │   ├── asteroid-2022-u0118.md
│   │   │   ├── computational-astronomy-methods.md
│   │   │   └── ai-prompt-engineering-astronomy.md
│   │   ├── awards/
│   │   │   ├── iaao-silver-2025.md
│   │   │   ├── iaao-evaluator-2025.md
│   │   │   ├── unesco-essay-award.md
│   │   │   ├── india-book-records-endurance.md
│   │   │   ├── iaac-silver-2024.md
│   │   │   └── iaac-bronze-2022.md
│   │   └── education/
│   │       └── rv-university-msc.md
│   ├── layouts/
│   │   └── Layout.astro               # Main layout wrapper
│   ├── pages/
│   │   ├── index.astro                # Homepage
│   │   ├── research/
│   │   │   └── [slug].astro           # Dynamic research detail pages
│   │   └── awards/
│   │       └── [slug].astro           # Dynamic award detail pages
│   ├── styles/
│   │   └── global.css                 # Global CSS and Tailwind imports
│   ├── env.d.ts                       # TypeScript environment declarations
│   └── astro-env.d.ts                 # Astro-specific type definitions
├── public/
│   ├── favicon.svg                    # Site favicon
│   ├── robots.txt                     # SEO robots configuration
│   └── resume.pdf                     # Your resume (optional, add yours)
├── .gitignore                         # Git ignore file
├── astro.config.mjs                   # Astro configuration
├── tailwind.config.mjs                # Tailwind CSS configuration
├── tsconfig.json                      # TypeScript configuration
├── package.json                       # Project dependencies
├── README.md                          # Main documentation
├── QUICKSTART.md                      # Quick start guide
├── CONTENT_GUIDE.md                   # Content management guide
└── STRUCTURE.md                       # This file
```

## File Descriptions

### Root Configuration Files

| File | Purpose |
|------|---------|
| `astro.config.mjs` | Astro framework configuration, GitHub Pages setup |
| `tailwind.config.mjs` | Tailwind CSS theming and customization |
| `tsconfig.json` | TypeScript compiler options and path aliases |
| `package.json` | Project dependencies and npm scripts |
| `.gitignore` | Files to ignore in Git |

### Source Code (`src/`)

#### Components (`src/components/`)
Reusable Astro components:
- **Hero.astro**: Large introductory section with name, title, bio
- **Section.astro**: Generic section container with heading
- **Card.astro**: Reusable content card for research/awards

#### Content (`src/content/`)
Markdown-based content and schemas:
- **config.ts**: Zod schemas defining structure for all collections
- **research/**: Research projects and publications
- **awards/**: Honors and recognitions
- **education/**: Educational background

#### Layouts (`src/layouts/`)
Page layout templates:
- **Layout.astro**: Main layout with navigation and footer

#### Pages (`src/pages/`)
Routable pages generating static content:
- **index.astro**: Homepage displaying featured research, awards, education
- **research/[slug].astro**: Dynamic research detail pages
- **awards/[slug].astro**: Dynamic award detail pages

#### Styles (`src/styles/`)
Global CSS:
- **global.css**: Tailwind directives and custom utilities

#### Type Definitions
- **env.d.ts**: Basic TypeScript declarations
- **astro-env.d.ts**: Astro-specific type definitions

### Public Assets (`public/`)
Static files served as-is:
- **favicon.svg**: Browser tab icon
- **robots.txt**: SEO search engine directives
- **resume.pdf**: Downloadable resume (optional)

### Documentation

| File | Content |
|------|---------|
| `README.md` | Comprehensive project documentation |
| `QUICKSTART.md` | Quick start setup and customization guide |
| `CONTENT_GUIDE.md` | Content structure and best practices |
| `STRUCTURE.md` | This file - project structure overview |

## Key Features by Location

### Content Display
- Homepage lists: `src/pages/index.astro`
- Individual pages generated from: `src/pages/research/[slug].astro`, `src/pages/awards/[slug].astro`
- Card styling: `src/components/Card.astro`

### Styling
- Dark theme colors: `tailwind.config.mjs`
- Layout styling: `src/layouts/Layout.astro`
- Custom CSS: `src/styles/global.css`

### Data Management
- Collection schemas: `src/content/config.ts`
- Content files: `src/content/research/`, `src/content/awards/`, `src/content/education/`

### Navigation
- Main nav: `src/layouts/Layout.astro`
- Link styling: Components throughout

## Build Output

When you run `npm run build`, Astro generates:
```
dist/
├── index.html
├── research/
│   ├── asteroid-2022-u0118/
│   │   └── index.html
│   ├── computational-astronomy-methods/
│   │   └── index.html
│   └── ...
├── awards/
│   ├── iaao-silver-2025/
│   │   └── index.html
│   ├── iaao-evaluator-2025/
│   │   └── index.html
│   └── ...
├── _astro/
│   ├── Layout.*.css
│   ├── Layout.*.js
│   └── ...
├── favicon.svg
└── robots.txt
```

This static HTML is deployed to GitHub Pages.

## Adding New Files

### Adding Research
1. Create: `src/content/research/my-project.md`
2. Add frontmatter with required fields
3. Write markdown content
4. Auto-generates: `/research/my-project/` page

### Adding Awards
1. Create: `src/content/awards/my-award.md`
2. Add frontmatter with required fields
3. Write markdown content
4. Auto-generates: `/awards/my-award/` page

### Adding Education
1. Create: `src/content/education/my-degree.md`
2. Add frontmatter with required fields
3. Write markdown content
4. Shows on homepage in education section

### Adding Pages
1. Create file in `src/pages/`
2. Default export component or markdown
3. Auto-generates route based on filename

## Technology Stack

| Technology | Purpose | Location |
|------------|---------|----------|
| **Astro** | Static site generation framework | `astro.config.mjs` |
| **Tailwind CSS** | Utility-first CSS framework | `tailwind.config.mjs` |
| **TypeScript** | Type-safe JavaScript | `tsconfig.json`, `*.astro` files |
| **Markdown** | Content format | `src/content/**/*.md` |
| **GitHub Pages** | Hosting | `.github/workflows/deploy.yml` |

## Performance Considerations

- **Static Generation**: All pages generated at build time
- **Zero JavaScript**: Default (no JS for interactive features needed)
- **CSS Optimization**: Tailwind purges unused styles
- **Fast Builds**: Incremental builds during development

## Deployment Flow

1. Push to `main` branch
2. GitHub Actions workflow triggers (`.github/workflows/deploy.yml`)
3. `npm install` and `npm run build`
4. Generated `dist/` uploaded to GitHub Pages
5. Site live at `https://yourusername.github.io`

---

**For more details, see README.md, QUICKSTART.md, or CONTENT_GUIDE.md**
