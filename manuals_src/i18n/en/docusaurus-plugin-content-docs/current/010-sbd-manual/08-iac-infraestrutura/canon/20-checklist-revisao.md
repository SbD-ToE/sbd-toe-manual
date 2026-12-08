---
id: checklist-revisao
title: Review Checklist - Infrastructure as Code (IaC)
sidebar_position: 20
sidebar_label: Review Checklist
description: Binary and auditable checklist to verify the practical application of the security prescriptions for IaC.
tags: [checklist, validação, revisão, iac, infraestrutura como código, controlo]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/08-iac-infraestrutura/canon/20-checklist-revisao.md
  source_sha256: 11ec6b7378393b0e4459318d232094094af86fe6aea4c5fdb7c56e81362cf754
  source_commit: 171167c28dc2ffd12b4ddeb24a7e389c440c64c1
  target_sha256: a6a85cbf5dd6f8b06141c2548980c17462c20e6145fe91d47ea11695bf5ef5bc
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, instrument, maturity, practitioner_manual, provenance, sbdtoe_sbd, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: b542f955091e886d540c4d5161aa4c8b83138043b41c25a508b852e6b4a16713
  translated_at: 2026-12-08T12:46:44Z
  stamped_at: 2026-12-08T12:46:44Z
  reviewed_by: null
---


# Periodic Review Checklist of IaC Practices

This checklist applies to all Infrastructure as Code (IaC) projects developed or maintained internally. It serves as an instrument of binary and auditable verification of the practical adoption of the prescriptions of Chapter 08, enabling:

* Objective control of the application of requirements `IAC-001` to `IAC-013`;
* Integration with PR, release, audit and onboarding processes;
* Generation of operational and compliance indicators.

> 🗓️ Review is recommended at each new release, relevant PR or change to a critical environment.

---

## 📋 Verification Items {#-itens-de-verificação}

| Item                                                                             | Verified? |
| -------------------------------------------------------------------------------- | ----------- |
| Is the remote backend configured with authentication and locking, with lock logs available? (`IAC-001`) | ☐           |
| Are the dev/staging/prod environments segregated and versioned in distinct directories or workspaces? (`IAC-002`) | ☐           |
| Does the pipeline run blocking validations (lint/syntax, security scanner and policy) whose failure prevents the `apply`? (`IAC-003`) | ☐           |
| Do modules use a fixed version or hash (no `latest`/`main`), from allowlisted sources (L2–L3; recommended at L1), with verified provenance/integrity? (`IAC-004`) | ☐           |
| Is there a versioned history with semantic tags and notes per release? (`IAC-005`) | ☐           |
| Are naming/tagging/layout conventions validated automatically, and are resources without mandatory tags rejected? (`IAC-006`) | ☐           |
| Does each `apply` occur only after recorded human approval of the `plan` attached to the PR, with no manual `apply` outside the pipeline? (`IAC-007`; under appetite AP2/AP3, it may occur under the approved policy rules, Policy 22 §2) | ☐           |
| Is it possible to trace, for any resource, the originating IaC file, environment and pipeline? (`IAC-008`) | ☐           |
| At L3, is enforcement of the organisation's own versioned policies blocking at pre-merge and pre-apply, with blocking logs? (`IAC-009`; recommended at L2) | ☐           |
| Are `plan`/manifest artefacts versioned with a hash, with integrity confirmed before the `apply` and without reuse across environments? (`IAC-010`) | ☐           |
| Is there automated secret scanning and a prohibition of secrets in code, with vault integration (Vault/KMS/OIDC) and short-lived ephemeral credentials? (`IAC-011`) | ☐           |
| Is there automated detection of drift between the IaC and the real state, with alerts, treated as a security failure corrected via PR? (`IAC-012`) | ☐           |
| Is there a formal periodic review of modules/templates with records (date, owner, findings) and removal of obsolete or vulnerable ones? (`IAC-013`) | ☐           |
| Is all proposed IaC treated as untrusted input by origin (human, template, generator or assisted tool)? | ☐           |
| Are exceptions managed in a versioned format with a blocking TTL, and is there a rollback/kill-switch procedure for `destroy` in production? | ☐           |

---

## 🔄 Operational Integration {#-integração-operacional}

* This checklist may be applied manually (e.g. PR review) or integrated into CI/CD as a gate.
* It may be used in formal architecture reviews, releases or the onboarding of new repositories.
* Each item must be validated with objective evidence:

  * `backend.tf` files, `tfsec` logs, CI screenshots, hashes in releases, etc.

> ⚠️ Negative answers require a formal, approved and documented exception (see governance model).

---

## 📊 Compliance and KPI {#-conformidade-e-kpi}

* Validation of this checklist makes it possible to declare compliance with Chapter 08 - Infrastructure as Code.
* The count of verified items may be used for operational KPIs of adoption and maturity.
* It may be included as evidence in audits, exception processes or release gates.

> 📌 This mechanism is aligned with the model of continuous control and traceability defined in SbD-ToE.
