---
id: validacao-evidencia-threat-modeling
title: Validation and Evidence in Threat Modelling
description: Acceptance criteria, human validation and minimum evidence for threat models
tags: [threat-modeling, validacao, evidencia, decisao]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/03-threat-modeling/addon/03-validacao-evidencia-threat-modeling.md
  source_sha256: b3fae11b9b96616ec75bc822db2c4ca9332ddc5da5ff1aac7c10f55eafc98199
  source_commit: e69edcf81cd074f557eeaaf85eae2d925bdbc058
  target_sha256: e86d05d267b32ee5c6eb1d3a70716b5e10ebda2e5e19ea1455e6f27e3224b450
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, risk_level, role_tech_lead, threat, validation_evaluation]
  glossary_sha256: 2c86ba03a9e956247082f8844d8d6ef0b935a07ddc45929c43922f00572f30ae
  translated_at: 2026-12-08T12:45:21Z
  stamped_at: 2026-12-08T12:45:21Z
  reviewed_by: null
---

# Validation and Evidence in Threat Modelling

A threat model is only operationally valid when it has been explicitly validated, has an identified owner and produces verifiable evidence. Without these elements, Threat Modelling remains an exploratory activity and does not work as a security control.

---

## 1. Mandatory human validation {#1-validação-humana-obrigatória}

Every threat model must be:
- critically reviewed;
- approved by an explicit role (e.g. Tech Lead, Security Architect).

Tools, methods or analytical aids **do not replace this decision**.

---

## 2. Minimum acceptance criteria {#2-critérios-mínimos-de-aceitação}

A Threat Model is considered accepted when, at a minimum:

- the system context is clearly defined;
- the analysed architecture is identified and versioned;
- the main threats have been identified and classified;
- each threat has an associated disposition, using the vocabulary of `THR-004`:
  - mitigated,
  - accepted,
  - transferred,
  - or excluded (out of scope) with justification.

---

## 3. Minimum mandatory evidence {#3-evidência-mínima-obrigatória}

The evidence associated with a Threat Model must include, at a minimum:

- versioned architectural diagram(s);
- a list of threats with an explicit decision;
- a clear link to security requirements or mitigations;
- identification of the person responsible for validation;
- date and version of the model.

The evidence must be:
- reproducible;
- auditable;
- preserved in accordance with the organisation's policies.

---

## 4. Distinction between support and decision {#4-distinção-entre-apoio-e-decisão}

It is mandatory to distinguish explicitly between:
- artefacts that support the analysis;
- the validated threat model.

Only the latter constitutes the basis for:
- defining requirements;
- risk acceptance;
- auditing.

---

## 5. Review and invalidation {#5-revisão-e-invalidação}

A threat model must be reviewed whenever there is:

- a significant change to the architecture;
- the introduction of new dependencies;
- a relevant change in the data flow;
- a reclassification of the risk level (L1–L3).

Models that have not been reviewed must be considered **potentially invalid**.

---

## 6. Integration with other chapters {#6-integração-com-outros-capítulos}

Validated Threat Modelling constitutes:
- direct input to Chapter 02 - Security Requirements;
- the basis of justification for architectural decisions;
- evidence of application proportional to the risk defined in Chapter 01.
