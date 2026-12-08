---
id: controles-logging-centralizado
title: Structured and Centralised Logging Controls
sidebar_position: 2
description: Practices to guarantee structured logging, secure transport and centralisation of operational events.
tags: [logging, estruturação, centralização, ECS, transporte seguro]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/addon/02-controles-logging-centralizado.md
  source_sha256: c7714f9d975032dce93d72669e8225be0d5083246a06ade786b14b31231a17e2
  source_commit: a644d0dbb11adb8e90a49f47e65c4ed87267e9c6
  target_sha256: e590a5cf32d203836e141e271747fc4256b5c1690fb99854a76c08a0776e76d4
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, traceability, verificacao_check, verification_taxonomy]
  glossary_sha256: 31737f770dfe70b2e3d0698ea4ebf05f407eaac1206ae7332018d3ded92500cb
  translated_at: 2026-12-08T12:47:43Z
  stamped_at: 2026-12-08T12:47:43Z
  reviewed_by: null
---


# Structured and Centralised Logging

## Objective {#-objetivo}

Ensure that all applications record events in a structured, secure, traceable and auditable manner, enabling anomaly detection, correlation between systems and support for incident response.

---

## 🧬 What structured logging is {#-o-que-é-logging-estruturado}

Structured logging consists of the **emission of events with normalised fields**, in a machine-readable format (e.g. JSON), transported to a centralised system and with integrity and retention guarantees.

> 📌 The structure and consistency of logs are essential for detection, traceability and effective investigation.

---

## 🧱 Recommended event structure {#-estrutura-recomendada-dos-eventos}

Adopt a convention such as the Elastic Common Schema (ECS) or an in-house JSON-based format with common minimum fields.

| Field            | Example                                      | Notes                                   |
|------------------|----------------------------------------------|-----------------------------------------------|
| `timestamp`      | `2025-07-21T10:35:14Z`                        | ISO 8601 in UTC                               |
| `level`          | `INFO`, `ERROR`, `WARN`, `DEBUG`             | Standardised levels                           |
| `event.action`   | `user.login`, `file.upload`, `api.call`      | Consistent taxonomy                         |
| `user.id`        | `abcd-1234`                                   | Internal user ID, if applicable        |
| `src.ip`         | `192.168.1.20`                                | Source IP                                  |
| `trace.id`       | `xyz-9876`                                    | Support for distributed tracing                 |
| `application`    | `frontend-web`, `api-gateway`, `worker-job`  | Logical component of the application                |

---

## 📦 Log transport and centralisation {#-transporte-e-centralização-dos-logs}

- Use **forwarding agents** (e.g. Filebeat, Fluentbit, Vector)
- Ensure **secure transport (TLS)** and temporary persistence (buffers)
- Prefer **continuous streaming** (e.g. TCP, gRPC) over batch or UDP
- Separate logging from the main process (e.g. sidecar container, logging driver)

### Typical destinations: {#destinos-típicos}

| Category       | Examples                              |
|-----------------|----------------------------------------|
| SIEMs           | Splunk, Sentinel, QRadar              |
| Observability | Elastic Stack, Loki, Datadog          |
| Hybrid        | OpenSearch, Graylog, Grafana Tempo    |

---

## 🔒 Log security and integrity {#-segurança-e-integridade-dos-logs}

| Control                          | Description                                                        |
|-----------------------------------|------------------------------------------------------------------|
| **Protected retention (WORM)**     | Prevents alteration of logs after writing                            |
| **Restricted access**               | Writing only via the application; reading audited                   |
| **Signature or hash**            | Integrity verification per batch or file                  |
| **Function isolation**          | Logging separated from the application (e.g. forwarder, sidecar, service)  |

> ⚠️ Local-only logs do not satisfy `OPS-001` at any level: even at L1, logs persist outside the instance (for example, through periodic shipping to central storage), and retention follows [Policy 29 §7](/sbd-toe/assets/policies/policy-logging-estruturado#7-retenção-de-logs).

---

## 📌 Minimum mandatory events {#-eventos-mínimos-obrigatórios}

| Event type        | Must contain…                                    |
|-----------------------|--------------------------------------------------|
| Failed authentication  | IP, user, timestamp, reason                |
| Sensitive changes  | Who, what, where, before and after                |
| Internal exceptions     | Stack trace (summarised), module, request ID       |
| Upload / download     | Name, size, user, method                |
| External API call   | Endpoint, status, response time              |

---

## ✅ Good practices {#-boas-práticas}

- Do not record sensitive data (e.g. passwords, tokens), even encrypted
- Separate logs by functional context (e.g. `app.log`, `auth.log`, `db.log`)
- Validate the presence and format of logs in automated tests
- Include `request.id` and `trace.id` for traceability of distributed requests
- Emit logs at every security state transition

---

## 🧩 Link with detection and response {#-ligação-com-deteção-e-resposta}

Structured logging serves as the **basis for the detection mechanisms** defined in other documents:

| Document                      | Relation to this topic                     |
|--------------------------------|----------------------------------------------|
| `03-alertas-eventos-criticos.md` | Generation of alerts from events      |
| `06-correlacao-anomalias.md`    | Correlation between events for detection       |
| `00-catalogo-requisitos.md` | Logging requirements per level L1–L3 (`OPS-001`, `OPS-003`, `OPS-004`)     |
