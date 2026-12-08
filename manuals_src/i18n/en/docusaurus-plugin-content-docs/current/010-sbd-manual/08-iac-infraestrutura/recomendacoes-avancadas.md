---
id: recomendacoes-avancadas
title: Advanced Recommendations for Security in Infrastructure as Code (IaC)
sidebar_position: 30
description: Reinforced practices for contexts of greater maturity or regulatory requirements in IaC projects.
tags: [tipo:anexo, grupo:avancado, tema:iac, maturidade, reforço]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/08-iac-infraestrutura/recomendacoes-avancadas.md
  source_sha256: 571484adce6634da36e825939fdd10e8fa47ae168d9d4166bd4ba48ac4edc8e4
  source_commit: 37adfc9828a049bef2ed6ba6c3da02d82adfacb3
  target_sha256: 95b7a7b4e32f1d547ba252e72b9dea5665d000d1c805899e9b798e380d117cb5
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, cycle_iteration, eu_critical_infrastructure, maturity, mirror_osf, provenance, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: e0195080d19e77a3ef2eb2ae88ce912a2685db4b7fc3690609a44078068d8ab6
  translated_at: 2026-12-08T12:46:48Z
  stamped_at: 2026-12-08T12:46:48Z
  reviewed_by: null
---


# Advanced Recommendations for Secure IaC

This annex presents reinforced practices for security in Infrastructure as Code (IaC) projects. The recommendations described here are optional and should be considered in:

* Organisations with high security maturity;
* Regulated environments or environments with certification requirements;
* Projects with high exposure or risk (e.g. critical infrastructure);
* Supply chains that require proof of compliance (e.g. SLSA, ISO 27001).

---

## 📌 Policy and semantic enforcement with OPA / Sentinel {#-enforcement-político-e-semântico-com-opa--sentinel}

| Theme                               | Description                                                            |
| ---------------------------------- | -------------------------------------------------------------------- |
| OPA with detailed Rego rules     | Create rules by resource type, environment and project                  |
| Enforcement with Sentinel (TFC/TFE) | Apply organisational policies with a Terraform execution gate      |
| Linters with adapted rulesets     | Use of Conftest, Checkov or tfsec with a customised profile per project |
| Comparison with the security baseline | Validate deviations from policy per repository/project             |
| Integration with CI/CD               | CI fails if the execution violates policies                             |

> 🎯 Reinforces trust, standardises the application of rules and enables proof of compliance.

---

## 📊 Reinforced provenance and traceability {#-proveniência-e-rastreabilidade-reforçada}

| Theme                                 | Description                                                                   |
| ------------------------------------ | --------------------------------------------------------------------------- |
| Hash and retention of `plan` files | Each execution must generate a `plan` file with a hash and retention per version     |
| Execution metadata                 | Commit, branch, tag, user, runner and hash associated with the applied plan |
| IaC template version               | Include in the repository and in the artefact being deployed                             |
| Tamper-proof application record      | Store the effective `plan` and `apply` in an auditable repository                |

> 📎 Facilitates audit, rollback, proof of state and forensic analysis.

---

## 🔁 Integration with cost and “drift” {#-integração-com-custo-e-drift}

| Theme                                 | Description                                                            |
| ------------------------------------ | -------------------------------------------------------------------- |
| Integration with `Infracost`           | Compare the estimated cost per `plan` with the approved baseline             |
| Continuous drift detection           | Active monitoring of differences between code and real infrastructure |
| Alerts for modifications outside Git | Verification of whether an `apply` occurred outside PRs or the pipeline               |

> 🧩 Integration with cost and drift enables early detection of anomalies, and financial and technical control.

---

## 🔐 Security in module provenance {#-segurança-na-proveniência-de-módulos}

| Theme                             | Description                                                                 |
| -------------------------------- | ------------------------------------------------------------------------- |
| Generation of SBOM for templates    | Record the modules, resources and providers used in a readable format           |
| Semantic validation of providers | Blocking of unaudited or untested versions                         |
| Replacement of external sources  | Specify internal mirrors, private registries and trusted repositories  |
| Audit of changes to modules | Validate whether changes introduce insecure configurations (e.g. open ACLs) |

> 💡 These practices help treat IaC modules as software, subject to a secure SDLC.

---

## 🧪 Programmatic infrastructure tests {#-testes-programáticos-de-infraestrutura}

| Theme                         | Description                                                                 |
|------------------------------|---------------------------------------------------------------------------|
| `terratest` with Go           | Tests of resource application and rollback, validating outputs and routes     |
| `opa test` for policies    | Unit tests for security rules written in Rego                |
| `kitchen-terraform`          | Integration tests of temporary environments                             |
| Integration into the pipeline       | Automatic tests per PR or release, with archived logs and results    |

> 🧬 Guarantees that the provisioned infrastructure is functional and secure, validating behaviour beyond syntax.

---

## 📋 Governance of technical exceptions {#-governação-de-exceções-técnicas}

| Theme                                | Description                                                                 |
|-------------------------------------|---------------------------------------------------------------------------|
| Validation of exceptions with a cycle     | Each exception with an owner, deadline and formal review                            |
| Audit of executions with bypass   | Logs of bypasses or forced flags analysed periodically               |
| Automation of reassessment           | Jobs that flag expired exceptions or exceptions due for review                       |
| Exception reports per stack    | Compliance dashboards per project and environment                         |

> 🧾 Continuous governance of exceptions ensures that technical *"security debt"* is visible, traceable and reviewed.

---

## ✅ Conclusion {#-conclusão}

These recommendations are optional and reinforce the security of teams with high maturity or that operate in regulated contexts.

For applications with an L3 risk classification, it is recommended to consider a subset of these practices as a mandatory baseline.
