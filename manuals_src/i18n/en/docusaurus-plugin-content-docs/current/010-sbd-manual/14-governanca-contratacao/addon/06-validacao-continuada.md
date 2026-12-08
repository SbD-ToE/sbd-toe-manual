---
id: validacao-continuada
title: Continuous Governance Validation
sidebar_position: 6
description: Strategies and cycles for keeping validations, KPIs and exceptions auditable
tags: [validacao, excecoes, auditoria, ciclo-continuo]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/14-governanca-contratacao/addon/06-validacao-continuada.md
  source_sha256: 34cf48359025dc33a3ddc9cb7c4b739add5662163d6453ac7297147a60f02eea
  source_commit: 02aea7f6ff55f70a09fa10c72be5593f9cffc223
  target_sha256: 3ca33ee170ccfc2416abfcdb5446ed0573b97a5cb204f9a4414edd36270582af
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, lifecycle_phase, role_procurement, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: dd7223d997e2e50453d31216a1de8c8143189f55a3e77ab703fb3edb2efed97a
  translated_at: 2026-12-08T12:48:22Z
  stamped_at: 2026-12-08T12:48:22Z
  reviewed_by: null
---

# Continuous Validation and Reviews

This annex describes the mechanisms for recurring validation of applications, suppliers and contracts, so as to ensure that the requirements remain applied, effective and correctly governed over time.

Continuous validation guarantees not only the execution of the defined controls, but also that the authority delegated to processes, contracts and technical mechanisms remains explicit, adequate and revocable.

---

## ⏳ 1. Suggested review periodicity {#-1-periodicidade-de-revisão-sugerida}

| Asset type            | Suggested frequency            | Primary responsible         |
| ------------------------ | ------------------------------ | ---------------------------- |
| Critical applications (L3) | Quarterly or per release      | AppSec + Application manager |
| L2 applications            | Half-yearly or every 2 releases | AppSec + Dev Lead            |
| External suppliers    | Annually or per renewal    | Procurement + AppSec         |
| Active contracts         | Annually or per amendment   | Legal + Functional manager     |

> 🔹 Frequencies must be adjusted on the basis of incidents, findings, changes of risk or relevant changes to automated processes that execute security validations, approvals or controls.

---

## 🔢 2. Items to validate per cycle {#-2-itens-a-validar-por-ciclo}

Beyond the technical and contractual verification, each validation cycle must confirm that the governance assumptions remain valid:

* Does the risk classification of the application or service still hold?
* Do the requirements applied remain valid and effective?
* Has any control stopped working (e.g. bypass, deactivation or silent change)?
* Does the evidence remain accessible, legible and traceable?
* Are there new exceptions or compensations to approve or renew?
* Does the supplier continue to meet the agreed SLA and security requirements?
* Are there automated processes or mechanisms that have started executing validations, blocks or approvals not previously framed in the defined governance model?
* Does the delegation of execution to technical processes remain aligned with the assigned organisational authority?

---

## 🌎 3. Integration with tools {#-3-integração-com-ferramentas}

The continuous validation process may be automated or supported by tools that allow consistent execution and traceable evidence, such as:

* Jira (cyclical review tasks per application or contract);
* SharePoint / Confluence (review forms or records);
* Git (labels, issues or workflows per release);
* SIEM or dashboards with findings and validation results.

> 💡 Preference should be given to tools that support an audit trail, change history and dated recording, making it possible to identify when automated processes were introduced, changed or deactivated.

---

## 📊 4. Example of an annual review plan {#-4-exemplo-de-plano-de-revisão-anual}

**Plan:** Annual review of the contracts and integrations of the finance unit

**Steps:**

1. Export the list of applications classified as L2/L3
2. Validate for each one:
   * Requirements applied
   * Evidence of tests or validation
   * SBOM and supplier compliance
   * Active automated processes with an impact on security or governance
3. Collect active exceptions, associated decisions and deadlines
4. Report deviations, changes of authority and corrective actions

---

## ✅ Final recommendations {#-recomendações-finais}

* Integrate reviews with the release cycle or with internal oversight mechanisms;
* Create alerts for expired or non-revalidated exceptions;
* Use this process to feed the governance KPIs (see `kpis-governanca.md`);
* Treat recurring validation as an integral part of the security lifecycle;
* Use continuous validation as a mechanism for detecting implicit delegations of authority to processes or systems, ensuring their review or revocation when necessary.

---

## 🔗 Cross-links {#-ligações-cruzadas}

* Ch. 1 - Review of the risk classification ([application in the lifecycle](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle))
* Ch. 2 - Requirements checklist per project
* `addon/03-modelo-validacao-fornecedores.md` - Supplier onboarding and validation
* `addon/04-rastreabilidade-organizacional.md` - Organisational traceability
* `addon/05-exemplos-praticos.md` - Examples of decisions and exceptions
