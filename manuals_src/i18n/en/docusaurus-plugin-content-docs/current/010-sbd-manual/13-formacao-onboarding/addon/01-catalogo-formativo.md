---
id: catalogo-formativo
title: Training Catalogue by Technical Profile
description: List of minimum training content by technical profile for onboarding and continuous upskilling.
tags: [formacao, perfis, conteudos, catalogo, onboarding]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/01-catalogo-formativo.md
  source_sha256: 6c3783ca8d31f7944dbb9445682ca274e5203e4843bf1e46c9c1c770ff42256f
  source_commit: db10e784e3572bd822673a639b9bce570cd7e31c
  target_sha256: b7bafcf8e5e7b22807f0774cbbf39227332f3753935e633ebfc561eb3370dc6d
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, capacitacao, chapter_role, cycle_iteration, lifecycle_phase, practitioner_manual, risk_level, role_procurement, role_tech_lead, sbdtoe_sbd, trilho_formativo, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 7b04fcf0f6adef64092b748ec217b0823f7f85c0ce7df0fcfcd452465a180302
  translated_at: 2026-12-08T12:47:58Z
  stamped_at: 2026-12-08T12:47:58Z
  reviewed_by: null
---


# SbD-ToE Training Content Catalogue

## Objective {#-objetivo}

This catalogue cross-references the 14 technical chapters of the Manual with the essential training content. It is used to build training tracks by role and criticality, to assign content in proportion to the risk levels (L1–L3) and to choose the teaching format suited to each profile and context.

It is the basis for training programmes, onboarding, labs and internal CTFs, and it can be instantiated as a curricular structure in an LMS.


> The training content described here assumes a context of strong support from automated tools throughout the lifecycle, without this replacing the need for human understanding of the associated processes, limits and responsibilities.

---

## 🧬 What it contains {#-o-que-contém}

The matrix defines, for each technical chapter of the Manual:

- the topics to teach;
- the target audience (roles);
- the suggested depth, given by the risk level from which the topic is covered in depth (the training obligation follows the catalogue `TRN`);
- the suggested learning format.

> 📌 It serves as a reference for tracks, for training by context (e.g. an incident), and as the basis for the expanded training manual.

---

## 📘 Map by Chapter {#-mapa-por-capítulo}

| Chapter | Topic to teach                              | Target audience       | Suggested depth | Suggested format                    |
|----------|-----------------------------------------------|---------------------|--------|-------------------------------------|
| 1. Application Criticality Classification | Application classification             | PO, Dev, QA         | L1 | Practical exercise + template       |
|                            | Technical risk assessment              | PO, AppSec          | L3 | Workshop + simulation               |
| 2. Security Requirements | Secure specification of user stories   | PO, QA              | L2 | Lab + cross-review              |
|                            | Use of the internal requirements catalogue  | Dev, PO             | L1 | Quiz + practical application           |
| 3. Threat Modelling         | Modelling by real functionality      | Dev, QA, PO         | L2 | Practical session + lead rotation   |
|                            | Use of checklists in design            | QA, AppSec          | L1 | Template + peer-led explanation     |
| 4. Secure Architecture      | Architecture patterns and anti-patterns    | Dev, Tech Leads      | L3 | Comparative workshop + pairing      |
| 5. Dependency Control| SBOM, lockfiles and SCA control      | Dev, DevOps         | L1 | PR clinic + lab with a scanner        |
|                            | Alert triage                     | AppSec, Dev          | L3 | Rotating review + internal lab     |
| 6. Secure Development  | Secure PR and code validation        | Dev, QA             | L2 | Public review + annotated guide   |
|                            | Common mistakes / top 5 failures         | Dev                 | L1 | Quiz + example of a real PR          |
| 7. Secure CI/CD            | Pipelines with scanners                 | DevOps              | L1 | Practical workshop + checklist        |
|                            | permission scopes in tokens        | DevOps              | L3 | Lab + abuse simulation           |
| 8. Secure IaC              | Use of scanners (e.g. TFSec)            | DevOps, CloudEng    | L2 | Lab with insecure Terraform         |
|                            | Good practices in IaC pipelines         | DevOps              | L2 | PR review + clinic                 |
| 9. Containers and Images     | Secure Dockerfiles                    | Dev, DevOps         | L2 | Lab + analysis of a real image       |
|                            | Base images and hardening               | DevOps              | L3 | Validation checklist + pairing   |
| 10. Security Testing    | Use of DAST in staging                 | QA, Testers         | L2 | Hands-on lab + bug template     |
|                            | Introduction to fuzzing                  | QA, AppSec          | L3 | Demo + guided exercise          |
| 11. Secure Deployment          | Secure configuration and rollback         | DevOps              | L2 | Simulation + educational post-mortem   |
| 12. Monitoring and Operations          | Relevant alerts and false positives | DevOps, QA          | L2 | Detection game + dashboard        |
| 13. Training & Onboarding  | Rotating labs, PR clinics, CTF        | All               | L1–L3 | Regular sessions + rotation        |
| 14. Governance & Contracting | Security clauses in contracts | Management, Procurement | L1 | Case study + legal checklist   |

---

## 🛠️ How to apply {#️-como-aplicar}

- Instantiate as a reference matrix in:
  - Onboarding programmes by role
  - Curricular structure in an LMS
  - Annual upskilling plans
- Relate to:
  - Entry checklists (e.g. `10-checklist-onboarding.md`)
  - Third-party contracting policies (e.g. `21-plano-formacao-terceiros.md`)
  - Metrics and indicators (e.g. `90-indicadores-metricas.md`)

---

## ✅ Good practices {#-boas-práticas}

- Review the topics by chapter and role annually
- Use the matrix as the basis for creating internal labs and workshops
- Validate learning with quizzes, clinics or realistic simulations
- Use it in training derived from real incidents

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                           | Relation                                     |
|-------------------------------------|---------------------------------------------|
| `02-trilho-formativo.md`            | Defines the application of the matrix by risk      |
| `03-programa-champions.md`          | Support for dissemination                      |
| `10-checklist-onboarding.md`        | Verification of the content learnt           |
| `20-modelo-inclusao-terceiros.md`   | Application adapted to external suppliers  |
| `90-indicadores-metricas.md`        | Measurement of training adoption and effectiveness    |


