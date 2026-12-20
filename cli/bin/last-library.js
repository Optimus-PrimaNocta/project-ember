#!/usr/bin/env node

import { Command } from 'commander';
import { build } from '../src/build.js';
import { lint } from '../src/lint.js';

const program = new Command();

program
  .name('last-library')
  .description('Build tool for Project Ember')
  .version('0.2.0-alpha.1');

program
  .command('build')
  .description('Build the library as portable HTML')
  .option('-o, --output <dir>', 'Output directory', './dist')
  .option('-t, --tiers <tiers>', 'Comma-separated tier numbers (e.g., 1,2)', '1,2,3,4,5')
  .option('-f, --format <format>', 'Output format: html or pdf', 'html')
  .option('-l, --lang <lang>', 'Language code (e.g., es, fr)', 'en')
  .option('-m, --minimal', 'Minimal build (compressed, no illustrations)', false)
  .option('--mode <mode>', 'development or release', 'development')
  .action(async (options) => {
    const tiers = options.tiers.split(',').map(Number);
    await build({
      output: options.output,
      tiers,
      format: options.format,
      lang: options.lang,
      minimal: options.minimal,
      mode: options.mode,
    });
  });

program
  .command('lint')
  .description('Check entries for style guide compliance')
  .option('-d, --dir <dir>', 'Library directory to lint', './library')
  .action(async (options) => {
    await lint(options.dir);
  });

program.parseAsync().catch(error => { console.error(error.message); process.exitCode = 1; });
