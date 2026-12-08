---
id: checklist-onboarding
title: Technical Onboarding Checklist
description: Formal verification checklist for secure technical onboarding, with a record and validation per role.
tags: [onboarding, checklist, permissao, rastreabilidade, controlo]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/10-checklist-onboarding.md
  source_sha256: 639b4029c00c9c8fe3c548b9056c75142597d04286da308b1bfb495c1677362b
  source_commit: fe2447ea8fa84456ab35d12f124cbe42d55a1d0a
  target_sha256: 511bae7fd1d9ec33f629830314addcd6b8664c7918d0c102416ab3dd5c9f72e1
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [capacitacao, chapter_role, practitioner_manual, risk_level, sbdtoe_sbd, traceability, trilho_formativo, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 364cecfbfe03c21b661cbc8596712671f6e7cb1cda3fa4d0bead0127f4493aaa
  translated_at: 2026-12-08T12:48:05Z
  stamped_at: 2026-12-08T12:48:05Z
  reviewed_by: null
---


# Secure Technical Onboarding Checklist

This checklist makes it possible to verify whether the onboarding process of a member of staff (internal or external) meets the minimum requirements defined in **Chapter 13 - Training and Onboarding**, in a way that is **proportional to the risk and to the assigned role**, and with **formal traceability**.

> 📌 It may be used by Dev Leads, AppSec, Champions, HR or project managers to ensure that the person is fit to intervene technically in the system.

---

## 📋 Items to validate (per member of staff) {#-itens-a-validar-por-colaborador}

| Item                                                                                                 | Verified? |
|------------------------------------------------------------------------------------------------------|-------------|
| Assignment of the correct training track, based on the role and on the risk of the application                  | ☐           |
| Completion of the training track (videos, labs, synchronous sessions, guided reading)                   | ☐           |
| Knowledge validation (quiz, practical exercise or simulation) successfully carried out              | ☐           |
| Participation in or submission of a real or simulated PR with a security focus (e.g. guided review)   | ☐           |
| Access to the repository of good practices, templates, policies and tools confirmed               | ☐           |
| Technical access (Git, pipelines, environments) conditional on completion of the process                     | ☐           |
| Formal record of completion archived (SharePoint, LMS, Git, issue tracker or form)           | ☐           |
| Support contact identified (e.g. SPOC, Champion, Teams/Slack channel or reference document)       | ☐           |

---

## 🧭 Application notes {#-notas-de-aplicação}

- Applicable to **Dev, QA, DevOps, AppSec** profiles and to **third parties with access to systems or pipelines**
- Must be **carried out before any significant technical activity**
- May be formalised as:
  - A form in the onboarding system (HR)
  - An issue or task in the technical backlog
  - An automatic record in the LMS or in the permissions system (RBAC)
- A **periodic review of the track per role** is recommended, especially after updates to the SbD-ToE Manual

---

## 🔗 Cross-references {#-referências-cruzadas}

| Document                         | Role                                                   |
|-----------------------------------|-----------------------------------------------------------|
| [Training Track by Risk Level](/sbd-toe/sbd-manual/formacao-onboarding/addon/trilho-formativo) | Matrix of tracks by profile and risk |
| [Training Catalogue by Technical Profile](/sbd-toe/sbd-manual/formacao-onboarding/addon/catalogo-formativo) | List of content to teach per chapter and role |
| [SbD-ToE Training Manual by Chapter](/sbd-toe/sbd-manual/formacao-onboarding/addon/manual-formacao-capitulos) | Training modules suggested by chapter and role |
| [Training and Upskilling (chapter introduction)](/sbd-toe/sbd-manual/formacao-onboarding/intro) | Description of the onboarding objectives and flow |

---

> Access to critical systems must be conditional on the formal verification of this checklist.
