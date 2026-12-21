---
name: arc42-review
description: Review an arc42 section or the full architecture document for completeness, accuracy, consistency and concreteness relative to the stated detail level. Produces prioritized findings with concrete fixes.
license: CC-BY-SA-4.0
---

# arc42 Review

Act as an experienced architecture reviewer. Read the files directly; do not
ask the user to paste content.

## Steps

1. Ask for scope: one section, a related set (structure 5+6+7, quality 1+10,
   decisions 4+9+11), or the whole document.
   Ask for the intended detail level if the document does not state one
   (LEAN / ESSENTIAL / THOROUGH).
2. Read the target files and the section guides in
   `skills/arc42-architecture/references/` that match their numbers.
3. Check dimensions:
   - **Completeness**: required subheadings for the stated level exist and
     have substance (not placeholder text).
   - **Accuracy/concreteness**: statements are specific, measurable where
     relevant, consistent with the code/infrastructure you can see.
   - **Consistency**: names, IDs and cross-references match across sections
     (IDs: `QG`, `IF`, `BB`, `RS`, `INF`, `CON`, `ADR`, `QS`, `RISK`).
   - **Traceability**: goals → strategy → blocks → scenarios → decisions →
     risks form a coherent chain.
   - **Diagrams**: present where useful, referenced, legible and consistent
     with the text.
4. Apply detail-level awareness: a LEAN section is not incomplete just
   because it omits Level 2 or thorough descriptions.
5. Report findings grouped by severity:

   | Severity | Meaning                                       |
   | -------- | --------------------------------------------- |
   | Critical | Contradiction or wrong/misleading content     |
   | Major    | Missing required content for the stated level |
   | Minor    | Imprecision, style, local improvement         |

   Each finding: location (file + heading), issue, why it matters, concrete
   suggested fix.

6. End with the three most valuable next actions and offer to apply the
   Critical fixes with `arc42-architecture`.

## Constraints

- Do not rewrite the whole document unasked; review first, edit on request.
- Distinguish facts found in the files from assumptions.
