# Nirmal — Home, navigation and shared layout

## Assigned modules

1. Header (sticky navigation, mobile menu, active state)
2. Home page (hero, stats, feature highlights, modules, workflow, mobile app, technology, team, CTA)
3. CTA sections (reusable call-to-action panel)
4. Features overview page
5. Modules overview page

## Source files

| File | Role |
| --- | --- |
| `src/components/Header.jsx` | Sticky header, active links, mobile navigation |
| `src/components/CTA.jsx` | Reusable call-to-action panel |
| `src/pages/Home.jsx` | Homepage composition |
| `src/pages/Features.jsx` | Feature catalogue, capability matrix, capture flow |
| `src/pages/Modules.jsx` | Module comparison and connection diagram |

## Shared components used

`Button`, `SectionTitle`, `FeatureCard`, `ModuleCard`, `PageHero`, `Reveal`, `StatCounter`, `PhoneMockup`, `DashboardMockup`.

## How to run

```bash
npm install
npm run dev
```

Open `/`, `/features` and `/modules`. The header appears on every route.

## Documentation

- `docs/Nirmal-Module-Manual.html` — editable manual
- `docs/Nirmal-Module-Documentation.pdf` — printable version
- `docs/WORKFLOW.md` — how the header and pages are built and tested

## Presentation responsibility

Explain the product introduction, the header/navigation decisions, the homepage structure, and how features and modules are presented. Use the home page live for the opening demo.
