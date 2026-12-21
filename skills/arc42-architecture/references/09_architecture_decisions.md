# Section 9 — Architecture Decisions

Purpose: preserve *why* important choices were made, the alternatives and
the consequences, so future readers do not reopen settled debates blindly.

## Ask first
- Which decisions significantly shape structure, technology or quality?
- For each: context/problem, options considered, decision, rationale,
  consequences (positive and negative), status (proposed/accepted/
  superseded/deprecated), date and deciders?
- Which decisions supersede older ones?
- Are decisions kept inline or as separate ADR files?

## Content
Either a table `ADR-n | Decision | Status | Context and consequences`, or
one subsection/ADR file per decision with: title, status, context, options,
decision, consequences, links to goals `QG-n` and created risks `RISK-n`.
A short list for LEAN is fine; THOROUGH uses full ADRs.

## Anti-patterns
- Recording only the chosen option (no alternatives/trade-offs).
- Decision log entries without status or date.
- Re-deciding in Section 4 without an ADR.

## Exit checklist
- [ ] Only architecturally significant decisions
- [ ] Each has status, rationale and consequences
- [ ] Risks created are tracked in Section 11 (`RISK-n`)
