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
9. Inject keywords naturally into existing truthful accomplishments.
10. Apply those changes in either:
   - `main.tex` for direct LaTeX editing
   - `resume-data/default.json` for data-driven generation into the same LaTeX format
11. Run:

```bash
./build-resume.sh main.tex output/cv-candidate-{company}-{YYYY-MM-DD}.pdf
```

or

```bash
./build-resume.sh resume-data/default.json output/cv-candidate-{company}-{YYYY-MM-DD}.pdf
```

12. Report:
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

- `main.tex` is the visual source of truth
- preserve the exact LaTeX layout and spacing unless the user explicitly asks to redesign it
- keep the output single-column, ATS-friendly, dense, and readable

## Ethical Keyword Injection

- reformulate only real experience
- never add skills the candidate does not have
- prefer exact JD vocabulary when it truthfully matches the work

## Template Source

Use `main.tex` as the canonical visual template. If generating from structured data, render via `resume-data/default.json` into the same layout and keep all visible content in English.

## Post-Generation

If the role is already in the tracker, update the PDF flag from `❌` to `✅`.
