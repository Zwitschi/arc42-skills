# arc42 architecture documentation (Claude Code adapter)

Use the arc42 skills in `.claude/skills/` whenever the user asks to create,
extend, review or lint software architecture documentation, or to run
Domain-Driven Design modelling for architecture docs.

Skills: `arc42-architecture`, `arc42-init`, `arc42-review`, `arc42-lint`,
`arc42-ddd`, `togaf-architecture`, `solution-architecture`, `itsm-itil`, `diagram-mermaid`, `diagram-uml`, `diagram-c4`, `diagram-erd`.

Key rules:
- Read existing docs under `docs/arc42/` first; never overwrite user text.
- Canonical structure: arc42 9.1.3-EN. Sections are optional; keep only
  what has content or a TBD.
- Ask before assuming; record unknowns as `TBD — needs <role>: <question>`.
- Use stable IDs (`QG-n`, `IF-n`, `BB-n`, `RS-n`, `INF-n`, `CON-n`,
  `ADR-n`, `QS-n`, `RISK-n`); never renumber.
- Diagrams go in `docs/arc42/diagrams/` as text (Mermaid by default).
- DDD results map into arc42 sections per `skills/arc42-ddd/references/arc42-mapping.md`.

If `.claude/skills/` is not populated, install from the arc42-skills repository
with `./install.sh --target . --agent claude`.

License: CC BY-SA 4.0 © 2026 Georg Sinn <zwitschi82@gmail.com>.
