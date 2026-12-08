---
id: monitorizacao-e-reacao
title: Post-Deployment Monitoring and Response Actions
description: Observability practices, runtime metrics and automatic rollback mechanisms after deployment.
tags: [tipo:anexo, grupo:execucao, tema:monitorizacao, rollback, observabilidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/addon/05-monitorizacao-e-reacao.md
  source_sha256: ba1be6420f586cc6ddb8e62b8662f73b13e96b33c3a40fccca997c7956193825
  source_commit: fa24962dcc95222de19014372a11fc4d0a11beeb
  target_sha256: 0ad9adb73a8bfac6ebc548b37bf73d1cff7fa7d133f29c666f9e4d3bc365fad8
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, eu_startups, lifecycle_phase, traceability]
  glossary_sha256: 081121e6c974efbdac5362b36cf6a8182ae9243e51123b73a4b1e9165d51e525
  translated_at: 2026-12-08T12:47:33Z
  stamped_at: 2026-12-08T12:47:33Z
  reviewed_by: null
---

# Monitoring and Response to Runtime Incidents

The execution phase of an application in production requires adequate observability and the capacity for rapid response to failures or anomalies. This document defines the essential mechanisms for detecting, analysing and responding to security or stability problems at runtime.

---

## 🔍 Observability domains {#-domínios-de-observabilidade}

| Domain               | Description                                                             | Tool examples       |
|------------------------|----------------------------------------------------------------------|------------------------------|
| **Structured logging**| Event records with context (user, request, IP, error)            | ELK, Loki, Datadog Logs      |
| **Execution metrics** | Performance and stability indicators                              | Prometheus, New Relic, App Insights |
| **Security alerts** | Automatic triggers on anomalous patterns or rule violations     | SIEM, Sentry, Azure Defender  |
| **Distributed tracing**| Tracking of calls between services, with times and errors               | Jaeger, OpenTelemetry        |

---

## 🚨 Examples of events that must generate alerts {#-exemplos-de-eventos-que-devem-gerar-alertas}

- Abnormal increase in 5xx errors
- Timeout in calls to critical dependencies
- Activation of a kill switch
- Access to functionality deactivated by toggle
- Logs with unhandled exception messages
- Detection of anomalous patterns (e.g. login spikes)

---

## 🚒 Incident response {#-reação-a-incidentes}

| Response type          | Example                                                          |
|---------------------------|------------------------------------------------------------------|
| **Automatic rollback**   | Revert the deployment if the error level or metrics exceed a threshold |
| **Toggle activation**   | Kill switch activates containment functionality                 |
| **Human escalation**  | Alert in an incident channel (e.g. Slack, PagerDuty)             |
| **Subsequent analysis**      | Generate a timeline and records for the post-mortem                      |

The response must be supported by automation and by clear playbooks, in addition to human intervention.

---

## 📊 Post-deployment traceability metrics {#-métricas-de-rastreabilidade-pós-deploy}

- Average latency per functionality
- Errors per endpoint / method
- No. of toggles activated at runtime
- Incidents resolved by rollback
- Users impacted by failure

These metrics must be linked to:
- Release version
- Functional and technical owner
- Activation/deactivation events of execution controls

---

## 💼 Requirements for audit and traceability {#-requisitos-para-auditoria-e-rastreabilidade}

- Logs must contain:
  - Release ID
  - Functionality identifier
  - Timestamp + context
- Configuration changes must be:
  - Versioned
  - Audited by an authorised profile
  - Linked to a reason/documentation

---

## ✅ Monitoring checklist {#-checklist-de-monitorização}

- [ ] Are alerts defined for security events?
- [ ] Do all critical toggles generate events in the logging system?
- [ ] Are metrics configured per functionality?
- [ ] Is there a dashboard or runtime execution panel?
- [ ] Are thresholds defined that trigger automatic rollback?
- [ ] Is there a response playbook per incident type?

These practices must be validated at each release and maintained throughout the lifecycle of the active version.
