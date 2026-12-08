---
id: deploy-progressivo-e-risco
title: Progressive Deployment and Risk Control
description: Practices such as canary releases, blue/green and staged rollout to mitigate risk in critical deployments.
tags: [tipo:anexo, grupo:execucao, tema:deploy-progressivo, risco, staging]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/addon/07-deploy-progressivo-e-risco.md
  source_sha256: 2632c30ef0d5769f5d5db715675aae4bdd51e00ef7f5929a4a2b7ca62b145c96
  source_commit: fa24962dcc95222de19014372a11fc4d0a11beeb
  target_sha256: 4789d005f8c96132d91976435191c780798cd43228738f405db80e9f69813eef
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, eu_startups, lifecycle_phase, maturity, papel_suporte, validation_evaluation]
  glossary_sha256: 1709e7097c6a1557f3aa11f4d32f74bfb989642770a07e5d385e96d382db9a6a
  translated_at: 2026-12-08T12:47:34Z
  stamped_at: 2026-12-08T12:47:34Z
  reviewed_by: null
---


# Progressive Deployment and Risk Assessment

Progressive deployment reduces risk in the delivery of new software versions. It exposes functionality in a gradual and controlled way, which makes it possible to measure impact, gather feedback and stop quickly in case of error.

---

## 🔄 Common progressive deployment models {#-modelos-comuns-de-deploy-progressivo}

| Strategy           | Description                                                                 | Advantages                                  |
|----------------------|---------------------------------------------------------------------------|--------------------------------------------|
| **Canary Release**   | Delivery to a small percentage of users                       | Detecting errors with reduced impact         |
| **Blue/Green Deploy**| Two parallel environments: the new one is activated after validation                 | Fast rollback, no downtime             |
| **Shadow Traffic**   | Routes traffic to the new system without a response to the user                | Realistic tests without direct impact         |
| **Feature Flags**    | Activates functionality at runtime for controlled segments                 | Flexible, reversible, segmentable           |

---

## 🚨 Risk assessment in progressive releases {#-avaliação-de-risco-em-releases-progressivas}

Before starting a progressive rollout, a formal assessment of the release risk must be carried out, based on:

- Severity of the changes (breaking changes, new flows)
- History of the component / team
- Reversibility and rollback coverage
- Maturity of the automated tests
- Level of exposure and potential impact

High-risk releases must start in canary environments with a gate.

---

## 🌐 Rollout control {#-controlo-do-rollout}

- **Common scopes**:
  - Percentage of users (e.g. 1%, 5%, 20%)
  - Segments by geo / tenant / profile / device
  - Time period (e.g. active for 3 hours)

- **Blocking / rollback criteria**:
  - Latency > X ms
  - 5xx errors > Y%
  - Security alerts or anomalous spikes

---

## 🔹 Integration with pipelines {#-integração-com-pipelines}

- Define gates per rollout segment (canary, general availability)
- Monitor events by release hash and active toggle
- Automate promotion between stages with validations
- Integrate security validations into the process (e.g. unexpected behaviour)

---

## 👨‍💻 Team responsible for the rollout {#-equipa-responsável-pelo-rollout}

| Role          | Key responsibilities                              |
|----------------|-----------------------------------------------------------|
| DevOps         | Implements the rollout and rollback strategy               |
| QA / AppSec    | Defines the blocking criteria and validates the result           |
| Product        | Defines the functional scope, approves the promotion                 |
| Engineering     | Monitors behaviour and acts if there is an incident       |

---

## ✅ Secure rollout checklist {#-checklist-de-rollout-seguro}

- [ ] Does the release have a defined rollout plan?
- [ ] Are there success / error metrics for monitoring?
- [ ] Is the rollout reversible at each phase?
- [ ] Is there documentation of the initial scope and the promotion criteria?
- [ ] Are the toggles visible and controlled by an owner?
- [ ] Are the responsible teams identified for each stage?
