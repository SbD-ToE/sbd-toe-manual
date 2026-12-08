---
id: 08-segregacao-e-validacao-operacional
title: Operational Validation with Segregated Environments
description: Strategies for validation in staging and pre-prod environments that ensure readiness and operational security.
tags: [tipo:anexo, grupo:execucao, tema:validacao, staging, segregacao, readiness]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/addon/08-segregacao-e-validacao-operacional.md
  source_sha256: 0fd10c5418150fcc3c54f94c220e6cdb8d30ab933d17d7b43657ca75d927de8b
  source_commit: fa24962dcc95222de19014372a11fc4d0a11beeb
  target_sha256: e075345565d7df082350714e42e65e148541dc205a21cd450dd3a0c201859cea
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [traceability, validation_evaluation]
  glossary_sha256: 25d7cc86a49851b277b9f208e46d11b2a0d786ce0b6e4a6789a81c2fb4bd2511
  translated_at: 2026-12-08T12:47:35Z
  stamped_at: 2026-12-08T12:47:35Z
  reviewed_by: null
---


# Environment Segregation and Operational Validation

A clear separation between environments (development, QA, staging, production) reduces the risk of unvalidated code being executed in sensitive contexts. This document defines practices for segregation and for validation before promotion to production.

---

## 🌐 Environments and restrictions {#-separar-é-proteger}

| Environment      | Main objective                           | Suggested restrictions                        |
|---------------|-----------------------------------------------|-----------------------------------------------|
| **Dev**       | Active development                         | Open access, fictitious data               |
| **QA/Test**   | Functional and regression tests                | Controlled data, access by QA              |
| **Staging**   | Environment identical to production for validation | Same versions and configuration              |
| **Production** | Real execution and sensitive data               | Only authorised and segregated access          |

Shared environments increase the risk of data exposure and of unexpected side effects.

---

## 🛡️ Security requirements per environment {#️-requisitos-de-segurança-por-ambiente}

- **Access and authentication**:
  - MFA for staging and production
  - Distinct RBAC profiles per environment

- **Data used**:
  - Real data **only in production**
  - Masking or synthetic data in the others

- **Infrastructure segregation**:
  - Distinct VPCs/subnets
  - Separate secrets and vaults
  - Pipelines with segregated tokens and permissions

---

## 🔢 Final validation before production {#-validação-final-antes-de-produção}

| Validation type                  | Description                                                       |
|------------------------------------|------------------------------------------------------------------|
| **Functional checklist**            | All requirements validated?                                   |
| **Security checklist**        | Findings, toggles, rollback, logging                              |
| **Reversibility test**       | Functional rollback tested?                                       |
| **Formal approval**              | By whom? QA, AppSec, manager?                                      |
| **Change audit**        | Which code / config was changed?                                  |

---

## 🚑 Testing in production safely {#-testes-em-produção-com-segurança}

In some contexts, it may be necessary to validate in production:
- With feature flags and a limited scope
- With reinforced logs and alerts
- With immediate rollback prepared

Manual tests with real users must not be carried out without traceability, approval and guaranteed rollback.

---

## 💼 Mandatory recording and audit {#-registo-e-auditoria-obrigatória}

- Which version was promoted
- By whom
- Which validators passed (security, functionality)
- Justification of exceptions, if applicable
- Evidence of tested rollback

---

## ✅ Operational validation checklist {#-checklist-de-validação-operacional}

- [ ] Is the staging environment equivalent to production?
- [ ] Is the production pipeline segregated from the others?
- [ ] Are all accesses controlled by MFA and RBAC?
- [ ] Were the final validations executed and documented?
- [ ] Is there a tested rollback ready to use?
- [ ] Are the configurations audited and versioned?
