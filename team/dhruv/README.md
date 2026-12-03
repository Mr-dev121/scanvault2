# Dhruv — Contact, gallery, footer and admin surfaces

## Assigned modules

1. Contact page (validated demo form, demo inbox, project information)
2. Footer (brand, navigation columns, team list, back-to-top)
3. Gallery (category filters, lightbox, real vs concept labels)
4. Admin Dashboard Features page (dashboard sections, interactive guardrail)
5. Admin Module page (responsibilities, access tiers, management screens, workflow)

## Source files

| File | Role |
| --- | --- |
| `src/pages/Contact.jsx` | Form validation and localStorage demonstration |
| `src/pages/Gallery.jsx` | Filtering, lightbox and keyboard controls |
| `src/pages/AdminDashboardFeatures.jsx` | Dashboard walkthrough and guardrail simulator |
| `src/pages/AdminModule.jsx` | Admin responsibilities and real screenshots |
| `src/components/Footer.jsx` | Shared footer and back-to-top |
| `src/data/gallery.js` | Gallery items and categories |
| `src/utils/helpers.js` | localStorage demo message helpers |

## Shared components used

`PageHero`, `SectionTitle`, `FeatureCard`, `DashboardMockup`, `Reveal`, `Button`, `CTA`.

## How to run

```bash
npm run dev
```

Open `/contact`, `/gallery`, `/features/admin-dashboard` and `/modules/admin`.

## Documentation

- `docs/Dhruv-Module-Manual.html`
- `docs/Dhruv-Module-Documentation.pdf`
- `docs/WORKFLOW.md`

## Presentation responsibility

Explain the gallery's real-versus-concept labelling, the admin dashboard guardrail, and the contact form limitations. Demonstrate the lightbox and the capacity slider.
