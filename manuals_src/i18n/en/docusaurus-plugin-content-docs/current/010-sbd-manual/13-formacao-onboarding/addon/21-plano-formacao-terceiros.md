---
id: plano-formacao-terceiros
title: Training Plan for Third Parties
description: Technical plan of the minimum mandatory upskilling for suppliers, contractors and partners with technical access.
tags: [formacao, terceiros, fornecedores, plano, acesso seguro]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/21-plano-formacao-terceiros.md
  source_sha256: 670737a4860440e09088d2545eeed380a43f7de4784045afd35540a62379d6bc
  source_commit: fe2447ea8fa84456ab35d12f124cbe42d55a1d0a
  target_sha256: 17b4129e810eb10803b1d88f19f59f57f79dc4c0f69a92230df55869756d27ae
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [capacitacao, chapter_role, esquema_regime, risk_level, schema, traceability, trilho_formativo, validation_evaluation]
  glossary_sha256: 41481200e90c4d98a831b02c616d5c283ebf68bae50b6430eeedee419dad5b5a
  translated_at: 2026-12-08T12:48:10Z
  stamped_at: 2026-12-08T12:48:10Z
  reviewed_by: null
---


# Minimum Training for Third Parties and Suppliers

This document defines the **minimum mandatory content** of security upskilling for all external staff with relevant technical access - including suppliers, contractors and external teams - ensuring traceability and formal validation before permissions are assigned.

---

## 🎯 Objective {#-objetivo}

- Ensure that third parties meet the same minimum security criteria as internal staff
- Ensure the formal validation of the applied knowledge
- Reduce the risk of error, exposure or improper access through lack of knowledge
- Standardise the training requirement in contractual and operational processes

---

## 🧭 Scope of application {#-âmbito-de-aplicação}

This model applies to:

- Service providers with access to code, infrastructure or sensitive data
- Consultants, freelancers or contractors who are technically integrated
- Suppliers with continuous access (e.g. via VPN, GitHub, ADO, bastion)
- External teams integrated into internal squads, SCRUMs or DevOps

---

## 📋 Minimum mandatory content {#-conteúdos-mínimos-obrigatórios}

| Topic                           | Description                                                         | Suggested format     |
|--------------------------------|---------------------------------------------------------------------|-----------------------|
| Internal security policy  | Rules, expected behaviours, formal channels                  | Institutional PDF or short video |
| Secure PR                      | Minimum submission standards, positive and negative examples       | Guide + practical quiz   |
| Secrets management             | What must not be submitted (e.g. `.env`, hardcoded tokens)        | Guided demonstration   |
| Permissions flow            | Schema: permissions only after complete validation                     | Project checklist  |
| Support contact              | SPOC or channel for technical and security support                  | Email, Teams, Slack   |

---

## ✅ Mandatory validation {#-validação-obrigatória}

At L2 and L3, all third parties with technical access must meet the four points below. At L1, the training track and the quiz are recommended; the statement of responsibility and confidentiality is mandatory at all levels, and it is recorded (`TRN-007`; Policy 33 §5.1).

- ✅ Confirm that they have read and understood the materials
- ✅ Take a **knowledge validation quiz** with a result of ≥ 80%
- ✅ Have a **formal record** of technical onboarding archived
- ✅ Receive technical permissions **only after formal validation**

**Mandatory record:**

| Field                 | Required? |
|----------------------|----------|
| Full name         | ✔️        |
| Company / supplier  | ✔️        |
| Contact email     | ✔️        |
| Completion date     | ✔️        |
| Quiz result     | ✔️        |
| Internal validator     | ✔️        |

---

## 🔗 Integration with internal processes {#-integração-com-processos-internos}

| Process                         | Application of the model                                           |
|----------------------------------|---------------------------------------------------------------|
| Onboarding checklists         | Validation of third parties against the same criteria as Ch. 13    |
| Contracts and clauses            | Include a reference to training as a condition of access         |
| Access management                | Block access until the process has been formally fulfilled           |
| Audits and compliance          | Use the records as objective evidence of an applied control |

---

## 🧩 Links to other documents {#-ligações-a-outros-documentos}

| Document                         | Practical relevance                             |
|-----------------------------------|------------------------------------------------|
| [Model for the Inclusion of Third Parties and Suppliers](/sbd-toe/sbd-manual/formacao-onboarding/addon/inclusao-terceiros) | Overall strategy for third-party onboarding |
| [Technical Onboarding Checklist](/sbd-toe/sbd-manual/formacao-onboarding/addon/checklist-onboarding) | Traceable checklist applicable to all profiles |
| [Training Track by Risk Level](/sbd-toe/sbd-manual/formacao-onboarding/addon/trilho-formativo) | Cross-reference by role and risk |
| [Governance and Contracting - Chapter 14](/sbd-toe/sbd-manual/governanca-contratacao/intro) | Contractual clauses and formal responsibilities |

---

> The inclusion of third parties requires the same rigour applied to the internal team: training, validation, traceability and accountability.
