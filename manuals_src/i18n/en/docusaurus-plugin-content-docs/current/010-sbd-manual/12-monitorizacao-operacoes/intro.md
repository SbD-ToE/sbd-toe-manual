---
id: intro
title: Monitoring and Operations
description: Principles and practices to ensure visibility, detection and effective response in production environments
tags: [monitorizacao, operacoes, deteção, resposta, logs, métricas, incidentes]
sidebar_position: 0
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/intro.md
  source_sha256: 1063508cc506db1a701d77d5d7f9168e270b819c042d36e511004b7025b8caba
  source_commit: 71377821fcb2fe961625ec14c4f9334f400ce8cf
  target_sha256: 4c855e111dff5b1205c217795ecb0a4e2b134fce05c6a3deda3faee60925c9f3
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, basilar, chapter_role, cycle_iteration, lifecycle_phase, practitioner_manual, sbdtoe_sbd, traceability, validation_evaluation]
  glossary_sha256: 30c41a37874bde938ccd41d638a3e1363a9deda0f1c3c5ea0358d736b3d879a8
  translated_at: 2026-12-08T12:47:55Z
  stamped_at: 2026-12-08T12:47:55Z
  reviewed_by: null
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="operacional" title="Capítulo Operacional">

This chapter is considered **operational** in the *Security by Design - Theory of Everything (SbD-ToE)* model.
Its function is to **apply, automate and validate** the practices defined in the foundational chapters, ensuring their continuous and measurable execution.

The operational chapters implement the SbD-ToE in specific technical contexts. These chapters translate the foundational prescriptions into practices of **verifiable execution**, promoting the **continuous integration of security** throughout the software lifecycle.

</ChapterTypeCallout>


# Monitoring and Operations

Monitoring turns scattered technical signals into actionable information that allows teams to anticipate risks, detect failures and respond before a problem becomes a serious incident.  

In well-studied incidents, visibility failed. At Target (2013), the intrusion alerts were generated and not followed up (US Senate, *A "Kill Chain" Analysis of the 2013 Target Data Breach*, 2014); at Equifax (2017), an expired certificate on a traffic inspection device left traffic uninspected for months and prevented detection of the exfiltration (GAO-18-559, 2018).  

That is why frameworks such as the SSDF and regulations such as NIS2 require clear detection and response controls, in addition to prevention.  

This chapter links directly to:  
- **Ch. 11 - Secure Deployment**, which guarantees that observable versions enter production.  
- **Ch. 13 - Training and Upskilling**, which ensures that people know how to interpret alerts and run playbooks.  

---

## 🧭 What it covers technically {#-o-que-cobre-tecnicamente}

Monitoring and operations cover a complete set of controls:  

- **Structured and centralised logging**, so that every relevant event is accessible and correlated.  
- **Definition of critical events and metrics**, to distinguish noise from what matters.  
- **Alerts with thresholds and SLAs**, which turn detection into an obligation to respond.  
- **Correlation in SIEM and automation in SOAR**, because the volume of events exceeds the capacity for manual analysis.  
- **Integration with incident response processes (IRP)**, ensuring that every alert has an associated plan.  
- **Effectiveness measurement (MTTD/MTTR)**, to know whether detection and response are improving.  

These practices are complementary: they only make sense when they act together, forming a continuous cycle of observation, detection and reaction.

---

## Automation and Governance in Monitoring {#-automação-e-governação-em-monitorização}

Secure monitoring combines **extensive automation** with **explicit governance**, distinguishing between:

### Deterministic Decisions (Sovereign Automation) {#decisões-determinísticas-automação-soberana}

When criteria are **objective, reproducible and context-free**, automation may operate without intervention:

- **Threshold alerts**: CPU >90% for 5 min → automatic alert
- **IP blocking by rate limiting**: >1000 req/min → automatic block
- **Simple temporal correlation**: 5 failed logins in 60s → automatic alert
- **SIEM ingestion**: Valid log → automatic parsing and indexing

**Principle**: deterministic automation may operate without human approval when the criteria are formally defined and versioned.

### Non-Deterministic Decisions (Mandatory Governance) {#decisões-não-determinísticas-governação-obrigatória}

Non-deterministic automation must not operate without human governance.

When decisions involve **context, heuristics or behaviour**, they require human validation:

- **Behavioural correlation**: Suspicious but unconfirmed pattern → IR validates before action
- **Threshold adjustment**: Alert with >30% false positives → AppSec approves the new threshold
- **Alert exceptions**: Legitimate but suspicious pattern → Formal exception with time validity
- **High-impact actions**: Isolating an entire subnet → IR + Management approve

**Principle**: non-deterministic decisions must not be automated without human validation, approval and traceability. Automation may support the decision, but does not take it alone.

### Automation Guardrails in SOAR {#guardrails-de-automação-em-soar}

Even automated playbooks have **explicit limits**:

| SOAR action | Limit | Reason |
|-----------|--------|-------|
| IP blocking | Max. 100 IPs/hour | Prevent self-inflicted DoS |
| Machine isolation | Max. 10 hosts/hour | Prevent a cascade of isolations |
| Log purge | Never automatic | Loss of evidence is irreversible |
| Alert deactivation | Never automatic | Creates blind spots |
| Baseline changes | Always manual + approval | Lateral impact on correlation |

**Principle**: automation must not execute irreversible actions or actions with critical operational impact without human intervention. Even in deterministic contexts, high-risk actions require approval.

The boundary is the same as that of the [sensitive classes of the appetite](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis) and of Ch. 11: what is irreversible in fact and actions that touch sensitive classes (identities and permissions, network, security configuration) always keep human intervention, at any level of appetite.

---

## 🔐 Alert Exception Management {#-gestão-de-exceções-em-alertas}

Alert exceptions (e.g. a legitimate but suspicious pattern) follow a formal process:

1. **Exception template** (versioned in the repo):
   ```yaml
   exception_id: ALERT-EX-2026-001
   alert_id: CORR-BEHAVIOR-001
   pattern: "User X downloads 10GB/dia (backup legítimo)"
   justification: "Processo de backup automático, validado com Dev"
   approved_by: "AppSec Engineer (email@example.com)"
   approved_date: "2026-01-04"
   expiration_date: "2026-03-05"  # Tecto da Política 05 §7 (p. ex. 60 dias em L2, Low/Medium)
   evidence: "link/to/ticket-JIRA-123"
   ```

2. **Approver**: the one set by the approval authority of [Policy 05 §6](/sbd-toe/assets/policies/policy-gestao-excecoes#6-alçadas-de-aprovação-por-nível-e-severidade), by level and by severity of the risk introduced by the suppression (for example, Medium with the AppSec Engineer; High with the CISO at L3; Critical not acceptable at L3). The IR Lead is consulted on exceptions to critical alerts.

3. **Time validity**: Exceptions expire automatically (ceilings of Policy 05 §7: L1 90 days; L2 60 days (Low/Medium) and 30 days (High); L3 30 days (Low/Medium) and 14 days (High); Critical 7 days with a remediation plan, not acceptable at L3)

4. **Reassessment**: Before expiry, the pattern is reassessed

---

## 🚨 Kill Switch for Poorly Calibrated Alerts {#-kill-switch-para-alertas-mal-calibrados}

In the event of an "alert storm" or a poorly calibrated alert:

1. **Temporary kill switch**: IR may deactivate an alert for a maximum of 2 hours
2. **Mandatory notification**: Deactivation automatically notifies the AppSec Engineer
3. **Root cause analysis**: Mandatory before reactivation
4. **Documentation**: RCA template + correction applied

**Example**:
```yaml
kill_switch_id: KS-2026-001
alert_id: CORR-BEHAVIOR-001
reason: "Falsos positivos em 80% dos alertas (threshold mal calibrado)"
disabled_by: "IR Analyst (email@example.com)"
disabled_at: "2026-01-04 14:30"
expiration: "2026-01-04 16:30"  # Máx 2 horas
rca_required: true
```

---

## 🧪 Practical prescription {#-prescrição-prática}

In practice, applying this chapter means answering four fundamental questions:  

1. **What to observe?** - Logs, integrity metrics, authentication failures, privileged access.  
2. **How to observe?** - Collection pipelines, real-time dashboards, clear thresholds.  
3. **How to react?** - Alerts with SLAs, predefined playbooks, integration with SOAR.  
4. **Is there improvement?** - Continuous measurement of MTTD and MTTR, reports to GRC.  

Each organisation must start with the essentials, structured logging and its centralisation, and evolve towards response automation at the pace that the application's risk justifies.

---

## 👥 Roles involved {#-papéis-envolvidos}

Monitoring is a collective effort:  

- **Dev** → includes metrics and logs in the code.  
- **QA/Testing** → ensures that the events generated are valid and actionable.  
- **AppSec** → defines which critical security events to follow.  
- **DevOps/SRE** → keeps pipelines and dashboards operational.  
- **Operations (Ops)** → analyses alerts and runs playbooks.  
- **GRC** → measures effectiveness and ensures regulatory compliance.  

Without this matrix of responsibilities, technical controls become invisible or ineffective.

---

## ⚠️ Risks and common pitfalls {#️-riscos-e-armadilhas-comuns}

It is common to fall into errors such as:  

- **Too many alerts** → without tuning, *alert fatigue* sets in. **Relates to.** Violates `OPS-005`; materialises `MT-201`.  
- **Unstructured logs** → prevent correlation and delay investigations. **Relates to.** Violates `OPS-001`; materialises `MT-202`.  
- **Lack of integration with the IRP** → detection that does not lead to response. **Relates to.** Violates `OPS-007`; materialises `MT-205`.  
- **Insufficient retention** → without history, there is neither audit nor forensics. **Relates to.** Violates `OPS-003`; materialises `MT-198`.  

---

## 📝 Practical examples {#-exemplos-práticos}

- A DevOps team sends Kubernetes *logs* to a SIEM such as Splunk or Elastic, normalised in ECS.  
- AppSec defines *repeated failed logins*, *unexpected root access* and *creation of privileged pods* as critical events.  
- SREs configure Prometheus/Grafana to alert on service degradation associated with DoS attacks.  
- The SOC integrates SOAR to automatically block malicious IPs or rotate compromised credentials.  


---

## 🔗 Integration in the lifecycle {#-integração-no-ciclo-de-vida}

Monitoring accompanies the software from the first commit to the audit:  

- **Development** → instrumentation of logs and metrics in the code.  
- **QA/Staging** → validation of event generation.  
- **Deploy** → pipelines configure collection and alerts by default.  
- **Production** → active dashboards and continuous monitoring.  
- **Incident** → execution of playbooks with traceable evidence.  
- **Audit** → MTTD and MTTR metrics reported to GRC.  

In this way, runtime security becomes integrated into the SDLC.

---

## 📊 Organisational traceability {#-rastreabilidade-organizacional}

The effectiveness of monitoring is measured in metrics.  

- **Key KPIs**: MTTD (mean time to detect) and MTTR (mean time to respond).  
- **Audit**: quarterly review of logs, dashboards and reports.  
- **Governance**: operations reports delivered to GRC and management, turning technical metrics into business decisions.  

---

## Conclusion {#-conclusão}

Security continues after the deploy, at runtime, and each component of this chapter covers a part of that continuity: logs provide visibility, metrics make it possible to measure improvement, SLAs set the response commitment and the IRP coordinates action when an alert is confirmed.

---

## 📜 Relevant Organisational Policies {#-políticas-organizacionais-relevantes}

| Policy | Mandatory? | Application | Minimum content |
|----------|--------------|-----------|-----------------|
| [Structured Logging Policy](/sbd-toe/assets/policies/policy-logging-estruturado) | Yes | Dev + DevOps | Normalised and centralised logs |
| [Security Monitoring Policy](/sbd-toe/assets/policies/policy-monitorizacao-seguranca) | Yes | AppSec + SRE | Critical metrics, dashboards and thresholds |
| [Alert Management Policy](/sbd-toe/assets/policies/policy-gestao-alertas) | Yes | Operations (Ops) + AppSec | Alerts classified by severity at every level; §3 SLAs and on-call at L2/L3 |
| [IRP Integration Policy](/sbd-toe/assets/policies/policy-irp) | Yes at L2/L3; recommended at L1 | Operations (Ops) + GRC | Documented playbooks and traceability |
| [Security Governance KPIs Policy](/sbd-toe/assets/policies/policy-kpis-governacao) (Policy 35) | Yes (at L1, basic form: minimum KPIs and annual reporting, `GOV-011`) | GRC | Periodic review of MTTD and MTTR |

In the printed version, consult the **Manual's Organisational Policies Annex**, where these policies are consolidated on a cross-cutting basis.
