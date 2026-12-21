# Where DDD artefacts belong in arc42

Use the project's existing files under `docs/arc42/`. If the DDD artefacts
are too large, keep working files under `docs/ddd/` and link them from the
arc42 sections: do not duplicate them.

| DDD artefact                                                            | arc42 section                                | How                                                                                           |
| ----------------------------------------------------------------------- | -------------------------------------------- | --------------------------------------------------------------------------------------------- |
| System purpose, business capabilities                                   | 1.1 Requirements Overview                    | Short capability list, link to discovery notes                                                |
| Quality goals affected by domain (consistency, scalability per context) | 1.2 Quality Goals                            | Add/refine `QG-n` with measures                                                               |
| Team ownership, mandated platforms, regulatory boundaries               | 2 Architecture Constraints                   | Organizational constraints                                                                    |
| Subdomains and how they are solved (custom/buy)                         | 4 Solution Strategy                          | Approach per subdomain type; link `ADR-n`                                                     |
| Bounded contexts as system parts                                        | 5.1 Building Block View                      | Each context is a Level-1 building block (`BB-n`) or a group of blocks; show responsibilities |
| Aggregates, entities, value objects, domain services                    | 5.2 Level 2 (and 8 Concepts)                 | Zoom into core contexts; name aggregates as building blocks; put model rules in 8 as concept  |
| Context interactions and integration patterns                           | 3.1 Business Context / 3.2 Technical Context | Contexts and external partners as partners; `IF-n` for exchanged contracts                    |
| Context map (including ACL/OHS/Published Language)                      | 5.1 diagram + 8 Cross-cutting Concepts       | Draw contexts as blocks; describe each pattern once as `CON-n`                                |
| Domain events and message flows                                         | 6 Runtime View                               | One scenario (`RS-n`) per key event flow; sequence diagram across contexts                    |
| Context deployment / shared infrastructure                              | 7 Deployment View                            | Map contexts to `INF-n` elements                                                              |
| Context boundary and integration-pattern choices                        | 9 Architecture Decisions                     | `ADR-n` per boundary/pattern, with alternatives and consequences                              |
| Ubiquitous language per context                                         | 12 Glossary                                  | Term + definition + context; note context-specific meanings                                   |
| Hot spots, model/consistency risks, migration debt                      | 11 Risks and Technical Debt                  | `RISK-n` with mitigation; link from affected ADRs                                             |
| Domain quality attributes (consistency, auditability)                   | 10 Quality Requirements                      | Concrete `QS-n` linked to `QG-n`                                                              |

## Suggested order when documenting DDD results

1. Subdomains and bounded contexts → Section 5.1 (blocks) and Section 4.
2. Context map edges → Section 3 interfaces, Section 5 diagram, ADRs in 9.
3. Ubiquitous language → Section 12 immediately.
4. Core aggregate models → Section 5.2 and Section 8 concepts.
5. Key event flows → Section 6.
6. Hot spots and open decisions → ADRs (9) and risks (11).

## Traceability check

For each core context: `QG-n` → `BB-n` (context) → `RS-n` (key flow) →
`ADR-n` (boundary/pattern) → `RISK-n`. Report any gap.
