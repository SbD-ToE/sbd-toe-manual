---
id: checklist-revisao
title: Checklist - Training and Secure Onboarding
sidebar_label: Review Checklist
description: Binary, traceable verification checklist of the adoption of the practices of Chapter 13.
tags: [checklist, formacao, onboarding, controlo, validacao, auditoria]
sidebar_position: 20
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/canon/20-checklist-revisao.md
  source_sha256: 815647573ef6a7c6cc925c00fc4e7844ce2144531383a5b0c66f809f8946582a
  source_commit: fe2447ea8fa84456ab35d12f124cbe42d55a1d0a
  target_sha256: 7c8d95248d9d20d4975cf9846cf1dcfb2c1ef81b666314d60fbab73a2d638a31
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, capacitacao, chapter_role, cycle_iteration, lifecycle_phase, maturity, mcp_reading_programa, papel_suporte, practitioner_manual, programme_line, sbdtoe_sbd, trilho_formativo, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 657b81e19efa78ef55777cde45760d195230607f7aa353454ab54176214091fa
  translated_at: 2026-12-08T12:48:14Z
  stamped_at: 2026-12-08T12:48:14Z
  reviewed_by: null
---


# Periodic Review Checklist - Training and Secure Onboarding

This checklist applies to all **technical staff, internal or external**, with a direct impact on the development, operation or maintenance of software.
It enables a **binary, objective and traceable** assessment of the practical adoption of the prescriptions of **Chapter 13 - Training and Secure Onboarding** (`TRN-001` to `TRN-009`).

> 🛠️ This checklist verifies risk-proportional training, technical validation before permissions are granted, third-party management and the existence of active security practices in the teams.

---

## 📋 Verification Items {#-itens-de-verificação}

| Item                                                                                                              | Verified? |
|-------------------------------------------------------------------------------------------------------------------|-------------|
| Are there training tracks defined by functional profile and criticality level (L1–L3), with mandatory modules, duration and periodicity? (`TRN-001`) | ☐           |
| Is the track assigned to the staff member before the start of autonomous technical activity? (`TRN-002`)                    | ☐           |
| Is security onboarding (policies, secrets handling, incident process, controls of the role) completed before autonomous work? (`TRN-002`) | ☐           |
| Is there objective validation of completion with a defined minimum threshold and a remediation path for results below it? (`TRN-003`) | ☐           |
| Is the validation result traceable to the staff member and to the content version, archived in an institutional repository? (`TRN-003`) | ☐           |
| Is access to L2+ repositories, pipelines or environments conditional on evidence of valid onboarding? (`TRN-004`) | ☐           |
| Is there continuous training differentiated by level (L2 ≥ half-yearly, L3 ≥ quarterly), with attendance recorded? (`TRN-005`) | ☐           |
| Is the training content under version control and reviewed after triggers (incidents, policy changes, new vulnerability classes)? (`TRN-006`) | ☐           |
| Is there an equivalent onboarding process for third parties, with a responsibility statement and a record (for example, name, entity, date and validator)? The training track is mandatory at L2/L3 and recommended at L1; the statement, at all levels (`TRN-007`) | ☐           |
| Is there a formal Security Champions programme in L3 teams (documented role, allocated time, traceable appointment)? (`TRN-008`) | ☐           |
| Are there training effectiveness KPIs defined and collected, with deviations triggering corrective action (owner and deadline)? (`TRN-009`) | ☐           |
| Is there an active practical reinforcement mechanism (PR clinics, war rooms, CTFs or labs) and a repository of PR good practices? | ☐           |
| Is there mandatory training in the secure use of AI and tooling (when to trust vs. validate outputs, guardrails, validation of generated code and tests)? | ☐           |
| Do the teams have access to the SbD-ToE training manual per chapter and to a formal support channel (SPOC/Champion) during onboarding? | ☐           |
| Is there an isolated sandbox environment for contractors to practise in before access to real systems? | ☐           |
| Do incidents whose root cause is training result in an update of the training content? | ☐           |

---

## 🔄 Operational Integration {#-integração-operacional}

- This checklist may be integrated into **onboarding flows, permission reviews, initial PRs, internal audits or quarterly security cycles**.
- Verification must be based on **concrete evidence**: quizzes, PR comments, LMS records or attachments to tickets.
- The data may be aggregated by project, team or supplier, feeding security dashboards and reports.

> ⚠️ **Practices not met must have a documented formal justification**, approved by AppSec, GRC or technical management (waiver or temporary exception).

---

## ✅ Compliance and KPI {#-conformidade-e-kpi}

- This checklist makes it possible to declare **compliance with the practices of Chapter 13** in an auditable and measurable way.
- The number of affirmative answers may be used as an **indicator of the organisation's maturity** in upskilling-based security.
- The data generated must be included in **continuous improvement plans, lifecycle audits and technical quality objectives**.
