# Baseline audit and proposed architecture

Audit date: 2026-12-20. Baseline: upstream commit `3cc774c311e8f31b37ea7c5ea73b0a17714c29ac`. This is an initial technical assessment and safety triage, not expert approval of any guide.

## Inventory

- Six Tier 1 Markdown files (water purification, fire starting, emergency shelter, plant identification, navigation and weather).
- Node.js CLI with build and lint commands; dependencies and lockfile present.
- Four HTML templates; generated stylesheet with responsive, dark-mode and print rules.
- No Tier 2–5 entries, standalone illustrations, translations, automated tests, offline search, calculator implementation, or PDF generator in the baseline tree.

## Reproduction and findings

On Node 24.24.0 and npm 11.21.3, dependency installation with `npm ci --ignore-scripts --no-audit --no-fund` succeeded. Run from repository root:

| Check | Result |
|---|---|
| `node cli/bin/last-library.js build --output ./dist` | Pass: six entry pages, one tier index, one home page, one stylesheet. Four empty tiers skipped. |
| `node cli/bin/last-library.js lint --dir ./library` | Six files checked; zero errors, 17 warnings. The sentence heuristic flags tables and lists; it is not an accuracy check. |
| `npm run lint` from cli/ | False pass risk: calls module directly, which exports lint but does not invoke it. |
| HTML href/src traversal | 32 broken internal navigation references across eight HTML pages; fixed menu links point at missing tier indexes. |
| PDF/minimal options | Code inspection: accepted by CLI but not implemented in build. |
| Language option | Code inspection: switches directory, but no translations are present; language HTML is hardcoded. |
| Source metadata | All six entries contain source lists but empty reviewer arrays; references are often broad rather than claim-level. |

Other code inspection findings: Markdown links may retain .md targets instead of generated HTML targets. Stale files can remain in reused output directories. Template interpolation and Markdown HTML processing need escaping/sanitization rules for community-contributed content. No offline runtime network dependency appears in the current templates, but full browser-level offline verification has not been performed.

## Content safety triage

Treat all six guides as inherited drafts. These are review priorities (not a replacement for review by a qualified subject expert):

| Entry | Priority | Review focus |
|---|---|---|
| Edible plants | Critical / quarantine | Remove the unknown-plant edibility-test approach; require positive species identification and professional review of lookalikes, preparation, and geographic scope. |
| Water purification | Critical | Reconcile treatment claims and contamination limits with public health guidance; distinguish filtering from disinfection. |
| Fire starting | High | Review burn restrictions, wildfire prevention, extinguishing, site suitability, and carbon monoxide hazards. |
| Emergency shelter | High | Address collapse, flooding, ventilation, exposure and unsafe site selection; review snow shelter instructions. |
| Navigation | High | Validate latitude, hemisphere and seasonal limits; remove overconfident natural-indicator heuristics. |
| Weather | High | Validate forecast uncertainty and action thresholds; do not treat folk indicators as reliable warnings. |

Starting references for a later claim-by-claim review:

- [Poison Control: poisonous and non-poisonous plants](https://www.poison.org/articles/plant)
- [CDC: how to make water safe in an emergency](https://www.cdc.gov/water-emergency/about/index.html)
- [National Weather Service: lightning safety](https://www.weather.gov/safety/lightning-safety-overview)

No guide is approved by this audit. Before release, reviewed sources must support each material claim, foreseeable hazards must be explained, and the reviewer must be recorded. Never use a lint result as proof of scientific or medical accuracy.

## Architecture decision (proposed)

Retain the inherited Markdown + YAML content and static build approach. Do not make the reader dependent on a backend, AI service, or account. Improve the generator before building a distinct reader interface.

1. **Content layer** — human-readable Markdown, stable entry IDs, department and capability level, prerequisites, limitations, materials, citations, revision, risk and review status. Keep existing slugs or redirects.
2. **Build layer** — validate the schema, references, assets and review state, render static HTML, generate relative links and a local search index, and produce a release manifest. Separate development (drafts marked) and release (only approved entries) builds.
3. **Reader layer** — responsive accessible catalog, article pages, local search and emergency index. Basic browse/print must work without JavaScript; enhancements should use bundled scripts with no remote calls. Calculators must expose inputs, units, assumptions, limits and results.
4. **Distribution layer** — downloadable ZIP/USB of portable HTML and assets; later optional local server and print/PDF packages. No PWA service-worker-only offline strategy: file-based HTML should remain usable.
5. **Editorial workflow** — authors draft, technical editors check source coverage, qualified reviewers verify safety-sensitive claims, maintainers approve release; corrections have versioned records.

## First implementation milestone

Fix navigation, lint command and unsupported-option handling. Add deterministic smoke tests, draft warnings, and release filtering before building the search and new interface. Use a separate branch and review changes before merging. Preserve upstream attribution and license.
