# Dhruv — workflow

## 1. Files I own

```text
src/pages/Contact.jsx
src/pages/Gallery.jsx
src/pages/AdminDashboardFeatures.jsx
src/pages/AdminModule.jsx
src/components/Footer.jsx
```

## 2. Daily loop

1. Pull the latest `main`.
2. `npm run dev`.
3. Check `/contact`, `/gallery`, `/features/admin-dashboard`, `/modules/admin`, plus the footer on two other pages.
4. Test the form, lightbox and guardrail after any change.
5. Commit with the module name in the message.

## 3. Asset workflow

1. Capture or export the image.
2. Rename it descriptively — `admin-manager-list.jpeg`, not `Screenshot (21).png`.
3. Place it in the correct `public/assets/images/<area>/` folder.
4. Update the `galleryItems` array in `src/pages/Gallery.jsx` and any page `src`/`alt` together.
5. Use real captures only; never label a generated image as a screenshot.

## 4. Contact form rules

- Keep the honest notice visible near the form.
- Validation must run before any storage write.
- Keep the localStorage key `scan-vault-demo-messages`.
- Limit stored entries; do not accumulate unbounded data.
- Never add a fake “message sent” claim.

## 5. Gallery rules

- Category filter and lightbox share the filtered array.
- Changing the filter closes the lightbox.
- Arrow keys wrap; `Esc` closes; body scroll is locked while open.
- Mobile screenshots use contain; desktop captures use the 16:10 crop.

## 6. Definition of done

- Form shows four errors on an empty submit, and a success note with honest wording on valid input.
- Demo inbox survives a refresh and clears correctly.
- Lightbox is keyboard operable and closes on backdrop click.
- Footer links all resolve, the email is `info@Techstrota.com`, and back-to-top appears after scrolling.
- `node scripts/smoke-test.mjs` and `npm run build` pass.

## 7. Hand-off

The footer is shared by every page. Announce any structural change. Do not edit other members' page files; put shared changes in `src/components` after telling the team.
