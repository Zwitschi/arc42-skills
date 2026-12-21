# Section 5 — Building Block View

Purpose: the static decomposition of the system into building blocks — a
hierarchical white-box/black-box view of the codebase structure.

## Ask first
- What are the top-level building blocks (modules, services, subsystems)?
  One sentence of sole responsibility each.
- Which external interfaces from Section 3 connect to which blocks?
- Which blocks depend on which (direction, data, sync/async)?
- Where does each block live in the source tree?
- Which blocks are complex enough to need a Level-2 zoom?
- Detail level: LEAN (Level 1 only), ESSENTIAL (+ black-box descriptions),
  THOROUGH (+ Level 2 and requirements traceability)?

## Content
- **5.1 Whitebox Overall System** — mandatory. Context diagram zoomed into
the system: top-level blocks, `IF-n` interfaces crossing the boundary, and
interactions. Table `ID | Block | Responsibility`. Black-box description
per block for ESSENTIAL+.
- Interfaces — explicit interface table or per-block interface notes
  (`IF-n` from Section 3 reused, plus internal interfaces if useful).
- **5.2 Level 2** — optional zoom into genuinely complex blocks only.
  Repeat the black-box layout per block; Level 3 is rare.

## Diagram
Mermaid `flowchart TB` with subgraphs for block boundaries, or C4
Container/Component. Diagram file `diagrams/05-building-blocks-level1.mmd`.

## Anti-patterns
- Decomposing into classes/functions — stop at modules/services.
- A block with more than one clear responsibility.
- Cycles in dependencies without a stated reason.
- Renaming blocks in Sections 6 and 7.

## Exit checklist
- [ ] Level 1 exists
- [ ] Every block has one clear responsibility and source location
- [ ] All Section 3 interfaces appear with the same IDs
- [ ] Level 2 only where justified
