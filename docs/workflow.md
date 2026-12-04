# Workflow reference

For diagrams, open `Scan-Vault-System-Workflow.html` or its PDF. This note is the text version.

## 1. End-to-end product flow

1. The **company admin** logs into the Filament portal and configures the workspace.
2. The admin creates a **manager** and sets a maximum user limit.
3. The manager logs in, creates **field users** within that limit.
4. A user logs into the **Flutter app**; the app receives a Sanctum token.
5. The user selects a folder (or creates a subfolder), captures or uploads a document, and confirms.
6. The file is written to scoped storage and a document record is created in MySQL.
7. The manager sees the upload inside their group scope; the admin sees it company-wide.
8. Counts roll up into the dashboards for reporting.

### Failure handling

| Failure | Behaviour |
| --- | --- |
| Invalid credentials | Login rejected; token not issued |
| Expired token | App request rejected; user returns to login |
| Capacity exhausted | Create-user form blocked with an explicit message |
| Upload interrupted | Item remains in the app queue; user can retry |
| Out-of-scope record requested | Policy denies access regardless of URL |

## 2. Mobile application flow

Welcome → Login → Token → Folder list → Select folder → Capture / upload → Preview → Confirm → Upload result → Document visible in portal.

## 3. User module flow

Account created by manager → Login → Browse assigned folders → Capture or upload → Search/preview own documents → Manage auto-upload and appearance → Logout.

Restrictions: mobile only, own folders, no portal, no administrative endpoints.

## 4. Manager module flow

Admin assigns company scope and user limit → Manager login → Create users up to the limit → Users upload → Manager reviews and downloads → Usage reports roll upward.

Restrictions: own group only, cannot raise their own limit, no access to other managers' panels.

## 5. Admin module flow

Admin login → Dashboard → Create manager and assign limit → Create or assign users → Monitor documents by user and folder → Audit activity → Adjust capacity deliberately.

Restrictions: own company only; company admin is not super admin.

## 6. Contact form demonstration

1. Visitor completes name, email, subject and message.
2. Browser validation checks name length, email format and message length.
3. Invalid input shows inline errors and stops submission.
4. Valid input is saved to `localStorage` (`scan-vault-demo-messages`, maximum five entries).
5. A confirmation states clearly that nothing was emailed.
6. The visitor can clear the local demo inbox.

No request leaves the browser.

## 7. Website route navigation

Home → Features → Mobile App / Admin Dashboard; Home → Modules → User / Manager / Admin; header and footer expose About, Gallery, FAQ and Contact on every page. The Features and Modules header links open hover/focus mega-menus, while clicking the parent label opens the section overview page. The mobile menu organises all destinations into expandable sections. Unknown paths render the 404 page.

## 8. Deployment

`npm run build` → `dist/` → GitHub → Netlify build (`npm run build`) → CDN publish → SPA rewrite `/*` → `/index.html`.

Verify after deployment: home, a deep module route, a direct refresh on `/gallery`, and that no console errors appear.

## 9. Change workflow

1. Update the relevant page in `src/pages/` or shared component in `src/components/`.
2. Keep page content inside its page file, shared components in `src/components/` and shared styling in `src/styles/`.
3. Run `npm run dev` and walk the full route list, including the feature filter, the admin capacity guardrail and the gallery lightbox.
4. Run `node scripts/smoke-test.mjs` and `npm run build`.
5. Run `npm run docs:build` and `npm run presentation:build` if documentation changed.
6. Deploy through Netlify.
