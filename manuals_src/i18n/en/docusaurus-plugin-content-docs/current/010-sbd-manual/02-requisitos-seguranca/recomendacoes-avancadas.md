---
id: recomendacoes-avancadas
title: Advanced Practices in Security Requirements
description: Reinforced recommendations for environments with greater regulatory demands or maturity
tags: [avançado, requisitos, rastreabilidade, validação, políticas]
sidebar_position: 30
translation:
  source_locale: pt
  source_path: 010-sbd-manual/02-requisitos-seguranca/recomendacoes-avancadas.md
  source_sha256: 598de235749aae133acfb9a8dcf5dc49b8ff374194e0316cd8dd46f041b750af
  source_commit: 367eca29aa7bbc98e0ff4b7997ee53696da22eb9
  target_sha256: bb64b76293040b43b75fef8b3de153b71cc9fe97d07ad564e2b2dfccc56a92c3
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, lifecycle_phase, mapping, maturity, requirement_runtime, sbdtoe_sbd, traceability, validation_evaluation]
  glossary_sha256: 475f7cd67224dd76af7bd71593488ce50e157cc9b07d45560b5a22f557d4e6f3
  translated_at: 2026-12-08T12:45:18Z
  stamped_at: 2026-12-08T12:45:18Z
  reviewed_by: null
---

# Advanced Practices in Security Requirements

This annex presents non-mandatory advanced practices that may be adopted by organisations with greater maturity, normative demands (e.g. PCI-DSS, ISO 26262, IEC 62443), or a need for formal traceability and audit.

> These recommendations complement the requirements of the SbD-ToE catalogue, without replacing them, and are not counted in the calculation of maturity or threat mitigation. They are an optional extension for critical contexts and contribute to alignment with DSOMM (Design & Development).

---

## 🔀 1. Automated Traceability {#-1-rastreabilidade-automatizada}

> **Objective**: Enable continuous traceability between requirements, code, tests and validations.

- Use an application lifecycle management (ALM) tool with traceability support
- Create bidirectional links between requirements and artefacts (bidirectional requirement → code traceability is already mandatory at L2 and L3 under [Policy 07 §4](/sbd-toe/assets/policies/policy-requisitos-seguranca#4-seleção-proporcional-de-requisitos); the advanced practice is to automate it and extend it to tests and validations)
- Automate the extraction of coverage per requirement (e.g. CI validates that each requirement is covered)

---

## 🧪 2. Acceptance Criteria in BDD / Formal Language {#-2-critérios-de-aceitação-em-bdd--linguagem-formal}

> **Objective**: Make requirements testable and machine-verifiable.

- Use Gherkin (Given–When–Then) or equivalent formats
- For critical environments, consider languages such as OCL, TLA⁺ or EARS models
- Example in Gherkin:

```gherkin
Feature: Autenticação multifator

  Scenario: Acesso por utilizador administrativo
    Given o utilizador possui privilégios de administrador
    When efetua login com credenciais válidas
    Then é solicitado a fornecer segundo fator de autenticação
```

---

## 📦 3. Internal Catalogues and Requirement Profiles {#-3-catálogos-internos-e-perfis-de-requisitos}

> **Objective**: Reuse and standardise common requirements by application type.

- Create profiles by domain (e.g. internal API, mobile app)
- Keep versioned templates with REQ-IDs and criteria by type
- Validate the profiles with technical and architecture teams

---

## 📄 4. Integration with Threat Modelling {#-4-integração-com-threat-modeling}

> **Objective**: Align requirements with real modelled threats.

- Link REQ-IDs to threats (e.g. `VAL-004`, sanitisation against injection, mitigates STRIDE *Tampering* threats)
- Justify requirements with model outputs (e.g. DFDs, IriusRisk)
- Use automated annotations with tools such as ThreatSpec or Diagrams as Code

---

## 📊 5. Coverage Measurement and Management {#-5-medição-e-gestão-de-coverage}

> **Objective**: Monitor the definition, application and validation of requirements.

- Useful metrics:
  - % with defined criteria
  - % with automated tests
  - % validated in QA
  - % traceable in the backlog

- Generate reports per release or pipeline with the coverage status

---

## 🔐 6. Integration with Regulatory Compliance {#-6-integração-com-conformidade-regulatória}

> **Objective**: Guarantee that the requirements cover mandatory normative controls.

- Maintain a mapping with:
  - PCI-DSS v4.0
  - ISO/IEC 27001 + 27002
  - NIST 800-53, 800-171
  - HIPAA, GDPR, ENS, etc.
- Create layers of regulatory requirements with tags (e.g. `#PCI-REQ-8.3`)

---

## 🧠 7. Examples of High Maturity {#-7-exemplos-de-maturidade-elevada}

| Practice                                 | Added value                                  | Suggested tools              |
|-----------------------------------------|-----------------------------------------------------|-------------------------------------|
| Automated link between REQ-ID and code      | Auditability and compliance                         | Semgrep, GitHub Adv. Security      |
| Criteria in Gherkin                    | Testability and continuous validation                | Cucumber, Behave                   |
| Bidirectional traceability            | Support for regulated audits                      | Jama, Jira Traceability Matrix     |
| Requirements coverage metrics      | Visibility and continuous improvement                   | TestRail, customised dashboards  |
| Internal requirement profiles           | Scalability and standardisation                     | Versioned internal catalogue        |

---

## 🤖 8. Requirements as Code (Policy as Code) {#-8-requisitos-como-código-policy-as-code}

> **Objective**: Represent requirements in a structured, automatically enforceable format.

- Use YAML, Rego (OPA), JSON Schema, `.policy`
- Integrate with pipelines for automatic validation
- Example in Rego:

```rego
# Identificadores ilustrativos (EX-…); não correspondem ao Catálogo de Requisitos do Cap. 02.
package security.requisitos

default permitir = false

permitir {
  input.req_id == "EX-AUT-001"
  input.mfa_ativo == true
}
```

> This practice corresponds to DSOMM (Policy as Code).

---

## 🧰 9. Requirements Derived from Secure Design Principles {#-9-requisitos-derivados-de-princípios-de-design-seguro}

> **Objective**: Translate architecture principles into verifiable requirements.

- Map REQ-IDs to principles such as *Least Privilege*, *Fail Safe Defaults*
- Map the design guidelines to REQ-IDs
- Ensure that architecture decisions result in traceable requirements

> This practice reinforces alignment with DSOMM (Design & Development).

---

## ✅ Final Considerations {#-considerações-finais}

Outside the points where they coincide with an obligation of the level (such as bidirectional traceability at L2 and L3), these practices are recommended, without being mandatory, when:

- The organisation is subject to formal certifications
- Criticality demands full traceability
- There are large, multidisciplinary teams
- Third-party audits need to be supported

