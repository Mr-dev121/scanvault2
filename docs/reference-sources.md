# Reference sources

This document organises the information supplied in `image/text.txt` and separates verified links from general technology documentation.

> Source reference file inspected: `image/text.txt` (project brief for ScanVault). All useful information from that file is preserved in the updated `image/text.txt` and summarised here. No source URL has been replaced with an invented one.

## 1. Project information

| Field | Value |
| --- | --- |
| Product name | ScanVault / ScanVault |
| Tagline used on the reference site | Active SaaS Infrastructure |
| Category | Document and image scanning, storage and management |
| Architecture | Hybrid: Flutter mobile app + Laravel Filament web dashboard |
| Access model | Three-tier role-based access (Company Admin, Manager, Application User) |
| Isolation model | Multi-tenant, company-level data isolation |
| Produced by | Techstrota |
| Showcase stack | React 19, Vite 7, React Router 7, Bootstrap 5 |

## 2. Official website and production links

| Link | URL | Status | Notes |
| --- | --- | --- | --- |
| ScanVault production portal | https://techstrota.cloud | **Verified 29 Nov 2026** | Opens a Filament sign-in page titled “Login - ScanVault Admin” |
| Techstrota (development attribution) | https://techstrota.com | Observed on the portal login footer | Displayed as “Developed by Techstrota” |

No other official ScanVault domain is claimed. The React website in this repository is a separate showcase and does not belong to the production domain.

## 3. About ScanVault (from the reference file)

- ScanVault is a hybrid solution combining a mobile app and a web-based dashboard for structured, secure and scalable image management.
- The mobile app lets users select, store and optionally upload images in a folder-based hierarchy.
- The dashboard offers centralised control over uploaded content using role-based access for different workspace users.
- Referenced ecosystem metrics: 380K+ operational images managed, 99.9% guaranteed system uptime, 3-tier granular access layout, 100% multi-tenant isolation limits.
- Operation flow: Company Admin configures workspace sub-managers and user capacities → Manager tier oversees assigned local operating field staff → Mobile user captures, nest-structures and uploads media → Secure cloud isolates storage vault buffers and active audit data.

## 4. Mobile application references

| Capability | Description from the brief |
| --- | --- |
| Secure login | Token-based credentials gateway securing mobile local endpoints |
| Main tab interface | Consolidated actions: folders, upload, camera capture and subfolder creation |
| Nested asset navigator | Infinite subfolder traversal with high-fidelity thumbnails |
| Centralised sync tab | Bulk sync of folder structures and media to secure central nodes |
| Direct shutter engine | Hardware optics capture into preset directories |
| Framework | Flutter (cross-platform iOS/Android) |

Real screenshots in this repository: `public/assets/images/mobile-app/` (welcome, login, folder list, upload confirmation, account menu).

## 5. User module references

- Exclusive native smartphone interface access only.
- Browse assigned operational folders and subfolders.
- Capture assets or perform folder-wise image batch uploads.
- Device-specific scope with zero visibility of administrative back-end endpoints.

Website page: `/modules/user` → `src/pages/UserModule.jsx`.

## 6. Manager module references

- Manage and provision assigned operational user staff.
- Show and download uploaded images and folders created by users.
- Isolated scope: only views own uploaded content; no dashboard access to other managers' panels.
- Metrics for total users, photos and storage within the sub-tenant workspace.
- Group-restricted scope.

Website page: `/modules/manager` → `src/pages/ManagerModule.jsx`.

## 7. Admin module references

- Manage assigned managers and create company-specific users.
- Browse structural folders, show and download uploaded images.
- Strict isolation: cannot access or manage adjacent company nodes.
- View total organisation metrics, users, active photos and storage usage bounds.
- Company-restricted scope.
- Dynamic capacity guardrails: when thresholds are exceeded, orchestration controllers block user creation and display defensive dashboard responses (“Limit reached! Cannot create more.”).

Website pages: `/modules/admin` and `/features/admin-dashboard` → `src/pages/`.

## 8. Technology and framework sources

| Technology | Official documentation | Role |
| --- | --- | --- |
| Flutter | https://docs.flutter.dev | Mobile app framework |
| Laravel | https://laravel.com/docs | API and portal framework |
| Filament | https://filamentphp.com/docs | Admin panel resources |
| Laravel Sanctum | https://laravel.com/docs/sanctum | Token authentication |
| MySQL | https://dev.mysql.com/doc | Relational database |
| React | https://react.dev | Showcase website library |
| React Router | https://reactrouter.com | Website routing |
| Vite | https://vite.dev/guide | Dev server and build |
| Bootstrap 5 | https://getbootstrap.com/docs/5.3 | Grid and base components |
| Bootstrap Icons | https://icons.getbootstrap.com | Icon set |
| Netlify | https://docs.netlify.com | Static hosting and redirects |

These are third-party documentation links. They are not ScanVault properties.

## 9. Image and screenshot sources

| Asset | Location | Type |
| --- | --- | --- |
| Mobile welcome screen | `public/assets/images/mobile-app/mobile-welcome-screen.jpeg` | Real screenshot |
| Mobile login | `public/assets/images/mobile-app/mobile-login-screen.jpeg` | Real screenshot |
| Mobile folder list | `public/assets/images/mobile-app/mobile-folder-list.jpeg` | Real screenshot |
| Mobile upload confirmation | `public/assets/images/mobile-app/mobile-upload-confirmation.jpeg` | Real screenshot |
| Mobile account drawer | `public/assets/images/mobile-app/mobile-account-menu.jpeg` | Real screenshot |
| Admin dashboard usage | `public/assets/images/admin-module/admin-dashboard-usage.jpeg` | Real screenshot |
| Create user form | `public/assets/images/admin-module/admin-create-user-form.jpeg` | Real screenshot |
| Create manager (filled) | `public/assets/images/admin-module/admin-create-manager-filled.jpeg` | Real screenshot |
| Password validation | `public/assets/images/admin-module/admin-password-validation.jpeg` | Real screenshot |
| Creation limit reached | `public/assets/images/admin-module/admin-creation-limit-reached.jpeg` | Real screenshot |
| Manager list | `public/assets/images/admin-module/admin-manager-list.jpeg` | Real screenshot |
| User photo explorer | `public/assets/images/admin-module/admin-user-photos.jpeg` | Real screenshot |
| Assign user to company | `public/assets/images/admin-module/admin-assign-user-company.jpeg` | Real screenshot |
| User dashboard | `public/assets/images/user-module/user-dashboard-concept.svg` | Concept preview (illustrative) |
| Manager dashboard | `public/assets/images/manager-module/manager-dashboard-concept.svg` | Concept preview (illustrative) |
| Reference dashboard | `public/assets/reference/dashboard-empty-state.jpeg` | Reference capture |
| Brand logo | `public/assets/images/branding/scan-vault-logo.svg` | Original asset |

Attribution: screenshots were captured by the project team from their own app and portal. No third-party stock imagery is used. Concept previews were drawn by the team for this website.

## 10. Other project references

- Original reference text: `image/text.txt` (kept in its original folder, reorganised for readability).
- Master documentation: `docs/Scan-Vault-Master-Documentation.html` / `.pdf`.
- Beginner manual: `docs/beginner-html-manual.html` / `docs/Scan-Vault-HTML-Manual.pdf`.
- Workflow diagrams: `docs/Scan-Vault-System-Workflow.html` / `.pdf`.
- Presentation: `docs/presentation/Scan-Vault-Presentation.pptx`.

## 11. Verification record

| URL | Check | Result |
| --- | --- | --- |
| https://techstrota.cloud | Fetched page title and login screen | Opened successfully; “Login - ScanVault Admin” |
| https://techstrota.com | Observed as developer attribution | Not independently audited |
| Technology documentation links | Standard official documentation domains | Listed for reference; not audited line by line |

Broken URLs were not silently removed. If a technology link changes in future, update this table and the master documentation reference section together.
