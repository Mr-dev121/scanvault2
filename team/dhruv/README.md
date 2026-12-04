# Dhruv — Contact, gallery, footer and admin surfaces

## Assigned modules

1. Contact page (validated demo form, demo inbox, project information)
2. Footer (brand, Platform / Modules / Contact columns, email, back-to-top)
3. Gallery (category filters, lightbox, real screenshots only)
4. Admin Dashboard Features page (dashboard sections, interactive guardrail)
5. Admin Module page (responsibilities, access tiers, management screens, workflow)

## Source files

| File | Role |
| --- | --- |
| `src/pages/Contact.jsx` | Form validation and localStorage demonstration |
| `src/pages/Gallery.jsx` | Filtering, lightbox and keyboard controls |
| `src/pages/AdminDashboardFeatures.jsx` | Dashboard walkthrough and guardrail simulator |
| `src/pages/AdminModule.jsx` | Admin responsibilities and real screenshots |
| `src/components/Footer.jsx` | Shared footer, email and back-to-top |

## Shared components used

`PageHero`, `SectionTitle`, `Reveal`, `Button`, `CTA`.

Gallery items and the contact demo-inbox helpers live inside their page files, next to the markup that uses them.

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

Explain that the gallery contains only real captures, walk through the admin dashboard guardrail, and state the contact form limitations. Demonstrate the lightbox and the capacity slider.
