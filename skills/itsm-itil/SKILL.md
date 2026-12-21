---
name: itsm-itil
description: Document and review IT service management with ITIL 4: four dimensions, service value chain, service catalogue, the 34 practices, incidents, problems, change enablement, SLAs and continual improvement: with an evidence-based status and maturity scale, and links from arc42 architecture sections. Use for service catalogues, runbooks, ITSM registers, practice assessments or operational readiness.
license: CC-BY-SA-4.0
---

# IT Service Management (ITIL 4) for documented estates

ITSM is the set of activities an organization performs to design, build,
deliver, operate and control IT services offered to customers. ITIL 4 is the
reference framework: four dimensions, a service value chain, 34 practices
and continual improvement. Document what is actually done; the artifact
keeps the single home of a fact, and practice pages link to it.

## When to use

- Creating or updating a service catalogue, practice register, SLA/OLA set,
  runbooks, incident/change/problem process documentation.
- Assessing operational readiness or ITIL coverage of a service.
- Linking operations (runbooks, alerts, monitoring) to architecture docs.

For software architecture use `arc42-architecture`; for enterprise planning
use `togaf-architecture`.

## Workflow

1. **Scope the estate.** Which services, devices, configuration files,
   owners and users are in scope? Reuse the existing inventory; do not
   invent components.
2. **Describe the service management context** using `references/service-record.md`:
   the four dimensions applied to this estate, and how each service
   value-chain activity happens here.
3. **Build the service catalogue.** One entry per service: purpose, users,
   owner, criticality, components it depends on, availability target,
   support hours, recovery objective, runbook links.
4. **Assess practices** from the list of 34 in `references/practices.md`.
   For each practice record the fixed shape: Purpose, Value-chain stages,
   Implemented here, Applies to, Status, Gap, Level (0–5) with evidence.
   Status is `operating`, `partial` or `not applicable`; `not applicable`
   carries no maturity level.
5. **Design the operating processes the estate needs**: incident and
   major-incident handling, service request, problem, change enablement,
   release/deployment, service continuity and backup, monitoring and event
   management, service level management. Capture the actual trigger,
   steps, owner and escalation, not theory.
6. **Link to architecture and runbooks.** Map practice pages to arc42
   sections and runbooks with `references/arc42-mapping.md`. Never repeat
   operational detail on a practice page: link to its home.
7. **Measure and improve.** Define coverage and maturity metrics that can
   fail honestly (a command or check exits non-zero when a service has no
   practice link). Record gaps and improvement actions with owner and date.
8. **Report** coverage, maturity, gaps and what was verified.

## Maturity scale

| Level | Name       | Test                                           |
| ----- | ---------- | ---------------------------------------------- |
| 0     | Absent     | Nothing exists                                 |
| 1     | Ad hoc     | Done when remembered, no artefact              |
| 2     | Documented | A written artefact exists (evidence mandatory) |
| 3     | Consistent | Followed routinely; records show it            |
| 4     | Measured   | Metrics exist and drive decisions              |
| 5     | Optimised  | Continually improved against measures          |

Evidence is mandatory from level 2 upwards. "Evidence or it did not
happen"; do not jump from 1 to 4 without records. A documented decision not
to run a practice is `not applicable`, not level 0.

## Rules

- Coverage is a number that keeps the document honest: count services,
  devices and configuration files linked to at least one practice, and the
  reverse links; give the command or query that computes it.
- SLA/OLA targets must be measurable (e.g. p95 availability, RTO/RPO in
  hours, response within N minutes); link each to a quality scenario
  (`QS-n`) in arc42 Section 10.
- Every incident/change/problem record has an ID, date, owner, status and
  evidence link. A red gate is never described as green.
- Configuration items are the same entities as arc42 infrastructure and
  building blocks; reference them by ID/name instead of duplicating.
- Follow the project's existing documentation style; keep tone factual and concise.
- No invented commitments. Unknown facts become `TBD: needs <role>:
<question>`.

## References

- `references/practices.md`: the 34 ITIL 4 practices and record shape.
- `references/service-record.md`: dimensions, value chain, catalogue entry.
- `references/arc42-mapping.md`: ITSM artifacts ↔ arc42 sections.
