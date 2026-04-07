# Mode: scan — Portal Scanner

Scan configured job portals, filter for relevant titles, and add new openings to the pipeline.

## Recommended Execution

If the runtime supports background work or parallelism, use it. Otherwise run directly in the current session.

## Configuration

Read `portals.yml`:

- `search_queries`
- `tracked_companies`
- `title_filter`

## Discovery Strategy

### Level 1 — Direct Careers Pages

For every tracked company with a `careers_url`:

- load the page
- extract all visible job titles and URLs
- handle pagination when needed

### Level 2 — Greenhouse API

For companies with a Greenhouse API endpoint, fetch the structured jobs feed.

### Level 3 — Search Queries

Run the enabled `search_queries` to discover broader openings and new companies.

## Workflow

1. Read `portals.yml`.
2. Read `data/scan-history.tsv`.
3. Read dedup sources:
   - `data/applications.md`
   - `data/pipeline.md`
4. Collect candidates from direct pages, APIs, and search.
5. Filter by title:
   - at least one positive keyword
   - no negative keywords
   - seniority boost affects priority, not eligibility
6. Deduplicate against scan history, tracker, and pipeline.
7. For each new opening:
   - append it to `data/pipeline.md`
   - record it in `data/scan-history.tsv`
8. Record skipped-title and duplicate items in scan history as well.

## Output Summary

Report:

- number of queries run
- total roles found
- relevant roles
- duplicates
- new roles added to the pipeline

Then recommend processing `data/pipeline.md`.

All user-facing output must be in English.
