---

id: controle-enforcement
title: Execution Control and Policy Enforcement in IaC
sidebar_position: 6
description: Technical and organisational mechanisms to ensure automatic enforcement of security policies in IaC pipelines.
tags: [enforcement, controlo, políticas, iac, pipelines, segurança]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/08-iac-infraestrutura/addon/06-controle-enforcement.md
  source_sha256: 25d676c31ad80afc0fb4b42763d5c174adcb1de7764d5eb715cb1de48f705b48
  source_commit: 171167c28dc2ffd12b4ddeb24a7e389c440c64c1
  target_sha256: cc0eeec83878a7dbf8065c514e3dd093a1676233dd6ae31db9a4e64a4e9c6b81
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, discipline, lifecycle_phase, practitioner_manual, verificacao_check, verification_taxonomy]
  glossary_sha256: 0a6f3effe9cf62bdc2a6f58e185a56dbabec150901204203e9fb1cfe719202a0
  translated_at: 2026-12-08T12:46:37Z
  stamped_at: 2026-12-08T12:46:37Z
  reviewed_by: null
---

# 🛡️ Continuous Enforcement of Security Policies and Rules in IaC

## 🎯 Objective {#-objetivo}

Ensure that all Infrastructure as Code (IaC) projects meet minimum security requirements in an automatic, consistent and verifiable way, through *policy enforcement* mechanisms integrated into the development and operations lifecycle.

This file defines how policies are applied technically; which policies they are is defined in the requirements and in organisational policies.

> Enforcement is a structural defence mechanism: when it fails, security comes to depend solely on human discipline.

---

## 🔖 What must be done {#-o-que-deve-ser-feito}

1. Define formal organisational policies applicable to IaC (security, identity, network, data);
2. Translate those policies into executable and testable rules (*policy-as-code*);
3. Integrate enforcement in a blocking way into the CI/CD pipelines (pre-merge, pre-apply);
4. Centralise the rules in a controlled repository, with versioning and formal approval;
5. Allow temporary exceptions that are justified, traceable and have automatic *expiry*;
6. Continuously measure and review the effectiveness of enforcement (blocks, exceptions, bypass).

---

## ⚖️ How it must be done {#️-como-deve-ser-feito}

| Component          | Technical prescription                                                  |
| ------------------- | ------------------------------------------------------------------- |
| Policy engine | OPA/Rego, Sentinel (HashiCorp), Conftest, InSpec                    |
| Model              | Declarative, versioned and testable *Policy-as-Code*                 |
| Trigger             | Mandatory execution on PR/MR, *pre-merge* and *pre-apply*            |
| Severity          | Classification by impact (warn / block), aligned with L1–L3        |
| Feedback            | Clear, actionable messages per violated rule                     |
| Logging             | Central record of results per project, commit, author and environment |
| Exceptions            | Controlled per rule, with justification, TTL and AppSec/GRC approval |

---

## 🗓️ When to apply {#️-quando-aplicar}

| Moment                      | Expected action                                    |
| ---------------------------- | ------------------------------------------------ |
| Pull Request with IaC         | Mandatory execution of *policy checks*          |
| Pre-apply in real environments | Blocking enforcement before any `apply` |
| Policy update     | Review and controlled *rollout* of the rules        |
| Bypass detection           | Immediate alert + root cause analysis          |

---

## 💼 Practical examples {#-exemplos-práticos}

### ✏️ Example Rego rule (OPA) {#️-exemplo-de-regra-rego-opa}

```rego
deny[msg] {
  input.resource_type == "aws_s3_bucket"
  not input.tags.Environment
  msg := "Missing mandatory 'Environment' tag on S3 bucket"
}
```

### 🌍 Integration into the pipeline (GitHub Actions) {#-integração-em-pipeline-github-actions}

```yaml
- name: Policy enforcement (OPA)
  run: conftest test ./iac/envs/prod
```

**Expected result:**

* Violation → immediate *fail* of the job;
* Clear message associated with the rule;
* Evidence persisted for auditing.

---

## 📈 Direct benefits {#-benefícios-diretos}

* Reduction of risk from human error or omission;
* Consistent application of organisational policies;
* Objective and reproducible auditing;
* Less dependence on manual review;
* Solid technical foundation for *zero trust* in IaC.

---

## 🔗 Cross-references {#-referências-cruzadas}

| Document                                       | Relation to this file                                 |
| ----------------------------------------------- | --------------------------------------------------------- |
| `addon/02-validacoes-e-checks.md`               | Technical validations and quality before enforcement      |
| `addon/04-principios-sbd-iac.md`                | Fail securely, least privilege, controlled visibility |
| `addon/11-uso-ferramentas-automatizadas-iac.md` | Specific rules for automation and external tools  |
| `canon/20-checklist-revisao.md`                 | Binary verification of policy application            |
