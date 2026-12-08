---
id: programa-champions
title: Security Champions Programme
description: Structure and responsibilities of the Security Champions programme for strengthening the applied security culture.
tags: [champions, cultura, formacao, responsabilidade, apoio]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/03-programa-champions.md
  source_sha256: d4ac12bd3707a29bf7d285ae56a57d1ca88291ca763519b00a64ee99b8e344ae
  source_commit: fe2447ea8fa84456ab35d12f124cbe42d55a1d0a
  target_sha256: 715e472b2be8794496e16b10cd0b6642461de70a235898cdaeb29be099b86d2b
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, maturity, mcp_reading_programa, papel_suporte, practitioner_manual, programme_line, role_tech_lead, trilho_formativo, verificacao_check, verification_taxonomy]
  glossary_sha256: 46f4553c141ffff5d743ccc01312c2041aefd859cc233fee94b0f0e246d66517
  translated_at: 2026-12-08T12:48:00Z
  stamped_at: 2026-12-08T12:48:00Z
  reviewed_by: null
---


# Security Champions Programme

## Objective {#-objetivo}

The Security Champions programme gives each technical team a person who promotes secure practices day to day, keeps security knowledge up to date and serves as a two-way channel between AppSec and development, so that the standards actually reach the teams' work.

---

## 🧬 What a Security Champion is {#-o-que-é-um-champion-de-segurança}

A Security Champion is a technical member of the team who spreads security locally, with allocated time and leadership support. They are the team's practical reference for security decisions and link the programme's principles to the real context of the project.

The role is human: the champion interprets, applies and spreads security practices, and automated mechanisms do not replace them, even in highly automated contexts.

---

## 👤 Profile of a Champion {#-perfil-de-um-champion}

| Criterion               | Description                                                                 |
|------------------------|---------------------------------------------------------------------------|
| Technical background     | Solid knowledge of the team's stack                                    |
| Interest in security| Genuine motivation (curiosity, previous experience, proactivity)       |
| Available time       | Formally reserved time; indicative value, the Manual's choice: 10–15% of the time (e.g. ½ day per week) |
| Recognition         | Visibly appointed, with impact recognised and validated within the team        |

---

## 🛠️ How to apply {#️-como-aplicar}

### 🏗 Programme Structure {#-estrutura-do-programa}

| Component                  | Description                                                                 |
|----------------------------|----------------------------------------------------------------------------|
| 📋 Appointment                 | Voluntary or supported by the Tech Lead / PO                                  |
| 🎓 Initial training         | Track of 3 to 5 modules: threat modelling, dependencies, secure PR, etc.   |
| 🤝 Champions community  | Active internal channel, monthly meetings, sharing of practices               |
| 📊 Impact metrics      | No. of sessions held, bugs detected, feedback received                   |
| 📎 Institutional visibility | Internal page, badges, appointment in the technical rituals                     |

---

### 📋 Suggested backlog card {#-cartão-de-backlog-sugerido}

**Title:** `[SEC] Nomear Champion para equipa "App XYZ"`

**Description:**  

Select and train a technical member of the team to act as Security Champion.  
This person will support reviews, onboarding, threat modelling and the dissemination of practices.

**Acceptance criteria:**
- Appointment validated by the Tech Lead or PO
- Training track completed (LMS or verification by AppSec)
- Participation confirmed in the Champions community

---

## 🔄 Typical activities {#-atividades-típicas}

| Type of action              | Example                                                                 |
|---------------------------|-------------------------------------------------------------------------|
| 1:1 or shadow session     | Support a new dev in creating a secure PR                                 |
| Assisted threat modelling | Run a session for a new feature or refactor                          |
| Sharing in the community    | Publicise a PR with good security practices applied                   |
| Informal workshop         | Mini-session: “Secrets in .npmrc: how and why to avoid them”             |

---

## ✅ Good practices {#-boas-práticas}

- Guarantee explicit support from technical leadership (time and visibility)
- Promote active, not passive, communities of practice
- Use the champions as a maturity radar per team
- Link the training tracks to the champion role

---

## 📈 Success indicators {#-indicadores-de-sucesso}

- ≥ 1 active Champion per product team or critical application
- Visible participation in the technical rituals (e.g. planning, retro)
- Monthly actions recorded (e.g. sessions, PRs, training)
- Positive feedback from the team on practical usefulness
- Reduction in recurring security errors after onboarding

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                         | Relevance                                     |
|-----------------------------------|------------------------------------------------|
| `01-catalogo-formativo.md`        | Defines tracks and content for champions      |
| `02-trilho-formativo.md`          | Applies the matrix proportionally              |
| `10-checklist-onboarding.md`      | Champions help to guarantee secure onboarding  |
| `90-indicadores-metricas.md`      | Champions influence training metrics     |

---

> Security Champions must be supported with time, resources and institutional recognition.
