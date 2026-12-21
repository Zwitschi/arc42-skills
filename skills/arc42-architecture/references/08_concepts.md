# Section 8 — Cross-cutting Concepts

Purpose: capture the patterns and rules that apply across many building
blocks — the "how we do X everywhere" of the architecture.

## Ask first
- Which concerns repeat in multiple blocks? Typical candidates:
  domain model, persistence, security/authentication, authorization,
  logging/observability, error handling, configuration, transactions,
  caching, integration patterns, API design, frontend structure, i18n,
  test strategy, deployment/CI conventions.
- What is the rule/pattern, where is it implemented, and what is an
  example?
- Which concepts are already covered by an ADR or standard, so we link
  instead of duplicate?

## Content
One subsection per concept (`CON-n`), each with: intent, rule/pattern,
implementation hints, examples/links, and what not to do. Keep concepts
stable and referenced from Sections 5–7.

## Anti-patterns
- Duplicating an ADR in full instead of linking.
- A concept nobody enforces or that contradicts another section.
- Concept names that differ from those used in diagrams.

## Exit checklist
- [ ] Only genuinely cross-cutting concerns
- [ ] Each concept has a rule, an example and a link
- [ ] Terminology matches the glossary
