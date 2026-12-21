# ITIL 4 practices and the practice record

## The 34 practices

**General management (14):** Architecture management · Continual
improvement · Information security management · Knowledge management ·
Measurement and reporting · Organizational change management · Portfolio
management · Project management · Relationship management · Risk
management · Service financial management · Strategy management ·
Supplier management · Workforce and talent management.

**Service management (17):** Availability management · Business analysis ·
Capacity and performance management · Change enablement · Incident
management · IT asset management · Monitoring and event management ·
Problem management · Release management · Service catalogue management ·
Service configuration management · Service continuity management ·
Service design · Service desk · Service level management · Service request
management · Service validation and testing.

**Technical management (3):** Deployment management · Infrastructure and
platform management · Software development and management.

Use only the practices the estate can honestly assess; the others may be
`not applicable` with a reason, or omitted from the register if not yet
assessed (mark as `TBD`).

## Fixed record shape

Every practice page has the same shape and nothing else:

1. **Purpose** — one sentence.
2. **Value-chain stages** — where it acts.
3. **Implemented here** — links to runbooks, inventories, alerts, registers
   and code that do the work.
4. **Applies to** — the services, devices and configuration files that
   take part, derived from registry selectors.
5. **Status** — `operating`, `partial` or `not applicable`.
6. **Gap** — the missing piece for a `partial` practice, or the reason for
   a `not applicable` one.
7. **Level** — maturity 0–5 with the evidence that justifies it; no level
   for `not applicable`.

## Process records

- **Incident**: ID, timestamp, service, impact/urgency (or severity),
  status, owner, timeline, mitigation, root cause link, follow-up problem.
- **Major incident**: declared when the impact threshold is met; one
  incident manager; regular stakeholder updates; post-incident review.
- **Change**: type (standard/normal/emergency), risk, impact, rollback
  plan, approval (CAB when required), implementation record, verification.
- **Problem**: link to incident(s), known-error status, workaround, root
  cause, permanent fix task.
- **Service request**: what was asked, eligibility, fulfilment steps, closure.

Use the project's own ID scheme (`INC-`, `CHG-`, `PRB-`, `REQ-`) and never
reuse an ID.
