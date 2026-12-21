---
name: diagram-mermaid
description: Produce and review Mermaid diagrams for architecture documentation — flowcharts, sequence, class, state, C4, ER, timeline and deployment-like views — with the repository's diagram conventions, palette and file layout. Use when a diagram is requested or when a Mermaid block needs fixing.
license: CC-BY-SA-4.0
---

# Mermaid diagrams

Mermaid is the default text diagram language in this skill set: it renders
in GitHub/Gitea, editors and docs sites and diffs cleanly.

## Workflow

1. **Choose the view**: context/flow → `flowchart LR|TB`; interaction →
   `sequenceDiagram`; states → `stateDiagram-v2`; class/ER → `classDiagram`
   or `erDiagram` (see `diagram-uml`, `diagram-erd`); C4 → `C4Context` /
   `C4Container` (see `diagram-c4`).
2. **One diagram answers one question.** Put the question in the caption
   ("What crosses the system boundary?") and keep the diagram small.
3. **Name nodes with domain language** from the text/glossary, quoted if
   they contain spaces, parentheses, colons or slashes:
   `AC["Client"]`.
4. **Show boundaries with subgraphs**, interactions with labelled arrows;
   write direction in the arrow text where it matters. Use `<-->` for
   bidirectional exchange when supported by the project's renderer, else
   two arrows.
5. **Apply a palette** only when colour adds meaning: `classDef` definitions
   plus `class` at the bottom; use the project's own colours, or a simple
   fill with dark text on every node.
6. **Store the source** under `docs/arc42/diagrams/NN-<slug>.mmd` and
   reference it from the section. If the project has no diagram folder, an
   inline fenced `mermaid` block is acceptable.
7. **Validate**: run `mmdc` (Mermaid CLI) when available, or paste-check
   the syntax; report the check done. Never paste a screenshot as the only
   diagram source.

## Syntax pitfalls

- Quote labels containing punctuation; avoid raw `#`, `;` and unbalanced
  brackets in labels.
- Do not use reserved keywords as node IDs (`end`, `graph`, `style`,
  `class`).
- `sequenceDiagram` participants must be declared with the same names used
  in later messages; use `actor` for people, `participant` for systems.
- Keep node count per flowchart under roughly 15; split larger views.
- Subgraph direction inside a top-level flowchart needs recent Mermaid
  (`direction LR`); if the renderer is old, drop it.
- `classDiagram` shows static structure; do not put temporal flows there.

## Quality checklist

- [ ] Caption states what to notice, and links to the section if relevant
- [ ] Every external actor/system appears with the same name as in the text
- [ ] Arrow labels say what is exchanged, not just "calls"
- [ ] Legend or colour explains itself; no unexplained decoration
- [ ] Source is version-controlled and referenced, not pasted as an image
