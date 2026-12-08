---
id: metricas-indicadores
title: Metrics, Indicators and KPIs for Detection and Response
sidebar_position: 7
description: Definition and calculation of indicators such as MTTD and MTTR, and their application in operational dashboards.
tags: [métricas, indicadores, mttd, mttr, dashboards, kpi]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/addon/07-metricas-indicadores.md
  source_sha256: 7e8127fff23c667f116c0940b63502b22889a2ede5e1213819f68033c29a40cd
  source_commit: a644d0dbb11adb8e90a49f47e65c4ed87267e9c6
  target_sha256: 6556c5227a5d4fc8c32f76aaab3f8aa5804c297c3e0c60f796acefb65c5fc69c
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [maturity, practitioner_manual, validation_evaluation]
  glossary_sha256: d310e4aa6fd9158c1d01bdab856e20ba99687a746c9dbe4b520b02231e7c313b
  translated_at: 2026-12-08T12:47:47Z
  stamped_at: 2026-12-08T12:47:47Z
  reviewed_by: null
---

# Metrics, Indicators and Coverage

## Objective {#-objetivo}

To define metrics and indicators to assess the **effectiveness, coverage and maturity** of the monitoring, detection and response controls, enabling continuous improvement based on operational data.

> This file is an **operational synthesis** for day-to-day reading. The canonical catalogue of `OPS-Kxx` is in [`11-kpis-metricas.md`](./11-kpis-metricas.md).

---

## 📏 Coverage indicators {#-indicadores-de-cobertura}

| Metric                             | Objective                                              |
| ----------------------------------- | ----------------------------------------------------- |
| % of critical flows with logging    | Assess minimum visibility over sensitive operations |
| % of logs sent to the SIEM        | Measure adherence to centralisation                       |
| % of alerts with a tested trigger    | Validation of the effectiveness of the alerts                     |
| % of components with ECS tagging    | Assess consistency and normalisation                   |
| % of pipelines that produce events | CI/CD coverage in the detection of suspicious events       |

---

## ⏱️ Operational indicators {#️-indicadores-operacionais}

| Metric                        | Meaning                                      | Calculation example                   |
| ------------------------------ | ------------------------------------------------ | ------------------------------------ |
| **MTTD** (Time to Detect)      | Mean time from event to alert              | timestamp\_alert - timestamp\_event  |
| **MTTR** (Time to Respond)     | Mean time until the start of mitigation              | timestamp\_action - timestamp\_alert |
| **False positive rate**        | % of non-relevant alerts                      | invalid alerts / total alerts    |
| **Events per user/day** | Normal average activity for the baseline profile          | comparative baseline                 |
| **Incidents by category**   | Classification of cases by type (access, fraud) | logs or IR tickets                   |

> MTTD and MTTR are the main indicators of operational maturity.

---

## 📊 Suggested dashboards and reports {#-dashboards-e-relatórios-sugeridos}

| Dashboard type           | Data included                                   |
| ------------------------ | ------------------------------------------------- |
| **Logging coverage** | Apps without structured logs, by criticality       |
| **Alert quality** | Active/tested triggers, % of false positives      |
| **Events and context**   | Events by type, IP, user, system               |
| **Detection and response**   | MTTD, MTTR, by severity, as a time series |
| **Anomalous patterns**     | Outliers by role, geography, time of day, device        |

---

## 🌄 Integration with maturity {#-integração-com-maturidade}

| Maturity level | Expected indicators                                              |
| ------------------- | ------------------------------------------------------------------ |
| **L1 (minimum)**     | Structured logging persisted outside the instance (`OPS-001`), occasional manual analysis                      |
| **L2 (moderate)**   | Automatic alerts with tuning, basic operational dashboards     |
| **L3 (advanced)**     | Correlation of sources, behavioural detection, KPIs such as MTTD/MTTR |

> 📊 These metrics also contribute to Chapters 10 (Security Testing) and 11 (Secure Deployment).

---

## ✅ Final recommendations {#-recomendações-finais}

* Measure and publish metrics **at least monthly**
* Set improvement targets, fixed by the team from its own baseline (for example, a reduction in MTTD within a defined timeframe)
* Correlate metrics with real events and simulated exercises
* Prioritise visibility and coverage of critical assets
