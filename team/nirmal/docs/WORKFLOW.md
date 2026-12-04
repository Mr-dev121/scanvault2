# Nirmal — workflow

## 1. Files I own

```text
src/components/Header.jsx
src/components/CTA.jsx
src/pages/Home.jsx
src/pages/Features.jsx
src/pages/Modules.jsx
```

## 2. Daily loop

1. `git pull` and `npm install` if dependencies changed.
2. `npm run dev`; open `http://localhost:5173/`.
3. Edit only the files above.
4. Check `/`, `/features` and `/modules` at 390 px and 1440 px.
5. Commit with a scoped message.

## 3. Build order

1. Header first — every page depends on it.
2. CTA component before page composition, so actions are consistent.
3. Home sections from top to bottom, keeping page data in `Home.jsx`.
4. Overview pages last, keeping each page's data in its own file.

## 4. Adding a page to navigation

1. Create the page component in `src/pages` and give it to its owning member (not mine, unless it is my page).
2. Add the route in `src/App.jsx`.
3. Add the link to `navLinks` in `Header.jsx` and to the relevant column in `Footer.jsx`.
4. Verify the active state on the new route and on its child routes.

## 5. Definition of done

- Header works on mobile and desktop, including `Esc` to close and reliable dropdown hover on desktop.
- No horizontal scroll at 390 px.
- All CTA destinations exist.
- Stats and feature counts match the arrays inside the page files.
- Every image is a real screenshot and has alt text.
- `node scripts/smoke-test.mjs` passes.
- `npm run build` succeeds.

## 6. Hand-off

Tell Abhishek and Dhruv when the header or CTA changes, because every page renders them. Do not edit their page files.
