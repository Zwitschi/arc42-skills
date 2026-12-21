# Section 3 — Context and Scope

Purpose: define the system boundary: what is inside, what is outside, and
what crosses the boundary. The most important alignment view.

## Ask first
- Who uses the system and which external systems/services does it talk to?
- What data, events or calls cross in each direction?
- Which channels/protocols are used at the boundary (HTTPS, AMQP, files,
  mail, batch)?
- What is explicitly out of scope?

## Content
- **3.1 Business Context** — black-box system with actors and external
  systems. Table `ID | Partner | Input | Output` (interfaces `IF-n`).
  A context diagram (flowchart or C4 Context) shows the same.
- **3.2 Technical Context** — map each business interface to channels,
  protocols, formats and boundary infrastructure (gateway, broker, VPN).

## Diagram
Mermaid `flowchart LR` or `C4Context`; every arrow carries direction and
information exchanged. Keep arrows consistent with the interface table.

## Anti-patterns
- Showing internal components before they exist (that is Section 5).
- Interfaces named differently from those used in Section 5.
- Missing actors (ops, regulators, batch partners) that appear later.

## Exit checklist
- [ ] Inside/outside boundary is unambiguous
- [ ] Every external partner has `IF-n`, direction and payload
- [ ] Technical channels map 1:1 to business interfaces
- [ ] Out-of-scope explicitly stated
