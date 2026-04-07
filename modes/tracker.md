# Mode: tracker — Application Tracker

Read and summarize `data/applications.md`.

Expected tracker format:

```markdown
| # | Date | Company | Role | Score | Status | PDF | Report |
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

If the user asks to update a status, edit the matching row.

Also report:

- total applications
- count by status
- average score
- percent with PDF
- percent with report

All output should be in English.
