---
id: ciclo-vida-risco
title: Risk Classification Lifecycle
sidebar_position: 2
tags: [tipo:ciclo, tema:revisao, classificacao, eventos]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/01-classificacao-aplicacoes/addon/02-ciclo-vida-risco.md
  source_sha256: d0eb767442c4f0668ac69359b14217a5b761940b93097f1bdc8cc35dfaa99f79
  source_commit: 256f441240c3cf9fd9940af614a2f6c31f68c120
  target_sha256: eb800242c4ab42a922b78d56964f57dc2900ab0e9556f70d5ad815021291829e
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, cycle_iteration, eu_startups, evidenciabilidade, lifecycle_phase, mapping, maturity, papel_suporte, sbdtoe_sbd, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 5e0e80884c201a1c98c7d8a20b19b2c6b95f8b75d3e7c1f4d3aaec4b82d1a150
  translated_at: 2026-12-08T12:44:43Z
  stamped_at: 2026-12-08T12:44:43Z
  reviewed_by: null
---

<!--template: sbdtoe-core -->

# Risk Classification Lifecycle

Risk management in software is an iterative process that accompanies the whole application lifecycle.

In SbD-ToE, risk is treated as a single concept, whose relevance and severity may vary over time as a result of technical, organisational or process changes.  
Identifying, reassessing and treating risks in their context keeps the controls applied proportional and justified.

This file describes the minimum practices for integrating risk classification and reassessment into the application lifecycle.

---

## 📅 Integration by Lifecycle Phase {#-integração-por-fase-do-ciclo-de-vida}

| Phase                     | Risk Management Actions                                                                 |
| ------------------------ | ---------------------------------------------------------------------------------------- |
| Planning / Requirements | Initial identification of risks based on impact, data, exposure, planned architecture and process assumptions |
| Design / Architecture     | Preliminary assessment of the risks and their **attributes**; mapping to architecture controls |
| Development          | Reassessment of existing risks against new functionality; validation of assumptions and control requirements |
| Testing / Validation       | Confirmation that the defined controls are applied; verification of evidence and pre-release risk review |
| Release / Operations    | Formal recording of residual risk acceptance; continuous monitoring and regression detection |

> 📌 In every phase, changes in the **attributes of the risk** (e.g. detectability, evidentiability or reproducibility) must trigger explicit reassessment.

---

## 📅 Triggers for Risk Reassessment {#-triggers-para-reavaliação-de-risco}

Risk must be reassessed whenever any event occurs that changes its profile or attributes, namely:

- Introduction of new relevant functionality or flows;
- Changes to the architecture (e.g. new API exposure, external integrations, change of trust boundaries);
- Changes in the legal, regulatory or contractual context;
- Introduction or modification of automation or decision-support mechanisms (including AI), when these change validation, evidence or reproducibility assumptions;
- Detection of critical or recurring vulnerabilities;
- Relevant results from audits, security tests or independent assessments.

---

## 👥 Responsibilities Throughout the Cycle {#-responsabilidades-ao-longo-do-ciclo}

| Role                  | Responsibilities in risk management                                                |
| ---------------------- | ----------------------------------------------------------------------------------- |
| Product Owner          | Assess the impact of the risk on the business and on prioritisation                                 |
| Architecture / Dev Lead | Apply the risk model, identify changes in attributes and propose controls   |
| Sec / AppSec           | Validate the classification, the applied controls and the residual risk                          |
| Operations Team    | Monitor risk at runtime and detect regressions in controls or context            |

> ✅ Risk decisions and reviews must always be **recorded, assigned to responsible persons and traceable**.

---

## 🛠️ Supporting Mechanisms {#️-mecanismos-de-suporte}

Operationalising the risk lifecycle can be supported by:

- Integration of the classification and risk status into backlog tools (e.g. Jira);
- Versioned recording of risks, assumptions and decisions (e.g. YAML or Markdown in Git);
- Risk dashboards based on objective metrics and transparent scoring;
- Explicit risk validation gates in CI/CD pipelines, proportional to the L1–L3 level.

---

## ⚖️ Link with the L1–L3 Thresholds {#️-ligação-com-os-limiares-l1l3}

The risk classification lifecycle must be applied proportionally to the application's criticality level:

- At all levels, reassessment is mandatory by event (significant change in architecture, data, exposure or process, or a relevant incident), completed within a maximum of 30 days (`CLA-006`; [Policy 04 §4](/sbd-toe/assets/policies/policy-revisao-periodica-risco#4-revisão-event-based---triggers-obrigatórios)), and by calendar, with the minimum cadence of [Policy 04 §3.1](/sbd-toe/assets/policies/policy-revisao-periodica-risco#31-cadências-mínimas-obrigatórias) (`CLA-005`);
- For L1 applications, the minimum cadence is 12 months;
- For L2 applications, it is 6 months;
- For L3 applications, it is 3 months, and the occurrence of triggers is checked in the planning of each iteration (Policy 04 §7).

This proportionality allows a balance between rigour, operational cost and effectiveness.

---

## 🚀 Recommendations for Maturity {#-recomendações-para-maturidade}

- Formalise cyclical risk reassessment through a checklist, workflow or policy;
- Explicitly monitor residual risk over time;
- Integrate risk decisions with the audit record (*audit trail*);
- Involve non-technical decision-makers whenever the risk has legal, reputational or strategic impact.

