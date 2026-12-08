---
id: security-champion
title: Security Champion
sidebar_label: 🏅 Security Champion
description: Responsibilities of the Security Champion in SbD-ToE
tags: [security-champion, seguranca, advocacy, responsabilidades]
sidebar_position: 12
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/security-champion.md
  source_sha256: 1ae9a6cb2d4d5616a00fbaf25d2f6466be4a13b95ab4bbd85e256325484820b6
  source_commit: dbaccf6fe3efa1e60f5b249fa18bee06847c4eb5
  target_sha256: e94963f941e841948ce21f5a00e3f61538491b2d2b3b947677ea32df008fd87c
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [capacitacao, chapter_role, role_rh_peopleops, role_tech_lead, sbdtoe_sbd, slug_threat_modeling, transversal, v1_entity_tmr_peer_review, validation_evaluation]
  glossary_sha256: 86f198ca6982fe8cb7b34c0903f8f7b5c68e4ca831b86e13d4a6b31cf6f45a4b
  translated_at: 2026-12-08T12:44:38Z
  stamped_at: 2026-12-08T12:44:38Z
  reviewed_by: null
---

# Security Champion

## Overview {#visão-geral}

Security Champions bring security into the team's daily work. They work with AppSec, without replacing it, and ensure that good practices are followed and that security stories are not forgotten.

### Key Responsibilities {#responsabilidades-principais}
- Promote good practices in each team
- Reinforce adoption of the prescriptions close to daily work
- Ensure that security is not ignored in sprint planning
- Mentor and evangelise the team

### Organisational Context {#contexto-organizacional}
Facilitate the creation of a security culture - an element provided for in both NIS2 and DORA, which call for demonstration of training and awareness.

## Regulatory Framework {#enquadramento-regulatório}

Support the creation of the security culture required by:
- **NIS2** and **DORA**: Awareness and continuous technical upskilling

---

## Activities by Chapter {#atividades-por-capítulo}

### Cross-cutting - All Chapters {#transversal---todos-os-capítulos}
Help Developers and QA day to day, ensure that security checklists are followed, and make sure that security stories (requirements, threat modelling, fixes) are not ignored in the backlog.

### Ch. 13 - Training and Onboarding {#cap-13---formação-e-onboarding}
**Mentor and evangelise** the team in security practices. Lead threat modelling sessions per feature, epic or refactor.

**User Stories:**
- [US-07: Threat Modeling Peer-led and Rotating](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-07---threat-modeling-peer-led-e-rotativo) - The Security Champion leads the threat analysis (referenced as Developer in the lifecycle)

### Ch. 14 - Governance and Contracting {#cap-14---governança-e-contratação}
Be the designated security owner for critical applications. Run the structured contractor preparation process, run secure offboarding, review access periodically (half-yearly at L1, quarterly at L2/L3), collect post-project feedback.

**User Stories:**
- [US-09: Formal designation of security owners per application](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-09---designação-formal-de-owners-de-segurança-por-aplicação) - Clear accountability (with Executive Management)
- [US-15: Technical Preparation and Validation of Contractors Before Access](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso) - Ensure preparation before access (with HR / People Operations)
- [US-17: Secure Offboarding of Contractors and Supplier Termination](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-17---offboarding-seguro-de-contractors-e-rescisão-de-fornecedores) - Revoke access completely (with HR / People Operations / DevOps / SRE)
- [US-19: Periodic Access Review: Contractors, Internal Identities and Privileged Accounts (Least Privilege)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-19) - Maintain least privilege (with Tech Lead)
- [US-20: Post-Project Feedback and Contractor Rating](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-20---feedback-pós-projeto-e-rating-de-contractors) - Inform re-hiring (with Tech Lead)

---

## Chapter References {#referências-aos-capítulos}

For full context and framing:

- [Ch. 01 - Application Classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Ch. 02 - Security Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Ch. 03 - Threat Modelling](/sbd-toe/sbd-manual/threat-modeling/intro)
- [Ch. 06 - Secure Development](/sbd-toe/sbd-manual/desenvolvimento-seguro/intro)
- [Ch. 10 - Security Testing](/sbd-toe/sbd-manual/testes-seguranca/intro)
- [Ch. 13 - Training and Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Ch. 14 - Governance and Contracting](/sbd-toe/sbd-manual/governanca-contratacao/intro)
