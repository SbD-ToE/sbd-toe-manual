---
id: formacao-iac
title: Training Module - Secure Infrastructure as Code (IaC)
sidebar_position: 8
description: Practical upskilling for technical teams that develop, review or operate IaC projects securely
tags: [formacao, iac, terraform, tfsec, checkov, pipelines, devops, validacao, requisitos]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/08-exemplo2-formacao-iac.md
  source_sha256: ca89f1e6917555f57f88db8ccebfbf1267fc2e248b01af69df3b612e8ef82897
  source_commit: fe2447ea8fa84456ab35d12f124cbe42d55a1d0a
  target_sha256: ab82c237bdf922a31c75c5e5b80cb03090c61a66f48d5e42de81f3d1a80dfc10
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [capacitacao, chapter_role, cycle_iteration, framework_source_corpus, lifecycle_phase, requirement_runtime, sbdtoe_sbd, validation_evaluation]
  glossary_sha256: c2aab5f1a83c2b3f815c51bab75a9a8349225fb1f7a075d44f1de6a131facbf4
  translated_at: 2026-12-08T12:48:05Z
  stamped_at: 2026-12-08T12:48:05Z
  reviewed_by: null
---


# Training Module - Secure Infrastructure as Code (IaC)
This example illustrates training in a context of high infrastructure automation, where human understanding of the mechanisms and limits remains essential.

## 🎯 Objective {#-objetivo}

To equip the technical teams to:

- Understand the main security risks in IaC projects;
- Apply requirements `IAC-001` to `IAC-013` defined in Chapter 08 of the SbD-ToE;
- Integrate security validations and good practices into the infrastructure development and operation lifecycle;
- Reduce the risk of exposure, misconfiguration and drift.

---

## 📋 Prerequisites {#-pré-requisitos}

- Familiarity with IaC languages (e.g. Terraform, Bicep, YAML/K8s)
- Previous experience with CI/CD pipelines (execution, review or configuration)
- Basic knowledge of environment segregation and credential management

---

## 🧪 Session format {#-formato-da-sessão}

| Block                     | Duration | Objective                                                              |
|--------------------------|---------|-----------------------------------------------------------------------|
| Introduction               | 10 min  | Context and importance of security in IaC                            |
| IaC requirements        | 20 min  | Presentation of the normative requirements and link to real bad practices|
| Review of an insecure PR   | 20 min  | Practical exercise with detection of flaws and group discussion         |
| Integration with CI/CD     | 15 min  | Demonstration of pipelines with automatic validations (tfsec, OPA, etc.) |
| Quiz + validation         | 10 min  | Questionnaire with immediate feedback                                    |

> 🔍 This module can be adapted to hands-on workshops with real labs or simulations per stack.

---

## 📦 Required materials {#-materiais-necessários}

- Repository with real and simulated examples (Terraform, Bicep, K8s)
- Cheatsheet of tools and commands (tfsec, checkov, driftctl, opa)
- PR templates with mandatory validation sections
- Quick reference for requirements `IAC-001` to `IAC-013`
- Flow diagram of validation and exception management

---

## ✅ Completion criteria {#-critérios-de-conclusão}

- Active participation in the session or assisted review of a PR
- Passing the final quiz (minimum 80%)
- Delivery of evidence of the integration of validations into the project pipeline (e.g. PR with tfsec/checkov config)

---

## 🔁 Integration into the lifecycle {#-integração-no-ciclo-de-vida}

- Inclusion of the module in the **mandatory DevOps onboarding training**
- Technical backlog tasks: `[SEC] Validar plano Terraform com tfsec` / `[SEC] Adicionar tagging obrigatório`
- Link to the **formal exceptions process** described in the chapter
- Create a card or story such as:  
  `Como DevOps quero validar todos os PRs de IaC com tfsec e driftctl, para garantir conformidade com os requisitos de IaC.`

---

## 🔗 Cross-references in the SbD-ToE {#-referências-cruzadas-no-sbd-toe}

| Chapter                       | Relevance                                                 |
|--------------------------------|------------------------------------------------------------|
| Chapter 08 - Secure IaC       | Main source of requirements and practices (`IAC-001` to `IAC-013`) |
| Chapter 07 - Secure CI/CD     | Integration with pipelines and isolated executions             |
| Chapter 04 - Architecture      | Structural impact of configurations and reusable modules|
| Chapter 02 - Requirements       | Correspondence with the Ch. 02 requirements related to secrets, permissions, segregation |

---

## 📊 Operational good practices {#-boas-práticas-operacionais}

- Include this module as a **prior requirement for access to cloud environments** or critical pipelines
- Hold quarterly sessions with analysis of the organisation's real IaC errors
- Reinforce the use of PR Clinics focused on infrastructure
- Maintain an internal repository of secure and insecure *IaC patterns*
- Keep track of changes in tools and continuously adapt the content
