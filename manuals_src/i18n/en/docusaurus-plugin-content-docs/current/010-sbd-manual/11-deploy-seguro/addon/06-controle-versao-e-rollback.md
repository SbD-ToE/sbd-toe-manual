---
id: controle-versao-e-rollback
title: Version Control and Rollback Strategies
description: Techniques for ensuring traceable and reversible versions with automatic, tested and documented rollback.
tags: [tipo:anexo, grupo:execucao, tema:rollback, versionamento, reversibilidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/addon/06-controle-versao-e-rollback.md
  source_sha256: 1b3c2c109caa044a0f0f94697fc3dc22aea12a7d0e4c8909821ebbd0627df2f0
  source_commit: fa24962dcc95222de19014372a11fc4d0a11beeb
  target_sha256: 1c8301ac711707af42fc3acdbf9ac3af5ca41164ab33eebff34cc6363cc1f8e5
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, lifecycle_phase, practitioner_manual, traceability, validation_evaluation]
  glossary_sha256: 8bacff6396ee2088bf1d5604723cf57ba605518fde4499e0aac769826974d9a7
  translated_at: 2026-12-08T12:47:33Z
  stamped_at: 2026-12-08T12:47:33Z
  reviewed_by: null
---


# Version Control and Secure Rollback

Reversibility and traceability reduce the impact of failures in production. This document defines the recommended practices for version control, reliable rollback and the preparation of secure releases.

---

## 📂 Versioning as a pillar of security {#-versionamento-como-pilar-de-segurança}

- Use semantic versioning (`vX.Y.Z`) with a clear meaning:
  - `X` = breaking change
  - `Y` = new functionality
  - `Z` = fixes / hotfixes
- Associate each release with:
  - Commit hash or Git tag
  - Deployment date and time
  - Environment and scope
  - Release owner

There must be a 1:1 relationship between version, binary and validation documentation.

---

## 🔄 Rollback as part of the release plan {#-rollback-não-é-exceção-é-plano}

Rollback must be planned as part of each release.

| Rollback type        | Description                                     | Example                          |
|-------------------------|-----------------------------------------------|----------------------------------|
| **Binary**             | Revert the artefact to the previous version       | Previous Git tag                 |
| **Configuration**        | Change feature flags / environment variables   | Toggle off                       |
| **Database**       | Revert the migration or use automatic rollback | Flyway, Liquibase                |
| **Infrastructure**      | Restore the previous state of resources         | Terraform rollback, snapshots    |

### Requirements: {#requisitos}

- Rollback must be documented at all levels and automatic at L2/L3 (Policy 27 §5.1); at L1, documented manual rollback is accepted
- Tested in staging before go-live
- Linked to rollback events in the logging system

---

## 🚫 Anti-patterns to avoid {#-antipadrões-a-evitar}

- Releases without a Git tag or verifiable hash
- Multiple artefacts with the same version number
- Untested rollback, or manual at L2/L3
- Migrations with no possible reversal
- Changing production configuration manually and without a record

---

## 🌐 Tools and good practices {#-ferramentas-e-boas-práticas}

| Objective               | Example tool or practice                         |
|------------------------|-----------------------------------------------------------|
| Git versioning      | `git tag`, `git describe`, `git hash-object`              |
| Idempotent build      | Hash included in the artefact, via the pipeline                 |
| Infra rollback         | Terraform, Helm + `helm rollback`                         |
| Reversible migration    | Reverse SQL scripts, Flyway `undo`, Liquibase `rollback` |
| Release audit  | Logging, CI/CD dashboards, audit trail                    |

---

## 🔀 Integration with the application lifecycle {#-integração-com-ciclo-de-vida-da-aplicação}

- Define rollback as a formal step in release planning
- Include rollback tests in the QA/staging environments
- Document the rollback in the functional changelog
- Associate releases with tickets, justifications and technical owners

---

## ✅ Version control and rollback checklist {#-checklist-de-controlo-de-versão-e-rollback}

- [ ] Is there a Git tag for the published version?
- [ ] Is the artefact signed and uniquely identified?
- [ ] Is there a documented and tested rollback plan?
- [ ] Can the migrations be reverted automatically?
- [ ] Was the rollback validated before go-live?
- [ ] Are the configuration changes versioned?
