---
name: togaf-architecture
description: Apply TOGAF (The Open Group Architecture Framework, 10th edition): ADM phases Preliminary through H, architecture domains, content framework, building blocks, principles and governance: and capture results in arc42 documentation and ADR records. Use for enterprise-architecture planning, capability/transition roadmaps, architecture governance or TOGAF-tailored work.
license: CC-BY-SA-4.0
---

# TOGAF Enterprise Architecture (adapted for arc42)

TOGAF is an enterprise-architecture framework: it provides a method (ADM),
content structure, building blocks, reference models and governance for
architecture at enterprise scale. arc42 is the project/solution document
format. Use TOGAF to run the work and arc42 to record the solution; keep one
home for every fact.

## When to use

- Enterprise or segment architecture: capability maps, target architecture,
  transition roadmaps, architecture principles.
- A programme needs ADM phase deliverables and governance checkpoints.
- Multiple solutions must be aligned under one architecture repository.
- The user names TOGAF, ADM, Architecture Board or architecture governance.

For a single system's 12-section documentation, use `arc42-architecture`.
For solution options and delivery roadmaps, pair with `solution-architecture`.

## TOGAF at a glance

| Concept                        | Meaning                                                                    |
| ------------------------------ | -------------------------------------------------------------------------- |
| Four domains                   | Business, Data, Application, Technology architecture                       |
| ADM                            | Iterative cycle: Preliminary, A–H, with Requirements Management throughout |
| Architecture Content Framework | Deliverables → artifacts → building blocks (catalogs, matrices, diagrams)  |
| Building blocks                | ABB = logical/reusable definition; SBB = concrete product/implementation   |
| Enterprise Continuum           | From generic foundation architectures to organization-specific ones        |
| Architecture Governance        | Principles, Architecture Board, compliance reviews, dispensation           |

TOGAF 10 (2022) splits the method into the TOGAF Standard (ADM and
fundamentals) and the TOGAF Series Guides; tailor the method to the
organization and say what was tailored.

## Workflow

1. **Establish scope and tailoring.** Which ADM phases are in scope, which
   architecture domains, which stakeholders, which repository, which
   deliverables? Record exclusions.
2. **Run the needed ADM phase(s)** using `references/adm-phases.md`. Never
   run all phases mechanically; skip or merge what adds no value and record
   the tailoring decision.
3. **Produce only deliverables the organization will use.** Prefer a few
   filled catalogs/matrices/diagrams over empty templates.
4. **Record decisions and principles.** Architecture principles have
   name, statement, rationale, implications. Real decisions become ADRs
   (`ADR-n`, Section 9 of arc42) and link to phase and stakeholder.
5. **Place results in arc42** with `references/arc42-mapping.md`:
   business/context → Chapters 1 and 3, data/application/technology
   architecture → Chapters 5 and 8, opportunity/solutions and migration
   planning → Chapters 4, 7 and 9, governance and compliance → Chapters 9
   and 11.
6. **Check governance** using `references/governance.md`: Architecture
   Board review, compliance, dispensations, exceptions.
7. **Report** created artifacts, phases covered, tailoring, open TBDs and
   governance status.

## Depth levels

- **LIGHT**: architecture vision, principles, capability map, one target
  and transition view. Fits a small organization.
- **STANDARD**: Phases A–D essentials, gap analysis, roadmap, governance
  checkpoints.
- **FULL**: phase deliverables A–H, Architecture Repository with ABB/SBB
  catalogues, formal governance.

## Rules

- TOGAF is a toolkit, not a mandate: tailor it and say so. Do not copy the
  whole TOGAF content framework into a project that needs one diagram.
- Separate problem space (business, data, application, technology domains)
  from implementation choices; ABBs before SBBs.
- Every architecture principle and governance exception is traceable to a
  stakeholder concern and a measurable outcome.
- No invented facts: mark gaps `TBD: needs <stakeholder>: <question>`.
- Follow the project's existing documentation style; keep tone factual and concise.
- Use stable IDs; reuse arc42 prefixes (`QG`, `IF`, `BB`, `ADR`, `QS`,
  `RISK`) for anything that enters arc42.

## References

- `references/adm-phases.md`: phases, purpose, key inputs/outputs.
- `references/arc42-mapping.md`: TOGAF deliverables ↔ arc42 sections.
- `references/governance.md`: principles, Architecture Board, compliance.
