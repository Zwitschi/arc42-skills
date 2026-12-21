# Solution architecture → arc42 mapping

| Solution-architecture artifact                                         | arc42 section                                                                |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| Problem, business outcome, scope, requirements                         | 1.1 Requirements Overview                                                    |
| Success measures and quality goals                                     | 1.2 Quality Goals                                                            |
| Stakeholders and their concerns                                        | 1.3 Stakeholders                                                             |
| Constraints: mandated tech, budget, timeline, compliance, EA standards | 2 Architecture Constraints                                                   |
| Solution context: actors, external systems, boundaries                 | 3 Context and Scope                                                          |
| Solution vision, guiding decisions                                     | 4 Solution Strategy                                                          |
| Chosen architecture: components, responsibilities, interfaces          | 5 Building Block View                                                        |
| Key flows and interactions                                             | 6 Runtime View                                                               |
| Technology mapping, environments, rollout topology                     | 7 Deployment View                                                            |
| Cross-cutting rules (security, observability, data)                    | 8 Cross-cutting Concepts                                                     |
| Option evaluation outcome and other decisions                          | 9 Architecture Decisions (`ADR-n`)                                           |
| Non-functional requirements as scenarios                               | 10 Quality Requirements (`QS-n`)                                             |
| Unproven assumptions, option risks, delivery risks                     | 11 Risks and Technical Debt (`RISK-n`)                                       |
| Business and technical terms                                           | 12 Glossary                                                                  |
| Implementation roadmap, work packages, milestones                      | Keep in the project plan; link from 4/7 and record committed dates in 9 or 7 |
| Transition architectures                                               | 7 Deployment View (transition subsection) or roadmap; record in 9            |

## Checklist before calling a solution design done

- [ ] Business outcome and success measures are explicit.
- [ ] Scope and out-of-scope are stated.
- [ ] At least two options were genuinely compared with evidence.
- [ ] Chosen option has an accepted ADR with status/date/owner.
- [ ] Solution is described in Section 5 with interfaces from Section 3.
- [ ] Quality goals have measurable scenarios (Section 10).
- [ ] Risks and open points have owners or TBD markers.
- [ ] Roadmap exists outside arc42 or is linked from it: one home.
