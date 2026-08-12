# Quick Start Guide - S. Sivanandan Portfolio

## 🚀 First Time Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your portfolio in action!

## 📝 Adding Your Content

### Adding a Research Project

Create a new file: `src/content/research/my-project-name.md`

```markdown
---
title: "Your Research Project Title"
date: 2024-06-15
category: project
tags: ["python", "astronomy", "data-analysis"]
abstract: "A brief summary of your research project"
featured: true
---

## Introduction

Write your markdown content here. You can use **bold**, *italic*, [links](https://example.com), and more.

### Section 1

Your content...

### Section 2

More content...
```

### Adding an Award

Create a new file: `src/content/awards/my-award-name.md`

```markdown
---
title: "Award Title"
date: 2025-01-20
category: honor
tags: ["award", "recognition"]
description: "Brief description of the award"
featured: true
issuer: "Organization Name"
---

## Award Details

Describe your award and its significance here.
```

### Adding Education

Create a new file: `src/content/education/degree-name.md`

```markdown
---
institution: "University Name"
degree: M.Sc.
field: Physics & Astrophysics
startDate: 2024-07-15
status: current
description: "Program description"
coursework:
  - Classical Mechanics
  - Quantum Mechanics
  - Astrophysics
---

## Program Overview

Details about your program...
```

## 🎨 Customization

### Update Personal Information

Edit `src/pages/index.astro` (around line 15-20):

```javascript
const bio = {
  name: 'Your Name',
  title: 'Your Title',
  subtitle: 'Your Subtitle',
  fullBio: 'Your full biography here...',
  resumeLink: '/your-resume.pdf'
};
```

### Change Colors

Edit `tailwind.config.mjs` to modify the color scheme. Current primary colors are cyan and blue. To change:

```javascript
colors: {
  primary: {
    50: '#your-color-50',
    // ... more shades
  }
}
```

### Update Navigation Links

Edit `src/layouts/Layout.astro` navigation section:

```astro
<a href="https://github.com/yourusername">GitHub</a>
<a href="https://linkedin.com/in/yourprofile">LinkedIn</a>
<a href="https://twitter.com/yourhandle">Twitter</a>
```

## 📦 Building for Production

```bash
npm run build
```

This creates a `dist/` folder with your static site ready for deployment.

## 🌐 Deployment to GitHub Pages

### Step 1: Update Repository Information

Edit `astro.config.mjs`:

```javascript
export default defineConfig({
  site: 'https://yourusername.github.io',
  // ... rest of config
});
```

### Step 2: Push to GitHub

```bash
git add .
git commit -m "Initial portfolio setup"
git push origin main
```

### Step 3: Enable GitHub Actions

1. Go to your repository settings
2. Navigate to "Pages" section
3. Under "Build and deployment":
   - Select "GitHub Actions" as source
   - The `deploy.yml` workflow will automatically run

### Step 4: Wait for Deployment

GitHub Actions will automatically build and deploy your site. Check the "Actions" tab to see the build status.

Your portfolio will be live at: `https://yourusername.github.io`

## 🛠️ Common Tasks

### Hide Content from Homepage

Set `featured: false` in the frontmatter of any research or award entry. It will still have a detail page accessible via direct link.

### Reorder Content

Content is automatically sorted by date (newest first). To feature certain items on the homepage, set `featured: true`.

### Add Resume

1. Place your resume PDF in `public/resume.pdf`
2. The download link will work automatically

### Preview Changes

During development with `npm run dev`, changes to markdown files will refresh automatically. No need to restart the server!

### Check for Errors

Run `npm run build` to see any build errors or warnings before deployment.

## 📊 Featured Content Limits

On the homepage:
- **Research**: Shows up to 4 featured items
- **Awards**: Shows up to 4 featured items
- **Education**: Shows all items

To adjust these limits, edit `src/pages/index.astro` and modify the `.slice(0, 4)` values.

## 🔍 SEO Tips

- Use descriptive titles (they become page titles and meta descriptions)
- Write good abstracts (used as meta descriptions)
- Add relevant tags to help with search and categorization
- Update navigation social links for better indexing

## 📱 Testing Responsiveness

During development, use browser DevTools to test different screen sizes:
- Mobile: 375px - 425px
- Tablet: 768px - 1024px
- Desktop: 1200px+

## 🚨 Troubleshooting

### Build Fails
- Check for YAML syntax errors in frontmatter
- Ensure date formats are `YYYY-MM-DD`
- Verify all required fields are present

### Content Not Showing
- Make sure the file is in the correct directory
- Check that filename matches slug conventions (use lowercase, hyphens)
- Verify frontmatter matches schema in `src/content/config.ts`

### Deployment Issues
- Ensure `astro.config.mjs` has the correct GitHub Pages URL
- Check GitHub Actions logs for specific errors
- Verify branch is `main` (or update the deploy workflow)

## 📚 Further Customization

For more advanced customization:
- Check [Astro Docs](https://docs.astro.build)
- Review [Tailwind CSS Docs](https://tailwindcss.com)
- Explore components in `src/components/`

## 🎓 Content Examples

The portfolio comes pre-loaded with example content showing:
- An asteroid discovery (research)
- Computational astronomy project (research)
- AI/ML research (research)
- Multiple awards and honors
- Education details

Feel free to replace these with your own content or use them as templates!

---

**Happy Building! 🚀**
