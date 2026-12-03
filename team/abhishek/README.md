# Abhishek — Product story, app and workflow modules

## Assigned modules

1. About page (background, problem, solution, objectives, scope, technology, team, references)
2. Mobile App Features page (six screen previews, feature explanations, workflow)
3. User Module page (dashboard preview, interactive document explorer, categories, settings)
4. Manager Module page (dashboard preview, capacity guardrail, review queue, activity)
5. FAQ page (animated accessible accordion)

## Source files

| File | Role |
| --- | --- |
| `src/pages/About.jsx` | Project story and references |
| `src/pages/MobileAppFeatures.jsx` | Mobile app screen walkthrough |
| `src/pages/UserModule.jsx` | User workspace and sample document explorer |
| `src/pages/ManagerModule.jsx` | Manager workspace and team capacity |
| `src/pages/FAQ.jsx` | Accordion and honest demo answers |
| `src/data/faq.js` | FAQ questions and answers |

## Shared components used

`PageHero`, `SectionTitle`, `FeatureCard`, `DashboardMockup`, `PhoneMockup`, `Reveal`, `Button`, `CTA`.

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
