---
id: linters-validacoes
title: Linters and Local Security Validations
sidebar_position: 2
description: Rules and tools for security validation directly in the development environment (pre-commit, IDE, CLI)
tags: [linters, validação, IDE, pre-commit, segurança, automação]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/06-desenvolvimento-seguro/addon/02-linters-validacoes.md
  source_sha256: 9922e1a363294e7f02f24edd3b9376f4a248c226f7759ae942dcb9d7458bb410
  source_commit: e85d42be15ef0d0cdba7a2f557e7e72ce3fa28d6
  target_sha256: 9a5982d761ce334f7addf4ed0b5a503339343c6ab1167b93d86fa317019cedae
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, maturity, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: d6fd123727140f4710eefd1ab5924aaabb3aa7d12935c557fd42fd5cf4f37337
  translated_at: 2026-12-08T12:46:03Z
  stamped_at: 2026-12-08T12:46:03Z
  reviewed_by: null
---

# Linters and Local Security Validations

> 💡 Practical note:  
> Most languages and frameworks have configurable linters and validators, many with basic security rules by default, and IDEs allow custom rules to be applied. Used before the commit, they prevent bad practices from reaching the main repository.

---

## 📌 Objectives {#-objetivos}

- Ensure that common errors and bad practices are detected before code is submitted.
- Increase the consistency and technical quality of the code produced.
- Automate security validations, reducing exclusive reliance on human review.
- Establish auditable minimum validation criteria before changes are integrated into the repository.

---

This document defines the minimum requirements for local validation and security linting that must be present in any active project. Consistent application of these validations reduces the introduction of trivial security errors and improves the traceability of fixes.

---

## 👥 Who should apply it {#-quem-deve-aplicar}

- **Developers**, while writing code.
- **Technical leads** when configuring the repository and pipelines.
- **PR reviewers**, ensuring that the linters have been run and passed.

---

## ⏱️ When to apply it {#️-quando-aplicar}

- Before any commit or push.
- When the PR is created (via hook or pipeline).
- During technical reviews.
- Periodically, as part of maintenance tasks.

---

## 🧱 Minimum requirements {#-requisitos-mínimos}

1. **Mandatory local execution of linters with minimum security rules**
   - Must be part of the development flow
   - E.g. ESLint with the `eslint-plugin-security` plugin, Bandit for Python

2. **Validation integrated into the PR via CI/CD**
   - The pipeline must block merges in the event of critical failures
   - Rules must be visible and justifiable

3. **Rules aligned with the internal secure coding guidelines**
   - Linters must reinforce what is defined in `addon/01-boas-praticas-codigo.md`

4. **Versioned and auditable configuration**
   - The `.eslintrc`, `.pylintrc`, `.semgrep.yml` files, etc., must be in the repository
   - Updates must be tracked and justified

---

## 🚨 Common flaws detectable with linters {#-falhas-comuns-detetáveis-com-linters}

- Use of `eval`, `exec`, `innerHTML` without escaping
- Missing verification of mandatory parameters
- Inclusion of dead code, sensitive comments or debugging
- Instances of known vulnerabilities (by CWE) with autofix

---

## ✅ How to validate {#-como-validar}

- Local execution before the commit (`pre-commit`, `make lint`, etc.)
- Automatic execution in build or PR pipelines
- Presence of reports or logs in the PR
- Integration with the IDE and visible alerts during development

---

## 🧾 How to evidence it {#-como-evidenciar}

- Pipeline logs showing the linters being run
- Screenshot or output integrated into the PR
- Versioned linter configuration files
- Validation mark in the PR template (`[x] Linter executado e sem falhas`)

---

## 🔄 Link to other practices {#-ligação-a-outras-práticas}

| Theme                                | Associated file               |
|-------------------------------------|----------------------------------|
| Secure development guidelines | `addon/01-boas-praticas-codigo.md` |
| Validations in the CI/CD pipeline        | `addon/08-validacoes-codigo.md` |
| Justification of exceptions            | `addon/05-excecoes-e-justificacoes.md` |
| Annotation of validations              | `addon/09-anotacoes-evidencia.md` |

---

> 📌 Missing or optional linting is a sign of low technical maturity and latent risk. These practices must be mandatory, verified and auditable in every project.
