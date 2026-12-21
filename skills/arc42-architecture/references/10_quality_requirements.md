# Section 10 — Quality Requirements

Purpose: make quality concrete and testable through scenarios, linked to
the goals in Section 1.2.

## Ask first
- Which quality goals from 1.2 need concrete scenarios?
- For each scenario: stimulus/source, artefact, environment, expected
  response, response measure (number, threshold, time window)?
- Which scenarios are aspirational (target, not yet met)?
- Which quality model or categories are used (ISO/IEC 25010 etc.)?

## Content
- **10.1 Quality Requirements Overview** — short table mapping `QG-n` to
  quality characteristics (`QC-n`) and priorities.
- **10.2 Quality Scenarios** — table or one block per `QS-n`: scenario
  name, context, stimulus, response, measure, linked `QG-n`, status
  (current/aspirational).

## Anti-patterns
- Goals restated without measurable criteria.
- Scenarios that cannot fail or be tested.
- Scenarios not linked to `QG-n` or not reflected in Section 11 when
  aspirational.

## Exit checklist
- [ ] Every top quality goal has at least one scenario
- [ ] Each scenario has a measurable response measure
- [ ] Aspirational scenarios are referenced in Section 11
