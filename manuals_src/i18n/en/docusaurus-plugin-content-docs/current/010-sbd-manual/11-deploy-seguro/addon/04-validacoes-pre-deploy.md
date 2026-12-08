---
id: validacoes-pre-deploy
title: Technical and Functional Pre-Deployment Validations
description: Mandatory verifications before the promotion of code to production, including security, functionality and readiness.
tags: [tipo:anexo, grupo:execucao, tema:validacao, pre-deploy, segurança]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/addon/04-validacoes-pre-deploy.md
  source_sha256: c1e7ff91a5d233f77e0863adeecb88d6177af2872c554634aa29b9576e417747
  source_commit: a2de38796b67661f6be927d90b10c956dfcd1227
  target_sha256: f10798a6d1a43a736bb15f9c5b8b0d16d4c6987a7d87542fa05d35412120287e
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [practitioner_manual, risk_level, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 05aa589a4e1d2704d35700a445818a973c1b7600c43a90183e47eb88d1f476ed
  translated_at: 2026-12-08T12:47:32Z
  stamped_at: 2026-12-08T12:47:32Z
  reviewed_by: null
---

# Security Validations before Deployment

This document defines the technical and security validations that are mandatory before the approval of a deployment, based on the application's risk, the criticality of the release and the execution context.

It applies to QA, staging and production environments, and must be incorporated as a *gate* in the pipeline or validated manually in organisations with less automation.

---

## 📊 Table of validations by type {#-tabela-de-validações-por-tipo}

| Validation type       | Description                                                        | Example / Tool             |
|-------------------------|------------------------------------------------------------------|----------------------------------|
| **Functional tests**   | Validation of the main functionality                           | Regression tests / QA         |
| **Security tests** | Verification of vulnerabilities, credentials, misconfiguration     | SAST, DAST, trivy, Semgrep       |
| **SBOM / dependencies** | Generation and validation of the list of components (SBOM)             | CycloneDX, Syft, OWASP Dependency Check |
| **Findings analysis** | List of open findings, with classification and a justified decision  | Jira, Kiuwan, AppSec backlog     |
| **Control rules**  | Compliance with specific criteria by risk                    | Checklists, conditional gates   |
| **Formal approval**     | Approval by a segregated profile (AppSec, QA, management)             | Azure DevOps, GitHub reviewers   |

---

## 🚫 Examples of recommended blocks (gates) {#-exemplos-de-bloqueios-gates-recomendados}

| Risk level | Blocking gate if...                                       |
|----------------|--------------------------------------------------------------|
| **L1 (low)** | Findings above the threshold of the gate that detected them (high or critical in SAST, SCA and IaC; critical in images) OR no SBOM OR tests fail |
| **L2 (medium)** | Open findings ≥ high OR no SBOM OR no rollback defined |
| **L3 (high)**| Open findings ≥ medium in any *gate* (SAST, SCA, IaC, images) OR no AppSec review OR no dynamic tests OR no validated rollback plan |

These gates must be parameterised in the pipeline or included in the manual validation checklist.

---

## 🔗 Recommended integration in the CI/CD pipeline {#-integração-recomendada-no-pipeline-cicd}

1. **Build stage**:
   - Generates the SBOM automatically
   - Runs SAST + semantic linting

2. **Validation stage**:
   - Analyses open findings
   - Verifies that a rollback plan is present

3. **Gating / approval stage**:
   - Blocks if the risk level is ≥ L2 and there has been no review
   - Allows manual approval by a security reviewer

---

## 🏢 Integration with organisational control {#-integração-com-controlo-organizacional}

- Releases must be linked to a validation artefact:
  - Findings report by risk
  - Release signature (hash, metadata, date)
  - Approvers and justifications

- There must be a record of:
  - Who approved the deployment
  - Under what conditions (version, environment, scope)
  - Link to tests or requirements traceability

---

## ✅ Examples of approval criteria {#-exemplos-de-critérios-de-aprovação}

- [ ] All automated tests passed
- [ ] Open findings were reviewed and justified
- [ ] A validated, functional rollback exists
- [ ] SBOM generated and stored for audit
- [ ] The release was approved by a qualified reviewer
- [ ] Cards/tasks were created for pending findings (if applicable)

These criteria must be binary, verifiable and traceable.
