---
id: governanca-legada
title: Governance in Legacy Systems
sidebar_position: 10
description: Strategies for applying formal security governance to legacy systems and contracts
tags: [legado, governanca, excecoes, migração]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/14-governanca-contratacao/addon/10-governanca-legada.md
  source_sha256: e5ad7d8a00c2a393851182b517b5c0486966151fd6fc8d6d787501715c0d0379
  source_commit: 5ade7bf81ea87f1699b9b2780752b84bdded072d
  target_sha256: 4968439618640783020a781dabfef413c1e2c7d25d8e11b982b9d60834b225d2
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, maturity, risk_level, sbdtoe_sbd, traceability, validation_evaluation]
  glossary_sha256: 6dd9db856b0e29a2fdf7f28064521de7fcea738f04c6692f6ecf0f5737c392df
  translated_at: 2026-12-08T12:48:24Z
  stamped_at: 2026-12-08T12:48:24Z
  reviewed_by: null
---


# Governance of Legacy Systems and Non-Compliant Contexts

This document addresses the proportional and adapted application of the SbD-ToE model to **legacy systems, old pipelines, pre-existing contracts or organisational contexts where full control is not immediate or feasible**.

---

## Objective {#-objetivo}

* To allow legacy projects to be framed within a structured governance model;
* To guarantee visibility, traceability and compensations even when it is not possible to apply all the requirements;
* To avoid silent exceptions that put the coherence of the SbD-ToE model at risk.

---

## 🧰 Typical contexts {#-contextos-típicos}

* Inherited critical applications without technical documentation or active owners;
* Old CI/CD pipelines, operational but outside the control of the AppSec team;
* Contracts in force with suppliers that do not meet the minimum requirements;
* Shared libraries or modules without security review.

---

## 🛠️ Proposed approach {#️-abordagem-proposta}

1. **Identify and classify the legacy asset** (using the criteria of Ch. 1);
2. **Map the applicable requirements**, even if not met;
3. **Analyse the feasibility of the technical application of controls**;
4. **Record formal exceptions**, where applicable, with:
   * Business justification
   * Acknowledged risks
   * Proposed compensations
   * Validity and reassessment plan

5. **Include the asset in the continuous review cycle** (`addon/06-validacao-continuada.md`)

---

## 📋 Example of a legacy governance record {#-exemplo-de-registo-de-governação-de-legado}

| Field                    | Value                                                |
| ------------------------ | ---------------------------------------------------- |
| System                  | Internal DataBroker                                   |
| Risk level           | L3                                                   |
| Requirements not met | EX-AUD-002, LOG-003                                  |
| Justification             | Core system dependent on pre-existing architecture |
| Compensations             | Monitoring by external SIEM + access control  |
| Owner                    | joana.sousa\@empresa                                 |
| Scheduled reassessment     | 30 days (ceiling of Policy 05 §7 at L3, Low/Medium), renewed with a new approval until integration with the new project |

*Illustrative identifiers (`EX-…`); they do not correspond to the Requirements Catalogue of Ch. 02.*

---

## ✅ Recommendations {#-recomendações}

* Never ignore legacy assets: treat them as a formal exception with traceability;
* Incorporate the cycle of review and continuous improvement;
* Monitor compensations and document deviations transparently;
* Include these cases in the **maturity and governance KPIs**.

---

## 🔗 Cross-links {#-ligações-cruzadas}

* Ch. 1 - Risk classification
* Ch. 2 - Minimum requirements by risk
* `addon/01-modelo-governancao.md` - Decision and exceptions model
* `addon/06-validacao-continuada.md` - Continuous validation
* Ch. 08 / 09 - Integration with pipelines and isolated execution

---
