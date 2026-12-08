---
id: rastreabilidade-assinaturas
title: Traceability of Executions, Signatures and Deploys
sidebar_position: 8
description: Ensure that each pipeline execution and each artefact can be traced back to the associated commit, origin and person responsible.
tags: [rastreabilidade, cicd, execuções, deploy, logs, auditoria]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/07-cicd-seguro/addon/08-rastreabilidade-assinaturas.md
  source_sha256: 132c3ffd5146790c5deb3b4a55a501b139cb4c89880b150bc12166703f25e07d
  source_commit: 7e2b1ec9109dd2e63c0d02942af5d107d73504b1
  target_sha256: 3db2567a35b78e4b7dfbf18cffceaa6e5da12aaa327cd2f28541429f39d973fa
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, practitioner_manual, provenance, risk_level, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 6ee61e3e3a42e54cc6f8da9c88bbfa29fc588f1fc0edbc912723270c31c5278b
  translated_at: 2026-12-08T12:46:24Z
  stamped_at: 2026-12-08T12:46:24Z
  reviewed_by: null
---


# Traceability of signatures and deploys

Traceability is the ability to prove what was done, by whom, with which artefacts and in what context. In the context of CI/CD pipelines, this ability is essential to ensure accountability, support for audits and the possibility of safe rollback.

This practice defines the mechanisms needed to ensure that each critical execution, build, release or deploy is identifiable, verifiable and auditable at any time.

> A CI/CD chain without traceability is not trustworthy.

---

## 🎯 Objectives {#-objetivos}

- Record all relevant pipeline executions in a reliable and verifiable way;
- Associate artefacts with specific builds, users, commits and environments;
- Support audits, investigations and rollbacks based on concrete and persistent evidence.

---

## 🛠️ Practices {#️-práticas}

1. **Digital signing of critical builds and releases**  
   - Each published artefact must be digitally signed (e.g. GPG, Sigstore, JWT);
   - The signature must contain the commit hash, author, timestamp and pipeline ID.

2. **Preservation of execution records and metadata**  
   - Relevant logs and variables must be stored in accordance with the retention policy;
   - They must include: user, repository, pipeline, time, result, main parameters.

3. **Formal recording of deploys**  
   - Each deploy must reference the specific artefact by hash;
   - The following must be recorded: the party responsible (human or service), pipeline, environment and timestamp.

4. **End-to-end linkage: commit → build → release → deploy**  
   - The entire chain of events must be traceable, including configuration changes;
   - That traceability must be accessible through audit or API.

5. **Retention of hashes, provenance and associated evidence**  
   - Metadata (e.g. SLSA provenance) must be archived together with the artefacts;
   - They must allow retrospective validation and comparison with future builds.

---

## ⚖️ Proportional application by risk level {#️-aplicação-proporcional-por-nível-de-risco}

| Level | Mandatory records                                 | Enhanced requirements                                      |
|-------|--------------------------------------------------------|-------------------------------------------------------------|
| **L1** | Execution logs and build hash                      | -                                                           |
| **L2** | Recording of pipeline, artefact and deploy; release signing (Policy 17 §4.2) | Simple provenance                                        |
| **L3** | Complete SLSA provenance; auditable deploy          | End-to-end chain; tamper-proof logs; periodic verification |

---

## 📝 Practical examples {#-exemplos-práticos}

- **GitHub Actions**  
  - Use of `github.run_id`, `github.sha`, `GITHUB_ACTOR` in artefacts and tags;  
  - Signatures with `cosign` and provenance with `slsa-github-generator`.

- **GitLab CI**  
  - Inclusion of `pipeline_id`, `commit`, `project.path` in artefacts;  
  - Use of `release-cli` to associate metadata and changes with the release.

- **Azure DevOps**  
  - Identifiers such as `Build.BuildId` and `Release.ReleaseId`;  
  - Signatures with certificates and deployment auditing in `AuditLogs`.

- **Jenkins**  
  - Manual recording with `BUILD_ID`, `BUILD_URL`, `GIT_COMMIT`;  
  - Signing with GPG and structured logs via plugins.

---

## 📉 Mitigated risks {#-riscos-mitigados}

- Ambiguity about the origin of deploys (OSC&R: CI0004);
- Absence of an auditable chain of trust (OSC&R: CI0011, CI0016);
- Difficulty in establishing responsibility in the event of an incident;
- Untraceable, altered or unauthorised releases.

---
