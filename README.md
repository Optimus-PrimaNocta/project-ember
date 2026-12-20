# Project Ember

**Practical knowledge for preparedness, self-reliance, and rebuilding.**

Project Ember (working title) is an offline-first knowledge library. Its goal is to help people learn essential skills, understand the science behind them, and access reliable references when connectivity and infrastructure are limited.

## Status: Alpha 0.2 development preview

The static reader now includes a 12-department catalog, six capability levels, local search and filters, five planning calculators and a printable guide reader. It includes 26 catalog records, of which 16 low-risk drafts are readable for editorial demonstration. Ten safety-sensitive drafts remain withheld, including all six inherited guides. Four learning paths connect entries across departments. No guide has been approved for release. Do not use this edition as an emergency reference.

See the [baseline audit](docs/BASELINE_AUDIT.md), [Alpha 0.2 content notes](docs/ALPHA_0_2.md) and [roadmap](ROADMAP.md).

## Design principles

- Offline-first: core reading, navigation and search work without a network or account.
- Durable: plain Markdown source; portable HTML output; printable guides.
- Evidence-led: traceable sources, explicit limitations, review status, and corrections.
- Accessible: clear language, accessible illustrations, readable layouts, and useful text alternatives.
- Modular: content, build tooling, interface, and release packaging are independent layers.
- Practical: begin with essential skills and progress toward self-reliance and engineering.

## Proposed knowledge model

Departments: Fire & Heat; Water; Food; Agriculture; Shelter; Medicine & Sanitation; Energy & Electricity; Engineering; Materials & Manufacturing; Communications & Navigation; Chemistry & Science; Community & Reconstruction.

Capability levels: Survive, Stabilize, Sustain, Engineer, Manufacture, Rebuild.

These are the proposed Project Ember categories and progression levels; the inherited Tier 1–5 files retain their original metadata until migration.

## Developer quick start

Requires Node.js 22+ and npm to build (baseline tested on Node 24). The generated HTML itself needs neither Node nor a server.

Run from the repository root:

```sh
npm ci --prefix cli
npm test --prefix cli
npm run lint --prefix cli
node cli/bin/last-library.js build --output ./dist --mode development
```

Open `dist/index.html` directly in a browser. Keep the output directory together when copying to USB. The developer build lists drafts but withholds safety-sensitive and quarantined instructions. A reviewed-only build excludes all drafts:

```sh
node cli/bin/last-library.js build --output ./release --mode release
```

Use a new output directory or a previous Project Ember build folder. Only English HTML is supported; PDF, translations and minimal mode fail explicitly. The preexisting CLI name is retained for compatibility. The current release build contains no approved instructional guides.

## Repository layout

- `library/` — Markdown source entries with YAML metadata.
- `cli/` — Node.js build tooling and entry linter.
- `templates/` — static HTML templates.
- `docs/` — architecture, audit and future standards.
- `dist/` — generated site (not committed).

The portable HTML reader is built from the catalog and local CSS/JS under `cli/assets/`; the original templates remain as upstream historical source and are not used by this reader. Future work includes qualified reviews, technical illustrations, region-specific references and release packaging.

## Attribution and license

Forked and adapted from [The Last Library](https://github.com/decaylab/the-last-library) by DecayLab and its contributors, upstream commit `3cc774c311e8f31b37ea7c5ea73b0a17714c29ac`. Project Ember's initial changes are the name, project direction, roadmap, and baseline audit. The inherited source, guides and license are retained; their original history remains in Git.

This repository retains the upstream [CC BY-SA 4.0 license](LICENSE). See the [license terms](https://creativecommons.org/licenses/by-sa/4.0/) for attribution and share-alike obligations. Project Ember is a working name, not a trademark-cleared brand.
