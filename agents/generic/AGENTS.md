# arc42 architecture documentation (generic agent adapter)

Any agent that reads Markdown instructions can use these skills. Load the matching `SKILL.md` from `.agents/skills/<name>/SKILL.md`:

| Skill                                                                                                                                  | When                                            |
| -------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- |
| `arc42-architecture`                                                                                                                   | Create or update any of the 12 arc42 sections   |
| `arc42-init`                                                                                                                           | Scaffold a new arc42 document                   |
| `arc42-review`                                                                                                                         | Review completeness, accuracy, consistency      |
| `arc42-lint`                                                                                                                           | Check IDs and cross-section consistency         |
| `arc42-ddd`, `togaf-architecture`, `solution-architecture`, `itsm-itil`, `diagram-mermaid`, `diagram-uml`, `diagram-c4`, `diagram-erd` | DDD discovery/strategy/tactics → arc42 sections |

Always:

1. Read existing documentation under `docs/arc42/` (or the path the user gives) before editing; never overwrite user content.
2. Use the canonical arc42 structure (English edition 9.1.3). Sections are optional; omit empty ones rather than fabricating content.
3. Ask for missing facts. Write `TBD: needs <role>: <question>` for unknowns.
4. Use stable IDs (`QG-n`, `IF-n`, `BB-n`, `RS-n`, `INF-n`, `CON-n`, `ADR-n`, `QS-n`, `RISK-n`); reuse existing ones, never renumber.
5. Store diagrams as text in `docs/arc42/diagrams/` and reference them from the section.
6. Finish by reporting changed files, checks performed and open TBDs.

Install: `./install.sh --target . --agent generic`.

License: CC BY-SA 4.0 © 2026 Georg Sinn <zwitschi82@gmail.com>.
