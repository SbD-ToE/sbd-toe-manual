---
id: boas-praticas-codigo
title: Good Practices for Writing Secure Code
sidebar_position: 1
description: Recommendations for writing secure code by language and stack, including prohibited patterns and validated good practices
tags: [desenvolvimento, boas práticas, secure coding, requisitos, segurança]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/06-desenvolvimento-seguro/addon/01-boas-praticas-codigo.md
  source_sha256: 704d8d4b585c3c1b037f685999c2787a15f79bb8461d20e408fc84cfb6bf9aac
  source_commit: e85d42be15ef0d0cdba7a2f557e7e72ce3fa28d6
  target_sha256: ec1f945d145db6855207b532e7a5e5606b52e68f36b1ad25c766864b250c00fc
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [framework_source_corpus, layer, role_tech_lead, traceability, transversal, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 5ded73a407a29858ef080587e023271516147ac0caf65215bd2d8e137de93418
  translated_at: 2026-12-08T12:46:02Z
  stamped_at: 2026-12-08T12:46:02Z
  reviewed_by: null
---


# Good Practices for Writing Secure Code

> 💡 Practical note:  
> Many static analysis tools and linters include by default security rules that cover several of the practices described here. These rules must be customised, audited and aligned with the organisation's technical context. The tools facilitate the verification of these good practices, which still have to be defined.

---

This document establishes the minimum set of good practices for writing secure code, which must be followed by all development teams and validated during development, review and release.

These practices must be integrated into the organisation's technical guidelines and code review routines.

---

## 📌 Objectives {#-objetivos}

- Reduce the introduction of common vulnerabilities (e.g. CWE Top 25)
- Increase the readability, maintainability and security of code
- Standardise behaviour across teams
- Integrate security from the very first commit

---

## 👥 Who should apply it {#-quem-deve-aplicar}

- **Developers**: while writing and refactoring code.
- **Technical reviewers** (peer reviewers, tech leads): while analysing PRs.
- **Security / AppSec teams**: as a cross-cutting validation criterion.

---

## ⏱️ When to apply it {#️-quando-aplicar}

- Whenever production source code is started or changed.
- During technical reviews of PRs.
- In internal audits or security reviews.
- During the technical onboarding of new developers.

---

## 🧱 Essential practices {#-práticas-essenciais}

1. **Avoid copying code from the internet without validation**
   - Justify and review copied snippets (StackOverflow, GitHub, etc.)
   - Validate security and licensing

2. **Separate business logic from presentation logic**
   - Minimises the risk of injection (e.g. XSS)
   - Improves testability and security per layer

3. **Avoid code duplication (DRY)**
   - Increases traceability
   - Reduces security inconsistencies

4. **Avoid using dangerous or deprecated functions**
   - E.g. `eval`, `exec`, `system`, `strcpy`, `innerHTML` without sanitisation
   - Replace them with secure alternatives

5. **Use meaningful and expressive names**
   - Increases comprehensibility and reduces logic errors

6. **Keep comments useful and up to date**
   - Outdated comments lead to errors

7. **Remove dead or commented-out code before final commits**
   - Obsolete code is a source of security flaws

---

## 🚨 Prohibited practices {#-práticas-proibidas}

- Use of hardcoded *secrets* (e.g. tokens, passwords)
- Inclusion of *debug code* or *console logging* in production
- Direct access to `request` without validation/sanitisation
- Query strings built by concatenation
- Commit of altered dependencies without review (formal approval is mandatory at L2/L3 and recommended at L1, Policy 10 §3.3)

---

## ✅ How to validate {#-como-validar}

These practices must be validated through:

- Code review checklists (see `addon/08-validacoes-codigo.md`)
- Automated linters with mandatory minimum rules (see `addon/02-linters-validacoes.md`)
- PRs with mandatory reviewers and semantic annotation (see `addon/09-anotacoes-evidencia.md`)

---

## 🧾 How to evidence it {#-como-evidenciar}

Evidence of the application of these practices may be:

- Presence of an annotation in the code (`@sec:checked`, `@sec:input-validated`)
- Explicit validation in the PR template
- Linter execution logs in the CI/CD
- Inclusion in the technical review report

---

## 🔄 Link to other practices {#-ligação-a-outras-práticas}

| Theme                                 | Associated file         |
|--------------------------------------|----------------------------|
| Linters and automated validations     | `addon/02-linters-validacoes.md` |
| Secure dependency management       | `addon/03-seguranca-dependencias.md` |
| Code reviews with a checklist     | `addon/08-validacoes-codigo.md` |
| Traceability in code            | `addon/09-anotacoes-evidencia.md` |
| Justification of exceptions             | `addon/05-excecoes-e-justificacoes.md` |

---

> 📌 These practices are cross-cutting and apply across all of the organisation's technical stacks and languages. Without them, automated validations lose effectiveness and the codebase is exposed to trivial flaws.
