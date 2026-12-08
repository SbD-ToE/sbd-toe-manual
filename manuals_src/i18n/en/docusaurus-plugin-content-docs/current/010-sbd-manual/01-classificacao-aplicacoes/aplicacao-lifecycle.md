---
id: aplicacao-lifecycle
title: How to Do It
description: Applying criticality classification throughout the development lifecycle
tags: [tipo:aplicacao, ciclo-vida, classificacao, risco, user-stories, genia:us-format-normalization]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/01-classificacao-aplicacoes/aplicacao-lifecycle.md
  source_sha256: 3327d377b75ac2998f54575abfed350988981c6bb7cac8381ba98e012a812501
  source_commit: 49cc00e9ef1910f2a097a789898bb96ec7b30f99
  target_sha256: c7a545e3a79c98e72eac74463780c68c9d51f78785404573bf5d43181dcb32c4
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, avaliacao, chapter_role, como_fazer, cycle_iteration, deterministic, eu_startups, evidenciabilidade, framework_source_corpus, lifecycle_phase, mapping, maturity, normative_empirical, papel_suporte, practitioner_manual, provenance, requirement_runtime, risk_level, role_tech_lead, slug_threat_modeling, threat, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 1032e74773b044fac4877008ce8a2f6c7fec5f9ec44f42086b72780d211a1238
  translated_at: 2026-12-08T12:44:56Z
  stamped_at: 2026-12-08T12:44:56Z
  reviewed_by: null
---

import Passos from '@site/src/components/Passos';

# Applying Criticality Classification Throughout the Lifecycle

Applying criticality classification (L1–L3) throughout the entire development cycle keeps security controls proportional to the real risk, traceable and reviewed when there are relevant changes.

This page describes when and how to apply classification in practice: the actions of each role, the artefacts produced and the reusable user stories, always in accordance with the application's risk level.

---

## 🧭 Scope and when to apply {#-abrangência-e-quando-aplicar}

| Phase / Event                          | Expected action                                                   | Supporting document                                                                 |
|----------------------------------------|-----------------------------------------------------------------|-------------------------------------------------------------------------------------|
| 🚧 Project start                   | Classify the application according to the E+D+I model                      | [Classification Model](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/modelo-classificacao-eixos) |
| 🔄 New release or integration          | Review the classification on the basis of relevant changes           | [Risk Lifecycle](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/ciclo-vida-risco) |
| 🛠️ Change in data, exposure or automation/assistance | Reclassify the E/D/I axes according to impact; assess residual risk | [Residual Risk](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/risco-residual) |
| 🧪 Architecture review              | Apply the semi-quantitative assessment and validate the control applied  | [Risk Attributes](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/atributos-risco) |
| 🚀 Go-live                             | Validate compliance with the minimum controls of the level          | [Minimum Controls by Risk Level](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/matriz-controlos-por-risco) |
| ⚠️ Emerging threat or new CVE        | Reassess criticality and threat coverage                    | [Threat Mapping by Risk](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/mapeamento-ameacas-risco) |
| 🗓️ Passage of time (formal cadence) | **Periodic calendar-based review** of the classification               | [Risk Lifecycle](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/ciclo-vida-risco) |

---

## 👥 Who performs each action {#-quem-executa-cada-ação}

| Role | Responsibilities in Ch. 01 |
|---|---|
| **Developer** | Propose the initial classification; record E/D/I changes; update documentation in commits |
| **Scrum Master / Team Lead** | Facilitate the integration of classification into the backlog; remove operational blockers |
| **AppSec Engineer** | Validate the model applied; adjust the level (especially at L2/L3); map threats; parameterise the cadence; approve classifications |
| **Software Architects** | Review technical risk implications, exposure scenarios and architectural impact |
| **Product Owner** | Notified of level changes (especially L1→L3); approve the business impact of exceptions |
| **GRC/Compliance** | Normative traceability; define TTL/expiry of exceptions; consolidate KPIs; audit decisions |
| **QA** | Validate fulfilment of requirements per level before go-live; document evidence |
| **DevOps / SRE** | Apply the classification to technical artefacts (pipeline/IaC/images) in chapters 07/08/09 |
| **Executive Management / CISO** | Approve classification and risk acceptance policies; oversee exceptions at L3 |
| **Auditors** | Validate the effective application of classifications; audit traceability; produce findings |

---

## 🛠️ Reusable user stories {#️-user-stories-reutilizáveis}

### US-01 - Initial classification of the application {#us-01---classificação-inicial-da-aplicação}

**Context.**  
The initial classification is the entry point for the proportional application of security controls (L1–L3), and without it there is neither traceability nor proportionality.

:::userstory
**Story.**  
As a **Developer** and **Tech Lead**, I want to classify the application on the basis of the Exposure, Data and Impact axes (E+D+I), so that security controls are applied proportionally across all chapters.

**Acceptance criteria (BDD).**
- **Given** a new application or one at project start  
  **When** the team applies the E+D+I classification model  
  **Then** it obtains a score per axis and an overall level **L1–L3 defined, validated by the approval authority of Policy 02 §6.2 and documented**

**Acceptance criteria (DoD).**
- [ ] E+D+I classification model applied to the application  
- [ ] Criticality level (L1–L3) defined and validated by the approval authority of Policy 02 §6.2 (at L1, Tech Lead or equivalent; `CLA-002`)  
- [ ] Classification document recorded and versioned in a Git repository  
- [ ] Automation/assistance tools (incl. AI) identified and reflected in the E/D/I axes  
- [ ] Minimum controls of the level, according to the catalogues, associated with the application  
- [ ] **At L2/L3: formal approval by the AppSec Engineer documented**  
- [ ] **Product Owner notified if the classification is L3**  
- [ ] **If tool-assisted:**
  - [ ] Tool output (E/D/I scores, reasoning) attached
  - [ ] Clear human narrative justification (why E=X, D=Y, I=Z)
  - [ ] Validation of each axis by specialists (Developer, Architects)
  - [ ] Final approval by the AppSec Engineer with an explicit record
  - [ ] Tool, version and date documented
  - [ ] Reference: [addon-11: Tool-Assisted Validation](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/validacao-assistida-ferramentas)

:::

**Artefacts & evidence.**
- File: `classificacao-aplicacao.yaml` - Location: Repo `security/`  
- File: `matriz-controlos-aplicada.md` - Evidence: Attached to the PR or wiki

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Simplified classification, main axes only; approval by the Tech Lead or equivalent (`CLA-002`; Policy 02 §6.2) |
| L2 | Yes | Full classification with **formal validation by the AppSec Engineer** |
| L3 | Yes | Formal classification, **validated by the AppSec Engineer and approved by the CISO or equivalent**; GRC/Compliance is consulted when the application is subject to regulation |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Start | Kick-off / Project definition | **Developer + Scrum Master / Team Lead + AppSec Engineer** | Before the first release |
| Architecture | Initial design review | **Developer + Software Architects + AppSec Engineer** | Before architecture approval |

**Useful links.**
- [Classification Model](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/modelo-classificacao-eixos)  
- [Minimum Controls by Risk Level](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/matriz-controlos-por-risco)  
- [Roles and Responsibilities](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-02 - Applying the controls matrix {#us-02---aplicação-da-matriz-de-controlo}

**Context.**  
The requirements catalogues define which controls apply according to the risk level. Without an explicit mapping, the application risks ending up with too much or too little protection.

:::userstory
**Story.**  
As a **Developer / Scrum Master / Team Lead**, I want to identify in the requirements catalogues the controls that the application's level requires and map each one to its requirement in Chapter 02, so that only the necessary requirements are demanded and traceable.

**Acceptance criteria (BDD).**
- **Given** an application already classified (L1, L2 or L3)  
  **When** the team consults the minimum controls of the level in the catalogues  
  **Then** only the requirements corresponding to the assigned level are extracted, **each mapped to the specific requirement in Ch. 02**

**Acceptance criteria (DoD).**
- [ ] Matrix consulted for the application's level  
- [ ] Requirements turned into backlog cards/stories  
- [ ] **Each requirement explicitly mapped to the requirement's catalogue ID** (e.g. `LOG-001` from Ch. 02, `ARC-003` from Ch. 04)  
- [ ] Tracking table: `controlo | L1/L2/L3 | requisito | responsável`  
- [ ] Exceptions documented, approved by the AppSec Engineer with technical justification  
- [ ] **AppSec Engineer validates the mapping before entry into the backlog**  

:::

**Artefacts & evidence.**
- File: `matriz-controlos-aplicada.md` with tracking to the Ch. 02 requirement  
- Location: Backlog / Wiki / Documentation repository

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Apply minimum controls |
| L2 | Yes | Full controls with mandatory tracking |
| L3 | Yes | Full + reinforced controls + validation by AppSec |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Planning | After classification | **Developer + Scrum Master / Team Lead + AppSec Engineer** | Before implementation |

**Useful links.**
- [Minimum Controls by Risk Level](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/matriz-controlos-por-risco)  
- [Chapter 02 - Security Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro)  
- [Roles and Responsibilities](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-03 - Review upon relevant change (event-based) {#us-03---revisão-por-alteração-relevante-event-based}

**Context.**  
The classification must be reviewed whenever there are significant changes in architecture, data or exposure. Without review, accumulated changes can misalign the level and the controls.

:::userstory
**Story.**  
As an **AppSec Engineer**, I want to review the criticality classification whenever relevant changes occur, so that the controls remain continuously adequate to the real technical context.

**Acceptance criteria (BDD).**
- **Given** that a significant change has occurred (e.g. new API, new sensitive data, change of exposure)  
  **When** the classification is reviewed  
  **Then** it is documented whether the level was kept or changed, with clear technical justification

**Acceptance criteria (DoD).**
- [ ] List of reclassification criteria published and versioned, each criterion with its trigger: the mandatory triggers of Policy 04 §4.1 (including a relevant security incident and a regulatory change) and a change in the threat model (CLA-004)  
- [ ] Review trigger identified and documented  
- [ ] Classification document updated or revalidated  
- [ ] Technical justification recorded (e.g. "E increased from 1→2 due to exposure to a public API")  
- [ ] **If the level changed: triggers the matrix review (US-02) and threat mapping (US-06)**  
- [ ] **Product Owner notified if there is business impact** (especially on L1→L3 escalation)  
- [ ] GRC/Compliance records the change in the audit trail  
- [ ] **If assisted by a detection tool:**
  - [ ] Tool & detection method documented
  - [ ] Technical trigger validated (false positive ruled out)
  - [ ] Business context confirmed (change genuinely relevant)
  - [ ] Impact on E/D/I explained
  - [ ] If the level changed: escalation trail documented
  - [ ] Reference: [addon-11: Tool-Assisted Validation](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/validacao-assistida-ferramentas)
- [ ] At L3, trigger check recorded at each iteration planning  

:::

**Artefacts & evidence.**
- File: `classificacao-revisao.md` or an entry in the issue tracker  
- Content: `data | trigger | nível_anterior | nível_novo | justificação | responsável`  
- Evidence: traceable signed commit, commented issue, or record in GRC

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | On each relevant change |
| L2 | Yes | — |
| L3 | Yes | Triggers checked in the planning of each iteration (Policy 04 §7) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Continuous | Change in architecture, data or exposure | **AppSec Engineer + Developer + GRC/Compliance + Product Owner** | Start ≤ 5 working days after the trigger; completion ≤ 30 days (Policy 04) |
| Planning | Planning of each iteration (Sprint Planning, in Scrum), at L3: confirm whether any trigger occurred in the previous iteration | **Developer + AppSec Engineer** | Before the planning is closed; a trigger found opens the review (Policy 04 §7) |

**Useful links.**
- [Risk Lifecycle](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/ciclo-vida-risco)  
- [Roles and Responsibilities](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-04 - Residual risk analysis {#us-04---análise-de-risco-residual}

**Context.**  
Even after the matrix has been applied, residual risks may remain, which must be documented, quantified and formally approved; without that analysis, exceptions are left without clear technical justification.

:::userstory
**Story.**  
As a **GRC/Compliance** role, I want to record the residual risk after applying the defined controls, so that decisions on risk acceptance, mitigation or transfer are substantiated.

**Acceptance criteria (BDD).**
- **Given** that some controls are not applicable or have been excepted  
  **When** the technical justifications are documented and the residual risk is assessed  
  **Then** the analysis is recorded in an auditable form, with **approval under the approval authority of Policy 03 §7**

**Acceptance criteria (DoD).**
- [ ] Controls not applied explicitly identified  
- [ ] Detailed technical justification recorded (e.g. "Requirement X not applicable because Y")  
- [ ] **Residual risk assessed against L1–L3 thresholds** (e.g. L2 maximum = medium risk)  
- [ ] **Compensating control defined and verifiable** for the residual risk  
- [ ] **Formal approval under the approval authority of Policy 03 §7** (by level and severity) documented  
- [ ] **At L3: additional approval by Executive Management/CISO** (stricter than the policy)  
- [ ] Entry in the GRC tool with an audit trail  

:::

**Artefacts & evidence.**
- File: `risco-residual.md` or an entry in the GRC tool  
- Content: `id | controlo_não_aplicado | justificação | risco_residual | aprovadores | data`  
- Evidence: digital signature, approval email, or versioned record

> **Reference:** The acceptance of residual risk follows the approval authority and expiry of [Policy 03](/sbd-toe/assets/policies/policy-aceitacao-risco) (§7–§8), with the TTL and alert of Policy 05 §7; process in [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Control exceptions follow [Policy 05](/sbd-toe/assets/policies/policy-gestao-excecoes).

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Simplified record, whenever there is a control not applied or residual risk to accept |
| L2 | Yes | — |
| L3 | Yes | — |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Validation | After matrix mapping; pre-release | **GRC/Compliance + AppSec Engineer + Developer** | 5 working days |

**Useful links.**
- [Residual Risk](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/risco-residual)  
- [Risk Acceptance Criteria](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)  
- [Roles and Responsibilities](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-05 - Validation before go-live {#us-05---validação-antes-do-go-live}

**Context.**  
Before going into production, it is validated that all applicable requirements have been fulfilled, which prevents deploys with incomplete security coverage.

:::userstory
**Story.**  
As **QA**, I want to validate that the requirements applicable to the risk level are fulfilled before entry into production, so that compliance with the assigned classification is ensured.

**Acceptance criteria (BDD).**
- **Given** that the application is ready for go-live  
  **When** the checklist of applicable controls (extracted from US-02) is reviewed  
  **Then** it is confirmed that **evidence is documented, tested and approved by the AppSec Engineer**

**Acceptance criteria (DoD).**
- [ ] Controls checklist fully reviewed (based on the matrix applied)  
- [ ] Evidence documented (tests, reports, scans, reviews)  
- [ ] **Formal approval by the AppSec Engineer recorded**  
- [ ] **At L3: additional approval by Executive Management or the CISO**  
- [ ] No unapproved exception pending  
- [ ] Tracking: each control ↔ evidence documented  

:::

**Artefacts & evidence.**
- File: `checklist-go-live.md` or an entry in the pipeline CI/CD  
- Content: `controlo | L1/L2/L3 | evidência | aprovação_AppSec | status_go_live`  
- Evidence: approval log in the pipeline, signature on a document, or record in GRC

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Simplified checklist; approval recorded before production |
| L2 | Yes | — |
| L3 | Yes | Formal, with signature |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Pre-release | Application ready for go-live | **QA + AppSec Engineer + Executive Management (L3)** | 2 working days before deploy |

**Useful links.**
- [Minimum Controls by Risk Level](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/matriz-controlos-por-risco)  
- [Roles and Responsibilities](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-06 - Threat mapping by risk level {#us-06---mapeamento-de-ameaças-por-nível-de-risco}


**Context.**  
Each criticality level must be confronted with known threats (STRIDE, MITRE ATT&CK) to validate that the coverage of controls is adequate. Without that mapping, the selection of controls becomes ad hoc.

:::userstory
**Story.**  
As an **AppSec Engineer**, I want to verify whether the threats expected for the criticality level are covered by applied controls or traceable exceptions, so that the selection of controls is grounded in real threats.

**Acceptance criteria (BDD).**
- **Given** that the application has a defined criticality level (L1/L2/L3)  
  **When** the appropriate threat mapping (STRIDE, MITRE ATT&CK) is consulted  
  **Then** it is verified that **all critical threats are covered by a control or a documented exception**

**Acceptance criteria (DoD).**
- [ ] Threats identified per level (e.g. STRIDE for L1, MITRE ATT&CK for L2/L3)  
- [ ] **Threat ↔ control mapping documented** (e.g. Spoofing → MFA, Tampering → TLS)  
- [ ] Coverage validated by an applied control or an approved exception  
- [ ] **Architects involved to validate the technical context**  
- [ ] Results recorded and traceable  
- [ ] **If a critical threat is not covered: triggers US-04 (residual risk) or mandatory mitigation**  
- [ ] **If assisted by a mapping tool:**
  - [ ] Tool & version documented
  - [ ] Generic, non-contextual threats filtered out?
  - [ ] Domain-specific threats added (specialist validation)?
  - [ ] Prioritisation (critical vs. minor) correct?
  - [ ] Uncovered critical threats triggered US-04 (residual risk)?
  - [ ] Validation by Architects + domain specialists completed
  - [ ] Reference: [addon-11: Tool-Assisted Validation](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/validacao-assistida-ferramentas)

:::

**Artefacts & evidence.**
- File: `ameacas-mapeamento.md` with table: `ameaca | categoria | controlo_aplicado | cobertura_sim_nao | exceção`  
- Location: Security documentation repo  
- Evidence: tracking in Jira/backlog, validation by AppSec + Architects

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | No | Optional: basic STRIDE |
| L2 | Yes | Full STRIDE |
| L3 | Yes | STRIDE and MITRE ATT&CK |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Design | After the architecture is defined | **AppSec Engineer + Architects + Developer** | Before development starts |
| Validation | Pre-release (L2/L3) | **AppSec Engineer** | 1 week before release |

**Useful links.**
- [Threat Mapping by Risk](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/mapeamento-ameacas-risco)  
- [Chapter 03 - Threat Modelling](/sbd-toe/sbd-manual/threat-modeling/intro)  
- [Roles and Responsibilities](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-07 - Periodic Time-Based Review of the Classification (Mandatory Cadence) {#us-07---revisão-periódica-time-based-da-classificação-cadência-obrigatória}

**Context.**  
Beyond change-driven triggers, the classification must have a fixed periodic cadence. Without a calendar, slow changes (for example, growth in critical data) go unnoticed.

:::userstory
**Story.**  
As an **AppSec Engineer**, I want to review the classification at a fixed cadence (L1 yearly, L2 half-yearly, L3 quarterly), so that the criticality level and the controls remain adequate to the current context.

**Acceptance criteria (BDD).**
- **Given** that an active classification exists with a defined next review date  
  **When** the review date arrives  
  **Then** the E/D/I axes are reassessed, the decision (keep/change) is documented and **the next review is scheduled**

**Acceptance criteria (DoD).**
- [ ] Review calendar defined per level (L1=12m, L2=6m, L3=3m)  
- [ ] Review minutes or issue created, dated and documented with technical evidence  
- [ ] Justification: "Changed" (with new level and drivers) or "Unchanged" (with observations)  
- [ ] Next review date scheduled and alerts configured (in the GRC tool where possible)  
- [ ] **If the level changed: triggers US-02 (matrix) and US-06 (threats)**  
- [ ] **Product Owner notified if there is business impact** (especially L1→L3)  
- [ ] GRC/Compliance records it in the audit trail  
- [ ] **If assisted by an analysis tool:**
  - [ ] Did the tool provide an E/D/I re-scoring?
  - [ ] Comparison: previous score vs. new score documented
  - [ ] If there is disagreement (machine vs. AppSec): resolution trail recorded
  - [ ] Temporal validation: review of data, dependencies and expected impact for the next 12m
  - [ ] Reference: [addon-11: Tool-Assisted Validation](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/validacao-assistida-ferramentas)
:::

**Artefacts & evidence.**
- File: `classificacao-revisoes.md` or an entry in the GRC tool  
- Table: `data_revisao | nível_anterior | nível_novo | justificação | próxima_data | responsável`  
- Evidence: dated traceable issue, versioned commit, or auditable record

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Review every 12 months |
| L2 | Yes | Review every 6 months |
| L3 | Yes | Review every 3 months |

> The per-iteration check at L3 is in [US-03](#us-03---revisão-por-alteração-relevante-event-based) (Policy 04 §7).

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Operations + Governance | Calendar + Critical events | **AppSec Engineer + GRC/Compliance + Product Owner** | Completion within 5 working days of the review date |

**Useful links.**
- [Risk Lifecycle](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/ciclo-vida-risco)  
- [Risk Acceptance Criteria](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)  
- [Roles and Responsibilities](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-08 - Residual risk acceptance proportionate to the classification {#us-08---aceitação-de-risco-com-ttl-e-revalidação-obrigatória}

**Context.**  
When the residual risk is acceptable for a limited time (Time-To-Live, TTL), the acceptance has to expire; without automatic revalidation, exceptions remain active indefinitely.

There are five distinct concepts:
- **Risk acceptance:** a decision to live with an assessed residual risk (US-04), with an owner, a TTL and revalidation.
- **Control exception:** a deviation from a requirement or control that the level demands, with the approval authority and TTL of [Policy 05](/sbd-toe/assets/policies/policy-gestao-excecoes#7-prazos-máximos-de-validade-ttl).
- **Non-applicability:** the requirement does not apply because the component or flow does not exist; the justification is recorded, with no TTL, and reviewed when the application changes.
- **Expiry:** at the end of the TTL, the acceptance or exception ceases to be valid without explicit re-approval.
- **Review:** reassessment at expiry (alert 15 days before) or when the context changes.

The TTL is mandatory at every level, with the deadlines of Policy 05 §7 (the master). In L1 the record is simplified, but it always exists.

:::userstory
**Story.**  
As a **GRC/Compliance** role, I want each residual risk acceptance to respect the threshold of the application's level and to lapse when the TTL ends or the classification changes, so that no acceptance outlives the classification that justified it.

**Acceptance criteria (BDD).**
- **Given** a residual risk assessed in US-04  
  **When** the severity of the residual risk exceeds the maximum acceptable at the application's level (Policy 03 §5)  
  **Then** the acceptance is refused and the risk returns to mitigation, or proceeds as a control exception through 14-US-01
- **Given** an active risk acceptance  
  **When** the application is reclassified (US-03, US-07) or the TTL ends  
  **Then** the acceptance is reassessed and, without explicit re-approval, ceases to be valid

**Acceptance criteria (DoD).**
- [ ] Acceptance owner designated and contactable  
- [ ] Residual severity and the level's acceptable maximum recorded side by side (scale of Policy 03 §5; see [Risk Acceptance Criteria](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco))  
- [ ] Approval authority and expiry in accordance with [Policy 03](/sbd-toe/assets/policies/policy-aceitacao-risco) §7–§8; TTL and alert in accordance with Policy 05 §7 (process in 14-US-01)  
- [ ] Reclassification of the application triggers the reassessment of all active acceptances  
- [ ] Clear closure criteria (e.g. "after implementation of mitigation X" or "until date Y")  
- [ ] Traceable record in the GRC tool or repository (with date and decision-maker)  
- [ ] **Explicit re-approval required for extension** (same approval criterion as the original)  
- [ ] Expired acceptance without documented reassessment recorded as unmanaged risk and escalated to AppSec (Policy 03 §8)  
- [ ] **At L3: additional approval by Executive Management/CISO before renewal** (stricter than the policy)  
- [ ] **If the business impact is relevant: Product Owner notified and in agreement**  

:::

**Artefacts & evidence.**
- File: `aceitacoes-risco.md` or an entry in the GRC/JIRA tool  
- Table: `excepção_id | L1/L2/L3 | data_aceitação | TTL | data_expiração | owner | critério_encerramento | status`  
- Evidence: dated approval, expiry alert, documented re-approval or closure record

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Simplified record; residual severity up to High, with justification and compensation (Policy 03 §5); revalidation at expiry or upon reclassification |
| L2 | Yes | Medium without escalation; High through the approval authority of Policy 03 §7; revalidation at expiry or upon reclassification |
| L3 | Yes | Medium and High through the approval authority of Policy 03 §7; Critical is not acceptable; renewal approved by Executive Management/CISO |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Governance + Security | Decision to accept risk; alert 15d before expiry | **GRC/Compliance (creates, records) + AppSec Engineer (revalidates, approves) + Executive Management/CISO (approves L3) + Product Owner (notified if business impact)** | Creation: 2 working days; Re-approval: 5 working days before expiry |
| Sprint review | End-of-iteration review (Sprint Review, in Scrum) with active accepted risks that have associated findings | **AppSec Engineer + Product Owner** | Status reviewed at each iteration, at all levels (Policy 03 §9) |

**Useful links.**
- [Risk Acceptance Criteria](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)  
- [Residual Risk Analysis](#us-04---análise-de-risco-residual)
- [Roles and Responsibilities](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-09 - Classification of Technical Artefacts (Pipeline, IaC, Images) {#us-09---classificação-de-artefactos-técnicos-pipeline-iac-imagens}

**Context.**  
The application's classification extends to the delivery artefacts (Dockerfile, CI/CD scripts, IaC, images), which inherit its criticality and require the specific controls described in chapters 07 (Secure CI/CD), 08 (IaC), 09 (Containers).

:::userstory
**Story.**  
As a **DevOps/SRE**, I want to classify the application's technical artefacts (Dockerfile, pipeline, IaC, images) with the same criticality, so that security controls keep pace with the integrity of the delivery.

**Acceptance criteria (BDD).**
- **Given** that an application has an L1/L2/L3 classification  
  **When** delivery artefacts are created or reviewed (Dockerfile, CI/CD script, IaC manifest, image)  
  **Then** the **controls of chapters 07/08/09 equivalent to the level** are applied  
- And traceability is documented: application → artefact → chapter 07/08/09 → requirement

**Acceptance criteria (DoD).**
- [ ] Technical artefacts identified (Dockerfile, pipeline/GitHub Actions/GitLab CI, Terraform/Helm, registered image)  
- [ ] **Artefact classification recorded = application classification** (e.g. L3 app → L3 Dockerfile, L3 pipeline)  
- [ ] **Ch. 07 (CI/CD) controls applied if pipeline** (secrets manager, signing, scanning, audit log)  
- [ ] **Ch. 08 (IaC) controls applied if infrastructure-as-code** (versioning, rigorous review, scanning, tags)  
- [ ] **Ch. 09 (Containers) controls applied if Docker image** (secure base image, vulnerability scanning, runtime policy, registry authentication)  
- [ ] **Tracking table: artefact | level | chapter | requirement | responsible | status**  
- [ ] **Architects validate the alignment between the artefact's controls and the application's needs**  
- [ ] **AppSec Engineer approves before deploy**  

:::

**Artefacts & evidence.**
- File: `artefactos-tecnicos.md` or a table in the repository  
- Table: `artefacto | nível | tipo (Dockerfile/pipeline/IaC) | capítulo | requisito | status | owner`  
- Evidence: commit with classification tags, traceable issue, scan report, approval email

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Baseline controls per artefact (following table) |
| L2 | Yes | L2 controls per artefact, including a signature or verifiable hash (`CIC-007`, `CNT-007`) |
| L3 | Yes | Reinforced controls per artefact |

**Controls by artefact type.**
| Artefact | Applicable Ch. | L1 | L2 | L3 |
|---|---|---|---|---|
| Dockerfile | 09 | Secure base | Full hardening + scanning | Audited secure base, automatic scanning, private registry |
| Pipeline (GH/GL/Jenkins) | 07 | Secrets in protected variables, audit log, SAST + SCA | Secrets in KV, audit log, SAST + SCA, artefacts signed or with a verifiable hash and provenance (`CIC-007`) | Secrets in KV, audit log, SAST + SCA + DAST, artefact and image signing, 2FA |
| IaC (Terraform/Helm) | 08 | Versioning + automated validation (lint, security analysis) | Versioning + automated validation + review | Versioning + automated validation + rigorous review + compliance scanning |
| Registered image | 09 | Explicit version + vulnerability scan | Explicit version + vulnerability scan + signature verified before deploy (`CNT-007`) | Scan + signing (`CNT-007`) + runtime policy |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Build + Delivery | Creation/update of an artefact | **DevOps/SRE (owner, implements controls) + Architects (validate alignment) + AppSec Engineer (approves)** | Approval before deploy: 2 working days |

**Useful links.**
- [Ch. 07 - Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro)  
- [Ch. 08 - IaC and Infrastructure](/sbd-toe/sbd-manual/iac-infraestrutura/intro)  
- [Ch. 09 - Containers and Images](/sbd-toe/sbd-manual/containers-imagens/intro)  
- [Roles and Responsibilities](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-10 - KPIs, Metrics and Reporting on Classification and Compliance {#us-10---kpis-métricas-e-reporting-de-classificação-e-conformidade}

**Context.**  
Indicators and executive visibility sustain governance and continuous improvement, and so operational and compliance metrics on the classification cycle are consolidated.

:::userstory
**Story.**  
As a **GRC/Compliance** role, I want to consolidate periodic KPIs, at the cadence of the level (Policy 35 §5), on classification, exceptions and review cycles, so that governance maturity can be demonstrated to Executive Management/CISO and to Audit.

**Acceptance criteria (BDD).**
- **Given** that classifications, exceptions, reviews and artefacts are recorded  
  **When** the data is consolidated at the end of each reporting period  
  **Then** a report is generated with **KPIs per level, trends, compliance alerts and recommendations**  
- And the report is distributed to Executive Management/CISO and to the Internal Auditors

**Acceptance criteria (DoD).**
- [ ] **Chapter indicators**: `CLA-K01` to `CLA-K06` measured per level, with the targets of the [indicator catalogue](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/kpis-metricas-classificacao#catálogo-de-indicadores)  
- [ ] **Time series (trend)**: evolution of the `CLA-K*` indicators over the last 6 months  
- [ ] **Automatic alerts**: notification when expired exceptions without reassessment exceed 10% (Policy 35 §6) or when an indicator falls below the level's target  
- [ ] **Single source of data**: GRC tool, repository, or integrated dashboard (with traceability to the original application)  
- [ ] **Report** signed by GRC/Compliance, distributed to Executive Management/CISO + Auditors at the cadence of the level (Policy 35 §5: Executive Management/CISO yearly at L1, half-yearly at L2 and quarterly at L3; Audit yearly at L1 and L2 and half-yearly at L3)  
- [ ] **Actionable recommendations**: Top 3 causes of delay or non-compliance + action plan  

:::

**Artefacts & evidence.**
- File: `kpi-classificacao-YYYY-MM.md` or an entry in the BI/dashboard tool  
- Table: `data | KPI | valor | meta | % conformidade | tendência | alertas`  
- Evidence: dated PDF/markdown report, email distribution, presentation to Executive Management, audit record

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Basic form: minimum compliance KPIs; yearly report to Executive Management/CISO and to the Auditors (Policy 35 §2 and §5) |
| L2 | Yes | Defined set of KPIs; monthly report to Tech Lead/AppSec and half-yearly to Executive Management/CISO; dashboard recommended (Policy 35 §2 and §5) |
| L3 | Yes | Full KPIs; continuous dashboard and automatic alerts; quarterly report to Executive Management/CISO and half-yearly to the Auditors (Policy 35 §2 and §5) |

**Reporting by audience.**
| Audience | Frequency | Minimum KPIs | Format |
|---|---|---|---|
| **Operations/AppSec** | Weekly (optional) | % classified, exceptions close to expiry, review delays | Internal dashboard |
| **Product Owners** | Monthly | % classified (per business area/squad), lead time, app exceptions |  Summary email or team messaging channel |
| **Executive Management/CISO** | Yearly (L1), half-yearly (L2), quarterly (L3) (Policy 35 §5) | `CLA-K01` to `CLA-K06`; critical alerts; recommendations | Formal PDF with charts |
| **Internal Auditors** | Yearly (L1, L2), half-yearly (L3) (Policy 35 §5) + ad hoc | Full series of `CLA-K*`; compliance with regulations; draft policies; list of exceptions | PDF + access to the versioned repository |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Governance + Reporting | End of period (monthly/quarterly) | **GRC/Compliance (collects data, consolidates, drafts) + AppSec Engineer (validates technical metrics) + Executive Management/CISO (approves distribution)** | Report: 10 working days after the end of the period; Distribution: 1 day after approval |

**Useful links.**
- [Risk Acceptance Criteria](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)  
- [Threat Mapping](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/mapeamento-ameacas-risco)  
- [Roles and Responsibilities](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)  
- [Policy 06 - Traceability and Audit](/sbd-toe/assets/policies/policy-rastreabilidade)

---

### US-11 - Formal Organisational Policies (Classification, Risk, Periodic Review, Traceability) {#us-11---políticas-organizacionais-formais-classificação-risco-revisão-periódica-rastreabilidade}

**Context.**  
US-01 to US-15 describe how to operationalise the classification; organisational policies set the mandate, who approves, the criterion and how to audit. Without policies there is neither formal governance nor compliance with regulations such as NIS2 and DORA.

:::userstory
**Story.**  
As **Executive Management/CISO**, I want 4 formal, approved organisational policies to exist (Risk Classification, Risk Acceptance, Periodic Review, Traceability/Audit), so that all teams operate under the same criteria and the manual is applied uniformly and audited.

**Acceptance criteria (BDD).**
- **Given** that the organisation needs **formal compliance** with regulations (NIS2, DORA, ISO 27001)  
  **When** the 4 organisational policies are published, signed by **Executive Management**  
- And mandatory training is documented with an attestation of understanding  
  **Then** **Auditors can validate compliance** and **all classification/risk decisions have a normative basis**

**Acceptance criteria (DoD).**
- [ ] **[Policy 02 - Risk Classification](/sbd-toe/assets/policies/policy-classificacao-risco)**: E+D+I model, L1/L2/L3 criteria, responsibilities per level, review frequency (mandatory at all levels)  
- [ ] **[Policy 03 - Residual Risk Acceptance](/sbd-toe/assets/policies/policy-aceitacao-risco)**: Acceptability criteria, TTL per level, approvers, exceptions + mandatory revalidation before expiry  
- [ ] [Policy 04 - Periodic Risk Review](/sbd-toe/assets/policies/policy-revisao-periodica-risco): Calendar-based cadence (12m/6m/3m), owners, escalation of decisions, triggers for matrix and threat review  
- [ ] **[Policy 06 - Traceability and Audit](/sbd-toe/assets/policies/policy-rastreabilidade)**: Centralised record of classifications, exceptions, reviews; versioning; audit trail; data retention; restricted access  
- [ ] **Each policy contains**: objective, scope, responsible parties, decision criteria, approval process, review frequency, link to chapters of the manual  
- [ ] **Formal, dated signature** by Executive Management/CISO and GRC/Compliance  
- [ ] **Accessible publication** on the internal Wiki, policy repository, or compliance portal  
- [ ] Mandatory training for all teams (Dev, AppSec, GRC, Management, Auditors) with attestation of attendance + comprehension quiz  
- [ ] **Annual review** by GRC/Compliance + Internal Auditors with a record of any change  
- [ ] **Evidence of compliance**: Checklist for each application validating adherence to the 4 policies (L1/L2/L3)  

:::

**Artefacts & evidence.**
- Documents: Policies 02, 03, 04 and 06 as adopted by the organisation (from the Manual's templates or internal equivalents)  
- Location: Institutional Wiki, `docs/policies/` Repository or compliance server  
- Evidence: signed PDF, date/version, email distribution, training record (name+date+signature), quiz scores, annual audit  

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | The four policies, in simplified form (following table) |
| L2 | Yes | The four policies, in full form |
| L3 | Yes | The four policies, with formal approvals and re-approval by Management |

**Application of the policies by level.**
| Level | Classification | Acceptance | Periodic Review | Traceability |
|---|---|---|---|---|
| L1 | Mandatory (simplified) | Mandatory (simplified) | Mandatory (annual) | Mandatory (inventory) |
| L2 | Mandatory (full) | Mandatory + TTL | Mandatory (half-yearly) | Mandatory + audit trail |
| L3 | Mandatory (formal with approvals) | Mandatory + TTL + Management re-approval | Mandatory (quarterly) | Mandatory + granular tracking |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Governance + Compliance | Kick-off (policy creation), yearly (review) | **Executive Management/CISO (signs, approves) + GRC/Compliance (drafts, distributes, trains) + AppSec Engineer (technical input) + Internal Auditors (validate compliance) + All teams (training + attestation)** | Drafting: 30 days; Signature: 5 days; Distribution: 1 day; Initial training: 10 days; Annual review: 15 days |

**Useful links.**
- [Ch. 01 Intro - E+D+I Model and Cycles](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)  
- [Risk Acceptance Criteria (addon 03)](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)  
- [Risk Lifecycle (addon 02)](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/ciclo-vida-risco)  
- [NIS2 / DORA / ISO 27001 (Ch. 002)](/sbd-toe/cross-check-normativo/intro)  
- [Roles and Responsibilities](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)

---

### US-12 - Reinforcing controls by risk attributes {#us-12---reforço-de-controlos-por-atributos-do-risco}

**Context.** The L1–L3 classification is a simplified projection (E/D/I); certain internal attributes of the risk require the controls of the next level up, regardless of the assigned level. An L1 or L2 application with low detectability, low evidentiability, non-deterministic behaviour or automatic delegation/execution with real impact is under-protected if the controls follow only the nominal level. Automatic execution does not trigger the reinforcement when the application has declared AP2 or AP3 appetite with the required preparation ([matrix, reinforcement rule](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/matriz-controlos-por-risco#️-regra-de-reforço-obrigatório-de-controlos); [«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).  

:::userstory
**Story.**   
As an **AppSec Engineer**, I want to assess the risk attributes (detectability, evidentiability, reproducibility, automatic delegation/execution) and escalate the controls to the next level up when indicated, so that the proportionality of the controls is real and not merely nominal.  

**Acceptance criteria (BDD).**  
- **Given** an application classified L1 or L2 whose risk attributes indicate low detectability, low evidentiability, non-determinism or automatic execution with real impact  
  **When** the risk attributes are assessed against the minimum controls of the level  
  **Then** the controls equivalent to the next level up are applied and the rationale for the reinforcement is recorded traceably  

**Acceptance criteria (DoD).**  
- [ ] Risk attributes explicitly assessed for the application (detectability, evidentiability, reproducibility, automatic delegation/execution)  
- [ ] Reinforcement decision (yes/no) documented with a technical rationale per triggering attribute  
- [ ] When reinforcement is applied: controls of the higher level associated with the application and traceable to the pipeline/backlog  
- [ ] Reinforcement applied regardless of the explicit presence of AI (technology-neutral rule)  
- [ ] Automatic execution covered by the declared appetite and by its verified preparation does not count as a triggering attribute; failing preparation does  

:::

**Artefacts & evidence.** Record of the risk-attribute assessment attached to the classification (`classificacao-aplicacao.yaml` or minutes); table `atributo | valor | desencadeia reforço? | controlos do nível superior aplicados`.  

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Mandatory assessment; reinforcement to L2 controls when an attribute triggers it |
| L2 | Yes | Mandatory assessment; reinforcement to L3 controls when an attribute triggers it |
| L3 | Yes | Already at the highest level; the attributes require stronger upstream controls and reinforced evidence |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Classification / Design | After the initial classification or when automation/assistance with impact on the attributes is introduced | AppSec Engineer + Software Architects | Before architecture approval |

**Useful links.**
- [Minimum Controls by Risk Level](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/matriz-controlos-por-risco)
- [Risk Attributes](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/atributos-risco)

---

### US-13 - Prohibitions on risk acceptance in automation and decision support {#us-13---interdições-de-aceitação-de-risco-em-automação-e-apoio-à-decisão}

**Context.** There are situations in which the acceptance of risk (and of residual risk) is categorically prohibited, regardless of urgency, cost or the application's level. Without an explicit prohibition gate, automated decisions/actions with real impact may be accepted without effective human review, or with non-reproducible results, bypassing the formal acceptance criteria. Effective human review is review of the act or, with declared AP2 or AP3 appetite, review of the criteria and of the sample with the preparation verified ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-registo)).  

:::userstory
**Story.**   
As a **GRC/Compliance** role, I want to block any risk acceptance that falls into one of the prohibited automation/decision-support situations, so that no risk with real impact is accepted without effective human review, reproducibility and evidence.  

**Acceptance criteria (BDD).**  
- **Given** a request to accept risk (or residual risk) that involves automation or decision support  
  **When** the prohibition conditions are checked  
  **Then** the acceptance is refused if: automated action with real impact without effective human review; results that are not reproducible/not independently verifiable; absence of evidence that the controls work; significant legal/regulatory/reputational impact; or an L3 application that depends exclusively on implicit trust in the automated mechanism  

**Acceptance criteria (DoD).**  
- [ ] List of prohibition conditions checked for every acceptance decision involving automation/AI  
- [ ] Acceptance refused (and recorded as refused) whenever any prohibited condition holds  
- [ ] Evidence of the correct functioning of the controls required before any valid acceptance  
- [ ] At L3: confirmed that the decision does not depend exclusively on implicit trust in non-deterministic automation/tooling  
- [ ] The prohibitions apply before the approval authority (Policy 03 §7, or Policy 05 §6 for a control exception): a prohibited acceptance is not approved at any level  

:::

**Artefacts & evidence.** Record of the acceptance/refusal decision with the completed prohibitions checklist; entry in the GRC tool with rationale and approvers.  

> **AI note:** This story also applies to AI-supported decisions and actions. The use of AI does not by itself invalidate risk acceptance, but it conditions it when it reduces the detectability of errors, diminishes the evidentiability of decisions, introduces relevant non-determinism or executes actions with real impact without mandatory human validation. The practice is the same prohibition as in this story, with the same levels.

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Prohibitions applied; acceptance with a simplified record only outside the prohibited conditions |
| L2 | Yes | Prohibitions applied; acceptance with formal validation and recording |
| L3 | Yes | Prohibitions applied; automatic refusal if the acceptance depends on a non-deterministic mechanism or has no human review |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Validation / Risk acceptance | Request to accept risk or residual risk involving automation/AI | GRC/Compliance + AppSec Engineer | Before the acceptance is recorded |

**Useful links.**
- [Risk Acceptance Criteria](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)
- [Residual Risk Analysis](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/risco-residual)

---

### US-14 - Adoption of an alternative classification model (DRP/BIA) mapped to E/D/I {#us-14---adoção-de-modelo-de-classificação-alternativo-drpbia-mapeado-para-edi}

**Context.** The organisation may reuse an existing impact classification (DRP/BIA or another formal method) provided that it maps its results to the application development context. Reusing a DRP/BIA classification without a mapping confirmed by security analysis may import a criticality that is misaligned with the application's exposure and the nature of its data.  

:::userstory
**Story.**   
As a **GRC/Compliance** role, I want to adopt the existing DRP/BIA classification as input and map it to the L1–L3 risk level, confirming the result by security analysis, so as to avoid duplication of effort without losing rigour in application criticality.  

**Acceptance criteria (BDD).**  
- **Given** that an up-to-date DRP/BIA classification exists for the application  
  **When** it is imported and mapped (Critical→High, Important/Medium→Medium, Non-essential/Low→Low)  
  **Then** the resulting L1–L3 level is confirmed by security analysis considering exposure and the nature of the data, and divergences are recorded with both rationales  

**Acceptance criteria (DoD).**  
- [ ] DRP/BIA classification verified as up to date and matching the scope of the current application  
- [ ] DRP/BIA → L1–L3 mapping applied and confirmed by security analysis (exposure + data)  
- [ ] Multi-module applications classified per component where applicable, not only globally  
- [ ] DRP vs. security divergence recorded with both rationales and discussed with the teams involved  
- [ ] Impact classification attached/referenced (cross-link) in the versioned risk register  

:::

**Artefacts & evidence.** Risk register with import/cross-link to the DRP/BIA record; table `componente | classe DRP/BIA | nível L1–L3 | confirmação segurança | divergência/racional`.  

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Direct mapping admissible; light confirmation |
| L2 | Yes | Mapping confirmed by security analysis and recorded |
| L3 | Yes | Formal confirmation by security; classification per component when the application has several modules |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Initial classification | Existence of a DRP/BIA applicable to the application | GRC/Compliance + AppSec Engineer | Before the first release |

**Useful links.**
- [DRP/BIA Adoption](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/adopcao-drp-bia)
- [Classification Model by Axes](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/modelo-classificacao-eixos)

---

### US-15 - Production and maintenance of the central inventory with level-proportional approval authority {#us-15---produção-e-manutenção-do-inventário-central-com-autoridade-de-aprovação-proporcional}

**Context.** The central/GRC inventory (CLA-008) is the primary evidence artefact in audit; it has to be produced and kept up to date, with the approval authority proportional to the level (CLA-002) recorded per application. The existing user stories consume the central inventory but none produces it; without an up-to-date record of level, owner, review date and approving authority, the compliance evidence is not defensible in audit.  

:::userstory
**Story.**   
As a **GRC/Compliance** role, I want to maintain an up-to-date central inventory (or GRC) with the classification level, date of last review, security owner, compliance status and approval authority proportional to the level, so that the classification evidence is accessible for audit without manual preparation.  

**Acceptance criteria (BDD).**  
- **Given** that an application is classified, reclassified or changes owner  
  **When** the central inventory is updated  
  **Then** each application is listed with its current level, date of last review, owner, compliance status and approving authority (L1 Tech Lead or equivalent, L2 AppSec Engineer, L3 validation by the AppSec Engineer and approval by the CISO or equivalent; `CLA-002`, Policy 02 §6.2), accessible for audit without manual preparation  

**Acceptance criteria (DoD).**  
- [ ] Central inventory or GRC exists and records all applications with level, review date, owner and compliance status  
- [ ] Approval recorded by the authority proportional to the level (`CLA-002`, Policy 02 §6.2): L1 Tech Lead or equivalent, L2 AppSec Engineer, L3 validation by the AppSec Engineer and approval by the CISO or equivalent, dated and attributed to the responsible person  
- [ ] Inventory updated after every classification change or transfer of responsibility  
- [ ] Inventory accessible for audit without manual preparation  

:::

**Artefacts & evidence.** Central/GRC inventory; record per application `id | nível | data revisão | owner | estado conformidade | autoridade aprovadora | data aprovação`.  

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Entry in the inventory; approval by the Tech Lead or equivalent |
| L2 | Yes | Inventory with audit trail; approval by the AppSec Engineer |
| L3 | Yes | Inventory with granular tracking; validation by the AppSec Engineer and approval by the CISO or equivalent |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Governance | Initial classification, reclassification or transfer of responsibility | GRC/Compliance (maintains) + Tech Lead or equivalent (approves at L1) + AppSec Engineer (approves at L2 and L3) + Executive Management / CISO (approves at L3; Policy 02 §6.2) | Update ≤ 5 working days after the event |

**Useful links.**
- [Classification Requirements Catalogue](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/catalogo-requisitos-classificacao)
- [Review Checklist](/sbd-toe/sbd-manual/classificacao-aplicacoes/canon/checklist-revisao)

---

## 🚧 Cascade of Validation Gates (US-05 in Context) {#-cascata-de-gates-de-validação-us-05-em-contexto}

Validation before go-live is implemented through a cascade of sequential gates, each verifying specific security dimensions in distinct chapters. Failure at any gate blocks promotion to production.

<Passos>

1. Gate 1 · Requirements & Risk (Ch. 01)
2. Gate 2 · Security Requirements (Ch. 02)
3. Gate 3 · Dependencies & SBOM (Ch. 05)
4. Gate 4 · CI/CD Artefacts (Ch. 07)
5. Gate 5 · Infrastructure & Containers (Ch. 08/09)
6. Gate 6 · Deploy & Monitoring (Ch. 11/12)
7. Production deploy authorised, with the approval recorded in the central audit trail (Ch. 14)

</Passos>

| Gate | Responsible | Validates | Blocks if |
|---|---|---|---|
| Gate 1 · Requirements & Risk (Ch. 01) | QA + AppSec Engineer | ✓ Risk classification assigned (L1/L2/L3)<br/>✓ Controls applicable to the level identified in the catalogues<br/>✓ Expected threats mapped (STRIDE, MITRE ATT&CK) at L2/L3; optional at L1 (US-06)<br/>✓ No unapproved residual risk exception pending | Residual risk > approved threshold or pending exceptions |
| Gate 2 · Security Requirements (Ch. 02) | AppSec Engineer | ✓ Functional + security requirements complete<br/>✓ Exception management: all exceptions have approval + SLA<br/>✓ Requirement ↔ test ↔ evidence tracking complete | Incomplete requirements or exceptions without approval |
| Gate 3 · Dependencies & SBOM (Ch. 05) | DevOps + AppSec Engineer | ✓ Complete SBOM in CycloneDX/SPDX (all dependencies listed)<br/>✓ Vulnerability scan: no finding above the threshold of the level without mitigation or exception (Policy 17 §4.1)<br/>✓ CVEs with risk > threshold have documented mitigation/exception<br/>✓ Dependencies verified in reputable repositories | Finding above the threshold of the level without mitigation or exception, or incomplete SBOM |
| Gate 4 · CI/CD Artefacts (Ch. 07) | DevOps + AppSec Engineer | ✓ CI/CD pipeline: versioned, audited, secrets in a manager<br/>✓ Signing & provenance of artefacts (in-toto, Cosign)<br/>✓ Integrated security tests (SAST, dependency scanning, SBOM)<br/>✓ Audit logs of every deploy collected and retained | Unaudited pipeline or unsigned artefacts |
| Gate 5 · Infrastructure & Containers (Ch. 08/09) | DevOps + Architects | ✓ IaC versioned, approved, tested (Terraform, Helm, CloudFormation)<br/>✓ Container images: secure base, SBOM, scanning, signed<br/>✓ Runtime policies (OPA/Kyverno) active and blocking at L2/L3<br/>✓ Network policies and RBAC configured | Unsigned image or inactive policies |
| Gate 6 · Deployment & Monitoring (Ch. 11/12) | DevOps + AppSec Engineer + SRE | ✓ Only signed artefacts are promoted<br/>✓ Staging environment validated (tests + approvals completed)<br/>✓ Monitoring + alerts activated pre-deploy (logs, metrics, events)<br/>✓ Incident playbook documented and tested<br/>✓ Formal approval recorded (signature, timestamp, audit trail) | Inactive monitoring or undocumented approval |

**Critical Characteristics of the Cascade:**
- **Sequential:** Each gate is a prerequisite for the next (failure at gate N blocks gate N+1)
- **Distributed:** Each gate is owned by a specific chapter, but overseen by centralised AppSec (Ch. 14)
- **Auditable:** All decisions and approvals are recorded with timestamp and responsible person
- **Proportional:** the thresholds and the formalisation of each gate grow with the level (Policy 17 §4). At L1, the gates that the policy requires to block at that level do block; signing of artefacts and images is recommended at L1 and mandatory from L2
- **Traceable:** Gate 6 (Ch. 11/12) feeds the tracking matrix in Ch. 14 for evidence of compliance

---

## 📑 Expected artefacts (per phase) {#-artefactos-esperados-por-fase}

| Phase         | Artefact                          | Who produces it         | Where it lives                  | Minimum evidence                              |
|--------------|------------------------------------|---------------------|----------------------------|-----------------------------------------------|
| Start       | `classificacao-aplicacao.yaml`     | Developer / Scrum Master / Team Lead     | Repo `security/`           | Commit + AppSec Engineer review |
| Planning  | `matriz-controlos.md`              | Developer / Scrum Master / Team Lead     | Backlog / wiki             | referenced requirements (Ch. 02); AppSec approved |
| Review      | `classificacao-revisao.md`         | AppSec Engineer      | Repo `docs/`               | Dated issue/minutes; justified decision |
| Release      | `checklist-go-live.md`             | QA                  | Pipeline CI/CD             | Formal approval by the AppSec Engineer + Management (L3) |
| Operation     | `risco-residual.md`                | GRC/Compliance    | GRC tool / repo      | Owner + TTL + closure criteria; approval |
| Periodic    | `classificacao-revisao-anual.md` (L1), `semestral.md` (L2), `trimestral.md` (L3) | AppSec Engineer + GRC/Compliance | Docs repo / GRC | Review date, keep/change justification, next date |
| Acceptance    | `aceitacoes-risco.md` with TTL      | GRC/Compliance    | GRC tool / repo      | TTL defined, owner, closure criterion, alerts |
| Artefacts   | `artefactos-tecnicos.md`           | DevOps/SRE + Architects | Repo `platform/docs` | Classification per artefact, REQ tracking, AppSec approval |
| Continuous     | `kpi-classificacao-YYYY-MM.md`    | GRC/Compliance    | Dashboard / Reporting repository | `CLA-K01` to `CLA-K06`, time series, alerts, recommendations |
| Governance   | `politicas-organizacionais.md` (4 policies) | GRC/Compliance + AppSec | Docs / Wiki / Policy | Executive Management approval, training + attestation, audit |

> **Canonical evidence format** (suggestion): `id`, `data`, `eixos` (E/D/I), `nível`, `decisão`, `owner`, `ligações` (issues/PRs), `aprovadores`, `expiração` (if applicable).

---

## 📊 L1–L3 proportionality matrix {#-matriz-de-proporcionalidade-l1l3}

| Practice / Story                                 | L1 | L2 | L3 | Observations |
|-------------------------------------------------|----|----|----|-------------|
| US-01 - Initial classification                    | ✔  | ✔  | ✔  | AppSec validation mandatory at L2/L3 |
| US-02 - Applying the matrix (with Ch. 02 requirements)        | ✔  | ✔  | ✔  | REQ traceability to Ch. 02 |
| US-03 - Review upon relevant change          | ✔  | ✔  | ✔  | Event-based, cascades to US-02/US-06; at L3, trigger check at the planning of each iteration (Policy 04 §7) |
| US-04 - Residual risk                           | ✔ (simplified record) | ✔ | ✔  | Approval authority of Policy 03 §7; Executive Management/CISO also at L3 |
| US-05 - Go-live validation                        | ✔ | ✔ | ✔  | AppSec + Management approval at L3 |
| US-06 - Threat mapping                    | (optional) | ✔ | ✔  | Architect validation; escalates critical risk |
| **US-07 - Periodic time-based review**        | ✔  | ✔  | ✔  | Cadence: 12m / 6m / 3m (mandatory at all levels) |
| **US-08 - Acceptance with TTL**                    | ✔ (simplified record) | ✔ | ✔  | Approval authority and expiry of Policy 03 §7–§8; TTL of Policy 05 §7; re-approval mandatory |
| US-09 - Classification of technical artefacts    | ✔ | ✔ | ✔  | Applies Ch. 07/08/09 controls; Architects validate |
| **US-10 - KPIs and Reporting**                    | ✔ (basic) | ✔ | ✔  | Cadence per level of Policy 35 §5 (management: yearly, half-yearly, quarterly) |
| **US-11 - Formal Organisational Policies**   | ✔ (simplified) | ✔ | ✔  | 4 mandatory policies (simplified at L1); training + audit |
| US-12 - Reinforcing controls by risk attributes | ✔ | ✔ | ✔ | Mandatory assessment; reinforcement to the next level up when an attribute triggers it |
| US-13 - Prohibitions on risk acceptance in automation | ✔ | ✔ | ✔ | Prohibitions checked before the approval authority; at L3, refusal if the decision depends only on trust in the automated mechanism |
| US-14 - Adoption of a DRP/BIA classification | ✔ (if adopted) | ✔ (if adopted) | ✔ (if adopted) | Applies when the organisation reuses a DRP/BIA classification; confirmation by security analysis, formal at L3 |
| US-15 - Central inventory with proportional approval | ✔ | ✔ | ✔ | `CLA-008`; per-level approval under `CLA-002` |

---

## 📝 Operational recommendations {#-recomendações-operacionais}

- Integrate risk classification from the project kick-off.  
- Reassess the classification upon change and by calendar.  
- Keep the documentation versioned and traceable in a controlled repository.  
- Map requirements directly to the Ch. 02 requirements in the backlog.  
- Require TTL/expiry on all risk acceptances.  
- Validate proportionality at go-live and document evidence.  
- Consolidate organisational KPIs for *compliance* and continuous improvement.  
- Align practices with the organisational policies on classification, exceptions and periodic review.
