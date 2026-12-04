# Abhishek — Product story, app and workflow modules

## Assigned modules

1. About page (background, problem, solution, three numbered objective messages, scope, technology, references)
2. Mobile App Features page (real screen captures, feature explanations, workflow)
3. User Module page (real app screenshot, interactive document explorer, categories, settings)
4. Manager Module page (real portal screenshot, capacity guardrail, review queue, activity)
5. FAQ page (animated accessible accordion)

## Source files

| File | Role |
| --- | --- |
| `src/pages/About.jsx` | Project story and references. All page content (including the three objective messages) lives in this one file; there is no separate message file. |
| `src/pages/MobileAppFeatures.jsx` | Mobile app screen walkthrough |
| `src/pages/UserModule.jsx` | User workspace and sample document explorer |
| `src/pages/ManagerModule.jsx` | Manager workspace and team capacity |
| `src/pages/FAQ.jsx` | Accordion, questions and answers |

## Shared components used

`PageHero`, `SectionTitle`, `Reveal`, `Button`, `CTA`.

Each page keeps its own copy and sample data, so there is no separate data file to edit.

## How to run

```bash
npm run dev
```

Open `/about`, `/features/mobile-app`, `/modules/user`, `/modules/manager` and `/faq`.

## Documentation

- `docs/Abhishek-Module-Manual.html`
- `docs/Abhishek-Module-Documentation.pdf`
- `docs/WORKFLOW.md`

## Presentation responsibility

Explain the project background, mobile application flow, and the difference between the user and manager scopes. Demonstrate the document filter and the FAQ accordion.
