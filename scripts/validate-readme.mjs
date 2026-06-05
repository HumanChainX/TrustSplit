#!/usr/bin/env node
/**
 * validate-readme.mjs
 * Content-presence validation for README.md using a Markdown AST.
 * Each assertion maps to one or more spec requirements.
 */

import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { resolve, dirname } from 'path';
import { unified } from 'unified';
import remarkParse from 'remark-parse';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const README_PATH = resolve(__dirname, '..', 'README.md');
const src = readFileSync(README_PATH, 'utf8');
const lines = src.split('\n');

const tree = unified().use(remarkParse).parse(src);

let errors = 0;

function fail(msg) {
  console.error('FAIL:', msg);
  errors++;
}

function pass(msg) {
  console.log('PASS:', msg);
}

// Collect all heading nodes
const headings = tree.children.filter(n => n.type === 'heading');

// Helper: get text content of a node
function text(node) {
  if (!node) return '';
  if (node.type === 'text') return node.value;
  if (node.children) return node.children.map(text).join('');
  return '';
}

// 13.1 H1 heading text is exactly "TrustSplit"
const h1 = headings.find(h => h.depth === 1);
if (h1 && text(h1).trim() === 'TrustSplit') {
  pass('13.1 H1 heading text is "TrustSplit"');
} else {
  fail(`13.1 H1 heading text should be "TrustSplit", got: "${h1 ? text(h1).trim() : 'none'}"`);
}

// 13.2 Problem and Solution H3 headings appear within the first 50 lines
const h3s = headings.filter(h => h.depth === 3).map(h => ({ text: text(h).trim(), line: h.position.start.line }));
const problemH3 = h3s.find(h => h.text === 'Problem');
const solutionH3 = h3s.find(h => h.text === 'Solution');
if (problemH3 && problemH3.line <= 50) {
  pass(`13.2a ### Problem appears within first 50 lines (line ${problemH3.line})`);
} else {
  fail(`13.2a ### Problem not found within first 50 lines (found at line: ${problemH3 ? problemH3.line : 'none'})`);
}
if (solutionH3 && solutionH3.line <= 50) {
  pass(`13.2b ### Solution appears within first 50 lines (line ${solutionH3.line})`);
} else {
  fail(`13.2b ### Solution not found within first 50 lines (found at line: ${solutionH3 ? solutionH3.line : 'none'})`);
}

// 13.3 All six required H2 headings are present
const REQUIRED_H2 = ['Overview', 'Tech Stack', 'Architecture', 'Getting Started', 'Contributing', 'License'];
const h2Texts = headings.filter(h => h.depth === 2).map(h => text(h).trim());
for (const required of REQUIRED_H2) {
  if (h2Texts.includes(required)) {
    pass(`13.3 H2 "${required}" is present`);
  } else {
    fail(`13.3 Missing required H2 heading: "${required}"`);
  }
}

// 13.4 Required technology names appear in the Tech Stack section text
const REQUIRED_TECHS = ['Next.js', 'TypeScript', 'wagmi', 'viem', 'Tailwind', 'Stellar'];
// Find the Tech Stack section content (between ## Tech Stack and next ## heading)
const techStackIdx = tree.children.findIndex(n => n.type === 'heading' && n.depth === 2 && text(n).trim() === 'Tech Stack');
const nextH2AfterTechIdx = tree.children.findIndex((n, i) => i > techStackIdx && n.type === 'heading' && n.depth === 2);
const techStackNodes = tree.children.slice(techStackIdx, nextH2AfterTechIdx > -1 ? nextH2AfterTechIdx : undefined);

function nodeText(node) {
  if (node.type === 'text' || node.type === 'inlineCode') return node.value || '';
  if (node.children) return node.children.map(nodeText).join('');
  return '';
}

const techStackText = techStackNodes.map(nodeText).join(' ');
for (const tech of REQUIRED_TECHS) {
  if (techStackText.includes(tech)) {
    pass(`13.4 Tech Stack contains "${tech}"`);
  } else {
    fail(`13.4 Tech Stack is missing technology: "${tech}"`);
  }
}

// 13.5 Good-first-issues table contains "Frontend" and "Blockchain" domain labels
const REQUIRED_DOMAINS = ['Frontend', 'Blockchain'];
// Find Contributing section
const contribIdx = tree.children.findIndex(n => n.type === 'heading' && n.depth === 2 && text(n).trim() === 'Contributing');
const nextH2AfterContrib = tree.children.findIndex((n, i) => i > contribIdx && n.type === 'heading' && n.depth === 2);
const contribNodes = tree.children.slice(contribIdx, nextH2AfterContrib > -1 ? nextH2AfterContrib : undefined);
const contribText = contribNodes.map(nodeText).join(' ');
for (const domain of REQUIRED_DOMAINS) {
  if (contribText.includes(domain)) {
    pass(`13.5 Good First Issues table contains domain "${domain}"`);
  } else {
    fail(`13.5 Good First Issues table missing domain: "${domain}"`);
  }
}

// 13.6 `git clone` appears inside a bash fenced code block
// Deep-traverse the AST to find all code nodes (including those nested in list items)
function findAllNodes(node, type, results = []) {
  if (!node) return results;
  if (node.type === type) results.push(node);
  if (node.children) node.children.forEach(child => findAllNodes(child, type, results));
  return results;
}

const allCodeNodes = findAllNodes(tree, 'code');
const allBashBlocks = allCodeNodes.filter(n => n.lang === 'bash');
const gitCloneInBash = allBashBlocks.some(n => n.value.includes('git clone'));
if (gitCloneInBash) {
  pass('13.6 "git clone" appears inside a bash fenced code block');
} else {
  fail('13.6 "git clone" is not inside a bash fenced code block');
}

// 13.7 `.env.example` is referenced in the Getting Started section
const gettingStartedIdx = tree.children.findIndex(n => n.type === 'heading' && n.depth === 2 && text(n).trim() === 'Getting Started');
const nextH2AfterGS = tree.children.findIndex((n, i) => i > gettingStartedIdx && n.type === 'heading' && n.depth === 2);
const gsNodes = tree.children.slice(gettingStartedIdx, nextH2AfterGS > -1 ? nextH2AfterGS : undefined);
const gsText = gsNodes.map(nodeText).join(' ') + gsNodes.map(n => n.type === 'code' ? n.value : '').join(' ');
if (gsText.includes('.env.example')) {
  pass('13.7 ".env.example" is referenced in Getting Started');
} else {
  fail('13.7 ".env.example" is not referenced in Getting Started');
}

// 13.8 `## License` is the last H2 heading in the document
const h2Headings = headings.filter(h => h.depth === 2);
const lastH2 = h2Headings[h2Headings.length - 1];
if (lastH2 && text(lastH2).trim() === 'License') {
  pass('13.8 "## License" is the last H2 heading');
} else {
  fail(`13.8 Last H2 heading should be "License", got: "${lastH2 ? text(lastH2).trim() : 'none'}"`);
}

// Summary
console.log('');
if (errors === 0) {
  console.log(`All checks passed.`);
  process.exit(0);
} else {
  console.log(`${errors} check(s) failed.`);
  process.exit(1);
}
