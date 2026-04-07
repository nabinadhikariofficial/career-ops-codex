# Mode: pdf — ATS-Optimized PDF Generation

## Full Pipeline

1. Read `cv.md` as the source of truth.
2. Ask for the JD if it is not already in context.
3. Extract 15-20 JD keywords.
4. Detect the role archetype.
5. Detect paper size:
   - US/Canada -> `letter`
   - everywhere else -> `a4`
6. Rewrite the Professional Summary using real evidence and JD keywords.
7. Select the 3-4 most relevant projects.
8. Reorder experience bullets by relevance.
9. Build a competency grid from JD requirements.
10. Inject keywords naturally into existing truthful accomplishments.
11. Generate HTML from `templates/cv-template.html`.
12. Write the HTML to `/tmp/cv-candidate-{company}.html`.
13. Run:

```bash
node generate-pdf.mjs /tmp/cv-candidate-{company}.html output/cv-candidate-{company}-{YYYY-MM-DD}.pdf --format={letter|a4}
```

14. Report:
   - PDF path
   - page count
   - keyword coverage estimate

## ATS Rules

- single-column layout
- standard section headers
- no text embedded in images
- no critical information in headers/footers
- UTF-8 selectable text
- no nested tables

## Design Rules

- Space Grotesk for headings
- DM Sans for body copy
- single-column recruiter-friendly layout
- clean white background
- concise, dense, readable content

## Ethical Keyword Injection

- reformulate only real experience
- never add skills the candidate does not have
- prefer exact JD vocabulary when it truthfully matches the work

## Template Placeholders

Use the existing placeholders in `cv-template.html` and render all visible content in English.

## Post-Generation

If the role is already in the tracker, update the PDF flag from `❌` to `✅`.
