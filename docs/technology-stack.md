# Technology stack

## Showcase website (this repository)

| Tool | Version | Role |
| --- | --- | --- |
| React | 19.2 | Component-based UI |
| React DOM | 19.2 | Browser rendering |
| React Router DOM | 7.9 | Client-side routing |
| Bootstrap | 5.3 | Grid, utilities, form base |
| Bootstrap Icons | 1.13 | Icon font |
| Custom CSS design system | — | Dark ScanVault portal theme with amber accent |
| Vite | 7.3 | Dev server and production build |
| @vitejs/plugin-react | 5.0 | JSX and Fast Refresh |
| Puppeteer Core | 24.x | HTML → PDF via local Chrome |
| PptxGenJS | 4.x | PowerPoint generation |
| Node.js | 20+ (tested on 26) | Runtime for tooling |

No TypeScript, no state library, no CSS preprocessor and no backend service are used. The code is intentionally plain JavaScript so a beginner can follow it.

## Product platform (referenced, not in this repository)

| Tool | Role |
| --- | --- |
| Flutter (Dart) | Android + iOS capture application |
| Laravel | API, validation, policies, storage |
| Filament | Admin and manager portal resources |
| MySQL | Relational storage for tenants, users, folders, documents |
| Laravel Sanctum | Token authentication for the mobile app |
| Laravel storage drivers | Scoped media storage |

## Development tools

- Visual Studio Code
- Node.js and npm
- Git and GitHub
- Netlify for static deployment
- Google Chrome for PDF rendering and browser testing

## Documentation tooling

- HTML + shared CSS for readable, printable manuals
- Puppeteer Core with installed Chrome for PDF export (A4, page numbers, print backgrounds)
- PptxGenJS for the PPTX deck and notes
- Markdown for developer notes and speaker notes

## Why these choices

See `Scan-Vault-Master-Documentation.html` section 16 for the full reasoning. Short version:

- **React** keeps twelve pages consistent through shared components.
- **React Router** gives real, shareable URLs.
- **Bootstrap** removes repetitive grid and form work while custom CSS defines the visual identity.
- **Vite** starts fast and produces a small bundle.
- **Netlify** is the right host for a static SPA.
- **localStorage** is used only for demo messages, never for authentication.
