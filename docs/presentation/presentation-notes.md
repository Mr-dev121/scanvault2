# ScanVault — presentation speaker notes

Sixteen slides, roughly 8–10 minutes with a short live demo. Speak slowly, point at the screen, and let the website do the showing. Each block below matches one slide in `Scan-Vault-Presentation.pptx`.

**Before you start**

- Run `npm run dev` and open `http://localhost:5173/` in a second tab.
- Keep the gallery tab and the home-page portal demo ready.
- Do not read the slides word for word. Use these notes as prompts.
- If a question asks for a feature we do not have, say so and point to “Future scope”.

---

## Slide 1 — Title

> Good morning. This is ScanVault — Smart Document Scanning and Management. ScanVault is a document ecosystem: a Flutter mobile app for capturing documents, and a Laravel Filament web portal for managers and company admins who control what has been captured. We also built the showcase website you will see today.

Keep it to 30 seconds. Do not explain the architecture yet.

## Slide 2 — Showcase structure

> The website is organised into pages and shared components. Every route has one page file that owns its copy, cards and sample data, so a beginner can change one page without hunting through other folders. Only reusable pieces live in the components folder. One shared theme carries the dark ScanVault portal identity across the entire site.

Mention that the theme tokens live in `src/styles`, while reusable UI such as the header, footer and buttons lives in `src/components`.

## Slide 3 — Project introduction

> Our starting point was simple. Field teams already photograph invoices, forms and site reports with their phones. But the image stays in a personal gallery. There is no folder, no owner and no audit record. When the phone or the employee leaves, the document leaves with them.

Point at the real mobile screenshot: this is the folder structure the product adds.

## Slide 4 — Problem statement

> A normal cloud drive solves storage, but not governance. Camera filenames tell nobody which project a file belongs to. A shared link exposes every file inside a folder. And nobody can say how many accounts or how much storage a team is using. Those are the three failures we designed against: structure, permission and accountability.

## Slide 5 — Proposed solution

> The solution is four rules. First, capture in context: a folder is chosen before upload. Second, scope every query by role and company, not just hide buttons. Third, make capacity explicit and block creation when it runs out. Fourth, measure the workspace so managers can report. This screenshot is the real Filament dashboard.

## Slide 6 — Objectives

> We had six objectives. Three product objectives: one capture workflow, a real folder hierarchy, and separation between capture, review and governance. Three delivery objectives: company-level isolation, enforceable capacity, and documentation a beginner can follow. That last objective is why we also produced a beginner manual and a workflow document, not only a website.

## Slide 7 — Main application features

> The feature set is deliberately narrow. Capture, nested folders, search, role dashboards, capacity limits and reporting. There is no OCR and no workflow builder. That focus is what makes the three-tier model easy to explain and test.

## Slide 8 — Mobile application

> The app is built with Flutter, so one codebase covers Android and iOS. The design assumes one hand and a stack of paper: every main action is in the bottom tabs. Login uses a token issued by Sanctum, and the account must be created by a manager first. Notice there are no admin controls anywhere on the phone.

## Slide 9 — User module

> The user module is the simplest scope. A user only sees their own folders, inside their own company. They can capture, create subfolders, search and manage their profile. They cannot open the portal or see another user's documents. On the website, the user module page has a working sample document filter you can try during the demo.

## Slide 10 — Manager module

> The manager is the middle layer. They create field users, review their uploads and see usage for their own group. The important detail is the quota: the manager cannot raise it. On the website demonstration, the create action is disabled when capacity is full. The image on this slide is a real portal capture of the manager list where those limits are assigned.

## Slide 11 — Admin module

> The admin is the top of the chain but not a super admin. They create managers, assign limits, assign users to the company, and can browse every document inside that company. They cannot cross into another company. This screenshot is the real guardrail: the available limit reached zero, so the portal blocked account creation and told the admin to contact the super admin.

## Slide 12 — System architecture

> In one picture: the Flutter app and the two portal roles reach the same Laravel domain logic. Sanctum protects app requests and the session guard protects the portal. Policies and tenant scoping sit below both, and MySQL plus file storage hold the data. The React showcase website is intentionally outside the chain — it is static, with no credentials.

## Slide 13 — Technology stack

> Flutter for the client, Laravel and Filament for the portal, MySQL because the data is relational, and Sanctum for tokens. The showcase site uses React with Vite and Bootstrap, deployed as static files. We avoided TypeScript and a state library so every file is readable by a beginner.

## Slide 14 — Showcase highlights

> The website is a real multi-page React application. The home page includes a working portal demo that switches between admin, manager and user, and recalculates capacity live. The module pages connect each capability to its role, while the gallery, FAQ and contact page cover evidence, answers and a clearly labelled demo form.

## Slide 15 — Website demonstration

> The website has twelve routes. The home page tells the story and includes the live portal demo, the features page includes a role capability matrix, the module pages go role by role, and the admin dashboard page lets you try the capacity guardrail yourself. The gallery contains only real captures from the app and portal. The contact form validates input, stores a demo message in the browser, and clearly states that nothing was emailed.

**Demo cue:** switch to the browser here. Show the home-page role switcher and capacity slider, then `/modules/user` filter, then `/gallery` lightbox. Keep the demo under two minutes.

## Slide 16 — Conclusion and future scope

> To conclude: ScanVault gives scattered capture a structure, a role model and an enforceable capacity limit. We delivered the Flutter and Filament product, this complete React showcase using real app and portal screenshots, the dark portal theme, documentation and this presentation. We verified the production build, all routes, the absence of console errors and responsive layouts. Next steps are OCR and content search, an internal app release, a real contact endpoint, and more real captures as the product grows.

> Thank you. We are happy to take questions.

---

## Handling likely questions

| Question | Answer |
| --- | --- |
| Is the mobile app on the Play Store? | No. It is a working internal Flutter build; the screenshots are real but there is no public release. |
| Does the contact form send email? | No. It is a static front end; messages are stored in the browser with localStorage and the page says so. |
| Can an admin see another company? | No. Isolation is enforced at query level, not only by hiding menu items. |
| Who can raise a manager's limit? | Only the admin (or super admin) above that manager. |
| Why not use TypeScript? | The project must be explainable by people with basic HTML, CSS and JavaScript. |
| Are the screenshots real? | Yes. Every image on the site is a capture from the working Flutter app or the Filament portal; no generated previews are used. |
| What does the home-page demo prove? | It reproduces the capacity guardrail and role switching from the portal using local state; it is labelled as a demonstration. |
| What happens at the limit? | The server refuses account creation and the dashboard shows a “limit reached” message. |
| How is the site deployed? | Vite production build on Netlify, with an SPA rewrite so every route works on refresh. |

## If time is short

Skip slides 6, 7 and 13, keep the architecture slide, and shorten the demo to the home-page portal demo plus the gallery lightbox. Never skip the honesty statement on slide 15: the screenshots are real, while the interactive demos use sample data. It is one of the strongest parts of the presentation.
