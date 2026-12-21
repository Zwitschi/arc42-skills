---
name: diagram-erd
description: Design and draw entity–relationship diagrams (conceptual, logical and physical) with crow's-foot or Chen notation, primary/foreign keys and cardinalities, as Mermaid erDiagram or PlantUML, and place data models in the right arc42 and TOGAF sections. Use for database schemas, domain data models or data-architecture views.
license: CC-BY-SA-4.0
---

# Entity–relationship diagrams (ERD)

An ERD shows entities (things), their attributes and the relationships
between them. Choose the modelling level before drawing.

## Levels

| Level      | Shows                                                           | Use                                                                                 |
| ---------- | --------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| Conceptual | Entity names + relationships, no keys/types                     | Domain/architecture communication (arc42 5.2 or 8, TOGAF Phase C data architecture) |
| Logical    | Entities, attributes, PK/FK, cardinalities; types generic       | Design review, DDD aggregate/data model (arc42 5.2, 8)                              |
| Physical   | Tables, columns with DB types, indexes, constraints, partitions | Schema design/migration; link, do not fully duplicate schema docs                   |

## Notation rules

- Entity name singular, lower_snake_case for physical tables (`orders` may
  be plural by house convention; pick one and state it).
- Attributes list: `PK` primary key, `FK` foreign key, `UK` unique key,
  optional `NOT NULL`; keep only meaningful columns for logical level.
- Crow's-foot cardinality: `||--o{` one-to-many (optional),
  `||--|{` one-to-many (mandatory), `||--||` one-to-one, `|o--o{` zero-or-
  many to zero-or-many; describe optionality and cardinality in words in
  the legend for readers who do not read crow's foot.
- Relationship names are verbs that read in a sentence
  (`customer places order`), not `has` for everything.
- Many-to-many is modelled explicitly (junction entity) at logical and
  physical level; do not hide it in a single line.
- Normalise to at least 3NF unless the design justifies denormalisation;
  record a deliberate denormalisation as an ADR/concept note.
- Use the DDD mapping: aggregate root = ownership boundary, IDs are the
  cross-aggregate references; do not draw FK arrows across aggregates as
  if they enforced a shared transaction.

## Mermaid shape

```mermaid
erDiagram
    CUSTOMER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_LINE : contains
    CUSTOMER {
        uuid id PK
        string name
        string email UK
    }
    ORDER {
        uuid id PK
        uuid customer_id FK
        timestamp placed_at
        string status
    }
```

For Chen notation (rectangles for entities, diamonds for relationships,
ovals for attributes), use PlantUML or a draw.io/diagram tool; store the
text source.

## Where it belongs

- Concept/domain model: arc42 Section 5.2 Level 2 (core context) or
  Section 8 concept page; glossary names match Section 12.
- Data architecture: TOGAF Phase C (data entities, ownership, data stores)
  mapped to arc42 Section 8; link from Section 5.
- Physical schema: keep DDL/migrations as the home; the ERD links to it and
  states the schema version/date.
- Large models: one ERD per bounded context or subject area, with an
  overview diagram that only shows entities and cross-context references.

## Checklist

- [ ] Level stated (conceptual/logical/physical) and scope stated
- [ ] Every entity has a primary key (except conceptual)
- [ ] Cardinality and optionality shown for every relationship
- [ ] Names match glossary/domain language; reserved SQL words avoided
- [ ] Cross-aggregate references are IDs, not ownership
- [ ] Source file in `docs/arc42/diagrams/` and referenced from the section
