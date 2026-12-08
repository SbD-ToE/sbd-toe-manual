---
id: recomendacoes-avancadas
title: Advanced Recommendations for CI/CD Security
description: High-maturity practices for the protection of pipelines, with a focus on governance, simulated attack and Zero Trust
tags: [avançado, cicd, pipelines, devsecops, zero trust, deteção, simulação]
sidebar_position: 30
translation:
  source_locale: pt
  source_path: 010-sbd-manual/07-cicd-seguro/recomendacoes-avancadas.md
  source_sha256: 89345699864d19c52c7f49b6212b666bcd7c68e8278705cb147002fe3d00ec77
  source_commit: 7e2b1ec9109dd2e63c0d02942af5d107d73504b1
  target_sha256: e4b00da0c814728abc01d74f8a25fa5c824727d5aee9c6f876cc5e9bca62078f
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, cycle_iteration, deterministic, maturity, provenance, risk_level, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 903cbb6204ed69973a6dda330a3b31b15015db2b7d1fdce01fc214a834a64040
  translated_at: 2026-12-08T12:46:32Z
  stamped_at: 2026-12-08T12:46:32Z
  reviewed_by: null
---

# Advanced Recommendations for CI/CD Security

This file complements the main controls defined in this chapter with advanced practices, aimed at organisations with greater maturity, regulated environments or critical needs for traceability, auditability and resistance to sophisticated attacks.

> These recommendations add to the mandatory controls per risk level and do not delegate operational decisions to automatic mechanisms. They reinforce detection, validation and governance, keeping explicit human decision, empirical evidence and non-repudiation.

---

## 🔁 Continuous integration of findings into the development cycle {#-integração-contínua-de-findings-no-ciclo-de-desenvolvimento}

- Automatic creation of issues for critical or blocking security findings, in the team's tracking system;
- Direct link between pipeline findings and the backlog items of product teams;
- Tags and labels on findings to facilitate triage and ownership (e.g. `team:frontend`, `risk:L3`);
- Real-time feedback through the team's communication channels or through CI/CD bots.

> **Governance note:**  
> Automatic creation of findings speeds up response; triage and the decision on acceptance, exception or blocking remain human.

---

## 🧪 Attack simulation and adversarial validation of pipelines {#-simulação-de-ataques-e-validação-adversarial-de-pipelines}

- **Intentional bypass tests**: attempting to force a deploy with a failed SAST, without provenance or with ignored findings;
- **Assessment of runner permissions**: executing actions with simulated privilege escalation;
- **Simulated executions with revoked tokens, blocked environments or altered artefacts**;
- **Man-in-the-pipeline attacks** in staging environments (verification of reaction).

Beyond the technical controls, these practices validate the organisational response, the clarity of responsibilities, the effectiveness of alerts and blocks and the quality of the evidence produced during simulated incidents.

---

## 🔒 Application of Zero Trust principles in the pipeline {#-aplicação-de-princípios-de-zero-trust-no-pipeline}

- **Zero trust between repositories, runners, artefacts and environments** - each element must be authenticated, validated and isolated;
- All pipeline commands must assume that the runner may be malicious, and vice versa;
- Integration with external authorisation services (e.g. Rego/OPA, ZTA gateways).

> **Canonical principle:**  
> Zero Trust in CI/CD means automating continuous verification, keeping critical decisions outside the implicit control of automatic mechanisms.

---

## 📦 Control of external components used in the pipeline {#-controlo-de-componentes-externos-utilizados-no-pipeline}

- Restrictions on third-party actions or scripts:  
  - Allow only internal actions or actions of validated origin;
  - Mandatory use of `@sha` (digest) or `@version` pinning;
- Validation of the integrity of remote files before execution;
- Audit of the artefacts used in scanner tools (e.g. updates of CVE databases, linters).

These practices treat external components as supply chain dependencies, subject to explicit approval, traceability and periodic review.

---

## 🕵️ Monitoring and anomaly detection in pipelines {#️-monitorização-e-deteção-de-anomalias-nos-pipelines}

- Analysis of anomalous behaviour in CI/CD pipelines (e.g. irregular execution time, new step added, new external domain contacted);
- Centralised logging with alerts for events such as:
  - Execution outside usual hours;
  - Changes to pipeline files without an approved pull request;
  - Runners executing jobs outside their defined scope.

> Beyond detection, these capabilities must produce preservable evidence, with adequate retention and correlation between event, pipeline, artefact and decision taken.

---

## 📑 Continuous governance and cross-validation {#-governação-contínua-e-validação-cruzada}

- Integration with the organisational catalogue of applications and risk classification;
- Periodic verifications that:
  - L3 applications keep the mandatory controls active;
  - Exceptions are being reviewed;
  - YAML templates and workflows are up to date and signed;
- Formal versioning of the security policies applied in pipelines.

Continuous governance prevents automation from degrading control and detects deviations before they become structural.

---

## 🧭 Process risks reinforced by these practices {#-riscos-de-processo-reforçados-por-estas-práticas}

Beyond technical risks, these advanced recommendations mitigate process risks, such as:

- Non-determinism of the pipeline and loss of reproducibility;
- Implicit bypass of gates through outputs or recommendations;
- Dilution of responsibility in promotions and exceptions;
- Plausible evidence without underlying empirical execution;
- Lack of early detection of operational deviations.

---

## 📉 Additional mitigated risks {#-riscos-adicionais-mitigados}

- Execution of malicious external code without control (OSC&R: CI0001, CI0011);
- Intentional bypasses with operational impact (OSC&R: CI0002, CI0014);
- Untracked use of outdated or insecure actions/scripts;
- Detection failures due to the absence of a feedback loop (OSC&R: SC0006, CI0016).

---
