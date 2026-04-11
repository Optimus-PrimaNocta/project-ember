import fs from 'fs/promises';
import path from 'path';
import { marked } from 'marked';
import matter from 'gray-matter';
import chalk from 'chalk';

const ROOT = path.resolve(import.meta.dirname, '..', '..');

export async function build({ output, tiers, format, lang, minimal }) {
  console.log(chalk.bold('\n  The Last Library — Builder\n'));
  console.log(chalk.dim(`  Tiers:    ${tiers.join(', ')}`));
  console.log(chalk.dim(`  Format:   ${format}`));
  console.log(chalk.dim(`  Language: ${lang}`));
  console.log(chalk.dim(`  Output:   ${output}\n`));

  const outputDir = path.resolve(output);
  await fs.mkdir(outputDir, { recursive: true });

  // Load templates
  const baseTemplate = await fs.readFile(path.join(ROOT, 'templates', 'base.html'), 'utf-8');
  const entryTemplate = await fs.readFile(path.join(ROOT, 'templates', 'entry.html'), 'utf-8');
  const indexTemplate = await fs.readFile(path.join(ROOT, 'templates', 'index.html'), 'utf-8');
  const tierTemplate = await fs.readFile(path.join(ROOT, 'templates', 'tier.html'), 'utf-8');

  const allEntries = [];

  // Process each tier
  for (const tier of tiers) {
    const tierDir = lang === 'en'
      ? path.join(ROOT, 'library', `tier-${tier}`)
      : path.join(ROOT, 'translations', lang, `tier-${tier}`);

    let files;
    try {
      files = await fs.readdir(tierDir);
      files = files.filter(f => f.endsWith('.md'));
    } catch {
      console.log(chalk.yellow(`  ⚠ Tier ${tier}: no entries found, skipping`));
      continue;
    }

    const tierOutputDir = path.join(outputDir, `tier-${tier}`);
    await fs.mkdir(tierOutputDir, { recursive: true });

    const tierEntries = [];

    for (const file of files) {
      const raw = await fs.readFile(path.join(tierDir, file), 'utf-8');
      const { data: frontmatter, content } = matter(raw);
      const html = marked(content);
      const slug = file.replace('.md', '');

      const entry = {
        ...frontmatter,
        slug,
        tier,
        html,
      };

      tierEntries.push(entry);

      // Render entry page
      const entryHtml = renderTemplate(entryTemplate, {
        title: frontmatter.title,
        tier,
        difficulty: frontmatter.difficulty || 'beginner',
        time: frontmatter.time_to_learn || '',
        content: html,
        category: frontmatter.category || '',
      });

      const page = renderTemplate(baseTemplate, {
        title: `${frontmatter.title} — The Last Library`,
        content: entryHtml,
        root: '..',
      });

      await fs.writeFile(path.join(tierOutputDir, `${slug}.html`), page);
      console.log(chalk.green(`  ✓ Tier ${tier}: ${frontmatter.title}`));
    }

    allEntries.push({ tier, entries: tierEntries });

    // Render tier index page
    const tierIndexHtml = renderTemplate(tierTemplate, {
      tier,
      tierName: getTierName(tier),
      entries: tierEntries.map(e =>
        `<li><a href="tier-${tier}/${e.slug}.html">${e.title}</a><span class="meta">${e.difficulty} · ${e.time_to_learn || ''}</span></li>`
      ).join('\n'),
    });

    const tierPage = renderTemplate(baseTemplate, {
      title: `Tier ${tier}: ${getTierName(tier)} — The Last Library`,
      content: tierIndexHtml,
      root: '.',
    });

    await fs.writeFile(path.join(outputDir, `tier-${tier}.html`), tierPage);
  }

  // Render main index
  const indexHtml = renderTemplate(indexTemplate, {
    tiers: allEntries.map(({ tier, entries }) =>
      `<div class="tier-block">
        <h2><a href="tier-${tier}.html">Tier ${tier}: ${getTierName(tier)}</a></h2>
        <p class="tier-desc">${getTierDesc(tier)}</p>
        <p class="tier-count">${entries.length} entries</p>
      </div>`
    ).join('\n'),
    totalEntries: allEntries.reduce((sum, t) => sum + t.entries.length, 0),
  });

  const mainPage = renderTemplate(baseTemplate, {
    title: 'The Last Library',
    content: indexHtml,
    root: '.',
  });

  await fs.writeFile(path.join(outputDir, 'index.html'), mainPage);

  // Copy styles
  const styles = generateStyles();
  await fs.writeFile(path.join(outputDir, 'style.css'), styles);

  const entryCount = allEntries.reduce((sum, t) => sum + t.entries.length, 0);
  console.log(chalk.bold.green(`\n  ✓ Built ${entryCount} entries to ${output}\n`));
  console.log(chalk.dim(`  Open ${path.join(output, 'index.html')} in any browser.\n`));
}

function renderTemplate(template, vars) {
  let result = template;
  for (const [key, value] of Object.entries(vars)) {
    result = result.replaceAll(`{{${key}}}`, value);
  }
  return result;
}

function getTierName(tier) {
  const names = {
    1: 'Immediate Survival',
    2: 'Sustained Living',
    3: 'Rebuilding',
    4: 'Civilization',
    5: 'Legacy',
  };
  return names[tier] || `Tier ${tier}`;
}

function getTierDesc(tier) {
  const descs = {
    1: 'Stay alive for the next 72 hours.',
    2: 'Survive indefinitely — food, water, shelter, health.',
    3: 'Restart infrastructure — engineering, energy, manufacturing.',
    4: 'Restore society — governance, education, science, medicine.',
    5: 'Preserve what makes us human — art, philosophy, history.',
  };
  return descs[tier] || '';
}

function generateStyles() {
  return `
:root {
  --bg: #faf9f6;
  --text: #1a1a1a;
  --text-muted: #666;
  --accent: #2d5016;
  --accent-light: #e8f0e0;
  --border: #ddd;
  --font: 'Georgia', 'Times New Roman', serif;
  --font-mono: 'Courier New', monospace;
  --max-width: 720px;
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg: #1a1a1a;
    --text: #e8e8e8;
    --text-muted: #999;
    --accent: #8fbc5a;
    --accent-light: #2a3a1e;
    --border: #333;
  }
}

* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: var(--font);
  background: var(--bg);
  color: var(--text);
  line-height: 1.7;
  padding: 2rem;
  max-width: var(--max-width);
  margin: 0 auto;
}

h1, h2, h3, h4 { line-height: 1.3; margin: 1.5em 0 0.5em; }
h1 { font-size: 2rem; }
h2 { font-size: 1.5rem; border-bottom: 1px solid var(--border); padding-bottom: 0.3em; }
h3 { font-size: 1.2rem; }

p { margin: 0.8em 0; }

a { color: var(--accent); text-decoration: underline; }
a:hover { text-decoration: none; }

ul, ol { margin: 0.8em 0; padding-left: 1.5em; }
li { margin: 0.3em 0; }

code {
  font-family: var(--font-mono);
  background: var(--accent-light);
  padding: 0.15em 0.4em;
  border-radius: 3px;
  font-size: 0.9em;
}

pre {
  background: var(--accent-light);
  padding: 1em;
  border-radius: 4px;
  overflow-x: auto;
  margin: 1em 0;
}
pre code { background: none; padding: 0; }

blockquote {
  border-left: 3px solid var(--accent);
  padding-left: 1em;
  color: var(--text-muted);
  margin: 1em 0;
}

table { border-collapse: collapse; width: 100%; margin: 1em 0; }
th, td { border: 1px solid var(--border); padding: 0.5em 0.8em; text-align: left; }
th { background: var(--accent-light); }

img, svg { max-width: 100%; height: auto; }

.header {
  text-align: center;
  padding: 2rem 0;
  border-bottom: 2px solid var(--accent);
  margin-bottom: 2rem;
}

.header h1 { margin: 0; }
.header p { color: var(--text-muted); margin: 0.5em 0 0; }

.nav { margin: 1rem 0; }
.nav a { margin-right: 1em; font-size: 0.9rem; }

.entry-meta {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  color: var(--text-muted);
  font-size: 0.85rem;
  margin: 0.5rem 0 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid var(--border);
}

.entry-meta span {
  background: var(--accent-light);
  padding: 0.2em 0.6em;
  border-radius: 3px;
}

.tier-block {
  padding: 1.5em;
  border: 1px solid var(--border);
  border-radius: 6px;
  margin: 1em 0;
}
.tier-block h2 { border: none; margin-top: 0; padding: 0; }
.tier-block h2 a { text-decoration: none; }
.tier-desc { color: var(--text-muted); margin: 0.3em 0; }
.tier-count { font-size: 0.85em; color: var(--text-muted); }

.meta {
  color: var(--text-muted);
  font-size: 0.85em;
  margin-left: 0.5em;
}

.footer {
  margin-top: 3rem;
  padding-top: 1rem;
  border-top: 1px solid var(--border);
  font-size: 0.85rem;
  color: var(--text-muted);
  text-align: center;
}

@media print {
  body { padding: 0; max-width: none; color: #000; background: #fff; }
  a { color: #000; text-decoration: none; }
  a::after { content: " (" attr(href) ")"; font-size: 0.8em; }
  .nav, .header { page-break-after: always; }
  h2, h3 { page-break-after: avoid; }
  pre { white-space: pre-wrap; }
}

@media (max-width: 600px) {
  body { padding: 1rem; }
  h1 { font-size: 1.5rem; }
  .entry-meta { flex-direction: column; gap: 0.5rem; }
}
`.trim();
}
