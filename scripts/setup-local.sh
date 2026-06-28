#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BRANCH="${1:-cursor/design-taste-redesign-e29c}"

echo "→ Syncing branch: $BRANCH"
cd "$ROOT"
git fetch origin
git checkout "$BRANCH"
git pull origin "$BRANCH"

echo "→ Installing dependencies"
pnpm install

echo "→ Optional: install gstack design skills for Cursor"
if command -v bun >/dev/null 2>&1; then
  GSTACK_DIR="${GSTACK_DIR:-$HOME/gstack}"
  if [ ! -d "$GSTACK_DIR" ]; then
    git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git "$GSTACK_DIR"
  fi
  (cd "$GSTACK_DIR" && bun run gen:skill-docs --host cursor)
  mkdir -p "$HOME/.cursor/skills" "$ROOT/.cursor/skills"
  for d in "$GSTACK_DIR"/.cursor/skills/gstack*; do
    name="$(basename "$d")"
    ln -sfn "$d" "$HOME/.cursor/skills/$name"
    ln -sfn "$d" "$ROOT/.cursor/skills/$name"
  done
  echo "  Linked gstack skills to ~/.cursor/skills and .cursor/skills/"
else
  echo "  Skipped (install bun first: https://bun.sh)"
fi

echo ""
echo "Done. Start the site with:"
echo "  cd $ROOT && pnpm dev"
echo ""
echo "Open this folder in Cursor Desktop to use local skills (/design-review, /design-shotgun)."
