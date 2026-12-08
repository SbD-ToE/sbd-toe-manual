---
id: recomendacoes-avancadas
title: Advanced Recommendations
description: Advanced practices to reinforce the security, traceability and auditability of critical deployments.
tags: [tipo:avancado, grupo:execucao, tema:deploy, validação, reversibilidade, maturidade]
sidebar_position: 30
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/recomendacoes-avancadas.md
  source_sha256: 07031f19c890da91460c2e60df892042e457e050b0cef479f63af9b28a87e2d8
  source_commit: fa24962dcc95222de19014372a11fc4d0a11beeb
  target_sha256: 945fe2bf7cf4b8512269310ba159fd18fe160d6624694281751b23f2e68efc39
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, maturity, provenance, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 1697342abc868ef456837d2f93b12f37484c318b593f69c008e8feb9599179ab
  translated_at: 2026-12-08T12:47:41Z
  stamped_at: 2026-12-08T12:47:41Z
  reviewed_by: null
---


# Advanced Recommendations for Secure Deployment

This document complements the base practices of Chapter 11 - Secure Deployment with technical and organisational recommendations for contexts of greater maturity, which increase the resilience, traceability and auditability of deliveries to production.

The practices described here are optional and recommended above all for applications classified as L3 or in regulated environments.

---

## 1. Deployment Validated on the Basis of Observability {#1-deploy-validado-com-base-em-observabilidade}

- Use of *dashboards* with readiness metrics for automatic gating;
- Configuration of *canary release* with *automatic promotion* and rollback.

## 2. Reversibility Validated in the Pipeline {#2-reversibilidade-validada-em-pipeline}

- Execution of rollback in staging before each release;
- Scripts tested and documented as part of the build.

## 3. Signed Release Contract {#3-contrato-de-release-assinado}

- `release-contract.yaml` file containing:
  - Versions, owners, validations, exceptions, rollback;
- Digital signature or hash for later validation.

## 4. Deployment with Provenance Verification {#4-deploy-com-verificação-de-proveniência}

- Validation of SBOM, signature, provenance and build agent;
- Requirement for authorised pipelines.

## 5. Formalised "Break-Glass" Policy {#5-política-de-break-glass-formalizada}

- Approved process for emergency deployments:
  - Mandatory audit;
  - Dual approval (product + security);
  - Planned post-event rollback.

## 6. Post-Production Security Verification {#6-verificação-de-segurança-pós-produção}

- Execution of runtime-aware tests:
  - HTTP headers, ports, endpoints;
  - Hardening validation.

## 7. Dashboards with Deployment Traceability {#7-dashboards-com-rastreabilidade-de-deploy}

- Visualisation per release:
  - Date, owners, validations, findings, rollback and SLOs.

## 8. Multi-Factor Approval of Critical Deployments {#8-aprovação-multi-fatorial-de-deploys-críticos}

- Approval by security + product + operations;
- Based on a checklist and technical evidence.

## 9. Reinforced Immutability at Runtime {#9-reforço-de-imutabilidade-no-runtime}

- Prohibition of post-deployment modifications;
- Rejection of manual patches or “hotfixes” outside the build cycle.

## 10. Environment Integrity Verification {#10-verificação-de-integridade-do-ambiente}

- Checksum, versions, permissions, configurations and environment variables;
- Validation before and after deployment.

## 11. *Release Freezing* with Time-Based Revalidation {#11-release-freezing-com-revalidação-temporal}

- Automatic freeze of releases that remain more than `X` days without promotion;
- Mandatory re-execution of security validations before deployment;
- Avoids the promotion of obsolete artefacts without revalidation.

## 12. Secure Configuration Management in Deployment {#12-gestão-de-configuração-segura-no-deploy}

- Validation of the integrity of `secrets`, feature toggles and `config maps`;
- Policy enforcement through *policy-as-code* in the cluster or in the pipeline;
- Approval of sensitive changes via controlled PRs.

## 13. Automatic Lockdown after Critical Deployment {#13-lockdown-automático-após-deploy-crítico}

- Application of a temporary *lockdown* after critical deployments:
  - Deactivation of experimental toggles;
  - Restriction of administrative access;
  - Reinforced logging until stabilisation.

---

## ✅ Conclusion {#-conclusão}

These advanced practices extend the chapter's base model to scenarios of high operational demand, including:

- Management of old artefacts and expiry of validations;
- Security and traceability of configuration in real time;
- Lockdown and proactive containment of risk in production.

Their application is especially relevant in contexts of high availability, high reputational impact or regulatory requirements.
