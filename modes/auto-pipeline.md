# Mode: auto-pipeline — Full Automatic Workflow

When the user pastes a job description or job URL without an explicit sub-mode, run the full workflow in sequence.

## Step 0 — Extract The JD

If the input is a **URL**:

1. Prefer a rendered page when available.
2. Fall back to direct HTML fetch for static pages.
3. Fall back to search only if needed to recover an accessible copy of the posting.

If no extraction path works, ask the user to paste the JD manually or provide a screenshot.

If the input is **raw JD text**, use it directly.

## Step 1 — Run The A-F Evaluation

Execute the full evaluation defined in `modes/evaluate.md`.

## Step 2 — Save The Report

Write the full report to:

```text
reports/{###}-{company-slug}-{YYYY-MM-DD}.md
```

Use the report format defined in `modes/evaluate.md`.

## Step 3 — Generate The PDF

Run the complete PDF workflow from `modes/pdf.md`.

## Step 4 — Draft Application Answers

Only do this if the final score is `>= 4.5/5`.

1. Extract the visible application questions from the form when possible.
2. If extraction fails, use the generic questions below.
3. Save the answers in the report under `## G) Draft Application Answers`.

### Generic Questions

- Why are you interested in this role?
- Why do you want to work at [Company]?
- Tell us about a relevant project or achievement.
- What makes you a good fit for this position?
- How did you hear about this role?

### Tone

Position the candidate as selective and intentional:

- confident, not arrogant
- specific, not generic
- evidence-led, not adjective-led
- concise, not fluffy

Framework:

- Why this role? -> map a concrete requirement to a concrete proof point.
- Why this company? -> reference a real product, problem, or company direction.
- Relevant experience? -> lead with the strongest quantified proof point.
- Good fit? -> explain the intersection of the candidate's strengths and the role.
- How did you hear? -> answer honestly.

All generated content must be in English.

## Step 5 — Update The Tracker

Register the evaluation in `data/applications.md` through the tracker-additions TSV flow.

If a later step fails, continue when possible and record what is still pending.
