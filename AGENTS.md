# arc42 architecture documentation: agent instructions

This file is agent-agnostic. Agent-specific adapters in `agents/` add only
framework syntax; the rules below are the single source of truth.

## When to use these skills

Use the arc42 skills when asked to create, extend, review or lint software
architecture documentation, to fill an arc42 template, or to run Domain-Driven
Design modelling that should be captured in architecture documentation.

## How skills are organised

Skills live in `skills/<skill-name>/SKILL.md` in the portable agent-skill
format (YAML frontmatter with `name` and `description`, then Markdown
instructions). Reference material lives in `references/`, assets in `assets/`.
Load `SKILL.md` first; open reference files only when that section is needed
(progressive disclosure).

| Skill                   | Use for                                                       |
| ----------------------- | ------------------------------------------------------------- |
| `arc42-architecture`    | Writing or updating sections 1–12                             |
| `arc42-init`            | Creating an empty arc42 document from the template            |
| `arc42-review`          | Reviewing content and quality                                 |
| `arc42-lint`            | Checking cross-section ID consistency                         |
| `arc42-ddd`             | DDD discovery, strategic and tactical design, mapped to arc42 |
| `togaf-architecture`    | TOGAF 10 ADM phases, principles, governance → arc42           |
| `solution-architecture` | Solution context, option evaluation, agreed solution, roadmap |
| `itsm-itil`             | ITIL 4 service management, practices, catalogue, maturity     |
| `diagram-mermaid`       | Mermaid diagrams (default notation)                           |
| `diagram-uml`           | UML 2.5 diagrams                                              |
| `diagram-c4`            | C4 model views                                                |
| `diagram-erd`           | Entity–relationship diagrams                                  |

## Base rules

1. Read the existing documentation before writing anything. Never overwrite user content; extend it.
2. Ask before assuming. Record unanswered questions as `TBD` with the exact question and who can answer it; do not invent facts, names or numbers.
3. Canonical structure is the official arc42 template, English edition 9.1.3 (see `skills/arc42-architecture/assets/arc42-template.md`).
4. Use stable IDs (`IF-1`, `BB-1`, `ADR-1`, `QS-1`, `RISK-1`, …) so sections can be cross-checked. Never renumber existing IDs; add new ones.
5. Diagrams are text-based, stored under `docs/arc42/diagrams/` and referenced from sections. Mermaid is the default; do not depend on a proprietary format.
6. Keep the documentation lean: every section is optional, every statement should be useful to a named stakeholder. Skip what adds nothing.
7. Links flow from quality goals (1.2) to solution strategy (4), building blocks (5), scenarios (6, 7), decisions (9) and quality scenarios (10).
8. Cite the file paths you changed in your final reply and list open TBDs.

## Documentation layout

- Split sections: `docs/arc42/01_introduction_and_goals.md` … `docs/arc42/12_glossary.md`, optional `README.md` index.
- Single file: `docs/arc42/arc42.md` with `## 1. Introduction and Goals` … `## 12. Glossary`.
- Diagrams: `docs/arc42/diagrams/`.
- Architecture decisions: either in Section 9 or as ADR files in `docs/arc42/adr/ADR-001-*.md` and referenced from Section 9.

## Agent adapters

Copy the adapter for your agent into the project (or home directory):

| Agent          | File                                              |
| -------------- | ------------------------------------------------- |
| Claude Code    | `agents/claude/CLAUDE.md`                         |
| Codex          | `agents/codex/AGENTS.md`                          |
| Pi             | `agents/pi/AGENTS.md`                             |
| OpenClaw       | `agents/openclaw/AGENTS.md`                       |
| Cursor         | `agents/cursor/.cursor/rules/arc42-skills.mdc`    |
| GitHub Copilot | `agents/copilot/.github/copilot-instructions.md`  |
| Windsurf       | `agents/windsurf/.windsurf/rules/arc42-skills.md` |
| Gemini CLI     | `agents/gemini/GEMINI.md`                         |
| Generic        | `agents/generic/AGENTS.md`                        |

Or run `./install.sh --target <project> --agent <id|all>`.

## License

CC BY-SA 4.0 © 2026 Georg Sinn <zwitschi82@gmail.com>. Include attribution
when redistributing.
