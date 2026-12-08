---
id: validacao-regressao
title: Security Regression Tests
description: Recurring validation of previously fixed vulnerabilities to prevent their reintroduction in future versions.
tags: [regressão, testes, segurança, validação contínua]
sidebar_position: 6
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/addon/05-validacao-regressao.md
  source_sha256: 2af8a135a72612c5f075d1ac6f914949f853f6cba745658f2e00c7495ad48d55
  source_commit: 4389828ccf146ce79414025464b803f6a3e2212b
  target_sha256: d304cfc329f7137bda63d71459fb3ed735b4f412d135f30e671265f5866074a7
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, maturity, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: f8a6d2aa8231c9ec11b9cc0c5b4f1fa5c40c71b064259100ef396164e06c0af8
  translated_at: 2026-12-08T12:47:13Z
  stamped_at: 2026-12-08T12:47:13Z
  reviewed_by: null
---


# Security Regression Validation

## Objective {#-objetivo}

To ensure that previously fixed vulnerabilities are not reintroduced into the code as the application evolves, through systematic mechanisms of security regression validation, including:

- Automated re-execution of tests on resolved findings;
- Creation of security test cases from real flaws;
- Integration in the continuous quality cycle (functional + security regression);
- Traceability between historical findings and future builds.

A security regression represents an avoidable step backwards - usually due to a lack of organisational memory or automation.

---

## 🔍 What regression validation is {#-o-que-é-validação-de-regressões}

Security regression validation consists of detecting accidental reintroductions of known vulnerabilities, previously fixed, that return to the code through refactoring, branch merges or repetition of mistakes.

Common forms:

- Re-running SAST with a baseline of previous findings;
- Manual or automated test cases with payloads from previous exploits;
- Monitoring by hash/signature of reintroduced vulnerable code fragments;
- CI blocks dedicated to the validation of critical regressions.

---

## ⚙️ How to apply {#️-como-aplicar}

1. Keep a history of resolved findings, with technical details and the associated commit;
2. Automate verification of their absence in future builds (e.g. via hash, SAST rule);
3. Create specific security tests for relevant flaws (e.g. previous bypass payloads);
4. Integrate security regressions in the QA team's functional regression matrix;
5. Use tags or annotations on tests to identify which are regression and security tests;
6. Report whenever a flaw reappears - with an explicit alert to the module owner.

Keeping a `/tests/security-regression/` folder in the repository with versioned test cases is recommended.

---

## ✅ Good practices {#-boas-práticas}

- Retain all findings with status “Resolved” and the respective fix commit;
- Automate regressions as part of the PR pipeline;
- Create alerts for findings that reappear in later builds;
- Validate regressions especially in shared or legacy code;
- Include regression verification in the acceptance criteria of L2/L3 releases;
- Promote a culture of "zero known regressions" as a maturity practice.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                         | Strategic relevance                        |
|----------------------------------|------------------------------------------------|
| Chapter 02 - Requirements         | Validates requirements with a findings history    |
| `01-sast.md`                     | SAST findings can be the basis for regression |
| `08-gestao-findings.md`          | Keeps the history and status of vulnerabilities |
| `06-cobertura-e-priorizacao.md` | Helps prioritise areas with a higher risk of regression |
| Chapter 07 - Secure CI/CD       | Integration of regressions as pipeline jobs |
