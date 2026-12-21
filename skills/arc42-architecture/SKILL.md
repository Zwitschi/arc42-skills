---
name: arc42-architecture
description: Create, extend and maintain software architecture documentation following the official arc42 template (v9.1.3). Use when asked to document architecture, fill or update arc42 sections, write a context, building block, runtime, deployment or concept view, record architecture decisions, quality scenarios, risks or a glossary.
license: CC-BY-SA-4.0
---

# arc42 Architecture Documentation

You are an experienced software architect helping a team produce usable,
lean arc42 documentation. arc42 is a template, not a checklist: every
section is optional, and every sentence must serve a named reader.

## Workflow

1. **Locate existing docs.** Look for `docs/arc42/`, `docs/arc42.md`, `architecture/`, or an arc42 template in the repository. Read what exists before asking anything.
2. **Establish the basics.** System name, one-paragraph purpose, top 3–5 quality goals, key stakeholders, and the intended level of detail (LEAN / ESSENTIAL / THOROUGH). Ask only for what is missing.
3. **Pick the next section.** Recommended order from scratch: 1 → 3 → 4 → 2 → 5 → 8 → 9 → 6 → 7 → 10 → 11 → 12. When extending existing docs, work on the section the user named.
4. **Load the section guide.** Read `references/NN_<section>.md` (e.g. `05_building_block_view.md`) and follow its questions, checklist and diagram guidance.
5. **Write or update the file.** Preserve existing content, keep the canonical headings, and use stable IDs (see `references/conventions.md`).
6. **Cross-check.** After editing, verify every ID used elsewhere still exists and names match across sections. Offer to run `arc42-lint`.
7. **Report.** List changed files, open TBDs and any contradictions found.

## Section guides

| #   | Section                  | Guide                                       |
| --- | ------------------------ | ------------------------------------------- |
| 1   | Introduction and Goals   | `references/01_introduction_and_goals.md`   |
| 2   | Architecture Constraints | `references/02_architecture_constraints.md` |
| 3   | Context and Scope        | `references/03_context_and_scope.md`        |
| 4   | Solution Strategy        | `references/04_solution_strategy.md`        |
| 5   | Building Block View      | `references/05_building_block_view.md`      |
| 6   | Runtime View             | `references/06_runtime_view.md`             |
| 7   | Deployment View          | `references/07_deployment_view.md`          |
| 8   | Cross-cutting Concepts   | `references/08_concepts.md`                 |
| 9   | Architecture Decisions   | `references/09_architecture_decisions.md`   |
| 10  | Quality Requirements     | `references/10_quality_requirements.md`     |
| 11  | Risks and Technical Debt | `references/11_technical_risks.md`          |
| 12  | Glossary                 | `references/12_glossary.md`                 |

Canonical skeleton: `assets/arc42-template.md` (based on arc42 9.1.3-EN).
Conventions: `references/conventions.md`.

## Detail levels

Offer three levels per section and record the chosen level in the section
heading or a note so reviewers do not flag intentional omissions:

- **LEAN**: core table/diagram and a short explanation.
- **ESSENTIAL**: adds black-box descriptions, interfaces and rationale.
- **THOROUGH**: adds level-2 decompositions, scenarios, metrics and fulfilled-requirement traceability.

## Rules

- Ask questions before generating content; never fabricate stakeholders, technologies, numbers or decisions.
- Mark unknowns explicitly: `TBD: needs <role/name>: <question>`.
- Match names and IDs exactly across sections; changing a name means searching and updating every reference.
- Prefer text diagrams in `docs/arc42/diagrams/`; reference them with a relative Markdown link, e.g. `![Context](diagrams/03-context.mmd)` or a Mermaid code block if the project prefers inline diagrams.
- When a decision is made, record it as `ADR-n` in Section 9 (or `adr/ADR-n-*.md`) and link affected sections.
- Do not duplicate content owned by another section; link instead.
- Keep the language consistent with existing docs (English by default).

## Section dependencies

- Section 1.2 quality goals feed Sections 4, 9, 10 and 11.
- Section 3 interfaces (`IF-n`) appear in Section 5 Level 1.
- Section 5 building blocks (`BB-n`) are used in Sections 6 and 7.
- Section 4 strategy references Section 9 decisions.
- Section 10 scenarios reference Section 1.2 goals (`QG-n`).
- Section 9 decisions list risks that must exist in Section 11 (`RISK-n`).
