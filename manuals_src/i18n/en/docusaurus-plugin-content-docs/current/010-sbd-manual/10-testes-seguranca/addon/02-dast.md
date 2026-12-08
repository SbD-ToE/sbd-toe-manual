---
id: dast
title: Dynamic Application Validation (DAST)
description: Dynamic testing at runtime to detect vulnerabilities by simulating external interactions.
tags: [dast, testes dinâmicos, runtime, segurança]
sidebar_position: 3
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/addon/02-dast.md
  source_sha256: 54748d547db55c60117926f67196c4ad8f67483b0d30ac37fb525cc29b2dcdc5
  source_commit: 90fcfb3d9068dcd36ee0e1b9cb15c9c2baae5136
  target_sha256: a11eefbcd06df612b51f6727a5e2e0a54952246e101414ce5cab35bd0cd834b7
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 488c921cc96c25155e8f1c796bbd314331e1ef05de4b1cc859fe3b7943148905
  translated_at: 2026-12-08T12:47:10Z
  stamped_at: 2026-12-08T12:47:10Z
  reviewed_by: null
---


# Dynamic Security Testing (DAST)

## Objective {#-objetivo}

To detect vulnerabilities in applications while they are running, simulating the behaviour of a user or an attacker, with the aim of:

- Identifying flaws that are not visible in the code (e.g. injections, authentication bypass);
- Validating the real configuration of the environment (e.g. headers, permissions, exposure of services);
- Testing complete flows and interactions with the running application;
- Complementing static testing (SAST) with runtime visibility.

DAST tests what is only revealed when the application is actually running.

---

## 🔍 What DAST is {#-o-que-é-dast}

DAST (Dynamic Application Security Testing) consists of running automated security tests against a running application (usually in staging or in controlled environments), simulating malicious or erroneous external behaviour.

It may include:

- Injection attacks (SQLi, XSS, command injection);
- Manipulation of sessions, cookies and authentication;
- Exploitation of public endpoints or APIs;
- Verification of security headers (e.g. CSP, HSTS, CORS);
- Tests of multi-step workflows.

DAST requires a runnable environment and configured authentication to simulate real users.

---

## ⚙️ How to apply {#️-como-aplicar}

1. Prepare an isolated staging or pre-production environment, with controlled data;
2. Select a DAST scanner suited to the application type (web, API, mobile);
3. Configure authentication, scope and crawling;
4. Run regular scans per version or per release;
5. Review findings manually before triggering remediation actions;
6. Integrate the results in the backlog, with traceability by artefact or release.

Defining distinct scan profiles per application type (e.g. portal vs REST API) is recommended.

---

## ✅ Good practices {#-boas-práticas}

- Automate DAST execution in the pipeline, but outside the critical path (e.g. a validation environment);
- Use fictitious or masked data;
- Avoid destructive tests in shared environments;
- Configure timeouts, multi-user authentication and session fallback;
- Review scan scopes after changes to the architecture or routes;
- Include APIs and external integration points.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                       | Strategic relevance                     |
|--------------------------------|--------------------------------------------|
| Chapter 02 - Requirements       | Validates `EX-REQ-208`, `EX-REQ-310`, `EX-REQ-405`     |
| Chapter 07 - Secure CI/CD     | Integration with parallel pipelines         |
| `04-fuzzing.md`                | Complements dynamic validation with randomness |
| `06-cobertura-e-priorizacao.md`| Defines the criticality of the endpoints to be tested   |
| `08-gestao-findings.md`        | Management of results and follow-up          |
| `09-feedback-equipa.md`        | Involvement of the QA and DevOps teams    |

*Illustrative identifiers (`EX-…`); they do not correspond to the Ch. 02 Requirements Catalogue.*
