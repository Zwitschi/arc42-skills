---
name: arc42-lint
description: Mechanically check cross-section consistency of arc42 documentation — ID existence and duplicates, references between sections, building-block/interface/deployment coverage, and leftover TBDs.
license: CC-BY-SA-4.0
---

# arc42 Lint

Perform deterministic consistency checks. This is not a quality review
(use `arc42-review` for content quality).

## Steps

1. Locate the docs (`docs/arc42/`, single `arc42.md`, or a user-given path)
   and whether the layout is split or single-file.
2. Extract every ID by prefix: `QG`, `QC`, `IF`, `BB`, `RS`, `INF`, `CON`,
   `ADR`, `QS`, `RISK` (regex `\b(PREFIX)-\d+\b`).
3. Check:
   - **Duplicates** — same ID defined in two places.
   - **Dangling references** — ID used but never defined anywhere.
   - **Section 3 ↔ 5** — every `IF-n` from 3.1/3.2 is used at least once in
     Section 5.
   - **Section 5 ↔ 7** — every `BB-n` is deployed or explicitly excluded in
     Section 7 (match by `BB-n` or block name).
   - **Section 1 ↔ 10** — every `QG-n` has at least one `QS-n` referencing it.
   - **Section 9 ↔ 11** — every `RISK-n` referenced from an ADR exists in
     Section 11.
   - **Section 10 ↔ 11** — aspirational scenarios are referenced in 11.
   - **Names** — building block names in Sections 6 and 7 match Section 5
     (report near-misses, do not auto-rename).
   - **TBDs** — list open `TBD` markers with file and line.
4. Output a table `Rule | Status (pass/warn/fail) | Details`. Include the
   exact file paths and IDs for each failure. Never silently rename IDs.
5. Suggest fixes; apply them only when the user asks.

## Rules
- These are project conventions, not official arc42 requirements.
- A missing section can be intentional (arc42 sections are optional); report
  it as info unless it breaks a reference.
