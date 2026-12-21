# Section 4 — Solution Strategy

Purpose: the short "elevator pitch" of the architecture — the fundamental
choices that shape everything else and how they satisfy the quality goals.

## Ask first
- What architectural style (modular monolith, microservices, event-driven,
  serverless, layered, hexagonal, …) and why?
- Which technologies were chosen (language, frameworks, data stores,
  integration, deployment platform)?
- How does each approach address the top quality goals `QG-n`?
- Buy vs. build, reuse, cloud vs. on-premise, team topology decisions?
- Which alternatives were rejected?

## Content
Keep to one page. Typical structure:
- a table `Quality goal (QG-n) | Approach`;
- key technology decisions with a one-line rationale;
- references to `ADR-n` for the detailed decisions.

## Anti-patterns
- Repeating the whole architecture; this is a summary.
- Technology lists without rationale or link to goals.
- Decoupling from Section 1: no goal is addressed.

## Exit checklist
- [ ] Every top quality goal is addressed
- [ ] Architectural style named and justified
- [ ] Key choices link to `ADR-n` entries
- [ ] Consistent with constraints in Section 2
