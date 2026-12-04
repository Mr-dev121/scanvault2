# Folder structure

```text
scan-vault/
├── index.html                  Page shell, SEO tags, fonts, favicon, #root
├── package.json                Dependencies and npm scripts
├── vite.config.js              React plugin, port 5173, dist output
├── netlify.toml                Build, SPA redirect, security headers
├── README.md                   Setup, routes, deployment, limitations
├── .gitignore                  node_modules, dist, local env files
│
├── public/
│   ├── favicon.svg             ScanVault mark
│   └── assets/
│       ├── images/
│       │   ├── branding/        Horizontal brand logo SVG
│       │   ├── mobile-app/      5 real Flutter screenshots (refreshed Dec 2026)
│       │   └── admin-module/    7 real Filament screenshots
│       ├── videos/
│       │   └── scanvault.mp4    Real app walkthrough used in the home hero
│       └── reference/           Reference dashboard capture
│
├── src/
│   ├── main.jsx                Mounts React inside BrowserRouter, imports CSS
│   ├── App.jsx                 Header + route table + footer + page titles
│   ├── components/
│   │   ├── Header.jsx          Sticky nav, reliable hover dropdowns, mobile panel
│   │   ├── Footer.jsx          Brand, Platform / Modules / Contact columns, email
│   │   ├── Button.jsx          Link / anchor / button API
│   │   ├── SectionTitle.jsx    Eyebrow, heading, description
│   │   ├── CTA.jsx             Call-to-action panel
│   │   ├── PageHero.jsx        Inner page hero with breadcrumb
│   │   ├── Reveal.jsx          IntersectionObserver wrapper
│   │   ├── StatCounter.jsx     Animated number counter
│   │   └── ScrollToTop.jsx     Route scroll reset
│   ├── pages/
│   │   ├── Home.jsx            Home sections and page-owned content
│   │   ├── Features.jsx        Feature list, filters and capability matrix
│   │   ├── Modules.jsx         Module cards and comparison table
│   │   ├── About.jsx           Project story, scope and references
│   │   ├── MobileAppFeatures.jsx Real app screenshots and workflow
│   │   ├── UserModule.jsx      User scope and document explorer
│   │   ├── ManagerModule.jsx   Team scope, capacity and review queue
│   │   ├── AdminModule.jsx     Company governance and real portal screenshots
│   │   ├── AdminDashboardFeatures.jsx Dashboard tour and guardrail demo
│   │   ├── Gallery.jsx         Real screenshot gallery and lightbox
│   │   ├── FAQ.jsx             Questions, answers and accordion
│   │   ├── Contact.jsx         Demo form, inbox helpers and project info
│   │   └── NotFound.jsx        Custom 404
│   └── styles/
│       ├── global.css          Tokens, typography, layout, sections
│       ├── components.css      Header, menus, cards, forms, gallery
│       ├── animations.css      Reveal, keyframes, reduced motion
│       └── responsive.css      Breakpoints at 1180/1080/991/767/480
│
├── docs/
│   ├── assets/docs.css         Shared printable documentation styles
│   ├── README.md               Documentation index
│   ├── project-overview.md
│   ├── architecture.md
│   ├── workflow.md
│   ├── technology-stack.md
│   ├── folder-structure.md
│   ├── reference-sources.md
│   ├── Scan-Vault-Master-Documentation.html/.pdf
│   ├── beginner-html-manual.html + Scan-Vault-HTML-Manual.pdf
│   ├── Scan-Vault-System-Workflow.html/.pdf
│   ├── Dynamic-Website.html + Scan-Vault-Dynamic-Website.pdf
│   └── presentation/
│       ├── Scan-Vault-Presentation.pptx
│       ├── Scan-Vault-Presentation.pdf
│       ├── presentation-slides.html
│       └── presentation-notes.md
│
├── team/
│   ├── README.md               Ownership and workflow
│   ├── code-manifest.md        Generated source snapshot manifest
│   └── <member>/               README, manual and generated code snapshot
│
└── scripts/
    ├── generate-docs.mjs       HTML → PDF for the documentation set
    ├── generate-presentation.mjs PPTX + slides HTML → PDF + notes check
    ├── team-sync.mjs           Refresh member source snapshots
    └── smoke-test.mjs          Route, console, image and overflow checks
```

## Rules

- One page file per route; pages live in `src/pages`.
- Each page keeps its own content arrays and page-only helpers, so changing copy is a local edit.
- Shared components exist once in `src/components`; never duplicate the header, footer or buttons in a page.
- Theme tokens live in `src/styles/global.css`. The interactive home demo uses `src/styles/portal.css`.
- Every interactive behaviour is listed in `docs/Dynamic-Website.html`; add new entries there when behaviour changes.
- Images belong in `public/assets/images/<area>/` with descriptive lowercase names. Use real captures only.
- Product videos belong in `public/assets/videos/`; the home hero uses `scanvault.mp4`.
- Documentation sources are HTML/Markdown; PDFs and PPTX are generated artefacts.
