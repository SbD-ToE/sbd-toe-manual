---
id: checklist-revisao
title: Checklist SbD-ToE - Governance and Contracting
sidebar_position: 20
description: Binary control checklist of the application of governance practices per project
tags: [checklist, revisao, controlo, projeto, excecoes, aprovacao, contratacao]
sidebar_label: Review Checklist
translation:
  source_locale: pt
  source_path: 010-sbd-manual/14-governanca-contratacao/canon/20-checklist-revisao.md
  source_sha256: 66bda175609dcb7e82aab8ef18db80c8c847942e5ed3ef5b63fdd0477313d33f
  source_commit: 6897d2f454a299174ff80e5de277486f63fbd0da
  target_sha256: b928e74d7f0ff477cad88a2f543e3206ce2642a6ac5a31577395224752b9f55d
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, avaliacao, chapter_role, cycle_iteration, maturity, risk_level, sbdtoe_sbd, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 22d2b29f5da2ed7f1c130445c62c7ccb9fcaa0398a5a6a758039b80813d638a1
  translated_at: 2026-12-08T12:48:30Z
  stamped_at: 2026-12-08T12:48:30Z
  reviewed_by: null
---


# Periodic Review Checklist - Governance and Contracting

This checklist applies to **projects, applications or contracts** with a technical impact and aims to validate the practical application of the practices prescribed in Chapter 14 - Governance and Contracting (`GOV-001` to `GOV-017`).

> 📌 It must be used in formal reviews, internal audits, project milestones or technical revalidation cycles.

---

## 📋 Verification Items {#-itens-de-verificação}

| Item                                                                                                                   | Verified? |
|------------------------------------------------------------------------------------------------------------------------|-------------|
| Is there a formal security governance model approved by management and reviewed within ≤12 months? (`GOV-001`)             | ☐           |
| Does the application or project have a formally designated and registered security owner? (`GOV-002`)                          | ☐           |
| Is the criticality level (L1–L3) documented and justified?                                                         | ☐           |
| Are the approval authorities per risk level documented and known to the decision-makers, with traceable escalation? (`GOV-003`) | ☐           |
| Are the risk-proportional minimum requirements identified and applied?                                         | ☐           |
| Is there a formal exception management process, recording each exception with owner, compensating measure, referenceable evidence, expiry date (TTL of Policy 05 §7) and a revalidation alert 15 days before (or at the midpoint of the TTL, if shorter than 30 days), with the simple form being enough at L1 (one line with owner, a deadline of at most 90 days and the approver of Policy 05 §6)? (`GOV-004`/`GOV-005`) | ☐           |
| Do contracts with third parties include risk-proportional security clauses? (`GOV-006`)                         | ☐           |
| Have suppliers with technical access been validated (questionnaire/checklist; L3: SBOM, CBOM or cryptographic declaration, incident SLA, right to audit) before onboarding? (`GOV-007`) | ☐           |
| Is there organisational traceability per application linking risk → requirements → exceptions → suppliers → owner? (`GOV-008`) | ☐           |
| Is the chain of authority of each risk decision (who requested, assessed, approved) verifiable, with referenceable and retained evidence? (`GOV-009`) | ☐           |
| Is there a periodic compliance review cycle by asset type (L3 quarterly, L2 half-yearly; suppliers annual, half-yearly at L3; at L1, review by event under Policy 34 §5.1, with an annual cycle recommended), with corrective actions (owner and deadline)? (`GOV-010`) | ☐           |
| Are there governance KPIs defined, collected and reported to management, with thresholds that trigger corrective action? (`GOV-011`) | ☐           |
| Is there an active maturity assessment (SAMM/DSOMM or equivalent) within ≤12 months, with an evolution plan (L3)? (`GOV-012`) | ☐           |
| Is the application included in the control matrix of SbD-ToE practices, and are the relevant organisational policies formally approved and audited? | ☐           |
| Do contracts with AI model suppliers include data retention, training opt-out, GDPR localisation (Art. 44–49), audit rights, a change-notification SLA and compliance with AI Act Article 53 (and Article 55, if the model has systemic risk) when GPAI, with the supplier on the approved list (`DEP-014`)? | ☐           |
| Is there a formal secure offboarding process (access revocation, asset recovery, secret rotation), and do the decision-makers have valid SbD training within the last 12 months (Ch. 13)? | ☐           |
| Do third parties complete technical onboarding and mandatory training (by profile, with an 80% quiz and a practice sandbox, which may be shared) with a recorded *sign-off* **before** access to systems, with the record traceable and retained as required by regulation (`GOV-013`, L2/L3; recommended at L1, with the statement of responsibility mandatory)? | ☐           |
| Is the access of active contractors reviewed periodically (half-yearly L1 / quarterly L2–L3) with validation of need, same-day removal of excessive access, a signed review and changes in the *audit trail* (`GOV-014`)? | ☐           |
| Is there a published coordinated vulnerability disclosure policy, with a channel for receiving external reports and defined acknowledgement and assessment deadlines? (`GOV-015`) | ☐           |
| Does privileged and administration access to the supporting systems use dedicated, individual accounts, with multi-factor authentication and logging of actions, and with the reinforcements of the level (just-in-time and break-glass at L2; PAM at L3)? (`GOV-016`) | ☐           |
| Is each identity with access unique and associated with a person or accountable owner, with granting, change and removal recorded and removal within the deadlines of Policy 33 §7.2? (`GOV-017`) | ☐           |

---

## 🔄 Operational Integration {#-integração-operacional}

- It may be used as a **recurring review template** in Jira, Confluence, SharePoint or Forms;
- It must have joint validation by **AppSec, GRC and product management**;
- Each item requires **traceable and versioned evidence**, in accordance with the practices of Ch. 14.

---

## 🎯 Compliance and Indicators {#-conformidade-e-indicadores}

- Positive validation of this checklist makes it possible to declare **compliance with Chapter 14 - Governance and Contracting**.
- The results may be integrated into **dashboards, audit cycles and maturity metrics**.
- It makes it possible to derive **objective KPIs** such as:
  - % of applications with formally approved exceptions;
  - % of validated suppliers;
  - % of contracts with security clauses;
  - % of projects with an up-to-date SbD-ToE control matrix.

---

## 🔗 Cross-links {#-ligações-cruzadas}

- **Ch. 01** - Risk classification (basis for proportional application)
- **Ch. 02** - Security requirements (target of exceptions, traceability)
- **Ch. 05** - Dependencies and SBOM (contractual clauses and validations)
- **Ch. 10** - Security testing (practical validation of controls)
- **Ch. 13** - Training (mandatory validation of critical functions)
- **Ch. 14** `addon/11-controlos-praticas-sbd` - Consolidated control of SbD-ToE practices
