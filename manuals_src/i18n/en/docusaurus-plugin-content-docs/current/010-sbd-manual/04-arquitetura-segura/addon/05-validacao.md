---
id: validacao-arquitetural
title: Architectural Validation Plan
description: Validation criteria per requirement (ARC-001 to ARC-015), with methods, moments and owners, organised by risk level
tags: [tipo:addon, tema:arquitetura, ARC, validacao, evidencia, L1, L2, L3]
sidebar_position: 5
translation:
  source_locale: pt
  source_path: 010-sbd-manual/04-arquitetura-segura/addon/05-validacao.md
  source_sha256: 924e6bd51655bcc39cdd81bfca3b4af8498491f8503243cb44af491828d3812f
  source_commit: d5cbd17fd83969803e4043c36821057f6dbbca29
  target_sha256: 13679b7e08ed03e5d93858b9f7159a2e04dc81545db1ab8e3e956ac880dbec15
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, cycle_iteration, eu_ai_human_oversight, lifecycle_phase, papel_suporte, provenance, requirement_runtime, risk_level, traceability, validation_evaluation]
  glossary_sha256: 113b7a4eb5dc4bcd7502e33b275cf74dbf16b3cd8669b6a89ef2b4c7bcc2218f
  translated_at: 2026-12-08T12:45:36Z
  stamped_at: 2026-12-08T12:45:36Z
  reviewed_by: null
---

<!--template: sbdtoe-addon -->

# Architectural Validation Plan

This document defines how to validate each requirement of the secure architecture catalogue (ARC-001 to ARC-015), specifying:

- **what to validate** - the concrete conformity criterion;
- **how to validate** - the method or artefact used;
- **when** - the moment in the lifecycle at which validation must take place;
- **owner** - the role that validates.

---

## Validation per Requirement {#validação-por-requisito}

| Requirement | What to validate | How to validate | When | Owner |
|-----------|---------------|--------------|--------|-------------|
| ARC-001 | Trust zones identified and documented | Diagram with zones marked, justified and versioned in a repository | Initial design; after a change of topology or boundaries | Technical architect |
| ARC-002 | External exposure minimised and justified | Inventory of exposed components; each exposure with an associated control and a documented technical justification | Architecture review; exposure audit | AppSec, Architect |
| ARC-003 | Security-focused architecture review | Formal review record (minutes, checklist or AppSec report) with date, participants and decisions | Before a significant release; after a structural change | AppSec |
| ARC-004 | Architecture decisions documented | ADR or equivalent with context, alternatives, decision taken, accepted trade-offs and owner | Whenever a structural decision with an impact on security, isolation or dependencies occurs | Technical architect |
| ARC-005 | Threat modelling integrated into critical flows | Threat modelling output with identified threats, flows covered and mitigations recorded; linked to the architecture diagram | Initial design; after a significant change of flow or component | AppSec, Architect |
| ARC-006 | Technical isolation controls between sensitive domains | Evidence of active isolation (network policies, logical firewalls, API segmentation); testable and auditable configuration | Architecture review; network configuration inspection | AppSec, DevSecOps |
| ARC-007 | Reusable and approved architecture patterns | Pattern repository with the date of last review; evidence of use of an approved pattern recorded in an architecture review | Project start; introduction of a new structural component | Architecture team |
| ARC-008 | Data flows between trust zones protected | DFD with explicit controls at each trust boundary; updated and versioned in a repository | Initial design; after a change to data flows | Architect, AppSec |
| ARC-009 | Significant changes trigger a new review | Documented process with a definition of the "significant change" threshold; evidence of a review carried out after the last relevant change | After each change that reaches the threshold defined in the process | Architect, PO |
| ARC-010 | Architecture diagrams versioned and accessible | Diagram in the repository with version history; accessible to the relevant teams; reviewed within the defined period | Periodic review (at least annual or per significant release) | Architect, DevOps |
| ARC-011 | Logical and physical segmentation between environments | Evidence of network, permission and identity segregation between dev, staging and prod; documented and verifiable by audit | Infrastructure review; cross-environment permissions audit | Platform engineering, Software Architects, AppSec |
| ARC-012 | Formal approval criteria for high-risk applications | Formal checklist completed and signed by the security owner; approval record prior to deployment to production | Gate for *go-live* and for releases that change the architecture, for L3 applications | AppSec, Security owner |
| ARC-013 | Automatic topology validation in CI/CD or as code | CI job with topology validation output; execution logs available; failures block promotion | Per pipeline run; periodic coverage review | DevSecOps, Architect |
| ARC-014 | Architecture patterns specific to systems with AI/ML components | AI/ML trust boundaries in the DFD, with the AI as a distinct participant; input and output controls against prompt injection; provenance of models and datasets; human oversight proportional to autonomy | Initial design; introduction or replacement of an AI component | Architect, AppSec |
| ARC-015 | AI agents operate as isolated *principals* with a mandate and least privilege | Dedicated ephemeral identity and minimum scope per tool; at A2+, intent declaration, out-of-band approval, exercised kill-switch and audit per tool invocation (US-16 checklist) | Before activation of the *mandate*; at each increase in autonomy level | Architect, AppSec |

---

## Application by risk level {#aplicação-por-nível-de-risco}

| Validation criterion | L1 | L2 | L3 |
|-----------------------|:--:|:--:|:--:|
| Informal validation by the technical architect | ✔ | ✔ | ✔ |
| Formal review with a record (minutes, checklist or AppSec report) | - | ✔ | ✔ |
| Evidence archived with the release | - | ✔ | ✔ |
| Diagram updated and versioned (`ARC-010`) | ✔ | ✔ | ✔ |
| Review triggered by a significant change (`ARC-009`) | rec. | ✔ | ✔ |
| Review by an independent security role | - | - | ✔ |
| Formal approval gate before deployment to production | - | - | ✔ |
| Automatic topology validation in CI/CD | - | - | ✔ |

---

## Notes {#notas}

- Validation accompanies the architecture throughout the lifecycle. Each review *trigger* (new integration, change to data flows, risk reclassification) must set off the validation of the affected ARC requirements.
- For L1, a simple checklist verified by the architect or technical lead is sufficient for the requirements marked as mandatory (ARC-001, ARC-002, ARC-006, ARC-008, ARC-010).
- ARC-003, ARC-004, ARC-005 and ARC-009 are oriented towards the decision process: the evidence is the record of the decision, not just the final diagram.

---

> For the requirements catalogue, see the [ARC Requirements Catalogue](./catalogo-requisitos-arquitetura).
> For requirement→decision→evidence traceability, see [Architectural Traceability](./rastreabilidade-arquitetural).
> For exception management, see [Exception Management](./excecoes).
