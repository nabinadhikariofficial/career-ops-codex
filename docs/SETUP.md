# Setup Guide

## Prerequisites

- [Codex CLI](https://developers.openai.com/codex) installed and configured
- Node.js 18+ (for utility scripts and JSON-driven resume generation)
- `tectonic` (for LaTeX PDF generation from `main.tex`)
- (Optional) Go 1.21+ (for the dashboard TUI)

## Quick Start (5 steps)

### 1. Clone and install

```bash
git clone https://github.com/santifer/career-ops.git
cd career-ops
brew install tectonic
```

### 2. Configure your profile

```bash
cp config/profile.examples.yml config/profile.yml
```

Edit `config/profile.yml` with your personal details: name, email, target roles, narrative, proof points.

### 3. Add your CV

Create `cv.md` in the project root with your full CV in markdown format. This is the source of truth for all evaluations and PDFs.

(Optional) Create `article-digest.md` with proof points from your portfolio projects/articles.

### 4. Configure portals

```bash
cp templates/portals.example.yml portals.yml
```

Edit `portals.yml`:
- Update `title_filter.positive` with keywords matching your target roles
- Add companies you want to track in `tracked_companies`
- Customize `search_queries` for your preferred job boards

### 5. Start using

Open Codex in this directory:

```bash
codex
```

Then paste a job offer URL or description. Career-ops will automatically evaluate it, generate a report, create a tailored PDF, and track it.

Codex reads repo instructions from `AGENTS.md`, so keep the session rooted in this directory.

## Available Commands

| Action | How |
|--------|-----|
| Evaluate an offer | Paste a URL or JD text |
| Search for offers | Ask Codex to "scan portals" |
| Process pending URLs | Ask Codex to "process `data/pipeline.md`" |
| Generate a PDF | Ask Codex to "generate a tailored PDF for this JD" |
| Batch evaluate | Run `batch/batch-runner.sh --agent codex` |
| Check tracker status | Ask Codex to "summarize the tracker" |
| Fill application form | Ask Codex to "help me fill this application form" |

## Verify Setup

```bash
node cv-sync-check.mjs      # Check configuration
node verify-pipeline.mjs     # Check pipeline integrity
./build-resume.sh main.tex output/main.pdf   # Verify LaTeX resume build
```

## Build Dashboard (Optional)

```bash
cd dashboard
go build -o career-dashboard .
./career-dashboard            # Opens TUI pipeline viewer
```
