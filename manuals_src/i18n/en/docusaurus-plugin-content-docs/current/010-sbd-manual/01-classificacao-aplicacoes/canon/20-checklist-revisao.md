---
id: checklist-revisao
title: Review Checklist - Application Classification
sidebar_position: 20
sidebar_label: Review Checklist
tags: [canon, checklist, controlo, projeto, aplicacao]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/01-classificacao-aplicacoes/canon/20-checklist-revisao.md
  source_sha256: a1c7e61b31deaca656a85a5c8a6ff0a38f8667f96dc8a09a3e24b3021a47e68e
  source_commit: 256f441240c3cf9fd9940af614a2f6c31f68c120
  target_sha256: 1c4e38de19d484451a8d9ce8e299cbbb8cb28a2df16968e670a2f189949349a3
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, cycle_iteration, deterministic, instrument, maturity, role_tech_lead, sbdtoe_sbd, threat, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 5db6a4b25194691c747c03f273d909edd249bc4d5c6c1a0b2080d00bf13ad42d
  translated_at: 2026-12-08T12:44:58Z
  stamped_at: 2026-12-08T12:44:58Z
  reviewed_by: null
---

# Review Checklist - Application Criticality Classification

This checklist applies to all applications classified according to the criteria defined in Chapter 01 - Application Criticality Classification.
It serves as an instrument for periodic verification, internal audit and an operational maturity KPI, making it possible to confirm whether:

- The classification is up to date and justified;
- The corresponding minimum controls have been applied;
- There is traceable evidence supporting the risk decisions.

> 🗓️ **A review is mandatory at least at the cadence of Policy 04 §3.1 (annual at L1, half-yearly at L2, quarterly at L3; `CLA-005`)**, and whenever there are relevant changes (functionality, data, exposure).

---

## 📋 Verification Items {#-itens-de-verificação}

| Item                                                                                               | Verified? |
|----------------------------------------------------------------------------------------------------|-------------|
| Is there a formal, documented criticality classification covering the three axes (exposure, data, impact)? | ☐           |
| Was the classification approved by the authority proportional to the level (L1 tech lead or equivalent, L2 AppSec, L3 CISO after validation by AppSec), dated and assigned to a responsible person? | ☐           |
| Does the assigned level determine and activate the minimum controls, traceable to the current pipeline or backlog? | ☐           |
| Was it assessed whether the risk attributes (detectability, non-determinism, delegation or automatic execution) require reinforcement to the next level up, and was this applied where indicated? | ☐           |
| Whenever automation or decision support (incl. AI) alters exposure, data or delegation, were the axes reassessed with the rationale recorded? | ☐           |
| Are reclassification criteria and triggers documented?                                      | ☐           |
| After each significant change, was the classification reassessed within the defined maximum period (≤30 days)? | ☐           |
| Was the classification reviewed within the periodic cycle for its level (L1 annual, L2 half-yearly, L3 quarterly), with evidence? | ☐           |
| Do risk acceptance decisions verify the formal criteria for the level (sufficient evidence; severity of the residual risk within the maximum acceptable at the level, on the scale of Policy 03 §5)? | ☐           |
| Is the accepted residual risk documented with compensation, owner and expiry date, with no expired exceptions awaiting renewal? | ☐           |
| At L2 and L3, is each risk validated by at least one threat from a recognised catalogue (STRIDE, MITRE ATT&CK or CAPEC)? (Optional at L1.) | ☐           |
| Is the application listed in a central inventory or GRC with level, review date, owner and compliance status, accessible for audit? | ☐           |
| Is the classification decision recorded in a versioned, traceable repository?                  | ☐           |
| Where a tool took part in the classification, are the tool, version, date and final human decision recorded? | ☐           |

---

## 🔄 Final Notes {#-notas-finais}

- This checklist may be used as a digital form or review template, and integrated into pipelines, dashboards or backlog tools.
- Complete validation makes it possible to assert compliance with Chapter 01 - constituting objective evidence of maturity and security control in the SbD-ToE model.
- It must be archived as an auditable record and associated with the corresponding release cycle.
