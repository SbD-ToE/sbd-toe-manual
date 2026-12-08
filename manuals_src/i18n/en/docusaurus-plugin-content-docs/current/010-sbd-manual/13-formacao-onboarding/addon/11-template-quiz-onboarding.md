---
id: quiz-onboarding
title: Quiz Template for Onboarding Validation
description: Example of a technical quiz used for knowledge validation in the onboarding process.
tags: [onboarding, quiz, validacao, conhecimento, rastreabilidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/11-template-quiz-onboarding.md
  source_sha256: 1a2f63aaf2ccfdddbe436e596d261d57ea864b78cccf85bb3e38124008da6a1b
  source_commit: fe2447ea8fa84456ab35d12f124cbe42d55a1d0a
  target_sha256: 6418aa18b920ee30137bf146e5900a9337d57fd9926f81e228b8fc39fccbc2f7
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, framework_source_corpus, practitioner_manual, risk_level, sbdtoe_sbd, trilho_formativo, validation_evaluation]
  glossary_sha256: 566215ac02ab72f9cadb7dbc95d021a3b6c0511d03e5e5a7803726c8bbb81eaf
  translated_at: 2026-12-08T12:48:07Z
  stamped_at: 2026-12-08T12:48:07Z
  reviewed_by: null
---


# Quiz Template - Technical Onboarding

This document presents a reusable example of a **technical quiz** for knowledge validation in the context of **initial training** (onboarding) in security.  
It may be adapted by profile, risk level or chapter of the SbD-ToE Manual, and is especially useful in **training tracks for developers**.

---

## 🎯 Objective {#-objetivo}

- Objective validation of the assimilation of essential security content
- Provision of an auditable record of the completion of technical onboarding
- Reinforcement of key concepts through realistic examples

---

## 📦 Context of use {#-contexto-de-uso}

| Situation                         | Recommended application                                 |
|----------------------------------|--------------------------------------------------------|
| Onboarding of a new Dev           | Use after completion of the initial training track        |
| Change of stack or project      | Validation of the knowledge specific to the new context     |
| Reinforcement of continuous training     | Integrate as an annual revalidation (e.g. access review)|
| Checkpoint for technical access   | Associate with the unlocking of permissions (e.g. Git, CI/CD) |

> It may be used in an LMS, a Google Form, a GitHub Issue with markdown, or integrated into the onboarding flow via pipelines/scripts.

---

## 🧪 Example quiz: Dev on an L2 application {#-exemplo-de-quiz-dev-em-aplicação-l2}

1. **Which of these practices is mandatory when merging a PR?**  
   - a) Resolve all conflicts automatically  
   - b) Validate the security requirements applicable to the application  
   - c) Run only `npm install`  
   - d) Ignore unused dependencies  
   ✅ **Correct answer:** b)

2. **What is the risk of leaving a secret in the source code?**  
   - a) None, if it is a temporary token  
   - b) It may lead to unauthorised access and compromise the environment  
   - c) It only makes the build slower  
   - d) It is acceptable if it is on a private branch  
   ✅ **Correct answer:** b)

3. **Which of these tools is used to check for insecure dependencies?**  
   - a) ESLint  
   - b) Git  
   - c) SCA (e.g. Xygeni, OWASP Dependency-Check)  
   - d) Jenkins  
   ✅ **Correct answer:** c)

---

## 📌 Good practices for use {#-boas-práticas-de-utilização}

- Adapt the questions to the content actually taught in the track
- Include immediate feedback with an explanation of the answers
- Ensure a record of completion (minimum score, evidence of submission)
- Reuse questions in clinics, internal quizzes or training games

---

## 🔗 Useful links {#-ligações-úteis}

| Document                     | Relevance                                      |
|-------------------------------|-------------------------------------------------|
| [Technical Onboarding Checklist](/sbd-toe/sbd-manual/formacao-onboarding/addon/checklist-onboarding) | Checklist in which this quiz may be referenced |
| [Training Track by Risk Level](/sbd-toe/sbd-manual/formacao-onboarding/addon/trilho-formativo) | Indicates when and for whom to apply the quiz |
| [Training Catalogue by Technical Profile](/sbd-toe/sbd-manual/formacao-onboarding/addon/catalogo-formativo) | Lists the topics that must be covered |

---

> This template may be duplicated and adapted by chapter, role or criticality.
