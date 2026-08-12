# Content Management Guide

## Directory Structure

```
src/content/
├── config.ts                 # Schema definitions for all collections
├── research/                 # Research projects, publications, discoveries
├── awards/                   # Honors, recognitions, certifications
└── education/                # Degrees, coursework, institutions
```

## Content Collection Schemas

### Research Collection Schema

**File Location**: `src/content/research/*.md`

**Required Fields**:
- `title` (string): Project or publication title
- `date` (date): YYYY-MM-DD format
- `category` (enum): `publication` | `discovery` | `preprint` | `project`
- `tags` (array): Keywords for categorization
- `abstract` (string): Brief summary (used as meta description)

**Optional Fields**:
- `featured` (boolean): Display on homepage (default: false)
- `externalLink` (url): Link to paper, GitHub repo, etc.
- `doi` (string): Digital Object Identifier or reference number
- `institution` (string): Associated organization/university
- `coauthors` (array): List of collaborators

**Example**:
```markdown
---
title: Observational Study of Binary Stars
date: 2024-03-15
category: publication
tags: [astronomy, binary-stars, spectroscopy]
abstract: "Analysis of spectroscopic data from 47 binary star systems..."
featured: true
doi: arXiv:2403.12345
institution: RV University
coauthors: ["Dr. Smith", "Dr. Johnson"]
externalLink: https://arxiv.org/abs/2403.12345
---

## Introduction

Your markdown content here...
```

### Awards Collection Schema

**File Location**: `src/content/awards/*.md`

**Required Fields**:
- `title` (string): Award or honor name
- `date` (date): YYYY-MM-DD format
- `category` (enum): `honor` | `record` | `essay` | `certification` | `ambassador`
- `tags` (array): Keywords
- `description` (string): Brief description
- `issuer` (string): Organization that issued the award

**Optional Fields**:
- `featured` (boolean): Display on homepage (default: false)
- `certificateLink` (url): Link to certificate or proof

**Example**:
```markdown
---
title: International Astronomical Olympiad - Silver Medal
date: 2025-09-15
category: honor
tags: [iaao, olympiad, international]
description: "Silver Medal awarded for exceptional performance in theoretical and observational astronomy"
featured: true
issuer: International Astronomical Olympiad
certificateLink: https://example.com/certificates/iaao-2025.pdf
---

## Achievement Details

Your markdown content here...
```

### Education Collection Schema

**File Location**: `src/content/education/*.md`

**Required Fields**:
- `institution` (string): University/school name
- `degree` (string): B.Sc., M.Sc., Ph.D., etc.
- `field` (string): Major/field of study
- `startDate` (date): YYYY-MM-DD format

**Optional Fields**:
- `endDate` (date): Leave empty for current studies
- `status` (enum): `current` | `completed` (default: current)
- `description` (string): Program overview or highlights
- `coursework` (array): List of courses taken

**Example**:
```markdown
---
institution: RV University
degree: M.Sc.
field: Physics & Astrophysics
startDate: 2024-07-15
status: current
description: "Integrated master's program combining theoretical physics with observational astronomy"
coursework:
  - Classical Mechanics
  - Quantum Mechanics
  - Observational Astronomy
  - Computational Physics
---

## Program Overview

Your markdown content here...
```

## Best Practices

### Naming Files

Use kebab-case (lowercase with hyphens) for filenames:
- ✅ `asteroid-2022-u0118.md`
- ✅ `iaao-silver-2025.md`
- ❌ `Asteroid_2022_U0118.md`
- ❌ `IAAO Silver 2025.md`

The filename becomes the URL slug automatically!

### Writing Abstracts

Write 1-2 sentence abstracts that:
- Summarize the main point
- Highlight what makes it unique
- Are SEO-friendly
- Work as meta descriptions

### Using Tags

Choose 2-4 relevant tags per item:
- Use consistent tag names across similar items
- Make tags specific enough to be useful
- Examples: `python`, `astronomy`, `machine-learning`, `data-analysis`

### Dating Content

Always use the ISO format: `YYYY-MM-DD`
- Research: Use publication/discovery date
- Awards: Use award date
- Education: Use enrollment start date

### Featuring Content

Set `featured: true` to:
- Display on homepage (limited to 4 items per section)
- Highlight with special styling
- Pin important accomplishments

**Tip**: Feature your 4 most recent or most significant items.

## Markdown Content Tips

### Headings
```markdown
# Main heading (don't use - reserved for title)
## Section heading
### Subsection
```

### Emphasis
```markdown
**Bold text** for important concepts
*Italic text* for emphasis
***Bold and italic***
```

### Lists
```markdown
## Unordered List
- Item 1
- Item 2
  - Nested item
  - Another nested

## Ordered List
1. First item
2. Second item
3. Third item
```

### Code
```markdown
Inline code: `variable_name` or `function()`

Code block:
```python
def hello_world():
    print("Hello, World!")
```
```

### Links
```markdown
[Link text](https://example.com)
[Relative link](../other-page)
```

### Images
```markdown
![Alt text for image](/images/my-image.jpg)
```

### Blockquotes
```markdown
> This is a blockquote
> It can span multiple lines
```

## Content Organization Tips

### For Research
Group similar projects:
- Asteroid discoveries together
- AI/ML research projects
- Data analysis pipelines
- Observational studies

Sort by date (newest first) for chronological display.

### For Awards
Organize by category or recency:
- Honors (first)
- Records
- Essay awards
- Certifications
- Ambassador roles

Feature your most prestigious awards.

### For Education
List in reverse chronological order:
1. Current degree first
2. Previous degrees after
3. Relevant coursework for each

## Frontmatter Validation

Common frontmatter errors:

❌ **Wrong date format**:
```yaml
date: 2024/06/15      # Wrong
date: June 15, 2024   # Wrong
```

✅ **Correct date format**:
```yaml
date: 2024-06-15      # Correct ISO format
```

❌ **Missing quotes for strings with special characters**:
```yaml
title: My Research (With Data)  # Wrong - parentheses need quotes
```

✅ **Correct**:
```yaml
title: "My Research (With Data)"
```

❌ **URL without quotes**:
```yaml
externalLink: https://example.com/path?query=value  # Wrong - special chars
```

✅ **Correct**:
```yaml
externalLink: "https://example.com/path?query=value"
```

## Updating Content

### Edit Existing Content
1. Open the `.md` file in your editor
2. Update the frontmatter or markdown
3. Changes appear instantly during development (`npm run dev`)
4. Commit and push to deploy

### Remove Content
1. Delete the `.md` file
2. Remove any associated images
3. Commit and push

### Reorder Content
Modify the date in frontmatter or `featured` flag to change:
- Homepage display order
- Listing order (newest first)
- Featured status

## SEO Optimization

Each piece of content becomes:
- **Page title**: `{title} | S. Sivanandan`
- **Meta description**: Your `abstract` or `description`
- **Slug**: Derived from filename
- **Content**: Your markdown body

To optimize for search:
1. Write compelling, descriptive titles
2. Use your abstract wisely (1-2 sentences)
3. Include keywords naturally in markdown
4. Add relevant tags
5. Use proper markdown headings

## Adding Multimedia

### Images
Store images in `public/images/` and reference:
```markdown
![Research Chart](/images/research-chart.png)
```

### External Embeds
Markdown supports HTML, so you can embed:
```markdown
<iframe src="https://example.com/embed"></iframe>
```

## Content Limits

- **Max featured research on homepage**: 4 items
- **Max featured awards on homepage**: 4 items
- **Education items shown**: All (no limit)

Edit `src/pages/index.astro` to change these limits.

---

**Need more help?** Check the QUICKSTART.md guide or review the example content that comes with the template!
