---
name: diagram-c4
description: Model software architecture with the C4 model: System Context, Container, Component, Code, Dynamic and Deployment views: as Mermaid C4, C4-PlantUML or Structurizr DSL, aligned to arc42 sections. Use when a C4 or container/component view is requested.
license: CC-BY-SA-4.0
---

# C4 model diagrams

C4 (Simon Brown) is a notation-independent hierarchy of architecture views.
In arc42, C4 mostly replaces the diagram style of Sections 3, 5, 6 and 7;
the arc42 prose and IDs stay the documentation, C4 is the drawing.

## Views and arc42

| C4 view        | Shows                                                       | arc42 section                         |
| -------------- | ----------------------------------------------------------- | ------------------------------------- |
| System Context | people + software systems, boundary                         | 3.1 Business Context                  |
| Container      | deployable/executable units inside the system + data stores | 5.1 Building Block View; 7 Deployment |
| Component      | components inside one container                             | 5.2 Level 2                           |
| Code           | classes/interfaces (optional, generate or skip)             | 5.2 if needed; avoid hand-maintaining |
| Dynamic        | collaboration for a scenario (numbered steps)               | 6 Runtime View                        |
| Deployment     | environments, infrastructure nodes, container instances     | 7 Deployment View                     |

Rules from C4: every diagram needs a title, a legend (at least the
notation key) and a short explanation; show fewer elements per view rather
than compressing everything into one; a container is a separately
deployable unit (web app, service, database, queue), not a Docker
container per se.

## Notation

- Person: `Person(alias, "Name", "description")`.
- Software system: `System(alias, "Name", "description")`; external systems
  marked `external`.
- Container: `Container(alias, "Name", "technology", "description")`; data
  store `ContainerDb(...)`; queue `ContainerQueue(...)`.
- Component: `Component(alias, "Name", "technology", "description")`.
- Relations: `Rel(from, to, "verb phrase", "technology")`; always label
  with intent first, technology second.
- Keep aliases stable across diagrams so names do not drift; add box
  boundaries for system scope, team ownership or trust zones.

## Formats

- **Mermaid** (`C4Context`, `C4Container`, `C4Component`, `C4Dynamic`,
  `C4Deployment`): portable, good for simple views; experimental syntax,
  so check rendering.
- **C4-PlantUML**: richest notation, deployment and legends supported;
  store as `.puml` and include the C4 include once.
- **Structurizr DSL**: model-as-code when multiple diagrams must stay
  consistent; export views to the docs folder, do not edit exports by hand.

## Checklist

- [ ] Level chosen deliberately (Context → Container → Component, Code only
      if asked)
- [ ] Every element has name, type and (for containers) technology
- [ ] Relation labels say what and how
- [ ] Names/IDs match Section 5 (`BB-n`, `IF-n`)
- [ ] Title + legend present; diagram referenced from the section
