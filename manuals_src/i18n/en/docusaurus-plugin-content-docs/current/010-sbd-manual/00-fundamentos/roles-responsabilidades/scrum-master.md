---
id: scrum-master
title: Scrum Master / Team Lead
sidebar_label: 🧭 Scrum Master / Team Lead
description: Responsibilities of the Scrum Master/Team Lead in SbD-ToE
tags: [scrum-master, team-lead, agile, responsabilidades]
sidebar_position: 9
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/scrum-master.md
  source_sha256: 3934a59244c41e2fbd56a21be44ce3cfb9efdba2a7b631ea79694dbd52bb75c1
  source_commit: 0658b1136140a7e38ba20db6be14263e6337c0fd
  target_sha256: eeb8abe5561eb597327d842dc891acae43f600bbc734b789840c9d1f35642e24
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [capacitacao, chapter_role, cycle_iteration, discipline, sbdtoe_sbd, slug_threat_modeling, threat, traceability]
  glossary_sha256: d953f5544fa053a7688bad8ac9fb6b333684204d919ab270f4f261fb43a0bf8a
  translated_at: 2026-12-08T12:44:36Z
  stamped_at: 2026-12-08T12:44:36Z
  reviewed_by: null
---

# Scrum Master / Team Lead

## Overview {#visão-geral}

The Scrum Master / Team Lead facilitates the team's agile process and ensures that security enters planning and daily execution, instead of being left for when there is time.

### Key Responsibilities {#responsabilidades-principais}
- Facilitate the integration of security into the agile cycle
- Remove blockers that hinder the implementation of secure practices
- Promote discipline in applying review checklists
- Moderate threat modelling sessions

### Organisational Context {#contexto-organizacional}
Help operationalise the requirement for executive governance over digital security set out in NIS2 and DORA, ensuring that teams act according to defined processes.

## Regulatory Framework {#enquadramento-regulatório}

Operationalises:
- **NIS2** and **DORA**: Implementation of executive governance over security practices
- Translates organisational policies into concrete actions in the sprint

---

## Activities by Chapter {#atividades-por-capítulo}

### Ch. 01-02 - Classification and Requirements {#cap-01-02---classificação-e-requisitos}
Facilitate discussions on criticality and requirements, ensuring that the whole team understands the risk context. Review the classification on critical integrations or relevant changes.

**User Stories:**
- [US-02: Review upon relevant change](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-02---revisão-por-alteração-relevante) - Update controls and traceability (with Software Architects)

### Ch. 03 - Threat Modelling {#cap-03---threat-modeling}
**Moderate threat modelling sessions**, create the initial threat model with DFDs and STRIDE/LINDDUN, and ensure participation of the whole team.

**User Stories:**
- [US-01: Creating the threat model](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-01---criação-do-modelo-de-ameaça) - Risks visible from the start (with Software Architects)

### Ch. 06 - Secure Development {#cap-06---desenvolvimento-seguro}
Ensure that every PR is reviewed against a mandatory security checklist, preventing vulnerabilities and keeping a compliance record.

**User Stories:**
- [US-02: Secure Code Review](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-02---revisão-de-código-segura) - Prevent vulnerabilities

### Ch. 06-07 - Development and CI/CD {#cap-06-07---desenvolvimento-e-cicd}
Ensure that secure practices enter sprint planning, with a DoD that includes security criteria that can be validated.

**User Stories:**
- [US-17: Security criteria in the team's Definition of Done](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-17---critérios-de-segurança-na-definition-of-done-da-equipa) - No item completed without the level's minimums (with AppSec Engineer and Developer)

### Ch. 13 - Training and Onboarding {#cap-13---formação-e-onboarding}
Promote upskilling and continuous training, support a security culture, and remove impediments to learning time.

---

## Chapter References {#referências-aos-capítulos}

For full context and framing:

- [Ch. 01 - Application Classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Ch. 02 - Security Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Ch. 03 - Threat Modelling](/sbd-toe/sbd-manual/threat-modeling/intro)
- [Ch. 06 - Secure Development](/sbd-toe/sbd-manual/desenvolvimento-seguro/intro)
- [Ch. 07 - Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro)
- [Ch. 13 - Training and Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
