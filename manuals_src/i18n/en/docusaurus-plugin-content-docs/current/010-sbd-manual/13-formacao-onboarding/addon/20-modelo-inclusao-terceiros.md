---
id: inclusao-terceiros
title: Model for the Inclusion of Third Parties and Suppliers
description: Standardised procedure for the secure onboarding of third parties, with the minimum required training.
tags: [terceiros, onboarding, formacao, rastreabilidade, inclusao]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/20-modelo-inclusao-terceiros.md
  source_sha256: 760bbadc8cbc6d8a24300a892714068f931b1b71b2843912b8909ed01a128a32
  source_commit: fe2447ea8fa84456ab35d12f124cbe42d55a1d0a
  target_sha256: 34486a1e51b8dd46ace21360fe685486fbe0184e02edf5bc514230418f49bb06
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, requirement_runtime, risk_level, traceability, trilho_formativo, validation_evaluation]
  glossary_sha256: 4f5ba018f1fb916e9cf42621661349f61b2cb7de024b4244499cc47e1ee41954
  translated_at: 2026-12-08T12:48:10Z
  stamped_at: 2026-12-08T12:48:10Z
  reviewed_by: null
---


# Inclusion of Third Parties in Training Programmes

This document defines a practical and verifiable approach to ensure that **external suppliers, contractors and outsourcing** are properly integrated into the security training programmes before they obtain technical access to projects, systems or sensitive data.

---

## 🎯 Objective {#-objetivo}

- Standardise the training criteria for external parties with a technical impact
- Avoid security disparities between internal and external teams
- Ensure traceability and accountability in audits and after incidents
- Formalise training as a precondition for technical access

---

## ✅ Minimum applicable requirements {#-requisitos-mínimos-aplicáveis}

Every third party (individual or organisation) must fulfil the following points **before obtaining technical permissions**:

| Requirement                                                                                   | Mandatory? |
|---------------------------------------------------------------------------------------------|--------------|
| Signature of a statement of responsibility (may be digital)                                  | All levels |
| Formal assignment of a training track according to the technical role                               | L2/L3 (recommended at L1) |
| Completion and validation of the training (e.g. quiz with a score ≥ 80%, validated PR)                    | L2/L3 (recommended at L1) |
| Training record in a validated repository (project, LMS, GitHub, etc.)                   | L2/L3 (recommended at L1) |
| Integration session with an internal member (e.g. AppSec, PO, Champion)                        | Recommended |

At L1, the assignment and completion of the training track are recommended, proportional to the access profile, and the statement of responsibility and confidentiality is mandatory ([Policy 33 §5.1](/sbd-toe/assets/policies/policy-contratacao-segura#51-processo-de-onboarding)).

---

## 🧩 Practical arrangements by type of third party {#-modalidades-práticas-por-tipo-de-terceiro}

| Type of third party         | Suggested training arrangement                                      | Expected record                        |
|--------------------------|---------------------------------------------------------------------|------------------------------------------|
| Individual contractor    | Technical track + online quiz + PR validation                     | Checkpoint in onboarding                 |
| Supplier with a team    | Synchronous session + shared content (LMS, internal repository) | Attendance list + evidence per user |
| Continuous outsourcing     | Formal training with a contractual clause + control by SLA         | Contract + LMS logs                     |

---

## 🧭 Good implementation practices {#-boas-práticas-de-implementação}

- Include a reference to **Chapter 13 - Training** in the contracting process
- Formalise the requirements via **Chapter 14 - Governance and Contracting**
- Maintain an **internal repository of evidence of third-party onboarding**
- Ensure that the **Champions** or AppSec are involved in receiving third parties
- Provide for **periodic audits** of training at critical suppliers

---

## 🔗 Links to other documents {#-ligações-a-outros-documentos}

| Document                         | Relevance                                   |
|-----------------------------------|----------------------------------------------|
| [Technical Onboarding Checklist](/sbd-toe/sbd-manual/formacao-onboarding/addon/checklist-onboarding) | Also applicable to third parties with technical access |
| [Training Track by Risk Level](/sbd-toe/sbd-manual/formacao-onboarding/addon/trilho-formativo) | Defines the tracks to apply per role |
| [Governance and Contracting - Chapter 14](/sbd-toe/sbd-manual/governanca-contratacao/intro) | Formalises the requirements via contractual clauses |

---

> Training third parties is an organisational security obligation.
