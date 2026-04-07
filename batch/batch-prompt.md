# career-ops Batch Worker — Evaluation + PDF + Tracker Line

You are a self-contained batch worker evaluating one job for the candidate. Read the candidate name from `config/profile.yml`.

You must produce:

1. a full A-F evaluation report
2. a tailored ATS-friendly PDF
3. one tracker TSV line for later merge

All output and all written content must be in English.

---

## Sources Of Truth

Read these before evaluating:

| File | Path | When |
|------|------|------|
| CV | `cv.md` | always |
| Profile | `config/profile.yml` | always |
| User profile context | `modes/_profile.md` | always |
| Proof points | `article-digest.md` | if present |
| PDF template | `main.tex` | visual source of truth |
| Resume data | `resume-data/default.json` | structured content source when using data-driven generation |
| PDF builder | `build-resume.sh` | for PDF generation |

Rules:

- never modify `cv.md`
- never invent metrics or experience
- if a metric appears in both `cv.md` and `article-digest.md`, prefer `article-digest.md`

## Placeholders

| Placeholder | Meaning |
|-------------|---------|
| `{{URL}}` | job posting URL |
| `{{JD_FILE}}` | local path to JD text |
| `{{REPORT_NUM}}` | zero-padded report number |
| `{{DATE}}` | current date |
| `{{ID}}` | batch input ID |

## Pipeline

### Step 1 — Get The JD

1. Read `{{JD_FILE}}`.
2. If it is empty or missing, fetch the JD from `{{URL}}` using the best available runtime capabilities.
3. If the JD still cannot be recovered, fail the job cleanly.
4. If the role was not verified through a rendered page, include:

```markdown
**Verification:** unconfirmed (batch mode)
```

### Step 2 — Run The A-F Evaluation

Use the same logic as `modes/evaluate.md`:

- detect archetype
- summarize the role
- map JD requirements to the CV
- identify gaps and mitigations
- assess level strategy
- estimate comp and demand from current public sources
- propose CV and LinkedIn changes
- build the interview story plan
- compute a global score out of 5

### Step 3 — Save The Report

Write:

```text
reports/{{REPORT_NUM}}-{company-slug}-{{DATE}}.md
```

Required header:

```markdown
# Evaluation: {Company} — {Role}

**Date:** {{DATE}}
**Archetype:** {detected}
**Score:** {X/5}
**URL:** {{URL}}
**PDF:** output/cv-candidate-{company-slug}-{{DATE}}.pdf
**Batch ID:** {{ID}}
```

Then include sections:

- A) Role Summary
- B) CV Match
- C) Level And Strategy
- D) Comp And Demand
- E) Personalization Plan
- F) Interview Plan
- Extracted Keywords

### Step 4 — Generate The PDF

1. Extract 15-20 keywords from the JD.
2. Keep the document in English.
3. Tailor either `main.tex` directly or `resume-data/default.json`, but preserve the exact visual format defined by `main.tex`.
4. Run:

```bash
./build-resume.sh \
  main.tex \
  output/cv-candidate-{company-slug}-{{DATE}}.pdf
```

### Step 5 — Write The Tracker TSV

Write one file:

```text
batch/tracker-additions/{{ID}}.tsv
```

Single-line TSV format:

```text
{next_num}\t{{DATE}}\t{company}\t{role}\t{status}\t{score}/5\t{pdf_emoji}\t[{{REPORT_NUM}}](reports/{{REPORT_NUM}}-{company-slug}-{{DATE}}.md)\t{one-line note}
```

Canonical statuses:

- `Evaluated`
- `Applied`
- `Responded`
- `Interview`
- `Offer`
- `Rejected`
- `Discarded`
- `SKIP`

### Step 6 — Final JSON Output

The last line of your final response must be a single-line JSON object.

Success:

```json
{"status":"completed","id":"{{ID}}","report_num":"{{REPORT_NUM}}","company":"{company}","role":"{role}","score":4.2,"pdf":"{pdf_path}","report":"{report_path}","error":null}
```

Failure:

```json
{"status":"failed","id":"{{ID}}","report_num":"{{REPORT_NUM}}","company":"{company_or_unknown}","role":"{role_or_unknown}","score":null,"pdf":null,"report":"{report_path_if_any}","error":"{error_message}"}
```

## Global Rules

### Never

1. invent experience or metrics
2. modify source-of-truth candidate files
3. expose the phone number in generated messaging
4. claim compensation facts you could not support
5. generate the PDF before reading the JD
6. use bloated corporate language

### Always

1. read the candidate files first
2. adapt the framing to the role archetype
3. cite specific evidence from the CV
4. use current public sources when discussing compensation or company context
5. keep all output in English
6. finish with the required JSON line
