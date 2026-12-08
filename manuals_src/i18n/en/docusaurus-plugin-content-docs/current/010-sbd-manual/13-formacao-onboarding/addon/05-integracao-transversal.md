---
id: integracao-transversal
title: Integration of Training with the Technical Chapters
description: Strategies for linking continuous training to the other chapters of the SbD-ToE.
tags: [formacao, integracao, capitulos, cultura, aprendizagem continua]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/05-integracao-transversal.md
  source_sha256: d46bcda1ea75ea396babe1e9b7d83f2684a0ada0af0e78613be5ce91c0e2644e
  source_commit: fe2447ea8fa84456ab35d12f124cbe42d55a1d0a
  target_sha256: e54e8d882c41dcec329d82bf733668d9a7724864637f071ff73fd38f70ea058e
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, lifecycle_phase, mapping, mcp_reading_programa, practitioner_manual, programme_line, sbdtoe_sbd, transversal, validation_evaluation]
  glossary_sha256: 09dd150ddbc4b8dee037d56916ae72150fcace20a5d16fc01f06226b9fa090bf
  translated_at: 2026-12-08T12:48:02Z
  stamped_at: 2026-12-08T12:48:02Z
  reviewed_by: null
---


# Cross-cutting Integration with the Technical Chapters

## Objective {#-objetivo}

This page describes how to integrate continuous, applied training into the practical activities of each technical chapter of the Manual, so that learning happens within the rituals, decisions and processes of the development cycle rather than alongside them. Training lasts when it is active, rotating, practical and visible.

> Integrating training into the other domains of the SbD-ToE serves to enable people to use automated mechanisms correctly; the responsibility remains theirs.

---

## 🧬 Principles of cross-cutting learning {#-princípios-da-aprendizagem-transversal}

- Every security practice must be teachable and replicable.
- Knowledge must circulate through the rotation of roles and of leadership.
- Learning must be linked to real rituals (e.g. sprint, release, incident).
- Retention must be measured by practical application.

---

## 📘 Examples of integration by chapter {#-exemplos-de-integração-por-capítulo}

### 1. Application Criticality Classification {#1-gestão-de-risco}

- Periodic workshops with the teams on classification and impact
- Sharing sessions between teams on risk decisions (e.g. exceptions, rationale)
- Practical training with risk mapping exercises per application

---

### 2. Security Requirements {#2-requisitos-de-segurança}

- Labs with examples of badly written user stories
- Monthly cross-review of requirements between teams
- Practical session: write and review 3 real requirements

---

### 3. Threat Modelling {#3-threat-modeling}

- Rotation of session leadership among devs, QA and Champions
- Practical sessions based on real features
- Review of old models after bugs or incidents

---

### 4. Secure Architecture {#4-arquitetura-segura}

- Collective review of architecture decisions (monthly or per epic)
- Comparative workshops between approaches (e.g. API vs events)
- Repository of "before/after" architectures with annotations

---

### 5. Dependency Control {#5-controlo-de-dependências}

- Labs with real scenarios of vulnerable dependencies
- PR Clinics focused on SBOM, SCA, lockfiles and pinning
- Rotation of responsibility for triage and update decisions

---

### 6. Secure Development {#6-desenvolvimento-seguro}

- Public and educational PR reviews
- Peer sessions on recurring anti-patterns
- Use of historical PRs as the basis for training and discussion

---

### 7. Secure CI/CD {#7-cicd-seguro}

- Simulations of a compromised pipeline
- Rotation of ownership of critical stages (e.g. secrets, deploy)
- Workshops to build stages with security validators

---

### 8. Secure IaC {#8-iac-seguro}

- Labs with real Terraform code and tools such as Checkov or TFSec
- Collaborative refactors of insecure IaC
- Rotation in the review of infrastructure changes

---

### 9. Containers and Images {#9-containers-e-imagens}

- Hardening workshops on real Dockerfiles
- Rotating vulnerability analysis with tools such as Trivy
- Practical demonstrations of security improvements on real images

---

### 10. Security Testing {#10-testes-de-segurança}

- Gamified activities with fuzzing and API exploration
- Collective review of SAST/DAST coverage
- Rotating participation in scanner tuning

---

### 11. Secure Deployment {#11-deploy-seguro}

- Rollout simulations with induced failures (e.g. wrong feature flag)
- Shadowing between teams during critical deploys
- Workshops on validation of configurations in production

---

### 12. Monitoring and Operations {#12-monitorização}

- Analysis of real alerts and false positives
- Mini war rooms with detections via logs or dashboards
- Rotating analyses and sharing of lessons learnt

---

### 13. Training and Onboarding {#13-formação-e-onboarding}

- Recurring use of PR Clinics, CTFs, shadowing between peers
- Champions as facilitators of practical integration
- Co-learning in sprint planning or technical onboarding

---

### 14. Governance and Contracting {#14-governança-e-contratação}

- Training sessions for contractors and suppliers
- Review of contractual clauses based on past incidents
- Case studies of contractual failures as part of internal training

---

## ✅ Good practices {#-boas-práticas}

- Plan one learning action per sprint or release
- Promote rotation and co-leadership between roles
- Use lightweight and reusable materials (e.g. 1 slide, draw.io file, annotated PR)
- Link training to real events (bugs, incidents, releases)
- Record the actions in the backlog or in an internal repository

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                         | Relevance                                         |
|-----------------------------------|----------------------------------------------------|
| [Training Catalogue by Technical Profile](/sbd-toe/sbd-manual/formacao-onboarding/addon/catalogo-formativo) | Basis of the content by chapter and role |
| [Training Techniques Adapted to Technical Reality](/sbd-toe/sbd-manual/formacao-onboarding/addon/tecnicas-formativas) | Practical techniques for cross-cutting application |
| [Security Champions Programme](/sbd-toe/sbd-manual/formacao-onboarding/addon/programa-champions) | Champions as local facilitators |
| [Application in the lifecycle](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle) | Practical application in the development lifecycle |
| [Security Training Indicators and Metrics](/sbd-toe/sbd-manual/formacao-onboarding/addon/indicadores-metricas) | Measurement of the effectiveness of integrated training actions |


