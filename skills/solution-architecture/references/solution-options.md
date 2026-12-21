# Evaluating solution options

## Option table

Use the same criteria and ordering for every option. A workable shape:

| Criterion                                      | Weight | Option A: reuse/extend | Option B: buy/SaaS | Option C: custom build |
| ---------------------------------------------- | ------ | ---------------------- | ------------------ | ---------------------- |
| Fit to requirements                            | high   | ...                    | ...                | ...                    |
| Time to first value                            | high   | ...                    | ...                | ...                    |
| Run cost (3 yr)                                | medium | ...                    | ...                | ...                    |
| Build/change cost                              | medium | ...                    | ...                | ...                    |
| Architecture fit (principles, standards)       | high   | ...                    | ...                | ...                    |
| Skill and resource availability                | medium | ...                    | ...                | ...                    |
| Dependency / lock-in risk                      | medium | ...                    | ...                | ...                    |
| Security and compliance                        | high   | ...                    | ...                | ...                    |
| Exit / reversibility                           | low    | ...                    | ...                | ...                    |
| Evidence quality (prototype, quote, benchmark) | :      | ...                    | ...                | ...                    |

## Rules for honest comparisons

- Define the criteria with the stakeholders **before** scoring; keep weights
  explicit (high/medium/low is enough for most projects).
- Include at least one option that is not the author's favourite, and the
  do-nothing option where it is real.
- State evidence for each cell: `prototype`, `vendor quote`, `benchmark`,
  `assumption (unverified)`. An assumption does not weigh the same as a
  measured fact.
- Record total cost over a stated horizon, including run and exit cost —
  not license price alone.
- Name the decider, the date and the acceptance status in the ADR.
- If a requirement cannot be met by any option, record it instead of
  quietly lowering the criterion.

## ADR shape for the outcome

```markdown
# Design Decision: ADR-0001: <short title>

## Status

**YYYY-MM-DD**: Accepted: Option B (<one-line summary>). Owner: <role>.

## Context

<Problem, constraints, links to requirements and architecture docs.>

## Decision

Accepted: **Option B: <summary>.** Options considered:

- **Option A**: ...; pros/cons
- **Option B**: ...; pros/cons
- **Option C**: ...; pros/cons

Final choice: Option B because <reason>. Confirmed by <who> on <date>.

## Consequences

- Positive/negative consequences, follow-up work, rejected-option debt.

## References

- <links to requirements, solution context, related ADRs>
```

## Open points

Every unresolved choice becomes `TBD: needs <role>: <question>` or is
listed under Open points in the ADR; deferred decisions state the trigger
that reopens them.
