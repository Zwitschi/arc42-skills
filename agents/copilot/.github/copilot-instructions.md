# arc42 architecture documentation (GitHub Copilot adapter)

For architecture documentation and Domain-Driven Design tasks, use the
skills in `.github/skills/<name>/SKILL.md`:

- `arc42-architecture` — write/update arc42 sections 1–12
- `arc42-init` — scaffold the arc42 template
- `arc42-review` — review quality and completeness
- `arc42-lint` — check cross-section ID consistency
- `arc42-ddd`, `togaf-architecture`, `solution-architecture`, `itsm-itil`, `diagram-mermaid`, `diagram-uml`, `diagram-c4`, `diagram-erd` — DDD modelling mapped to arc42 sections

Rules:
- Read existing `docs/arc42/` content first; do not overwrite it.
- Follow the official arc42 template (English 9.1.3) headings; skip empty
  optional sections instead of inventing text.
- Ask for facts you do not have; use `TBD — needs <role>: <question>`.
- Use stable IDs (`QG-n`, `IF-n`, `BB-n`, `RS-n`, `INF-n`, `CON-n`,
  `ADR-n`, `QS-n`, `RISK-n`) and never renumber them.
- Diagrams are text under `docs/arc42/diagrams/`, referenced from sections.

Install with `./install.sh --target . --agent copilot`.

License: CC BY-SA 4.0 © 2026 Georg Sinn <zwitschi82@gmail.com>.
