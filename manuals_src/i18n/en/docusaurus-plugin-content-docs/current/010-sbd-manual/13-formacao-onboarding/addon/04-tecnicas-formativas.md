---
id: tecnicas-formativas
title: Training Techniques Adapted to Technical Reality
description: Set of effective pedagogical approaches for promoting retention, applicability and motivation.
tags: [formacao, tecnicas, pedagogia, segurança aplicada, exemplos]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/addon/04-tecnicas-formativas.md
  source_sha256: 1326d944c0fcd617b11fb5c768195d02127b3009a1dfc0cc8854aef8f49fa2a5
  source_commit: fe2447ea8fa84456ab35d12f124cbe42d55a1d0a
  target_sha256: bc4dc5b6d7d1a48b77d15c6f66172e32da64758a972b1af4f2112f60e2d2be56
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, cycle_iteration, lifecycle_phase, maturity, mcp_reading_programa, programme_line, threat, v1_entity_tmr_peer_review, validation_evaluation]
  glossary_sha256: aa417196b111c3bdf53dc78180f83dfe91123c7bc6ae1740c41567b9744d5d34
  translated_at: 2026-12-08T12:48:01Z
  stamped_at: 2026-12-08T12:48:01Z
  reviewed_by: null
---


# Advanced Training Techniques

## Objective {#-objetivo}

This page brings together active training methods that reinforce practical security learning in the real context of technical teams. They are especially useful in organisations with distributed teams or growing maturity, where traditional training does not reach.

The techniques described reinforce people's understanding and critical capacity and complement the existing automated mechanisms without replacing them.


---

## 🧬 What advanced training techniques are {#-o-que-são-técnicas-formativas-avançadas}

These are approaches centred on practical experience, linking knowledge to execution. They start from real risks or mistakes, recur at the pace of sprints, reviews and incidents, take the form of labs, simulations, clinics or peer-led sessions, and are facilitated by Security Champions or other designated members.

---

## 🛠️ How to apply - Suggested techniques {#️-como-aplicar---técnicas-sugeridas}

### 1. CTF (Capture The Flag) {#1-ctf-capture-the-flag}

| Aspect            | Details                                                                 |
|-------------------|--------------------------------------------------------------------------|
| 🎯 Objective       | Explore intentional flaws and solve security challenges            |
| 👥 Target audience   | Developers, QA, AppSec, Champions                                         |
| 🛠️ Format        | Internal or external (public or organised platform)                    |
| 💡 Recommendations  | Real labs, leaderboard, themes by stack or threat                       |

> It reinforces technical knowledge and reveals the gaps in practice.

---

### 2. War Room / Incident Simulation {#2-war-room--simulação-de-incidente}

| Aspect            | Details                                                                 |
|-------------------|--------------------------------------------------------------------------|
| 🎯 Objective       | Assess incident response in real time                              |
| 👥 Target audience   | Dev, QA, PO, DevOps, AppSec                                               |
| 🛠️ Format        | Simulation of real incidents, focusing on communication and validation           |
| 💡 Recommendations  | Use real history as the basis, hold an educational debrief                   |

> It makes it possible to align behaviours and processes under pressure.

---

### 3. Code Clinics / PR Live Reviews {#3-code-clinics--pr-live-reviews}

| Aspect            | Details                                                                 |
|-------------------|--------------------------------------------------------------------------|
| 🎯 Objective       | Learn from real reviews, strengthen secure standards                    |
| 👥 Target audience   | Developers, QA, Champions                                                |
| 🛠️ Format        | Regular sessions with collective reviews (30–45 min)                     |
| 💡 Recommendations  | Real PRs with good practices and common errors                               |

> It has little friction and can be part of the sprint review.

---

### 4. Threat Modeling Peer-led {#4-threat-modeling-peer-led}

| Aspect            | Details                                                                 |
|-------------------|--------------------------------------------------------------------------|
| 🎯 Objective       | Analyse technical risks in the design in a participatory way                |
| 👥 Target audience   | Technical team with the support of a Champion                                     |
| 🛠️ Format        | Regular sessions (per epic, sprint or release)                         |
| 💡 Recommendations  | Templates + repository of outputs (e.g. draw.io, markdown)               |

> The session produces its own threat model, so it trains and applies at the same time.

---

### 5. Learning Logs / Repository of Real Failures {#5-learning-logs--repositório-de-falhas-reais}

| Aspect            | Details                                                                 |
|-------------------|--------------------------------------------------------------------------|
| 🎯 Objective       | Learn from documented incidents or errors                            |
| 👥 Target audience   | The whole technical organisation                                                |
| 🛠️ Format        | Wiki or internal page (no blame), integrated into labs                    |
| 💡 Recommendations  | Validate as part of internal quizzes or labs                           |

> It feeds continuous improvement based on real failures.

---

### 6. Guided Labs {#6-labs-dirigidos-guided-labs}

| Aspect            | Details                                                                 |
|-------------------|--------------------------------------------------------------------------|
| 🎯 Objective       | Perform specific tasks in a controlled environment                      |
| 👥 Target audience   | All technical roles                                                  |
| 🛠️ Tools    | Vulnerable training applications (e.g. OWASP Juice Shop), exercise platforms or internal labs |
| 💡 Recommendations  | Integrate into onboarding, validate before permissions (deploy, merge)      |

> Suited to technical onboarding and to the validation of competences.

---

## ✅ Good practices {#-boas-práticas}

- Start with 1 or 2 techniques adapted to the team's maturity
- Define learning objectives per technique
- Maintain a repository of examples by stack or type of threat
- Involve Security Champions in facilitation
- Measure impact: participation, feedback and observed improvement

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                         | Relevance                                       |
|-----------------------------------|--------------------------------------------------|
| [Security Champions Programme](/sbd-toe/sbd-manual/formacao-onboarding/addon/programa-champions) | Champions as facilitators |
| [Training Catalogue by Technical Profile](/sbd-toe/sbd-manual/formacao-onboarding/addon/catalogo-formativo) | Techniques aligned with the training themes |
| [Application in the lifecycle](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle) | Continuous application of these techniques in the rituals |
| [Security Training Indicators and Metrics](/sbd-toe/sbd-manual/formacao-onboarding/addon/indicadores-metricas) | Assessment of the impact of and adherence to the techniques |


