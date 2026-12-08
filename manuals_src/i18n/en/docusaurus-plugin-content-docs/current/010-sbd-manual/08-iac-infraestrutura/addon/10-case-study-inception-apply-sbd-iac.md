---
id: case-study-inception-apply-sbd-iac
title: Case Study – Applying SbD-ToE to an IaC Project
sidebar_position: 10
description: A case study demonstrating the integrated, authorship-independent application of Security in Infrastructure as Code practices throughout the whole lifecycle.
tags: [caso-de-estudo, iac, sbd-toe, aplicacao-pratica, seguranca]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/08-iac-infraestrutura/addon/10-case-study-inception-apply-sbd-iac.md
  source_sha256: 33552e9f4c0d0413075ae2dfd875c81fb515ae157ce0ef812d3e08397941f419
  source_commit: 171167c28dc2ffd12b4ddeb24a7e389c440c64c1
  target_sha256: 1d3b08138f9a84e2d5bf8cea07ac5a5f421c8b1970c68fbc60a4633bf5e366dd
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [capacitacao, chapter_role, cycle_iteration, eu_startups, lifecycle_phase, mcp_reading_programa, practitioner_manual, programme_line, requirement_runtime, sbdtoe_sbd, threat, traceability, transversal, validation_evaluation]
  glossary_sha256: 53ada70192574ed9772bab91e1c772d18fe2c3c33894632bd3b3e05743f47360
  translated_at: 2026-12-08T12:46:41Z
  stamped_at: 2026-12-08T12:46:41Z
  reviewed_by: null
---

# Case Study – Applying SbD-ToE to an Infrastructure as Code Project (IaC)

This case study describes the practical, integrated and traceable application of the Security by Design – Theory of Everything (SbD-ToE) manual to an Infrastructure as Code (IaC) project, presented as an example.

The objective is to show how the prescriptions of Chapter 08 are applied in an objective and verifiable way, from the *inception* phase through to continuous operation in production.

> **Fundamental note:**  
> This study explicitly assumes that any IaC code may have been produced wholly or partly with the support of automated tools, including code generation systems.  
> For that reason, no trust is placed in the authorship or origin of the code.  
> All artefacts are treated as untrusted input until complete technical validation, in accordance with the SbD-ToE model.

The project analysed defines `dev`, `staging` and `prod` environments for a Kubernetes cluster and its network, identity and observability services. It was classified as L3 criticality (high).

---

## 🧭 Risk classification {#-classificação-de-risco}

The classification was carried out according to Chapter 01 - Application Criticality Classification, and resulted in L3, based on the following factors:

* Ability to directly impact production environments;
* Control of critical resources (network, identity, certificates, logging);
* Cross-cutting effect on multiple applications and teams;
* High potential for operational and reputational impact.

This classification determined the full application of the requirements, validations and acceptance gates foreseen for L3 in Chapter 08, regardless of the origin of the code.

---

## 📐 Architecture and repository model {#-arquitetura-e-modelo-de-repositório}

The technical design of the project followed principles of decoupling, segregation and explicit control:

* Terraform as the main declarative tool;
* Modular structure by technical domain;
* Physical separation of repositories:

  * `iac-core` (common modules and policies);
  * `iac-nonprod` (non-production environments);
  * `iac-prod` (production, with reinforced controls);
* Distinct CI/CD pipelines per environment;
* Remote backend with *locking* and encryption (`S3 + DynamoDB + KMS`).

This structure ensures that no change can be applied without passing through the formal mechanisms of validation, approval and evidence, regardless of who or what produced the code.

---

## 🔍 Threat Modelling applied to IaC {#-threat-modeling-aplicado-a-iac}

The *threat modelling* was conducted in accordance with Chapter 03 - Threat Modelling, treating the IaC project as a critical asset.

The main flows and attack surfaces were analysed, explicitly considering scenarios of:

* changes introduced by automation;
* reuse of external modules;
* code generation from templates or suggestions.

The threats identified included:

* **Tampering**: malicious or inadvertent modification of modules or *plans*;
* **Information Disclosure**: exposure of topology, permissions or sensitive *tags*;
* **Repudiation**: changes without evidence or clear accountability;
* **Elevation of Privilege**: excessive IAM permissions introduced by human error or automation.

Each threat was mapped to IaC requirements and the corresponding technical controls in the pipeline.

---

## 🧱 Application of the security requirements {#-aplicação-dos-requisitos-de-segurança}

All the requirements IAC-001 to IAC-013 were assessed and applied according to the L3 proportionality matrix:

* Remote backend with mandatory *locking*;
* Complete automated validations (`tflint`, `tfsec`, `Checkov`, OPA/Conftest);
* Active *drift detection* (`terraform plan`, `driftctl`, alerts);
* Formal governance of internal and external modules;
* Secrets management via Vault and *workload identity*;
* Full traceability between code, *plan*, *apply* and environment;
* Blocking enforcement of policies in all *pipelines*.

The acceptance of changes always depended solely on the technical evidence produced, and never on the authorship of the code.

---

## 📊 Validation, evidence and audit {#-validação-evidência-e-auditoria}

The validation strategy followed the model defined in Chapter 10 - Validation:

* All *Pull Requests* require automated validation and human review;
* Validation reports are archived per environment and *build*;
* Continuous comparison between the approved `plan` and the executed `apply`;
* Exceptions formalised, temporary and approved by AppSec, in accordance with Chapter 14.

This model guarantees that any contribution - human or automated - is subject to the same technical scrutiny.

---

## 🔐 Integration with CI/CD pipelines {#-integração-com-pipelines-cicd}

The CI/CD pipelines were designed as control and decision mechanisms, not merely automation:

* Restrictive *branch protection* and *merge* rules;
* Mandatory execution of `terraform plan` on PRs;
* *Apply* permitted only after explicit approval and validation of artefacts;
* Dedicated and isolated *runners*;
* Signing and hashing of artefacts (`plan`, reports, manifests).

---

## 🎓 Training and upskilling of the team {#-formação-e-capacitação-da-equipa}

Recognising that secure IaC requires specific competences, a dedicated training programme was created, covering:

* Requirements of Ch. 02 and of IaC;
* Interpretation of *findings* and real impacts;
* Validation of changes regardless of authorship;
* Management of secrets and identity;
* The complete cycle of validation, evidence and exceptions.

Training became a prerequisite for write permissions, reinforcing that final responsibility is always human, even when automated support tools exist.

---

## ✅ Conclusion {#-conclusão}

The case applies SbD-ToE to a IaC project on the principle that code is not trusted until proven otherwise. With that rule, the risks introduced by automation or reuse are kept under control, the acceptance criteria remain stable over time and secure IaC scales without depending on implicit trust in people or tools, however authoring tools evolve.
