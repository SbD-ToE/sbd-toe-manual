---
id: seguranca-dependencias
title: Dependency Security
sidebar_position: 3
description: Practices for managing and validating external dependencies to ensure integrity, currency and security in the code
tags: [dependências, segurança, sbom, gestão, validação]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/06-desenvolvimento-seguro/addon/03-seguranca-dependencias.md
  source_sha256: e781758ac51e38aa33fa425942b9632fa4c59f5837055b040700d11464f4e873
  source_commit: e85d42be15ef0d0cdba7a2f557e7e72ce3fa28d6
  target_sha256: da7c20aa3d2abff124509a799d06fe786a909fda0435e9b11af4b31fd9fef57f
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, role_tech_lead, traceability, validation_evaluation]
  glossary_sha256: edb115c4b53646e77a49b3ff7356ce4d54693d275478c5bf0f85aebec4ea7535
  translated_at: 2026-12-08T12:46:04Z
  stamped_at: 2026-12-08T12:46:04Z
  reviewed_by: null
---

# Dependency Security

> 💡 Practical note:  
> SCA tools detect known vulnerabilities (CVEs) in libraries and packages used at build, run or test time. They are useful for applying a policy of continuous validation with automated enforcement; the legitimacy, necessity and currency of each dependency still call for the technical team's critical analysis.

---

## 📌 Objectives {#-objetivos}

- Reduce the risk of exploitation through outdated or compromised libraries.
- Ensure that all dependencies have a technical justification and security validation.
- Establish a traceable process for approval and version control.
- Facilitate the automation of checks (SCA) and blocking in CI/CD.
- Support internal and external audits with evidence of technical control.

---

This document defines the minimum criteria for the secure use of external dependencies (and reused internal ones), ensuring that they are validated against known vulnerabilities, technically legitimised by the team and kept up to date and traceable over time.

---

## 👥 Who should apply it {#-quem-deve-aplicar}

- **Developers**: when adding or updating packages.
- **Tech leads / technical reviewers**: when approving PRs with changes to `package.json`, `pom.xml`, `requirements.txt`, etc.
- **Security / AppSec team**: when defining allowlists or approval rules.

---

## ⏱️ When to apply it {#️-quando-aplicar}

- Whenever a dependency is introduced or updated.
- Periodically, by automated means (e.g. nightly scans).
- Before each release or delivery to production.
- During audits or security reviews.

---

## 🧱 Mandatory requirements {#-requisitos-obrigatórios}

1. **CVE validation through SCA (Software Composition Analysis)**
   - Automated scans with alerts and reports per PR or build.
   - Integration with CI/CD.

2. **Approved list (allowlist) and exclusion policy (denylist)**
   - Avoid unaudited, unmaintained or abandoned libraries.
   - Mandatory for projects classified L2/L3.

3. **Explicit technical validation in PRs**
   - Justification for the inclusion.
   - Assessment of the library's maintenance and origin.

4. **Regular package updates**
   - Require updates of obsolete, vulnerable or deprecated packages.
   - Automate alerts per dependency with a known, unmitigated CVE.

5. **Differentiated management of runtime vs. dev/test dependencies**
   - Apply validation proportionate to the risk of exploitation in production.

---

## 🚨 Risk signals {#-sinais-de-risco}

- Libraries without signs of maintenance in the last 12 months (criterion of Policy 10 §3.1).
- Packages with little adoption and no official release.
- Scripts or binaries included without validation.
- Private forks without upstream updates.

---

## ✅ How to validate {#-como-validar}

- Automated scans on each commit/PR (`dependency-check`, `snyk test`, etc.).
- Formal approval of each new package, recommended at L1 and mandatory at L2/L3 (Policy 10 §3.3).
- Blocking triggers in the pipeline for severe vulnerabilities.
- Review of the dependency's changelog and repository.

---

## 🧾 How to evidence it {#-como-evidenciar}

- Dependency scanner execution logs.
- Versioned `.approved-deps.yml` file or equivalent.
- PR comment with the validation and the justification for the new dependency.
- Update history in the repository or package management system.

---

## 🔄 Link to other practices {#-ligação-a-outras-práticas}

| Theme                                    | Associated file               |
|-----------------------------------------|----------------------------------|
| Linters and validations in the pipeline        | `addon/02-linters-validacoes.md` |
| Justification of exceptions                | `addon/05-excecoes-e-justificacoes.md` |
| Validation integrated into code review| `addon/08-validacoes-codigo.md` |
| Traceability in code and PRs         | `addon/09-anotacoes-evidencia.md` |

---

> 📌 The inclusion of insecure dependencies is a known route to application compromise, and so the validation process must be systematic, traceable and blocking in critical cases.
