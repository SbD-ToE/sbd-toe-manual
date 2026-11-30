---
id: operacoes
title: SecOps (Security Operations)
sidebar_label: 🔧 SecOps (Security Operations)
description: Responsibilities of SecOps (Security Operations) in SbD-ToE
tags: [operacoes, secops, runtime, incident-response, responsabilidades]
sidebar_position: 7
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/operacoes.md
  source_sha256: b8428fb605696b688cf91a718e99a0f012c767d3cd0c67b535cfc7eb7853820e
  source_commit: 49b86a62ab5d34265f599d53073ccfd97ffd5d0e
  target_sha256: 7d7e3b45d12f4f0fe922e32fea0d721372a154677fe5c729243cced63564b5ca
  engine: claude-opus-5-5
  prompt_sha256: 08d32de4a4f6d574fc1f0eafc6b83ac308535546bb6b11a18a339b25053005c0
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, framework_source_corpus, nis2_early_warning, nis2_significant_incident, role_secops, sbdtoe_sbd, validation_evaluation]
  glossary_sha256: b6f19b5bb65f51bdb8650163da2e5f7a8e8b7c6ce1535b540aa811a8b4d96299
  translated_at: 2026-11-27T19:36:47Z
  stamped_at: 2026-11-27T19:36:47Z
  reviewed_by: null
---

# SecOps (Security Operations)

## Overview {#visão-geral}

SecOps maintains **security at runtime**: detection, security alerts and coordinated incident response.  
Responsible for **continuous security monitoring**, alert configuration and execution of response playbooks. General operations — availability, routine patching, rollback — belong to [DevOps / SRE](devops-sre).

**Specialisations:** SecOps (IR), also called Incident Response; SecOps (SOC); SecOps (Incident Commander); and the security on-call. The availability on-call belongs to DevOps / SRE.

### Key Responsibilities {#responsabilidades-principais}
- Ensure the detection of security events at runtime
- Trigger the security patch when a vulnerability in running systems requires it
- Coordinate incident response (Ch. 12)
- Ensure incident notification within the regulatory deadlines

### Organisational Context {#contexto-organizacional}
SecOps is the **front line in NIS2 compliance** (incident response; early warning within 24 h, incident notification within 72 h and final report 1 month after the notification, for significant incidents) and **DORA** (operational continuity and management of critical events).

## Regulatory Framework {#enquadramento-regulatório}

Front line in:
- **NIS2**: Early warning of significant incidents within 24h (incident notification within 72h)
- **DORA**: Operational continuity and resilience

---

## Activities by Chapter {#atividades-por-capítulo}

### Ch. 09 - Containers and Images {#cap-09---containers-e-imagens}
Track **vulnerabilities in running images** and trigger the security patch; maintaining the baseline belongs to DevOps / SRE.

### Ch. 10 - Security Testing {#cap-10---testes-de-segurança}
Confirm, after DAST, fuzzing or a pentest, that the expected security events were detected, in a detection report separate from the pentest report.

**User Stories:**
- [US-23: Confirming detection during security testing](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-23---confirmar-a-deteção-durante-os-testes-de-segurança) - Detection report attached to the release (with AppSec Engineer)

### Ch. 11 - Secure Deployment {#cap-11---deploy-seguro}
Trigger the **rollback when a deploy introduces a security incident**; executing the rollback belongs to DevOps / SRE.

### Ch. 12 - Monitoring and Operations {#cap-12---monitorização-e-operações}
Configure **critical alerts with SLAs**, integrate alerts with incident response playbooks, correlate multi-source events, tune alerts to reduce false positives, coordinate incident response and work with detection and response metrics.

**User Stories:**
- [US-03: Alerts with defined SLAs](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-03---alertas-com-slas-definidos) - Timely incident response
- [US-04: Integration with incident response processes](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-04---integração-com-processos-de-resposta-a-incidentes) - Fast, coordinated action
- [US-09: Event Correlation and Behavioural Detection](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-09---correlação-de-eventos-e-deteção-comportamental) - Detection of suspicious patterns (with AppSec Engineer)
- [US-10: Alert Validation and Tuning](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-10---validação-e-tuning-de-alertas) - Reduce false positives (with AppSec Engineer)
- [US-21: Observability of non-agentic AI/ML components](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-21---observabilidade-de-componentes-aiml-não-agentic) - Inputs, outputs, *drift* and model versions recorded (with AppSec Engineer)

### Ch. 13 - Training and Onboarding {#cap-13---formação-e-onboarding}
Take part in **incident simulations** (war room, tabletop exercises) to validate response processes.

### Ch. 14 - Governance and Contracting {#cap-14---governança-e-contratação}
Document **incidents and lessons learned**, ensuring continuous improvement of response processes.

---

## Chapter References {#referências-aos-capítulos}

For full context and framing:

- [Ch. 09 - Containers and Images](/sbd-toe/sbd-manual/containers-imagens/intro)
- [Ch. 11 - Secure Deployment](/sbd-toe/sbd-manual/deploy-seguro/intro)
- [Ch. 12 - Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)
- [Ch. 13 - Training and Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Ch. 14 - Governance and Contracting](/sbd-toe/sbd-manual/governanca-contratacao/intro)
