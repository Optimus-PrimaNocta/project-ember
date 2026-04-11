# Contributing to The Last Library

Thank you for helping preserve human knowledge. This guide will help you contribute effectively.

## Ways to Contribute

### Writing Entries
1. Check the [ROADMAP.md](./ROADMAP.md) for unclaimed entries
2. Comment on the corresponding issue to claim it
3. Write the entry following the [Style Guide](./STYLE_GUIDE.md)
4. Submit a PR with sources cited

### Illustrating
- Every entry needs clear SVG diagrams
- Diagrams must be black-and-white friendly (printable)
- Use simple lines and labels — no decorative elements
- Place SVGs in `/illustrations/{tier}/{entry-name}/`

### Translating
- Translations live in `/translations/{language-code}/`
- Mirror the same directory structure as `/library/`
- Use ISO 639-1 language codes (es, fr, zh, ar, etc.)
- Translate content, not markup

### Reviewing
- Every entry needs at least one expert review
- Reviews check for: accuracy, clarity, completeness, printability
- Add a `reviewed_by` field to the frontmatter when approved

## Entry Format

Every entry is a Markdown file with YAML frontmatter:

```markdown
---
title: Entry Title
tier: 1-5
category: category/subcategory
difficulty: beginner | intermediate | advanced
requires: [list of prerequisite entries]
time_to_learn: estimated time
reviewed_by: []
sources: []
---

## Overview

One paragraph explaining what this is and why it matters.

## What You Need

- List of materials or prerequisites

## Step by Step

Clear, numbered instructions with illustrations.

## Common Mistakes

What to avoid and why.

## Quick Reference

A condensed version for people who already learned this once.
```

## Quality Standards

1. **A 14-year-old must be able to understand it.** No jargon without explanation.
2. **Every claim must have a source.** List sources in the frontmatter.
3. **Illustrations are required**, not optional. If a step can be shown, show it.
4. **Test your instructions.** If you describe how to do something, verify it works.
5. **Keep it concise.** Respect the reader's time and storage space.

## Pull Request Process

1. Fork and create a branch: `entry/water-purification`
2. Write your entry following the style guide
3. Run `npm run lint` from the CLI directory to check formatting
4. Submit a PR with:
   - The entry file(s)
   - Any illustrations
   - Sources cited in frontmatter
5. A maintainer will review for accuracy and clarity
6. Once approved, it gets merged and built into the next release

## Code of Conduct

- Be respectful and constructive
- Prioritize accuracy over speed
- Credit sources and collaborators
- Remember: this knowledge could save lives — treat it with care
