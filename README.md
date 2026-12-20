# Project Ember

**Practical knowledge for preparedness, self-reliance, and rebuilding.**

Project Ember (working title) is an offline-first knowledge library. Its goal is to help people learn essential skills, understand the science behind them, and access reliable references when connectivity and infrastructure are limited.

## Status: development / not a field-ready release

The current repository is an early fork of The Last Library. It contains six inherited, unreviewed draft guides and a working HTML build tool. Do not rely on the inherited guides for emergency, medical, food safety, electrical, or other safety-critical decisions. A successful software build is not evidence of instructional accuracy.

See the [baseline audit](docs/BASELINE_AUDIT.md) and [roadmap](ROADMAP.md).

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
node cli/bin/last-library.js lint --dir ./library
node cli/bin/last-library.js build --output ./dist
```

Open `dist/index.html` locally to inspect the development output. The baseline build currently includes unreviewed drafts and known navigation defects, not a production library. The preexisting CLI name is retained for compatibility. The generated output does not implement all advertised CLI options; see the audit.

## Repository layout

- `library/` — Markdown source entries with YAML metadata.
- `cli/` — Node.js build tooling and entry linter.
- `templates/` — static HTML templates.
- `docs/` — architecture, audit and future standards.
- `dist/` — generated site (not committed).

Future work includes a local search index, improved interface, calculators, development/release build separation, illustrations, and standalone export bundles.

## Attribution and license

Forked and adapted from [The Last Library](https://github.com/decaylab/the-last-library) by DecayLab and its contributors, upstream commit `3cc774c311e8f31b37ea7c5ea73b0a17714c29ac`. Project Ember's initial changes are the name, project direction, roadmap, and baseline audit. The inherited source, guides and license are retained; their original history remains in Git.

This repository retains the upstream [CC BY-SA 4.0 license](LICENSE). See the [license terms](https://creativecommons.org/licenses/by-sa/4.0/) for attribution and share-alike obligations. Project Ember is a working name, not a trademark-cleared brand.
