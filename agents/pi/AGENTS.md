# arc42 architecture documentation (Pi adapter)

Pi loads skills from `.pi/skills/` or `~/.pi/agent/skills/` (symlinks to a
central skill store are fine). Before architecture-documentation work, read
the relevant `SKILL.md`:

- `arc42-architecture` — writing/updating arc42 sections 1–12
- `arc42-init`, `arc42-review`, `arc42-lint`
- `arc42-ddd`, `togaf-architecture`, `solution-architecture`, `itsm-itil`, `diagram-mermaid`, `diagram-uml`, `diagram-c4`, `diagram-erd` — DDD work mapped into arc42

Rules that always apply:
- Read existing `docs/arc42/` files first; extend, never overwrite.
- Follow arc42 9.1.3-EN headings; optional sections stay empty rather than
  fabricated.
- Ask before assuming; unresolved answers become `TBD — needs <role>:
  <question>`.
- Use stable IDs (`QG`, `IF`, `BB`, `RS`, `INF`, `CON`, `ADR`, `QS`,
  `RISK` + `-n`) across sections and never renumber.
- Diagrams live in `docs/arc42/diagrams/` as text (Mermaid default).

Install: `./install.sh --target . --agent pi` (or with `--scope user` for
`~/.pi/agent/skills`).

License: CC BY-SA 4.0 © 2026 Georg Sinn <zwitschi82@gmail.com>.
