---

id: exemplos-praticas-boas
title: Examples of Secure IaC Good Practices
sidebar_position: 5
description: Annotated examples of code and secure practices to apply in Infrastructure as Code repositories.
tags: [exemplos, boas práticas, iac, código seguro, repositórios]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/08-iac-infraestrutura/addon/05-exemplos-praticas-boas.md
  source_sha256: 208f0a92549d7a4c8d8c6a1626b8ef2666c7964521411086784ba7c2e1f44ea2
  source_commit: 171167c28dc2ffd12b4ddeb24a7e389c440c64c1
  target_sha256: b4cc40efeb5a6a8d2e91ea371451e24e42bc03ca509abce5469311f3a02f946b
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, traceability, validation_evaluation]
  glossary_sha256: 9c7b5947e75e98242f407d95526ddbe46a8d217cdf459331467e6f932143bf1e
  translated_at: 2026-12-08T12:46:36Z
  stamped_at: 2026-12-08T12:46:36Z
  reviewed_by: null
---

# 🛠️ Examples of Secure Structure and Practices in IaC Projects

## 🎯 Objective {#-objetivo}

Present concrete, reusable and auditable examples of how to structure and operate Infrastructure as Code (IaC) projects in a secure, coherent way aligned with the practices prescribed in this chapter.

This file is illustrative and operational in nature: it does not introduce new requirements and shows how to apply the existing ones correctly.

---

## 📁 Recommended repository structure {#-estrutura-recomendada-de-repositório}

```text
iac/
├── modules/
│   └── networking/
│       ├── main.tf
│       ├── variables.tf
│       ├── outputs.tf
│       └── README.md
├── envs/
│   ├── dev/
│   │   ├── main.tf
│   │   └── backend.tf
│   ├── staging/
│   └── prod/
├── policies/
│   ├── opa/
│   └── conftest/
├── .github/workflows/
│   └── validate.yaml
├── .pre-commit-config.yaml
├── LICENSE
└── README.md
```

**Security properties ensured:**

* Physical and logical separation of environments;
* Controlled and reusable modularisation;
* Native integration of *policy-as-code*;
* Direct support for traceability and auditing.

---

## 🏷️ Example of mandatory tagging {#️-exemplo-de-tagging-obrigatório}

```hcl
tags = {
  Environment = var.environment
  Owner       = var.owner
  Application = var.application
  Criticality = var.criticality
  ManagedBy   = "Terraform"
}
```

* *Tags* are applied by default to all resources;
* The absence of any mandatory *tag* must result in a blocking failure via OPA/Rego.

---

## 🔐 Example of permission control (least privilege) {#-exemplo-de-controlo-de-permissões-privilégio-mínimo}

```hcl
resource "aws_iam_role" "example" {
  name = "app-deploy-role"

  assume_role_policy = jsonencode({
    Version = "2012-10-17"
    Statement = [
      {
        Effect = "Allow"
        Principal = {
          Service = "ec2.amazonaws.com"
        }
        Action = "sts:AssumeRole"
      }
    ]
  })

  managed_policy_arns = [aws_iam_policy.least_privilege.arn]
}
```

**Security notes:**

* No broad policy (`*`) is permitted by default;
* Permissions are explicitly attached and validated in *policy-as-code*;
* Mandatory review for any change to IAM.

---

## 🔄 Example of secure use of external modules {#-exemplo-de-uso-seguro-de-módulos-externos}

```hcl
module "vpc" {
  source = "git::https://github.com/org/vpc-module.git?ref=v1.2.3"

  cidr_block  = "10.0.0.0/16"
  environment = var.environment
}
```

**Good practices demonstrated:**

* Explicit reference to an immutable *tag* (`ref=vX.Y.Z`);
* Verifiable origin;
* Compatible with *digest* and *attestation* validation in the pipeline.

---

## 💪 Example of a CI workflow for IaC validation {#-exemplo-de-workflow-ci-para-validação-iac}

```yaml
name: Validate IaC

on:
  pull_request:
    paths:
      - 'iac/**'

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3

      - name: Terraform Format
        run: terraform fmt -check -recursive

      - name: Terraform Validate
        run: terraform validate

      - name: TFLint
        uses: terraform-linters/setup-tflint@v1

      - name: tfsec
        run: tfsec ./iac

      - name: Checkov
        run: checkov -d ./iac
```

**Guarantees provided by the pipeline:**

* Syntactic and structural validation;
* Early detection of misconfigurations;
* Automatic blocking of non-conformities;
* Auditable evidence per PR/MR.

---

## 🧷 *Pre-commit hooks* template {#-template-de-pre-commit-hooks}

```yaml
repos:
  - repo: https://github.com/antonbabenko/pre-commit-terraform
    rev: v1.66.1
    hooks:
      - id: terraform_fmt
      - id: terraform_validate
      - id: terraform_tflint
      - id: terraform_tfsec
```

**Objective:**

* Shorten the *feedback loop*;
* Eliminate trivial errors before CI;
* Normalise quality across contributors.

---

## 🔗 Link to requirements {#-ligação-a-requisitos}

| Applied example                 | Related requirements   |
| -------------------------------- | ------------------------- |
| Modular repository structure | IAC-002, IAC-005          |
| Mandatory tagging              | IAC-006, IAC-008          |
| Use of versioned modules       | IAC-004                   |
| CI workflow with scanners         | IAC-003                   |
| Pre-commit hooks                 | IAC-003                   |

---

## ✅ Direct benefits {#-benefícios-diretos}

* Accelerates the consistent adoption of secure IaC;
* Reduces variation between projects and teams;
* Facilitates auditing and technical *onboarding*;
* Turns security into an *operational default*.

---

> 🔗 These examples are aligned with the practices of SSDF (PW.6), SLSA (Build L2) and OWASP SAMM (*Implementation* function, *Secure Build* practice), serving as operational reference material for technical teams.
