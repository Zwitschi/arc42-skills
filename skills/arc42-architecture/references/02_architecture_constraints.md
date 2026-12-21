# Section 2: Architecture Constraints

Purpose: record fixed boundaries the architecture must respect: technical,
organizational, regulatory and conventions.

## Ask first

- Mandated languages, platforms, databases, cloud providers or standards?
- Organizational constraints: team size/skills, budget, deadlines, process?
- Legal/regulatory constraints (GDPR, sector rules, data residency)?
- Mandatory conventions: coding standards, security baselines, naming?
- Which constraints are hard vs. negotiable?

## Content

Table `ID | Constraint | Explanation`. Group if long: Technical /
Organizational / Conventions / Regulatory. Explain _why_ the constraint
exists and what it rules out.

## Anti-patterns

- Listing preferences as constraints without stating why.
- Writing design decisions here that are actually choices (→ Section 9).
- Constraints nobody can verify or that contradict Section 4 without comment.

## Exit checklist

- [ ] Every constraint has a reason
- [ ] Contradictions with the solution strategy flagged
- [ ] No duplicate ADRs
