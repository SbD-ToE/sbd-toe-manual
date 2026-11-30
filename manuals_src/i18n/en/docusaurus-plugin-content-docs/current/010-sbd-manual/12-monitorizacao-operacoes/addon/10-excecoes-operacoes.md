---
id: excecoes-operacoes
title: Exceptions in Monitoring and Operations
sidebar_position: 10
description: Specifics of exception management in the context of monitoring and operations - alert silencing, log retention and regulatory implications
tags: [exceções, operacoes, monitorizacao, alertas, retencao, DORA, NIS2, SIEM]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/addon/10-excecoes-operacoes.md
  source_sha256: 4390494e8dd813065cccd9ef0f641c388831595235bb7e5e93ee104567f059ac
  source_commit: f764b73b1c264eb2cd608933ab269c4ec81be6a9
  target_sha256: 4be0d9fb97d006c86d3bdc171d65c60078d37478d5295cd10a158f87ab5bdc11
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, avaliacao, eu_ai_high_risk_system, eu_ai_system, framework_source_corpus, practitioner_manual, requirement_runtime, risk_level, validation_evaluation]
  glossary_sha256: 99e0d8587c7733c5c6dc374a84d95e5ca9b4bffd25c4838cac143ed3a2e2ab05
  translated_at: 2026-11-27T22:28:07Z
  stamped_at: 2026-11-27T22:28:07Z
  reviewed_by: null
---

# Exceptions in Monitoring and Operations

> The base process, mandatory fields, chain of authority and lifecycle are defined in **Ch. 14 - `addon/12-processo-excecoes.md`**; the approval authorities and deadlines are those of [Policy 05](/sbd-toe/assets/policies/policy-gestao-excecoes) (§6 and §7). This file defines only the specifics of this domain.

---

## Scope {#âmbito}

Exceptions to requirements of the monitoring and operations catalogue: `OPS-001` to `OPS-015`. Two scenarios have relevant specifics: alert silencing (OPS-005) and log retention below the regulatory minimum (OPS-003).

---

## Triggers specific to this domain {#triggers-específicos-deste-domínio}

- an alert temporarily silenced due to scheduled maintenance, excessive false-positive noise, or technical inability to respond within a defined period (OPS-005);
- log retention below the minimum defined in the policy or required by regulation - due to storage constraints, cost or conflict with another legal obligation (OPS-003);
- a log source not integrated into the SIEM due to technical incompatibility or the absence of a connector, with alternative monitoring as compensation (OPS-004);
- an alert response SLA that cannot be met for a given type of event due to a lack of operational capacity, with a reinforcement plan (OPS-006).

---

## Alert silencing - specific requirements {#alert-silencing---requisitos-específicos}

Alert silencing is the highest-risk scenario in this domain: it removes active visibility without leaving automatic evidence. Every silencing exception requires:

- precise identification of the silenced alert (ID, rule, source);
- technical justification of the impossibility of keeping the alert active;
- a silencing period with a mandatory end date - no permanent silencing;
- a compensating visibility control active during the period (e.g. periodic manual review, alternative alert, manual monitoring of the source);
- notification to the person responsible for operational security (SOC lead or equivalent).

Silenced alerts without an end date or without a compensating control are treated as non-compliance.

---

## Log retention - regulatory implications {#retenção-de-logs---implicações-regulatórias}

Below an applicable statutory minimum there is no exception to OPS-003: the statutory minimum prevails (Policy 29 §7), e.g. at least six months for the logs of high-risk AI systems (AI Act, Articles 19(1) and 26(6)). Exceptions with retention below the period set by the entity in its risk assessment (DORA; NIS2, where applicable) or below the internal policy, but never below the statutory minimum, have implications that go beyond technical approval:

- the chain of authority must include legal or compliance validation, not only AppSec;
- the exception must reference the regulatory requirement or the entity's period that is being reduced;
- the maximum time limit is the lower of the ceiling of Policy 05 §7 and what the regulatory risk allows.

---

## Additional mandatory fields (operations) {#campos-adicionais-obrigatórios-operações}

| Field | Mandatory | Notes |
|---|---|---|
| Affected source / system | Yes | Component, application or infrastructure |
| Silenced alert / rule (if applicable) | Conditional | Mandatory in OPS-005 exceptions |
| Effective retention period vs. required minimum | Conditional | Mandatory in OPS-003 exceptions |
| Regulation or policy compromised | Conditional | Mandatory in exceptions with a regulatory implication |
| Compensating visibility control | Yes | Mechanism active during the exception window |

---

## Cross-references {#referências-cruzadas}

| Document | Relation |
|---|---|
| `00-catalogo-requisitos.md` | OPS-001..015 catalogue - requirements that may have exceptions |
| `03-alertas-eventos-criticos.md` | Alerts that may be the object of silencing with an exception |
| `08-matriz-controles-por-risco.md` | Controls matrix by risk level |
| Ch. 14 - `addon/12-processo-excecoes.md` | Canonical exception management process |
