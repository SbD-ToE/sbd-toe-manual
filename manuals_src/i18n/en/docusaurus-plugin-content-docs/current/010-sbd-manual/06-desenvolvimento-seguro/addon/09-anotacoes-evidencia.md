---
id: anotacoes-evidencia
title: Annotations and Evidence of Validations
sidebar_position: 9
description: Strategies for annotating security validation decisions and evidence in the code itself or in the development cycle
tags: [evidência, anotação, validação, rastreabilidade, SDLC]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/06-desenvolvimento-seguro/addon/09-anotacoes-evidencia.md
  source_sha256: 478558fab084f8c95c6cc20ae72c64046442c93d66418ce84c417bfa7e1e4122
  source_commit: e85d42be15ef0d0cdba7a2f557e7e72ce3fa28d6
  target_sha256: ad39777e0562182998e2c33e89f01411d14b46e1533621f400665e5932bfc6f2
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, cycle_iteration, framework_source_corpus, practitioner_manual, requirement_runtime, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 8d1fbd7caf7a615c937de044e4f845b0d31f72e5d5ef4eb13249b1b58667e3c4
  translated_at: 2026-12-08T12:46:09Z
  stamped_at: 2026-12-08T12:46:09Z
  reviewed_by: null
---

# Annotations and Evidence of Validations

> 💡 Practical note:  
> Repository platforms, scanners and editors allow the use of structured comments, labels and markings indicating that a security validation has been carried out, or that an exception has been accepted. These annotations make review more effective, build traceability and serve as auditable evidence of the application of the security guidelines.

---

## 📌 Objectives {#-objetivos}

- Make the application of security validations visible and traceable.
- Facilitate technical reviews and internal audits.
- Reinforce the culture of explicit validation and accountability for technical decisions.
- Support exception processes, review of findings and quality control.

---

## 👥 Who should apply it {#-quem-deve-aplicar}

- **Developers**: when writing or reviewing sensitive code.
- **Technical reviewers**: when accepting PRs with a security impact.
- **Security / AppSec**: when assessing exceptions, justifications and traceability.

---

## ⏱️ When to apply it {#️-quando-aplicar}

- During development, in code with security requirements or risk.
- At the time of review of sensitive PRs and pull requests.
- When justifying findings from SAST/SCA tools.
- Whenever an exception is accepted or mitigated by design.

---

## 🧱 Good annotation practices {#-boas-práticas-de-anotação}

1. **Use standardised and searchable markings**
   - E.g. `@sec:input-validated`, `@sec:auth-required`, `@sec:checked`, `@sec:waived`

2. **Annotate directly in the code, next to the critical function**
   - Preferably before blocks of sensitive logic.

3. **Associate the annotation with the formal reference (requirement, exception, finding)**
   - E.g. `@sec:justificado: SEC-EXC-014` (the exception syntax used throughout the chapter), `@sec:reviewed-CWE79`

4. **Reuse comments in reviews and reports**
   - Annotations serve as a source for generating evidence and reports.

5. **Annotate only where there is an explicit decision**
   - Useless comments reduce the signal-to-noise ratio and lose technical value.

---

## ✅ How to validate {#-como-validar}

- Automated verification by script (e.g. `grep @sec:` or verification in CI).
- Technical review checklist with a mark for the presence of tags.
- Manual confirmation by a reviewer that the annotation is justified.
- Integration with traceability panels (e.g. internal dashboards).

---

## 🧾 How to evidence it {#-como-evidenciar}

- Presence of the annotations in versioned code (per commit or PR).
- Scan logs that reference or extract these markings.
- Release reports indicating annotated blocks and their function.
- Traceability table `@sec:*` → requirement/finding → justification (if an exception).

---

## 🔄 Link to other practices {#-ligação-a-outras-práticas}

| Theme                                      | Associated file               |
|-------------------------------------------|----------------------------------|
| Justification of exceptions                  | `addon/05-excecoes-e-justificacoes.md` |
| Code review and validation             | `addon/08-validacoes-codigo.md` |
| Development and team guidelines    | `addon/01`, `addon/07`           |
| Integrated linters and scanners             | `addon/02`, tools with tagging |

---

> 📌 Annotations are a lightweight means of making validations auditable and traceable. They are part of the normal technical process and follow conventions defined by the team or by the organisation.
