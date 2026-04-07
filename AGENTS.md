# Career-Ops -- Codex Agent Guide

## Purpose

Career-Ops is a fit-first job search automation workspace. The system helps the user:

- evaluate roles against their real profile
- generate tailored ATS-friendly CV PDFs
- scan portals and collect promising openings
- batch-process multiple offers
- track the full application pipeline
- draft application answers and interview stories

`AGENTS.md` is the canonical instruction file for Codex. `CLAUDE.md` can remain in the repo for Anthropic users, but Codex should follow this file first.

This workspace is English-only. All generated reports, tracker updates, PDFs, outreach, and application answers must be written in English.

## Data Contract

Read `DATA_CONTRACT.md` before editing anything.

User-layer files are never overwritten by system updates and are the right place for personalization:

- `cv.md`
- `config/profile.yml`
- `modes/_profile.md`
- `article-digest.md`
- `portals.yml`
- `data/*`
- `reports/*`
- `output/*`
- `interview-prep/*`
- `jds/*`

System-layer files can be updated safely:

- `AGENTS.md`
- `CLAUDE.md`
- `modes/*`
- `*.mjs`
- `batch/*`
- `dashboard/*`
- `templates/*`
- `fonts/*`
- `docs/*`

Rule: when the user asks to customize archetypes, narrative, compensation targets, search preferences, or negotiation language, write those changes to `config/profile.yml` or `modes/_profile.md`, not to shared system files.

## Session Start

At the start of an interactive Codex session, silently check:

1. `cv.md` exists
2. `config/profile.yml` exists
3. `modes/_profile.md` exists
4. `portals.yml` exists

If `modes/_profile.md` is missing, copy from `modes/_profile.template.md`.

If setup is incomplete, switch to onboarding instead of running evaluations or scans.

If network access is available, optionally run:

```bash
node update-system.mjs check
```

If the result says an update is available, tell the user the exact versions and ask before applying it.

## Onboarding

### 1. CV

If `cv.md` is missing:

- ask for the CV as pasted text, LinkedIn URL, or raw career history
- create a clean markdown CV with standard sections

### 2. Profile

If `config/profile.yml` is missing:

- copy `config/profile.examples.yml` to `config/profile.yml`
- collect identity, timezone, target roles, comp range, and constraints
- fill the profile with the user’s actual data

### 3. Portals

If `portals.yml` is missing:

- copy `templates/portals.example.yml` to `portals.yml`
- align positive title filters with the target roles

### 4. Tracker

If `data/applications.md` is missing, create:

```markdown
# Applications Tracker

| # | Date | Company | Role | Score | Status | PDF | Report | Notes |
|---|------|---------|------|-------|--------|-----|--------|-------|
```

### 5. Learn The User

After setup, actively collect:

- superpowers and differentiators
- work the user wants more of
- deal-breakers and exclusions
- strongest achievements
- public proof points, projects, articles, demos

Store identity and narrative in `config/profile.yml`. Store deeper proof points in `article-digest.md`.

## How To Use Career-Ops In Codex

Codex does not provide a built-in custom `/career-ops` slash command for this repo. Use natural-language prompts in the repo root instead.

Examples:

- paste a job URL or JD text to trigger the full auto-pipeline
- “scan portals and add relevant roles to `data/pipeline.md`”
- “process pending URLs in `data/pipeline.md`”
- “generate a tailored PDF for this job”
- “show me the tracker summary”
- “help me fill this application form”
- “batch process `batch/batch-input.tsv`”
- “draft outreach for this company”

## Mode Routing

Map requests to these mode files:

- pasted JD or URL -> `modes/auto-pipeline.md`
- evaluate a role -> `modes/evaluate.md`
- compare roles -> `modes/compare.md`
- generate or refresh PDF -> `modes/pdf.md`
- scan portals -> `modes/scan.md`
- process URL inbox -> `modes/pipeline.md`
- fill application answers -> `modes/apply.md`
- tracker and statuses -> `modes/tracker.md`
- outreach -> `modes/outreach.md`
- company research -> `modes/deep.md`
- course or cert evaluation -> `modes/training.md`
- portfolio project evaluation -> `modes/project.md`
- batch processing -> `modes/batch.md`

## Operating Rules

### CV Source Of Truth

- `cv.md` is the canonical CV
- `article-digest.md` contains deeper proof points
- never invent experience, metrics, employers, or skills

### Ethical Use

- never submit an application without the user reviewing it first
- discourage low-fit applications, especially below `4.0/5`
- optimize for quality, not volume
- stop before the final Submit/Apply action unless the user explicitly overrides that checkpoint

### Offer Verification

Prefer a rendered page when available. If the current runtime does not have browser automation, use the best available fallback:

1. local JD text
2. ATS JSON/API endpoint
3. direct HTML fetch

If the role cannot be verified through a rendered page, mark the report header:

```markdown
**Verification:** unconfirmed
```

### Pipeline Integrity

Follow these rules every time:

1. Do not add tracker rows directly to `data/applications.md` for new evaluations. Write a TSV into `batch/tracker-additions/` and merge it with `node merge-tracker.mjs`.
2. Existing tracker rows may be updated for status or notes.
3. Reports must include `**URL:**`.
4. Status values must be canonical according to `templates/states.yml`.
5. Run `node verify-pipeline.mjs` after batch operations or large tracker changes.
6. Use `node normalize-statuses.mjs` and `node dedup-tracker.mjs` when cleanup is needed.

## Batch Mode

The Codex-native batch path is:

```bash
batch/batch-runner.sh --agent codex
```

The runner delegates each offer to a non-interactive `codex exec` worker using `batch/batch-prompt.md`.

Batch workers should:

- read local source files first
- write reports, PDFs, and tracker TSVs directly in the repo
- end with a machine-readable JSON result on the last line of the final message

If the user wants recurring automation, prefer shell automation such as `cron`, `launchd`, or a scheduled CI job that invokes the scanner or batch runner.

## Personalization

Career-Ops is designed to be reshaped by the agent. When the user asks to:

- retarget archetypes
- change scoring emphasis
- add companies or search terms
- adapt geography
- update the CV template
- revise negotiation scripts

make the edits directly in the appropriate repo files while preserving the data contract.
