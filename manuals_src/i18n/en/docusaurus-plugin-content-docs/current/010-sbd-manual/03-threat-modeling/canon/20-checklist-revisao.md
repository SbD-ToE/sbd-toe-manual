---
id: checklist-revisao
title: SbD-ToE Checklist - Threat Modelling
sidebar_label: Review Checklist
sidebar_position: 20
description: Binary, auditable checklist of the adoption of the threat modelling practices of Chapter 03
tags: [checklist, threat-modeling, validação, auditoria, rastreabilidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/03-threat-modeling/canon/20-checklist-revisao.md
  source_sha256: 6ea57ecef28a48d48499ac87ea1b52cf69047519c8e80614cb91d62ed8e37f5f
  source_commit: 8c3c746919cddb4069cec0ea87e1ab0499ce16fa
  target_sha256: 3da69e54a370219c4467b920eaab1311eec4116578dd16dcb0f13a88b3d7cabe
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, instrument, maturity, requirement_runtime, sbdtoe_sbd, threat, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 27953e85849dea2c3aa24ac31650e0833963f7ace68f68958556908745594aa9
  translated_at: 2026-12-08T12:45:28Z
  stamped_at: 2026-12-08T12:45:28Z
  reviewed_by: null
---

# Periodic Review Checklist - Threat Modelling

This checklist applies to all applications with L2 or L3 criticality, or that involve sensitive flows, external exposures or relevant architecture changes. At L1, when the application processes personal data, the question on LINDDUN applies, in its light form, over the personal-data flows (`THR-003`).

It serves as a binary, auditable verification instrument of the **practical adoption of the prescriptions of Chapter 3 - Threat Modelling** (`THR-001` to `THR-008`), enabling:

- Formal verification in technical reviews and audits;
- Control of traceability between threats, requirements and controls;
- Generation of operational indicators that can be aggregated by project or team.

> 🗓️ **Review is recommended at the start of each epic or critical feature, and before significant changes to the system.**

---

## 📋 Verification Items {#-itens-de-verificação}

| Item                                                                                                  | Verified? |
|-------------------------------------------------------------------------------------------------------|-------------|
| Is there a formal, documented threat model for the application (L2+), traceable to the architecture version assessed? | ☐           |
| Does the model include up-to-date DFDs with explicit, justified trust boundaries?                      | ☐           |
| Was a structured methodology applied, with STRIDE as the baseline?                                    | ☐           |
| Do systems that process personal data apply LINDDUN over the same DFD?                               | ☐           |
| Does each threat have an explicit formal disposition (mitigated, accepted, transferred or excluded) with a named owner? | ☐           |
| Does each accepted risk have a documented justification, formal approval and a reassessment deadline?              | ☐           |
| Is there verifiable threat → requirement → backlog → validation traceability, with the threat ID referenced? | ☐           |
| Is the threat model versioned, and was it updated within the defined period (≤30 days after a trigger or per release), with a freshness gate in the CI/CD? | ☐           |
| Was the threat model reviewed by independent AppSec before go-live (L2+), with evidence?             | ☐           |
| Do systems with AI/ML components have an extended threat model (prompt injection, model poisoning) referenced to MITRE ATLAS or NIST AI 100-2? | ☐           |
| Do AI agents with tool use have an agentic DFD and a threat library cited by canonical ID and anchored to controls? | ☐           |
| Were abuse/misuse cases derived and integrated into the backlog as traceable requirements?               | ☐           |
| Was the threat model validated and approved by an explicitly responsible person, distinct from the supporting artefacts? | ☐           |
| Do the threat modelling artefacts have defined access control, classification and retention?          | ☐           |
| Were the threats prioritised by business impact, and is that prioritisation reflected in the backlog?         | ☐           |

---

## 🔄 Operational Integration {#-integração-operacional}

- This checklist can be integrated into **architecture reviews, release gates, CI/CD pipelines or sprint planning sessions.**
- Each item must be validated with **objective evidence**: DFD models, STRIDE files, comments in PRs, links to requirements in the backlog, session records, etc.

> ⚠️ In the event of a negative answer, a documented formal exception must exist, with an owner and a reassessment deadline, in accordance with the Ch. 2 model.

---

## ✅ Compliance and KPI {#-conformidade-e-kpi}

- Validation of this checklist makes it possible to declare **compliance with Chapter 3 - Threat Modelling**.
- The count of affirmative answers can be used to **measure the degree of adoption of the prescribed practices**.
- This result can be aggregated by team, domain or organisation as an **indicator of maturity and risk coverage**.

> 📌 This operational mechanism is aligned with the model of traceability and continuous control defined in SbD-ToE.
