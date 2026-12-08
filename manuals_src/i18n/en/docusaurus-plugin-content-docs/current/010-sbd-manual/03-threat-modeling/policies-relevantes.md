---
id: policies-relevantes
title: Policies
sidebar_position: 60
translation:
  source_locale: pt
  source_path: 010-sbd-manual/03-threat-modeling/policies-relevantes.md
  source_sha256: 00abdc27d7f0da5148d8b80df2dbc580916946b595dcfe9d3e109e0d8bbfb926
  source_commit: e69edcf81cd074f557eeaaf85eae2d925bdbc058
  target_sha256: 18da7fb38390490e718aeaa23f8b508beb471ef2644ad3d12bd2e5ad7f76dc1d
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, cycle_iteration, risk_level, slug_threat_modeling, traceability, validation_evaluation]
  glossary_sha256: 3df608cf7e8688b92c6d10edfc6d6c1a1ec6989528c22769c311e462d3a9cd63
  translated_at: 2026-12-08T12:45:31Z
  stamped_at: 2026-12-08T12:45:31Z
  reviewed_by: null
---

# Organisational Policies - Threat Modelling

The effective adoption of Chapter 03 - Threat Modelling - depends on the existence of **formal organisational policies** that sustain:

- The mandatory nature of threat modelling in medium- or high-risk contexts;
- The integration of the activity into the development lifecycle;
- Traceability between threats, requirements and the controls applied;
- The reuse and validation of models in standardised environments.

---

## 📌 Fundamental note {#-nota-fundamental}

> ✅ Threat modelling must be treated as a **mandatory activity in L2 and L3 applications**, with formal criteria defined by organisational policy. At L1, when the application processes personal data, a lightweight LINDDUN analysis is mandatory (`THR-003`).

These policies make *threat modelling* a systematic and auditable practice, support the risk-based decision-making defined in Chapters 01 and 02, and align technical teams with secure engineering practices.

> 🧩 This chapter puts into practice what the organisational policies determine.

---

## 🧾 Recommended policies {#-políticas-recomendadas}

| Policy Name                               | Mandatory | Application                                             | Minimum expected content                                                                 |
|------------------------------------------------|-------------|--------------------------------------------------------|------------------------------------------------------------------------------------------|
| [Threat Modelling Policy](/sbd-toe/assets/policies/policy-threat-modeling)                    | ✅ Yes      | All applications classified as L2 or L3, and L1 with personal data (lightweight LINDDUN, `THR-003`) | Criteria for mandatory application, moments of application in the cycle, roles involved, permitted tools |
| [Threat Modelling Policy, §6 — Formal approval](/sbd-toe/assets/policies/policy-threat-modeling#6-aprovação-formal)     | ⚠️ Recommended | Projects with a new architecture or critical changes | Technical review process, cross-validation by security, formal risk acceptance  |
| [Threat Modelling Policy, §10 — Reuse of previous models](/sbd-toe/assets/policies/policy-threat-modeling#10-reutilização-de-modelos-anteriores)  | ⚠️ Recommended | Organisations with standardised architectures           | Criteria for the safe reuse of earlier models, validation by context     |

---

## 📋 Suggested structure of each policy {#-estrutura-sugerida-de-cada-política}

Each organisational policy must contain, at a minimum:

- **Objective and scope** of the policy;
- **When to apply** (e.g. by risk level, type of change, moment in the cycle);
- **Roles and responsibilities** (architecture, security, development, product);
- **Requirement for traceable outputs** (e.g. STRIDE model, DFD, mitigation plan);
- **Validation and reuse criteria**;
- **Mandatory documentation by project type**;
- **Review periodicity of the policy itself** (e.g. annual);
- **Risk acceptance criteria and justified exceptions**.

---

## ✅ Final recommendations {#-recomendações-finais}

- These policies must be formal, approved and communicated to all technical teams;
- They must be aligned with the Requirements Catalogue of Chapter 2 and with the risk criteria defined in Chapter 1;
- They must provide for periodic review and the controlled reuse of existing models;
- Their application must be integrated into the development cycle and validated in every critical release.

