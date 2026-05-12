# EOG Static Website — RFQ-26-03 Demo

Working prototype for **EOG-RFQ-26-03: Website Domain Acquisition, Static Website Development, and Complementary Graphic Materials** submitted by Quest Corporation of America.

**Live demo:** [https://eog.qcaclients.com](https://eog.qcaclients.com)  
**Repository:** [https://github.com/desmondtatilianqcausa/eog](https://github.com/desmondtatilianqcausa/eog)

---

## Overview

A 6-page static website built for the Executive Office of the Governor, demonstrating:

- Clean, modern design consistent with State of Florida branding (myflorida.gov / flgov.com conventions)
- WCAG 2.1 AA accessibility compliance
- Responsive layout across desktop, tablet, and mobile
- Static HTML/CSS/JS output — no server-side runtime required
- Git-based content update workflow via markdown files

## Architecture

![Architecture Overview](public/images/architecture-overview.png)

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (static export) |
| Styling | Tailwind CSS 4 |
| Content | Markdown + gray-matter + remark |
| Hosting | Azure Static Web Apps |
| CI/CD | GitHub Actions → Azure deployment |

## Pages

1. **Home** — Hero, key metrics, program highlights, latest news
2. **About** — Initiative background, governance, at-a-glance sidebar
3. **Initiative** — Program details with interactive timeline
4. **Resources** — Reports, documents, external links
5. **News** — Press releases and updates
6. **Contact** — Office information and communication channels

---

## Deployment Procedure

![Deployment Workflow](public/images/deployment-workflow.png)

### Prerequisites

- Node.js 20+
- pnpm (recommended) or npm
- Azure account with Static Web Apps resource
- GitHub repository access

### Local Development

```bash
# Install dependencies
pnpm install

# Run dev server
pnpm dev

# Build static export
pnpm build

# Preview production build
npx serve out/
```

### Azure Static Web Apps Deployment

1. **Create Azure Static Web App** resource in Azure Portal
2. **Connect GitHub repository** (`desmondtatilianqcausa/eog`) during setup
3. Azure auto-generates a GitHub Actions workflow file
4. Configure build settings:
   - **App location:** `/`
   - **Output location:** `out`
   - **Build command:** `pnpm build`
5. Push to `main` branch triggers automatic deployment

### Manual Deployment (CLI)

```bash
# Install Azure SWA CLI
npm install -g @azure/static-web-apps-cli

# Build the site
pnpm build

# Deploy
swa deploy ./out --deployment-token <YOUR_TOKEN>
```

### Environment Configuration

The `staticwebapp.config.json` file at the project root configures:

- Security headers (CSP, X-Frame-Options, HSTS)
- Trailing slash normalization
- Navigation fallback for client-side routing

### DNS & Domain Transfer

After deployment:

1. Configure custom domain in Azure Static Web Apps → Custom Domains
2. Add CNAME record pointing to the Azure-provided hostname
3. Azure auto-provisions and manages SSL/TLS certificates
4. Transfer registrar admin access to EOG technical contacts

---

## Content Updates

![Content Update Workflow](public/images/content-update-workflow.png)

All site content is managed through markdown files and static images — no CMS login required. Edit files, commit, push, and the site rebuilds automatically.

### Page Content

Page text lives in `/content/*.md` with YAML frontmatter:

```markdown
---
title: "Page Title"
description: "Meta description for SEO"
headerImage: "/images/news/example.png"
lastUpdated: "2026-05-19"
---

Page content in standard markdown...
```

| Field | Purpose |
|-------|---------|
| `title` | Page heading displayed in the header banner |
| `description` | Subtitle text below the heading |
| `headerImage` | Optional. Background image for the page header banner. Provide a path relative to `/public/`. Remove the field for a plain header. |
| `lastUpdated` | Date stamp for internal tracking |

### News / Blog Articles

Each article is a separate markdown file in `/content/news/`:

```
content/news/
├── 2026-02-10-initiative-launched.md
├── 2026-03-20-resilience-index.md
├── 2026-04-15-workforce-partnerships.md
└── 2026-05-01-priority-projects.md
```

**To add a new article**, create a file following the naming convention `YYYY-MM-DD-slug.md`:

```markdown
---
title: "Article Headline"
date: "2026-06-15"
summary: "A brief summary shown in the article list."
---

![Alt text for the image](/images/news/your-image.png)

Article body content in standard markdown...
```

**To edit an existing article**, open the corresponding `.md` file, change the text or frontmatter, and commit.

**To remove an article**, delete its `.md` file from `/content/news/`.

Articles are sorted by `date` (newest first) and displayed on the `/news` page automatically.

### Images

All images are stored in `/public/images/`. Reference them in markdown or frontmatter using paths relative to `/public/`:

```
public/images/
├── Seal_of_Florida.png          # Site logo, favicon, social sharing
├── architecture-overview.png     # README diagrams
├── deployment-workflow.png
├── content-update-workflow.png
└── news/                         # Article and header images
    ├── initiative-launched.png
    ├── priority-projects.png
    ├── resilience-index.png
    └── workforce-partnerships.png
```

**To replace an image**, overwrite the file at the same path (keep the filename). No code changes needed.

**To add a new image**, place it in the appropriate directory and reference it:

- In article body: `![Description](/images/news/filename.png)`
- As a page header background: set `headerImage: "/images/news/filename.png"` in the page's frontmatter

**Supported formats:** PNG, JPG, WebP, SVG. Recommended dimensions:
- News article images: 1200 x 630px (landscape)
- Page header backgrounds: 1600 x 600px or wider (the image is overlaid with a semi-transparent navy tint)

### Update Workflow

1. Edit the relevant `.md` file in `/content/` or replace/add images in `/public/images/`
2. Commit and push to `main`
3. GitHub Actions automatically rebuilds and deploys (< 2 minutes)

---

## Security

- All pages served over HTTPS with auto-renewed certificates
- Content Security Policy headers configured
- No server-side code — eliminates injection attack surface
- DNSSEC recommended at registrar level

## Accessibility

- Semantic HTML5 structure
- Skip-to-content link
- ARIA landmarks and labels
- Color contrast minimum 4.5:1 (body), 3:1 (large text)
- Keyboard-navigable with visible focus indicators
- Tested with Lighthouse and axe-core

---

## Project Structure

```
eog/
├── content/
│   ├── about.md          # About page content + header image
│   ├── contact.md        # Contact page content + header image
│   ├── home.md           # Home page content
│   ├── initiative.md     # Initiative page content + header image
│   ├── resources.md      # Resources page content + header image
│   └── news/             # Blog/news articles (one .md per article)
│       ├── 2026-02-10-initiative-launched.md
│       └── ...
├── public/
│   └── images/           # All site images
│       ├── Seal_of_Florida.png
│       └── news/         # Article & header background images
├── src/
│   ├── app/              # Next.js App Router pages + template.tsx
│   ├── components/       # Reusable UI components
│   ├── lib/              # Content loader, site config
│   └── styles/           # Tailwind globals + design tokens
├── staticwebapp.config.json  # Azure SWA config
├── next.config.js        # Static export configuration
└── package.json
```

---

**Solicitation:** EOG-RFQ-26-03  
**Vendor:** Quest Corporation of America  
**Contract Period:** May 19 – June 30, 2026
