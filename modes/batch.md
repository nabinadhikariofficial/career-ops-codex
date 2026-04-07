# Mode: batch — Batch Processing

Two usage paths:

- interactive conductor workflow
- standalone script for already-collected URLs

## Architecture

```text
Interactive session
  -> collect URLs and JDs
  -> launch isolated workers
  -> each worker writes report + PDF + tracker TSV
  -> merge tracker additions
```

Workers default to `codex exec`. `claude -p` is optional legacy compatibility.

## Files

```text
batch/
  batch-input.tsv
  batch-state.tsv
  batch-runner.sh
  batch-prompt.md
  logs/
  tracker-additions/
```

## Interactive Conductor Workflow

1. Read `batch/batch-state.tsv`.
2. Navigate the portal and capture the next JD.
3. Save the JD to `/tmp/batch-jd-{id}.txt`.
4. Calculate the next report number.
5. Launch a worker.
6. Update `batch-state.tsv`.
7. Continue to the next posting.
8. Merge tracker additions at the end.

## Standalone Script

```bash
batch/batch-runner.sh [OPTIONS]
```

Options:

- `--dry-run`
- `--retry-failed`
- `--start-from N`
- `--parallel N`
- `--max-retries N`
- `--agent auto|codex|claude`

## Worker Responsibilities

Each worker must:

1. read the JD
2. run the full A-F evaluation
3. write the report
4. generate the PDF when possible
5. write a tracker TSV line
6. emit a machine-readable JSON result

## Error Handling

- inaccessible URL -> fail that item, continue
- JD behind login -> fail that item, continue
- worker crash -> mark failed, retry if configured
- PDF failure -> keep the report and tracker info

All worker-facing and user-facing content should be English.
