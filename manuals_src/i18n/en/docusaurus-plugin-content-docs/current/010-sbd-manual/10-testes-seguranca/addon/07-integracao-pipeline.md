---
id: integracao-pipeline
title: Integrating Tests into the Pipeline
description: Automated execution of security tests as part of CI/CD pipelines, with traceability and thresholds.
tags: [pipeline, integração contínua, testes, rastreabilidade, segurança]
sidebar_position: 8
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/addon/07-integracao-pipeline.md
  source_sha256: f3de51c8332063f1d7851b2dd9ffa92962abd71bb39bc5c2a5f0f73a814b965e
  source_commit: 90fcfb3d9068dcd36ee0e1b9cb15c9c2baae5136
  target_sha256: 564ca3b9286feb8f8214968feee4113c9f03907bbf1fc89f60bfe648864244f8
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, traceability, validation_evaluation]
  glossary_sha256: 8411bd65095ccdc3d775c2d74396d3c35333494872b86805fedd42fcc649ede0
  translated_at: 2026-12-08T12:47:15Z
  stamped_at: 2026-12-08T12:47:15Z
  reviewed_by: null
---


# Integrating Security Testing into the CI/CD Pipeline

## Objective {#-objetivo}

To ensure that security tests are executed automatically and with well-defined criteria in all relevant CI/CD pipelines, guaranteeing:

- Early detection of flaws and blocking of builds when necessary;
- Traceability between results, artefacts and commits;
- Reinforcement of the security culture as part of the delivery process;
- Fulfilment of regulatory and internal requirements without depending on manual actions.

A security control that is not integrated into the pipeline is not executed consistently and leaves no evidence.

---

## 🔍 What “integrating tests into the pipeline” means {#-o-que-significa-integrar-testes-no-pipeline}

Integrating tests into the pipeline means automating the execution of security tests as part of the build, validation, release or deploy process. It may include:

- Execution of SAST, SCA, DAST, fuzzing, regressions and linters;
- Generation of SBOMs and security coverage analysis;
- Validation of findings, thresholds and gates by severity;
- Production of traceable artefacts with validation evidence.

---

## ⚙️ How to apply {#️-como-aplicar}

1. Map the pipeline stages where each type of test must take place:
   - Pre-build (linters, SBOM);
   - Build (SAST, SCA);
   - Staging (DAST, IAST, fuzzing);
   - Release (final validation and regressions);
2. Create specific security jobs, with visible and versioned output;
3. Define gates and blocking criteria by severity, type of flaw or absence of validation;
4. Include metadata in the build artefacts (e.g. commit, environment, tool version, hash);
5. Ensure isolation of the test environments, especially for fuzzing and DAST;
6. Run security tests in parallel, without affecting total delivery time.

Tests such as SAST and regression may be blocking; tests such as DAST and fuzzing may be informative in asynchronous pipelines.

---

## ✅ Good practices {#-boas-práticas}

- Create pipelines dedicated to security, when possible (e.g. nightly or post-release);
- Keep a history of executions and results per commit, branch and release;
- Integrate findings with the backlog or triage system (Jira, Azure Boards);
- Ensure that tools are versioned and controlled as dependencies;
- Validate the real coverage and frequency of the tests in the pipeline (not just the presence of the jobs);
- Involve DevOps teams in orchestration and continuous maintenance.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                       | Strategic relevance                          |
|--------------------------------|--------------------------------------------------|
| Chapter 07 - Secure CI/CD     | Conditions for secure execution and segregation       |
| `01-sast.md`, `02-dast.md`     | Test types that must be automated       |
| `06-cobertura-e-priorizacao.md`| Defines what, when and how to test in the pipeline   |
| `08-gestao-findings.md`        | Ensures effective handling of the results         |
| Chapter 12 - Monitoring and Operations    | Tracking of security failures at runtime       |
