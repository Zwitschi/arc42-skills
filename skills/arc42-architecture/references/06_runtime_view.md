# Section 6 — Runtime View

Purpose: show how building blocks interact at runtime in the most
architecturally significant scenarios.

## Ask first
- Which 3–7 scenarios are architecturally significant (main success,
  critical failure, startup/shutdown, peak load, security-critical)?
- What is the sequence of calls/messages between blocks, including
  external partners?
- Which quality scenario or decision does each illustrate?
- Any timing, retry, compensation or consistency constraints?

## Content
Per scenario: `RS-n`, short description, pre/postcondition, numbered steps
or sequence diagram using the exact block names from Section 5, and
pointers to relevant decisions/risks. Cover at least one error path if
critical.

## Diagram
Mermaid `sequenceDiagram` (participants = building blocks from Section 5,
never individual classes). File `diagrams/06-<scenario>.mmd`.

## Anti-patterns
- Documenting every use case instead of significant ones.
- Participants that do not exist in Section 5.
- Diving into internal implementation logic.

## Exit checklist
- [ ] Scenarios selected for architectural significance
- [ ] Names/IDs match Section 5 and Section 3
- [ ] At least one failure or edge path where relevant
