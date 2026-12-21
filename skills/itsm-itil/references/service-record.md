# Service management record

## Four dimensions, applied to this estate

| ITIL 4 dimension            | What it means here                                                                                        |
| --------------------------- | --------------------------------------------------------------------------------------------------------- |
| Organizations and people    | Owners, users, roles, decision rights, support boundary (is there a service desk or not?)                 |
| Information and technology  | The documented estate: hosts, network, services, inventories, data stores. Link the architecture chapters |
| Partners and suppliers      | ISP, registrar, hosting, cloud, vendors; what they supply and the contract/contact reference              |
| Value streams and processes | Runbooks (OP-x), discovery pipeline, alerting path, change workflow                                       |

## Service value chain

Each activity gets a concrete counterpart in the estate:

| Activity              | How it happens here                                            |
| --------------------- | -------------------------------------------------------------- |
| Plan                  | Backlog, roadmap, architecture strategy, ADRs                  |
| Improve               | Improvement register, retrospectives, risk review cadence      |
| Engage                | Service catalogue, status communication, user requests         |
| Design and transition | Service design, deployment view, change enablement, validation |
| Obtain/build          | Provisioning scripts, infrastructure as code, CI/CD            |
| Deliver and support   | Monitoring/alerting, incident runbooks, backups, renewals      |

## Service catalogue entry

| Field               | Content                                                  |
| ------------------- | -------------------------------------------------------- |
| Service ID / name   | Stable identifier                                        |
| Purpose             | One sentence: what the user gets                         |
| Users / customers   | Who consumes it                                          |
| Owner               | Role accountable for the service                         |
| Criticality         | e.g. essential / important / best effort                 |
| Components          | Hosts, containers, domains, data stores (link inventory) |
| Availability target | Measurable target                                        |
| Support hours       | Hours and channels                                       |
| RTO / RPO           | Recovery objectives                                      |
| Dependencies        | Upstream services, network, supplier                     |
| Runbooks            | Links to OP-x                                            |
| Practices           | Links to the practice pages                              |

## Service level and reporting

- State the target, the measurement (source, window, percentile) and the
  current status with date.
- An aspirational target is labelled as such and linked to a risk in arc42
  Section 11 until met.
- Keep the measurement source explicit (monitoring query, log, textfile);
  do not report a number without its evidence.

## Operational readiness checklist

- [ ] Service is in the catalogue with owner and users.
- [ ] Dependencies and configuration items are recorded.
- [ ] Monitoring/alerting exists and a runbook explains response.
- [ ] Backup/restore is tested with a date and result.
- [ ] Change path is defined (who approves what).
- [ ] Incident escalation and user communication path is written down.
- [ ] SLA objectives are measurable; current status is recorded.
