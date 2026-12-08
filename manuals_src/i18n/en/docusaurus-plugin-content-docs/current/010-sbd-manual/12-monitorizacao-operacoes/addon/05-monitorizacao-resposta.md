---
id: monitorizacao-operacoes
title: Integration of Monitoring with Incident Response
sidebar_position: 5
description: Link between detection mechanisms and the operational and automated response processes.
tags: [resposta a incidentes, IRP, SOAR, integração, playbooks]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/addon/05-monitorizacao-resposta.md
  source_sha256: 2d5a5fe8557297931fbf8874b8b67f66a7542b36ae9f2b24035afac622605aa0
  source_commit: a644d0dbb11adb8e90a49f47e65c4ed87267e9c6
  target_sha256: 0c1b651eadbd767bbeef4c9d138c072ab8ca8640929a90030e715edfa70d0bfb
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, cycle_iteration, requirement_runtime, validation_evaluation]
  glossary_sha256: f54d9bfabf1a57875d5f9fd1a792f0cf1058f991156ab7731da2c3405e013022
  translated_at: 2026-12-08T12:47:46Z
  stamped_at: 2026-12-08T12:47:46Z
  reviewed_by: null
---

# Monitoring as Support for Response

## Objective {#-objetivo}

This page shows how monitoring (logs, alerts and event correlation) supports triage, containment, forensic analysis and continuous improvement of incident response.

---

## 💢 Functions of monitoring in response {#-funções-da-monitorização-na-resposta}

| Function                    | Main objective                                 |
| ------------------------- | -------------------------------------------------- |
| **Rapid triage**        | Assess the severity, origin and impact of the event     |
| **Containment and mitigation** | Identify affected systems and isolate them quickly |
| **Forensic analysis**       | Reconstruct the timeline of events              |
| **Feedback for detection** | Correct or improve alert rules              |
| **Auditable evidence**   | Support actions before audits or stakeholders |

---

## ⟲ Detection-to-response cycle {#-ciclo-de-deteção-para-resposta}

```
[Evento gerado] → [Log criado] → [Alerta disparado] → [Triagem] → [Contenção] → [Análise] → [Melhoria]
```

Each stage depends on the **quality, context and availability** of the monitored data.

---

## 🚧 Requirements for supporting response {#-requisitos-de-suporte-à-resposta}

| Requirement                          | Justification                                     |
| ---------------------------------- | ------------------------------------------------ |
| **Normalised timestamps**        | Necessary for reconstructing timelines       |
| **User/session context**  | Attribute actions and trace movements             |
| **Correlation across sources**        | Unify events from application, infra, CI/CD      |
| **Integration with IRP**             | Automates tickets, response workflow         |
| **Retention in line with Policy 29** (1 year at L2, 2 years at L3) | Enables retrospective investigation and audit |

---

## 🛠️ Integration with IRP platforms {#️-integração-com-plataformas-irp}

| Type                       | Examples                                               |
| -------------------------- | ------------------------------------------------------ |
| **Integrated SIEMs**       | Splunk, Sentinel, QRadar                               |
| **Incident managers** | TheHive, Jira Security, PagerDuty, OpsGenie            |
| **SOAR/Playbooks**         | IP blocking, token revocation, isolation via API |

> 💡 Each relevant alert must have an **associated action** and, where possible, an **automated playbook**.

---

## 📘 Examples of monitoring-based response {#-exemplos-de-resposta-baseada-em-monitorização}

| Incident identified       | Support via logs and alerts                              |
| ---------------------------- | ------------------------------------------------------- |
| Unauthorised access        | Login logs + alert on suspicious origin               |
| DoS or brute force attacks   | Failure count + real-time threshold rule      |
| Use of invalid credentials | Correlation between app, CI/CD, infra                      |
| Configuration change    | Alert + configuration diff + permission validation |
| Data exfiltration         | Download/upload logs + anomalous patterns              |

---

## ⟲ Integration with continuous improvement {#-integração-com-melhoria-contínua}

Each incident or near-incident must generate:

* Adjustments to the **detection rules** (new patterns, false negatives);
* Expansion of **logging coverage** and emitted events;
* Improvement of **alerts and thresholds** (avoiding overload or omissions);
* Recording of **operational metrics**: MTTD, response time, event volume.

---

## ✅ Recommendations {#-recomendações}

* Define and maintain **playbooks per alert type** and an escalation route;
* Link logs to IR tools for immediate access to the context;
* Run **regular simulations** of detection and response;
* Automate **context extraction** (user, IP, origin, request ID);
* Monitor the **effectiveness of the response** with quantitative metrics.
