---
id: legal
title: Legal
sidebar_label: ⚖️ Legal
description: What SbD-ToE requires to exist on the Legal side
tags: [juridico, legal, contratos, dpo, responsabilidades]
sidebar_position: 11.7
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/legal.md
  source_sha256: 5fa2319b8167dbc9dc2022f86fcd1a5d51960203094410e8f7bca134b0643aea
  source_commit: 55bf92594d7de870c826a6afceefa34e7cfd6074
  target_sha256: 9d49d53c7379dde015855bc2a17e420389ca01fff3cdd1dee8886b30ef0ec192
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, eu_ai_system, papel_suporte, practitioner_manual, risk_level, role_juridico, role_juridico_dpo, role_procurement, sbdtoe_sbd, slug_threat_modeling, validation_evaluation]
  glossary_sha256: b702989a6b038d522a70dc73ccba3d5ed23f3808e66a9b08824e77a38de7b779
  translated_at: 2026-12-08T12:44:29Z
  stamped_at: 2026-12-08T12:44:29Z
  reviewed_by: null
---

# Legal

## Overview {#visão-geral}

Legal is another domain of the organisation. The Manual does not say how Legal drafts; it says what must exist: security clauses in contracts, legal validation where the risk level requires it, and the DPO where there is personal data.

It is a frequent partner of GRC / Compliance, but it is a role of its own: drafting and validating clauses is a competence that GRC does not claim.

### Key Responsibilities {#responsabilidades-principais}
- Integrate the security clauses into contracts with suppliers and contractors
- Validate clauses on data handling, location and *audit rights* with AI model suppliers
- Through the DPO, independently validate the privacy analysis at L3

**Specialisation:** Legal (DPO), the data protection officer, who may be external.

### Organisational Context {#contexto-organizacional}
The contract is where a supplier's obligation is born. Without clauses, the Manual has no way to ask those who deliver from outside for demonstrable alignment.

## Regulatory Framework {#enquadramento-regulatório}

Supports:
- **GDPR**: Contracts with processors (Art. 28) and independence of the DPO (Art. 38)
- **DORA**: Contractual arrangements with ICT third parties
- **AI Act**: Contractual responsibilities along the AI system value chain

---

## Activities by Chapter {#atividades-por-capítulo}

### Ch. 03 - Threat Modelling {#cap-03---threat-modeling}
Through the DPO, independently review the LINDDUN analysis at L3.

### Ch. 14 - Governance and Contracting {#cap-14---governança-e-contratação}
Include SbD-ToE clauses in contracts and the minimum clauses of contracts with AI model suppliers.

**User Stories:**
- [US-02: Contractual security clauses](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-02---cláusulas-contratuais-de-segurança) - Supplier compliance (with Procurement)
- [US-21: Contracting AI model suppliers](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-21) - Legally and technically sustainable use (with GRC / Compliance and Procurement)

---

## Chapter References {#referências-aos-capítulos}

For full context and framing:

- [Ch. 03 - Threat Modelling](/sbd-toe/sbd-manual/threat-modeling/intro)
- [Ch. 14 - Governance and Contracting](/sbd-toe/sbd-manual/governanca-contratacao/intro)
