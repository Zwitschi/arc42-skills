---
name: diagram-uml
description: Create UML 2.5 diagrams (class, sequence, state machine, activity, component, deployment, use case, package) as text for architecture documentation, choosing the right diagram type and keeping names consistent with arc42 sections. Use when UML notation or PlantUML/Mermaid UML output is wanted.
license: CC-BY-SA-4.0
---

# UML diagrams

Use UML when precise notation helps: static type/module structure, message
sequencing, state lifecycles, or deployment topology. Prefer Mermaid when
it is enough (it renders everywhere); use PlantUML when UML notation and
stereotypes matter.

## Pick the diagram

| Question                                        | Diagram                     | arc42 section           |
| ----------------------------------------------- | --------------------------- | ----------------------- |
| What are the types/modules and their relations? | Class / package / component | 5 (Level 2), 8 concepts |
| How do participants interact over time?         | Sequence (or communication) | 6 Runtime View          |
| What states can an object/entity have?          | State machine               | 8 concepts / 5.2        |
| What is the flow of activities with decisions?  | Activity                    | 6, or process docs      |
| What runs where?                                | Deployment                  | 7 Deployment View       |
| Who uses what?                                  | Use case                    | 1.1 / 3.1 (sparingly)   |

## Notation rules

- **Class**: show only attributes/operations that explain a decision or
  invariant; hide trivial getters. Put multiplicity on both ends and a
  verb phrase on the association (`places`, `bills`). Use
  `<<interface>>`, `<<enumeration>>`, `<<aggregate root>>` stereotypes when
  they carry DDD meaning.
- **Sequence**: lifelines are building blocks (Section 5 names), not
  classes; use activation bars only when they clarify who waits; show
  loops/alternatives with combined fragments (`alt`, `opt`, `loop`); a
  failure path gets its own `alt` branch.
- **State machine**: states are stable conditions, transitions carry
  `event [guard] / action`; mark initial and final states; avoid states
  that are merely steps in a flow chart.
- **Activity**: partitions (swimlanes) only for real ownership; a decision
  is a diamond with labelled branches.
- **Component/package**: show interfaces as lollipop/socket or explicit
  dependency arrows; do not mix logical components with deployment nodes
  (use a separate deployment diagram).
- **Deployment**: node stereotypes `<<device>>`, `<<execution environment>>`;
  name artefacts that are deployed; protocols on communication paths.

## Text formats

- Mermaid: `classDiagram`, `sequenceDiagram`, `stateDiagram-v2`;
  Mermaid has no full deployment or activity syntax: use a flowchart or
  PlantUML there.
- PlantUML is the choice for full UML and C4-PlantUML; store `.puml` next
  to the Markdown and reference the file.
- Keep names identical to term definitions and building blocks; new names
  must be added to Section 12.

## Checklist

- [ ] Diagram type matches the question
- [ ] Element names match arc42 text and glossary
- [ ] Relations have labels and multiplicities where relevant
- [ ] Only the detail that supports a decision is shown
