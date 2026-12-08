---
id: manual-formacao-capitulos
title: SbD-ToE Training Manual by Chapter
description: Technical guide to continuous training with a direct link to each chapter of the manual.
tags: [formacao, manual, por capitulo, sbdtoe, referencia cruzada]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/06-manual-formação-por-capitulo.md
  source_sha256: 3076ff22861de5a02ef2738621deda0b5a2bbb6f8e0ada484e4e69aaee9eeb25
  source_commit: fe2447ea8fa84456ab35d12f124cbe42d55a1d0a
  target_sha256: 38f33bc4eda3727f1664c2e0f20509ea9236836582b38e92ce74dc7203f37c7c
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, mapping, maturity, practitioner_manual, risk_level, sbdtoe_sbd, traceability, trilho_formativo, validation_evaluation]
  glossary_sha256: bf4c48591608eff3589229e47913654a7df6688238b8fdc48ef7ed77805984be
  translated_at: 2026-12-08T12:48:03Z
  stamped_at: 2026-12-08T12:48:03Z
  reviewed_by: null
---


# SbD-ToE Training Manual by Chapter

## Objective {#-objetivo}

This page organises the training content suggested by the Manual by technical functional profile, as a basis for practical tracks by role, for structured technical onboarding and for knowledge retention and rotation plans.

> 📌 In line with Chapter 01 - Application Criticality Classification, proportional application by risk level should modulate the depth of the content.

---

## 🧬 Suggested content by role {#-conteúdos-sugeridos-por-função}

### 👤 Dev (developers) {#-dev-desenvolvedores}

| Topic                                    | Recommended format                   |
|-------------------------------------------|----------------------------------------|
| Secure coding                             | Labs with real flaws (e.g. Juice Shop) |
| Secure Pull Requests                     | Templates + fortnightly Code Clinics    |
| Threat Modelling per feature               | Peer-led sessions                       |
| Dependency management                    | Labs with lockfiles, SCA, SBOM          |
| Pipelines with scanners                    | Integration workshop                  |
| Token control                        | Abuse simulation + scope review  |
| Secure use of Docker images              | Practical hardening                      |

---

### 👤 QA (Testers / Quality Assurance) {#-qa-testers--quality-assurance}

| Topic                                    | Recommended format                   |
|-------------------------------------------|----------------------------------------|
| Acceptance criteria that include security      | Cross-review + real examples       |
| Security testing (SAST, DAST, fuzzing) | Guided labs + simulation             |
| Participation in Threat Modelling           | Sessions per epic                      |
| Validation of requirements                   | Checklist + functional labs            |
| Analysis of alerts and false positives     | War Room + detection tuning           |
| Review of bugs with a security cause    | Internal case study                 |

---

### 👤 PO (Product Owners) {#-po-product-owners}

| Topic                                    | Recommended format                   |
|-------------------------------------------|----------------------------------------|
| Risk classification                    | Workshop + guided exercise            |
| Prioritisation of security requirements    | Practical session + historical examples   |
| Management of justified exceptions           | Rotating review + impact analysis  |
| Legal implications (NIS2, DORA)           | Executive training                     |
| Storytelling of real failures              | Internal repository + sharing in the retro|

---

### 👤 DevOps / Platform Engineering {#-devops--engenharia-de-plataforma}

| Topic                                    | Recommended format                   |
|-------------------------------------------|----------------------------------------|
| Security in CI/CD pipelines             | Workshop on stages with scanners         |
| Secrets management                        | Lab with Vault and scopes                |
| Image hardening                      | PR review + analysis with Trivy          |
| IaC scanners and validation               | Hands-on with Checkov/TFSec             |
| Deploy with rollback and feature flags       | Rollout simulation                   |
| Alerts and tuning                          | War Room + operational dashboards     |

---

### 👤 AppSec (Application Security) {#-appsec-segurança-aplicacional}

| Topic                                    | Recommended format                   |
|-------------------------------------------|----------------------------------------|
| Facilitation of Threat Modelling            | Training + real sessions               |
| Creation of training tracks             | Alignment with Ch. 13 and Ch. 1       |
| Analysis of dependencies and vulnerabilities| Practical cases with SBOM + SCA          |
| PR review + pairing                  | Regular sessions with the teams          |
| Running CTFs, quizzes, war rooms      | Plan of rotating activities          |
| Metrics governance                    | Dashboard + follow-up                  |

---

### 👤 Management (Team Leads, Executives, Organisational Security) {#-gestão-team-leads-executivos-segurança-organizacional}

| Topic                                    | Recommended format                   |
|-------------------------------------------|----------------------------------------|
| Training governance and traceability  | Reports + track audits      |
| Contractual requirements (third parties)        | Legal sessions + standard clauses   |
| Maturity metrics                    | Analysis of security/training KPIs  |
| Promotion of Champions                     | Internal visibility plan          |
| Participation in post-mortems              | Corrective actions with cultural reinforcement  |

---

## ✅ Good practices {#-boas-práticas}

- Define **tracks by profile + risk (L1–L3)** based on this mapping
- Include actions in the **backlog, LMS or onboarding plans**
- Measure **retention and effectiveness** with quizzes, labs, shadowing or real PRs
- Involve **Champions** in the curation and facilitation of continuous training

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                          | Direct relation                        |
|------------------------------------|----------------------------------------|
| `02-trilho-formativo.md`           | Formal matrix by profile and risk       |
| `01-catalogo-formativo.md`         | Mapping by chapter and format      |
| `03-programa-champions.md`         | Multipliers in dissemination        |
| `90-indicadores-metricas.md`       | KPIs by profile and by content         |
