---
name: arc42-ddd
description: Facilitate Domain-Driven Design architecture work — domain discovery (event storming), subdomains, bounded contexts, context mapping, ubiquitous language, aggregates and domain events — and place every result in the correct arc42 sections. Use when designing a domain model, splitting a system into contexts, or documenting DDD results.
license: CC-BY-SA-4.0
---

# Domain-Driven Design → arc42

Guide strategic and tactical DDD and make the outputs durable architecture
documentation. Work interactively: ask, propose, confirm, then write.

## Workflow

1. **Locate existing docs.** Read existing arc42 docs and code structure.
2. **Discover** — domain events, commands, actors, policies, hot spots and
   open questions (event storming / domain storytelling). Prefer concrete
   language from domain experts over technical nouns.
3. **Decompose** — group capabilities into subdomains; classify each as
   **core**, **supporting** or **generic**.
4. **Bound** — define bounded contexts around consistent ubiquitous
   language and ownership; align contexts with subdomains where sensible,
   but let team and model boundaries drive the split.
5. **Map** — choose integration patterns for each context pair (see
   `references/strategic-design.md`) and record them on a context map.
6. **Model tactically** — for the most valuable contexts only, identify
   aggregates, entities, value objects, domain services, domain events,
   repositories and invariants. Keep tactical detail out of contexts that
   are generic off-the-shelf solutions.
7. **Place in arc42** — use `references/arc42-mapping.md`. Write or update
   the named files; never create a parallel architecture doc.
8. **Check** — run the traceability chain (goal → context → decision →
   runtime scenario → risk) and list open questions.

## Detail levels
- **LEAN** — subdomain list, context map sketch, glossary terms placed in
  Section 12.
- **ESSENTIAL** — adds responsibilities, integration patterns, key
  aggregates and domain events.
- **THOROUGH** — full tactical model per core context, invariants,
  lifecycle/state rules, event flows in Section 6, ADRs for each
  integration pattern.

## Rules
- Ubiquitous language is per bounded context: the same word may mean
  different things in two contexts. Record that explicitly.
- Do not model the whole domain tactically; spend effort on core
  subdomains. Generic subdomains → buy/use a standard solution.
- Aggregates define consistent transaction boundaries; keep them small and
  reference other aggregates by ID only.
- Every context boundary or integration pattern is a decision: record it as
  `ADR-n` in Section 9 with alternatives and consequences.
- Ask about team ownership before proposing context boundaries.
- Never invent domain facts; mark open questions `TBD — needs <expert>`.
- Use the project's arc42 ID prefixes (`BB-n`, `IF-n`, `CON-n`, `QS-n`,
  `RISK-n`) in the DDD outputs.

## References
- `references/strategic-design.md` — discovery, subdomains, contexts,
  context-map patterns, ubiquitous language.
- `references/tactical-design.md` — building blocks and modelling rules.
- `references/arc42-mapping.md` — exactly where each DDD artefact goes.
