# Implementation Plan: TrustSplit README

## Overview

Create the root-level `README.md` for the TrustSplit repository, building it section by section
from top to bottom, then wire in the CI/linting toolchain that validates the document on every
pull request. Each task builds directly on the previous one so the file is always in a valid,
runnable state.

## Tasks

- [x] 1. Scaffold README.md with the Header Block
  - Create `README.md` at the repository root.
  - Write the H1 heading `# TrustSplit` as the very first line.
  - Add the one-sentence tagline paragraph immediately below the H1.
  - Add the three-badge row (license · CI · contributions-welcome) using
    `[![alt](img-url)](link)` syntax with descriptive alt text for each badge.
  - Use placeholder values for the CI badge URL and repo slug (`your-org/trustsplit`)
    exactly as specified in the design's placeholder table.
  - _Requirements: 1.1, 1.2, 2.1, 2.2, 2.3, 2.4, 8.3_

- [x] 2. Add Table of Contents
  - Append a `## Table of Contents` section immediately after the badges row.
  - Include one anchor link per major `##` section: Overview, Tech Stack, Architecture,
    Getting Started, Contributing, License.
  - _Requirements: 8.5_

- [x] 3. Add Overview section (Problem + Solution)
  - Append `## Overview` with `### Problem` and `### Solution` subsections.
  - Prose content must match the specification in Component 3 of the design document.
  - Ensure both subsections appear within the first 50 lines of the file.
  - Wrap all prose at 120 characters per line.
  - _Requirements: 1.3, 1.4, 1.5, 8.4_

- [x] 4. Add Tech Stack section
  - Append `## Tech Stack` with a Markdown table containing three columns:
    **Layer**, **Technology**, **Purpose**.
  - Include all four rows: Frontend (Next.js 14+, TypeScript 5+), UI (React 18+,
    Tailwind CSS 3+, Shadcn/ui), Blockchain (wagmi 2+, viem 2+), and Blockchain alt
    (Stellar / Soroban SDK).
  - Include minimum version numbers alongside each technology name.
  - Ensure the table has a non-empty header row.
  - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 8.6_

- [x] 5. Add Architecture section
  - Append `## Architecture` with a brief narrative paragraph.
  - [x] 5.1 Embed the Mermaid sequence diagram
    - Copy the `sequenceDiagram` block from the design document exactly, wrapped in
      a ` ```mermaid ` fenced code block.
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5_
  - [x] 5.2 Add the numbered lifecycle list
    - Write the four-item numbered list (Create Pool, Commit Funds, Lock in Escrow,
      Batch Settle) with bold lead words and prose descriptions.
    - _Requirements: 4.2, 4.3, 4.4, 4.5_

- [x] 6. Add Getting Started section
  - Append `## Getting Started` with the following sub-sections:
  - [x] 6.1 Prerequisites sub-section
    - Add `### Prerequisites` as an unordered list with Node.js `>=20.x`, pnpm `>=9.x`,
      and the testnet wallet requirement.
    - Use placeholder version strings as documented.
    - _Requirements: 5.1, 5.2_
  - [x] 6.2 Installation sub-section
    - Add `### Installation` as a numbered list (steps 1–5).
    - Wrap every shell command in a ` ```bash ` fenced code block: `git clone`, `cd`,
      `pnpm install`, `cp .env.example .env.local`, `pnpm dev`.
    - Reference `.env.local` and `.env.example` in the copy step.
    - Add the `http://localhost:3000` link as the final step.
    - _Requirements: 5.3, 5.4, 5.5, 5.6, 5.8_
  - [x] 6.3 Blockchain & Testnet sub-section
    - Add `### Blockchain & Testnet` explaining the EVM/Stellar testnet default and
      the RPC URL configuration in `.env.local`.
    - Include a relative link to `./docs/network-config.md`.
    - _Requirements: 5.7_

- [x] 7. Add Contributing section
  - Append `## Contributing` with a link to `./CONTRIBUTING.md`.
  - [x] 7.1 Good First Issues table
    - Add `### Good First Issues` with a Markdown table (Domain · Issue · Description).
    - Include the two documented issues: "Add Expense Modal" (Frontend) and
      "Batch Settlement Function" (Blockchain).
    - _Requirements: 6.1, 6.2, 6.3_
  - [x] 7.2 Pull Request Workflow sub-section
    - Add `### Pull Request Workflow` as a four-step numbered list (Fork, Branch,
      Commit, Open PR).
    - _Requirements: 6.4_
  - [x] 7.3 Code Style sub-section
    - Add `### Code Style` documenting TypeScript strict mode, `pnpm lint`, and
      `pnpm typecheck` requirements.
    - _Requirements: 6.5_

- [x] 8. Add License section
  - Append `## License` as the final `##` section.
  - Include the MIT License placeholder text and a relative link to `./LICENSE`.
  - Add the maintainer note blockquote as specified in Component 8 of the design.
  - _Requirements: 7.1, 7.2, 7.3_

- [x] 9. Checkpoint — review the complete README
  - Read through the full `README.md` from top to bottom.
  - Verify heading hierarchy: H1 appears exactly once, no level is skipped, H3 is only
    used inside an H2 section.
  - Verify all placeholder strings (`your-org`, `>=20.x`, `>=9.x`, `MIT License`,
    CI badge URL) are present and clearly marked.
  - Ensure all tests pass, ask the user if questions arise.

- [x] 10. Set up markdownlint-cli2 for structural linting
  - Install `markdownlint-cli2` as a dev dependency (exact version pin).
  - Create `.markdownlint.jsonc` (or `.markdownlint.yaml`) at the repository root
    with the following rules enabled:
    - MD001: heading levels increment by one (Property 3, R8.2)
    - MD003: ATX-style headings only (Property 2, R8.1)
    - MD013: line length ≤ 120 characters (R8.4)
    - MD040: fenced code blocks must declare a language tag (Property 1, R5.8)
    - MD045: images must have alt text (Property 4, R8.3)
    - MD055/MD056: tables must have a consistent header row (Property 5, R8.6)
  - Add a `lint:md` script to `package.json` that runs
    `markdownlint-cli2 "README.md"`.
  - _Requirements: 8.1, 8.2, 8.3, 8.4, 8.6; Design Properties 1–5_

- [x] 11. Set up markdown-link-check for link validation
  - Install `markdown-link-check` as a dev dependency (exact version pin).
  - Create `.markdown-link-check.json` configuring retry and timeout options.
  - Add a `lint:links` script to `package.json` that runs
    `markdown-link-check README.md`.
  - _Requirements: 7.3, 5.7_

- [x] 12. Add placeholder-presence check script
  - Create a shell script (or npm script) that greps `README.md` for the documented
    placeholder strings: `your-org`, `your-org/trustsplit`, and the CI badge placeholder.
  - Script exits with code 0 (placeholder strings ARE present — scaffolding is intact)
    during spec phase; the check logic will be inverted by maintainers before first
    public release.
  - Add a `check:placeholders` script entry to `package.json`.
  - _Requirements: 2.2; Design placeholder table_

- [x] 13. Add content-presence validation with remark
  - Install `remark`, `remark-parse`, and `unified` as dev dependencies (exact version
    pins).
  - Create a validation script at `scripts/validate-readme.mjs` (or `.js`) that
    parses `README.md` into an AST and asserts:
    - [x] 13.1 H1 heading text is exactly "TrustSplit" — _Requirements: 1.1_
    - [x] 13.2 Problem and Solution H3 headings both appear within the first 50 lines
      — _Requirements: 1.5_
    - [x] 13.3 All six required H2 headings are present (Tech Stack, Architecture,
      Getting Started, Contributing, License, and Overview) — _Requirements: 3.1,
      4.1, 5.1, 6.1, 7.1_
    - [x] 13.4 Required technology names appear in the Tech Stack section text
      (Next.js, TypeScript, wagmi, viem, Tailwind, Stellar) — _Requirements: 3.2,
      3.3, 3.4_
    - [x] 13.5 Good-first-issues table contains "Frontend" and "Blockchain" domain
      labels — _Requirements: 6.2, 6.3_
    - [x] 13.6 `git clone` appears inside a bash fenced code block — _Requirements: 5.3,
      5.8; Design Property 1_
    - [x] 13.7 `.env.example` is referenced somewhere in the Getting Started section
      — _Requirements: 5.5_
    - [x] 13.8 `## License` is the last H2 heading in the document — _Requirements: 7.1_
  - Add a `validate:readme` script entry to `package.json` that runs the script with
    Node.js.
  - _Requirements: 1.1, 1.5, 3.1–3.4, 4.1, 5.1, 5.3, 5.5, 5.8, 6.1–6.3, 7.1_

- [x] 14. Create GitHub Actions workflow for README CI
  - Create `.github/workflows/readme-lint.yml` that triggers on pull requests touching
    `README.md`.
  - Workflow jobs:
    1. Run `markdownlint-cli2` (task 10).
    2. Run `markdown-link-check` (task 11).
    3. Run the content-presence validation script (task 13).
  - _Requirements: all formatting and structural requirements_

- [x] 15. Final checkpoint — run all validators
  - Execute `pnpm lint:md`, `pnpm lint:links`, `pnpm check:placeholders`, and
    `pnpm validate:readme` locally against the completed `README.md`.
  - Fix any failures before marking this task done.
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for an MVP — none are marked here
  because the design explicitly states PBT does not apply to this feature.
- All content tasks (1–8) should be completed before setting up the toolchain (10–14).
- Placeholder values must remain in place until a maintainer performs the one-pass substitution
  described in the design's placeholder table.
- The GitHub Actions workflow (task 14) assumes the repository is hosted on GitHub; adapt
  to the actual CI provider if different.
