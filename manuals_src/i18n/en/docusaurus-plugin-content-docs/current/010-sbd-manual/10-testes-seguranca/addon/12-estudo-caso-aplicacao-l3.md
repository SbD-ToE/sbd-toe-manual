---
id: estudo-caso
title: Case Study - Continuous Security Validation in a Critical Application
description: Practical example of applying security testing practices to an application classified as L3, with full pipeline integration and findings management.
tags: [estudo de caso, testes, segurança, integração, devsecops, aplicação crítica]
sidebar_position: 12
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/addon/12-estudo-caso-aplicacao-l3.md
  source_sha256: ae4231a706703bb1cb6054fb6dbe9b0c5d78cd08390bb3a13058881138470f63
  source_commit: 4389828ccf146ce79414025464b803f6a3e2212b
  target_sha256: d5d5aceed329ec6687c211b5101588dd624165faed33cf83dcdea414da0fbf15
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, eu_critical_infrastructure, practitioner_manual, risk_level, sbdtoe_sbd, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: dfdc8e2927eaa2ec145b0a9f72739fd9dc96dbd25281b33f60d6901cfc2e5405
  translated_at: 2026-12-08T12:47:19Z
  stamped_at: 2026-12-08T12:47:19Z
  reviewed_by: null
---

# Practical Application of the SbD-ToE Prescriptions in an L3 Application

This is one example among several possible: an online payment system for retail and public services. The same sequence applies to other L3 applications, such as healthcare or critical infrastructure systems. 
The application was classified as level L3 in Chapter 01 - Application Criticality Classification, due to its functional criticality and exposure to financial and personal data. The development and delivery process fully follows the model prescribed in the Manual, and this example shows how the testing processes and the other areas of the SbD-ToE are orchestrated.

---

## 👨‍💻 Development with built-in quality (Ch. 06) {#-desenvolvimento-com-qualidade-embutida-cap-06}

During development, the developers used:

* GenAI copilots with customised security rules;
* Linters and local SAST (e.g. customised Semgrep) directly integrated into the IDE;
* Story templates and acceptance criteria with built-in security (see Ch. 02 - Security Requirements);
* Isolated environment with DevContainers and preventive scanners (see Ch. 09 - *Containers* and Isolated Execution).

As a result, when a Pull Request is submitted, most trivial problems have already been eliminated.

---

## 🔍 Automatic validations in the Pull Request (Ch. 10, Ch. 07) {#-validações-automáticas-no-pull-request-cap-10-cap-07}

At PR time, the following are activated:

* Full SAST via Checkmarx;
* Compliance linters (YAML, JSON, infra);
* Dependency verification with Xygeni and generated SBOMs (see Ch. 05 - SBOM and SCA);
* Integration of automatic feedback into the PR (via GitHub + inline comments).

Blocking criteria configured (Ch. 10 `addon/01`, `addon/02`, `addon/04`):

* Critical and High findings block the merge or the promotion, and in SAST and SCA so do Medium ones, in line with the L3 *gates* of Policy 19 §3, unless there is a formal exception under Policy 05 for High and Medium; at L3, a Critical admits no exception (Policy 05 §6);
* Each finding is triaged before the decision (Ch. 10 `addon/08`);
* The risk-based test plan (Ch. 10 `addon/00`) validates whether the L3 matrix is being met.

---

## 🗒️ Findings Management (Ch. 10, Ch. 05) {#️-gestão-de-findings-cap-10-cap-05}

Findings are automatically recorded in DefectDojo, with:

* Commit, PR and branch metadata;
* Classification by severity, origin (SAST/DAST/Fuzzing), CVSS;
* Recurrence or regression analysis (Ch. 10 `addon/08`);
* Integration with the backlog (Jira), with assigned ownership (Ch. 06).

Exceptions are submitted with:

* Technical justification;
* Compensating mitigation;
* Mandatory reassessment date (Ch. 10 `addon/08` + `20-checklist`).

---

## ⚠️ Staging environment and offensive testing (Ch. 10, Ch. 11) {#️-ambiente-de-staging-e-testes-ofensivos-cap-10-cap-11}

After merge:

1. The code is deployed to isolated staging, with secure variables (Ch. 07 and Ch. 09);

2. Combined tests are executed:

   * DAST with authentication + spidering (Burp Enterprise);
   * Coverage-guided fuzzing (RESTler + ZAP add-ons);
   * IAST via passive instrumentation (Contrast).

3. In parallel, a Grey-box PenTest is scheduled by an internal team, with access to documentation and sensitive endpoints. The vectors explored include:

   * Session manipulation;
   * Privilege escalation;
   * Bypass of client-side validations;
   * Abuse testing on transactional APIs.

PenTest results are integrated into the same findings process (Ch. 10 `addon/11-pen-testing.md`), with a treatment cycle identical to that of the other tests.

---

## 🛡️ Continuous monitoring and response (Ch. 12 + Ch. 05) {#️-monitorização-e-resposta-contínua-cap-12--cap-05}

In production:

* The application is instrumented with security telemetry, covering authentication failures, suspicious behaviour, anomalous HTTP errors;
* Production artefacts include complete signed SBOMs (see Ch. 05);
* The Xygeni tool continuously monitors the SBOM and the supply chain (SSCS):

  * Identifies malware in libraries;
  * Detects new CVEs with direct impact;
  * For packages with a safe update, automatically opens PRs with the fix;
  * For packages with functional impact, creates a critical issue with automated risk analysis and the dependency blocked until manual review.

This process closes the cycle, since:

* Findings are associated with specific versions and SBOMs;
* Teams are notified by channel (Slack + Jira + e-mail);
* All actions are documented for future audit (Ch. 10 `addon/08` + `addon/09`).

---

## 📦 Final validation before release (Ch. 11) {#-validação-final-antes-do-release-cap-11}

Before going into production:

* A security checklist (Ch. 10 `20-checklist`) is generated with full traceability;
* All exceptions must be approved and documented;
* The PenTest results must be resolved or formally accepted;
* The release is only permitted if all mandatory tests have positive coverage.

---

## 📈 Conclusion {#-conclusão}

This example shows the integrated application of the SbD-ToE model, with:

* Proportional application by risk level (L3);
* Continuous, offensive and regression validations;
* Tools integrated in the same findings process;
* Processes, policies and automation sustaining the practice.

Each step of the example corresponds to one or more explicit prescriptions of the Manual.
