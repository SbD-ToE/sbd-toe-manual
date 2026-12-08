---
id: checklist-revisao
title: Checklist - Monitoring and Operations
sidebar_label: Review Checklist
sidebar_position: 20
description: Binary control checklist of the adoption of monitoring, alerting, incident response and continuous operational health signal practices.
tags: [checklist, controlo, validacao, monitorizacao, deteccao, resposta, health, readiness, disponibilidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/canon/20-checklist-revisao.md
  source_sha256: 518014563fc278c09d213f8750902b39fb3eccfd47bb9aa8f9da47cf3e054f0f
  source_commit: a644d0dbb11adb8e90a49f47e65c4ed87267e9c6
  target_sha256: 2490a5811563d0f2ed9039c5aaa873cef0235c6c9321a7ba4c1ad7b10eb71912
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, cycle_iteration, esquema_regime, instrument, lifecycle_phase, maturity, piso_limiar, piso_relacao, requirement_runtime, risk_level, schema, traceability, verificacao_check, verification_taxonomy]
  glossary_sha256: ba6307bf67984b4563f449d5be58bd663d7e25188a3a6fb5aa7a0b61161370b5
  translated_at: 2026-12-08T12:47:53Z
  stamped_at: 2026-12-08T12:47:53Z
  reviewed_by: null
---


# Review Checklist - Chapter 12: Monitoring and Operations

This checklist applies to all applications that require the capability for **structured logging, automatic alerts, event correlation, operational health signals and incident response**.
It serves as an instrument of binary and auditable verification of the **practical adoption of the prescriptions of Chapter 12** (`OPS-001` to `OPS-017`), enabling:

- Continuous control of the proportional application of monitoring practices;
- Systematic verification per project or application;
- Generation of operational and organisational maturity indicators.

> 🗓️ **Its execution is recommended per release, on changes to the monitored domains or after relevant incidents.**

---

## 📋 Verification Items {#-itens-de-verificação}

| Item                                                                                                            | Verified? |
|-----------------------------------------------------------------------------------------------------------------|-------------|
| Do all components in production emit structured logs (JSON/CEF/ECS) persisted outside the instance, with the minimum fields normalised and no sensitive data in the clear? (`OPS-001`) | ☐           |
| Is there a catalogue of critical security events per application, with evidence that they are generated and retained, and are the monitoring domains mapped? (`OPS-002`) | ☐           |
| Is the integrity of the logs protected: protected against tampering and with restricted access at every level; WORM and signature/hash mandatory at L3 and recommended at L2 (Policy 29 §8)? | ☐           |
| Is there a log retention policy by type and regulatory context, with the minimum retention met and auditable archiving/purging? (`OPS-003`, L2/L3) | ☐           |
| Are the logs centralised in a SIEM with verifiable ingestion, TLS+authentication transport, buffering in the forwarder and detection/alerting of ingestion failures? (`OPS-004`, L2/L3) | ☐           |
| Are events normalised to a common schema with tagging by application/environment and UTC timestamps synchronised via NTP? (L2/L3) | ☐           |
| Are there automatic alert rules for the critical events, with documented thresholds, tested before activation? (`OPS-005`, L2/L3) | ☐           |
| Are false positives documented with their cause and the conditions reviewed periodically, and does each critical alert have an associated runbook? (L2/L3; Policy 31 §4) | ☐           |
| Is there an alert response SLA (time-to-acknowledge and time-to-resolve) defined by severity? (`OPS-006`, L2/L3) | ☐           |
| Is there integration with the incident management process (IRP/SOAR), with evidence of playbook activation in an incident or exercise? (`OPS-007`, L2/L3) | ☐           |
| Are alerts correlated across multiple sources by active rules in the SIEM, with behavioural detection and a baseline for the critical sources? (`OPS-008`/`OPS-009`, L3) | ☐           |
| Do the detection rules declare the MITRE ATT&CK techniques they cover, with the ATT&CK version in use recorded? (critical rules at L2; all at L3) | ☐           |
| Are the MTTD and MTTR metrics measured and reported, with up-to-date dashboards and evidence of continuous improvement? (`OPS-010`, L3) | ☐           |
| Does remediation prioritisation apply EPSS and KEV on top of the SLAs by severity, keeping the SLA by severity as the floor? (KEV at every level; EPSS at L2/L3) | ☐           |
| Are the controls adjusted to the risk level (L1–L3) with traceability, and do exceptions to monitoring have a justification, an end date and a compensating visibility control? | ☐           |
| Do irreversible actions (log purge, alert deactivation, baseline changes) require human approval, and does the alert kill-switch have a time limit, mandatory notification and an RCA before reactivation? | ☐           |
| For critical L2/L3 services, is there a service inventory with a monitored health/readiness/availability signal (health endpoint, heartbeat, readiness/liveness probe or equivalent), an actionable alert and integration with incident or rollback where applicable? (`OPS-015`) | ☐           |
| Do systems with AI/ML components record model inputs/outputs (with PII sanitisation), drift, prompt input anomalies and model/dataset versions; does each agent tool invocation (A1+) generate a structured audit event in the SIEM; is there a token spend budget with a kill-switch; and is there jailbreak/off-policy detection for A2+? (`OPS-011` to `OPS-013` at L2/L3; `OPS-014` at L3) | ☐           |
| Are there backups of the data and configuration needed to restore the application, kept outside the source system, with restore tested at the level's cadence (annual at L1, half-yearly at L2, quarterly at L3)? (`OPS-016`) | ☐           |
| Are RTO and RPO defined for the application and the recovery procedure documented, exercised annually at L3? (`OPS-017`, L2/L3) | ☐           |
| Are the practices integrated into the lifecycle (pipeline, PR, release)? | ☐           |

---

## 🔄 Operational Integration {#-integração-operacional}

- This checklist may be used in **technical audits, release gates or security reviews**;
- Each affirmative answer must be supported by **objective evidence**: rules, dashboards, tickets, configs, test captures;
- Proportionality follows the level of each requirement in the [operations requirements catalogue](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes).

> ⚠️ **A negative answer to an item that the application's level requires needs a formal, approved and justified exception.** Items that the level does not require are recorded as not applicable.

---

## 📊 Compliance and Governance {#-conformidade-e-governação}

- This instrument validates **compliance with Chapter 12 - Monitoring and Operations**;
- It may be integrated into **regular review cycles or as an organisational KPI**;
- The evolution of the metrics (e.g. % with tested alerts, log coverage, average MTTD) reflects the **team's maturity**.
