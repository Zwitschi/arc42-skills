# arc42 architecture documentation (Codex adapter)

These instructions apply when working on software architecture documentation
or Domain-Driven Design modelling.

## Skills

Load the matching skill from `.agents/skills/<name>/SKILL.md` before writing:

- `arc42-architecture` — create/update any of the 12 arc42 sections
- `arc42-init` — scaffold from the canonical template
- `arc42-review` — content review
- `arc42-lint` — cross-section consistency checks
- `arc42-ddd`, `togaf-architecture`, `solution-architecture`, `itsm-itil`, `diagram-mermaid`, `diagram-uml`, `diagram-c4`, `diagram-erd` — DDD discovery, strategy, tactical model → arc42 sections

## Rules

1. Read `docs/arc42/` (or the user-specified path) before making changes.
2. Canonical structure is the official arc42 template 9.1.3-EN; every section
   is optional, so never pad empty sections.
3. Ask for missing facts; write `TBD — needs <role>: <question>` instead of
   inventing content.
4. Keep stable IDs (`QG-n`, `IF-n`, `BB-n`, `RS-n`, `INF-n`, `CON-n`,
   `ADR-n`, `QS-n`, `RISK-n`) consistent across sections; never renumber.
5. Diagrams are text files in `docs/arc42/diagrams/`, referenced from the
   section.
6. Report changed files, verified checks and open TBDs.

Install with `./install.sh --target . --agent codex` from the arc42-skills
repository.

License: CC BY-SA 4.0 © 2026 Georg Sinn <zwitschi82@gmail.com>.
