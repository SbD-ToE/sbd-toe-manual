---
id: casos-praticos-monitorizacao
title: Practical Cases of Monitoring and Detection
description: Applied examples of logging, alerts and correlation in real contexts
tags: [caso de estudo, exemplos, logging, alertas, deteção, correlação, telemetria, sbd-toe]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/casos-praticos-monitorizacao.md
  source_sha256: c684e3795208db4cbc375291fbd9c2be10c63661532ac78bc31420513b7cf211
  source_commit: a644d0dbb11adb8e90a49f47e65c4ed87267e9c6
  target_sha256: d2a0a4f32c0ea6897f05b76dfb92d4011e8d65fea2bf1804e2b098913c8fcb35
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, practitioner_manual, traceability, validation_evaluation]
  glossary_sha256: a3e31eca02d3feda6771afa947c017741f236504da7e545162132f66d5ef9b77
  translated_at: 2026-12-08T12:47:54Z
  stamped_at: 2026-12-08T12:47:54Z
  reviewed_by: null
---

# Practical Cases of Monitoring and Detection

This annex presents examples of the application of the monitoring, logging, alert and correlation recommendations, to show how the chapter's prescriptions apply to concrete cases.

---

## 🚀 Case 1 - API Gateway with structured logging and alerts {#-caso-1---api-gateway-com-logging-estruturado-e-alertas}

> 🛡️ **Risk classification: L3 - Application with public exposure and critical operations**

**Context:** Application exposed through an API Gateway, token-based authentication, with critical endpoints (checkout, transfers).

**Controls applied:**

- JSON logging with ECS via customised NGINX
- Fields included: `user.id`, `request.path`, `status`, `latency`, `geo.country`
- Alerts:
  - Consecutive 5xx responses from one IP within a 5-minute interval
  - Access to `/checkout` outside the 06:00–22:00 window
- Logs sent to the Elastic Stack via Filebeat
- Dashboards with metrics per endpoint, errors, geo, by profile

**Result:** Reduction of MTTD for login anomalies and abuse by automated scripts.

---

## 💰 Case 2 - Monitoring of uploads in a document management application {#-caso-2---monitorização-de-uploads-em-aplicação-de-gestão-documental}

> 🛡️ **Risk classification: L3 - Application with sensitive data and risk of exfiltration**

**Context:** Internal platform for the management of sensitive documents with a review workflow.

**Controls applied:**

- Logging of `upload`, `download`, `delete` events, with user ID and checksum
- Event table replicated to the SIEM (QRadar) via structured syslog
- Active correlation: upload of >100MB + unusual IP + user role "editor"
- Generates a "potential internal exfiltration" alert
- Playbook triggers an investigation with log tagging and temporary isolation

**Result:** Detection of unauthorised movement in the context of team turnover.

---

## 👨‍💼 Case 3 - Monitoring of CI/CD pipelines and detection of unusual execution {#-caso-3---monitorização-de-pipelines-cicd-e-deteção-de-execução-invulgar}

> 🛡️ **Risk classification: L2 - Internal pipeline with supply chain impact**

**Context:** Pipelines with automatic execution via GitHub Actions + Kubernetes. The team wants to track changes in behaviour.

**Controls applied:**

- Structured logging of jobs, with the `pipeline.start`, `pipeline.command`, `pipeline.result` events
- Logs sent to Loki + Grafana Tempo with `trace.id`
- Alerts:
  - Execution of shell commands outside the usual ones (`curl`, `rm`, `base64`)
  - Job that lasts >2x the historical average time
  - Pipeline executed from a "legacy/" branch + unusual user
- Correlation with the image used in the job (e.g. `ubuntu:latest` outside the baseline)

**Result:** A corrupted build incident was detected and blocked before it reached the release.

---

## 🔎 Case 4 - Correlation of authentication logs with session movements {#-caso-4---correlação-de-logs-de-autenticação-com-movimentos-de-sessão}

> 🛡️ **Risk classification: L3 - Multi-user application with sensitive profiles and risk of hijacking**

**Context:** Application with internal and external users, with long sessions. Misuse was reported.

**Controls applied:**

- Session identified by `session.id` + `trace.id`
- Login, token refresh, logout and API call logs aggregated per session
- Correlation:
  - Login via an old token with a different IP/UA origin
  - Token refresh triggered without normal use of the session
- Triggers a "ghost / hijacked session" alert
- Cross-validation with load balancer and WAF logs

**Result:** Session blocking and revocation in real time. Reinforced timeout and earlier alerting.

---

## 🧪 Case 5 - Low-criticality internal application with logging outside the instance and manual validation {#-caso-5---aplicação-interna-de-baixa-criticidade-com-logging-local-e-validação-manual}

> 🛡️ **Risk classification: L1 - Technical support application, limited use**

**Context:** Internal application used only by the technical support team, with no external access and no sensitive data.

**Controls applied:**

- Structured logging (JSON) to a rotating file, shipped periodically to storage outside the instance (`OPS-001`)
- Events recorded: `login`, `erro`, `config.change`
- Retention of 90 days for security events (`login`, `config.change`) and 30 days for operational events, as Policy 29 §7 recommends at L1
- Manual validation of the logging operation in release reviews
- No SIEM, no automatic correlation and no real-time alerts

**Result:** Fulfilment of the minimum requirements of level L1, with basic visibility and sufficient traceability for internal audits.

> ✅ Example of application **proportional to the risk**, without over-engineering.

---

## 📊 Summary Table of the Cases {#-tabela-resumo-dos-casos}

| Case | Risk | Main Context                      | Key controls applied                           |
|------|-------|------------------------------------------|-----------------------------------------------------|
| 1    | L3    | API Gateway with critical endpoints       | ECS logging, out-of-hours alerts, Elastic Stack |
| 2    | L3    | Document management with risk of leakage      | Syslog, correlation, isolation, SOAR                |
| 3    | L2    | CI/CD with anomalous execution               | Pipeline logs, correlation by command and branch   |
| 4    | L3    | Multi-user with session hijacking             | trace.id, login/token/session correlation          |
| 5    | L1    | Internal support application             | Logging outside the instance, no SIEM, manual review             |

---

> The cases show how combining logging, alerts and correlation detects behaviours that each control, on its own, would not see.

> For high-risk applications (L3), it is recommended to keep a validated repository of real and simulated examples, with validation of trigger and response.
