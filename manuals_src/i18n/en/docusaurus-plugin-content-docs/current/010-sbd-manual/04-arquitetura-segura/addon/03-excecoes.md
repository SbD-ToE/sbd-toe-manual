---
id: excecoes
sidebar_position: 3
title: Exceptions to Secure Architecture Requirements
description: Specifics of exception management in the context of the secure architecture requirements (ARC-001..015)
tags: [exceções, arquitectura, risco, rastreabilidade, adr]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/04-arquitetura-segura/addon/03-excecoes.md
  source_sha256: 76358d6d4163fe60f5b49c682f2ec3eb3fc675ef0da91065b7ca8e40f5aa66b5
  source_commit: 1e8eca477d725201eac56e38a7e5370c9e6f0999
  target_sha256: 5ef1f9571f0218d2a32dbe826677db0015192684d51c05febbd7ed8e8110cff6
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, gap_family, normative_empirical, requirement_runtime, risk_level, threat, traceability]
  glossary_sha256: 71670370741a8945f1564c84034a8c0edc6565786841dba3b509606aa1f8d35a
  translated_at: 2026-12-08T12:45:35Z
  stamped_at: 2026-12-08T12:45:35Z
  reviewed_by: null
---

# Exceptions to Secure Architecture Requirements

> The base process, approval authorities, mandatory fields, chain of authority and lifecycle are defined in **Ch. 14 - `addon/12-processo-excecoes.md`**. This file defines only the specifics of this domain.

---

## Scope {#âmbito}

Exceptions to requirements of the architecture catalogue: `ARC-001` to `ARC-015`.

---

## Triggers specific to this domain {#triggers-específicos-deste-domínio}

- phased migration between environments or architectures with a bounded window of non-compliance and a completion plan;
- integration of a legacy or third-party component with no possibility of architectural modification within the scope of the project;
- cost of architectural refactoring disproportionate to the effective risk level of the context (L1);
- architecture decision documented in an ADR with explicit and approved risk acceptance.

---

## Identification of the affected requirement {#identificação-do-requisito-afectado}

- canonical ID from the catalogue (e.g. `ARC-003`, `ARC-008`);
- operational tag (e.g. `SEC-L2-ARC-003`);
- reference to the associated ADR, if one exists.

---

## Integration with architectural traceability {#integração-com-rastreabilidade-arquitectural}

Exceptions to ARC requirements must be reflected in the traceability matrix (`06-rastreabilidade.md`), with:

- identification of the threat not mitigated by the missing control;
- reference to the ADR that documents the decision and the conditions for reversal;
- expiry date aligned with the architecture plan.

Exceptions not recorded in the traceability matrix are treated as a coverage gap.

---

## Normative alignment {#alinhamento-normativo}

- ISO/IEC 27001:2022 §6.1.3 f) - approval by the risk owners and acceptance of the residual risks
- OWASP SAMM Governance - recording and lifecycle of exceptional decisions

---

## Cross-references {#referências-cruzadas}

| Document | Relation |
|---|---|
| `01-catalogo-requisitos.md` | Catalogue ARC-001..015 - requirements that may have exceptions |
| `06-rastreabilidade.md` | Traceability matrix where the exception is recorded |
| Ch. 14 - `addon/12-processo-excecoes.md` | Canonical exception management process |
