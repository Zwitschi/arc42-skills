# arc42-skills

**Languages:** [English](README.md) · [Deutsch](README.de.md) · [Español](README.es.md)

An agent-agnostic skill set for producing and maintaining software architecture documentation with **arc42**, extended with **Domain-Driven Design (DDD)** modelling that lands in the right arc42 sections.

This is a fresh, clean-room skill set written from scratch by Georg Sinn <zwitschi82@gmail.com>. It is not a fork of any existing repository. See [Credits](#credits) for the material that informed its design.

## What is inside

| Skill                           | Purpose                                                                                                                                                    |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `skills/arc42-architecture/`    | Core skill: create, extend and maintain arc42 documentation. Contains a numbered guide for each of the 12 sections plus a ready-to-fill Markdown template. |
| `skills/arc42-init/`            | Scaffold a new arc42 document from the template (sections, IDs, diagram and optional ADR folders).                                                         |
| `skills/arc42-review/`          | Review one section or the whole document for completeness, consistency and quality.                                                                        |
| `skills/arc42-lint/`            | Check cross-section consistency mechanically (IDs, names, references).                                                                                     |
| `skills/arc42-ddd/`             | Facilitate strategic and tactical DDD, mapping every artefact to its arc42 section.                                                                        |
| `skills/togaf-architecture/`    | Run TOGAF 10 ADM phases (Preliminary, A–H), principles and architecture governance, placing results in arc42.                                              |
| `skills/solution-architecture/` | Shape a solution architecture: context, option evaluation, agreed solution and roadmap.                                                                    |
| `skills/itsm-itil/`             | Document IT service management with ITIL 4: dimensions, value chain, service catalogue, 34 practices, evidence-based maturity.                             |
| `skills/diagram-mermaid/`       | Mermaid views with the repository's diagram conventions and palette.                                                                                       |
| `skills/diagram-uml/`           | UML 2.5 class, sequence, state machine, activity, component, deployment, use case and package diagrams.                                                    |
| `skills/diagram-c4/`            | C4 System Context, Container, Component, Code, Dynamic and Deployment views.                                                                               |
| `skills/diagram-erd/`           | Entity–relationship diagrams at conceptual, logical and physical level.                                                                                    |

The canonical documentation structure follows the official [arc42 template](https://github.com/arc42/arc42-template), English edition **9.1.3** (November 2026).

## Repository layout

```text
arc42-skills/
├── .editorconfig              # editor settings
├── .gitignore                 # files excluded from git
├── .markdownlint-cli2.jsonc   # Markdown lint configuration
├── .prettierignore            # Prettier ignore list
├── .prettierrc                # Prettier formatting rules
├── AGENTS.md                  # agent-neutral instructions (single source of truth)
├── README.md                  # this file (English)
├── README.de.md               # German translation
├── README.es.md               # Spanish translation
├── LICENSE                    # CC BY-SA 4.0, Georg Sinn
├── install.sh                 # copy skills and adapters into a project for chosen agents
├── bin/arc42-skills.mjs       # npx CLI with the same options as install.sh (also native Windows)
├── package.json               # npm scripts for format, lint and check
├── package-lock.json
├── skills/                    # canonical skill definitions (portable SKILL.md format)
│   ├── arc42-architecture/
│   │   ├── SKILL.md
│   │   ├── references/        # 01…12 section guides, conventions, house style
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
    ├── README.md              # adapter overview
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

Skills are plain Markdown. You can copy them by hand, run the Bash installer (`install.sh`) or use the Node.js CLI via `npx`. The Bash script works on Linux, macOS and Windows (via WSL or Git Bash); the `npx` CLI works on Linux, macOS and Windows too, including native PowerShell. Manual Windows PowerShell copy instructions are below.

### npx (Node.js 18+)

The `npx` CLI accepts the same options as `install.sh`:

```bash
npx --yes github:Zwitschi/arc42-skills --target /path/to/project --agent all
```

After the package is published to npm, the shorter form works as well:

```bash
npx arc42-skills --target /path/to/project --agent all
```

For a user-level install, omit `--target` and add `--scope user` (for example `npx --yes github:Zwitschi/arc42-skills --scope user --agent openclaw`).

### Linux

```bash
cd /path/to/arc42-skills
./install.sh --target /path/to/project --agent all
```

Supported `--agent` values: `claude`, `codex`, `pi`, `openclaw`, `cursor`, `copilot`, `windsurf`, `gemini`, `generic`, `all`.

Options (identical for `install.sh` and the `npx` CLI):

- `--target <dir>` — project directory (required with `--scope project`; not needed with `--scope user`). Relative paths and `~` are resolved from your current shell.
- `--agent <id|all>` — one agent or all of them (default `all`).
- `--scope project|user` — install into the project (default) or the user's home configuration (`~/.claude/skills`, `~/.agents/skills`, `~/.pi/agent/skills`, `~/.gemini/skills`, `~/.cursor/skills`). `copilot` and `windsurf` have no standard user-level skills folder; the installer reports this and skips them, so use `--scope project` for those agents. For a user-level install, omit `--target`, e.g. `./install.sh --scope user --agent openclaw`.
- `--force` — overwrite existing files (default: skip them).

Both installers only create files inside the target project (or the named user skill folders). They never overwrite an existing architecture document.

### Windows

**Option 1 — WSL or Git Bash** (recommended, runs the same script):

```bash
# WSL
cd /mnt/c/path/to/arc42-skills
./install.sh --target /mnt/c/path/to/project --agent all

# Git Bash
cd /c/path/to/arc42-skills
./install.sh --target /c/path/to/project --agent claude
```

If the script is not executable, run it explicitly with `bash install.sh ...`. No administrator rights are needed. For a user-level install in Git Bash or WSL, omit `--target` and add `--scope user`, e.g. `./install.sh --scope user --agent openclaw`.

**Option 2 — Windows PowerShell** (native copy, no WSL required). Replace `C:\path\to\arc42-skills` with your checkout path and run from the project root:

```powershell
$src = "C:\path\to\arc42-skills"
New-Item -ItemType Directory -Force -Path .claude\skills | Out-Null
Copy-Item -Recurse -Force "$src\skills\*" .claude\skills\
Copy-Item "$src\agents\claude\CLAUDE.md" .\CLAUDE.md
```

Use the same pattern for other agents with the destinations from the [manual installation](#manual-installation) table — for example Codex or OpenClaw:

```powershell
$src = "C:\path\to\arc42-skills"
New-Item -ItemType Directory -Force -Path .agents\skills | Out-Null
Copy-Item -Recurse -Force "$src\skills\*" .agents\skills\
Copy-Item "$src\agents\codex\AGENTS.md" .\AGENTS.md
```

For Cursor, Copilot or Windsurf also create the rules folder and copy the adapter, e.g. `New-Item -ItemType Directory -Force .cursor\rules` then `Copy-Item "$src\agents\cursor\.cursor\rules\arc42-skills.mdc" .cursor\rules\`.

**Option 3 — npx (Node.js 18+)** (native PowerShell, no WSL or Git Bash required):

```powershell
npx --yes github:Zwitschi/arc42-skills --target C:\path\to\project --agent all
```

### macOS

macOS ships Bash 3.2; `install.sh` is compatible with it and needs no Homebrew packages:

```bash
cd /path/to/arc42-skills
bash ./install.sh --target ~/projects/my-app --agent all
```

If `./install.sh` reports `Permission denied` (for example after unzipping an archive), invoking it with `bash` as shown avoids changing permissions. Use `--scope user` to install into the user-level skills folders listed above instead of a project. If macOS Gatekeeper quarantined the download, clear it with `xattr -d com.apple.quarantine install.sh` or run from a normal git checkout. Alternatively, use the `npx` CLI: `npx --yes github:Zwitschi/arc42-skills --target ~/projects/my-app --agent all`.

### Manual installation

| Agent          | Put skills in                                                                  | Put adapter in                     |
| -------------- | ------------------------------------------------------------------------------ | ---------------------------------- |
| Claude Code    | `.claude/skills/`                                                              | `CLAUDE.md`                        |
| Codex          | `.agents/skills/`                                                              | `AGENTS.md`                        |
| Pi             | `.pi/skills/` (or `~/.pi/agent/skills`)                                        | `AGENTS.md`                        |
| OpenClaw       | `.agents/skills/` (or `~/.agents/skills/`; `~/.openclaw/skills/` symlink farm) | `AGENTS.md` in the agent workspace |
| Cursor         | `.cursor/skills/`                                                              | `.cursor/rules/arc42-skills.mdc`   |
| GitHub Copilot | `.github/skills/`                                                              | `.github/copilot-instructions.md`  |
| Windsurf       | `.windsurf/skills/`                                                            | `.windsurf/rules/arc42-skills.md`  |
| Gemini CLI     | `.gemini/skills/` (or `~/.gemini/skills`)                                      | `GEMINI.md`                        |
| Any other      | `.agents/skills/`                                                              | `AGENTS.md`                        |

## Documentation conventions

- Documents live in `docs/arc42/` (one file per section, `01_introduction_and_goals.md` … `12_glossary.md`) or as a single `docs/arc42/arc42.md`. Both layouts are supported.
- Diagrams are text-based and version-controlled (`mermaid` by default; PlantUML/C4, Structurizr or draw.io export are acceptable). Each diagram lives in `docs/arc42/diagrams/` and is referenced from the section, never inlined as a picture.
- Stable IDs enable cross-section checks:
  - `QG-1`: quality goals (Section 1.2)
  - `QC-1`: quality characteristics/categories (e.g. ISO 25010; Sections 1.2 and 10)
  - `QS-1`: quality scenarios (Section 10.2)
  - `IF-1`: external interfaces (Section 3)
  - `BB-1`: building blocks (Section 5)
  - `RS-1`: runtime scenarios (Section 6)
  - `INF-1`: infrastructure elements (Section 7)
  - `CON-1`: cross-cutting concepts (Section 8)
  - `ADR-1`: architecture decisions (Section 9)
  - `RISK-1`: risks and technical debt (Section 11)
- Sections are optional in arc42; the skill never invents content that stakeholders did not provide. Missing answers are recorded as `TBD` with the question that needs answering.

## Credits

Canonical structure:

- arc42 template: <https://github.com/arc42/arc42-template> (v9.1.3-EN, Nov 2026)
- TOGAF (The Open Group Architecture Framework): <https://en.wikipedia.org/wiki/TOGAF>
- Solution architecture: <https://en.wikipedia.org/wiki/Solution_architecture>
- IT service management: <https://en.wikipedia.org/wiki/IT_service_management>
- arc42 documentation: <https://docs.arc42.org>
- arc42 quality model: <https://quality.arc42.org>

Skill design references (ideas only; no text copied, credit to who credit is due):

- MonsieurBon/arc42-skill: <https://github.com/MonsieurBon/arc42-skill>
- MSiccDev/arc42-toolkit: <https://github.com/MSiccDev/arc42-toolkit>
- ForceInjection/domain-driven-design-skills: <https://github.com/ForceInjection/domain-driven-design-skills>
- deeparchi-ai/ddd-skill: <https://github.com/deeparchi-ai/ddd-skill>
- ddd-crew/ddd-starter-modelling-process: <https://github.com/ddd-crew/ddd-starter-modelling-process>
- ddd-crew/context-mapping: <https://github.com/ddd-crew/context-mapping>
- ddd-crew/domain-message-flow-modelling: <https://github.com/ddd-crew/domain-message-flow-modelling>
- salimramirez/agent-skills: <https://github.com/salimramirez/agent-skills>
- deeparchi-ai/togaf-skill: <https://github.com/deeparchi-ai/togaf-skill>
- bhubanmm/togaf-advisor: <https://github.com/bhubanmm/togaf-advisor>
- gauravs19/enterprise-architecture-skill: <https://github.com/gauravs19/enterprise-architecture-skill>
- Modular-Earth-LLC/solutions-architecture-agent: <https://github.com/Modular-Earth-LLC/solutions-architecture-agent>
- bouob/sysadmin-skills: <https://github.com/bouob/sysadmin-skills>

## License

[CC BY-SA 4.0](LICENSE) © 2026 Georg Sinn <zwitschi82@gmail.com>.
