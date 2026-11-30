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
  source_sha256: a2628d57d3222783ba38e552de860dd818707694546ffdbd0edb009212edb143
  source_commit: c8eb2af92a38c80d255df0e3060a18c2485944e2
  target_sha256: d6b490aafc1c0d73c2ac882922dd8c3eeb1f507d43d9250df58e0a9c2fa6887e
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [capacitacao, chapter_role, role_rh_peopleops, role_tech_lead, sbdtoe_sbd, slug_threat_modeling, transversal, v1_entity_tmr_peer_review, validation_evaluation]
  glossary_sha256: 86f198ca6982fe8cb7b34c0903f8f7b5c68e4ca831b86e13d4a6b31cf6f45a4b
  translated_at: 2026-11-27T22:27:53Z
  stamped_at: 2026-11-27T22:27:53Z
  reviewed_by: null
---

# Security Champion

## Overview {#visão-geral}

Security Champions are **local catalysts for security**.  
They do not replace AppSec, but bring security **closer to the team's daily work**, ensuring that good practices are followed and security stories are not ignored.

### Key Responsibilities {#responsabilidades-principais}
- Act as catalysts for good practices in each team
- Reinforce adoption of the prescriptions close to daily work
- Ensure that security is not ignored in sprint planning
- Mentor and evangelise the team

### Organisational Context {#contexto-organizacional}
Facilitate the creation of a **security culture** - an element provided for in both **NIS2** and **DORA**, which call for demonstration of training and awareness.

## Regulatory Framework {#enquadramento-regulatório}

Support the creation of the security culture required by:
- **NIS2** and **DORA**: Awareness and continuous technical upskilling

---

## Activities by Chapter {#atividades-por-capítulo}

### Cross-cutting - All Chapters {#transversal---todos-os-capítulos}
Help **Developers and QA** day to day, ensure that **security checklists** are followed, and make sure that **security stories** (requirements, threat modelling, fixes) are not ignored in the backlog.

### Ch. 13 - Training and Onboarding {#cap-13---formação-e-onboarding}
**Mentor and evangelise** the team in security practices. Lead threat modelling sessions per feature, epic or refactor.

**User Stories:**
- [US-07: Threat Modeling Peer-led and Rotating](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-07---threat-modeling-peer-led-e-rotativo) - The Security Champion leads the threat analysis (referenced as Developer in the lifecycle)

### Ch. 14 - Governance and Contracting {#cap-14---governança-e-contratação}
Be the **designated security owner** for critical applications. Run the structured contractor preparation process, run secure offboarding, review access periodically (half-yearly at L1, quarterly at L2/L3), collect post-project feedback.

**User Stories:**
- [US-09: Formal designation of security owners per application](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-09---designação-formal-de-owners-de-segurança-por-aplicação) - Clear accountability (with Executive Management)
- [US-15: Technical Preparation and Validation of Contractors Before Access](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso) - Ensure preparation before access (with HR / People Operations)
- [US-17: Secure Offboarding of Contractors and Supplier Termination](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-17---offboarding-seguro-de-contractors-e-rescisão-de-fornecedores) - Revoke access completely (with HR / People Operations / DevOps / SRE)
- [US-19: Periodic Access Review: Contractors, Internal Identities and Privileged Accounts (Least Privilege)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-19---revisão-trimestral-de-acesso-de-contractors-least-privilege) - Maintain least privilege (with Tech Lead)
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
