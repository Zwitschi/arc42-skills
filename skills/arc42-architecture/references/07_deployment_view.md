# Section 7 — Deployment View

Purpose: show the physical/infrastructure mapping: environments, nodes,
artefacts, networks and how building blocks are deployed.

## Ask first
- Which environments exist (dev, test, staging, prod) and are they in scope?
- Which infrastructure elements (nodes, clusters, containers, managed
  services, network zones) exist, and what runs on them?
- How do infrastructure elements communicate (ports, protocols, zones)?
- How are artefacts built and released (CI/CD, images, IaC)?
- Which deployment scenarios matter (blue/green, failover, scaling)?

## Content
- **7.1 Infrastructure Level 1** — top-level infrastructure diagram and
  table `INF-n | Element | Responsibility`, plus mapping of `BB-n` blocks
  to elements (`BB-n → INF-m`).
- **7.2 Infrastructure Level 2** — optional deeper views for complex or
  security-critical zones.
- Environments, deployment procedure and configuration references.

## Diagram
Mermaid flowchart or C4 Deployment, grouped by environments/zones.
File `diagrams/07-deployment.mmd`.

## Anti-patterns
- Deployment details without mapping back to building blocks.
- Mixing environments in a way that hides differences.
- Storing secrets or connection strings.

## Exit checklist
- [ ] Every building block is deployed somewhere (or explicitly excluded)
- [ ] Nodes/zones and protocols shown
- [ ] Environment differences noted
