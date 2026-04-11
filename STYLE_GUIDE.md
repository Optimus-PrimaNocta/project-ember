# Style Guide

How to write entries for The Last Library.

## Voice & Tone

- **Direct.** Say what needs to be said. No filler.
- **Calm.** The reader might be stressed. Write like a steady hand.
- **Practical.** Theory is fine. Application is better. Both together is best.
- **Respectful.** Don't talk down. Don't assume ignorance. Explain without condescending.

## Language Rules

1. **Use simple words.** "Use" not "utilize." "Start" not "commence." "Help" not "facilitate."
2. **Short sentences.** If a sentence has more than 25 words, split it.
3. **Active voice.** "Boil the water" not "The water should be boiled."
4. **No acronyms without explanation.** Define on first use, then abbreviate.
5. **Metric and imperial.** Include both measurements. Metric first.
6. **No cultural assumptions.** Write for a global audience.

## Structure

Every entry follows this skeleton:

```
## Overview          — What is this? Why does it matter? (2-3 sentences)
## What You Need     — Materials, tools, prerequisites
## Step by Step      — Numbered, illustrated instructions
## Common Mistakes   — What goes wrong and how to avoid it
## Quick Reference   — Cheat sheet for people who already know this
```

You can add sections, but never remove these five.

## Illustrations

- **Format:** SVG only. No raster images.
- **Colors:** Black and white. Must be printable on a monochrome printer.
- **Labels:** Use clear, short labels. Arrow lines, not paragraphs.
- **Size:** Viewbox should be reasonable (e.g., 800x600). No giant canvases.
- **Accessibility:** Include `<title>` and `<desc>` tags in every SVG.

## Frontmatter

Required fields:

```yaml
title: string           # Entry title
tier: number            # 1-5
category: string        # e.g., "survival/water"
difficulty: string      # beginner, intermediate, advanced
requires: string[]      # Prerequisite entry filenames (without .md)
time_to_learn: string   # e.g., "30 minutes", "2 hours"
reviewed_by: string[]   # GitHub usernames of reviewers
sources: string[]       # URLs or book references
```

## File Naming

- Lowercase, hyphenated: `water-purification.md`
- Match the title closely
- No numbers, no dates, no prefixes

## Linking Between Entries

Use relative links:

```markdown
Before attempting this, read [Fire Starting](../tier-1/fire-starting.md).
```

## Measurements

Always include both systems:

```
Boil water for at least 1 minute at sea level,
or 3 minutes above 2,000 m (6,500 ft).
```

## Sources

Cite at least one source per entry. Prefer:
1. Published textbooks
2. Government/military field manuals
3. Peer-reviewed papers
4. Established organizations (Red Cross, WHO, etc.)

Avoid: blog posts, social media, unverified personal accounts.
