# arc42-skills

An agent-agnostic skill set for producing and maintaining software
architecture documentation with **arc42**, extended with **Domain-Driven
Design (DDD)** modelling that lands in the right arc42 sections.

This is a fresh, clean-room skill set written from scratch. It is not a fork
of any existing repository. See [Sources and inspiration](#sources-and-inspiration)
for the material that informed its design.

## What is inside

| Skill | Purpose |
| --- | --- |
| `skills/arc42-architecture/` | Core skill: create, extend and maintain arc42 documentation. Contains a numbered guide for each of the 12 sections plus a ready-to-fill Markdown template. |
| `skills/arc42-init/` | Scaffold a new arc42 document from the template (sections, IDs, diagram folder). |
| `skills/arc42-review/` | Review one section or the whole document for completeness, consistency and quality. |
| `skills/arc42-lint/` | Check cross-section consistency mechanically (IDs, names, references). |
| `skills/arc42-ddd/` | Facilitate strategic and tactical DDD, mapping every artefact to its arc42 section. |
| `skills/togaf-architecture/` | Run TOGAF 10 ADM phases (Preliminary, A–H), principles and architecture governance, placing results in arc42. |
| `skills/solution-architecture/` | Shape a solution architecture: context, option evaluation, agreed solution and roadmap. |
| `skills/itsm-itil/` | Document IT service management with ITIL 4: dimensions, value chain, service catalogue, 34 practices, evidence-based maturity. |
| `skills/diagram-mermaid/` | Mermaid views with the repository's diagram conventions and palette. |
| `skills/diagram-uml/` | UML 2.5 class, sequence, state, activity, component and deployment diagrams. |
| `skills/diagram-c4/` | C4 Context, Container, Component, Dynamic and Deployment views. |
| `skills/diagram-erd/` | Entity–relationship diagrams at conceptual, logical and physical level. |

The canonical documentation structure follows the official
[arc42 template](https://github.com/arc42/arc42-template), English edition
**9.1.3** (November 2026).

## Repository layout

```
arc42-skills/
├── AGENTS.md                  # agent-neutral instructions (single source of truth)
├── README.md
├── LICENSE                    # CC BY-SA 4.0, Georg Sinn
├── install.sh                 # copy/symlink skills into a project for chosen agents
├── skills/                    # canonical skill definitions (portable SKILL.md format)
│   ├── arc42-architecture/
│   │   ├── SKILL.md
│   │   ├── references/01…12   # section-by-section guidance
│   │   └── assets/arc42-template.md
│   ├── arc42-init/
│   ├── arc42-review/
│   ├── arc42-lint/
│   ├── arc42-ddd/
│   ├── togaf-architecture/
│   ├── solution-architecture/
│   ├── itsm-itil/
│   ├── diagram-mermaid/
│   ├── diagram-uml/
│   ├── diagram-c4/
│   └── diagram-erd/
└── agents/                    # thin adapters per agent framework
    ├── claude/                # CLAUDE.md + Claude Code plugin manifest
    ├── codex/                 # AGENTS.md
    ├── pi/                    # AGENTS.md
    ├── openclaw/              # AGENTS.md + skill bridge
    ├── cursor/                # .cursor/rules/*.mdc
    ├── copilot/               # .github/copilot-instructions.md
    ├── windsurf/              # .windsurf/rules/*.md
    ├── gemini/                # GEMINI.md
    └── generic/               # AGENTS.md for any other agent
```

## Install

Skills are plain Markdown. You can copy them by hand or let the installer do it:

```bash
./install.sh --target /path/to/project --agent all
```

Supported `--agent` values: `claude`, `codex`, `pi`, `openclaw`, `cursor`,
`copilot`, `windsurf`, `gemini`, `generic`, `all`.

The installer only creates files inside the target project (or, with
`--scope user`, in the user's home configuration). It never overwrites an
existing architecture document.

### Manual installation

| Agent | Put skills in | Put adapter in |
| --- | --- | --- |
| Claude Code | `.claude/skills/` | `CLAUDE.md` |
| Codex | `.agents/skills/` | `AGENTS.md` |
| Pi | `.pi/skills/` (or `~/.pi/agent/skills`) | `AGENTS.md` |
| OpenClaw | `~/.openclaw/skills/` (symlink farm) | `AGENTS.md` in the agent workspace |
| Cursor | `.cursor/skills/` | `.cursor/rules/arc42-skills.mdc` |
| GitHub Copilot | `.github/skills/` | `.github/copilot-instructions.md` |
| Windsurf | `.windsurf/skills/` | `.windsurf/rules/arc42-skills.md` |
| Gemini CLI | `.gemini/skills/` (or `~/.gemini/skills`) | `GEMINI.md` |
| Any other | `.agents/skills/` | `AGENTS.md` |

## Documentation conventions

- Documents live in `docs/arc42/` (one file per section,
  `01_introduction_and_goals.md` … `12_glossary.md`) or as a single
  `docs/arc42/arc42.md`. Both layouts are supported.
- Diagrams are text-based and version-controlled (`mermaid` by default;
  PlantUML/C4, Structurizr or draw.io export are acceptable). Each diagram
  lives in `docs/arc42/diagrams/` and is referenced from the section, never
  inlined as a picture.
- Stable IDs enable cross-section checks:
  - `QC-1`, `QG-1` — quality goals (Section 1.2)
  - `QS-1` — quality scenarios (Section 10.2)
  - `IF-1` — external interfaces (Section 3)
  - `BB-1` — building blocks (Section 5)
  - `RS-1` — runtime scenarios (Section 6)
  - `INF-1` — infrastructure elements (Section 7)
  - `CON-1` — cross-cutting concepts (Section 8)
  - `ADR-1` — architecture decisions (Section 9)
  - `RISK-1` — risks and technical debt (Section 11)
- Sections are optional in arc42; the skill never invents content that
  stakeholders did not provide. Missing answers are recorded as `TBD` with
  the question that needs answering.

## Sources and inspiration

Canonical structure:
- arc42 template — https://github.com/arc42/arc42-template (v9.1.3-EN, Nov 2026)
- TOGAF (The Open Group Architecture Framework) — https://en.wikipedia.org/wiki/TOGAF
- Solution architecture — https://en.wikipedia.org/wiki/Solution_architecture
- IT service management — https://en.wikipedia.org/wiki/IT_service_management
- arc42 documentation — https://docs.arc42.org
- arc42 quality model — https://quality.arc42.org

Skill design references (ideas only; no text copied):
- MonsieurBon/arc42-skill — https://github.com/MonsieurBon/arc42-skill
- MSiccDev/arc42-toolkit — https://github.com/MSiccDev/arc42-toolkit
- ForceInjection/domain-driven-design-skills — https://github.com/ForceInjection/domain-driven-design-skills
- deeparchi-ai/ddd-skill — https://github.com/deeparchi-ai/ddd-skill
- ddd-crew/ddd-starter-modelling-process — https://github.com/ddd-crew/ddd-starter-modelling-process
- ddd-crew/context-mapping — https://github.com/ddd-crew/context-mapping
- ddd-crew/domain-message-flow-modelling — https://github.com/ddd-crew/domain-message-flow-modelling
- salimramirez/agent-skills — https://github.com/salimramirez/agent-skills
- deeparchi-ai/togaf-skill — https://github.com/deeparchi-ai/togaf-skill
- bhubanmm/togaf-advisor — https://github.com/bhubanmm/togaf-advisor
- gauravs19/enterprise-architecture-skill — https://github.com/gauravs19/enterprise-architecture-skill
- Modular-Earth-LLC/solutions-architecture-agent — https://github.com/Modular-Earth-LLC/solutions-architecture-agent
- bouob/sysadmin-skills — https://github.com/bouob/sysadmin-skills

## License

[CC BY-SA 4.0](LICENSE) © 2026 Georg Sinn <zwitschi82@gmail.com>.
