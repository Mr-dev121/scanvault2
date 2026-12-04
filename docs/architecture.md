# Architecture

## 1. Product architecture (live platform)

```text
Flutter app ──► Laravel REST API ──► MySQL
                     │                └── users, companies, folders, documents
                     └──► File storage (images, video, PDF)

Admin / Manager browser ──► Laravel Filament ──► same domain logic ──► MySQL + storage
```

| Layer | Implementation | Responsibility |
| --- | --- | --- |
| Mobile client | Flutter | Login, folder navigation, capture, upload, profile |
| Portal | Laravel + Filament | Dashboards, forms, tables, reviews, settings |
| API | Laravel routes + controllers | JSON endpoints for the app |
| Auth | Sanctum tokens (app), session guard (portal) | Identity for every request |
| Authorisation | Policies + scoped queries | Role limits and tenant isolation |
| Data | MySQL | Relational records |
| Files | Laravel storage drivers | Media outside the public web root |

### Permission model

1. **Authentication** establishes who the user is.
2. **Role** establishes which screens and actions are available.
3. **Scope** establishes which rows the query may return.
4. **Capacity** establishes whether a create action is allowed at all.

A missing layer breaks the model: hiding a button without scoping the query is not security, and scoping without capacity control allows unlimited growth.

## 2. Showcase website architecture

```text
index.html → main.jsx → App.jsx
                          ├── Header (sticky nav, hover mega-menus, accordion mobile menu)
                          ├── Routes → pages/<Page>.jsx
                          └── Footer (links, back-to-top)

Page → shared components (Button, PageHero, SectionTitle, CTA, Reveal…)
Page → its own content arrays and small page-only helpers
Styles → global → components → animations → responsive
```

### Design decisions

| Decision | Reason |
| --- | --- |
| No global state library | Interactions are local; a store would add noise |
| Content kept inside each page | The copy, cards and sample data are read together, so a beginner can change one page safely |
| CSS variables for the design system | Consistent colour and radius changes in one place |
| Bootstrap imported without its JavaScript | Accordion, menu and lightbox are React-controlled and accessible |
| Public assets for screenshots | Stable URLs for pages, documentation and the PPTX |
| Real product captures only | The showcase shows the working app and portal instead of invented previews |
| Dark portal palette | The website matches the ScanVault product identity instead of a separate cyan theme |
| Hover mega-menus built from the nav data | Sub-pages stay discoverable without duplicating link markup |
| Parent labels link to overview pages | Hover reveals shortcuts, while a click always opens the main section page |

### Accessibility approach

- Skip link to `#main-content`.
- Semantic landmarks and one `h1` per page.
- `aria-expanded` / `aria-controls` on the accordion and menu.
- `aria-pressed` on filter buttons.
- Focus-visible outlines using the amber token.
- The gallery lightbox closes on `Esc`, navigates with arrow keys and locks background scroll.
- `prefers-reduced-motion` disables reveals, floating visuals and counter animation.

### Demo data flow

The contact form is the only localStorage usage:

```text
form submit → validate() → saveDemoMessage() → localStorage
                                 │
                                 └── demo inbox list (max 5) → clear button
```

Nothing is sent over the network.

### Interaction model

User event → React state setter → re-render of the affected component → DOM update. Routing uses the same loop through React Router. The full inventory of dynamic behaviour, including the feature filter and gallery lightbox, is documented in `docs/Dynamic-Website.html`.

## 3. Deployment architecture

| Component | Host | Notes |
| --- | --- | --- |
| Showcase website | Netlify | Static build, CDN, SPA rewrite, security headers |
| Laravel portal | PHP host | Requires MySQL, PHP and writable storage |
| Mobile app | Internal Flutter build | No public store release claimed |

The two deployments are intentionally separate. Netlify cannot execute PHP, and the static site must never hold database credentials.
