# Project overview

**ScanVault** is a document scanning and management ecosystem. A Flutter mobile app lets field users capture documents into nested folders; a Laravel Filament portal lets managers and company admins control the resulting content.

## The problem

Paper documents are photographed and left in personal phone galleries. There is no central record, no folder structure, no access boundary and no capacity oversight.

## The solution

- Every capture belongs to a folder inside a company → manager → user hierarchy.
- Three roles have separate scopes: User (mobile only), Manager (own group), Admin (own company).
- Company-level isolation is enforced in queries, not just hidden in the UI.
- Admins allocate a maximum user limit per manager; the portal blocks creation at zero.
- Dashboards report users, photos, storage and pending reviews.

## The showcase website

This repository is the presentation layer:

- 12 routes + custom 404, built with React 19, Vite 7, React Router 7 and Bootstrap 5.
- Real screenshots from the app and portal only — no generated or concept previews.
- Dark ScanVault portal theme (near-black surfaces, dark navy panels, amber accent) across the site and docs.
- Interactive demos: feature filtering, document explorer, capacity guardrail, gallery lightbox, FAQ accordion and validated contact form.
- Hover mega-menus for Features and Modules; clicking a parent label opens its overview page. The mobile menu uses expandable sections.
- A dedicated explanation of every dynamic behaviour and its limits is in `docs/Dynamic-Website.html`.
- Full documentation set and a presentation deck.

## Honest boundaries

The website does not scan documents, authenticate users, store files or send email. The contact form saves a demonstration message in the visitor's browser. Interactive demos use sample data, while every image is a real capture from the app or portal. These limits are stated on the site, in the FAQ, in the gallery legend and throughout the documentation.
