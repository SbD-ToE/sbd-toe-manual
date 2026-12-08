---
id: recomendacoes-avancadas
title: Advanced Recommendations - Training and Secure Onboarding
description: Recommendations for organisations with greater maturity in continuous training, automation and behavioural security.
tags: [formacao, maturidade, lms, cicd, feedback, gamificacao, terceiros]
sidebar_position: 30
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/recomendacoes-avancadas.md
  source_sha256: 0798e9fd72e31cf44395c39bbad1b18b1e55eb3ddc004c141acc70b1d2561fa1
  source_commit: 49cc00e9ef1910f2a097a789898bb96ec7b30f99
  target_sha256: bc06caacc494c9c6b3e8c46d5b3984872faa5f3456eabd6b5a696e1cc0934e5d
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, lifecycle_phase, maturity, mcp_reading_programa, papel_suporte, practitioner_manual, programme_line, sbdtoe_sbd, trilho_formativo, validation_evaluation]
  glossary_sha256: 7d162a779fa7a1c2e7faafd987bc88fe4bee57d47c4dcd5566dae940e9d8abf8
  translated_at: 2026-12-08T12:48:16Z
  stamped_at: 2026-12-08T12:48:16Z
  reviewed_by: null
---


# Advanced Recommendations - Training and Secure Onboarding

This document presents advanced recommendations that complement the minimum practices of Chapter 13. They apply to organisations with greater security maturity and a consolidated DevSecOps culture that seek to scale, automate and continuously improve technical security training.

> 🔍 These practices support the highest levels of the training practices of OWASP SAMM v2 (Education & Guidance) and OWASP DSOMM (Culture and Organisation › Education and Guidance), and the PO.2 practice of NIST SSDF, which has no levels.

---

## 🚀 Recommendations for organisations with greater maturity {#-recomendações-para-organizações-com-maior-maturidade}

### 🧠 1. Integration with an LMS platform {#-1-integração-com-plataforma-lms}

- Automate **personalised training tracks** per technical profile (Dev, QA, DevOps, AppSec).
- Integrate quizzes, videos, practical tests and automated recording per chapter (e.g. Ch. 05 - SBOM).
- Generate **real-time dashboards per team, project or functional domain**.
- Version the content per SbD-ToE chapter and associate completion metrics.

### 🤖 2. Automatic validation via CI/CD {#-2-validação-automática-via-cicd}

- Automatically validate that **training and validation have been completed** before authorising:
  - Access to repositories
  - Execution of pipelines
  - Submission of PRs
- Block critical operations if the user's status is "not enabled".
- Integrate with identity sources (e.g. GitHub, GitLab, Azure AD) to reflect onboarding status.

### 🔄 3. Continuous and adaptive feedback {#-3-feedback-contínuo-e-adaptativo}

- Use **adaptive quizzes with reinforcement in weak areas**, based on profile and history.
- Correlate **real errors in PRs or incidents** with automatic reinforcement (e.g. microlearning).
- Apply **spaced repetition** techniques, effectiveness metrics and optional gamification.

### 🔐 4. Assisted technical onboarding {#-4-onboarding-técnico-assistido}

- Create **secure sandbox environments** to validate knowledge (e.g. PR review, fault detection).
- Include **real cases and internal lessons learned** in the training paths.
- Monitor time, performance and drop-off points during onboarding.

### 🌍 5. Extension to suppliers and partners {#-5-expansão-para-fornecedores-e-parceiros}

- Make **public or NDA-covered training tracks** available to strategic partners.
- Require **training compliance** with completion metrics before technical permissions.
- Integrate training requirements into **supplier qualification** processes.

---

## 🧭 Integration with maturity frameworks {#-integração-com-frameworks-de-maturidade}

### 📘 OWASP DSOMM - `Culture and Organization › Education and Guidance` {#-owasp-dsomm---training--awareness}

The table summarises some activities at each level of the sub-dimension, as named in the DSOMM data model. The model goes up to level 5.

| Level | DSOMM activities (examples) | Relationship with this chapter |
|-------|---------------------------------|---------------------------|
| 1 | *Ad-Hoc Security trainings for software developers*; *Security consulting on request* | Secure onboarding and AppSec support |
| 2 | *Regular security training for all*; *Each team has a security champion* | Continuous training and the Security Champions programme |
| 3 | *Office Hours*; *Security Coaching*; *Simple mob hacking* | Code clinics and practical sessions per team |
| 4 | *Aligning security in teams*; *Conduction of collaborative team security checks*; *Conduction of war games*; *Regular security training for externals* | Third-party training and collaborative exercises recommended in this document |


### 📘 SAMM v2 - `Education & Guidance` (Governance) {#-samm-v21---education--guidance}

- **Level 2, stream A:** technology- and role-specific guidance. This chapter's tracks by profile correspond to this level.
- **Level 3:** standardised internal guidance on the organisation's secure development standards (stream A) and a secure software community (stream B). The content by chapter and the Security Champions programme support this level.

### 📘 NIST SSDF v1.1 - `PO.2` {#-nist-ssdf-v11---po4}

- **PO.2.2**: Calls for role-based training for everyone with responsibilities in secure development, with periodic review of proficiency and training, and updates when needed. This document's tracks by profile, dashboards and KPIs are ways of meeting it.

---

## 🧩 Progressive adoption {#-adoção-progressiva}

| Maturity Level | Applicable recommendations                                                             |
|---------------------|----------------------------------------------------------------------------------------|
| Initial             | Manual training, minimum validation, checklists in onboarding                          |
| Intermediate          | Defined tracks, centralised quizzes, basic indicators                         |
| High             | LMS integration, continuous feedback, validation via CI/CD, assisted onboarding, extension to third parties |

---

## ✅ Conclusion {#-conclusão}

With these practices, training is linked to the lifecycle and to technical permissions, and its effectiveness is measured and adjusted on the basis of evidence and of each person's feedback.
