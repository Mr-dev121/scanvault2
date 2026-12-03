# Abhishek — workflow

## 1. Files I own

```text
src/pages/About.jsx
src/pages/MobileAppFeatures.jsx
src/pages/UserModule.jsx
src/pages/ManagerModule.jsx
src/pages/FAQ.jsx
src/data/faq.js
```

## 2. Daily loop

1. Pull the latest `main`.
2. `npm run dev`; open `/about`, `/features/mobile-app`, `/modules/user`, `/modules/manager`, `/faq`.
3. Edit only my files.
4. Test the document filter, the FAQ accordion and mobile widths.
5. Commit per module, not one giant commit.

## 3. Content order

1. About — establishes the story and references.
2. Mobile App Features — shows the capture screens.
3. User Module — interactive workspace and document filter.
4. Manager Module — quota, review queue and activity.
5. FAQ — answers the questions the other pages raise.

## 4. Adding FAQ content

1. Append an object to `src/data/faq.js`.
2. Keep the answer under ~70 words.
3. Do not claim app-store availability or email delivery.
4. Check that the accordion still animates and that “Expand all” includes the new item.

## 5. Document explorer rules

- Sample data only; no personal or real client information.
- Every row needs a unique `id`.
- New categories must be added to `categories`.
- Keep the empty state and its reset action working.

## 6. Definition of done

- All five routes render with no console errors.
- FAQ works with keyboard only.
- Filter and details panel work after a category change.
- No horizontal overflow at 390 px.
- `node scripts/smoke-test.mjs` and `npm run build` pass.

## 7. Hand-off

Shared components (`PhoneMockup`, `DashboardMockup`, `PageHero`) are used by other pages. If I change their API, tell the team before committing.
