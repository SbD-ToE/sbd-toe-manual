---
id: alertas-eventos-criticos
title: Generation and Management of Alerts for Critical Events
sidebar_position: 3
description: Rules, thresholds and best practices for effective alerts based on sensitive events.
tags: [alertas, eventos críticos, deteção, thresholds, severidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/addon/03-alertas-eventos-criticos.md
  source_sha256: 4aa95e6cf59acd616e9109dc51390f29ae77229f71ec1cbbeb9a21747956d0a2
  source_commit: 41e694f743ba76790374bbeb114bd85b8dbf540f
  target_sha256: dddf5bc1dd6fb5cc573690c3358c8fa2ec0c51a2018b6ea3ee62b4a24d3d5cca
  engine: claude-fable-5-2
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [framework_source_corpus, maturity, validation_evaluation]
  glossary_sha256: de0bc8b70196d932730125694e6844b1cfe301c5e3aad75e9d1632a9a07826e5
  translated_at: 2026-11-30T15:21:44Z
  stamped_at: 2026-11-30T15:21:44Z
  reviewed_by: null
---

# Alerts Based on Critical Events

## 🌟 Objective {#-objetivo}

Prescribe practices for the definition, activation and validation of **automatic alerts based on critical events**, with a focus on timely detection, reduction of false positives and effective integration with the response teams.

---

## 🧬 What critical alerts are {#-o-que-são-alertas-críticos}

Critical alerts are **automatically generated notifications** based on event patterns that indicate anomalies, security failures or undesired behaviour - requiring human validation or an immediate response.

> 🌟 A good alert is timely, actionable, and based on traceable and structured events.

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
| `08-matriz-controles-por-risco.md` | Sets out alert requirements by criticality      |

---

## ✅ Final recommendations {#-recomendações-finais}

* Start with 5 to 10 high-value alerts (impact + frequency)
* Prioritise alerts linked to critical flows or sensitive data
* Document all rules, parameters and validations
* Integrate alerts into observability and response pipelines

> 🔒 An effective alerting capability is one of the pillars of operational security maturity. It must evolve on the basis of feedback, real detection and incident response.
