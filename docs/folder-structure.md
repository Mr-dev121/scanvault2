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
│       │   ├── branding/       Horizontal brand logo SVG
│       │   ├── mobile-app/     5 real Flutter screenshots
│       │   ├── user-module/    User dashboard concept SVG
│       │   ├── manager-module/ Manager dashboard concept SVG
│       │   ├── admin-module/   8 real Filament screenshots
│       │   └── gallery/        Reserved for future gallery exports
│       └── reference/          Reference dashboard capture
│
├── src/
│   ├── main.jsx                Mounts React inside BrowserRouter, imports CSS
│   ├── App.jsx                 Header + route table + footer + page titles
│   ├── components/
│   │   ├── Header.jsx          Sticky nav, mega-menus, mobile panel, search trigger
│   │   ├── CommandPalette.jsx  Ctrl/Cmd+K search across pages and features
│   │   ├── Footer.jsx          Brand, link columns, back-to-top
│   │   ├── Button.jsx          Link / anchor / button API
│   │   ├── SectionTitle.jsx    Eyebrow, heading, description
│   │   ├── FeatureCard.jsx     Icon card with optional tag/link
│   │   ├── ModuleCard.jsx      Role card linking to a module page
│   │   ├── CTA.jsx             Call-to-action panel
│   │   ├── PageHero.jsx        Inner page hero with breadcrumb
│   │   ├── Reveal.jsx          IntersectionObserver wrapper
│   │   ├── StatCounter.jsx     Animated number counter
│   │   ├── PhoneMockup.jsx     Six mobile screens in a phone frame
│   │   ├── DashboardMockup.jsx Admin / manager / user dashboard previews
│   │   ├── PortalDemo.jsx      Interactive role, capacity and table demo
│   │   └── ScrollToTop.jsx     Route scroll reset
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Features.jsx
│   │   ├── Modules.jsx
│   │   ├── About.jsx
│   │   ├── MobileAppFeatures.jsx
│   │   ├── UserModule.jsx
│   │   ├── ManagerModule.jsx
│   │   ├── AdminModule.jsx
│   │   ├── AdminDashboardFeatures.jsx
│   │   ├── Gallery.jsx
│   │   ├── FAQ.jsx
│   │   ├── Contact.jsx
│   │   └── NotFound.jsx
│   ├── data/
│   │   ├── features.js         Nine product features
│   │   ├── modules.js          Three role modules
│   │   ├── gallery.js          Gallery items with type labels
│   │   └── faq.js              Questions and answers
│   ├── styles/
│   │   ├── global.css          Tokens, typography, layout, sections
│   │   ├── components.css      Header, menus, palette, mockups, forms, gallery
│   │   ├── portal.css          Dark dashboard preview and portal demo
│   │   ├── animations.css      Reveal, keyframes, reduced motion
│   │   └── responsive.css      Breakpoints at 1180/1080/991/767/480
│   └── utils/helpers.js        localStorage demo helpers, date formatting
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
│       ├── presentation-assets/   Rasterised concept previews for PPTX
│       └── presentation-notes.md
│
└── scripts/
    ├── generate-docs.mjs       HTML → PDF for the documentation set
    ├── generate-presentation.mjs PPTX + slides HTML → PDF + notes check
    └── smoke-test.mjs          Route, console, image and overflow checks
```

## Rules

- One page file per route; pages live in `src/pages`.
- Shared components exist once in `src/components`; never duplicate them in a page.
- Theme tokens live in `src/styles/global.css`. Portal previews and the interactive demo use `src/styles/portal.css`.
- Every interactive behaviour is listed in `docs/Dynamic-Website.html`; add new entries there when behaviour changes.
- Images belong in `public/assets/images/<area>/` with descriptive lowercase names.
- Documentation sources are HTML/Markdown; PDFs and PPTX are generated artefacts.
