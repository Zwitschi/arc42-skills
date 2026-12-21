# TOGAF ADM phases

Requirements Management applies across the whole cycle; every phase
consumes and produces requirements. The ADM is iterative and can start at
any phase.

| Phase                                 | Purpose                                                                  | Key outputs (select what the organization uses)                                                                                                        |
| ------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Preliminary**                       | Prepare the organization: principles, governance, repository, capability | Architecture principles, Architecture Board terms, tailored ADM, repository setup                                                                      |
| **A: Architecture Vision**            | Scope, stakeholders, high-level vision, approval                         | Request for Architecture Work, stakeholder map, architecture vision, capability assessment, value proposition, approved Statement of Architecture Work |
| **B: Business Architecture**          | Describe the target business architecture and baseline                   | Capability map, value streams, business processes, organization map, gap analysis                                                                      |
| **C: Information Systems**            | Data architecture and application architecture, baseline and target      | Data entity/data component catalogues, application portfolio, interface catalogue, gap analysis                                                        |
| **D: Technology Architecture**        | Technology building blocks, platforms, infrastructure                    | Technology standards, infrastructure catalogues, gap analysis                                                                                          |
| **E: Opportunities and Solutions**    | Turn gaps into work packages and solution building blocks                | Work packages, project breakdown, transition architectures, solution options                                                                           |
| **F: Migration Planning**             | Order, cost and schedule the migration                                   | Implementation and migration plan, transition architecture milestones, benefit/cost analysis                                                           |
| **G: Implementation Governance**      | Ensure projects conform to target architecture                           | Architecture compliance reviews, contracts, exemptions/dispensations                                                                                   |
| **H: Architecture Change Management** | Manage change to architecture, trigger new cycles                        | Change requests, architecture change log, updated roadmap, decision to recycle                                                                         |

## Phase questions to ask

- **Preliminary**: what governance exists today, who owns architecture, where
  do artifacts live?
- **A**: which problem, which stakeholders, what does success look like,
  who approves?
- **B**: which capabilities and value streams matter, what changes?
- **C**: which data and applications support them, integrations?
- **D**: which platforms and standards, what is reusable?
- **E**: which work packages deliver the gaps, which options?
- **F**: which sequence, dependencies, cost, risks?
- **G**: which checkpoints, who signs off, how exceptions are handled?
- **H**: what changed, is a new cycle triggered?

## Deliverable hygiene

Catalogs list things (entities, applications, components); matrices show
relationships (CRUD, interface, mapping); diagrams show views. Create the
smallest set that answers the phase questions, link related items by ID,
and record gaps instead of hiding them.
