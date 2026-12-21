# Agent adapters

Each folder contains the thin framework-specific adapter for the canonical
skills in `../skills/`. The rules are identical everywhere; only the file
location and trigger syntax differ.

| Agent          | Adapter                                                 | Skill folder                                            |
| -------------- | ------------------------------------------------------- | ------------------------------------------------------- |
| Claude Code    | `claude/CLAUDE.md`, `claude/.claude-plugin/plugin.json` | `.claude/skills/`                                       |
| Codex          | `codex/AGENTS.md`                                       | `.agents/skills/`                                       |
| Pi             | `pi/AGENTS.md`                                          | `.pi/skills/` or `~/.pi/agent/skills/`                  |
| OpenClaw       | `openclaw/AGENTS.md`                                    | `.agents/skills/` or `~/.openclaw/skills/` symlink farm |
| Cursor         | `cursor/.cursor/rules/arc42-skills.mdc`                 | `.cursor/skills/`                                       |
| GitHub Copilot | `copilot/.github/copilot-instructions.md`               | `.github/skills/`                                       |
| Windsurf       | `windsurf/.windsurf/rules/arc42-skills.md`              | `.windsurf/skills/`                                     |
| Gemini CLI     | `gemini/GEMINI.md`                                      | `.gemini/skills/`                                       |
| Any other      | `generic/AGENTS.md`                                     | `.agents/skills/`                                       |

Install all adapters into a project:

```bash
./install.sh --target /path/to/project --agent all
```

Or with the Node.js CLI:

```bash
npx --yes github:Zwitschi/arc42-skills --target /path/to/project --agent all
```

Only one agent: `--agent claude`. For the user's home configuration:
`--scope user --agent openclaw`. Existing files are skipped unless
`--force` is given.
