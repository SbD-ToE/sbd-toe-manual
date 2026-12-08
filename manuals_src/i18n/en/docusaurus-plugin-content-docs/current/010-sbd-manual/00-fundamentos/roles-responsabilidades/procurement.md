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
  source_sha256: eeb59e6186c7eaad27c9e16432e3579e96f93a88b6918762c0d8b672a3735266
  source_commit: 55bf92594d7de870c826a6afceefa34e7cfd6074
  target_sha256: 9dc0ecc8fdcf14f87c45451c7ec4819d46bbd96d482cdf331dd8771a1d6c2fdf
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, practitioner_manual, risk_level, role_juridico, role_procurement, sbdtoe_sbd, validation_evaluation]
  glossary_sha256: 0d45a996d228262669518d282b89cd2a1801d4d8026e195131d24d26854aafdb
  translated_at: 2026-12-08T12:44:32Z
  stamped_at: 2026-12-08T12:44:32Z
  reviewed_by: null
---

# Procurement

## Overview {#visão-geral}

Procurement is another domain of the organisation. The Manual does not say how Procurement negotiates; it says what must exist before a supplier comes in: security validation, clauses in the contract, periodic reassessment.

### Key Responsibilities {#responsabilidades-principais}
- Execute the formal supplier validation flow (questionnaire → AppSec analysis → approval)
- Ensure, with Legal, that contracts include the security clauses
- Coordinate the periodic reassessment of suppliers and the escalation of critical incidents
- Take part in contracting AI model suppliers, with GRC / Compliance

**Specialisation:** *Procurement Officer*, who executes the validation flow.

### Organisational Context {#contexto-organizacional}
Third-party risk management is an express obligation in DORA (ICT third-party risk) and NIS2 (supply chain security). The decision and the record stay with GRC / Compliance; executing the purchasing flow belongs to Procurement.

## Regulatory Framework {#enquadramento-regulatório}

Supports:
- **DORA**: ICT third-party risk management
- **NIS2**: Supply chain security
- **CRA**: Due diligence on third-party components

---

## Activities by Chapter {#atividades-por-capítulo}

### Ch. 14 - Governance and Contracting {#cap-14---governança-e-contratação}
Execute supplier validation before onboarding, include SbD-ToE clauses in contracts and reassess suppliers at the cadence of the risk level.

**User Stories:**
- [US-02: Contractual security clauses](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-02---cláusulas-contratuais-de-segurança) - Supplier compliance (with Legal)
- [US-06: Execution of the formal supplier validation flow](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-06---execução-de-fluxo-formal-de-validação-de-fornecedores) - Minimum requirements before onboarding
- [US-14: Continuous reassessment and rotation of suppliers post-onboarding](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-14---reavaliação-contínua-e-rotação-de-fornecedores-pós-onboarding) - Periodic re-approval (with AppSec Engineer)
- [US-21: Contracting AI model suppliers](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-21) - Minimum clauses for AI providers (with GRC / Compliance and Legal)
- [US-24: Cryptographic dependencies on suppliers and external services](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-24) - Owner and interface of each external dependency; CBOM or cryptographic declaration from the supplier at L3

---

## Chapter References {#referências-aos-capítulos}

For full context and framing:

- [Ch. 14 - Governance and Contracting](/sbd-toe/sbd-manual/governanca-contratacao/intro)
