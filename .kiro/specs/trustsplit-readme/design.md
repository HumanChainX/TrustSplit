# Design Document: TrustSplit README

## Overview

This document specifies the design for the `README.md` file at the root of the TrustSplit repository.
The README is itself the deliverable — a static Markdown document that serves as the primary
entry point for developers, contributors, and evaluators encountering the project on GitHub or
similar Git hosting platforms.

The design covers: section structure and ordering, content specifications for each section,
formatting patterns and constraints, embedded diagram specifications, and correctness properties
that can be validated through automated Markdown parsing.

### Design Goals

- **Clarity at a glance**: The project's purpose, problem, and solution must be scannable in
  under 50 lines.
- **Discoverability**: Badges, a Table of Contents, and ATX headings enable navigable,
  accessible reading both on-screen and via assistive technologies.
- **Contributor onboarding**: Getting Started and Contributing sections lower the barrier for new
  contributors without requiring them to read the full codebase first.
- **Maintainability**: Placeholder values (repo URL, minimum versions, license type) are clearly
  marked so a maintainer can swap them in one pass.

---

## Architecture

The README is a **static Markdown document**. Its "architecture" is its section hierarchy and
the ordering rules that govern which content appears where. The diagram below shows the
top-to-bottom layout of all required sections.

```mermaid
flowchart TD
    A["# TrustSplit (H1)"] --> B["Tagline (one sentence)"]
    B --> C["Badges row (license · CI · contributions)"]
    C --> D["Table of Contents (linked)"]
    D --> E["## Overview / About"]
    E --> E1["### Problem"]
    E --> E2["### Solution"]
    E2 --> F["## Tech Stack (table)"]
    F --> G["## Architecture / How It Works"]
    G --> G1["Mermaid flow diagram"]
    G --> G2["Numbered lifecycle list"]
    G2 --> H["## Getting Started"]
    H --> H1["Prerequisites"]
    H --> H2["Installation steps"]
    H --> H3["Environment variables"]
    H --> H4["Run dev server"]
    H --> H5["Blockchain / testnet note"]
    H5 --> I["## Contributing"]
    I --> I1["Good-first-issues"]
    I --> I2["PR workflow"]
    I --> I3["Code style"]
    I3 --> J["## License"]
```

Key structural rules:
- H1 (`#`) is used exactly once (the project title).
- All major sections use H2 (`##`).
- Sub-sections use H3 (`###`).
- No heading level is skipped at any point.
- Lines of prose are wrapped at 120 characters.

---

## Components and Interfaces

The README is composed of eight **content components**. Each component maps to one or more
requirements and has a defined position in the document.

### Component 1: Header Block (lines 1–~15)

**Position**: Top of file, before any section heading.

**Contents**:

1. `# TrustSplit` — H1 title, first line of the file.
2. Tagline paragraph — one sentence, e.g.:
   > TrustSplit is a multi-chain, trustless expense-splitting platform that uses crypto escrow
   > to eliminate the trust dependency in group payments.
3. Badges row — three inline badge images on a single line, each wrapped as
   `[![alt text](badge-image-url)](link-target)`:
   - **License badge**: links to `./LICENSE`
   - **CI/Build badge**: placeholder URL pointing to a CI service, links to the CI runs page
   - **Contributions Welcome badge**: links to `./CONTRIBUTING.md`

**Requirements covered**: 1.1, 1.2, 2.1, 2.2, 2.3, 2.4

**Example badge line**:

```markdown
[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![Build Status](https://img.shields.io/badge/build-passing-brightgreen.svg)](https://github.com/your-org/trustsplit/actions)
[![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-orange.svg)](./CONTRIBUTING.md)
```

---

### Component 2: Table of Contents (lines ~16–~30)

**Position**: Immediately after the badges row, before the first `##` section.

**Contents**: A Markdown unordered list of anchor links to every `##` section heading. Example:

```markdown
## Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Getting Started](#getting-started)
- [Contributing](#contributing)
- [License](#license)
```

**Requirements covered**: 8.5

---

### Component 3: Overview Section (lines ~31–~50)

**Position**: First `##` section.

**Heading**: `## Overview`

**Contents**:

```
## Overview

### Problem

Traditional expense-splitting apps (Splitwise, Settle Up, etc.) rely on social trust: one person
pays upfront, then waits for others to transfer money through a centralised platform. There is no
on-chain enforcement, no recourse for delayed payments, and no transparency into who has committed
funds.

### Solution

TrustSplit replaces social trust with cryptographic guarantees. Participants either commit
stablecoins directly into a shared Expense Pool or sign off-chain payment promises. A single
batch settlement transaction then distributes funds to all payees simultaneously, minimising gas
costs and eliminating the need for a trusted intermediary.
```

**Formatting rules**:
- Problem and Solution must both appear within the first 50 lines of the file to satisfy R1.5.
- Prose paragraphs must be wrapped at 120 characters.

**Requirements covered**: 1.3, 1.4, 1.5

---

### Component 4: Tech Stack Section

**Position**: After Overview.

**Heading**: `## Tech Stack`

**Contents**: A Markdown table with three columns — **Layer**, **Technology**, **Purpose**.

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | Next.js 14+ (App Router), TypeScript 5+ | SSR/SSG with strict type-safety for financial data |
| UI | React 18+, Tailwind CSS 3+, Shadcn/ui | Component library, utility-first styling |
| Blockchain | wagmi 2+, viem 2+ | Wallet connection and EVM contract interaction |
| Blockchain (alt) | Stellar / Soroban SDK | GrantFox alternative target chain support |

**Formatting rules**:
- Table must include a header row with column labels (`Layer`, `Technology`, `Purpose`).
- Each row lists the minimum known version alongside the technology name.
- The table approach was chosen over a bullet list to make layer-by-layer comparison easy to scan.

**Requirements covered**: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6

---

### Component 5: Architecture / How It Works Section

**Position**: After Tech Stack.

**Heading**: `## Architecture`

**Contents**: A brief narrative paragraph followed by a Mermaid sequence diagram and a numbered
lifecycle list.

#### Mermaid Diagram Specification

The diagram shows the end-to-end flow from expense creation to on-chain settlement.

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Frontend (Next.js)
    participant SC as Smart Contract (Escrow)
    participant Chain as Blockchain

    U->>FE: Create Expense Pool
    FE->>SC: Deploy / initialise pool
    U->>FE: Commit stablecoins or sign promise
    FE->>SC: deposit() / register promise
    SC->>SC: Lock funds in escrow
    note over SC: Conditions tracked on-chain
    U->>FE: Trigger settlement
    FE->>SC: settle(batchPayouts[])
    SC->>Chain: Single batch transaction
    Chain-->>U: Funds distributed to all payees
```

#### Numbered Lifecycle List

The section must also include a numbered list for readers who prefer prose over diagrams:

1. **Create Pool** — A user creates an Expense Pool specifying participants, amounts owed, and
   the settlement token (e.g., USDC).
2. **Commit Funds** — Each participant either deposits stablecoins into the escrow contract or
   signs a cryptographic payment promise off-chain.
3. **Lock in Escrow** — The smart contract holds committed funds until settlement conditions
   (all participants committed) are met.
4. **Batch Settle** — A single on-chain batch transaction distributes funds to all payees,
   minimising gas costs.

**Requirements covered**: 4.1, 4.2, 4.3, 4.4, 4.5

---

### Component 6: Getting Started Section

**Position**: After Architecture.

**Heading**: `## Getting Started`

**Sub-sections**:

#### Prerequisites

Unordered list stating minimum requirements:

```markdown
### Prerequisites

- **Node.js** `>=20.x` (placeholder — replace with confirmed minimum version)
- **pnpm** `>=9.x` (or npm / yarn — whichever the project settles on)
- A testnet wallet (e.g., MetaMask) funded with testnet tokens
```

#### Installation

Numbered list where every shell command is in a `bash` fenced code block:

```markdown
### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-org/trustsplit.git
   cd trustsplit
   ```

2. Install dependencies:

   ```bash
   pnpm install
   ```

3. Copy the environment template and fill in your values:

   ```bash
   cp .env.example .env.local
   ```

   Open `.env.local` and set the required variables (see `.env.example` for documentation).

4. Start the development server:

   ```bash
   pnpm dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.
```

#### Blockchain / Testnet Note

```markdown
### Blockchain & Testnet

The application connects to an EVM testnet (e.g., Sepolia) or a Stellar testnet by default.
You do not need a local blockchain node; configure the relevant RPC URL in `.env.local`.
See the [network configuration guide](./docs/network-config.md) for supported networks and
faucet links.
```

**Formatting rules**:
- Every shell command must be inside a ` ```bash ` fenced code block — no inline backtick
  commands for multi-word shell instructions.
- Prerequisites use an unordered list; installation steps use a numbered list.

**Requirements covered**: 5.1, 5.2, 5.3, 5.4, 5.5, 5.6, 5.7, 5.8

---

### Component 7: Contributing Section

**Position**: After Getting Started.

**Heading**: `## Contributing`

**Contents**:

```markdown
## Contributing

Contributions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before submitting
a pull request.

### Good First Issues

| Domain | Issue | Description |
|---|---|---|
| Frontend | Add Expense Modal | Build the interactive "Add Expense" modal with a split-percentage calculator. |
| Blockchain | Batch Settlement Function | Implement the `batchSettle()` smart contract function that distributes funds in a single transaction. |

### Pull Request Workflow

1. **Fork** the repository to your own GitHub account.
2. **Branch** off `main` with a descriptive name: `git checkout -b feat/your-feature`.
3. **Commit** your changes with conventional commit messages.
4. **Open a PR** against `main` and fill in the pull request template.

### Code Style

- TypeScript **strict mode** is enabled (`"strict": true` in `tsconfig.json`).
- Run `pnpm lint` before submitting. The project uses ESLint with the Next.js recommended config.
- All new code must pass type-checking with `pnpm typecheck`.
```

**Requirements covered**: 6.1, 6.2, 6.3, 6.4, 6.5

---

### Component 8: License Section

**Position**: Last `##` section in the document.

**Heading**: `## License`

**Contents**:

```markdown
## License

This project is licensed under the [MIT License](./LICENSE).

> **Maintainer note**: Replace `MIT License` with the actual chosen license before the first
> public release.
```

**Requirements covered**: 7.1, 7.2, 7.3

---

## Data Models

The README is a plain-text Markdown document. Its "data model" is the Markdown Abstract Syntax
Tree (AST) produced by any standard CommonMark-compliant parser. The relevant node types and
their constraints are documented below for use in validation tooling.

### Structural Constraints

| AST Node Type | Constraint |
|---|---|
| `heading` (depth=1) | Exactly one; first non-whitespace node; text = "TrustSplit" |
| `heading` (depth=2) | One per major section; order: Overview, Tech Stack, Architecture, Getting Started, Contributing, License |
| `heading` (depth=3) | Only used within an H2 section; level never jumps from H2 to H4 |
| `image` | Every image node must have non-empty `alt` text |
| `table` | Every table must have a `tableHead` row with non-empty column cells |
| `code` (fenced) | Shell commands must use `bash` as the language identifier |
| `inlineCode` | Used for file names, command names, and version strings; not for multi-line shell commands |

### Content Placeholders

The following values are intentionally left as placeholders for a maintainer to replace:

| Placeholder | Location | Description |
|---|---|---|
| `your-org/trustsplit` | Clone URL, CI badge link | GitHub organisation and repo name |
| `>=20.x` | Prerequisites | Confirmed minimum Node.js version |
| `>=9.x` | Prerequisites | Confirmed minimum pnpm version |
| `MIT License` | License section | Actual chosen license |
| CI badge URL | Badges row | Live CI/CD badge URL from chosen provider |

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of
a system — essentially, a formal statement about what the system should do. Properties serve as
the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

The following properties were derived from the acceptance criteria using the prework analysis.
Properties 1–5 below are universal formatting rules that apply to the entire document and are
suitable for automated validation via a Markdown AST parser.

**Property reflection**: Several acceptance criteria (1.1–1.4, 2.x, 3.x, 4.x, 5.1–5.7, 6.x,
7.x, 8.5) are point-in-time existence or content checks best validated as example-based tests.
The five properties below capture the universal, input-independent structural invariants that
hold for every element of a given type throughout the document, and are not redundant with each
other.

---

### Property 1: All shell commands appear in bash-tagged fenced code blocks

*For any* line or inline span in the README that constitutes a shell command (i.e., begins with
a shell prompt `$`, a package manager invocation such as `npm`, `yarn`, `pnpm`, a git command,
or a similar CLI call), that content SHALL be contained within a fenced code block whose language
tag is `bash`.

**Validates: Requirements 5.8**

---

### Property 2: All headings use ATX style

*For any* heading element in the README, the heading SHALL use ATX-style syntax (prefixed with
one or more `#` characters followed by a space), and SHALL NOT use setext-style syntax
(underlines with `===` or `---`).

**Validates: Requirements 8.1**

---

### Property 3: No heading level is skipped

*For any* adjacent pair of headings (h\_n followed by h\_m) in the README where h\_m is deeper
than h\_n, the depth difference `m - n` SHALL be exactly 1. That is, heading levels must
increment by at most one at a time.

**Validates: Requirements 8.2**

---

### Property 4: Every image and badge has non-empty alt text

*For any* image node in the README (inline image syntax `![alt](url)` or reference-style), the
`alt` text field SHALL be a non-empty string that meaningfully describes the image or badge
content.

**Validates: Requirements 8.3**

---

### Property 5: Every table has a header row with labelled columns

*For any* table in the README, the table SHALL contain a header row (first row, separated from
body rows by a delimiter row of dashes) with non-empty text in every column cell.

**Validates: Requirements 8.6**

---

## Error Handling

The README is a static document, not executable software. "Error handling" in this context means
**authoring-time validation** — checks that catch mistakes before the document is merged.

### Potential Authoring Errors and Mitigations

| Error | Risk | Mitigation |
|---|---|---|
| Setext-style heading used instead of ATX | Screen reader navigation breaks | Lint with `markdownlint` rule MD003 |
| Heading level skipped (e.g., H2 → H4) | Accessibility hierarchy broken | Lint with `markdownlint` rule MD001 |
| Empty badge alt text | Screen readers announce blank | Lint with `markdownlint` rule MD045 |
| Shell command in prose outside code block | Copy-paste errors for readers | Lint with `markdownlint` rule MD040 + custom rule |
| Prose line exceeds 120 characters | Hard to read in terminal/diff | Lint with `markdownlint` rule MD013, max=120 |
| Table missing header row | Column context lost for AT users | Lint with `markdownlint` rule MD055/MD056 |
| Placeholder value not replaced | Broken badge URL, wrong license | PR checklist item or CI grep for placeholder strings |

### Recommended Tooling

- **`markdownlint-cli2`** — Enforces structural and formatting rules at CI time.
- **`markdown-link-check`** — Validates that all hyperlinks in the document resolve.
- A simple CI step that `grep`s for placeholder strings (e.g., `your-org`) and fails if any
  remain, signalling to maintainers that substitution is required.

---

## Testing Strategy

This README is a static Markdown document, not a program with runtime behaviour. Property-based
testing (generating random inputs and checking universal invariants) is **not applicable** to the
act of writing the document. However, the five Correctness Properties above represent structural
invariants that ARE mechanically verifiable on the produced document using a Markdown parser.

### Automated Validation (CI)

The following checks should run on every pull request that touches `README.md`:

1. **Structural linting** (`markdownlint-cli2`):
   - MD001: Heading levels only increment by one (Property 3).
   - MD003: ATX-style headings only (Property 2).
   - MD013: Line length ≤ 120 characters (R8.4).
   - MD040: Fenced code blocks have language tags (contributes to Property 1).
   - MD045: Images have alt text (Property 4).
   - MD055/MD056: Tables have header rows (Property 5).

2. **Link validation** (`markdown-link-check`):
   - Verify all relative links (e.g., `./LICENSE`, `./CONTRIBUTING.md`) resolve within the repo.

3. **Placeholder check** (shell script or CI step):
   - Fail if `README.md` contains the string `your-org` or other documented placeholder values
     after the initial scaffolding commit.

4. **Content presence checks** (example-based tests using a Markdown AST parser such as
   `remark` with a custom plugin or `unified`):
   - Verify H1 heading text is exactly "TrustSplit".
   - Verify Problem and Solution subsections both appear within the first 50 lines.
   - Verify required section headings exist (Tech Stack, Architecture, Getting Started,
     Contributing, License).
   - Verify required technology names appear in the Tech Stack section.
   - Verify good-first-issues are listed with domain labels.
   - Verify `git clone` appears in a bash code block.
   - Verify `.env.example` is referenced in Getting Started.
   - Verify the License section is the last `##` heading in the document.

### Test Organisation

Tests live in `.kiro/specs/trustsplit-readme/` during spec time. Once the README is merged, the
CI configuration (`.github/workflows/readme-lint.yml` or equivalent) becomes the canonical test
runner. No separate test file for the README is required in the `src/` or `tests/` tree.

### Why PBT Does Not Apply

This feature generates a single, deterministic static document. There is no function that takes
variable input and produces output — the README is hand-authored to a specification. Property
5 (tables have headers), Property 4 (images have alt text), etc. are validated by deterministic
AST traversal with zero randomisation needed. The appropriate testing tools are linters and
AST-based content checkers, not property-based testing libraries.
