---
id: seguranca-codigo-pipeline
title: Code Security within the Pipeline
sidebar_position: 2
description: Validations of the pipeline's own code (YAML, scripts, linters), including control of logic, permissions and the use of external components.
tags: [cicd, pipeline, scripts, linters, validação, segurança]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/07-cicd-seguro/addon/02-seguranca-codigo-pipeline.md
  source_sha256: 07c014fcfe4036f33e68a24ada8f3f0c42d4e2d5ee0fa260b58d7b352ddcc7d9
  source_commit: 5c1e6ce0b18b152b962eda73d12db974f911df6e
  target_sha256: 9701f9669868b1b5afc9b6066c514bda63f6434c9d045e81f1eed8d11725ef10
  engine: claude-fable-5-2
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, risk_level, traceability, validation_evaluation]
  glossary_sha256: bf1167c6ea7a7473584504ac16943df52d7b2e8a850b0af01b2f398f5d5d0438
  translated_at: 2026-12-06T11:30:31Z
  stamped_at: 2026-12-06T11:30:31Z
  reviewed_by: null
---


# Code security within the pipeline

The security of continuous delivery depends on the ability to **automatically detect insecure code, poor practices or known vulnerabilities** before the build or the deploy. This practice defines the **technical security validation controls to be applied directly within CI/CD pipelines**, in a traceable way and proportional to risk.

> Code must never be promoted without automated security validations that are visible in the pipeline.

---

## 🎯 Objectives {#-objetivos}

- Ensure that **all delivered code has passed automated and consistent security validations**;
- Integrate security testing as a mandatory part of the CI/CD flow;
- Prevent the inclusion of malicious or insecure code, or code with exposed secrets, in builds or releases.

---

## 🛠️ Practices {#️-práticas}

1. **Integration of security testing into the pipeline**  
   - Inclusion of SAST (static analysis) as a mandatory pipeline stage;
   - Regular execution of scanners for *secrets* and hardcoded credentials;
   - Application of security linters (e.g. IaC, containers, internal policies).

2. **Validation against the requirements defined in Chapter 02**  
   - The pipeline must verify whether the code meets the applicable security requirements;
   - Security *gates* block at all levels (`CIC-004`); at L2 and L3 they are defined as formal criteria.

3. **Automatic rejection of code that violates minimum criteria**  
   - The build must fail if insecure functions, outdated libraries or embedded secrets are detected;
   - There must be explicit approval/rejection criteria (e.g. minimum quality, blocking critical findings).

4. **Preservation and traceability of analysis results**  
   - Test results must be stored and associated with commits, branches or releases;
   - L3 applications must keep a formal history and mechanisms for reviewing findings.

5. **Coverage proportional to risk and to the type of application**  
   - Critical applications must include IaC and SBOM testing, and analysis of dependencies, containers and binaries;
   - Coverage must be documented and revisited regularly.

---

## ⚖️ Proportional application by risk level {#️-aplicação-proporcional-por-nível-de-risco}

| Level | Mandatory requirements                              | Enhanced requirements                                     |
|-------|--------------------------------------------------------|------------------------------------------------------------|
| **L1** | SAST, SCA, lint and secrets scanning integrated as blocking *gates* (`CIC-004`) | -                                                          |
| **L2** | Criteria of the *gates* formalised and documented      | IaC linters; analysis of containers and dependencies          |
| **L3** | Formal findings policy; traceability per commit| Full coverage; formal validation with security gates   |

---

## 📌 Practical examples {#-exemplos-práticos}

- **GitHub Actions**  
  - Integration with `CodeQL`, `TruffleHog`, IaC linters;
  - Automatic rejection with `continue-on-error: false`.

- **GitLab**  
  - Integrated security (`SAST`, `Secret Detection`, `Container Scanning`);
  - Export of findings to dashboards and artefacts.

- **Azure DevOps**  
  - SAST/DAST tasks as mandatory stages in `azure-pipelines.yml`;
  - Blocking `quality gates` via extensions (e.g. SonarQube).

- **Jenkins**  
  - Integration with scanners (e.g. SonarQube, Semgrep, detect-secrets);
  - Automatic failure via control policies in the pipeline.

---

## 📉 Mitigated risks {#-riscos-mitigados}

- Inclusion of malicious or insecure code (OSC&R: SC0001, SC0006);
- Builds with undetected known vulnerabilities (OSC&R: SC0008);
- Outdated or compromised dependencies (link with Ch. 05);
- Leakage of hardcoded secrets (OSC&R: CI0010).

---
