---
id: aplicacao-lifecycle
title: How to Do It
description: Practical integration of monitoring and response practices into the secure lifecycle
tags: [tipo:aplicacao, ciclo-vida, monitorizacao, deteccao, operacoes, incidentes]
genia: us-format-normalization
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/aplicacao-lifecycle.md
  source_sha256: 4ea7504d729efeedc91f63f8f418550c63d436d9bb751d70e611aeb2462e414c
  source_commit: 563e8625e74ce3a8d89aa9bb6da9c8d2464fdd9b
  target_sha256: f2fade955f0d9f36f5b99e2144bf1fb935e1a452080fce50f3d3b20b0a6c190f
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, avaliacao, chapter_role, como_fazer, cycle_iteration, deterministic, eu_ai_high_risk_system, eu_ai_system, eu_startups, framework_source_corpus, lifecycle_phase, llm, mapping, mcp_reading_programa, papel_suporte, piso_limiar, piso_relacao, plain_rag, practitioner_manual, programme_line, requirement_runtime, risk_level, role_juridico, threat, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 35d4a81448612de8005b34a3ced0090abbe02771bd97704c011e4f08f34fb095
  translated_at: 2026-12-07T11:27:56Z
  stamped_at: 2026-12-07T11:27:56Z
  reviewed_by: null
---

# Applying Monitoring and Operations Throughout the Lifecycle

## 🧭 When to apply {#-quando-aplicar}

Monitoring and operating securely is not a one-off activity: it is a common thread that must be present in every phase of the lifecycle.  
From the first line of code to the audit review, the application needs to generate visibility, support detection and enable coordinated response.  

The following table shows **the critical moments at which each control must be applied** and how it can be evidenced:

| Phase / Event | Expected action | Evidence |
|---------------|---------------|-----------|
| Development | Code instrumentation with metrics and logs | Code + dev logs |
| QA/Staging | Validation of event and alert generation | QA reports |
| Deploy | Configuration of logging and metrics pipelines | Centralised logs |
| Production | Continuous monitoring + alerts | Dashboards + alerts |
| Incident | Execution of IRP playbooks | Response reports |
| Audit | Review of metrics (MTTD/MTTR) | GRC reports |

---

## 👥 Who carries out each action {#-quem-executa-cada-ação}

Secure monitoring and operations require well-distributed responsibilities.  
It is not enough for a team to “have logs”: each role must take on a clear function in the creation and validation of events and in the reaction to them.  

| Role | Responsibility |
|-------|------------------|
| **Developer** | Expose metrics and structured logs |
| **QA** | Validate event generation and thresholds |
| **AppSec Engineer** | Define critical events and monitor alerts |
| **DevOps / SRE** | Configure pipelines and dashboards |
| **Operations (Ops)** | Analyse alerts and execute playbooks |
| **GRC / Compliance** | Review metrics and ensure compliance |

---

## 📖 Reusable User Stories {#-user-stories-reutilizáveis}

The following user stories translate the chapter's principles into concrete practices.  
Each one reflects real risk situations and the measures needed to ensure visibility, detection and response.

### US-01 - Structured and centralised logging {#us-01---logging-estruturado-e-centralizado}

The first step towards secure operation is **ensuring visibility**.  
Without consistent and centralised logs, any investigation starts blind.  

**Context.** Scattered, non-normalised logs make incident detection harder.  

:::userstory
**Story.**   
As a **Developer**, I want **to generate structured and centralised logs**, so that **full visibility in incidents is assured**.  

**Acceptance criteria (BDD).**  
- **Given** running code  
  **When** a relevant event occurs  
  **Then** it is recorded in a structured format and sent to the central log  

**Checklist.**  
- [ ] Logs in JSON/ECS format  
- [ ] Centralisation pipeline configured  
- [ ] Retention according to policy  
- [ ] Events in the catalogue of critical events ([US-02](#us-02---definição-de-eventos-e-métricas-críticas), OPS-002) emitted with the minimum attributes (LOG-002; Policy 29 §3.2 and §4); `event.action` and `trace.id` mandatory at L2/L3  

:::

**Artefacts & evidence.** Centralised logs.  

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Structured, persisted outside the instance | Structured + centralised (SIEM or equivalent) | Structured + correlation in SIEM |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Development/Deploy | Code execution | Dev + DevOps | Continuous |

**Useful links.** [Secure Deployment](/sbd-toe/sbd-manual/deploy-seguro/intro)  

---

### US-02 - Definition of critical events and metrics {#us-02---definição-de-eventos-e-métricas-críticas}

Visibility without context generates only noise.  
It is essential to decide **what deserves to be observed** and which events should trigger alerts.  

**Context.** Without a clear definition, alerts do not reflect real risks.  

:::userstory
**Story.**   
As an **AppSec Engineer**, I want **to define critical security events and metrics**, so that **it is assured that monitoring covers relevant risks**.  

**Acceptance criteria (BDD).**  
- **Given** an approved solution sheet or threat model  
  **When** I define, with SecOps and DevOps / SRE, the critical events and metrics  
  **Then** the catalogue of critical events is approved (recommended: before implementation), and dashboards and alerts reflect real risks  
- **Given** a significant release  
  **When** the catalogue is reviewed  
  **Then** new or changed events are entered in the catalogue, with evidence that they are generated and retained (OPS-002)  

**Checklist.**  
- [ ] Catalogue of critical events approved by the AppSec Engineer (Policy 30 §3); recommended: before implementation  
- [ ] Catalogue reviewed at every significant release (OPS-002)  
- [ ] Dashboards configured  
- [ ] Alerts tested  

:::

**Artefacts & evidence.** List of events + dashboards.  

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Catalogue of critical events defined, verified and reviewed per significant release | Catalogue defined and verified, reviewed per significant release | Full definition + quarterly review |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Design | Approved solution sheet or threat model, before implementation | AppSec Engineer (approves) + SecOps + DevOps / SRE | Before implementation (recommended) |
| Operations | Significant release | AppSec Engineer | Per significant release (L1 and L2); per significant release and quarterly (L3) |

**Useful links.** [Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-03 - Alerts with defined SLAs {#us-03---alertas-com-slas-definidos}

An alert without a response deadline is just noise.  
For monitoring to have impact, each alert needs to be tied to a **time commitment**.  

**Context.** Without SLAs, critical incidents have no guaranteed response.  

:::userstory
**Story.**   
As **Ops**, I want **to configure critical alerts with defined SLAs**, so that **timely incident response is assured**.  

**Acceptance criteria (BDD).**  
- **Given** a critical alert  
  **When** the SLA is exceeded  
  **Then** the incident is escalated automatically (L2 and L3, Policy 31 §5)  

**Checklist.**  
- [ ] SLAs documented  
- [ ] Alerts configured  
- [ ] Escalation tested  

:::

**Artefacts & evidence.** Alert configuration + SLA reports.  

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Warning | Critical SLA | Critical SLA + automation |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Release | Pre-go-live: critical alerts configured and escalation tested | SecOps + DevOps / SRE | Before go-live (mandatory at L2 and L3; recommended at L1; Policy 28 §2 and §5) |
| Production | Critical incident | Ops + AppSec | According to SLA |

**Useful links.** [Training and Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)

---

### US-04 - Integration with incident response processes {#us-04---integração-com-processos-de-resposta-a-incidentes}

Detection only creates value when it leads to a response.  
Isolated alerts solve nothing: they need to be tied to **clear and tested playbooks**.  

**Context.** Isolated alerts without an IRP become useless.  

:::userstory
**Story.**   
As **Ops**, I want **to integrate alerts with incident response playbooks**, so that **fast and coordinated action is assured**.  

**Acceptance criteria (BDD).**  
- **Given** a security alert  
  **When** it is confirmed  
  **Then** the associated playbook is executed  

**Checklist.**  
- [ ] Runbook linked to each alert before activation: mandatory at L2/L3, recommended at L1 (Policy 31 §4)  
- [ ] Playbooks defined  
- [ ] Integration with SIEM/SOAR  
- [ ] Execution validated  

:::

**Artefacts & evidence.** Playbooks + SOAR logs.  

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Manual | Playbooks defined | Automated playbooks |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Release | Pre-go-live: new alert | SecOps | Runbook linked before the alert is activated (mandatory at L2/L3; recommended at L1; Policy 31 §4) |
| Operations | Confirmed alert | Operations (Ops) | By severity, in line with Policies 31 and 32 (P1: first response ≤ 5 min, triage ≤ 15 min) |

**Useful links.** [Training and Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)

---

### US-05 - Effectiveness metrics (MTTD/MTTR) {#us-05---métricas-de-eficácia-mttdmttr}

Only what is measured can be improved.  
Without effectiveness metrics, any monitoring effort runs the risk of becoming static and complacent.  

**Context.** Without measuring effectiveness, there is no continuous improvement.  

:::userstory
**Story.**   
As **GRC / Compliance**, I want **to measure the MTTD and MTTR of incidents**, so that **the effectiveness of monitoring and response can be assessed**.  

**Acceptance criteria (BDD).**  
- **Given** recorded incidents  
  **When** I calculate the metrics  
  **Then** MTTD and MTTR are reported periodically  

**Checklist.**  
- [ ] Metrics defined  
- [ ] Automatic calculation  
- [ ] Quarterly reports  

:::

**Artefacts & evidence.** Metrics reports.  

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Basic | Metrics calculated | Metrics + defined targets |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Audit | Periodic review | GRC | Quarterly |

**Useful links.** [Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-06 - Classification and Coverage of Monitoring Domains {#us-06---classificação-e-cobertura-de-domínios-de-monitorização}

An effective monitoring approach does not cover everything indiscriminately: it must be **proportional and focused on the domains that matter most** for the security and operation of each application.

**Context.** Without clear domain mapping, coverage becomes patchy and inefficient.

:::userstory
**Story.**  
As **AppSec/DevOps**, I want **to classify and map monitoring domains** (technical, security, business, compliance, CI/CD), so that **it is assured that logging coverage is proportional to risk and encompasses critical flows**.

**Acceptance criteria (BDD).**  
- **Given** an application with a risk classification  
  **When** I map the applicable domains  
  **Then** I define data sources, tools and retention for each domain  
- And coverage is documented and validated periodically  

**Checklist.**  
- [ ] Domain mapping per application  
- [ ] Data sources identified per domain  
- [ ] Tools selected (app logs, infra metrics, CI/CD events, etc.)  
- [ ] Proportionality to risk defined  
- [ ] Health signals: at L1, basic monitoring of health and errors (Policy 30 §2); at L2/L3, critical components expose an explicit health, readiness or availability signal, monitored continuously outside the instance, linked to an actionable alert and covered by the service inventory (OPS-015)  
- [ ] Coverage reviewed annually  

:::

**Artefacts & evidence.** Domain mapping document, list of sources, coverage matrix.

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Technical (basic health and errors) + security (critical events) | Technical + security; continuous health signal for critical components (OPS-015) | Complete (technical, security, business, compliance, CI/CD); continuous health signal for critical components (OPS-015) |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Design/Planning | Application classification | AppSec + DevOps | Before design |

**Useful links.** [Monitoring Domains](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/dominios-monitorizacao)

---

### US-07 - Log Security and Integrity {#us-07---segurança-e-integridade-de-logs}

Logs are evidence: if they can be altered, the evidence loses its value.  
Ensuring immutability, audited access and appropriate retention turns logs into security and compliance assets.

**Context.** Alterable or lost logs compromise investigations and audits.

:::userstory
**Story.**  
As **DevOps/GRC**, I want **to ensure log security and integrity** (WORM retention, restricted access, signature/hash, function isolation), so that **alteration or loss of evidence in the event of an incident is prevented**.

**Acceptance criteria (BDD).**  
- **Given** logs in the central store  
  **When** protection policies are applied  
  **Then** logs are immutable, access is audited and integrity is verifiable  
- And retention meets regulatory requirements  

**Checklist.**  
- [ ] WORM retention enabled on the storage  
- [ ] Access to logs restricted and audited  
- [ ] Hash or digital signature applied per batch  
- [ ] Logs separated from the application (forwarder, sidecar, service)  
- [ ] Minimum retention in line with [Policy 29](/sbd-toe/assets/policies/policy-logging-estruturado#7-retenção-de-logs): security logs 90 days (L1), 1 year (L2), 2 years (L3); operational logs 30 days (L1), 90 days (L2), 1 year (L3)  
- [ ] Logs automatically generated by high-risk AI systems (OPS-011/012) retained in line with [Policy 29 §7](/sbd-toe/assets/policies/policy-logging-estruturado#7-retenção-de-logs): at least 6 months (L1), 1 year (L2), 2 years (L3); the most demanding legal period prevails  
- [ ] Retention map maintained per log type, with the regime that sets the period and the value adopted (the most demanding of those applicable), reviewed when an applicable regime changes (Policy 29 §7)  
- [ ] At L2/L3: archiving and purging process documented and auditable, with evidence of compliance (OPS-003)  
- [ ] Retention reversal test every quarter  

:::

**Artefacts & evidence.** WORM configuration, access policies, access audit logs, hashes/signatures.

> **AI note:** This story also applies to logs automatically generated by high-risk AI systems (OPS-011/012). The AI Act requires them to be kept for a period appropriate to the intended purpose of the system, of at least six months (Art. 19(1) and Art. 26(6)). The practice is the same protected retention as in this story, with the protection of each level, and with the Policy 29 §7 period for this type of log: at least 6 months at L1, 1 year at L2 and 2 years at L3.

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Persisted outside the instance, protected against tampering; 30 days (operational), 90 days (security) | WORM + 1 year (security) | WORM + 2 years (security) + verifiable integrity |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Deploy/Operations | Entry into production | DevOps + GRC | Immediate |

**Useful links.** [Centralised Logging Controls](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/controles-logging-centralizado)

---

### US-08 - SIEM Integration and Event Normalisation {#us-08---integração-com-siem-e-normalização-de-eventos}

Isolated logs have limited value.  
A SIEM with normalised events enables **correlation, fast search and automated detection** that would be impossible in data silos.

**Context.** Logs not integrated into a SIEM become operationally invisible.

:::userstory
**Story.**  
As **DevOps/AppSec**, I want **to integrate logs with the SIEM** (parsing, normalisation, enrichment), so that **effective correlation and centralised anomaly detection are possible**.

**Acceptance criteria (BDD).**  
- **Given** structured logs emitted  
  **When** sent to the SIEM  
  **Then** they are parsed, normalised into ECS/a common format, enriched with context  
- And available for queries, dashboards and alerts  

**Checklist.**  
- [ ] Forwarder configured (Filebeat, Fluentbit, Vector)  
- [ ] Secure channel (TLS 1.2+) with authentication  
- [ ] Parser/ingest pipeline configured  
- [ ] Tagging per application/environment  
- [ ] Ingestion validation (volume, latency, format)  
- [ ] Failover and buffering test  

:::

**Artefacts & evidence.** Forwarder configuration, parsing rules, SIEM dashboards, ingestion logs.

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Optional | Mandatory | Mandatory + full ECS normalisation |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Deploy/Operations | Pipeline construction | DevOps + AppSec | Before go-live |

**Useful links.** [SIEM Integration](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/integracao-siem)

---

### US-09 - Event Correlation and Behavioural Detection {#us-09---correlação-de-eventos-e-deteção-comportamental}

Isolated events may be harmless; patterns of events reveal intentions.  
Correlation turns data into **intelligence** and makes it possible to anticipate attacks or chained failures.

**Context.** Without correlation, sophisticated (multi-stage) attacks remain invisible.

:::userstory
**Story.**  
As **AppSec/IR**, I want **to correlate events across multiple sources** (application, infrastructure, CI/CD) and detect suspicious behavioural patterns, so that **attacks or chained failures can be anticipated**.

**Acceptance criteria (BDD).**  
- **Given** events from multiple centralised sources  
  **When** correlation rules are applied  
  **Then** suspicious patterns (e.g. login + mass download) generate high-severity alerts  
- And baseline deviations per user/IP/role are detected  

**Checklist.**  
- [ ] Temporal/contextual correlation rules defined  
- [ ] Behaviour baselines per user/role created  
- [ ] Baseline documented, with a defined update cadence and a deviation approval process; changes to the baseline always manual and approved (OPS-009)  
- [ ] Time windows for correlation tuned (5m, 15m, 1h)  
- [ ] Persistent IDs (user.id, session.id, trace.id) normalised  
- [ ] Correlation alerts tested with simulated events  
- [ ] Aggregated score per user/device/application implemented  

:::

**Artefacts & evidence.** Correlation rules (SIEM), behavioural baselines, tested correlation alerts, pattern documentation.

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Not applicable | Optional | Mandatory |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Operations | After 1 month of data in production | AppSec + Operations (Ops) | Continuous implementation |

**Useful links.** [Anomaly Correlation](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/correlacao-anomalias)

---

### US-10 - Alert Validation and *Tuning* {#us-10---validação-e-tuning-de-alertas}

A poorly calibrated alert is worse than no alert: it causes noise and discredits the system.  
Validating and tuning alerts is **continuous work**, not a one-off.

**Context.** Unvalidated alerts generate false positives and alert fatigue.

:::userstory
**Story.**  
As **AppSec/IR**, I want **to validate and tune alerts** (*trigger* testing, active simulation, replay with real data, *tuning* of *thresholds*), so that **false positives are reduced and it is assured that alerts reflect real risk**.

**Acceptance criteria (BDD).**  
- **Given** a configured alert  
  **When** it is tested  
  **Then** it behaves as expected in real and simulated scenarios  
- And the threshold is tuned to minimise false positives  
- And it is documented with an associated runbook  

**Checklist.**  
- [ ] Active simulation (*trigger* event in staging)  
- [ ] Rule unit test (automated logic tests)  
- [ ] Replay with historical data for retroactive validation  
- [ ] Threshold tuned based on real statistics  
- [ ] False positives documented and cause identified  
- [ ] Runbook/playbook associated with the alert  
- [ ] Quarterly validation of alerts  

:::

**Artefacts & evidence.** Alert tests, simulation logs, tuning report, runbooks, false-positive documentation.

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Occasional manual | Periodic validation; recommended: unit test of the rule and simulation in staging before activation | Continuous validation + automation; recommended: automated unit test and simulation |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| CI | PR with a new or changed alert rule | SecOps + DevOps / SRE + AppSec Engineer | Recommended from L2: unit test of the rule in the PR, before merge (L1: occasional manual) |
| Release | Rule ready to be activated in production | SecOps + AppSec Engineer | Recommended from L2: simulation in staging before activation (L1: occasional manual) |
| Operations | Alert creation/review | AppSec + Operations (Ops) | Before activation in production |

**Useful links.** [Alerts and Critical Events](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/alertas-eventos-criticos)

---

### US-11 - Proportionality of Controls by Risk (L1–L3) and Domains {#us-11---proporcionalidade-de-controlos-por-risco-l1l3-e-domínios}

Not all applications require the same level of monitoring. It is essential that organisations apply controls in proportion to risk, ensuring efficiency without underestimating threats.

**Context.** Monitoring controls must be proportional to the application's risk, not applied indiscriminately.

:::userstory
**Story.**  
As **AppSec/GRC**, I want **to apply monitoring controls in proportion to the application's risk level**, so that **operational cost is balanced with adequate security coverage**.

**Acceptance criteria (BDD).**  
- **Given** an application classified at risk L1, L2 or L3  
  **When** I define the monitoring architecture  
  **Then** the minimum mandatory controls for the level are applied  
- And documentation reflects the proportionality matrix  
- And exceptions (e.g. L1 with sensitive data) are approved and audited  

**Checklist.**  
- [ ] Application risk classification carried out  
- [ ] L1–L3 proportionality matrix referenced  
- [ ] Minimum controls per level identified (logging, retention, alerts, SIEM, correlation)  
- [ ] Justification of exceptions documented where applicable  
- [ ] Annual proportionality review scheduled  
- [ ] Traceability between classification → applied controls  

:::

**Artefacts & evidence.**  
Risk classification document, proportionality matrix with selected controls, justification of exceptions, documented annual review.

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Structured logging persisted outside the instance + catalogue of critical events + basic domain mapping | Matrix applied; SIEM and alerts implemented | Matrix applied + continuous review with metrics |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Design/Risk | Application classification | AppSec Engineer + GRC / Compliance + DevOps / SRE + SecOps (from L2) | Before design |

**Useful links.**  
[Controls Matrix by Risk](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/matriz-controles-por-risco)

---

### US-12 - Traceability and Compliance with Regulations (SSDF, NIS2, ISO 27001) {#us-12---rastreabilidade-e-conformidade-com-regulações-ssdf-nis2-iso-27001}

Monitoring is not an isolated technical exercise: it is an increasingly demanding regulatory requirement. There must be clear traceability between technical controls and regulatory requirements, with auditable evidence.

**Context.** Without regulatory traceability, the security posture becomes misaligned with compliance.

:::userstory
**Story.**  
As **GRC/Audit**, I want **to document and demonstrate compliance between monitoring controls and regulatory requirements** (SSDF, NIS2, ISO 27001), so that **it is assured that the security posture is aligned with regulations**.

**Acceptance criteria (BDD).**  
- **Given** an applicable compliance framework (SSDF, NIS2, ISO 27001)  
  **When** I map technical controls (logging, alerts, correlation, IRP, metrics)  
  **Then** each technical control is traceable to a specific regulatory requirement  
- And auditable evidence exists (logs, dashboards, reports, metrics)  
- And compliance reports are generated quarterly  

**Checklist.**  
- [ ] Technical control → regulatory requirement mapping created and versioned  
- [ ] Traceability matrix (e.g. US-01 Logging → ISO 27001 A.12.4.1)  
- [ ] Technical evidence documented (screenshots, logs, configurations)  
- [ ] Compliance metrics (% of controls active, MTTD vs target, etc.)  
- [ ] Quarterly reports generated and reviewed by audit  
- [ ] Gaps identified and remediation plan created  
- [ ] Internal audits scheduled (annual)  

:::

**Artefacts & evidence.**  
Traceability matrix (control → regulation), technical evidence per control, quarterly compliance reports, compliance metrics, remediation plan, internal audit reports.

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Basic mapping | Mapping + documented evidence | Mapping + evidence + metrics + continuous audit |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Compliance | Regulatory requirement, audit | GRC + Internal Audit | Quarterly |

**Useful links.**  
[Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro); [Security Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro) (requirements)

---

### US-13 - Telemetry of AI agents in production {#us-13}

**Context.**
US-01 to US-12 of this chapter cover the classic operational programme — logs, alerts, SIEM, IRP, MTTD/MTTR. When the system includes **AI agents in operation** (agents that execute real *tool calls* with effect on external systems), three signals emerge that traditional observability does not see and that need dedicated instrumentation: *tool invocations* (who did what, under which *mandate*), *token spend* (model consumption, *runaway* protection), and *off-policy actions* / *jailbreak* (divergence between what the agent declares it intends to do and what it does). This story operationalises the requirements [`OPS-012`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-012), [`OPS-013`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-013) and [`OPS-014`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-014).

:::userstory
**Story.**
As **Ops / AppSec**, I want to collect dedicated telemetry on the operation of AI agents in production — *tool invocations* with full audit, *token spend* with budget enforcement, detection of *jailbreak* and *off-policy actions* — so that abuse, *runaway loops* and actions outside the *mandate* are detected in good time, before material impact.

**Acceptance criteria (BDD).**
- **Given** that an AI agent operates in the system at level A1+
  **When** it invokes a *tool*
  **Then** a structured *audit event* is emitted with `agent_id`, `session_id`, `mandate_ref`, `autonomy_level`, `tool`, `args` (PII redacted), `intent_event_ref` (A2+), `outcome`, `external_effect` (cross-link [`OPS-012`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-012))
- **Given** that the agent's *token spend* reaches the warning threshold defined in the *mandate*
  **When** the system observes it
  **Then** an alert goes to the human *owner*; at the maximum threshold the session pauses or the *kill-switch* is triggered according to the autonomy level (cross-link [`OPS-013`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-013))
- **Given** that, in an L2 or L3 application, there is a material divergence between the declared `intent_event` and the real *tool invocation audit event*
  **When** the detector runs
  **Then** the signal is handled as an IR incident (Ch. 12 US-04) with immediate escalation to the *owner* (cross-link [`OPS-014`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-014))
- **Given** that, in an L3 application, a *jailbreak* or *off-policy action* pattern is detected
  **When** it occurs at A2+
  **Then** the signal feeds the offline *eval suite* (Ch. 10 §C5) for future regression

**Checklist.**
- [ ] *Tool invocation audit events* flowing to the SIEM (OPS-004) with the OPS-012 minimum schema
- [ ] *Token spend* *budget* declared per *mandate*, with warning and maximum thresholds
- [ ] At L2/L3: `intent` ↔ action divergence detector configured for all A2+ agents (OPS-012)
- [ ] At L3: *jailbreak* detection corpus (LLM01-2025) updated according to the *mandate* cadence (recommended at L2; Policy 30 §9.4)
- [ ] OPS-012/013/014 signals linked to IR *runbooks* (US-04 of this chapter)
- [ ] *Drift detection* of the *eval suite* (Ch. 10 §C5) fed back by incidents detected in production

:::

**Artefacts & evidence.**
- Structured *tool invocation* *audit events* (OPS-012)
- *Budget* configuration + *token spend* metrics per agent / mandate (OPS-013)
- Active detection rules / models for *jailbreak* / *off-policy* (OPS-014)
- IR *runbooks* specific to agentic incidents
- SIEM dashboards with agentic signals; periodic reports per *mandate_ref*

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Recommended for A1+; mandatory if the agent is in production | OPS-012 essential; OPS-013 with a simple budget; OPS-014 not mandatory |
| L2 | Yes for A1+ | OPS-012 + OPS-013 mandatory; OPS-014 recommended |
| L3 | Yes for A1+ | OPS-012 + OPS-013 + OPS-014 mandatory; A4 with quarterly review of the detection corpus |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Agent onboarding | *Mandate* activation (Policy 38) | DevOps / SRE + AppSec Engineer | Before operation in production |
| Operations | Every *tool invocation* | Agent (automatic audit) + AppSec Engineer (signal review) | *Real-time* |
| Incident | OPS-014 fires | AppSec Engineer + SecOps | According to severity (US-04 of this chapter) |
| Periodic review | `review_cadence` of the *mandate* | AppSec Engineer + *owner* | According to cadence |

**Useful links.**
- 🔗 [`OPS-012` — Full audit per *tool invocation*](./addon/catalogo-requisitos-operacoes#ops-012)
- 🔗 [`OPS-013` — Budget and *runaway* detection](./addon/catalogo-requisitos-operacoes#ops-013)
- 🔗 [`OPS-014` — *Jailbreak* / *off-policy* detection](./addon/catalogo-requisitos-operacoes#ops-014)
- 🔗 [`REQ-AGN-*` catalogue (Ch. 02)](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)
- 🔗 [Continuous eval suites (Ch. 10 §C5)](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites)
- 🔗 [Policy 30 — Security Monitoring (agentic annex)](/sbd-toe/assets/policies/policy-monitorizacao-seguranca)
- 🔗 [Policy 38 — AI Agent Mandates](/sbd-toe/assets/policies/policy-mandates-agentes)

---

### US-14 - Non-logging of secrets and management of operational exceptions {#us-14---não-logging-de-secrets-e-gestão-de-exceções-operacionais}

A log that captures a password is a credential leak waiting to happen.  

**Context.** Log centralisation (US-01, US-08) amplifies a silent risk: secrets, tokens and PII in clear text in the events themselves turn the SIEM into a repository of exposed credentials. The prohibition of sensitive data in clear text in logs comes from [`ENC-005`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base) (Ch. 02, mandatory from L1) and from [Policy 29 §5](/sbd-toe/assets/policies/policy-logging-estruturado#5-proibições-absolutas-nos-logs); `OPS-001` requires those logs to be structured and persisted outside the instance. When a legitimate pattern wrongly triggers alerts, suppression has to follow a formal exception process, not ad hoc silencing.  

:::userstory
**Story.**   
As **DevOps/AppSec**, I want **to ensure that no secret or PII is logged in clear text and that any alert exception follows a formal process**, so that **credential leakage via logs is prevented and alert suppression remains auditable and temporary**.  

**Acceptance criteria (BDD).**  
- **Given** a component in production that emits logs  
  **When** a field contains a credential, token or PII  
  **Then** the value is redacted/masked before persistence and the redaction is verifiable by sampling  
- **Given** a legitimate pattern that triggers an undue alert  
  **When** it is to be suppressed  
  **Then** a versioned exception is created with justification, approver by severity and expiry date (approval authority and TTL of Policy 05 §6–§7)  

**Checklist.**  
- [ ] Redaction/masking of secrets and PII applied before persistence, from L1 (ENC-005; Policy 29 §5)  
- [ ] Sample-based verification of the absence of sensitive data in clear text  
- [ ] Versioned exception template (justification, approver, expiry, evidence)  

:::

**Artefacts & evidence.** Redaction/masking rules, log sampling report, exception register with time-bound validity and approval by severity.  

**Exception in this domain.**
| Field | In this domain |
|---|---|
| Trigger | Alert suppression (`OPS-005`), log retention below the minimum (`OPS-003`), source not integrated into the SIEM (`OPS-004`) |
| Technical mechanism | Versioned suppression rule with an end date and the exception ID; never silence without a date |
| Typical compensating mitigation | Alternative alert, periodic manual review of the source |
| Evidence | Exception register with validity and approver, log sampling report |
| Rules | Approval authority (§6), TTL and alert (§7) and reassessment (§8) of [Policy 05](/sbd-toe/assets/policies/policy-gestao-excecoes); process in [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Critical is not acceptable at L3. |
| Most restrictive in this domain | Below the legal minimum retention there is no exception; for retention reductions with regulatory implications, approval includes Legal or GRC |

Specifics: [Operations exceptions](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/excecoes-operacoes).

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Redaction of credentials, *tokens* and PII, verified by sampling + formal exceptions with a deadline | Redaction verified by sampling + formal exceptions (TTL of Policy 05 §7) + pre-expiry alert | Redaction verified by sampling + exceptions (TTL of Policy 05 §7) + pre-expiry reassessment |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Development/Operations | Log emission / exception creation | DevOps + AppSec | Before persistence / before suppression |

**Useful links.** [Centralised Logging Controls](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/controles-logging-centralizado); [Operations Exceptions](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/excecoes-operacoes)

---

### US-15 - Ingestion failure detection and operational dashboards {#us-15---deteção-de-falha-de-ingestão-e-dashboards-operacionais}

The silence of a log source can be as serious as an explicit alert.  

**Context.** `OPS-004` requires log centralisation to have **verifiable ingestion** and that **delivery failures are detected and alerted** — a source that stops reporting creates a *blind spot* that no content alert detects. This visibility of the pipeline itself materialises in operational dashboards that make coverage, volume and latency continuously observable.  

:::userstory
**Story.**   
As a **DevOps/SRE**, I want **to detect and alert on log ingestion failures and expose the pipeline state in dashboards**, so that **blind spots caused by silent sources are eliminated and monitoring coverage becomes observable**.  

**Acceptance criteria (BDD).**  
- **Given** a log source expected in the SIEM  
  **When** the volume drops below the baseline or the source goes silent beyond the expected window  
  **Then** an actionable ingestion failure alert is generated for the responsible team  
- **Given** the monitoring pipeline in operation  
  **When** its state is observed  
  **Then** dashboards reflect coverage per source, volume, latency and ingestion failures  

**Checklist.**  
- [ ] Ingestion failure/absence alert per source configured  
- [ ] Volume/latency baseline per source established  
- [ ] Pipeline coverage, volume and latency dashboards available  

:::

**Artefacts & evidence.** Ingestion failure detection rules, volume baselines per source, operational dashboards of the logging pipeline.  

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Manual verification of sources | Ingestion failure alert + basic dashboard | Baseline-based detection + full coverage/latency dashboards |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Deploy/Operations | Pipeline construction / silent source | DevOps + SRE | Continuous |

**Useful links.** [SIEM Integration](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/integracao-siem); [Metrics and Indicators](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/metricas-indicadores)

---

### US-16 - ATT&CK coverage and EPSS/KEV prioritisation {#us-16---cobertura-attck-e-priorização-epsskev}

Detecting without mapping coverage is trusting to luck; remediating without prioritising is wasting effort.  

**Context.** Detection rules must declare the **MITRE ATT&CK** techniques they cover (with the ATT&CK version in use recorded), making coverage gaps explicit. In parallel, remediation prioritisation must apply **EPSS** (probability of exploitation) and **KEV** (confirmed exploitation) on top of the SLAs by severity, keeping the SLA by severity as a floor.  

:::userstory
**Story.**   
As **AppSec/IR**, I want **to map detection rules to MITRE ATT&CK techniques and prioritise remediation with EPSS and KEV**, so that **detection coverage gaps are exposed and remediation effort is concentrated on genuinely exploitable risk**.  

**Acceptance criteria (BDD).**  
- **Given** the set of active detection rules  
  **When** coverage is mapped  
  **Then** each rule declares the ATT&CK techniques it covers and the ATT&CK version in use is recorded  
- **Given** a vulnerability to remediate  
  **When** the priority is defined  
  **Then** EPSS and KEV adjust the order on top of the SLA by severity, which remains as a floor  

**Checklist.**  
- [ ] Detection rules mapped to ATT&CK techniques with the version recorded  
- [ ] ATT&CK coverage gaps identified and prioritised  
- [ ] EPSS and KEV applied in prioritisation, with the SLA by severity as a floor  

:::

**Artefacts & evidence.** ATT&CK coverage matrix per rule with version, gap register, prioritisation policy with EPSS/KEV and SLA by severity.  

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| KEV in prioritisation (active exploitation brings the SLA forward) | ATT&CK mapping of critical rules + KEV in prioritisation | Full ATT&CK coverage + EPSS/KEV with continuous review |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Threat Modelling | Threat prioritised in the threat model (Ch. 03) without detection, at L2 and L3 | SecOps (SOC) + AppSec Engineer | Before approval of the baseline; the mapping to ATT&CK is done on the detection side, and approval remains with the AppSec Engineer (Policy 08 §12) |
| Operations | Rule creation/review / vulnerability triage | AppSec + Operations (Ops) | Per release / per triage |

**Useful links.** [MITRE ATT&CK as a Detection Engineering Vocabulary](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/attack-detection-engineering); [Prioritisation with EPSS and KEV](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/epss-kev-priorizacao)

---

### US-17 - End-to-end incident response exercises {#us-17---exercícios-de-resposta-a-incidentes-end-to-end}

A playbook that has never been executed is a hypothesis, not a capability.  

**Context.** `OPS-007` requires integration with the formal incident response process and **evidence of playbook activation in a real incident or a documented exercise in the last cycle**. Without end-to-end exercises — from alert to resolution — the detection→escalation→response chain remains unvalidated and the real MTTR is unknown.  

:::userstory
**Story.**   
As **IR/AppSec**, I want **to run end-to-end incident response exercises at a defined periodicity**, so that **the alert→playbook→resolution chain is validated and response times are confirmed to meet the SLA before a real incident**.  

**Acceptance criteria (BDD).**  
- **Given** a representative incident scenario  
  **When** the exercise is executed  
  **Then** the associated playbook is activated end to end and the times (acknowledge/resolve) are measured against the SLA  
- **Given** the conclusion of the exercise  
  **When** the review is carried out  
  **Then** gaps are recorded and generate traceable corrective actions  

**Checklist.**  
- [ ] Representative exercise scenario defined  
- [ ] Playbook activated end-to-end with times measured against the SLA  
- [ ] Gaps and corrective actions recorded in the last cycle  

:::

**Artefacts & evidence.** Exercise plan and report, record of times vs SLA, list of gaps and corrective actions.  

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Annual tabletop | Half-yearly exercise of critical playbooks (tabletop + simulation) | Half-yearly end-to-end exercises (war room with active simulation) + MTTR measurement and continuous improvement |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Operations | Exercise cycle / playbook review | Operations (Ops) + AppSec | In the last cycle (Policy 32 §8: annual at L1, half-yearly at L2/L3) |

**Useful links.** [Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro); [Operations Requirements Catalogue](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes)

---

### US-18 - SOAR automation governance and alert kill-switch {#us-18---governação-de-automação-soar-e-kill-switch-de-alertas}

Automation that executes irreversible actions without human approval is itself an operational risk, and so what is irreversible in fact keeps human approval at any level of appetite ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)).  

**Context.** SOAR automation combines deterministic decisions (which may operate without approval) with non-deterministic decisions (which require human validation), and has explicit guardrails: irreversible actions — log purging, alert deactivation, baseline changes — are **never** automatic. When a poorly calibrated alert causes an *alert storm*, the kill-switch allows temporary deactivation with a time limit, mandatory notification and RCA before reactivation.  

:::userstory
**Story.**   
As **IR/AppSec**, I want **to govern SOAR automation with explicit guardrails and a controlled alert kill-switch**, so that **automation is prevented from executing irreversible actions without human approval and alert storms are stopped without creating permanent blind spots**.  

**Acceptance criteria (BDD).**  
- **Given** an automated action in SOAR  
  **When** the action is irreversible or high-impact (log purging, alert deactivation, baseline changes, mass isolation)  
  **Then** it requires human approval and respects the defined guardrail limits  
- **Given** an *alert storm* caused by a poorly calibrated alert  
  **When** the kill-switch is triggered  
  **Then** the deactivation has a time limit (max 2h), notifies the AppSec Engineer automatically and requires a documented RCA before reactivation  

**Checklist.**  
- [ ] SOAR guardrails documented (action, limit, reason) with human approval for irreversible actions  
- [ ] Kill-switch with time limit, automatic notification and mandatory RCA before reactivation  
- [ ] Deterministic/non-deterministic distinction applied in the decision to automate  
- [ ] Recommended at L2/L3: each SOAR automation has a named owner  
- [ ] Recommended at L2/L3: permission scope of each SOAR automation declared (actions and systems it acts on)  
- [ ] Recommended at L2/L3: revocation of the credentials and permissions of each SOAR automation tested  

:::

**Artefacts & evidence.** Versioned SOAR guardrails table, approval records for high-impact actions, kill-switch records with associated RCA; at L2/L3, when adopted (recommended), owner and permission scope per automation and record of the revocation test.  

**Proportionality L1–L3.**  
| L1 | L2 | L3 |
|----|----|----|
| Simple deterministic automation; irreversible actions manual | Documented guardrails + kill-switch with RCA | Guardrails + kill-switch + audit of approvals and review of limits |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Operations | High-impact SOAR action / alert storm | Operations (Ops) + AppSec | According to severity (kill-switch ≤ 2h) |

**Useful links.** [Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro); [Operations Exceptions](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/excecoes-operacoes)

---

### US-19 - Backups with tested restore and recovery objectives {#us-19---cópias-de-segurança-com-restauro-testado-e-objetivos-de-recuperação}

A backup that has never been restored is a hypothesis, not a control.

**Context.** `OPS-016` requires, from L1, backups of the data and configuration needed to restore the application, with tested restore; `OPS-017` requires, from L2, RTO and RPO defined per application and a documented recovery procedure. The rollback of a deploy does not bring back data that has been deleted, corrupted or encrypted by *ransomware*: only the backup does. That is why the recovery objectives in this story are distinct from the rollback RTO of Policy 27 §3.1.

:::userstory
**Story.**
As **DevOps / SRE**, I want to maintain backups of the application's data and configuration, stored outside the source system and with restore tested against the RTO and RPO, so that I can restore the application after loss, corruption or encryption of data.

**Acceptance criteria (BDD).**
- **Given** an L2 or L3 application in design
  **When** the recovery objectives are defined
  **Then** the RTO and RPO are defined from the risk classification (or the existing BIA) and the recovery procedure is documented, with activation conditions, recovery order and dependencies, including suppliers
- **Given** an application in production
  **When** the backup cycle runs
  **Then** there are backups of the data and configuration needed to restore it, with controlled access and stored outside the source system
- **Given** the restore test schedule
  **When** the application is restored from the backups
  **Then** the time and completeness are recorded against the RTO and RPO, erasures of personal data requested after the backup date are reapplied and failures are corrected
- **Given** an incident that requires recovery
  **When** the recovery procedure is activated
  **Then** DevOps / SRE carries out the recovery from the backups

**Checklist.**
- [ ] Scope and frequency of backups defined by criticality (RPO)
- [ ] Backups with controlled access and stored outside the source system
- [ ] At L2: at least one isolated or immutable copy and integrity verified regularly
- [ ] At L3: automated verification and a copy in a separate failure domain
- [ ] Recovery RTO and RPO defined (L2+), separate from the rollback RTO of Policy 27 §3.1
- [ ] Recovery procedure documented and reviewed after significant changes (L2+)
- [ ] Restore tested at the level's cadence, with time and completeness recorded
- [ ] Erasures requested after the backup date reapplied on restore (Policy 29 §8.1)

:::

**Artefacts & evidence.** Backup plan (scope, frequency, location); RTO and RPO per application; recovery procedure; restore test records (time, completeness, failures and corrections); record of the reapplication of erasures.

> **Reference:** The test cadences are the Manual's choice (`OPS-016`, `OPS-017`); an applicable regime may set others. Deploy rollback is that of [US-12 of Ch. 11](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-12---rollback-estruturado-por-tipo-binário-configuração-bd-infra) and Policy 27; the BIA, when it exists, is that of Ch. 01.

**Proportionality L1–L3.**
| L1 | L2 | L3 |
|----|----|----|
| Backups with controlled access, outside the source system; restore tested annually | Frequency derived from the RPO; isolated or immutable copy; integrity verified; RTO, RPO and recovery procedure; restore tested half-yearly | Automated verification; copy in a separate failure domain; restore tested quarterly; recovery exercised at least once a year, with the RTO measured |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Design | Application classification (L2+) | DevOps / SRE | RTO, RPO and procedure at solution definition; reviewed after significant changes |
| Operations | Backup cycle | DevOps / SRE | According to the RPO |
| Periodic review | Restore test schedule | DevOps / SRE | Annual (L1), half-yearly (L2), quarterly (L3) |
| Incident | Loss, corruption or encryption of data | SecOps (IR) + DevOps / SRE | Recovery within the RTO |

**Useful links.** [Operations Requirements Catalogue (OPS-016, OPS-017)](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes); [Policy 32 — Incident Response](/sbd-toe/assets/policies/policy-irp)

---

### US-20 - Incident post-mortem {#us-20---post-mortem-de-incidente}

An incident is closed with the root cause analysed and the affected artefacts reviewed, not merely with the service restored.

**Context.** [Policy 32 §4.6](/sbd-toe/assets/policies/policy-irp#46-post-mortem) sets out the post-mortem: carried out within a maximum of 5 working days after resolution, with all the functions involved, root cause analysis, a corrective action plan with owner and deadline, lessons learned shared and review of the affected artefacts, with the disposition recorded per artefact. US-04 ends with the execution of the playbook and US-17 deals with exercises; this story deals with what is done after a real incident. The post-mortem is mandatory from L2 and recommended at L1 (Policy 32 §2); under DORA or NIS2, it is also mandatory at L1 for incidents that reach the notification threshold (Policy 32 §1).

:::userstory
**Story.**
As **GRC / Compliance**, I want to manage the post-mortem of each incident within 5 working days of resolution, with root cause, corrective actions with owner and deadline and review of the affected artefacts, so that whatever allowed the incident is corrected where it was decided.

**Acceptance criteria (BDD).**
- **Given** a resolved incident
  **When** the 5-working-day period elapses
  **Then** the post-mortem has been carried out, with all the functions involved, root cause analysis (5 Whys or equivalent) and a corrective action plan with owner and deadline
- **Given** the post-mortem in progress
  **When** the affected artefacts are reviewed
  **Then** the disposition of each one is recorded (reviewed, or unchanged with the reason): risk analysis and classification, threat model, requirements catalogue, access model, configurations, architecture, supplier contracts, KPIs and the IRP itself
- **Given** the completed post-mortem
  **When** it is archived
  **Then** the lessons learned are shared internally and the record is kept for the period set by Policy 32

**Checklist.**
- [ ] Post-mortem carried out within a maximum of 5 working days after resolution
- [ ] Participation of all the functions involved
- [ ] Root cause analysis (5 Whys or equivalent)
- [ ] Corrective action plan with owner and deadline
- [ ] Disposition recorded per affected artefact, including the threat model (Policy 08 §4.1), the requirements catalogue (Policy 07 §5) and the risk analysis and classification (Policy 04 §4.1)
- [ ] Document archived and lessons learned shared internally

:::

**Artefacts & evidence.** Post-mortem document; corrective action plan with owner and deadline; disposition record per affected artefact; record of the sharing of lessons learned. The timeline, the post-mortem and the notifications are kept for 1 year at L1 and L2 and for 3 years at L3 (Policy 32 §6).

> **Reference:** The 5-working-day deadline is the same as that of the post-mortem KPI in [Policy 35 §3.3](/sbd-toe/assets/policies/policy-kpis-governacao#33-operações-e-resposta-a-incidentes). The threat model review follows Ch. 03 and the classification review follows Ch. 01; this story records the disposition and does not repeat those practices.

**Proportionality L1–L3.**
| L1 | L2 | L3 |
|----|----|----|
| Recommended (Policy 32 §2); under DORA or NIS2, mandatory for incidents that reach the notification threshold (Policy 32 §1) | Mandatory, within 5 working days | Mandatory, within 5 working days |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Incident | Resolved incident | GRC / Compliance + AppSec Engineer + SecOps (IR) | ≤ 5 working days after resolution; the post-mortem is managed by GRC / Compliance (Policy 32 §9) |

**Useful links.** [Policy 32 — Incident Response](/sbd-toe/assets/policies/policy-irp); [US-04 - Integration with incident response processes](#us-04---integração-com-processos-de-resposta-a-incidentes); [US-17 - End-to-end incident response exercises](#us-17---exercícios-de-resposta-a-incidentes-end-to-end)

---

### US-21 - Observability of non-agentic AI/ML components {#us-21---observabilidade-de-componentes-aiml-não-agentic}

A model that changes behaviour without any change of code can only be seen if its inputs, outputs and versions are recorded.

**Context.** [`OPS-011`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes) (L2–L3) calls for dedicated telemetry for all AI/ML components in production: LLMs, predictive models and RAG, as well as agents. US-13 covers only agents that execute *tool calls* under a *mandate* (`OPS-012` to `OPS-014`). An LLM in an interface, a predictive model or a RAG without *tool-use* is left out, and it is in these that *drift*, accuracy degradation and prompt injection go unnoticed if nothing is recorded. This story covers those components; there is no *mandate* to audit.

:::userstory
**Story.**
As **SecOps**, with the **AppSec Engineer**, I want to collect dedicated telemetry from non-agentic AI/ML components in production (inputs and outputs with sanitised PII, *drift* and accuracy degradation, *prompt* anomalies, and model and dataset versions), so that I can detect abuse and model degradation in good time and reconstruct what the system answered and with which version.

**Acceptance criteria (BDD).**
- **Given** an AI/ML component in production without *tool-use* (LLM in an interface, predictive model or RAG)
  **When** it receives an input and produces an output
  **Then** both are recorded with the PII sanitised before persistence, with the version of the model served and that of the dataset used in inference, and the record reaches the SIEM or the observability pipeline (`OPS-004`)
- **Given** an input with a prompt injection pattern
  **When** it is detected
  **Then** an alert is generated and handled by SecOps according to the SLAs of US-03 and the playbooks of US-04
- **Given** that the model's behaviour departs from what is expected (*drift* or accuracy degradation)
  **When** it is recorded
  **Then** it is available for analysis; at L3, it is handled as an anomaly with an AI-aware *baseline* (`OPS-009`)

**Checklist.**
- [ ] Non-agentic AI/ML components in production identified in the service inventory
- [ ] Model inputs and outputs recorded, with PII sanitisation according to the prohibitions of [Policy 29 §5](/sbd-toe/assets/policies/policy-logging-estruturado#5-proibições-absolutas-nos-logs)
- [ ] Behavioural *drift* and accuracy degradation recorded
- [ ] Alerts for *prompt input* anomalies (potential prompt injection) configured and linked to a runbook (US-04)
- [ ] *Audit trail* of the model versions served and of the dataset versions used in inference
- [ ] Records integrated into the SIEM or the existing observability pipeline (`OPS-004`)
- [ ] Retention according to the retention map of Policy 29 §7; logs automatically generated by high-risk AI systems are kept for 1 year at L2 and 2 years at L3
- [ ] At L3: AI/ML anomaly detection (*drift*, prompt injection patterns) with AI-aware *baselines* (`OPS-009`)

:::

**Artefacts & evidence.** Logging configuration for inputs and outputs with PII sanitisation rules; model and dataset version records per inference; *prompt* anomaly alerts with runbook; *drift* and accuracy reports; retention map with the period for AI logs.

> **Reference:** Agents that execute *tool calls* have the telemetry of [US-13](#us-13) (`OPS-012` to `OPS-014`), which is added to this one. The retention of high-risk AI logs is that of [US-07](#us-07---segurança-e-integridade-de-logs) and [Policy 29 §7](/sbd-toe/assets/policies/policy-logging-estruturado#7-retenção-de-logs), with the precedence described there; configuring retention is the responsibility of DevOps / SRE (Policy 29 §9). The architecture that originates these events is in [US-18 of Ch. 04](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-18---padrões-arquitetónicos-para-sistemas-aiml-não-agentic).

**Proportionality L1–L3.**
| L1 | L2 | L3 |
|----|----|----|
| Not mandatory (`OPS-011` applies from L2) | Mandatory: inputs and outputs with sanitised PII, *drift* and accuracy, *prompt* alerts, model and dataset versions, integration into the SIEM or observability; high-risk AI logs retained for 1 year | Mandatory: as L2, with detection by AI-aware *baselines* (`OPS-009`); high-risk AI logs retained for 2 years |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Operations | Each inference of a non-agentic AI/ML component in production | SecOps + AppSec Engineer | Continuous |
| Operations | *Prompt input* anomaly alert | SecOps | According to severity (US-03 and US-04 of this chapter) |
| Operations | Retention of AI logs | DevOps / SRE | Policy 29 §7 period for the level |

**Useful links.** [Requirements catalogue — `OPS-011`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes) · [Policy 29 — Structured Logging](/sbd-toe/assets/policies/policy-logging-estruturado) · [Policy 30 — Security Monitoring](/sbd-toe/assets/policies/policy-monitorizacao-seguranca)


---

### US-22 - Migration of cryptographically protected data {#us-22}

Changing the algorithm of a key is quick, but the data that key protected stays as it was: backups, archives and signed records go on depending on the old mechanism until someone deals with them.

**Context.** The [`ENC-007`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) requires, at L2 and L3, a plan for stored data whenever the algorithm of a key that protects it changes: re-encrypt it, re-wrap the data key with the new key (where envelope encryption is used), or keep it decryptable until the end of retention. At L3, the `ENC-002` requires formats that identify the mechanism and the key, so that the migration can be carried out in stages. A migration interrupted halfway must not leave data unreadable or unmigrated copies forgotten.

:::userstory
**Story.**
As **DevOps/SRE**, with the **Developer**, I want to migrate stored data when the algorithm that protects it changes, with a plan, an owner and a deadline, including backups, so that the change of mechanism leaves no data exposed or unreadable.

**Acceptance criteria (BDD).**
- **Given** the change of algorithm of a key that protects stored data
  **When** the change is approved
  **Then** there is a plan with the chosen method (re-encrypt, re-wrap the data key, or keep decryptable until the end of retention), an owner and a deadline
- **Given** a migration in progress
  **When** it is interrupted
  **Then** it resumes without loss, because each record indicates the mechanism and the key with which it is protected
- **Given** backups protected with the old mechanism
  **When** the migration ends
  **Then** a test restore confirms that those backups remain readable until they expire, or that they have been migrated
- **Given** that the migration ends
  **When** no data depends on the old key any longer
  **Then** the old key is destroyed, with a record (Policy 18 §6.4)
- **Given** that the mechanism protecting stored data is declared compromised (incident under [Policy 32 §5.1](/sbd-toe/assets/policies/policy-irp#51-mecanismo-criptográfico-comprometido))
  **When** the emergency migration starts
  **Then** the data and signatures that still must hold migrate first, in the order given by the assessment of historical exposure, without waiting for the plan's deadline; what may already have been captured is recorded in that assessment, because re-encrypting does not protect copies that have already left

**Checklist.**
- [ ] At L2/L3: data migration plan with method, owner and deadline
- [ ] At L3: data format identifies mechanism and key
- [ ] Migration resumable and with progress recorded
- [ ] Backups included and test restore carried out (see [US-19](#us-19---cópias-de-segurança-com-restauro-testado-e-objetivos-de-recuperação))
- [ ] Old key destroyed only when no data depends on it

:::

**Artefacts & evidence.** Migration plan; progress record; test restore result; record of the destruction of the old key.

**Proportionality L1–L3.**
| L1 | L2 | L3 |
|----|----|----|
| Recommended | Plan with method, owner and deadline | Same, with versioned formats and resumable migration |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Change | Change of algorithm of a key that protects stored data | DevOps/SRE + Developer | Plan before the change |
| Operations | Execution and completion of the migration | DevOps/SRE | Within the plan's deadline |
| Incident | Mechanism in use declared compromised | DevOps/SRE + Developer, under the Incident Commander | Incident priorities and deadlines (Policy 32 §5.1) |

**Useful links.** [`ENC-007` and `ENC-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) · [Policy 18 §6.4 — Key lifecycle](/sbd-toe/assets/policies/policy-gestao-segredos#64-ciclo-de-vida-das-chaves-e-inventário-de-certificados)

---

## 📦 Expected artefacts {#-artefactos-esperados}

Every practice leaves verifiable traces.  
These artefacts constitute the objective evidence that underpins audits and regulatory compliance:  

| Artefact | Evidence |
|-----------|-----------|
| Structured logs | Centralised JSON/ECS |
| List of critical events | Versioned document |
| Alert configuration | Dashboards + reports |
| IRP playbooks | Document + SOAR logs |
| Metrics reports | GRC reports |
| Domain mapping | Coverage document per domain |
| WORM and integrity configuration | Immutable logs + hashes/signatures |
| Forwarder and SIEM configuration | Parsing rules + SIEM dashboards |
| Correlation rules | Behavioural baselines + correlated alerts |
| Alert tests | Simulations, unit tests, *tuning* reports |
| L1–L3 proportionality matrix | Controls applied per level + justifications |
| Regulatory traceability | Control → regulation mapping matrix + auditable evidence |
| Backup plan and restore tests | RTO/RPO, recovery procedure, restore records |
| Incident post-mortem | Root cause, corrective actions, disposition per artefact |
| Telemetry of non-agentic AI/ML components | Sanitised inputs and outputs, model and dataset versions, *prompt* alerts, *drift* reports |

---

## ⚖️ L1–L3 proportionality matrix {#️-matriz-de-proporcionalidade-l1l3}

Not all applications carry the same risk or require the same effort.  
The following matrix translates the controls into proportional levels (L1–L3), balancing cost and impact:  

| Practice | L1 | L2 | L3 |
|---------|----|----|----|
| Logging | Structured, persisted outside the instance | Structured + SIEM (or equivalent) | Structured + SIEM + correlation |
| Critical events | Catalogue defined, verified and reviewed per release | Catalogue defined and verified, reviewed per release | Complete + quarterly review |
| Alerts | Warning | Critical SLA | Critical SLA + automation |
| IRP integration | Manual | Playbooks defined | Automated playbooks |
| Metrics | Basic | Calculated | Calculated + targets |
| Monitoring domains | Technical (basic health and errors) + security (critical events) | Technical + security; continuous health signal for critical components (OPS-015) | Complete (technical, security, business, compliance, CI/CD); continuous health signal for critical components (OPS-015) |
| Log security | Persisted outside the instance + protection against tampering | WORM + controlled access | WORM + signature + function isolation |
| SIEM integration | Optional | Forwarder configured | SIEM + parsing + dashboards |
| Behavioural correlation | Not applicable | Optional | Mandatory |
| Alert validation | Occasional manual | Periodic; recommended: unit test + simulation in staging before activation | Continuous + automation; recommended: automated unit test + simulation |
| Proportionality by domain | Structured logging outside the instance + catalogue of critical events + basic mapping | Matrix applied; SIEM and alerts implemented | Matrix applied + continuous review with metrics |
| Regulatory traceability | Basic mapping | Mapping + documented evidence | Mapping + evidence + metrics + continuous audit |
| Backups and recovery | Backups outside the source system; annual restore | Isolated or immutable copy; RTO/RPO and procedure; half-yearly restore | Separate failure domain; quarterly restore; recovery exercised annually |
| Incident post-mortem | Recommended; under DORA or NIS2, mandatory for incidents that reach the notification threshold | Mandatory (≤ 5 working days) | Mandatory (≤ 5 working days) |
| Non-agentic AI observability (US-21) | Not mandatory | Mandatory (`OPS-011`); high-risk AI logs retained for 1 year | Mandatory + AI-aware *baselines* (`OPS-009`); high-risk AI logs retained for 2 years |
| Migration of protected data (US-22) | Recommended | Plan with method, owner and deadline | Same, with versioned formats and resumable migration |

---

## 🏁 Final recommendations {#-recomendações-finais}

- **Visibility is key**: without logging and metrics, there is no security in production.  
- **Alerts must be actionable**: without SLAs and playbooks, they only generate noise.  
- **Proportionality matters**: L1 focuses on the essentials, L3 requires automation and targets.  
- **Integration with the IRP**: detection without response brings no value.  
- **Continuous measurement**: MTTD/MTTR metrics make it possible to learn and evolve.  
