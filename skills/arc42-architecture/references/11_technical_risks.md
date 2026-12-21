# Section 11 — Risks and Technical Debt

Purpose: make known risks, debt and unresolved problems visible so they
are managed instead of forgotten.

## Ask first
- What could go wrong technically or organizationally (single points of
  failure, obsolete technology, missing knowledge, vendor lock-in)?
- What technical debt exists and what does it cost now?
- What is the likelihood, impact and mitigation/owner for each?
- Which risks arise from `ADR-n` decisions or aspirational `QS-n`?

## Content
Table `RISK-n | Risk/debt | Consequence | Likelihood/impact | Mitigation |
Owner/status`. Optionally group by category and add a risk matrix.

## Anti-patterns
- Generic risks that apply to every project.
- Risks without a consequence or mitigation.
- Debt hidden because "we will fix it later".

## Exit checklist
- [ ] Risks created in Section 9 and aspirational scenarios from 10 are
      listed here
- [ ] Each risk has impact and a mitigation or accepted-debt note
- [ ] IDs unique and referenced consistently
