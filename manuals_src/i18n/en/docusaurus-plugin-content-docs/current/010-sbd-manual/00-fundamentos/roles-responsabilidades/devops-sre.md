---
id: devops-sre
title: DevOps / SRE
sidebar_label: ⚙️ DevOps / SRE
description: Responsibilities of DevOps/SRE in the SbD-ToE
tags: [devops, sre, cicd, responsabilidades]
sidebar_position: 4
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/devops-sre.md
  source_sha256: 90f25f675eb66adad23a179a1b191ef3d24b27d573dd4a4c35ae7220abdd9170
  source_commit: 493ea79cf8d2998ff84684af84a5cb225e9d4f6e
  target_sha256: 73688c2d4e604d43ff1f287267b486fad96714ee2be9e74b6532a153e641f5b7
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, deterministic, dora_digital_operational_resilience, framework_source_corpus, provenance, sbdtoe_sbd, slug_threat_modeling, threat, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 1ce65131643e0be4e56099c48d55ad06c2a0a39e64a8127677af165e69fa281b
  translated_at: 2026-12-08T16:50:41Z
  stamped_at: 2026-12-08T16:50:41Z
  reviewed_by: null
---

# DevOps / SRE

## Overview {#visão-geral}

DevOps / SRE automate delivery and operate the infrastructure. They integrate security into pipelines and runtime from the outset, with checks that validate and block insecure code before it reaches production.

### Key Responsibilities {#responsabilidades-principais}
- Integrate security verification into pipelines (Ch. 07)
- Automate SBOM generation and dependency scans (Ch. 05)
- Ensure secure execution of IaC and containers (Ch. 08-09)
- Maintain continuous monitoring in production (Ch. 12)

### Organisational Context {#contexto-organizacional}
They respond directly to the requirements of DORA (digital operational resilience) and NIS2 (appropriate technical measures). They are the bridge between development and secure operations.

## Regulatory Framework {#enquadramento-regulatório}

Essential for:
- **DORA**: Digital operational resilience
- **NIS2**: Implementation of appropriate technical measures

---

## Activities by Chapter {#atividades-por-capítulo}

### Ch. 01 - Application Classification {#cap-01---classificação-de-aplicações}
Classify technical artefacts (Dockerfile, pipeline, IaC, images) with the same criticality as the application, ensuring that security controls follow the integrity of the delivery.

**User Stories:**
- [Classification of technical artefacts](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle) - Security traceability across artefacts

### Ch. 02 - Security Requirements {#cap-02---requisitos-de-segurança}
Ensure that the CI/CD pipeline automatically verifies security requirements (SAST, SCA, DAST, SBOM, signatures), blocking non-compliant merges and releases.

**User Stories:**
- [US-10: Automatic CI/CD gates for security requirements](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-10---gates-automáticos-em-cicd-para-requisitos-de-segurança) - Automatic verification of requirements
- [US-11: SBOM generation and signing of build artefacts](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-11---geração-de-sbom-e-assinatura-de-artefactos-de-build) - SBOM and signatures in the pipeline
- [US-20: Revocation of a compromised artefact](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-20---revogação-de-artefacto-comprometido) - Compromised version removed and dependants notified (with AppSec Engineer)

### Ch. 03 - Threat Modelling {#cap-03---threat-modeling}
Update the threat model on significant changes and integrate validation into the pipeline for automatic review.

**User Stories:**
- [US-03: Updating the model after a technical change](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-03---atualização-do-modelo-após-alteração-técnica) - Keep the model up to date
- [US-05: Consistency control gate in CI/CD](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-05---gate-de-controlo-de-consistência-no-cicd) - Automatic validation
- [US-07: Controlled reuse and review of previous models](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-07---reutilização-controlada-e-revisão-de-modelos-anteriores) - Tools for consistency
- [US-16: Threat Model of the Software Factory](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-16) - Diagram and inventory of the platform for the threat model of the factory (with AppSec Engineer)

### Ch. 04 - Secure Architecture {#cap-04---arquitetura-segura}
Validate architecture controls in the pipeline (topology, IaC, policies). Implement environment segregation (dev, QA, stage, prod) with logical and physical isolation.

**User Stories:**
- [US-07: Automatable architectural validation in CI/CD (where applicable)](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-07---validação-arquitetural-automatizável-no-cicd-quando-aplicável) - Ensure automatic compliance
- [US-17: Environment segmentation and topology-as-code validation (L3)](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-17---segmentação-de-ambientes-e-validação-de-topologia-como-código-l3) - Isolation with minimum permissions

### Ch. 05 - Dependencies and SBOM {#cap-05---dependências-e-sbom}
Automate SBOM generation and management, integrating dependency vulnerability analysis into the pipeline.

**User Stories:**
- [US-02: SBOM on every build](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-02---sbom-em-cada-build) - Complete traceability of components
- [US-06: Internal repositories as the single source](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-06---repositórios-internos-como-fonte-única) - Provenance and consistency
- [US-08: Update automation with impact assessment](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-08---automação-da-atualização-com-avaliação-de-impacto) - Automated secure PRs
- [US-10: Inventory and SBOM per Build](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-10---inventário-e-sbom-por-build) - Signed SBOM per artefact
- [US-11: Alerts on Vulnerabilities in Components in Use](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-11---alertas-sobre-vulnerabilidades-em-componentes-usados) - Proactive notifications
- [US-17: Cryptographic dependencies identified and CBOM per version](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-17) - Cryptographic libraries and services identified; CBOM linked to the SBOM from L2

### Ch. 06 - Secure Development {#cap-06---desenvolvimento-seguro}
Integrate linters and SAST into the pipeline to detect failures early and generate continuous evidence of compliance.

**User Stories:**
- [US-04: Automation in CI/CD (Linters & SAST)](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-04---automatização-em-cicd-linters--sast) - Automatic linters and SAST
- [US-09: Pre-release Security Gate](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-09---gate-de-segurança-pré-release) - Consolidation of evidence
- [US-12: Mandatory Local Validations (Pre-commit)](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-12---validações-locais-obrigatórias-pre-commit) - Pre-commit hooks

### Ch. 07 - Secure CI/CD {#cap-07---cicd-seguro}
Design pipelines with scanners, gates and release signatures, ensuring that only validated artefacts advance from one phase to the next.

**User Stories:**
- [US-02: Secure pipeline design (versioning, determinism and review)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-02---design-seguro-dos-pipelines-versionamento-determinismo-e-revisão) - Versioned and auditable pipelines
- [US-04: Secrets management](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-04---gestão-de-segredos) - OIDC with short TTL
- [US-05: Runner isolation](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-05---isolamento-de-runners) - Ephemeral, segregated runners
- [US-06: Signing and provenance](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-06---assinatura-e-proveniência) - Trust in artefacts
- [US-13: Base image integrity validation](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-13---validação-de-integridade-de-imagens-base) - Supply chain protection
- [US-24: Agent that changes the pipeline or its own *guardrails*](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-24) - Sensitive class: human review; agent without direct write access

### Ch. 08 - IaC {#cap-08---iac}
Apply policy enforcement in IaC with *policy-as-code*, validating compliance before deployment.

**User Stories:**
- [US-01: Remote backend, locking and traceability](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-01---backend-remoto-locking-e-rastreabilidade) - Secure state without drift
- [US-02: Environment segregation, tagging and least-privilege permissions](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-02---segregação-de-ambientes-tagging-e-permissões-mínimas) - Isolation and traceability
- [US-05: Traceability, versioning and naming](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-05---rastreabilidade-versionamento-e-naming) - Complete history with rollback
- [US-06: Formal plan review before apply](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-06---revisão-formal-de-plan-antes-de-apply) - Impact validation
- [US-09: Signing and Provenance of IaC artefacts](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-09---assinatura-e-proveniência-de-artefactos-iac) - End-to-end integrity
- [US-10: Secrets and identity management for IaC](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-10---gestão-de-segredos-e-identidades-para-iac) - OIDC with least-privilege permissions
- [US-12: Rollback and destroy safeguard](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-12---rollback-e-salvaguarda-de-destroy) - Restore points
- [US-20: Agent that applies IaC](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-20) - `apply` only through the pipeline; IAM, network and `destroy` always with human approval

### Ch. 09 - Containers and Images {#cap-09---containers-e-imagens}
Run vulnerability scanners on every build, validate executions against formal policies (OPA/Kyverno), generate SBOM automatically, enforce a registry allowlist and SHA256 digests, prohibit static credentials, apply minimal RBAC and NetworkPolicy, maintain the Golden Images catalogue.

**User Stories:**
- [US-02: Automatic validation of image vulnerabilities in the CI/CD pipeline](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-02---validação-automática-de-vulnerabilidades-em-imagens-no-pipeline-cicd) - SCA with automatic blocking
- [US-04: Enforcing formal security policies at runtime through policy-as-code](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-04---aplicação-de-políticas-formais-de-segurança-no-runtime-com-opakyverno) - OPA/Kyverno for validation
- [US-06: Generation and Traceability of SBOM in Images](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-06---geração-e-rastreabilidade-de-sbom-em-imagens) - Versioned SBOM per build
- [US-07: Registry Governance with Allowlist and Digest-Only](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-07---governação-de-registries-com-allowlist-e-digest-only) - Allowlist + SHA256 digest
- [US-08: Management of Secrets Outside the Image with OIDC and Workload Identity](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-08---gestão-de-segredos-fora-da-imagem-com-oidc-e-workload-identity) - Ephemeral identities
- [US-09: Minimal RBAC and Dedicated ServiceAccounts](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-09---rbac-mínimo-e-serviceaccounts-dedicadas) - Isolation per workload
- [US-10: Network Segmentation and NetworkPolicy](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-10---segmentação-de-rede-e-networkpolicy) - NetworkPolicy per namespace
- [US-11: Golden Base Images with Automatic Patching](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-11---golden-base-images-com-patching-automático) - Standardised catalogue with SLA
- [US-12: Ephemeral, Signed and Audited Builders and Runners](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-12---builders-e-runners-ephemerais-assinados-e-com-auditoria) - Protection of the CI/CD pipeline

### Ch. 10 - Security Testing {#cap-10---testes-de-segurança}
Integrate automatic gates into the pipeline (SAST/SCA/IAST) with thresholds per Lx. Centralise findings on a unified platform and automate delivery to the teams.

**User Stories:**
- [US-04: Security gates in CI/CD](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-04---gates-de-segurança-no-cicd) - Thresholds per criticality level
- [US-10: Centralised Findings Management with Triage and SLA](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-10---gestão-centralizada-de-findings-com-triagem-e-sla) - Unified platform
- [US-11: Automatic Feedback of Findings to Teams](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-11---feedback-automático-de-findings-às-equipas) - Contextualised delivery
- [US-24: Criteria an agent cannot get around](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-24) - Detection in the pipeline of altered or weakened tests (with QA)

### Ch. 11 - Secure Deployment {#cap-11---deploy-seguro}
Deploy only signed, versioned artefacts. Implement fast rollback tested periodically, enable post-deploy monitoring, implement feature flags with metadata, ensure that secrets are never embedded, implement progressive deployment (canary/blue-green).

**User Stories:**
- [US-01: Deployment of signed artefacts only](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-01---deploy-apenas-de-artefactos-assinados) - Cryptographic integrity
- [US-04: Fast and tested rollback](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-04---rollback-rápido-e-testado) - Documented and validated
- [US-06: Post-deploy monitoring](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-06---monitorização-pós-deploy) - Anomaly detection
- [US-07: Execution control with feature flags](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-07---controlo-de-execução-com-feature-flags) - Metadata and expiry
- [US-08: Secure secrets management in deployment](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-08---gestão-segura-de-segredos-no-deploy) - Zero secrets in artefacts
- [US-10: Progressive deployment with canary/blue-green strategies](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-10---deploy-progressivo-com-estratégias-canaryblue-green) - Canary/Blue-Green
- [US-12: Structured rollback by type (binary, configuration, DB, infra)](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-12---rollback-estruturado-por-tipo-binário-configuração-bd-infra) - Tested rollback procedures

### Ch. 12 - Monitoring and Operations {#cap-12---monitorização-e-operações}
Configure production environments with continuous monitoring and coordinate alert response. Ensure log security and integrity (WORM retention), integrate with the SIEM.

**User Stories:**
- [US-06: Classification and Coverage of Monitoring Domains](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-06---classificação-e-cobertura-de-domínios-de-monitorização) - Coverage proportionate to risk
- [US-07: Log Security and Integrity](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-07---segurança-e-integridade-de-logs) - WORM retention + restricted access
- [US-08: SIEM Integration and Event Normalisation](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-08---integração-com-siem-e-normalização-de-eventos) - Parsing and normalisation
- [US-19: Backups with tested restore and recovery objectives](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-19---cópias-de-segurança-com-restauro-testado-e-objetivos-de-recuperação) - Restore tested against the RTO and the RPO
- [US-22: Migration of cryptographically protected data](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-22) - Plan for stored data when the algorithm changes, including backups

---

## Chapter References {#referências-aos-capítulos}

For full context and framing:

- [Ch. 01 - Application Classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Ch. 02 - Security Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Ch. 03 - Threat Modelling](/sbd-toe/sbd-manual/threat-modeling/intro)
- [Ch. 04 - Secure Architecture](/sbd-toe/sbd-manual/arquitetura-segura/intro)
- [Ch. 05 - Dependencies and SBOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)
- [Ch. 06 - Secure Development](/sbd-toe/sbd-manual/desenvolvimento-seguro/intro)
- [Ch. 07 - Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro)
- [Ch. 08 - IaC and Infrastructure](/sbd-toe/sbd-manual/iac-infraestrutura/intro)
- [Ch. 09 - Containers and Images](/sbd-toe/sbd-manual/containers-imagens/intro)
- [Ch. 10 - Security Testing](/sbd-toe/sbd-manual/testes-seguranca/intro)
- [Ch. 11 - Secure Deployment](/sbd-toe/sbd-manual/deploy-seguro/intro)
- [Ch. 12 - Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)
