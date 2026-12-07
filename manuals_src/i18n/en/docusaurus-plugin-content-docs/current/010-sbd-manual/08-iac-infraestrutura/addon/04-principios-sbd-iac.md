---

id: principios-sbd-iac
title: Security by Design Principles applied to IaC
sidebar_position: 4
description: Interpretation of Security by Design principles in the specific context of Infrastructure as Code.
tags: [princípios, security by design, iac, fundamentos, arquitetura segura]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/08-iac-infraestrutura/addon/04-principios-sbd-iac.md
  source_sha256: e165869466d4d30c1d85411ef816b3963e08855e0ae0f3857cb24f89ef4c5f9a
  source_commit: 9b9e7d3efc165af0d8cfc1ae654e0635e39e8f44
  target_sha256: 83a5f96d9e5395fd281953e1b2c785dbc08d22c90ee76ec509597468701895c3
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, cycle_iteration, eu_startups, lifecycle_phase, provenance, sbdtoe_sbd, traceability, validation_evaluation]
  glossary_sha256: 46767002c07e981007842a5a6e1fd3d0a55bd0556eb116bf21aa2206f1cee218
  translated_at: 2026-12-07T09:37:11Z
  stamped_at: 2026-12-07T09:37:11Z
  reviewed_by: null
---

# 🛡️ Security by Design Principles applied to IaC Projects

## 🌟 Objective {#-objetivo}

Ensure that all IaC projects are designed and maintained on the basis of structural principles of **security by definition**, reinforcing the reliability and resilience of the infrastructure they provision.

> The IaC project is a critical asset and must reflect, in its own code and structure, the security principles applicable to any application at risk.
> This includes preserving a **secure, versioned baseline** over time, and not merely validating a one-off configuration at a single moment.

---

## 📌 Essential principles applicable to IaC projects {#-princípios-essenciais-aplicáveis-a-projetos-iac}

| Principle                   | Practical application in the IaC context                                                                             |
| --------------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Separation of environments**  | Independent directories, workspaces, pipelines and artefacts for `dev`, `staging`, `prod`                    |
| **Least privilege**       | Provisioned resources (e.g. roles, buckets, keys) must have only the strictly necessary permissions |
| **Traceability**         | All changes must be versioned and associated with author, ticket, environment and justification                |
| **Immutability**           | Critical resources must be redeployable, avoiding out-of-band changes                                   |
| **Consistency**            | Standardised naming conventions, tagging, directory layout and outputs                                      |
| **Controlled visibility** | Outputs, logs and metadata sufficient for auditing without exposing topology, secrets or permissions              |
| **Decoupling**          | Avoid hardcoded values, implicit dependencies and overlap between modules and environments                            |
| **Fail securely**           | Secure defaults (e.g. resources only created with tags and restrictive permissions by default)                     |
| **Baseline integrity** | Templates, modules, policies and exceptions keep review, versioning and deviation control over time |
| **Context minimisation** | Reduce to a minimum the exposure of plans, outputs, topology and metadata outside the controlled domain            |

---

## ⚠️ Untrusted code by origin {#️-código-não-confiável-por-origem}

Any IaC code that is:

* automatically generated,
* suggested by assisted tools,
* created from external templates,

**must be treated as untrusted code by origin**, regardless of the tool used.

Trust results exclusively from:

* automated technical validation;
* qualified human review (with appetite AP2 or AP3 declared, that of the policy-as-code rules under which the `plan` passes, outside the sensitive classes; [Policy 22 §2](/sbd-toe/assets/policies/policy-aprovacao-plan-iac#2-âmbito-e-obrigatoriedade));
* explicit evidence of approval;
* controlled execution in authorised pipelines.

This principle prevents systematic errors, insecure defaults or *hallucinations* from propagating automatically between environments.

---

## 📋 What must be done {#-o-que-deve-ser-feito}

1. Define and apply a structured layout for the repository, with logical separation of environments;
2. Use mandatory tags (environment, owner, type, criticality) on all provisioned resources;
3. Standardise names and variables, avoiding ambiguities and copy/paste errors;
4. Review permissions created by IaC, with particular attention to `iam_role`, `policy`, `security_group`, etc.;
5. Enforce a common structure across IaC projects, with base templates or approved scaffolding;
6. Avoid circular or implicit dependencies between modules and environments;
7. Treat *drift* and manual changes as a security failure and not as an acceptable exception;
8. Ensure that any automated change is validated and approved before execution.
9. Periodically review modules, templates, policies and exceptions to confirm that the secure baseline remains intact.

---

## ⚙️ Techniques and tools {#️-técnicas-e-ferramentas}

| Technique / Tool      | Practical application                                                          |
| ------------------------- | -------------------------------------------------------------------------- |
| IaC repository layout | `iac/ ├─ modules/ ├─ envs/ ├─ policies/ ├─ templates/`                     |
| Mandatory tagging       | `tags = { Environment = "prod", Owner = "appsec", ... }`                   |
| Pre-commit hooks          | Validation of naming, presence of tags and file structure             |
| Variable pattern       | `variable "environment" { type = string }` mandatory in all modules |
| Semantic tests         | OPA/Rego, Conftest to validate real impact and minimum policies           |
| Policy-as-Code            | Blocking of broad permissions, missing tags or incorrect naming        |
| Controlled reuse   | Validated base templates for `main.tf`, `variables.tf`, `outputs.tf`      |

---

## 🕒 When to apply {#-quando-aplicar}

| Lifecycle phase   | Expected action                                                 |
| ----------------------- | ------------------------------------------------------------- |
| Creation of the IaC project  | Define the layout and apply structural principles               |
| Addition of new modules | Review permissions, naming, outputs and tagging                   |
| Critical changes     | Revalidate adherence to the principles before approval         |
| Change of policy/template/provider | Revalidate the secure baseline and enforcement criteria   |
| Audit / review     | Verify traceability, tagging, exposure minimisation and baseline integrity |

---

## 👥 Profiles involved {#-perfis-envolvidos}

| Profile             | Responsibilities                                                  |
| ------------------ | ------------------------------------------------------------------ |
| DevOps / Cloud     | Implement structure, tagging, segregation and review of permissions |
| Security / AppSec | Define default policies and validate SbD principles                 |
| Architecture        | Approve layout, naming and output standards                      |
| DevOps / SRE (Platform) | Provide shared scaffolds, templates and validations             |

---

## 🧪 Practical examples {#-exemplos-práticos}

* `envs/prod/` directory with a `main.tf` file, where `variable "environment"` is mandatory;
* Mandatory tagging on resources such as `aws_instance`, `aws_s3_bucket`, validated by OPA;
* Example OPA rule:

```rego
deny[msg] {
  input.resource_type == "aws_s3_bucket"
  not input.tags["Environment"]
  msg := "Missing Environment tag on S3 bucket"
}
```

---

## ✅ Direct benefits {#-benefícios-diretos}

* Reduction of structural risk in the environments managed by IaC;
* Prevention of unintended exposure of topology and permissions;
* Consolidation of SbD principles across teams and projects;
* Capacity for consistent and auditable technical enforcement.

---

## 🔗 Cross-references {#-referências-cruzadas}

| Document                                       | Relation                                      |
| ----------------------------------------------- | -------------------------------------------- |
| `addon/02-validacoes-e-checks.md`               | Automated validations and evidence           |
| `addon/03-governanca-modulos.md`                | Module governance and supply chain         |
| `addon/11-uso-ferramentas-automatizadas-iac.md` | Automation and assisted tools           |
| SAMM (AA2.1, CM1.3)                             | Architecture standards and change control |
| SSDF (CM.5)                                     | Secure design and separation of environments       |
| SLSA                                            | Code provenance and traceability     |
