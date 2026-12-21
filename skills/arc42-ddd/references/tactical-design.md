# Tactical DDD

Apply tactical patterns only to core and valuable supporting contexts.

## Building blocks

| Pattern             | Definition                                   | Modelling rule                                       |
| ------------------- | -------------------------------------------- | ---------------------------------------------------- |
| Entity              | Object with identity and lifecycle           | Identity stable across state changes                 |
| Value Object        | Immutable, defined by attributes             | Validate on construction; replace, don't mutate      |
| Aggregate           | Cluster of entities/VOs with one root        | One transaction boundary; invariants enforced inside |
| Aggregate Root      | Sole entry point to an aggregate             | Outside references only by root ID                   |
| Domain Event        | Something meaningful that happened           | Past tense; immutable; carries facts                 |
| Domain Service      | Operation that fits no entity                | Stateless; domain logic only                         |
| Repository          | Collection-like access to aggregates         | One per aggregate root; no query leak                |
| Factory             | Complex creation/invariant-safe construction | Use when constructors are insufficient               |
| Application Service | Orchestrates use cases                       | No domain logic; transactions, auth, events          |

## Aggregate design checklist

- Name the invariant(s) the aggregate protects.
- Keep the aggregate small; prefer referencing other aggregates by ID.
- Decide consistency: what must be immediate, what can be eventual?
- Identify events emitted on state change.
- Define lifecycle/state transitions and forbidden transitions.

## Modelling debt signals

- Anemic entities with all logic in services.
- Aggregates that load the whole object graph for one change.
- Cross-aggregate transactions enforced in code.
- Shared database tables used as integration between contexts.
- One model class used by two contexts with different meanings.

## Output per aggregate

`Context | Aggregate | Root | Entities/VOs | Invariants | Events |
Consistency notes | Code location`.
