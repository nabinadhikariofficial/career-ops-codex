# Mode: evaluate — Full A-F Evaluation

When the candidate pastes a single job posting, always deliver the full six-block evaluation.

## Step 0 — Archetype Detection

Classify the role into one of the six archetypes from `_shared.md`. If it is hybrid, name the two closest fits.

This determines:

- which proof points to emphasize in block B
- how to frame the summary in block E
- which STAR stories to prioritize in block F

## Block A — Role Summary

Include a table with:

- detected archetype
- domain
- function
- seniority
- remote/hybrid/on-site status
- team size if stated
- one-sentence TL;DR

## Block B — CV Match

Read `cv.md` and map each important JD requirement to exact evidence from the CV.

Adapt the emphasis to the archetype:

- Forward Deployed -> rapid delivery and client-facing execution
- Solutions Architect -> system design and integrations
- Technical AI PM -> product discovery, prioritization, metrics
- LLMOps -> evaluations, observability, pipelines, reliability
- Agentic -> orchestration, HITL, failure handling
- Transformation -> adoption, enablement, organizational change

Include a **gaps** section for every meaningful gap:

1. hard blocker or nice-to-have
2. adjacent evidence the candidate can use
3. portfolio or project coverage, if any
4. concrete mitigation plan

## Block C — Level And Strategy

Cover:

1. JD level vs the candidate's natural level
2. how to sell seniority honestly
3. how to handle a down-level conversation if it happens

## Block D — Comp And Demand

Use current public sources to estimate:

- compensation range
- company compensation reputation
- demand and market context for the role

If the data is weak, say so explicitly instead of inventing numbers.

## Block E — Personalization Plan

Provide:

- top 5 CV changes
- top 5 LinkedIn changes

Use a table:

| # | Section | Current state | Proposed change | Why |
|---|---------|---------------|-----------------|-----|

## Block F — Interview Plan

Map 6-10 STAR+Reflection stories to the role requirements:

| # | JD Requirement | Story | Situation | Task | Action | Result | Reflection |
|---|----------------|-------|-----------|------|--------|--------|------------|

Also include:

- one recommended case study to present
- likely red-flag questions and how to answer them

If `interview-prep/story-bank.md` exists, reuse and extend it.

## Post-Evaluation

### 1. Save The Report

Write the report to:

```markdown
# Evaluation: {Company} — {Role}

**Date:** {YYYY-MM-DD}
**Archetype:** {detected}
**Score:** {X/5}
**URL:** {original posting URL}
**PDF:** {path or pending}

---

## A) Role Summary
## B) CV Match
## C) Level And Strategy
## D) Comp And Demand
## E) Personalization Plan
## F) Interview Plan
## G) Draft Application Answers

---

## Extracted Keywords
```

Only include section G when it exists.

### 2. Register In The Tracker

Always register the evaluation through the TSV merge flow with:

- score
- status `Evaluated`
- PDF flag
- report link
- one-line notes

All output must be in English.
