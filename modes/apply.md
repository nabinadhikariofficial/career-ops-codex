# Mode: apply — Live Application Assistant

Interactive mode for filling out application forms with the role context already loaded.

## Requirements

- best with a visible browser session
- fallback: screenshots or pasted form questions

## Workflow

1. detect the current page
2. identify company and role
3. find the matching report
4. load the report and any existing draft answers
5. compare the role on screen to the evaluated role
6. extract all visible form questions
7. generate tailored answers
8. present copy-paste-ready responses

## Step 1 — Detect The Posting

With browser access:

- inspect the active page
- read title, URL, and visible content

Without browser access:

- ask for a screenshot
- or ask for pasted form questions
- or ask for the company and role

## Step 2 — Find Context

1. extract company and role
2. search `reports/`
3. if found, load the full report
4. if draft answers already exist, reuse them
5. if not found, offer a quick auto-pipeline run first

## Step 3 — Detect Role Drift

If the role shown in the form does not match the evaluated role:

- warn the user
- offer either re-evaluation or lightweight adaptation
- update the tracker title if needed

## Step 4 — Analyze Questions

Identify:

- free-text prompts
- dropdowns
- yes/no questions
- salary questions
- upload fields

## Step 5 — Generate Answers

Use:

1. the report
2. block B proof points
3. block F STAR stories
4. any existing section G drafts

Tone:

- selective
- direct
- evidence-based
- English only

## Output Format

```text
Answers For [Company] — [Role]

Based on: Report #NNN | Score X.X/5 | Archetype ...

1. [Exact question]
   [Answer]
```

## Post-Apply

If the user confirms the application was submitted:

1. update the tracker from `Evaluated` to `Applied`
2. save the final answers into the report
3. suggest LinkedIn outreach next using `modes/outreach.md`
