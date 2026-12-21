# ITSM / operations → arc42 mapping

| ITSM artifact                                                        | arc42 section                                                        |
| -------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Service purpose, users, business outcomes                            | 1.1 Requirements Overview; 1.3 Stakeholders                          |
| Availability, continuity, recovery targets                           | 1.2 Quality Goals; 10 Quality Requirements (`QS-n`)                  |
| Organizational/regulatory constraints, support-model limits          | 2 Architecture Constraints                                           |
| Service boundaries, external suppliers and channels                  | 3 Context and Scope                                                  |
| Operating model choices (single instance, backup strategy)           | 4 Solution Strategy and 9 Architecture Decisions                     |
| Services/components, dependencies, configuration items               | 5 Building Block View (`BB-n`)                                       |
| Incident-relevant flows and escalation paths                         | 6 Runtime View (`RS-n`); runbooks link                               |
| Hosts, networks, environments, monitoring points                     | 7 Deployment View (`INF-n`)                                          |
| Cross-cutting operational rules (logging, alerting, backup, secrets) | 8 Cross-cutting Concepts                                             |
| Change process, governance, tooling decisions                        | 9 Architecture Decisions (`ADR-n`)                                   |
| SLA/OLA/SLO targets and quality scenarios                            | 10 Quality Requirements (`QS-n`)                                     |
| Known errors, debts, single points of failure, continuity risks      | 11 Risks and Technical Debt (`RISK-n`)                               |
| Service and domain terms                                             | 12 Glossary                                                          |
| Service catalogue, practice register, runbooks (OP-x)                | Own site outside arc42; link to it from 1, 5 and 7: do not duplicate |

## Rules

- One fact, one home. Architecture docs describe the design; runbooks
  describe the procedure; practice pages link to both.
- If an operational change alters the architecture (host, dependency,
  recovery target), update the arc42 chapter in the same change.
- A new service enters the catalogue only with its practices linked and its
  owner named; a service without practice links is a finding, not an entry.
- Every SLA target in the catalogue should be traceable to a quality goal or
  scenario; gaps go to Section 11.
