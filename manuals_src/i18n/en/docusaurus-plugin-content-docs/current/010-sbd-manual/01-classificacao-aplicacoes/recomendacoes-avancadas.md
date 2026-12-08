---
id: recomendacoes-avancadas
title: Advanced Recommendations for Risk Classification
tags: [canon, recomendacoes, maturidade, risco]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/01-classificacao-aplicacoes/recomendacoes-avancadas.md
  source_sha256: 272eec717a795b2e8423887d98182e0df76dac0efc3efa27adbf7be03bced13f
  source_commit: 256f441240c3cf9fd9940af614a2f6c31f68c120
  target_sha256: 700bcaffed72e6dcf60cec50c0d1168e9f87c76fe637dec0f948257a9b5aa7bf
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, avaliacao, chapter_role, cycle_iteration, lifecycle_phase, maturity, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 36b628017c63c0ca6ade3a720fb30cbb17b1661954180f6fe3f4080f23ca0cc3
  translated_at: 2026-12-08T12:45:02Z
  stamped_at: 2026-12-08T12:45:02Z
  reviewed_by: null
---


# Advanced Recommendations - Risk Management

This annex brings together recommended, non-mandatory practices for organisations that want greater maturity and auditability in risk management applied to the software lifecycle. They complement the mandatory practices of Chapter 01 and may be adopted progressively, depending on:

- The applicable regulatory context;
- The organisation's risk appetite and tolerance;
- The intended maturity level (e.g. ISO 27001, SOC 2, PCI-DSS);
- The strategic objectives for visibility and governance.

---

## 1. Integration with GRC Tools {#1-integração-com-ferramentas-de-grc}

- Integrate the risk classification and acceptance model with the organisation's corporate GRC (Governance, Risk & Compliance) tool.
- Integration aligns technical decisions with organisational risks, supports internal and external audits and centralises the traceability of decisions.

---

## 2. Structured Risk Acceptance Justifications {#2-justificativas-estruturadas-de-aceitação-de-risco}

- Adopt a formal model of informed risk acceptance, with the following minimum fields:
  - Description and impact of the risk;
  - Reason for acceptance;
  - Alternatives considered;
  - Compensations applied (if any);
  - Person responsible for the decision and temporal validity;
- It must be versioned, traceable and auditable.

---

## 3. SLA for Risk Classification Review {#3-sla-para-revisão-da-classificação-de-risco}

- The maximum deadlines for reviewing the classification (L1 12 months, L2 6 months, L3 3 months) are mandatory under `CLA-005` and [Policy 04 §3.1](/sbd-toe/assets/policies/policy-revisao-periodica-risco#31-cadências-mínimas-obrigatórias).
- The advanced practice is to automate the alerts for upcoming or overdue reviews and the corresponding tasks in the security backlog.

---

## 4. Decision Support with Risk Visualisation {#4-suporte-à-decisão-com-visualização-de-risco}

- Use visualisation tools for:
  - Heat matrices (heatmaps) per application or team;
  - Dashboards cross-referencing risk vs control applied;
  - Visual alerts for expired classifications.
- Visualisation facilitates communication with management, audit and non-technical stakeholders.

---

## 5. Versioning and Auditing of Classifications {#5-versionamento-e-auditoria-de-classificações}

- Keep a historical record of all classifications with:
  - Timestamp and author;
  - Reason for the change;
  - Cross-reference to the release or technical change;
  - (Optional) Digital hash for integrity verification.
- The history supports the demonstration of compliance with ISO 27001, SOC 2, NIS2 and similar frameworks.

---

## 6. Alignment with the Organisation's Risk Appetite {#6-alinhamento-com-apetite-ao-risco-da-organização}

- Define risk levels (L1/L2/L3) aligned with the organisation's formal appetite.
- This allows:
  - Customisation by application type (e.g. SaaS, internal, regulated);
  - Support for the budgetary prioritisation of controls;
  - Coherence between accepted risk and security investment.

---

## 7. Cross-Review between Teams (Peer Review) {#7-revisão-cruzada-entre-equipas-peer-review}

- Establish a process for cross-validation of classifications by other teams (e.g. between products, AppSec, architecture).
- Cross-validation reduces individual bias and makes classifications more consistent across teams.

---

## 8. Specialised Technical Training {#8-formação-técnica-especializada}

- Include in training plans:
  - Technical risk assessment applied to the SDLC;
  - Reading and interpreting the classification axes;
  - Documentation and traceability for audits.
- Preferably linked to the training tracks by profile defined in Ch. 13.

---

## 📌 Final Note {#-nota-final}

The adoption of these practices may be gradual, according to the organisation's capacity and the applicable regulatory requirements.
