---
id: policies-relevantes
title: Policies
description: Set of recommended policies to sustain and legitimise the CI/CD security practices described in the chapter
tags: [políticas, cicd, pipelines, governança, segurança organizacional]
sidebar_position: 60
translation:
  source_locale: pt
  source_path: 010-sbd-manual/07-cicd-seguro/policies-relevantes.md
  source_sha256: 9fcce50aff631f619ddf180670d3addbb52d7ed8808dcc992208f7aaa92ab505
  source_commit: 7e2b1ec9109dd2e63c0d02942af5d107d73504b1
  target_sha256: bdc8e063b25de1071a7fddb334aa577ca691b070f849c2c30c939376ab7cdcd5
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, mapping, maturity, practitioner_manual, provenance, risk_level, traceability, validation_evaluation]
  glossary_sha256: f22d4b5c56404fbd5e180d47b2c6227febf0bdaddbfdbe8607c313275a96a564
  translated_at: 2026-12-08T12:46:32Z
  stamped_at: 2026-12-08T12:46:32Z
  reviewed_by: null
---


# Organisational Policies - Security in CI/CD Pipelines

The effective adoption of Chapter 07 - Secure CI/CD - requires formal organisational policies that regulate and legitimise the security practices applicable to the continuous integration and delivery chain.

---

## 📌 Fundamental note {#-nota-fundamental}

> ⚠️ The technical practices prescribed in this chapter (e.g. execution control, secret injection, artefact validation, segregation of pipelines) must be formally legitimised by approved and auditable organisational policies.

These policies:

- Make the proportional application of security controls by risk level mandatory;
- Establish clear rules for the secure execution of pipelines, avoiding ad hoc decisions;
- Enable audit of the provenance of artefacts and validation of the critical build and deploy stages.

> 🧩 This chapter implements the practices; the policies provide the normative and binding basis for them to be correctly applied.

> 📎 The existence of policies on CI/CD security is an explicit requirement or a strong recommendation in frameworks such as SLSA, SSDF, OWASP DSOMM and ENISA guides.

---

## 🧾 Recommended policies {#-políticas-recomendadas}

| Policy Name                              | Mandatory? | Application                                | Summary of the required content |
|-----------------------------------------------|--------------|-------------------------------------------|-------------------------------|
| [Secure CI/CD Policy](/sbd-toe/assets/policies/policy-cicd-seguro)      | ✅ Yes       | All CI/CD pipelines               | Authorised execution (permitted runners, control by branch/context, events that trigger builds); segregation of environments and runners; validation of artefacts and provenance (hash and signature, promotion rules); review of pipeline changes by PR (`CIC-001`) and technical approval of templates. |
| [Secrets Management Policy](/sbd-toe/assets/policies/policy-gestao-segredos)    | ✅ Yes       | The whole organisation                        | Origin and management of secrets; prohibition of hardcoded secrets; masking in logs; integration with vaults. |
| [Application Risk Classification Policy](/sbd-toe/assets/policies/policy-classificacao-risco)  | ✅ Yes       | All classified applications (`CLA-001`) | Mapping between risk level and minimum controls required in the pipeline. |

---

## 📋 Suggested structure of each policy {#-estrutura-sugerida-de-cada-política}

Each organisational policy must contain, at a minimum:

- **Objective and scope** (application to pipelines, environments, teams, artefact types);
- **Mandatory criteria and explicit permissions** (e.g. authorised runners, sources of secrets, deploy rules);
- **Roles and responsibilities** (DevOps, Security, AppSec, product owners);
- **Mechanisms for recording, validation and traceability** (e.g. provenance, execution logs, approval of exceptions);
- **Rules for periodic review of the policy** (e.g. annual review, or after incidents).

---

## ✅ Final recommendations {#-recomendações-finais}

- The policies must be officially approved by technical and security management;
- They must be accessible to all teams involved in the pipelines and deliveries;
- Their existence is a necessary condition to guarantee the maturity and auditability of the CI/CD cycle;
- Their application must be visible in the practices defined in this chapter, with a direct link to controls and validations in the pipeline.

> 📌 The policies referred to are published in the «Organisational Policies» section of the Manual and serve as the basis for the version adapted by each organisation.
