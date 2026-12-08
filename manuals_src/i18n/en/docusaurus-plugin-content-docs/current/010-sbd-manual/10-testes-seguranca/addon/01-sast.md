---
id: sast
title: Static Code Validation (SAST)
description: Application of static testing to source code for early detection of vulnerabilities and security flaws.
tags: [sast, validação, segurança, código, análise estática]
sidebar_position: 2
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/addon/01-sast.md
  source_sha256: 4042ae8e5b58c8a0e5407f5c995e779c1328f823a905d24d00c59862b6651063
  source_commit: 90fcfb3d9068dcd36ee0e1b9cb15c9c2baae5136
  target_sha256: 8ea265f3a3bcaa9d5bf9b4479b1aada05d886249bbe9e75e54b1341c65b555ba
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, framework_source_corpus, traceability, validation_evaluation]
  glossary_sha256: 1e1cd231cca9f095b80594f46876dd7d21ffbf7525563acf00f75ed4ab232b18
  translated_at: 2026-12-08T12:47:09Z
  stamped_at: 2026-12-08T12:47:09Z
  reviewed_by: null
---

# Static Security Testing (SAST)

## Objective {#-objetivo}

To detect security vulnerabilities in source code before the application runs, through automated static analysis, ensuring:

- Early and continuous feedback to development teams;
- Traceability between code, findings and security requirements;
- Automated integration with the development cycle and CI/CD;
- Risk reduction without impact on productivity.

SAST is the foundation of shift-left validation, because it detects flaws without running the application.

---

## 🔍 What SAST is {#-o-que-é-sast}

SAST (Static Application Security Testing) analyses source code or bytecode, without running the application, to identify dangerous patterns, bad practices, logic flaws and potential vulnerabilities.

It can be performed by:

- Language tooling (linters with security rules);
- Generic scanners (e.g. commercial tools);
- Configurable semantic engines (e.g. with custom rules).

SAST complements dynamic and manual testing and does not replace runtime validation.

---

## ⚙️ How to apply {#️-como-aplicar}

1. Select the appropriate tool per stack (e.g. Node, Java, .NET, Python);
2. Define minimum acceptance rules and thresholds (e.g. critical flaws block the build);
3. Run automatically on every pull request and build pipeline;
4. Emit findings with traceability by line of code and commit;
5. Maintain a baseline that separates accepted findings from new ones;
6. Document exceptions and justify false positives, with AppSec follow-up.

Findings may carry tags that associate them with requirements (e.g. `EX-REQ-205`, an illustrative identifier that does not correspond to the Ch. 02 Requirements Catalogue) and with mitigations.

---

## ✅ Good practices {#-boas-práticas}

- Run SAST locally (pre-commit) and in the pipeline (CI);
- Tune rules to reduce false positives and noise;
- Establish a clear policy of blocking findings by severity;
- Integrate with the team's backlog for triage and management;
- Validate the coverage of the analysis (e.g. ignored files, exclusions);
- Reassess configurations with each technological evolution.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                       | Relationship with SAST                            |
|--------------------------------|-----------------------------------------------|
| Chapter 02 - Requirements       | Validates `EX-REQ-203`, `EX-REQ-205`, `EX-REQ-303`        |
| Chapter 06 - Development  | Reinforces secure coding practices             |
| Chapter 07 - Secure CI/CD     | See `07-validacoes-seguranca-integradas.md`             |
| `06-cobertura-e-priorizacao.md`| Defines analysis targets and priorities       |
| `08-gestao-findings.md`        | Ensures effective handling of the results      |
| `09-feedback-equipa.md`        | Involvement of the teams in validation         |

*Illustrative identifiers (`EX-…`); they do not correspond to the Ch. 02 Requirements Catalogue.*
