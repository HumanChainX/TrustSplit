#!/usr/bin/env node
/**
 * check-placeholders.mjs
 * Cross-platform port of check-placeholders.sh
 * Verifies that placeholder strings are still present in README.md.
 * Exits 0 (success) when all placeholders are found — scaffolding is intact.
 * Exits 1 (failure) when any placeholder is missing — run substitution first.
 */

import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const README_PATH = resolve(__dirname, '..', 'README.md');
const src = readFileSync(README_PATH, 'utf8');

const PLACEHOLDERS = [
  'your-org',
  'your-org/trustsplit',
  'build-passing-brightgreen',
];

let missing = 0;
for (const placeholder of PLACEHOLDERS) {
  if (!src.includes(placeholder)) {
    console.error(`MISSING placeholder: ${placeholder}`);
    missing++;
  }
}

if (missing === 0) {
  console.log('All placeholders present — scaffolding is intact.');
  process.exit(0);
} else {
  console.error('One or more placeholders are missing. Run the maintainer substitution pass before this check.');
  process.exit(1);
}
