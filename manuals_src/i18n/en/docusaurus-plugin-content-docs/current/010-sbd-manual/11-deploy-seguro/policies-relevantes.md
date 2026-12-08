---
id: policies-relevantes
title: Policies
description: Formal policies required to ensure the security, reversibility and traceability of deployments in production.
tags: [policy, organizacional, deploy, rollback, validação, rastreabilidade]
sidebar_position: 60
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/policies-relevantes.md
  source_sha256: 735060d05757c57613774330a2a447623b6ea6375d724ecb8b279cbeaa50a083
  source_commit: a2de38796b67661f6be927d90b10c956dfcd1227
  target_sha256: 4418112bea0709dd476403eb9a4ec8df8fb8b0280ef20f5b303bde5c53d4ef6e
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, practitioner_manual, provenance, traceability, validation_evaluation]
  glossary_sha256: a7efb0fc373d2eb9f2618f2f43793ff09affe01a01ea279eb17dc6c67d4fd8cf
  translated_at: 2026-12-08T12:47:40Z
  stamped_at: 2026-12-08T12:47:40Z
  reviewed_by: null
---


# Organisational Policies - Secure Deployment

The consistent and effective application of Chapter 11 - **Secure Deployment** - requires formal organisational policies that regulate the technical and operational conditions for running code in production, with a focus on:

- Pre-deployment validation (readiness);
- Gating and formal approval;
- Logging, traceability and reversibility;
- Requirements for tested and documented rollback.

---

## 📌 Fundamental note {#-nota-fundamental}

The secure execution of software in production depends on defined and formalised technical and operational criteria.

These policies must:

- Establish rules for release approval and deployment gates;
- Make the existence of a tested rollback plan mandatory;
- Define roles and responsibilities for the authorisation, validation and execution of the deployment;
- Stipulate how traceability and reversibility are ensured.

These policies must be aligned with the processes defined in the chapter and be auditable.

---

## 📓 Recommended policies {#-políticas-recomendadas}

| Policy Name                                  | Mandatory? | Application                                     | Summary of required content                                             |
|---------------------------------------------------|--------------|--------------------------------------------------|-------------------------------------------------------------------------|
| [Secure Deployment Policy](/sbd-toe/assets/policies/policy-deploy-seguro)      | ✅ Yes | All deployments to production | Promotion only of artefacts with verified provenance; security *gates* as a condition of promotion at every level (`DPL-003`); validation in staging at L2/L3 (`DPL-007`); evidence per deployment. |
| [Release Approval Policy](/sbd-toe/assets/policies/policy-aprovacao-release)              | ✅ Yes      | All releases to production                | Readiness criteria, approvers by level, recorded and time-limited exceptions, emergency releases |
| [Rollback Policy](/sbd-toe/assets/policies/policy-rollback)           | ✅ Yes      | All releases with operational impact        | Rollback plan by type, periodic testing, documented execution        |
| [Post-Deployment Monitoring Policy](/sbd-toe/assets/policies/policy-monitorizacao-pos-deploy) | ✅ Yes at L2/L3; recommended at L1 | Deployments to production | Observation window, alerts, rollback criteria and human validation |
| [Structured Logging Policy](/sbd-toe/assets/policies/policy-logging-estruturado)            | ✅ Yes      | All production and staging environments       | Mandatory security events, structured format, retention and correlation with deployment events           |

---

## 📄 Suggested structure of each policy {#-estrutura-sugerida-de-cada-política}

Each organisational policy must contain:

- Objective and scope;
- Mandatory rules and constraints (e.g. no deployment without a tested rollback);
- Roles and responsibilities (Dev, QA, AppSec, Product);
- Traceability, logging and evidence requirements;
- Mode of integration with pipelines (automatic, manual, gated);
- Periodicity of review and audit.

---

## ✅ Final recommendations {#-recomendações-finais}

- These policies must be approved by the security, QA and product areas;
- They must be accessible, versioned and known to all teams involved in deployment;
- They must be implemented via CI/CD wherever possible, with integrated gates, validators and logs.
