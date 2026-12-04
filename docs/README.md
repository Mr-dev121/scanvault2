# ScanVault documentation

This folder holds the complete written record of the ScanVault project.

## Generated documents

| File | Format | Contents |
| --- | --- | --- |
| `Scan-Vault-Master-Documentation.html` | HTML source | Full project documentation, 28 sections and appendix |
| `Scan-Vault-Master-Documentation.pdf` | PDF | Printable version with page numbers |
| `beginner-html-manual.html` | HTML source | Beginner manual: HTML, CSS, JS, React, Bootstrap, routing, localStorage, deployment |
| `Scan-Vault-HTML-Manual.pdf` | PDF | Printable beginner manual |
| `Scan-Vault-System-Workflow.html` | HTML source | Nine diagrams covering architecture and role workflows |
| `Scan-Vault-System-Workflow.pdf` | PDF | Printable workflow document |
| `Dynamic-Website.html` | HTML source | Every dynamic behaviour, its code, storage model and honest limits |
| `Scan-Vault-Dynamic-Website.pdf` | PDF | Printable dynamic-behaviour reference |
| `presentation/Scan-Vault-Presentation.pptx` | PPTX | Presentation deck with speaker notes |
| `presentation/Scan-Vault-Presentation.pdf` | PDF | Printed slide deck |
| `presentation/presentation-notes.md` | Markdown | What to say on each slide |

All documents use the ScanVault dark-portal identity and a printable light page layout.

## Reference notes

| File | Purpose |
| --- | --- |
| `project-overview.md` | Two-minute summary of the project |
| `architecture.md` | Layers, permission model and design decisions |
| `workflow.md` | End-to-end product and website workflows |
| `technology-stack.md` | Every tool with version and reason |
| `folder-structure.md` | Annotated repository tree |
| `reference-sources.md` | Organised external links from `image/text.txt` and technology docs |

## Regenerating documents

```bash
npm run docs:build
npm run presentation:build
```

Both scripts use the locally installed Google Chrome through `puppeteer-core`. PDFs include a footer with the document title and page number. Editable HTML and Markdown sources always remain beside the generated files.

## Editing rules

- Edit the HTML source, not the PDF.
- Keep section numbering in sync with the table of contents.
- If you change a route or component name, update `Scan-Vault-Master-Documentation.html` and the beginner manual examples.
- If you add or remove an interaction, update the inventory in `Dynamic-Website.html` in the same change.
- Never describe the contact form, dashboards or interactive demos as live functionality.
- Placeholders for institution, supervisor and submission date must stay editable until that information is provided.
