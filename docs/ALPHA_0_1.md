# Alpha 0.1 — reader implementation

The development build is a working portable reader, not an approved survival reference.

## Entry contract

Markdown remains canonical, with YAML metadata. Original tier directories remain for compatibility. New metadata:

```yaml
id: example-entry          # optional stable slug; defaults to filename
title: Example guide
tier: 1                    # inherited physical directory
department: Water          # one of 12 canonical departments
level: 1                   # integer 1–6
category: preparedness/example
difficulty: beginner
time_to_learn: 15 minutes
requires: []               # stable entry IDs
status: draft              # draft | quarantined | approved
risk: high                 # low | high | critical
revision: 1
reviewed_by: []            # named qualified reviewers after review
# reviewed_on: "2026-12-20" # actual review date, quoted ISO date
sources:
  - "Verifiable source citation"
summary: Short catalog description.
```

Keep inherited metadata during migration. New entries should explicitly specify department, level, status and risk; no safety-sensitive instructions may be marked low-risk merely to bypass the gate. Approval requires a real qualified reviewer, date, revision and source evidence. The code validates presence, not the truth of a review; maintainers must verify records manually.

Development mode lists all records and renders the body only for approved entries and low-risk drafts. Release mode emits only approved entries. A quarantine records an editorial blocker. Neither mode embeds withheld instructions in the search index or generated article pages.

## Build and operation

The static HTML uses local assets and relative paths. Browser search filters title, department, difficulty, description and readable guide text. All catalog cards and available guide bodies remain accessible without scripts. Source references are external links, not cached source documents. The original templates are retained for upstream attribution but the new builder generates its own HTML.

Five calculators provide arithmetic estimates: daily energy demand, ideal runtime from usable stored energy, supply inventory duration, rectangular container volume and area coverage. They are not safety/design tools or intake recommendations. Recalculate after changing values; invalid input is rejected.

`npm test --prefix cli` checks metadata gates, generated href/src references, release filtering, repeat builds, unsupported flags and output directory protection. The existing prose linter still produces heuristic warnings; it is not a content-verification tool.

## Remaining work

- Editorial review of every safety-sensitive guide, including correction of the quarantined plant-identification article.
- Expand content to 25 sourced drafts; build diagrams and reviewed emergency index.
- Test more browsers, physical printing and assistive technology; improve automated accessibility coverage.
- Add package checksums and portable release workflow, and evaluate redirects from inherited HTML URLs.
