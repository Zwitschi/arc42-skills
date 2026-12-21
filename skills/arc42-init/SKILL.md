---
name: arc42-init
description: Scaffold a new arc42 architecture document from the canonical arc42 9.1.3 template, creating section files, diagram and ADR folders, and stable ID conventions without inventing architecture content.
license: CC-BY-SA-4.0
---

# arc42 Init

Create the empty structure so the team (or agent) can fill it in.

## Steps

1. Confirm the target folder (default `docs/arc42/`) and layout:
   - **split** (default) — one file per section,
     `01_introduction_and_goals.md` … `12_glossary.md`, plus `README.md`
     index;
   - **single** — one `arc42.md` file with all 12 headings.
2. Check whether the target already exists. If it does, stop and ask; never
   overwrite an existing document.
3. Copy `skills/arc42-architecture/assets/arc42-template.md` into the target
   (split its sections at `## N.` for the split layout).
4. Create `diagrams/` and optional `adr/` directories.
5. Fill only what the user already told you (system name, purpose); leave
   the rest as empty headings with professional placeholder hints, not
   fabricated content.
6. Report the created paths and suggest starting with Section 1.

## Rules
- No invented stakeholders, goals, technologies or numbers.
- Keep the canonical English section names (the project may translate the
  body, not the structure).
