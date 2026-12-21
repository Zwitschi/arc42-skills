# arc42 architecture documentation (OpenClaw adapter)

In OpenClaw, skills are directories that contain a `SKILL.md`. Install the arc42 skills into the agent's skills folder (for example `~/.openclaw/skills/` or a workspace `skills/` directory) as symlinks to the central store, or copy them in:

```bash
./install.sh --target . --agent openclaw --scope project
```

Available skills and when to load them:

| Skill                                                         | Trigger                                                           |
| ------------------------------------------------------------- | ----------------------------------------------------------------- |
| `arc42-architecture`                                          | Any request to write, extend or explain arc42 sections            |
| `arc42-init`                                                  | "Create the arc42 doc/template"                                   |
| `arc42-review`                                                | "Review my architecture documentation"                            |
| `arc42-lint`                                                  | "Check consistency / IDs in the docs"                             |
| `arc42-ddd`                                                   | "Design the domain / bounded contexts / context map / aggregates" |
| `togaf-architecture`                                          | "Enterprise architecture / ADM / architecture governance"         |
| `solution-architecture`                                       | "Solution options, agreed solution, roadmap"                      |
| `itsm-itil`                                                   | "Service catalogue, ITIL practices, incidents, SLAs"              |
| `diagram-mermaid`, `diagram-uml`, `diagram-c4`, `diagram-erd` | "Draw or review a diagram"                                        |

Operating rules:

1. Read existing documentation before writing. Never overwrite user content.
2. Canonical structure: arc42 9.1.3-EN. All sections optional; no filler.
3. Ask for missing facts; record `TBD: needs <role>: <question>`.
4. Keep stable IDs consistent across sections (`QG`, `IF`, `BB`, `RS`, `INF`, `CON`, `ADR`, `QS`, `RISK`); never renumber.
5. Diagrams: text files under `docs/arc42/diagrams/`, referenced from the section.
6. Report changed files, checks run and open TBDs. No external publishing.

License: CC BY-SA 4.0 © 2026 Georg Sinn <zwitschi82@gmail.com>.
