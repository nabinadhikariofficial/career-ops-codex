# Mode: pipeline — URL Inbox

Process the pending job URLs stored in `data/pipeline.md`.

## Workflow

1. Read `data/pipeline.md`.
2. Find unchecked items in `## Pending`.
3. For each pending URL:
   - calculate the next report number
   - extract the JD
   - mark inaccessible URLs with `[!]`
   - run the full auto-pipeline
   - move the item to `## Processed`
4. If there are several pending URLs, use parallel work when supported.
5. Show a summary table at the end.

## Pipeline Format

```markdown
## Pending
- [ ] https://jobs.example.com/posting/123 | Company | Role

## Processed
- [x] #143 | https://jobs.example.com/posting/789 | Company | Role | 4.2/5 | PDF ✅
```

## JD Extraction

Priority:

1. rendered page
2. direct fetch
3. search fallback

Special cases:

- LinkedIn may require login
- PDF URLs should be read directly
- `local:` items should read the local file

## Source Sync

Before processing:

```bash
node cv-sync-check.mjs
```

Warn the user if the setup is out of sync.

All summaries and notes must be in English.
