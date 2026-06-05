#!/usr/bin/env bash
# check-placeholders.sh
# Verifies that placeholder strings are still present in README.md.
# Exits 0 (success) when all placeholders are found — scaffolding is intact.
# Exits 1 (failure) when any placeholder is missing — run substitution first.

set -euo pipefail

README="README.md"
PLACEHOLDERS=(
  "your-org"
  "your-org/trustsplit"
  "build-passing-brightgreen"
)

MISSING=0

for placeholder in "${PLACEHOLDERS[@]}"; do
  if ! grep -q "$placeholder" "$README"; then
    echo "MISSING placeholder: $placeholder"
    MISSING=1
  fi
done

if [ "$MISSING" -eq 0 ]; then
  echo "All placeholders present — scaffolding is intact."
  exit 0
else
  echo "One or more placeholders are missing. Run the maintainer substitution pass before this check."
  exit 1
fi
