---
id: exemplo-manual-dev-pr
title: Example Training Manual - Secure Pull Request
description: Concrete example of a training manual for developers on secure practices in PRs.
tags: [exemplo, formacao, pull request, dev, aplicacao]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/07-exemplo1-manual-formacao-dev-pr-seguro.md
  source_sha256: 0102912e9497d6024fce2b91c4140b07ec7932485d1001a9ca4e1740e102cda6
  source_commit: fe2447ea8fa84456ab35d12f124cbe42d55a1d0a
  target_sha256: 6ac9e1e277b7a4db4bf26c9e803f07c915bddf49989cc917dc240acfae8e3c8f
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, practitioner_manual, sbdtoe_sbd, trilho_formativo, validation_evaluation]
  glossary_sha256: 4fdb16bcac4728c14d79e867675c4bddc214fbd5f0b86e1e32670413cf68ab1b
  translated_at: 2026-12-08T12:48:04Z
  stamped_at: 2026-12-08T12:48:04Z
  reviewed_by: null
---


# Training Module - Secure Pull Request
This example assumes a development environment strongly supported by automated tools, while keeping final responsibility for decisions and practices with the teams involved.

## 🎯 Objective {#-objetivo}

To equip developers to:

- Write Pull Requests with minimum security criteria applied
- Identify bad practices in code submitted by colleagues
- Justify security decisions directly in the PR

---

## 📋 Prerequisites {#-pré-requisitos}

- Basic experience with Git and the Pull Request flow
- Previous participation in at least 1 active sprint
- Knowledge of the internal code standards (naming, logging, validations)

---

## 🧪 Session format {#-formato-da-sessão}

| Block              | Duration | Objective                                                                 |
|-------------------|---------|--------------------------------------------------------------------------|
| Introduction         | 5 min   | Frame the importance of the secure PR for the development cycle    |
| Positive example   | 10 min  | Review a real or simulated PR with good practices                          |
| Example with flaws | 15 min  | Identify bad practices, omissions and validation failures                 |
| Guided review     | 10 min  | Apply the checklist and write improvement comments                      |
| Quiz or validation  | 10 min  | 5 questions or a quick consolidation challenge                            |

> 💡 The session may be synchronous (training, group peer review) or asynchronous (exercise done at one's own pace with later review).

---

## 📦 Required materials {#-materiais-necessários}

- Two real or simulated PRs (one exemplary, one with flaws)
- Internal secure review guide (e.g. `checklist-pr-seguro.md`)
- Quiz platform (Kahoot, LMS, Markdown with manual validation)
- Internal channel for sharing and discussion (e.g. Confluence, GitHub Discussions)

---

## ✅ Completion criteria {#-critérios-de-conclusão}

- Active participation in the session or delivery of the exercise
- Passing the quiz (minimum 80%)
- Submission of a real PR with explicit security justifications (e.g. input validation, logging, permission control)

---

## 🔗 Cross-references in the SbD-ToE {#-referências-cruzadas-no-sbd-toe}

| Chapter                    | Relevance                                   |
|-----------------------------|----------------------------------------------|
| Chapter 6 - Secure Development | Direct application of requirements EX-REQ-114, EX-REQ-115 and EX-REQ-118 |
| Chapter 2 - Security Requirements | Integration with user stories that carry security criteria     |
| Chapter 13 - Training and Onboarding | May be part of the training track for the Developer profile         |

*Illustrative identifiers (`EX-…`); they do not correspond to the Ch. 02 Requirements Catalogue.*

---

## 🧭 Operational recommendations {#-recomendações-operacionais}

- Repeat this session fortnightly with new examples
- Share the “PR of the week” internally as an educational model
- Create a repository of exemplary PRs (good and bad) for consultation and discussion
- Link the module to permissions: e.g. devs may only approve after completing this module
