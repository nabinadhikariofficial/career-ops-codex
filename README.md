# Career-Ops

> AI-powered job search automation for Codex CLI. Evaluate roles, generate tailored CV PDFs, scan portals, draft applications, and track the full pipeline in one workspace.

![Codex CLI](https://img.shields.io/badge/Codex_CLI-0A0A0A?style=flat&logo=openai&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat&logo=node.js&logoColor=white)
![Go](https://img.shields.io/badge/Go-00ADD8?style=flat&logo=go&logoColor=white)
![LaTeX](https://img.shields.io/badge/LaTeX-008080?style=flat&logo=latex&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)

---

<p align="center">
  <img src="docs/demo.gif" alt="Career-Ops Demo" width="800">
</p>

## What It Does

Career-Ops turns Codex into a job-search command center:

- evaluate jobs with a structured A-F framework
- generate tailored ATS-friendly CV PDFs
- scan job portals and build a pipeline
- batch-process multiple openings with `codex exec`
- draft application answers and outreach
- track every role in a single source of truth

This is a quality filter, not a spray-and-pray system. The default posture is to help the user focus on the small set of roles that are genuinely worth applying to.

## Features

| Feature | Description |
|---------|-------------|
| Auto-pipeline | Paste a JD or URL and run evaluation + PDF + tracker flow |
| A-F evaluation | Role summary, CV match, level strategy, comp, personalization, interview prep |
| ATS PDF generation | Tailored PDF built from your real CV |
| Portal scanner | Search configured boards and company career pages |
| Batch processing | Parallel role processing with `codex exec` workers |
| Application assistant | Draft answers for live forms |
| Tracker | Central application tracker with integrity checks |
| Dashboard | Go TUI to browse and update the pipeline |

## Quick Start

```bash
git clone https://github.com/santifer/career-ops.git
cd career-ops
brew install tectonic

cp config/profile.examples.yml config/profile.yml
cp templates/portals.example.yml portals.yml

# Add cv.md in the repo root
codex
```

Then ask Codex to adapt the workspace to you:

- "update my profile from this CV"
- "retarget the archetypes to AI engineer and research engineer roles"
- "add these companies to portals.yml"
- "scan for current AI engineer roles"

## Usage

Career-Ops is prompt-driven inside Codex. Typical requests:

```text
Paste a JD or URL                  -> run the full auto-pipeline
scan portals                       -> find and queue new roles
process data/pipeline.md           -> evaluate pending roles
generate a tailored PDF            -> build a role-specific CV
help me fill this application      -> draft form answers
summarize the tracker              -> show current funnel state
draft outreach for this company    -> create LinkedIn outreach
run the batch pipeline             -> process many roles in parallel
```

## Resume Build Paths

The repo now supports two LaTeX-based resume flows that preserve the exact visual format from `main.tex`:

- `main.tex` -> direct source-of-truth LaTeX resume
- `resume-data/default.json` -> data-driven resume content rendered into the same LaTeX structure

Commands:

```bash
./build-resume.sh main.tex output/main.pdf
./build-resume.sh resume-data/default.json output/main-from-json.pdf
npm run pdf
npm run pdf:data
npm run resume:sync
```

## Workflow

```text
Job URL or JD
  -> archetype detection
  -> A-F evaluation
  -> report
  -> tailored PDF
  -> tracker entry
```

## Project Structure

```text
career-ops/
├── AGENTS.md
├── CLAUDE.md
├── cv.md
├── article-digest.md
├── config/
│   └── profile.examples.yml
├── modes/
├── batch/
├── dashboard/
├── data/
├── reports/
├── output/
├── templates/
├── resume-data/
└── docs/
```

## Tech Stack

- Agent: Codex CLI with `AGENTS.md`
- PDF: LaTeX (`main.tex`) compiled with Tectonic
- Scanner: career pages, ATS endpoints, public web search
- Dashboard: Go + Bubble Tea + Lipgloss
- Data: Markdown, YAML, TSV

## English-Only

This repo is configured to operate in English only. All prompts, reports, tracker statuses, PDFs, and generated application material should be in English.

## Attribution And Customization

This repository is adapted from the original open-source project [`santifer/career-ops`](https://github.com/santifer/career-ops) by Santiago Fernández de Valderrama.

This version includes custom changes by Nabin Adhikari, including:

- migration of the agent workflow from Claude-oriented repo instructions to a Codex-native setup with `AGENTS.md`
- English-only runtime prompts and generated outputs
- Codex-compatible batch processing via `codex exec`
- tracker and status normalization updates aligned to English canonical states
- removal of German-mode support from the local customized version
- local personalization for CV, profile, article digest, and job-search pipeline data

## Documentation

- [docs/SETUP.md](docs/SETUP.md)
- [docs/CUSTOMIZATION.md](docs/CUSTOMIZATION.md)
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

## License

MIT
