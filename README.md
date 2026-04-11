# The Last Library

### Everything humanity needs to know. In one repo.

An indestructible, offline-first archive of essential human knowledge designed to survive the end of the internet. No servers. No dependencies. No JavaScript. Just knowledge — compressed, curated, and ready for whatever comes next.

Fits on a USB drive. Works in any browser. Printable. Translatable. Open source. Forever.

---

## Why This Exists

Every year, humanity generates more data than all previous years combined. And yet — if the lights went out tomorrow, most of that knowledge would vanish. It lives on servers we don't control, behind paywalls we can't afford, in formats that require software that requires electricity that requires infrastructure that requires civilization.

The Last Library is a bet against that fragility. It's the knowledge you'd want if you had to start over — organized, illustrated, written in plain language, and designed to survive.

Not a Wikipedia dump. Not an academic archive. A **survival-grade knowledge base** built for humans, not algorithms.

---

## How It Works

### The Tiers

Knowledge is organized into five survival tiers, from "you need this right now" to "rebuild everything":

| Tier | Name | Purpose |
|------|------|---------|
| 1 | **Immediate Survival** | Stay alive for the next 72 hours |
| 2 | **Sustained Living** | Survive indefinitely — food, water, shelter, health |
| 3 | **Rebuilding** | Restart infrastructure — engineering, energy, manufacturing |
| 4 | **Civilization** | Restore society — governance, education, science, medicine |
| 5 | **Legacy** | Preserve what makes us human — art, philosophy, history, music |

### The Format

Every entry follows the same structure:

```
---
title: Water Purification
tier: 1
category: survival/water
difficulty: beginner
requires: []
time_to_learn: 30 minutes
---

[Plain language content with SVG diagrams]
```

- **Markdown source files** — readable raw, renderable everywhere
- **SVG illustrations** — scalable, printable, no external dependencies
- **No jargon** — written so a 14-year-old can understand it
- **No dependencies** — every page is self-contained
- **Cross-referenced** — entries link to prerequisites and next steps

### Build Your Own Library

```bash
# Install the CLI
npm install -g last-library

# Build the full archive as a static site
last-library build --output ./my-library

# Build only Tier 1 & 2 (survival essentials)
last-library build --tiers 1,2 --output ./survival-kit

# Build a printable PDF
last-library build --format pdf --output ./print

# Build in Spanish
last-library build --lang es --output ./biblioteca

# Build a minimal archive (under 50MB)
last-library build --minimal --output ./usb-drive
```

### Deploy Anywhere

The output is a static site. No server needed. Open `index.html` in any browser.

```bash
# Or serve it locally
npx serve ./my-library

# Or deploy to the internet
netlify deploy --dir ./my-library
vercel ./my-library
```

---

## What's Inside

### Tier 1 — Immediate Survival
- First aid & trauma care
- Water finding & purification
- Fire starting (6 methods)
- Emergency shelter construction
- Edible & poisonous plant identification
- Navigation without technology
- Signaling & rescue
- Weather prediction from nature

### Tier 2 — Sustained Living
- Agriculture fundamentals
- Seed saving & crop rotation
- Animal husbandry basics
- Food preservation (smoking, salting, canning, drying)
- Water well drilling & filtration systems
- Natural medicine & herbalism
- Sanitation & waste management
- Textile production (spinning, weaving, sewing)

### Tier 3 — Rebuilding
- Basic electricity & generators
- Metalworking & blacksmithing
- Woodworking & construction
- Radio communication
- Simple machines & mechanical advantage
- Clay, brick & cement production
- Glass making
- Paper & ink production
- Basic chemistry

### Tier 4 — Civilization
- Mathematics (arithmetic through calculus)
- Physics fundamentals
- Biology & human anatomy
- Medicine & surgery basics
- Governance models & law
- Education systems
- Economics & trade
- Map making & surveying
- Astronomy & timekeeping

### Tier 5 — Legacy
- Philosophy (major traditions)
- World history (compressed timeline)
- Literature (essential works, summarized)
- Music theory & instrument construction
- Visual art techniques
- Architecture principles
- Logic & critical thinking
- Ethics & moral philosophy
- Languages (preservation guides)

---

## Design Principles

1. **Offline first.** If it needs the internet, it failed.
2. **No dependencies.** If it needs npm install, it failed.
3. **Plain language.** If a teenager can't understand it, rewrite it.
4. **Illustrated.** If it can be shown, don't just tell.
5. **Printable.** If the screen breaks, the paper survives.
6. **Compressed.** Maximum knowledge per byte.
7. **Modular.** Take what you need, leave the rest.
8. **Peer-reviewed.** Every entry is verified by someone who knows.
9. **Multilingual.** Knowledge doesn't speak one language.
10. **Forever.** No formats that expire. No tools that sunset.

---

## Contributing

This is a living project. We need:

- **Writers** — Can you explain complex topics simply? Pick an entry and write it.
- **Illustrators** — Can you create clear SVG diagrams? Every entry needs them.
- **Translators** — Can you translate entries into other languages?
- **Experts** — Can you peer-review entries for accuracy?
- **Survivalists** — Can you field-test instructions and report back?

### How to Contribute

1. Fork this repo
2. Pick an entry from [the roadmap](./ROADMAP.md) or propose a new one
3. Write it following the [style guide](./STYLE_GUIDE.md)
4. Submit a PR with sources cited
5. A reviewer will verify accuracy and clarity

See [CONTRIBUTING.md](./CONTRIBUTING.md) for full guidelines.

---

## Project Structure

```
the-last-library/
├── README.md
├── CONTRIBUTING.md
├── STYLE_GUIDE.md
├── ROADMAP.md
├── LICENSE
├── cli/                    # Build tool CLI
│   ├── package.json
│   ├── bin/
│   │   └── last-library.js
│   └── src/
│       ├── build.js        # Static site generator
│       ├── pdf.js           # PDF export
│       └── translate.js     # Translation pipeline
├── library/                # The knowledge base
│   ├── tier-1/
│   │   ├── first-aid.md
│   │   ├── water-purification.md
│   │   ├── fire-starting.md
│   │   ├── shelter.md
│   │   ├── edible-plants.md
│   │   ├── navigation.md
│   │   ├── signaling.md
│   │   └── weather.md
│   ├── tier-2/
│   ├── tier-3/
│   ├── tier-4/
│   └── tier-5/
├── illustrations/          # SVG diagrams
├── templates/              # HTML templates for static site
│   ├── base.html
│   ├── entry.html
│   ├── index.html
│   └── tier.html
├── translations/           # i18n files
│   ├── es/
│   ├── fr/
│   ├── zh/
│   └── ar/
└── dist/                   # Built output (gitignored)
```

---

## The Numbers

| Metric | Target |
|--------|--------|
| Full archive size | < 500 MB |
| Minimal archive size | < 50 MB |
| Tier 1 only | < 5 MB |
| Entries | 200+ |
| Languages | 10+ |
| Load time (offline) | < 1 second |
| Dependencies | 0 (output) |

---

## FAQ

**Is this a prepper thing?**
It's a knowledge preservation thing. Preppers will love it. So will teachers, researchers, aid workers, and anyone who's ever been somewhere without internet.

**Why not just download Wikipedia?**
Wikipedia is 22 GB compressed, requires a special reader, is written for academics, has no illustrations optimized for print, and can't be selectively built. The Last Library is curated, illustrated, and purpose-built.

**Can I put this on a USB drive and hand it to someone?**
That's literally the point.

**What license is this?**
CC BY-SA 4.0. Use it, share it, translate it, print it, teach with it. Just keep it open.

**How do I contribute?**
See [CONTRIBUTING.md](./CONTRIBUTING.md). We need writers, illustrators, translators, and experts.

---

## License

This project is licensed under [Creative Commons Attribution-ShareAlike 4.0 International](./LICENSE).

Knowledge belongs to everyone.

---

<p align="center">
  <em>"The library is not a luxury but one of the necessities of life."</em><br>
  — Henry Ward Beecher
</p>

<p align="center">
  <strong>Start reading. Start contributing. Start preserving.</strong>
</p>
