---
id: dominios-monitorizacao
title: Monitoring and Observability Domains
sidebar_position: 1
description: Identification and definition of the technical and operational domains to be monitored in modern systems.
tags: [monitorização, observabilidade, logging, segurança, runtime, infraestrutura]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/addon/01-dominios-monitorizacao.md
  source_sha256: 7573633eed2f968f944eb86f1eadb83b44224013fe4c500f6cfd14bf6e6d3856
  source_commit: a644d0dbb11adb8e90a49f47e65c4ed87267e9c6
  target_sha256: d7f9b8b7e68dcaed71adb6e3f7cf6271c4d899d85a635ac4cb537cd2413bb535
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [risk_level, traceability]
  glossary_sha256: 7cd87bfa2e20c507120f7db2649e559a9734c9bbe25a6dd5f9d949370a039837
  translated_at: 2026-12-08T12:47:43Z
  stamped_at: 2026-12-08T12:47:43Z
  reviewed_by: null
---

# Monitoring Domains and Coverage

## Objective {#-objetivo}

Define a practical taxonomy of the **monitoring domains** applicable to applications and systems, allowing detection, operation, traceability and security controls to be structured, with proportionality to the risk level and to the critical flows.

---

## 🧬 What monitoring domains are {#-o-que-são-domínios-de-monitorização}

Application and infrastructure monitoring can be classified into specific domains according to the type of data observed and the objectives of detection, analysis or traceability. Each domain focuses on a distinct subset of the system's behaviour, and requires its own tools and approaches.

---

## 🗂️ Types of monitoring {#️-tipos-de-monitorização}

| Type                        | Main purpose                                  | Practical examples                                     |
|-----------------------------|--------------------------------------------------------|--------------------------------------------------------|
| **Technical (runtime)**       | Detection of failures, exceptions, performance problems | Error logs, CPU/memory metrics, tracebacks     |
| **Security (SIEM)**        | Detection of suspicious or abusive events              | Failed logins, permission changes, DoS         |
| **Business / functional**     | Visibility over critical flows                    | Checkout events, access to sensitive areas        |
| **Compliance / audit**| Traceability and proof of compliance               | Who accessed what, when, with which profile              |
| **Infrastructure / CI/CD**  | Monitoring of the environment and the pipeline               | Config changes, builds, use of secrets           |

> 🌐 Correct classification allows requirements to be applied proportionally, with a focus on detection, traceability or operational optimisation.

---

## 🔎 How to apply {#-como-aplicar}

1. **Identify critical flows** of the application and the system;
2. **Map the applicable domains** to each flow (e.g. functional, security, CI/CD);
3. **Select data sources** compatible with each domain (see below);
4. **Integrate observability tools** suited to the context (e.g. Prometheus, ELK, Splunk, Datadog);
5. **Correlate events across domains**, whenever possible, for more effective detection.

---

## 📘 Typical data sources for each domain {#-fontes-típicas-de-dados-para-cada-domínio}

| Origin              | Data type                         | Common tools                    |
|---------------------|----------------------------------------|----------------------------------------|
| Application           | Structured logs (JSON, ECS...)       | Logback, Winston, Serilog              |
| Infrastructure      | Syslog, metrics, events               | Filebeat, Fluentbit, Prometheus        |
| CI/CD               | Pipeline output, build traces    | GitHub Actions, GitLab, Azure DevOps   |
| API Gateway / WAF   | Requests, errors, blocks             | Kong, NGINX, AWS WAF, Azure Frontdoor  |
| SIEM                | Aggregated events                      | Splunk, Sentinel, Elastic, QRadar      |

---

## 📊 Proportionality by risk level {#-proporcionalidade-por-nível-de-risco}

The selection of domains and the depth of monitoring must be proportional to the application's criticality:

- **L3 applications**: full coverage of the domains, with SIEM integration and active alerts.
- **L2 applications**: focus on runtime, infrastructure and security; centralised logging mandatory.
- **L1 applications**: structured, persistent *logging* and a catalogue of critical security events are mandatory; the remaining coverage may be limited to technical metrics, provided that this is justified and accepted by security.

> 📌 The minimums per risk level are in the [operations requirements catalogue](./catalogo-requisitos-operacoes).

---

## ✅ Good practices {#-boas-práticas}

- Apply structured logging (e.g. JSON, ECS) with context enrichment;
- Prioritise domains that support active detection and response (e.g. security, CI/CD);
- Review domain coverage throughout the SDLC;
- Integrate with a common observability platform (e.g. ELK stack, Datadog, Grafana/Loki);
- Correlate events across domains to detect attacks or chained failures.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                           | Relation to this topic                         |
|-------------------------------------|--------------------------------------------------|
| `00-catalogo-requisitos.md` | Defines the minimums per risk level (`OPS-*`)     |
| `04-integracao-siem.md`            | Integration of events with detection platforms |
| `05-monitorizacao-operacoes.md`     | Response to events and alerts                     |
| `06-correlacao-anomalias.md`       | Strategies for correlation across domains         |
