---
id: plano-formacao-terceiros
title: Training Plan for Third Parties
description: Technical plan of the minimum mandatory upskilling for suppliers, contractors and partners with technical access.
tags: [formacao, terceiros, fornecedores, plano, acesso seguro]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/21-plano-formacao-terceiros.md
  source_sha256: 592fa55f85407002c9f5d44d833d3c1e372deed00fa69ee6347e538ef7219491
  source_commit: 5c1e6ce0b18b152b962eda73d12db974f911df6e
  target_sha256: b4b99bc24f95779ae8ced1d55bb1c78bb5bddf629615e4fabc6797d8c227a059
  engine: claude-fable-5-2
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [capacitacao, esquema_regime, schema, traceability, trilho_formativo, validation_evaluation]
  glossary_sha256: d2b99529d8a5b070828bc574c361a7dd646210fdbdad29b4777b2aa83a470687
  translated_at: 2026-12-06T11:30:42Z
  stamped_at: 2026-12-06T11:30:42Z
  reviewed_by: null
---


# Minimum Training for Third Parties and Suppliers

This document defines the **minimum mandatory content** of security upskilling for all external staff with relevant technical access - including suppliers, contractors and external teams - ensuring traceability and formal validation before permissions are assigned.

---

## 🎯 Objective {#-objetivo}

- Ensure that **third parties meet the same minimum security criteria** as internal staff
- **Ensure formal validation of the applied knowledge**
- **Reduce the risk** of error, exposure or improper access through lack of knowledge
- **Standardise the training requirement** in contractual and operational processes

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

At L2 and L3, all third parties with technical access must meet the four points below. At L1, the training track and the quiz are recommended; the statement of responsibility and confidentiality and the record are mandatory at all levels (`TRN-007`).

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
| `04-modelo-inclusao-terceiros.md` | Overall strategy for third-party onboarding   |
| `03-checklist-onboarding.md`      | Traceable checklist applicable to all profiles |
| `trilho-formativo.md`            | Cross-reference by role and risk          |
| `14-governanca-contratacao.md`   | Contractual clauses and formal responsibilities |

---

> 📌 The inclusion of third parties requires the same rigour applied to the internal team:  
> **training, validation, traceability, accountability.**
>
> This model reduces supply chain risks and strengthens the organisation's governance capacity.
