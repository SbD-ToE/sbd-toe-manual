---
id: governanca-libs-terceiros
title: Governance of Third-Party Libraries and Components
description: Practices for the control, approval and traceability of external libraries and third-party packages
tags: [dependencias, sbom, sca, supply-chain, governance]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/addon/03-governanca-libs-terceiros.md
  source_sha256: cf08d9a604481c600c515e25e9321eb91d82938cff688f94b47ce4e53b9b4d53
  source_commit: 13d4cd178f2761170783f3feb75619e658a81355
  target_sha256: 6670d015144300b010072dba8d8927ed5bfbec6ae35e73539cd8ef30d231b3c0
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [maturity, traceability, validation_evaluation]
  glossary_sha256: f9a5a9e56e7fa1ecaeafd95addd1673d2210324c41890ac3b0befd102a0bda7c
  translated_at: 2026-12-08T12:45:46Z
  stamped_at: 2026-12-08T12:45:46Z
  reviewed_by: null
---

# Governance of Third-Party Libraries and Components

## Objective {#-objetivo}

Establish clear and verifiable rules for the **use, approval, replacement and traceability** of third-party libraries and components in internally developed applications.

> 🚨 There are public supply chain incidents originating in malicious, abandoned or unverified libraries (see the cases in [supply chain risk](./risco-supply-chain)); this control acts on that origin.

---

## 🔢 Governance principles {#-princípios-de-governaça}

1. **Permitted repositories** must be explicitly defined and controlled.
2. Every library must have:
   - Active maintenance
   - A compatible licence
   - Validated minimum popularity/community
3. Libraries with active CVEs **may not be used without a formalised exception**.
4. The use of "exotic" or single-author libraries must be justified.

---

## 🚀 Approval process {#-processo-de-aprovação}

| Stage                     | Action                                                     | Artefact                  |
|--------------------------|-----------------------------------------------------------|-----------------------------|
| Request for a new lib   | Dev submits name, version, function, origin             | Form / issue          |
| Security analysis       | AppSec or reviewer checks: CVEs, origin, history      | Comment with approval or veto |
| Licence validation      | Checks licence compatibility: mandatory at L2/L3 (`DEP-006`, Policy 10 §3.3), recommended at L1 | List of approved licences |
| Formal approval          | Record of the decision and validity period (if applicable)    | Approvals repository     |

> This process may be lightweight (via Pull Request) or formalised (via a registration tool).

---

## 🔎 Acceptance criteria {#-critérios-de-aceitação}

| Criterion                         | Requirement    | Justification                                    |
|----------------------------------|--------------|--------------------------------------------------|
| Licence compatible with the organisation's policy | Mandatory at L2/L3 (`DEP-006`); recommended at L1 | E.g. permissive licences such as MIT or Apache 2.0 |
| Actively maintained (>1 year)     | Recommended  | Recent commits and updated versions          |
| Active community (issues/PRs)   | Recommended  | Avoids abandoned libraries                   |
| Use in other projects   | Recommended  | Reinforces trust and stability                |
| Presence of tests or CI         | Recommended  | Indicates the project's maturity                    |
| Obfuscated or minified code   | To avoid     | Avoid opaque dependencies                      |
| Unknown or suspicious origin  | To avoid     | Exclude unverified sources                   |

---

## 📝 Decision record {#-registo-de-decisões}

Each library must be traceable to an approval decision. Recording the following is suggested:

- Name, version, package hash
- Justification for use
- Result of the SCA analysis
- Approval or exception
- Owner and date

> This record may live in a `.yaml` file, a Git repository, Confluence, Jira, etc.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                   | Relationship with governance                           |
|-----------------------------|---------------------------------------------------------|
| [`01-inventario-sbom.md`](./inventario-sbom) | Control of what is being used                   |
| [`02-analise-sca.md`](./analise-sca) | Basis for acceptance or blocking                      |
| [`09-excecoes-e-aceitacao-risco.md`](./excecoes-e-aceitacao-risco) | Formal justifications for deviations               |

