---
id: uso-ferramentas-automatizadas-iac
title: Use of Automated and Assisted Tools in IaC Authoring
description: Prescriptive rules for the secure use of automation/assistance in writing and changing IaC, with validations and evidence by risk level
tags: [tipo:addon, iac, automacao, assistencia, validacao, evidencias, supply-chain]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/08-iac-infraestrutura/addon/11-uso-ferramentas-automatizadas-iac.md
  source_sha256: ec3fbe2048213360f81ee8851b96d75bc3daf3ec215fbcdad844f88667015975
  source_commit: 171167c28dc2ffd12b4ddeb24a7e389c440c64c1
  target_sha256: 7e25e99a8022800be0a94e9bd59a955f92b27d5f846f9e7ae4fbb0255c886357
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, risk_level, role_tech_lead, traceability, validation_evaluation]
  glossary_sha256: ab60201b5dbb74a37605d0c0e1284a2ccdd4a396f58236ac729447c75abe6c79
  translated_at: 2026-12-08T12:46:41Z
  stamped_at: 2026-12-08T12:46:41Z
  reviewed_by: null
---

# Use of Automated and Assisted Tools in IaC Authoring

Writing and changing Infrastructure as Code is frequently supported by automation (templates, generators, normalisers, snippets, scripts) and by assisted mechanisms (suggestions and composition).  
These tools increase productivity and introduce specific risks: changes with low explainability, insecure defaults, excessive permissions, unexpected resources and involuntary exposure of sensitive information.

This document defines what is acceptable, what is prohibited, and which validations and evidence are mandatory to ensure that automation/assistance does not reduce control, traceability and auditability.

---

## 1) Base principle: suggestion ≠ decision {#1-princípio-base-sugestão--decisão}

Regardless of its origin, the proposed IaC is always treated as untrusted input.  
The decision to execute (`apply`) is always human and formalised by gates and approvals (proportional to risk). With appetite AP2 or AP3 declared, the human decision may be the approval of the policy-as-code rules under which the pipeline applies, outside the sensitive classes ([Policy 22 §2](/sbd-toe/assets/policies/policy-aprovacao-plan-iac#2-âmbito-e-obrigatoriedade)).

---

## 2) Acceptable vs prohibited patterns {#2-padrões-aceitáveis-vs-proibidos}

### ✅ Acceptable (with control) {#-aceitável-com-controlo}

- Generating drafts of IaC (skeletons) for subsequent human review.
- Normalising formatting/structure (e.g. reorganisation of files), provided there is a `plan` and validations.
- Generating documentation and comments (non-executable) from the code.
- Creating change proposals in branches/PRs with mandatory execution of `plan` and scanners.

### ❌ Prohibited (by default) {#-proibido-por-defeito}

- Any mechanism that executes `apply` in production without gates and formal approval.
- “Bulk” automatic changes without explainability and without correlation with risk/impact.
- Publishing `plan`, detailed logs or sensitive diffs to external systems without minimisation/redaction.
- Introducing new dependencies/modules/providers without governance (allowlist + pinning + review).

> Exceptions are acceptable only with a formal record (TTL, owner, compensations) and approval according to criticality.

---

## 3) Typical error classes in automated/assisted IaC {#3-classes-de-erro-típicas-em-iac-automatizadoassistido}

These classes must be assumed as baseline risk and covered by semantic validation:

1. **“Hallucinatory” / unexpected resources**: creation of unintended resources (services, endpoints, rules).
2. **Insecure defaults**: encryption switched off, logging absent, “open” permissions.
3. **Overly broad IAM**: wildcards, admin roles, improper cross-account access.
4. **Network exposure**: permissive security groups, public ports, flat networks.
5. **Accidental destruction**: implicit `destroy`, recreations, destructive replacements.
6. **Masked drift**: indirect changes by providers/modules, uncontrolled upgrades.
7. **Exfiltration through logs/artefacts**: improper publication of topology, IDs, endpoints and secrets.

---

## 4) Mandatory validations (gates) and minimum evidence {#4-validações-obrigatórias-gates-e-evidência-mínima}

### 4.1 Minimum gates (always applicable) {#41-gates-mínimos-sempre-aplicáveis}

- **Lint/syntax**: validation of format and consistency.
- **Security scanning**: misconfigurations, exposures and dangerous patterns.
- **Policy-as-code**: blocking of critical violations.
- **Secret scanning**: preventing secrets in repos/logs/artefacts.

### 4.2 Semantic validation of the `plan` (mandatory when applicable) {#42-validação-semântica-do-plan-obrigatória-quando-aplicável}

- Impact of the `plan`: creation/change/destruction per resource and environment.
- Effective permissions: increase in privileges, wildcards, admin roles.
- Exposure: public endpoints, permissive network rules, public storage.
- Encryption/logging: critical resources without minimum guarantees.
- Unexpected diffs: upgrades and indirect changes.

### 4.3 Minimum (auditable) evidence {#43-evidência-mínima-auditável}

- `plan` associated with the PR/MR + commit + environment.
- Scanner/policy reports associated with the same PR/MR.
- Record of approvals before `apply` (who, when, why).
- Retention of artefacts proportional to risk.

---

## 5) Handling of external systems {#5-tratamento-de-sistemas-externos}

Any external system that processes:
- repository content,
- `plan`,
- logs,
- diffs,
- outputs,

must be treated as a security dependency:

- classified and authorised organisationally;
- subject to logging/retention and isolation requirements;
- subject to context minimisation rules (no secrets / no infra topology);
- subject to contractual obligations when applicable.

---

## ⚖️ Proportionality L1–L3 {#️-proporcionalidade-l1l3}

| Dimension | L1 | L2 | L3 |
|---|---|---|---|
| Use of automation/assistance | Permitted with review + blocking validations in the pipeline | Permitted with blocking gates | Permitted with gates + reinforced SoD |
| Semantic validation of the `plan` | Recommended | Mandatory | Mandatory (reinforced) |
| Approval before `apply` (Policy 22 §4.2) | In production, an approver distinct from the author (Tech Lead or DevOps / SRE) | Production: DevOps / SRE + AppSec Engineer; staging: DevOps / SRE | Dual approval (DevOps / SRE + AppSec Engineer) + change window in production |
| Evidence and retention | Basic | Mandatory | Mandatory + reinforced retention |
| External integrations | Restrict | Minimise and redact | Minimise+redact + reinforced control |

---

## ✅ Control checklist per project {#-checklist-de-controlo-por-projeto}

- [ ] Automation/assistance is used only for proposals (not for uncontrolled execution)
- [ ] Minimum gates active (lint, scanning, policies, secret scanning)
- [ ] Semantic validation of the `plan` applied when relevant
- [ ] `plan` and reports correlated with the PR/MR + approval
- [ ] External integrations follow context minimisation and redaction
- [ ] Exceptions are formal, temporary and with compensations
