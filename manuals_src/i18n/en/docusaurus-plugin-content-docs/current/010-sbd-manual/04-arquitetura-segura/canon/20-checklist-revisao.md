---
id: checklist-revisao
title: Review Checklist - Secure Architecture
description: Binary, auditable checklist for controlling the application of the secure architecture requirements
tags: [checklist, arquitetura, validação, requisitos]
sidebar_position: 20
sidebar_label: Review Checklist
translation:
  source_locale: pt
  source_path: 010-sbd-manual/04-arquitetura-segura/canon/20-checklist-revisao.md
  source_sha256: 1eb53d66968732d421e059f46930fe9753de973ccd7bf3196b32b68285bbf1b2
  source_commit: 47b58588b16109f20293b33dc5d1a15876809904
  target_sha256: 9add8b80b93085248848f3a7c7678e16e81d2473f0dc2c1a89d037bc93356933
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, cycle_iteration, instrument, lifecycle_phase, maturity, provenance, requirement_runtime, threat, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 3700848ef45e43aaa4eff829044b9096eadc929afd42be908a5c5e23989a4fbf
  translated_at: 2026-12-08T12:45:41Z
  stamped_at: 2026-12-08T12:45:41Z
  reviewed_by: null
---

# Review Checklist - Secure Architecture

This checklist applies to all applications assessed according to the criteria defined in this chapter. Each item states the level from which it is required; an item above the application's level is answered «not applicable».
It serves as a binary, auditable verification instrument of the **practical adoption of the secure architecture prescriptions**, enabling:

- Continuous control of the application of requirements `ARC-001` to `ARC-015`
- Verification per project at key moments of the lifecycle
- Generation of operational indicators that can be aggregated by team or organisation

> 🗓️ **It must be reviewed at every release or significant architectural change**, as indicated in `aplicacao-lifecycle`.

---

## 📋 Verification Items {#-itens-de-verificação}

| Item                                                                                                                        | Verified? |
|-----------------------------------------------------------------------------------------------------------------------------|-------------|
| Are the trust zones delimited, justified and documented in a versioned diagram? (`ARC-001`)                   | ☐           |
| Are the externally exposed components inventoried, each with a technical justification and a boundary control (gateway, WAF, ACL)? (`ARC-002`) | ☐           |
| At L2/L3, is there a formal record of the security-focused architecture review (date, participants, decisions)? (`ARC-003`) | ☐           |
| At L2/L3, are the significant structural decisions documented in an ADR (context, alternatives, trade-offs, owner)? (`ARC-004`) | ☐           |
| At L2/L3, was threat modelling of the critical flows carried out, archived and linked to the diagram? (`ARC-005`)                   | ☐           |
| Are there technical isolation controls between sensitive domains, testable and auditable? (`ARC-006`)                     | ☐           |
| At L2/L3, were only approved architectural patterns used, or was non-adherence formally justified? (`ARC-007`)    | ☐           |
| Are the data flows between zones represented in a DFD with an explicit control at each boundary, versioned? (`ARC-008`) | ☐           |
| At L2/L3, is there a documented threshold for "significant change" and evidence of review after the last one that reached it? (`ARC-009`) | ☐           |
| Are the diagrams versioned, accessible and reviewed within the last ≤12 months or at the last significant release? (`ARC-010`)         | ☐           |
| For L3 applications, is there segregation of network, permissions and identity between dev, staging and production? (`ARC-011`)          | ☐           |
| For L3 applications, is there a formal approval checklist signed by a security owner before *go-live* and before releases that change the architecture? (`ARC-012`) | ☐           |
| For L3 applications, is the topology validated automatically in CI/CD, with promotion blocked on failure? (`ARC-013`)        | ☐           |
| At L2/L3, do systems with AI/ML components have explicit trust boundaries (training/inference/agentic), anti-prompt-injection controls (input/output) and provenance of models/datasets, with the AI figuring as a distinct participant? (`ARC-014`) | ☐           |
| At L2/L3, does each AI agent with tool use operate with a dedicated ephemeral identity and minimum scope per tool and environment, without reusing human credentials? (`ARC-015`) | ☐           |
| At L2/L3, or at L1 with an A2+ agent in production under declared AP2/AP3 appetite (US-16), at autonomy A2+, is there an intent declaration in the audit before a destructive tool-call, out-of-band human approval (according to the autonomy level, Policy 16 §11.2), an exercised kill-switch and an audit per tool invocation integrated with Ch. 12? (`ARC-015`) | ☐           |
| At L2/L3, is there ARC requirement → threat → decision/ADR → control → evidence traceability, with approved exceptions (compensation, owner, sunset)? | ☐           |

---

## 📌 Practical Application Notes {#-notas-de-aplicação-prática}

- This checklist must be integrated into sprint tasks, release gates or regular technical reviews.
- It must be used as an instrument of control and operational reporting by the architecture, security and audit teams.
- All fields must be validated with objective evidence (e.g. versioned files, PR comments, internal links).

> ⚠️ In the event of a negative answer on an item that the application's level requires, an approved formal exception must exist (see [US-10](../aplicacao-lifecycle#us-10---gestão-de-exceções-arquiteturais-com-controlos-compensatórios) and the [architecture exceptions](../addon/excecoes)).

---

## 📊 Compliance and KPI {#-conformidade-e-kpi}

- Validation of this checklist makes it possible to declare compliance with Chapter 04 - Secure Architecture.
- The results per project can be aggregated to measure maturity and traceability at organisational level.
- The checklist can feed dashboards, team metrics and continuous audit processes.
