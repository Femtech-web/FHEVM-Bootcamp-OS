#!/usr/bin/env bash
set -euo pipefail

if [[ $# -lt 1 ]]; then
  echo "Usage: bash scripts/week-helper.sh <week-number>"
  exit 1
fi

WEEK="$1"
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CODE_DIR="${BOOTCAMP_CODE_DIR:-$ROOT_DIR/../FHEVM-Bootcamp-Code}"
STARTER_DIR="$CODE_DIR/starter/week-$WEEK"
SOLUTION_DIR="$CODE_DIR/solutions/week-$WEEK"

if [[ ! -d "$CODE_DIR" ]]; then
  echo "Bootcamp code monorepo not found at: $CODE_DIR"
  echo "Set BOOTCAMP_CODE_DIR or create FHEVM-Bootcamp-Code beside FHEVM-Bootcamp-OS."
  exit 1
fi

echo "Week $WEEK helper"
echo "Code repo: $CODE_DIR"
echo "Starter:   $STARTER_DIR"
echo "Solution:  $SOLUTION_DIR"

if [[ -f "$STARTER_DIR/README.md" ]]; then
  echo
  echo "Starter README preview:"
  sed -n '1,40p' "$STARTER_DIR/README.md"
else
  echo "Starter README not found yet."
fi

if [[ -f "$SOLUTION_DIR/README.md" ]]; then
  echo
  echo "Solution README preview:"
  sed -n '1,40p' "$SOLUTION_DIR/README.md"
else
  echo "Solution README not found yet."
fi
