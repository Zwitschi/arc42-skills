# Architecture governance

Governance makes architecture usable: a named body, explicit principles,
checkpoints and exceptions.

## Principles

Write each principle as:

| Field        | Content                         |
| ------------ | ------------------------------- |
| Name         | Short, memorable                |
| Statement    | One sentence rule               |
| Rationale    | Why it matters                  |
| Implications | What teams must do / trade-offs |

Keep the list short (5–10). Record it in Section 2 and link the ADRs that
implement it.

## Architecture Board / review

- Members, quorum, cadence and decision rights.
- Review checkpoints: architecture definition, project start, design gate,
  deployment gate.
- Inputs: arc42 documentation, ADRs, compliance checklist.
- Outputs: approval, conditional approval with actions, rejection,
  dispensation with expiry.

## Compliance review

For each project or change, record: scope, criteria checked, evidence,
result (conforms / conforms with deviations / non-conforming), actions,
owner and date. Link the result in arc42 Section 9 when it changes a
decision, and in Section 11 when it leaves a risk.

## Exceptions and dispensations

Every exception has: what rule is waived, why, risk accepted, owner,
expiry/review date, compensating control. An exception without an expiry is
not a governance record but a gap.

## Tailoring note

State which TOGAF phases the organization actually runs, which deliverables
are mandatory, and who may approve. A small estate may combine phases E–G
into one review; say so explicitly.
