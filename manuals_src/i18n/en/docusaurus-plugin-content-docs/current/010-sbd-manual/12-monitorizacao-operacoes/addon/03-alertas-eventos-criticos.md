---
id: alertas-eventos-criticos
title: Generation and Management of Alerts for Critical Events
sidebar_position: 3
description: Rules, thresholds and best practices for effective alerts based on sensitive events.
tags: [alertas, eventos críticos, deteção, thresholds, severidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/addon/03-alertas-eventos-criticos.md
  source_sha256: fede75282a8a54aac633c34deb6cf8731ab8f291252bc0ee4bcca2d1cebf9135
  source_commit: a644d0dbb11adb8e90a49f47e65c4ed87267e9c6
  target_sha256: cc8acb159432433d733019d96d0478f92bf53a7a91dcdf9820a1585a01568ab1
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [framework_source_corpus, validation_evaluation]
  glossary_sha256: 50a174a1d791cc2b526c0428a83718d346059b055226ee6014b861f4b10a314d
  translated_at: 2026-12-08T12:47:44Z
  stamped_at: 2026-12-08T12:47:44Z
  reviewed_by: null
---

# Alerts Based on Critical Events

## Objective {#-objetivo}

Prescribe practices for the definition, activation and validation of **automatic alerts based on critical events**, with a focus on timely detection, reduction of false positives and effective integration with the response teams.

---

## 🧬 What critical alerts are {#-o-que-são-alertas-críticos}

Critical alerts are **automatically generated notifications** based on event patterns that indicate anomalies, security failures or undesired behaviour - requiring human validation or an immediate response.

> A useful alert arrives in time, points to an action and is based on structured and traceable events.

---

## 📌 Types of events that must generate alerts {#-tipos-de-eventos-que-devem-gerar-alertas}

| Event type              | Practical examples                                 | Suggested severity |
| --------------------------- | ------------------------------------------------- | ------------------- |
| **Failed authentication**    | Several consecutive failures from one IP or user | High / Medium        |
| **Privilege elevation** | Profile change without a formal process             | High                |
| **Critical changes**     | Permission configuration, API keys              | High / Medium        |
| **Repeated failures**        | Continuous 5xx errors in an API or microservice      | Medium               |
| **Unusual inactivity**     | Drop in logs from an active module                  | Medium / Low       |
| **Anomalous calls**       | Out-of-hours access, unusual geolocation    | High / Medium        |

> ⚠️ The set of alerts must be proportional to the **application's criticality** and to the **sensitivity of the data processed**.

---

## 🛠️ How to define an effective alert {#️-como-definir-um-alerta-eficaz}

Each alert rule must contain:

* **Condition**: e.g. 5 login failures within a 3-minute interval;
* **Data source**: log file or index in the SIEM (e.g. `auth.log`);
* **Severity**: High, Medium, Low - according to impact and urgency;
* **Notification channel**: e-mail, Slack, webhook, PagerDuty, etc.;
* **Runbook (mandatory at L2/L3; recommended at L1; Policy 31 §4)**: link to a standardised response.

### Example (generic YAML): {#exemplo-yaml-genérico}

```yaml
alert_name: login_failures_high
condition: count(auth.event == "login_failed") by ip > 5 in 3m
severity: high
notify: slack_channel_security
runbook: https://wiki.exemplo.org/runbooks/login-failures
```

---

## 🧪 Alert validation {#-validação-de-alertas}

| Technique                    | Description                                        |
| -------------------------- | ------------------------------------------------ |
| **Active simulation**        | Force the event in a staging environment             |
| **Rule unit test**     | Automated tests of the condition logic          |
| **Replay with real data** | Apply the rule retroactively to historical data |
| **Triage playbooks**   | Associate operational actions with the alert               |

> ✅ Only validated alerts should be considered active in production.

---

## 📊 Tuning and management of false positives {#-tuning-e-gestão-de-falsos-positivos}

Poorly calibrated alerts cause noise and discredit the system. Recommended practices:

* Define thresholds based on real data and context
* Use silencing mechanisms (e.g. snooze, threshold decay)
* Document false positives and their causes
* Review conditions periodically

> 💡 Per-alert statistics help to prioritise (e.g. signal/noise).

---

## 🧹 Integration with other controls {#-integração-com-outros-controlos}

| Document                          | Link to this topic                          |
| ---------------------------------- | ------------------------------------------------ |
| `02-logging-centralizado.md`       | Defines the source events for alert generation |
| `06-correlacao-anomalias.md`       | Correlation of multiple events and domains       |
| `05-monitorizacao-operacoes.md`     | Uses alerts as a response trigger         |
| `00-catalogo-requisitos.md` | Alert requirements per level (`OPS-005`, `OPS-006`)      |

---

## ✅ Final recommendations {#-recomendações-finais}

* Start with 5 to 10 high-value alerts (impact + frequency)
* Prioritise alerts linked to critical flows or sensitive data
* Document all rules, parameters and validations
* Integrate alerts into observability and response pipelines
