---
id: policies-relevantes
title: Policies
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/policies-relevantes.md
  source_sha256: bbc717f73a901b2a3a24a805d755edf137aa45aa4f7388bef7aa3871ac29e469
  source_commit: bf8c3ab09096e5c5dfe1c6ff9ce18f872952d82a
  target_sha256: 88626c046fc83b9183edd5adb6ba175bd17c8ffad22e226bae76b78c4a9e05d9
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, avaliacao, chapter_role, cycle_iteration, lifecycle_phase, risk_level, traceability, trilho_formativo, validation_evaluation]
  glossary_sha256: 9f8dfc034c647c0b536f43d137f66c2d1035c5cac6830d7e3dbcd6564d82ca05
  translated_at: 2026-12-08T12:48:16Z
  stamped_at: 2026-12-08T12:48:16Z
  reviewed_by: null
---

# Organisational Policies - Training and Secure Onboarding

The application of Chapter 13 depends on formal organisational policies that sustain:

- Mandatory minimum training by role and by access;
- Objective validation of knowledge before permissions are granted;
- Traceability of training, even in third-party or outsourcing contexts;
- The integration of training as part of the security lifecycle (SbD).

---

## 📌 Fundamental note {#-nota-fundamental}

> Training must be treated as a mandatory security control.

---

## 🧾 Recommended policies {#-políticas-recomendadas}

| Policy Name                           | Mandatory | Application                                               | Minimum expected content                                                                                           |
|--------------------------------------------|-------------|---------------------------------------------------------|--------------------------------------------------------------------------------------------------------------------|
| [Policy 37 §4 — Training tracks by profile and risk level](/sbd-toe/assets/policies/policy-formacao-seguranca#4-trilhos-formativos-por-perfil-e-nível-de-risco) | Yes | All staff members with technical roles | Definition of training tracks by role (e.g. Dev, QA, DevOps), with minimum content, sequence and validation |
| [Policy 37 §3 — Onboarding of new staff](/sbd-toe/assets/policies/policy-formacao-seguranca#3-onboarding-de-novos-colaboradores) | Yes | All new technical members (internal or external) | Mandatory training before technical permissions, quiz, onboarding checklist validated by the responsible team |
| [Secure Contracting Policy, §5 — Third-party onboarding](/sbd-toe/assets/policies/policy-contratacao-segura#51-processo-de-onboarding) (Policy 33) | Yes (statement of responsibility at every level; track and quiz mandatory at L2/L3) | Suppliers, contractors and external teams | Responsibility statement, minimum training, validation quiz and record with traceability |
| [Policy 37 §7 — Updating training content](/sbd-toe/assets/policies/policy-formacao-seguranca#7-actualização-de-conteúdos-formativos) | Yes at L2/L3 (`TRN-006`); recommended at L1 | AppSec, training team and Champions | Versioned content and modular structure by chapter; periodic review and update after relevant changes (e.g. incidents, new policies) |
| [Security Governance KPIs Policy](/sbd-toe/assets/policies/policy-kpis-governacao) (Policy 35) | Yes (at L1, basic form: minimum KPIs and annual reporting, `GOV-011`); training KPIs mandatory at L2/L3 (`TRN-009`) | Security, quality and governance teams | Training coverage KPIs by team, validation metrics, alerts for incomplete or outdated training |

---

## ✅ Final recommendations {#-recomendações-finais}

- These policies must be formally approved by the security leadership and communicated to the onboarding, training and contracting areas.
- They must be included as a reference in contracts, SLAs, onboarding plans and continuous assessment cycles.
- Applied systematically, these policies make training auditable.
