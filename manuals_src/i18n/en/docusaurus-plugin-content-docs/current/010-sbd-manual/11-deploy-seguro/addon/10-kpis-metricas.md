---
id: kpis-metricas-deploy
title: KPIs and Metrics - Secure Deployment
sidebar_position: 10
description: Technical and operational indicators for the assessment of the effectiveness of the security controls in the deployment process and release management, with thresholds by risk level and mapping to the cross-cutting SbD-ToE governance dimensions.
tags: [kpi, metricas, DPL, deploy, release, break-glass, rollback, L1, L2, L3]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/addon/10-kpis-metricas.md
  source_sha256: 2225265ff9742da1ae66886608d2e6c293c189e79cab028945f004c92e8640f9
  source_commit: a2de38796b67661f6be927d90b10c956dfcd1227
  target_sha256: 2340baa09591d588a7c824bc498c5986916145b0b3a1ee2bc7ea25ac82e4a639
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, avaliacao, discipline, framework_source_corpus, mapping, risk_level, sbdtoe_sbd, traceability, transversal, verificacao_check, verification_taxonomy]
  glossary_sha256: a00b61601ac11879ad123e4a3aee04ca45a4d52d8241643e107b922c5d0f9559
  translated_at: 2026-12-08T12:47:37Z
  stamped_at: 2026-12-08T12:47:37Z
  reviewed_by: null
---

<!--template: sbdtoe-addon -->

# KPIs and Metrics - Secure Deployment

## Scope and purpose {#âmbito-e-propósito}

The indicators of this domain assess the security of the deployment process and of release management: the coverage of pre-deployment validations, the control and traceability of emergency deployments (break-glass), the quality of deployment evidence artefacts, and the effective separation of configuration between environments.

Deployment is the moment at which the implemented controls become effective or fail. The DPL indicators measure the discipline of the process: a deployment without a validated security checklist has no evidence that security was verified, and that gap is auditable even when the deployment itself is not insecure.

The DPL indicators feed the cross-cutting dimensions **T-01 (Control coverage)**, **T-02 (Exception health)**, in the case of DPL-K04 **T-03 (Resolution Speed)** and, through DPL-K01 and DPL-K06, **T-06** ([governance indicators](/sbd-toe/sbd-manual/governanca-contratacao/kpis-governanca)).

---

## Denominator and portfolio foundation {#denominador-e-fundação-de-portfólio}

The indicators of this domain use as their denominator **F-02 - applications with a formal risk classification** (Ch. 01, CLA-K01). The percentages are interpretable only in relation to the set of applications classified at the relevant risk level - not in relation to the total portfolio or to ad-hoc subsets.

See `kpis-governanca.md` - section "Portfolio foundation" - for the SbD-ToE adoptability funnel and the relation between denominators.

---

## Conventions {#convenções}

| Symbol | Meaning |
|---------|-------------|
| ✔ | Mandatory threshold for this level |
| - | Not applicable or not mandatory at this level |
| ↓ | Inverse indicator - a lower value indicates better performance |

Thresholds are cumulative: L3 includes all the obligations of L1 and L2.

**Indicator types:**

| Code | Meaning |
|--------|-------------|
| Q% | Quantitative, percentage |
| Q# | Quantitative, count |
| Qt | Quantitative, temporal (hours/days) |

---

## Indicator catalogue {#catálogo-de-indicadores}

| ID | Indicator | Type | L1 | L2 | L3 | Dim. T | Period |
|----|-----------|:----:|:--:|:--:|:--:|:------:|---------|
| DPL-K01 | % of production deployments with a validated and recorded pre-deployment security checklist | Q% | ≥ 70% | ≥ 95% | 100% | T-01 | Per release |
| DPL-K02 | % of emergency deployments (break-glass) with prior approval and formalisation recorded in less than 24h | Q% | 100% | 100% | 100% | T-02 | Per event |
| DPL-K03 | % of emergency deployments with notification to the CISO (or equivalent) carried out before or during the deployment | Q% | - | 100% | 100% | T-02 | Per event |
| DPL-K04 | # of production rollbacks for security reasons per quarter | Q# | mandatory record | ≤ 2 | ≤ 1 | T-03 | Quarterly |
| DPL-K05 | % of production environments with verified separation of secrets and configuration from non-production | Q% | - | ≥ 90% | 100% | T-01 | Half-yearly |
| DPL-K06 | % of releases with a traceable deployment evidence artefact (pipeline ID, artefact hash, timestamp) | Q% | ≥ 70% | ≥ 95% | 100% | T-01 | Per release |
| DPL-K07 | % of emergency deployments with a security post-mortem carried out in less than 5 working days | Q% | - | ≥ 80% | 100% | T-02 | Per event |

---

## Complementary definitions {#definições-complementares}

**DPL-K01 - Validated checklist:** a checklist is considered validated when it: (a) was completed by the technical owner of the deployment; (b) includes verification of the pipeline's security gates; (c) is associated with the deployment identifier (pipeline run ID, ticket, change record). Generic checklists with no association to the specific deployment do not satisfy this criterion.

**DPL-K02 - Emergency deployment (break-glass):** any deployment that bypasses one or more mandatory security gates, or that is carried out outside the change management process defined for L2/L3 systems. The emergency approval is obtained before the deployment (Policy 26 §7) and formalised after the fact; it is an exception to the normal process and not a permanent alternative. The 24h deadline for the formalisation is absolute; there is no extension.

**DPL-K03 - Notification to the CISO:** at L2 and L3, the notification is made before or during the deployment (`addon/09`). At L1 it is recommended, and for that reason the indicator has no target at that level. The notification channel (email, Slack, ticket) is free; the evidence of notification is mandatory.

**DPL-K04 - Rollback for security reasons:** includes rollbacks initiated by: discovery of a vulnerability in production, failure of a security control after deployment, insecure configuration detected after deployment, or instruction from the CISO/AppSec. Rollbacks for other reasons (performance, functional bugs) do not enter this indicator.

**DPL-K05 - Configuration separation:** the separation is considered verified when: (a) production secrets are not accessible in non-production environments; (b) production-specific environment variables do not exist in staging/dev; (c) the verification was carried out by technical audit (configuration scan or IaC review) with recorded evidence.

**DPL-K07 - Security post-mortem:** must include: the timeline of the event, the root cause, the security impact (actual and potential), corrective actions with an owner and a deadline, and a review of the process that allowed the emergency deployment. Post-mortems without a security root cause analysis do not satisfy this criterion.

---

## Collection and instrumentation {#recolha-e-instrumentação}

| Indicator | Primary source | Example tools | Automation |
|-----------|---------------|--------------------------|-----------|
| DPL-K01 | Change management system + pipeline logs | Jira, ServiceNow + pipeline (GitHub Actions, GitLab) | Partial |
| DPL-K02 | Emergency deployment register + approval system | Change record + exception register | No |
| DPL-K03 | Notification log + communication record | Email/Slack with timestamp + GRC register | No |
| DPL-K04 | Change management system + incident tracking | Jira, PagerDuty, ServiceNow | Partial |
| DPL-K05 | Configuration audit + IaC review | Environment variable audit + IaC scan | Partial |
| DPL-K06 | Pipeline logs + release register | CI/CD platform (run ID, artefact hash, timestamp) | Yes |
| DPL-K07 | Post-mortem repository | Confluence, GitHub (post-mortem templates) | No |

---

## Cross-references {#referências-cruzadas}

| Document | Relation |
|-----------|---------|
| `addon/00-catalogo-requisitos.md` | Requirements DPL-001..011 that underpin the indicators |
| `addon/09-excecoes-deploy.md` | Break-glass process: prior approval and formalisation after the fact (DPL-K02/K03/K07) |
| `addon/04-validacoes-pre-deploy.md` | Pre-deployment security checklist (DPL-K01) |
| Ch. 14 `kpis-governanca.md` | Cross-cutting dimensions T-01, T-02, T-03 and T-06 |
