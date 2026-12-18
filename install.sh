#!/usr/bin/env bash
# Link the craftui skill into your agent's skills folder, so `git pull` updates it.
#
#   ./install.sh              # Claude Code (~/.claude/skills)
#   ./install.sh --codex      # Codex (~/.codex/skills)
#   ./install.sh --all-agents # both
#   ./install.sh --uninstall  # remove the links this script made
set -euo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC="$REPO/skills/craftui"
targets=()
mode=install

for arg in "$@"; do
  case "$arg" in
    --claude) targets+=("$HOME/.claude/skills") ;;
    --codex) targets+=("$HOME/.codex/skills") ;;
    --all-agents) targets+=("$HOME/.claude/skills" "$HOME/.codex/skills") ;;
    --uninstall) mode=uninstall ;;
    -h|--help) sed -n '2,8p' "${BASH_SOURCE[0]}"; exit 0 ;;
    *) echo "unknown option: $arg" >&2; exit 2 ;;
  esac
done
[[ ${#targets[@]} -eq 0 ]] && targets=("$HOME/.claude/skills")

for dir in "${targets[@]}"; do
  link="$dir/craftui"
  if [[ $mode == uninstall ]]; then
    if [[ -L "$link" ]]; then rm "$link" && echo "removed $link"; fi
    continue
  fi
  mkdir -p "$dir"
  if [[ -e "$link" && ! -L "$link" ]]; then
    echo "skip $link: a folder with that name already exists" >&2
    continue
  fi
  ln -sfn "$SRC" "$link"
  echo "linked $link -> $SRC"
done
