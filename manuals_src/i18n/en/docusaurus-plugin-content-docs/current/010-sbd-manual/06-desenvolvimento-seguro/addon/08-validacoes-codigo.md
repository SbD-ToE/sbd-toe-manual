---
id: validacoes-codigo
title: Security Validations in Code
sidebar_position: 8
description: Techniques and tools to ensure the presence of security controls directly in source code
tags: [validação, código, segurança, automação, integração contínua]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/06-desenvolvimento-seguro/addon/08-validacoes-codigo.md
  source_sha256: d44410d3b17c7d2a81792ebea5fc0854a99dedb1aa1d8aeca46761d36ceeb735
  source_commit: e85d42be15ef0d0cdba7a2f557e7e72ce3fa28d6
  target_sha256: b2b13201c334b73b77cd8c5b6a84424a972bcebdc7ad766fa38f948e61102cb0
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [framework_source_corpus, maturity, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 9f2a705f81cf410ba517be8c6bb8e64012374df307900f4fcdfec6b689810dcd
  translated_at: 2026-12-08T12:46:08Z
  stamped_at: 2026-12-08T12:46:08Z
  reviewed_by: null
---


# Security Validations in Code

> 💡 Practical note:  
> SAST tools make it possible to run security validations directly on the code, during development, in PRs or in CI/CD pipelines. These validations complement human review and must be configured with mandatory minimum criteria per project. Their effectiveness depends on integration with review practices, technical onboarding and exception control.

---

## 📌 Objectives {#-objetivos}

- Identify vulnerabilities in source code before delivery.
- Automate repetitive verifications and detect trivial flaws consistently.
- Support the review process with objective and traceable criteria.
- Increase the team's maturity in detecting and responding to security problems.

---

## 👥 Who should apply it {#-quem-deve-aplicar}

- **Developers**: when writing and validating code locally.
- **Technical reviewers**: when approving code and releases.
- **Security team**: when defining rules, metrics and severity.

---

## ⏱️ When to apply it {#️-quando-aplicar}

- During development (locally or via the IDE)
- When submitting a pull request
- Before each release (via CI/CD)
- In internal audits or certified deliveries

---

## 🧱 Mandatory requirements {#-requisitos-obrigatórios}

1. **Mandatory automated validations with SAST tools**
   - Must run on each PR or commit.
   - The result must be visible and traceable.

2. **Blocking on critical or unjustified failures**
   - High-severity CWE must prevent a merge without an approved exception.

3. **Integration with PR templates**
   - Indicate whether validation was run, which tool was used, and whether there are pending findings.

4. **Definition of minimum criteria by severity**
   - E.g. reject code with "High" findings, allow "Low" with an annotation.

5. **Traceability of fixed, accepted or justified findings**
   - Findings must have a justification or a clear status (accepted, false positive, mitigated).

---

## ✅ How to validate {#-como-validar}

- Reports generated automatically in the CI/CD or in PRs.
- Review checklists with reference to findings and their resolution.
- Explicit marking in affected files or comments in the PR.
- Links to scan evidence (e.g. tool output, scanner report or dashboard).

---

## 🧾 How to evidence it {#-como-evidenciar}

- Archived logs from SAST/SCA tools.
- PR annotation with findings + resolution.
- Per-release report with metrics on critical findings resolved vs. justified.
- Verification scripts used in the versioned pipelines.

---

## 🔄 Link to other practices {#-ligação-a-outras-práticas}

| Theme                                | Associated file               |
|-------------------------------------|----------------------------------|
| Linters and local validations         | `addon/02-linters-validacoes.md` |
| Justification of exceptions            | `addon/05-excecoes-e-justificacoes.md` |
| Traceability and evidence         | `addon/09-anotacoes-evidencia.md` |
| Team guidelines                | `addon/07-guidelines-equipa.md` |

---

> 📌 Automated code validation is a mandatory stage of the SDLC, with clear criteria, objective evidence and integration with the review processes.
