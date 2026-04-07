# Customization Guide

## Profile (config/profile.yml)

This is the single source of truth for your identity. All modes read from here.

Key sections:
- **candidate**: Name, email, phone, location, LinkedIn, portfolio
- **target_roles**: Your North Star roles and archetypes
- **narrative**: Your headline, exit story, superpowers, proof points
- **compensation**: Target range, minimum, currency
- **location**: Country, timezone, visa status, on-site availability

## Target Roles (modes/_shared.md)

The archetype table in `_shared.md` determines how offers are scored and CVs are framed. Edit the table to match YOUR career targets:

```markdown
| Archetype | Thematic axes | What they buy |
|-----------|---------------|---------------|
| **Your Role 1** | key skills | what they need |
| **Your Role 2** | key skills | what they need |
```

Also update the "Adaptive Framing" table to map YOUR specific projects to each archetype.

## Portals (portals.yml)

Copy from `templates/portals.example.yml` and customize:

1. **title_filter.positive**: Keywords matching your target roles
2. **title_filter.negative**: Tech stacks or domains to exclude
3. **search_queries**: WebSearch queries for job boards (Ashby, Greenhouse, Lever)
4. **tracked_companies**: Companies to check directly

## CV Template (`main.tex`)

The resume PDF now uses a LaTeX source of truth:
- **Layout**: `main.tex`
- **Structured content**: `resume-data/default.json`
- **Build path**: `build-resume.sh`

Use `main.tex` when you want to change spacing, typography, section rules, or overall layout.
Use `resume-data/default.json` when you want to change content while preserving the exact format.

## Negotiation Scripts (modes/_shared.md)

The negotiation section provides frameworks for salary discussions. Replace the example scripts with your own:
- Target ranges
- Geographic arbitrage strategy
- Pushback responses

## Codex Integration (Optional)

Career-ops is prompt-driven. The Codex-native integration point is the repo-level `AGENTS.md` file plus any shell automation you add around `codex` or `batch/batch-runner.sh`.

Useful patterns:

- shell aliases that open Codex in this repo
- scheduled scans via `cron` or `launchd`
- CI jobs that run `batch/batch-runner.sh --agent codex`
- local wrapper scripts that prefill common prompts

If you want lifecycle hooks or deeper CLI automation, use Codex’s own configuration and keep those settings outside the repo.

## States (templates/states.yml)

The canonical states rarely need changing. If you add new states, update:
1. `templates/states.yml`
2. `normalize-statuses.mjs` (alias mappings)
3. `modes/_shared.md` (any references)
