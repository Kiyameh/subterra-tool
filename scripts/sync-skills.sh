#!/usr/bin/env bash
set -euo pipefail
# Canonical harness is .cursor/skills.
# After `npx skills add` or `openspec update`, copies land in .agents/skills (gitignored).
# This script lists them; it does not overwrite .cursor/skills.

root="$(cd "$(dirname "$0")/.." && pwd)"
cd "$root"

if [[ ! -d .agents/skills ]]; then
  echo "No .agents/skills — nothing to sync. Canonical skills are in .cursor/skills."
  exit 0
fi

echo "Skills under .agents/skills (gitignored). Merge into .cursor/skills, then delete .agents:"
find .agents/skills -name SKILL.md -print | sort
echo
echo "Typical homes:"
echo "  shadcn / vitest          -> .cursor/skills/stack/<name>/"
echo "  vercel-* / next-dev-loop -> .cursor/skills/stack/vercel/<name>/"
echo "  openspec*                -> .cursor/skills/specs/<name>/"
