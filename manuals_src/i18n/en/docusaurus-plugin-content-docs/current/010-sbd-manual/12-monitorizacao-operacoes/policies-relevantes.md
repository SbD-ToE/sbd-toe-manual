---
id: policies-relevantes
title: Policies
description: Policies required to support logging, detection and continuous response practices.
tags: [policy, organizacional, monitorizacao, deteccao, resposta, operacoes]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/policies-relevantes.md
  source_sha256: 3323c297d6c9857c52feb71b114f3d8d15e7f6f3f58fa021f0b1496d988d01de
  source_commit: a644d0dbb11adb8e90a49f47e65c4ed87267e9c6
  target_sha256: 8351f087126d42797b3c48667ad8edcbd04f0068eb27946009a869117bebe929
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, lifecycle_phase]
  glossary_sha256: 64c470416fcc78f2e11268ad6ebaf4ea6d2cab8688415702c3ec316184fe3042
  translated_at: 2026-12-08T12:47:55Z
  stamped_at: 2026-12-08T12:47:55Z
  reviewed_by: null
---


# Organisational Policies - Monitoring and Operations

The adoption of Chapter 12 requires formal organisational policies that regulate and sustain the detection, correlation of and response to security events in real time.

---

## 📌 Fundamental note {#-nota-fundamental}

> ⚠️ The practices described in this chapter - structured logging, alert rules, event correlation, IRP integration, MTTD/MTTR measurement - must be underpinned by clear, auditable organisational policies applicable to all operational environments.

These policies:

- make the technical application of monitoring practices mandatory and measurable;
- establish the responsibilities for triage, escalation and incident response;
- ensure coherent operational visibility across all systems and pipelines;
- serve as a reference for audits, post-incident analyses and continuous improvement.

---

## 🧾 Recommended policies {#-políticas-recomendadas}

| Policy Name                                 | Mandatory? | Application                                 | Summary of required content                                                  |
|--------------------------------------------------|--------------|--------------------------------------------|---------------------------------------------------------------------------------|
| [Structured Logging Policy](/sbd-toe/assets/policies/policy-logging-estruturado) (Policy 29) | ✅ Yes | All services and applications | Security events, structured format, persistence outside the instance, centralisation, retention by log type and level (§7), integrity of and access to logs (§8). |
| [Security Monitoring Policy](/sbd-toe/assets/policies/policy-monitorizacao-seguranca) (Policy 30) | ✅ Yes | Systems in production | Critical events, monitoring domains, SIEM integration, correlation, signals from agents in production. |
| [Alert Management Policy](/sbd-toe/assets/policies/policy-gestao-alertas) (Policy 31) | ✅ Yes | Critical systems and production environments | Classification of alerts by severity (all levels), SLAs and on-call (L2/L3), runbooks, escalation, fatigue prevention, review of the alert inventory. |
| [IRP Integration Policy](/sbd-toe/assets/policies/policy-irp) (Policy 32) | ✅ Yes at L2/L3; recommended at L1 | All domains with active detection | Activation criteria, response phases, playbooks, regulatory notification (mandatory whenever applicable), periodic testing. |

---

## 🧱 Expected structure of each policy {#-estrutura-esperada-de-cada-política}

Each organisational policy must contain:

- **Objective and scope** (which systems or environments it covers);
- **Types of events or conditions monitored** (e.g. failed login, privilege escalation);
- **Rules for triage, escalation and mitigation**;
- **Minimum log retention and the corresponding format and security**;
- **Coverage required from agents or technical sensors**;
- **Integration with the development and response lifecycle**;
- **Periodicity of policy review, testing and audit**.

---

## ✅ Final recommendations {#-recomendações-finais}

- Policies must be **reviewed regularly** based on the evolution of threats and of the architecture;
- They must be **accessible to and understood by all technical and operational teams**;
- They must be **reflected in CI/CD practices, in production environments and in release requirements**;
- They must be **validated by internal audits and supported by continuous evidence (dashboards, tested alerts, visible logs)**.
