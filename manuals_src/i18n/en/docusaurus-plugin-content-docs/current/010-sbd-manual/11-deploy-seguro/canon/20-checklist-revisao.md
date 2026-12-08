---
id: checklist-revisao
title: Checklist - Secure Deployment
sidebar_label: Review Checklist
description: Objective and binary verification of the application of secure deployment practices in a specific project.
tags: [checklist, controlo, deploy, rollback, validação]
sidebar_position: 20
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/canon/20-checklist-revisao.md
  source_sha256: d93fe00fcc4ef96e258f3f78c10e4e6be955002a8c65e91148a621f6d64eb720
  source_commit: fa24962dcc95222de19014372a11fc4d0a11beeb
  target_sha256: d2ae0a8935f275e0cb2dd45f3235016d5eebbcc0280f1f9eca22357dcba53112
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, cycle_iteration, instrument, lifecycle_phase, maturity, provenance, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 2edc1b6079c67d6a72c5f28dd3c1f7639c9760dd22aa141ec41bda30468be83e
  translated_at: 2026-12-08T12:47:38Z
  stamped_at: 2026-12-08T12:47:38Z
  reviewed_by: null
---

# Periodic Review Checklist - Secure Deployment

This checklist applies to all applications about to be placed in production, especially those classified as L2 or L3.
It serves as an instrument of binary and auditable verification of the practical adoption of the prescriptions of Chapter 11 (`DPL-001` to `DPL-011`), enabling:

- Formal control of secure execution
- Verification of the existence of a tested rollback
- Confirmation of operational validation before deployment

Its review is recommended before any release, rollback or relevant configuration change, as indicated in `aplicacao-lifecycle`.

---

## 📋 Verification Items {#-itens-de-verificação}

| Item                                                                                              | Verified? |
|---------------------------------------------------------------------------------------------------|-------------|
| Is there a formal human approval of the deployment recorded with a timestamp and the approver's identity? (`DPL-001`; under appetite AP3, the recorded approval is that of the criteria under which the pipeline promotes) | ☐ |
| Do the promoted artefacts have a signature/hash and provenance (commit SHA, run id) verified at deployment, with automatic rejection of those that lack them? (`DPL-002`) | ☐           |
| Do the automatic security gates (critical CVEs, tests, secret scanning) block the deployment in the event of failure, with evidence of execution? (`DPL-003`) | ☐           |
| Are the validations integrated into conditional gates parameterised by criticality (L1–L3)?     | ☐           |
| Is there an up-to-date SBOM linked to the artefact, and are all findings resolved or covered by a formally approved exception (approver and validity)? | ☐           |
| Does each deployment have a unique ID and a record that associates who approved it, the artefact, commit SHA, time, environment and gates, making it possible to trace from incident to commit? (`DPL-004`) | ☐           |
| Is there a documented rollback procedure, tested at the cadence of Policy 27 §7 (annual at L1, quarterly at L2/L3), with the date and maximum time verified? (`DPL-005`) | ☐           |
| Are there mechanisms for immediate reversibility (blue/green, toggles), with previous releases documented and reversible (L3)? (`DPL-009`) | ☐           |
| Do the deployment credentials have minimum scope and a short life, not shared between applications, with usage logs, and do they use OIDC/workload identity at L3 (and at L2 where the platform supports it)? (`DPL-006`) | ☐           |
| Was validation in a representative staging environment (same versions/configuration, non-real data) carried out before promotion (L2/L3)? (`DPL-007`) | ☐           |
| Is the production pipeline segregated, with secrets in separate vaults and access via MFA and RBAC? | ☐           |
| Is there monitoring during the deployment window and a post-deployment observation period by level, with thresholds for automatic rollback and a response playbook per incident? (`DPL-008`) | ☐           |
| For critical components, is the deployment progressive (canary, blue-green or feature flags), with thresholds and rollback criteria per stage (L3)? (`DPL-009`) | ☐           |
| When the system includes an AI agent or a *load-bearing* AI model (L2/L3), does the *eval suite* run as a gate on promotions that change the model, *skill files* or *system prompts*, with *rollback* of those versions independent of the application rollback? (`DPL-010`) | ☐ |
| In systems with AI agents, is a major model version change promoted by canary (L2/L3), with an automatic autonomy demotion gate at L3? (`DPL-011`) | ☐ |
| Do the feature flags have mandatory metadata (owner, scope, activation, expiry), are they versioned as code, auditable, evaluated in the backend and reviewed periodically? | ☐           |
| Does the release follow semantic versioning with a technical and security changelog (fixed CVEs, breaking changes)? | ☐           |
| Do exceptions to gates follow a versioned template (approver by severity, validity in line with Policy 05 §7), and do irreversible actions and go/no-go decisions require a human record (who, when, why, evidence)? | ☐           |
| In systems with a *load-bearing* AI agent or model, does the *eval suite* run as a mandatory gate whenever the model/*skill files*/*system prompts* change, is the *rollback* of the model and of the *prompt/skill* independent of the application rollback, and do the *release notes* record the model/skill/eval version + `mandate_ref` (`DPL-010`)? | ☐           |
| In L2 and L3 agentic systems, is a major model version change promoted via *canary* with objective criteria, and, at L3, is there an automatic gate that lowers the `autonomy_level` when the *eval suite* does not confirm the level (`DPL-011`)? | ☐           |

---

## 🔄 Operational Integration {#-integração-operacional}

- This checklist may be integrated into pipelines, release approval flows, production gates or technical audits.
- Each item must be validated with objective evidence (e.g. approval logs, SBOM files, rollback reports, pipeline screenshots).
- The results may be linked to the lifecycle of the artefact, the application or the service.

In the event of a negative answer, a formal, approved and documented exception must exist, in line with the chapter's model.

---

## ✅ Compliance and KPI {#-conformidade-e-kpi}

- Validation of this checklist makes it possible to declare compliance with Chapter 11 - Secure Deployment.
- The count of affirmative answers may be used to measure the degree of adoption of the prescribed practices.
- This result may be aggregated by team, domain or organisation as an indicator of operational maturity.
