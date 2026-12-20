import fs from 'fs/promises';
import path from 'path';
import matter from 'gray-matter';
import chalk from 'chalk';

const REQUIRED_FIELDS = ['title', 'tier', 'category', 'difficulty', 'time_to_learn'];
const REQUIRED_SECTIONS = ['## Overview', '## What You Need', '## Step by Step', '## Common Mistakes', '## Quick Reference'];
const MAX_SENTENCE_WORDS = 30;

export async function lint(dir) {
  console.log(chalk.bold('\n  Project Ember — Linter\n'));

  const libraryDir = path.resolve(dir);
  let totalErrors = 0;
  let totalWarnings = 0;
  let filesChecked = 0;

  for (let tier = 1; tier <= 5; tier++) {
    const tierDir = path.join(libraryDir, `tier-${tier}`);
    let files;
    try {
      files = await fs.readdir(tierDir);
      files = files.filter(f => f.endsWith('.md'));
    } catch {
      continue;
    }

    for (const file of files) {
      const filepath = path.join(tierDir, file);
      const raw = await fs.readFile(filepath, 'utf-8');
      const { data: fm, content } = matter(raw);
      const errors = [];
      const warnings = [];

      // Check required frontmatter fields
      for (const field of REQUIRED_FIELDS) {
        if (!fm[field]) {
          errors.push(`Missing frontmatter field: ${field}`);
        }
      }

      // Check required sections
      for (const section of REQUIRED_SECTIONS) {
        if (!content.includes(section)) {
          errors.push(`Missing section: ${section}`);
        }
      }

      // Check for file naming
      if (file !== file.toLowerCase()) {
        errors.push('Filename must be lowercase');
      }
      if (file.includes(' ')) {
        errors.push('Filename must use hyphens, not spaces');
      }

      // Check for long sentences
      const sentences = content.split(/[.!?]+/).filter(s => s.trim());
      for (const sentence of sentences) {
        const wordCount = sentence.trim().split(/\s+/).length;
        if (wordCount > MAX_SENTENCE_WORDS) {
          warnings.push(`Long sentence (${wordCount} words): "${sentence.trim().substring(0, 60)}..."`);
        }
      }

      // Check for jargon (basic check)
      const jargonWords = ['utilize', 'commence', 'facilitate', 'implement', 'leverage', 'synergy'];
      for (const word of jargonWords) {
        if (content.toLowerCase().includes(word)) {
          warnings.push(`Avoid jargon: "${word}" — use simpler language`);
        }
      }

      filesChecked++;
      totalErrors += errors.length;
      totalWarnings += warnings.length;

      if (errors.length || warnings.length) {
        console.log(chalk.bold(`  ${file}`));
        errors.forEach(e => console.log(chalk.red(`    ✗ ${e}`)));
        warnings.forEach(w => console.log(chalk.yellow(`    ⚠ ${w}`)));
        console.log('');
      }
    }
  }

  console.log(chalk.dim(`  ${filesChecked} files checked`));
  if (totalErrors === 0 && totalWarnings === 0) {
    console.log(chalk.green('  ✓ All entries pass.\n'));
  } else {
    console.log(chalk.red(`  ${totalErrors} errors`) + chalk.dim(', ') + chalk.yellow(`${totalWarnings} warnings\n`));
  }

  if (filesChecked === 0) { console.error('No entries checked'); process.exitCode = 1; return; }
  process.exitCode = totalErrors > 0 ? 1 : 0;
}
