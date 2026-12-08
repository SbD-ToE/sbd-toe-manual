---
id: exemplos-eventos
title: Examples of Events Relevant to Monitoring
sidebar_position: 9
description: Catalogue of typical events to monitor for operational and security purposes.
tags: [eventos, logging, segurança, observabilidade, catálogo]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/addon/09-exemplos-eventos.md
  source_sha256: 4ee13ca603f03c5674872062dc2861872a0d7acf556162c5ab938aac9988f613
  source_commit: a644d0dbb11adb8e90a49f47e65c4ed87267e9c6
  target_sha256: d8616a6659201ec832805db67e7ca6920ad421b28346159c3994b89d8aa6514a
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, mapping, threat]
  glossary_sha256: 03d9b6d6908c0c801610fdd0178da14ec514065465496f699ffd47c35faa0f5d
  translated_at: 2026-12-08T12:47:49Z
  stamped_at: 2026-12-08T12:47:49Z
  reviewed_by: null
---


# Threats Mitigated by Monitoring and Operations

## Objective {#-objetivo}

To map the attack vectors that can be **detected, anticipated or correlated** by the practices described in this chapter, contributing to response capacity and to the improvement of the security posture.

---

## 📊 Threat categories addressed {#-categorias-de-ameaça-abordadas}

| Category (OSC\&R / ATT\&CK)         | Summary description                             |
| ------------------------------------ | ---------------------------------------------- |
| **Credential abuse**             | Use of compromised passwords or tokens          |
| **Brute force / guessing**           | Repeated authentication attempts           |
| **Privilege escalation / tampering** | Improper elevation or alteration of permissions   |
| **Access abuse / insider misuse**    | Illegitimate use of valid access               |
| **Data exfiltration**                | Unauthorised outflow of data                  |
| **Pipeline compromise**              | Improper execution in CI/CD pipelines           |
| **Configuration tampering**          | Modification of parameters or secrets           |
| **Availability sabotage (DoS)**      | Suspicious inactivity, loss of logs, sabotage |

---

## 🔍 Mapping practices → mitigated threats {#-mapeamento-práticas--ameaças-mitigadas}

| Monitoring practice                 | Mitigated threats                    |
| ---------------------------------------- | ------------------------------------ |
| Logging of authentications and failures        | Brute force, credential abuse    |
| Alerts for out-of-profile logins         | Insider misuse, improper use         |
| Correlation: role change + config change  | Privilege escalation, tampering      |
| Monitoring of uploads/downloads       | Exfiltration, lateral movement       |
| Detecting unusual executions in the pipeline | Compromise in CI/CD             |
| Logging of structured exceptions         | Reconnaissance, probing, bug hunting |
| Alert on loss of logs or inactivity   | Sabotage, forwarding tampering   |

---

## 📄 Examples of practical coverage {#-exemplos-de-cobertura-prática}

| Identified threat        | Indicative event(s)                            | Associated practice                     |
| -------------------------- | ------------------------------------------------ | ------------------------------------- |
| **Brute force**            | >10 failures in 3 min from one IP                      | Threshold alerts, auth logs          |
| **Compromised token**     | Login with a valid token outside the usual country     | Correlation with IP/geolocation      |
| **Privilege abuse**        | User creation + secret change            | Logging + correlation between sources     |
| **Silent exfiltration** | High data transfer off-hours             | Behavioural detection               |
| **Log sabotage**      | Loss of logs + change to the forwarder config | Inactivity alerts + system logs |

---

## ✅ Final recommendations {#-recomendações-finais}

* Use this mapping as the basis for the **justification of monitoring controls**;
* Relate directly to OSC\&R / MITRE ATT\&CK in coverage plans and threat modelling;
* Prioritise threats with **high impact and low visibility without active logging**.
