---
id: iast
title: Interactive Validation with Instrumentation (IAST)
description: Instrumentation of the application for real-time observation of vulnerabilities during execution.
tags: [iast, testes interativos, instrumentação, runtime]
sidebar_position: 4
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/addon/03-iast.md
  source_sha256: 70b9c0c48fa39087f8196df05befc719e11fff86d7960d864f4d0afab85c2486
  source_commit: 90fcfb3d9068dcd36ee0e1b9cb15c9c2baae5136
  target_sha256: 6e58119323ae3918c9247834fc3947e2a1f96c8731305d15e3892a6fc213f6eb
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, validation_evaluation]
  glossary_sha256: 2d7bccd97c42a007affa0c907d15df93968e7c6221e1cdf9787236f347b30200
  translated_at: 2026-12-08T12:47:11Z
  stamped_at: 2026-12-08T12:47:11Z
  reviewed_by: null
---


# Interactive Security Testing (IAST)

## Objective {#-objetivo}

To leverage the normal execution of the application to perform security testing with active instrumentation, combining:

- The precision of SAST with the real context of DAST;
- Continuous monitoring of insecure calls, misuse of libraries, poorly validated variables and other risks;
- The generation of findings directly related to the application's behaviour at runtime;
- Improved coverage without duplicating manual or automated testing effort.

IAST validates security without requiring test cases or dedicated scanners, because it leverages the tests that already run.

---

## 🔍 What IAST is {#-o-que-é-iast}

IAST (Interactive Application Security Testing) is a security testing approach that uses instrumentation on the application server to observe calls, flows and executions in real time - while the application is being used in functional, manual or automated tests.

It makes it possible to:

- Observe unsanitised data propagating to critical functions;
- Verify insecure use of libraries or native APIs;
- Detect vulnerable executions in real time with full visibility of the stack;
- Associate findings with concrete users, calls, routes and parameters.

IAST requires integration with the application's runtime, which is easier in stacks such as Java, .NET, Python and Node.

---

## ⚙️ How to apply {#️-como-aplicar}

1. Select an IAST tool compatible with the application's stack;
2. Instrument the staging server with IAST agents (or configured containers);
3. Run functional, manual or automated tests while IAST is active;
4. Analyse the findings generated in real context - by flow, route, user ID;
5. Triage the results and prioritise based on execution and impact;
6. Integrate results in continuous improvement cycles (e.g. security backlog).

IAST complements DAST and SAST, without replacing them.

---

## ✅ Good practices {#-boas-práticas}

- Use IAST in staging or integrated test environments;
- Validate coverage (e.g. endpoints exercised during the test);
- Prioritise findings based on real impact (executed vs potential);
- Review the permissions and the performance impact of the instrumentation;
- Use IAST as a passive observer in QA and integration tests.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                       | Strategic relevance                      |
|--------------------------------|---------------------------------------------|
| Chapter 02 - Requirements       | Validates `EX-REQ-203`, `EX-REQ-307`, `EX-REQ-404`      |
| Chapter 06 - Development  | Observes violations in real time             |
| `01-sast.md`                   | IAST observes flaws that SAST only detects statically |
| `02-dast.md`                   | Complements DAST with visibility into the backend |
| `06-cobertura-e-priorizacao.md`| Measures coverage by real execution            |
| `08-gestao-findings.md`        | IAST findings are highly traceable  |

*Illustrative identifiers (`EX-…`); they do not correspond to the Ch. 02 Requirements Catalogue.*
