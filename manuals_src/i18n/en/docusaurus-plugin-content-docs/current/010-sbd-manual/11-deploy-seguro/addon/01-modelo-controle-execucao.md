---
id: modelo-controle-execucao
title: Execution Control Model
description: Strategy for ensuring that all code executed in production has previously been validated and authorised.
tags: [tipo:anexo, grupo:execucao, tema:pipeline, segurança, deploy]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/addon/01-modelo-controle-execucao.md
  source_sha256: ba1e5fc6cdaf2df16d87f9f22ca7e905a8cfc843aba61f1cd53d87dd5d49877d
  source_commit: fa24962dcc95222de19014372a11fc4d0a11beeb
  target_sha256: 40545a2049059cd8ad80cf8e52fbf2b7b7e4110180077fe61b1bd290ab6e3438
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: cefce9dec150af0ada8846ed78bccbcf555b091fc56f9c78ca0733c1ac982eb6
  translated_at: 2026-12-08T12:47:29Z
  stamped_at: 2026-12-08T12:47:29Z
  reviewed_by: null
---


# Runtime Execution Control Model

## Objective {#-objetivo}

To ensure that the application, after deployment, executes in a secure, controlled and reversible way, through mechanisms that make it possible to limit impact, respond to failures, activate or deactivate functionality and prevent dangerous executions in production.

These controls operate during the execution of the application and complement the pre-deployment tests and the CI/CD controls. They support:

- Reversibility and impact containment;
- Active monitoring and response capacity;
- Progressive deployment and real-time security.

---

## 🧬 What execution control is {#-o-que-é-controlo-de-execução}

Execution control designates the mechanisms applicable at runtime that make it possible to condition, block, adjust or switch off application functionality without a new deployment.

Typical examples are:

| Type                     | Description                                                                                   | Practical example                                       |
|--------------------------|---------------------------------------------------------------------------------------------|-------------------------------------------------------|
| **Feature Toggle**       | Dynamic activation or deactivation of functionality                                         | Launching a new feature for 5% of users          |
| **Circuit Breaker**      | Automatic interruption of external calls in case of repeated failure                      | Stopping calls to an external API after 3 timeouts          |
| **Timeout / Quota**      | Limitation of time or resource usage                                                       | 2s timeout for internal calls                  |
| **Kill Switch**          | Switching off functionality in case of incident or risk                                     | Deactivating the sending of notifications after an anomaly         |
| **Runtime Guard**        | Verification of preconditions before executing sensitive logic                             | Checking that a token is signed before using it        |

---

## 🛠️ How to apply {#️-como-aplicar}

1. **Identify points of risk or dynamic control** in the code:
   - External calls, new functionality, critical operations;

2. **Apply conditional execution mechanisms**, with external control:
   - Environment variables, centralised configuration, toggle panels;

3. **Include active monitoring** of the effects of the control:
   - Metrics, alerts, activation/deactivation logs, failure tracking;

4. **Document the fallback behaviour** of each control:
   - What happens if it is activated/deactivated - expected impact;

5. **Test the control mechanisms periodically**:
   - Simulate failures, incidents, load, and rollback validations.

---

## ✅ Good practices {#-boas-práticas}

- Use feature toggles with a time limit (e.g. 30 days);
- Document the logic of each control and ensure reversibility;
- Include runtime guards for critical data (e.g. validation before executing);
- Treat *circuit breakers* also as security measures, in addition to resilience;
- Ensure that toggles and switches are auditable and versioned;
- Prefer centralised and secure configuration (e.g. a managed configuration service);
- Validate that the code executed matches the environment (e.g. staging ≠ production).

---

## 📎 Cross-references {#-referências-cruzadas}

| Document / Chapter               | Relation to this topic                              |
|------------------------------------|----------------------------------------------------|
| Ch. 07 - Secure CI/CD             | Validation of environments and execution by pipeline     |
| Ch. 10 - Security Testing      | Functional tests of toggles, guards and fallbacks    |
| Ch. 12 - Monitoring and Operations | Runtime observability and response to failures     |
| SLSA (Build L1–L3)                 | Verified execution, controlled environments         |

---

Runtime execution control makes it possible to prevent, contain or mitigate the impact of changes without a new deployment, which matters above all in high-criticality and high-availability environments.
