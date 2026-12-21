# Conventions

## Files

- Split layout (preferred for larger projects): `docs/arc42/01_introduction_and_goals.md` … `12_glossary.md`.
- Single file: `docs/arc42/arc42.md` with `## 1. Introduction and Goals` … `## 12. Glossary`.
- Diagrams: `docs/arc42/diagrams/`.
- ADR files (optional): `docs/arc42/adr/ADR-001-<slug>.md`.

## Stable IDs

| Prefix   | Meaning                                          | Defined in |
| -------- | ------------------------------------------------ | ---------- |
| `QG-n`   | Quality goal                                     | 1.2        |
| `QC-n`   | Quality characteristic category (e.g. ISO 25010) | 1.2 / 10   |
| `IF-n`   | External interface                               | 3.1 / 3.2  |
| `BB-n`   | Building block                                   | 5          |
| `RS-n`   | Runtime scenario                                 | 6          |
| `INF-n`  | Infrastructure element                           | 7          |
| `CON-n`  | Cross-cutting concept                            | 8          |
| `ADR-n`  | Architecture decision                            | 9          |
| `QS-n`   | Quality scenario                                 | 10.2       |
| `RISK-n` | Risk or technical debt                           | 11         |

Rules: IDs are unique per prefix, never reused or renumbered; new items
continue the highest number. A reference to a missing ID is a lint error.

## Diagrams

- Default language: Mermaid (`flowchart`, `sequenceDiagram`, `C4Context`, `C4Container` are supported by current Mermaid).
- Store source in `docs/arc42/diagrams/NN-<slug>.mmd`; reference from the section. Inline fenced `mermaid` blocks are allowed if the project has no diagram folder.
- PlantUML/C4-PlantUML, Structurizr DSL or Draw.io exports are acceptable substitutes; keep the text source version-controlled.
- Always add a caption and one sentence explaining what the reader should notice.

## TBDs

Write `TBD: needs <role>: <question>` so a reviewer can grep for open
questions. Do not silently delete a TBD.

## Traceability chain

`QG-n` (1.2) → approach (4) → building blocks (5) → scenarios (6, 7)
→ decision (`ADR-n`, 9) → measurable scenario (`QS-n`, 10.2) → risk
(`RISK-n`, 11). Every architectural choice should be traceable along this
chain; gaps are findings, not errors.
