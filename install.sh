#!/usr/bin/env bash
# Install arc42-skills into a project (or user config) for one or more agents.
# Usage: ./install.sh [--scope project|user] [--target <dir>] [--agent <id|all>] [--force]
set -euo pipefail

usage() {
  cat <<'EOF'
Usage: ./install.sh [--scope project|user] [--target <dir>] [--agent <id|all>] [--force]

Options:
  --target <dir>        Project directory (required with --scope project).
  --agent <id|all>      Agent adapter(s) to install (default: all).
  --scope project|user  Install into the project (default) or the user config.
  --force               Overwrite existing files (default: skip them).
  -h, --help            Show this help.
EOF
}

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TARGET=""
AGENT="all"
SCOPE="project"
FORCE=0

require_value() { # flag, value
  if [[ $# -lt 2 || -z "$2" ]]; then
    echo "Error: $1 requires a value" >&2
    exit 2
  fi
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target) require_value "$1" "${2:-}"; TARGET="$2"; shift 2 ;;
    --agent) require_value "$1" "${2:-}"; AGENT="$2"; shift 2 ;;
    --scope) require_value "$1" "${2:-}"; SCOPE="$2"; shift 2 ;;
    --force) FORCE=1; shift ;;
    -h|--help) usage; exit 0 ;;
    *) echo "Unknown argument: $1" >&2; usage >&2; exit 2 ;;
  esac
done

case "$SCOPE" in
  project|user) ;;
  *) echo "Error: --scope must be 'project' or 'user'" >&2; exit 2 ;;
esac

if [[ "$SCOPE" == "project" ]]; then
  [[ -n "$TARGET" ]] || { echo 'Error: --target is required with --scope project' >&2; exit 2; }
  mkdir -p "$TARGET"
  TARGET="$(cd "$TARGET" && pwd)"
fi

WROTE=0; SKIPPED=0
copy_file() { # src dest
  local src="$1" dest="$2"
  if [[ -e "$dest" && $FORCE -eq 0 ]]; then
    SKIPPED=$((SKIPPED+1)); return
  fi
  mkdir -p "$(dirname "$dest")"
  if [[ -e "$dest" ]]; then rm -rf "$dest"; fi
  cp -R "$src" "$dest"
  WROTE=$((WROTE+1))
}
copy_skills() { # dest-skills-dir
  local dest="$1" skill src
  for skill in "$ROOT"/skills/*/; do
    src="${skill%/}"
    copy_file "$src" "$dest/$(basename "$src")"
  done
}
install_project() { # agent-id
  local id="$1"
  case "$id" in
    claude)   copy_skills "$TARGET/.claude/skills"; copy_file "$ROOT/agents/claude/CLAUDE.md" "$TARGET/CLAUDE.md"; copy_file "$ROOT/agents/claude/.claude-plugin" "$TARGET/.claude-plugin" ;;
    codex)    copy_skills "$TARGET/.agents/skills"; copy_file "$ROOT/agents/codex/AGENTS.md" "$TARGET/AGENTS.md" ;;
    pi)       copy_skills "$TARGET/.pi/skills"; copy_file "$ROOT/agents/pi/AGENTS.md" "$TARGET/AGENTS.md" ;;
    openclaw) copy_skills "$TARGET/.agents/skills"; copy_file "$ROOT/agents/openclaw/AGENTS.md" "$TARGET/AGENTS.md" ;;
    cursor)   copy_skills "$TARGET/.cursor/skills"; copy_file "$ROOT/agents/cursor/.cursor/rules/arc42-skills.mdc" "$TARGET/.cursor/rules/arc42-skills.mdc" ;;
    copilot)  copy_skills "$TARGET/.github/skills"; copy_file "$ROOT/agents/copilot/.github/copilot-instructions.md" "$TARGET/.github/copilot-instructions.md" ;;
    windsurf) copy_skills "$TARGET/.windsurf/skills"; copy_file "$ROOT/agents/windsurf/.windsurf/rules/arc42-skills.md" "$TARGET/.windsurf/rules/arc42-skills.md" ;;
    gemini)   copy_skills "$TARGET/.gemini/skills"; copy_file "$ROOT/agents/gemini/GEMINI.md" "$TARGET/GEMINI.md" ;;
    generic)  copy_skills "$TARGET/.agents/skills"; copy_file "$ROOT/agents/generic/AGENTS.md" "$TARGET/AGENTS.md" ;;
    *) echo "Unknown agent: $id" >&2; exit 2 ;;
  esac
}
install_user() { # agent-id -> skills only
  local id="$1"
  case "$id" in
    claude)   copy_skills "$HOME/.claude/skills" ;;
    codex|openclaw|generic) copy_skills "$HOME/.agents/skills" ;;
    pi)       copy_skills "$HOME/.pi/agent/skills" ;;
    gemini)   copy_skills "$HOME/.gemini/skills" ;;
    cursor)   copy_skills "$HOME/.cursor/skills" ;;
    copilot|windsurf) echo "Agent $id has no standard user-level skills folder; use --scope project" >&2 ;;
    *) echo "Unknown agent: $id" >&2; exit 2 ;;
  esac
}

if [[ "$AGENT" == "all" ]]; then
  AGENTS="claude codex pi openclaw cursor copilot windsurf gemini generic"
else
  AGENTS="$AGENT"
fi

for a in $AGENTS; do
  if [[ "$SCOPE" == "project" ]]; then install_project "$a"; else install_user "$a"; fi
done

echo "arc42-skills installed: $WROTE written, $SKIPPED skipped (existing)."
if [[ $SKIPPED -gt 0 && $FORCE -eq 0 ]]; then echo 'Use --force to overwrite skipped files.'; fi
echo "Next: read Section 1 and fill docs/arc42/01_introduction_and_goals.md"
