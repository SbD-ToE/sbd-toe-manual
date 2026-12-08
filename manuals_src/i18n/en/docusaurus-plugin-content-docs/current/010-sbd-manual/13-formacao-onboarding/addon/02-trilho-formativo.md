---
id: trilho-formativo
title: Training Track by Risk Level
description: Training path adapted to the risk level (L1–L3) and to the technical profile of each member of staff.
tags: [formacao, trilho, risco, perfis, onboarding]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/02-trilho-formativo.md
  source_sha256: 77ca0e5c973e717d7000e4c4ca36463829237e59ac8f69cae352fe8cf38f0d36
  source_commit: fe2447ea8fa84456ab35d12f124cbe42d55a1d0a
  target_sha256: ec65e743c1020e26013cca6fe157dd1067be87a14e93be72b3a3cdc157e4e67a
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, papel_suporte, provenance, risk_level, trilho_formativo, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: a8cd58b4d02b0f0b63744ce3a26b17df05de5d2fa9e3410e701d0f5671a5237f
  translated_at: 2026-12-08T12:47:59Z
  stamped_at: 2026-12-08T12:47:59Z
  reviewed_by: null
---


# Training Tracks by Role and Risk

## Objective {#-objetivo}

This page defines the minimum mandatory content of initial (onboarding) and continuous training, by functional profile and by application risk level, according to the classification in Chapter 01.

> 📌 This matrix makes it possible to configure coherent training tracks on platforms such as an LMS, internal portals, the technical backlog or permission pipelines.

---

## 🧬 What a Training Track is {#-o-que-é-um-trilho-formativo}

A training track is a set of mandatory or recommended content assigned to a member of staff or role, based on their technical role and on the risk of the application they take part in. These tracks make it possible to align knowledge with the specific security demands of the project.

---

## 📋 Base Matrix by Profile and Risk Level {#-matriz-base-por-perfil-e-nível-de-risco}

| Role / Risk | L1 (low)                                    | L2 (medium)                                                  | L3 (high)                                                          |
|----------------|-----------------------------------------------|-------------------------------------------------------------|------------------------------------------------------------------------|
| **Dev**        | Basic secure coding, dependencies            | Lightweight threat modelling, SCA, secure PR                        | Formal threat modelling, secure architecture, labs on vulnerable apps |
| **QA**         | Basic security testing                   | Acceptance criteria, lightweight fuzzing                        | Advanced fuzzing, validation of exceptions, SAST/DAST                    |
| **PO**         | Minimum requirements, secure backlog            | Risk classification, justified exceptions               | Formal acceptance process, review with AppSec                      |
| **DevOps**     | Secrets management, environment configuration | Secure integration in CI/CD, pipelines with scanners          | SLSA, provenance, continuous alerts, hardening                      |
| **AppSec**     | -                                             | Base tools, internal policies                        | Technical deepening, coaching for teams, advanced threat modelling |
| **Third parties**  | Organisation policy, support channels      | Minimum requirements, secure PR template                      | Customised training, conditional access, formal record             |

---

## 🛠️ How to apply {#️-como-aplicar}

- Instantiate the matrix in:
  - tracks in the learning management system (LMS);
  - onboarding checklists by role;
  - tasks in the technical backlog (e.g. `formacao:secure-coding`).
- Ensure:
  - Explicit assignment by project and role
  - Formal record of completion (LMS, ticket, signature)
  - Regular updates in the face of new risks or technologies

---

## ✅ Good practices {#-boas-práticas}

- Incorporate the training tracks into the organisation's annual training plan
- Review the content based on lessons learnt from incidents
- Adjust the tracks based on feedback from champions and technical teams
- Link the tracks to permission profiles or access to environments

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                         | Relevance                                       |
|-----------------------------------|--------------------------------------------------|
| `01-catalogo-formativo.md`        | Defines the training topics by chapter       |
| `10-checklist-onboarding.md`      | Uses this matrix as the basis for verification       |
| `03-programa-champions.md`        | Champions help to maintain and adjust the tracks   |
| `90-indicadores-metricas.md`      | Measures coverage of and adherence to the tracks            |


