---
name: solution-architecture
description: Shape a solution architecture for a specific project or initiative — solution context, requirements and constraints, option evaluation (build/buy/reuse), agreed solution, and an implementation roadmap — connecting enterprise-architecture guidance to a concrete arc42 document. Use for solution design, option comparisons, RFI/RFP inputs or architecture roadmaps.
license: CC-BY-SA-4.0
---

# Solution Architecture

Solution architecture describes a specific solution (a system offering a
coherent set of functionality) within the context of its initiative. It
operates at a tactical level: inside enterprise-architecture guardrails,
focused on one business problem, and must end in an implementable design
and a roadmap.

## When to use

- A new project needs its solution designed end to end.
- Several options must be compared and one chosen.
- An enterprise architecture or TOGAF roadmap must be realised by a
  concrete solution.
- The user asks for solution context, solution vision, option evaluation,
  or an implementation roadmap.

For the full architecture document use `arc42-architecture`; for the
enterprise layer use `togaf-architecture`; for service operations use
`itsm-itil`.

## Workflow

1. **Read what exists.** Enterprise guidance (principles, standards, target
   architecture), existing arc42 docs, ADRs, backlog and requirements.
2. **Solution context** — problem/opportunity, business outcome, scope and
   out-of-scope, actors, constraints (mandated platforms, budget, timeline,
   compliance), assumptions, dependencies. Record architecture requirements
   as verifiable items if the project lacks a requirements source.
3. **Solution vision** — one paragraph plus a high-level concept view:
   what the solution is and which quality goals it must meet.
4. **Options** — generate at least two genuine options (reuse/buy, off-the-
   shelf, custom build, hybrid). Evaluate with the same criteria and the
   same scale; include do-nothing where honest. Use
   `references/solution-options.md`.
5. **Decide** — record the chosen option as an ADR (`ADR-n`) with status,
   context, options considered (Option A/B/C), decision, consequences and
   open points. State who accepted it and when.
6. **Agreed solution** — describe the solution architecture in arc42:
   context, strategy, building blocks, runtime and deployment views.
   Using `references/arc42-mapping.md`.
7. **Roadmap** — work packages, sequence, dependencies, milestones,
   transition states, risks and open decisions. Keep detail in the project
   plan; arc42 links to it and records milestones or decisions where they
   belong.
8. **Verify** — check every option is comparable, every requirement maps
   to the solution, every decision has an ADR, and every open item has an
   owner or TBD marker.

## Depth levels

- **LIGHT** — vision, one-page option table, chosen option, high-level
  roadmap. Appropriate for small internal initiatives.
- **STANDARD** — full arc42 sections 1, 3, 4, 5, 9 plus roadmap and risk
  list; option evaluation per criterion.
- **FULL** — adds runtime/deployment views, quality scenarios, transition
  architectures and benefit/cost analysis.

## Rules

- Work top-down from business outcome to technical choice; do not start
  with product names.
- Evaluate options against the same weighted criteria and cite evidence
  (prototype, price list, benchmark) — an unverified assumption is labelled
  as one.
- Prefer standard/reused components (TOGAF SBB / enterprise capability) over
  bespoke builds unless the capability is core.
- Tie each major element to a quality goal (`QG-n`) and a risk (`RISK-n`).
- Follow the project's existing documentation style; keep tone factual and concise.
- No invented facts; mark unknown requirements `TBD — needs <role>: <question>`.

## References

- `references/solution-options.md` — option table, criteria, scoring rules.
- `references/arc42-mapping.md` — where solution-architecture artifacts live.
