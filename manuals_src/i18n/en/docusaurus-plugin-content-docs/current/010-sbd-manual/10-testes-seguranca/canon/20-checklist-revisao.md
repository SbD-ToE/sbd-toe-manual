---
id: checklist-revisao
title: Checklist - Security Testing
description: Instrument for binary and auditable verification of the practical adoption of continuous security validation practices.
tags: [checklist, revisão, testes, segurança, conformidade, rastreabilidade]
sidebar_position: 20
sidebar_label: Review Checklist
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/canon/20-checklist-revisao.md
  source_sha256: 54e84ba6046d9709ffb23a6cc76b15ebaccb7000fd5cda0191c5f28eef8145d6
  source_commit: a3f8983ca887174c391f28ec3edb9a79cd239613
  target_sha256: 9479b588dad5d3573086314fe9204752f39c9d5ec575c9e39434e9653fff726b
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, cycle_iteration, framework_source_corpus, instrument, lifecycle_phase, maturity, mcp_reading_programa, programme_line, risk_level, sbdtoe_sbd, traceability, transversal, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 56b338e390116ac26ed0cc0e611d63195b613f448ad9d677fbc70522e29b7b03
  translated_at: 2026-12-07T09:37:26Z
  stamped_at: 2026-12-07T09:37:26Z
  reviewed_by: null
---


# Periodic Review Checklist - Security Testing

This checklist applies to all applications that require security validation in their lifecycle, and serves as an instrument of **binary and auditable** verification of the **practical adoption of the prescriptions of Chapter 10 - Security Testing** (`TST-001` to `TST-010`), enabling:

- Control of the proportional application of tests (by level L1–L3);
- Objective verification of the presence, execution and treatment of tests;
- Generation of operational indicators that can be aggregated by project, team or organisation.

> 🗓️ **Its review is recommended at each release, architecture change or relevant regression**, as indicated in `aplicacao-lifecycle`.

---

## 📋 Verification Items {#-itens-de-verificação}

| Item                                                                                                      | Verified? |
|-----------------------------------------------------------------------------------------------------------|-------------|
| Is there a documented and versioned test strategy, proportional to risk (L1–L3), mapped to the requirements of Ch. 02 and reviewed in the last year or after a change in risk/architecture? (`TST-001`) | ☐           |
| Does the pipeline run automatic and traceable SAST, with a versioned rule profile and a false-positive baseline approved by AppSec? (`TST-002`) | ☐           |
| Is DAST run in staging with a defined scope, authentication and findings policy, without real data (where applicable)? (`TST-005`) | ☐           |
| Do L3 applications have IAST instrumented in staging with verified coverage of critical flows? (`TST-010`) | ☐           |
| Has fuzzing been applied to the components that process complex input, with a managed corpus (where applicable)? (`TST-009`) | ☐           |
| Does each fixed vulnerability have a security regression test integrated into the pipeline and linked to the original finding? (`TST-006`) | ☐           |
| Are minimum test coverage thresholds by risk level defined and measured? (`TST-007`)        | ☐           |
| Are the tests integrated into the pipeline with gates that block promotion when the minimum criteria are not met, and does the build block unjustified critical findings? | ☐           |
| Are findings triaged, classified and managed with a lifecycle and a remediation SLA by severity, centralised on a management platform? (`TST-003`) | ☐           |
| Are security exceptions formally approved, with justification, deadline and retest plan, and are expired ones revalidated? | ☐           |
| Is test evidence reproducible and auditable from the same code state, linked to the commit or release? (`TST-004`) | ☐           |
| Does each pass/fail decision and each override have an explicit human owner recorded (under appetite AP2/AP3, whoever approved the gate criteria)?                        | ☐           |
| Are the assets of the testing process protected (real data forbidden by default, segregated least-privilege credentials, masking of secrets in logs)? | ☐           |
| Has PenTesting been carried out with a defined scope, documented methodology and rules of engagement, with retesting of fixes and integration of findings (where applicable)? (`TST-008`) | ☐           |
| Is the programme's effectiveness measured with KPIs (coverage, resolution SLA, regression, noise) and are findings automatically communicated to the teams? | ☐           |
| Is the use of AI in testing covered by policy (minimisation, masking, no auto-merge of patches), with versioned eval suites as a gate for AI agents, and TLPT readiness prepared for entities subject to DORA (where applicable)? | ☐           |
| **Boundary item** — has the complementary verification covered in other chapters been confirmed as executed: composition analysis/SCA (Ch. 05), scanning of secrets, IaC and container images (Chs. 06 to 09) and functional validation of security requirements (Ch. 02), without duplicating the respective controls? | ☐           |

---

> 📐 The **boundary item** above is a deliberate and localised exception to the top-down derivation of this checklist: the testing chapter is the natural lens through which the auditor asks *"is everything verified?"*, but real security verification is distributed across several chapters. The item confirms its execution without reopening the controls, which remain within the competence of the respective chapters. The complete map is in the [cross-cutting verification matrix](../addon/matriz-verificacao-transversal).

---

## 🔄 Operational Integration {#-integração-operacional}

- This checklist may be integrated into **pipelines, release reviews, internal audits or production gates**;
- Results may be traced by **commit, release, application or team**;
- Each item must be validated with **objective evidence** (e.g. pipeline logs, test reports, issues, PR comments, PenTesting reports).

> ⚠️ In the event of a negative answer, a formal, approved and documented exception must exist.

---

## ✅ Compliance and KPI {#-conformidade-e-kpi}

- Validation of this checklist makes it possible to declare **compliance with Chapter 10 - Security Testing**;
- The count of affirmative answers may be used to **measure the degree of adoption of the prescribed practices**;
- This result may be aggregated by team or project as an **indicator of operational maturity**.

> 📌 This mechanism is aligned with the model of continuous control, traceability and proportionality defined in the SbD-ToE.
