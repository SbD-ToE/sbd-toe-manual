---
id: excecoes-deploy
title: Exceptions in Secure Deployment
sidebar_position: 9
description: Specifics of exception management in the context of secure deployment - emergency deploy, break glass and deviations from promotion gates
tags: [exceções, deploy, emergency, break-glass, gates, aprovacao, rollback]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/addon/09-excecoes-deploy.md
  source_sha256: cff4809c093852f868305d18dad54ef8ffd307b54db61e6b008e39ef58aa2e06
  source_commit: f764b73b1c264eb2cd608933ab269c4ec81be6a9
  target_sha256: 8362bbe0fdfaa2889fff41226cce22ad9ac81e3934d8373206eb5d2e518d2fcd
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, provenance, validation_evaluation]
  glossary_sha256: eb5d40cea34081fe65eca08010d3048ec0704af947e3e5f070d727bc0061cf5e
  translated_at: 2026-11-27T22:28:04Z
  stamped_at: 2026-11-27T22:28:04Z
  reviewed_by: null
---

# Exceptions in Secure Deployment

> The base process, mandatory fields, chain of authority and lifecycle are defined in **Ch. 14 - `addon/12-processo-excecoes.md`**; the approval authorities and deadlines are those of [Policy 05](/sbd-toe/assets/policies/policy-gestao-excecoes) (§6 and §7). This file defines only the specifics of this domain.

---

## Scope {#âmbito}

Exceptions to requirements of the secure deployment catalogue: `DPL-001` to `DPL-009`. This includes the emergency deploy (break glass) scenario as a case of immediate exception with post-facto evidence.

---

## Triggers specific to this domain {#triggers-específicos-deste-domínio}

- an emergency deployment (critical hotfix, response to an incident in production) that cannot wait for the normal approval and gates process - "break glass" (DPL-001, DPL-003);
- an artefact without verifiable provenance in a disaster recovery context where the normal pipeline is unavailable (DPL-002);
- staging not sufficiently representative of production for a given type of validation, with documented technical justification (DPL-007);
- rollback not testable for a given legacy component - with operational compensation (DPL-005);
- progressive deployment architecturally unfeasible for a specific component, with technical justification (DPL-009).

---

## Emergency deploy - break glass {#emergency-deploy---break-glass}

The emergency deploy is the only scenario in which the exception may be approved *post-facto*, immediately after the deployment and before the end of the deployment window. It is not a permanent bypass - it is a one-off, traceable exception.

Specific requirements:

| Element | Mandatory |
|---|---|
| Reference to the incident or emergency reason | Yes |
| Notification to the CISO or equivalent before or during the deployment | Yes |
| Emergency change record in the change management system | Yes |
| Post-facto approval within a maximum of 24h after the deployment | Yes |
| Documented post-mortem with cause analysis and corrective actions | Yes |
| Process review to prevent recurrence | Recommended |

The absence of an emergency change record or of the notification to the CISO invalidates the emergency deploy as an exception - it becomes an unauthorised deployment.

---

## Additional mandatory fields (deployment) {#campos-adicionais-obrigatórios-deploy}

| Field | Mandatory | Notes |
|---|---|---|
| Deployment / release ID | Yes | Unique traceable identifier |
| Affected environment | Yes | staging / production / etc. |
| Promoted artefact(s) | Yes | Name, version, commit SHA |
| Gates not executed | Yes | Which gates were skipped and why |
| Reference to the incident (if emergency) | Conditional | Mandatory in break glass |

---

## Cross-references {#referências-cruzadas}

| Document | Relation |
|---|---|
| `00-catalogo-requisitos.md` | DPL-001..009 catalogue - requirements that may have exceptions |
| `04-validacoes-pre-deploy.md` | Security gates that may be the object of an exception |
| `06-controle-versao-e-rollback.md` | Rollback as compensation in deployment exceptions |
| Ch. 07 - `addon/09-controle-excecoes-visibilidade.md` | Bypass of CI/CD gates - distinct from the emergency deploy to production |
| Ch. 14 - `addon/12-processo-excecoes.md` | Canonical exception management process |
