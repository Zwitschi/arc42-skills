# Section 1 — Introduction and Goals

Purpose: explain why the system exists, what it must achieve and who cares.
This is the executive summary and the anchor for every later section.

## Ask first
- What does the system do in 2–3 sentences, for whom?
- Which 3–5 functional capabilities drive it?
- Which top 3–5 quality goals matter most, in priority order, and how are
  they measured?
- Who are the stakeholders (role, contact, expectation)?

## Content
- **1.1 Requirements Overview** — short capability summary; link to the
  requirements source instead of copying it.
- **1.2 Quality Goals** — table `QG-n | goal | motivation/measure`. Goals
  must be distinguishable and testable (e.g. "p95 API latency < 200 ms").
  Optionally tag a quality characteristic (`QC-n`, e.g. ISO/IEC 25010).
- **1.3 Stakeholders** — role/name, contact, expectation from the system
  and its documentation.

## Diagram
Optional one-paragraph system-in-a-box sketch; the real context diagram
belongs to Section 3.

## Anti-patterns
- Listing every requirement instead of the driving ones.
- Vague goals ("fast", "secure") without a measure.
- Stakeholders without an expectation or contact role.

## Exit checklist
- [ ] 1–3 sentences of purpose
- [ ] 3–5 prioritized, measurable quality goals with `QG-n`
- [ ] Stakeholder table with expectations
- [ ] Everything else is linked or marked TBD
