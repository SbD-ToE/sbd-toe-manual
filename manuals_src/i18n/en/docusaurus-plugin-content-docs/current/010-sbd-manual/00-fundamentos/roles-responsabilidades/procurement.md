---
id: procurement
title: Procurement
sidebar_label: 🛒 Procurement
description: What SbD-ToE requires to exist on the Procurement side
tags: [procurement, fornecedores, contratacao, responsabilidades]
sidebar_position: 11.5
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/procurement.md
  source_sha256: 84f5ae7717fbd971988280d1ac3cc3acc61c49befc540b13c92b6a43b0587200
  source_commit: ab0e9e052026b460346119034c613ffca94c4259
  target_sha256: e79bbb5dd8483f9962d79d80a6e91ef24b030bc96ea880c16e6735814a5c628c
  engine: claude-opus-5-5
  prompt_sha256: 08d32de4a4f6d574fc1f0eafc6b83ac308535546bb6b11a18a339b25053005c0
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, practitioner_manual, risk_level, role_juridico, role_procurement, sbdtoe_sbd, validation_evaluation]
  glossary_sha256: 0d45a996d228262669518d282b89cd2a1801d4d8026e195131d24d26854aafdb
  translated_at: 2026-11-27T19:36:47Z
  stamped_at: 2026-11-27T19:36:47Z
  reviewed_by: null
---

# Procurement

## Overview {#visão-geral}

Procurement is **another domain of the organisation**. The Manual does not say how Procurement negotiates; it says what must exist before a supplier comes in: security validation, clauses in the contract, periodic reassessment.

### Key Responsibilities {#responsabilidades-principais}
- Execute the formal supplier validation flow (questionnaire → AppSec analysis → approval)
- Ensure, with Legal, that contracts include the security clauses
- Coordinate the periodic reassessment of suppliers and the escalation of critical incidents
- Take part in contracting AI model providers, with GRC / Compliance

**Specialisation:** *Procurement Officer*, who executes the validation flow.

### Organisational Context {#contexto-organizacional}
Third-party risk management is an express obligation in **DORA** (ICT third-party risk) and **NIS2** (supply chain security). The decision and the record stay with GRC / Compliance; executing the purchasing flow belongs to Procurement.

## Regulatory Framework {#enquadramento-regulatório}

Supports:
- **DORA**: ICT third-party risk management
- **NIS2**: Supply chain security
- **CRA**: Due diligence on third-party components

---

## Activities by Chapter {#atividades-por-capítulo}

### Ch. 14 - Governance and Contracting {#cap-14---governança-e-contratação}
Execute **supplier validation** before onboarding, include SbD-ToE clauses in contracts and **reassess suppliers** at the cadence of the risk level.

**User Stories:**
- [US-02: Contractual security clauses](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-02---cláusulas-contratuais-de-segurança) - Supplier compliance (with Legal)
- [US-06: Execution of the formal supplier validation flow](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-06---execução-de-fluxo-formal-de-validação-de-fornecedores) - Minimum requirements before onboarding
- [US-14: Continuous reassessment and rotation of suppliers post-onboarding](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-14---reavaliação-contínua-e-rotação-de-fornecedores-pós-onboarding) - Periodic re-approval (with AppSec Engineer)
- [US-21: Contracting AI model providers](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-21) - Minimum clauses for AI providers (with GRC / Compliance and Legal)

---

## Chapter References {#referências-aos-capítulos}

For full context and framing:

- [Ch. 14 - Governance and Contracting](/sbd-toe/sbd-manual/governanca-contratacao/intro)
