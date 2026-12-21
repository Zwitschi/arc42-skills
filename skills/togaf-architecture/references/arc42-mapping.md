# TOGAF → arc42 mapping

One home per fact. arc42 is the solution record; the TOGAF repository holds
enterprise-level catalogs and roadmaps that arc42 chapters link to.

| TOGAF artifact                                             | arc42 section                                                                       |
| ---------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Architecture vision, business goals, capability assessment | 1.1 Requirements Overview, 1.2 Quality Goals                                        |
| Stakeholder map, concerns                                  | 1.3 Stakeholders                                                                    |
| Architecture principles, standards, org constraints        | 2 Architecture Constraints                                                          |
| Business context, value streams, external partners         | 3 Context and Scope                                                                 |
| Tailored method, buy/build, guiding principles             | 4 Solution Strategy                                                                 |
| Business/application/data architecture building blocks     | 5 Building Block View (contexts as blocks, apps as blocks, data stores in concepts) |
| Data entities, ownership, master data rules                | 8 Cross-cutting Concepts (or 5.2 when a data architecture view)                     |
| Technology standards, infrastructure catalogues            | 7 Deployment View                                                                   |
| Interfaces catalogue and application communication         | 3.2 Technical Context and 5.1 interfaces (`IF-n`)                                   |
| Solution options, work packages, transition architectures  | 4 Solution Strategy, 9 Architecture Decisions, 11 Risks                             |
| Implementation and migration roadmap, milestones           | 7 Deployment View (optional roadmap subsection) and 11 Risks                        |
| Architecture compliance review, exemption                  | 9 Architecture Decisions (`ADR-n`), 11 Risks                                        |
| Architecture change requests                               | 9 Architecture Decisions; change log                                                |
| ABB/SBB catalogues                                         | 5 Building Block View (`BB-n`), with vendor/product SBB references                  |

## Rules

- Give each arc42 building block an ID and, where useful, a TOGAF domain
  tag (business/application/data/technology) and an ABB/SBB indicator.
- Do not duplicate the enterprise catalogue; link to its entry.
- Roadmaps belong in a planning document if the project has one; arc42
  links to it from Section 4 or 7 and records the decision in Section 9.
- Tailoring decisions (phases skipped, deliverables omitted) go into
  Section 2 (constraint) or an ADR, not into a hidden note.
