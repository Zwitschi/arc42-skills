# arc42 architecture documentation (Gemini CLI adapter)

When asked to create, update, review or lint software architecture
documentation, or to do Domain-Driven Design modelling, read the matching
skill from `.gemini/skills/<name>/SKILL.md` (or `~/.gemini/skills/`):

- `arc42-architecture`, `arc42-init`, `arc42-review`, `arc42-lint`,
  `arc42-ddd`, `togaf-architecture`, `solution-architecture`, `itsm-itil`, `diagram-mermaid`, `diagram-uml`, `diagram-c4`, `diagram-erd`.

Core rules:
- Read existing `docs/arc42/` content first; extend, never overwrite.
- Canonical structure: official arc42 template 9.1.3-EN; sections are
  optional and must not be padded with invented facts.
- Ask before assuming; use `TBD — needs <role>: <question>`.
- Stable IDs: `QG`, `IF`, `BB`, `RS`, `INF`, `CON`, `ADR`, `QS`, `RISK`
  with `-n`; never renumber.
- Diagrams: text files under `docs/arc42/diagrams/` (Mermaid default).

License: CC BY-SA 4.0 © 2026 Georg Sinn <zwitschi82@gmail.com>.
