---
id: modelo-validacao-fornecedores
title: Supplier Validation Model
sidebar_position: 3
description: Process for security validation of suppliers, contractors and technical third parties
tags: [fornecedores, validacao, terceiros, contratacao]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/14-governanca-contratacao/addon/03-modelo-validacao-fornecedores.md
  source_sha256: 12eb550d775d70fbfcf7969ac7a98c6017633388798c8d3049c41a8a2e1c86f8
  source_commit: 00e749901bf045184297c3009e0122b7a3958e27
  target_sha256: 63a3f29095db5464ae8d0f4c1677cd317c1afbf23da36bf58a7c43f66f7847ea
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, chapter_role, eu_startups, lifecycle_phase, risk_level, role_procurement, traceability, validation_evaluation]
  glossary_sha256: 430c4ca7f78590c5af54de62de720fbbb6fb82545f24569a19f2f6c1e140bdb4
  translated_at: 2026-12-08T12:48:20Z
  stamped_at: 2026-12-08T12:48:20Z
  reviewed_by: null
---



# Supplier and Third-Party Validation Model

## Objective {#-objetivo}

To establish a formal, proportional and auditable process to:

* Assess the adequacy of suppliers and external services according to the risk level;
* Demand minimum security requirements from the onboarding phase;
* Record, justify and approve exceptions or compensations;
* Support **due diligence**, traceability and security audits.

---

## 🔁 How to apply {#-como-aplicar}

### 📊 Typical validation flow {#-fluxo-de-validação-típico}

```mermaid
flowchart TD
  A["Procurement request"] --> B["Risk classification: L1, L2, L3"]
  B --> C["Selection of validation criteria"]
  C --> D["Questionnaire or clauses sent"]
  D --> E["AppSec technical analysis"]
  E --> F{"Compliance verified?"}
  F -->|"Yes"| G["Formal approval"]
  F -->|"No"| H["Compensation proposal / exception"]
  H --> I["Exception approval with owner"]
  G --> Z["Onboarding"]
  I --> Z
```

> This flow integrates with chapters 01 (classification), 02 (requirements) and 14 (governance).

---

## 🧲 Validation criteria by risk {#-critérios-de-validação-por-risco}

| Criterion                                  |  L1 |  L2 |  L3 |
| ----------------------------------------- | :-: | :-: | :-: |
| Security questionnaire                 |  ✔️ |  ✔️ |  ✔️ |
| Security contractual clauses        |  ✔️ |  ✔️ |  ✔️ |
| Validation by the AppSec team               |     |  ✔️ |  ✔️ |
| Technical evidence (reports, policies) |     |  ✔️ |  ✔️ |
| SBOM or component inventory         |     |     |  ✔️ |
| CBOM or cryptographic declaration (`GOV-007`) |     |     |  ✔️ |
| Incident notification to the organisation (≤ 24h; Policy 33 §4.1) |  ✔️ |  ✔️ |  ✔️ |
| Right to audit                      |     |     |  ✔️ |

> The criticality matrix of Ch. 01 must be used as the basis for assigning the risk level.

---

## 📝 Practical examples {#-exemplos-práticos}

### ✔️ Normal approval (level L2) {#️-aprovação-normal-nível-l2}

* Questionnaire completed successfully
* Vulnerability policy presented
* Contractual clauses aligned with Ch. 2

### ❌ Rejection (level L3) {#-rejeição-nível-l3}

* Refusal of clauses on incidents
* Absence of SBOM or external tests
* Rejected for not meeting critical requirements

### ⚠️ Approved exception (level L3) {#️-exceção-aprovada-nível-l3}

* Critical supplier without SBOM, but with its own scanner
* Approved with an identified owner, defined compensation and scheduled review

---

## 🗂️ Examples of a security questionnaire (excerpt) {#️-exemplos-de-questionário-de-segurança-excerto}

| Area                    | Question                                                   | Mandatory (L2/L3) |
| ----------------------- | ---------------------------------------------------------- | ------------------- |
| Vulnerabilities        | Is there a formal patching policy with an SLA for critical CVEs (≤ 7 days at L2; ≤ 72 hours at L3)? | Yes (L2+)           |
| Privileged access   | Is MFA used for remote administration of systems?         | Yes (L2+)           |
| Secure development  | Do they adopt ASVS or equivalent practices?                      | Recommended         |
| Security incidents | Is there a 24/7 channel and a formal incident response plan? | Yes (L3)            |
| Transparency / SBOM    | Do they provide an up-to-date SBOM on request?                  | Yes (L3)            |

> It may be integrated into Forms, Excel, Confluence or procurement systems.

When part of the validation process is supported by automated mechanisms, it must be possible to identify clearly which steps were executed in that way, as well as the moment of, and the person responsible for, the final validation decision.

---

## ✅ Good practices {#-boas-práticas}

* Apply this model to all suppliers with access to critical data, code or pipelines;
* Formalise criteria and exceptions in traceable systems (Git, SharePoint, etc.);
* Review suppliers on the basis of events (incidents, releases, contractual changes);
* Cross-check results with the requirements of chapters 01 and 02;
* Involve GRC and AppSec in the final approval whenever the risk is L3.

---

## 🔗 Cross-references {#-referências-cruzadas}

| Document / Chapter              | Relationship with supplier validation       |
| --------------------------------- | ------------------------------------------- |
| Ch. 01 - Risk classification  | Defines the level of application of the model       |
| Ch. 02 - Security requirements | Determines what to validate by type of risk   |
| addon/02-clausulas-contratuais.md | Clauses by type of contract and risk      |
| addon/01-modelo-governancao.md     | Roles and approval authorities for the approval of exceptions |
| addon/05-exemplos-praticos.md     | Examples of application of the model             |

---
