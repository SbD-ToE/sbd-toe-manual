---
id: policy-kpis-governacao
title: Security Governance KPIs Policy
description: Organisational policy that defines the requirements for the definition, collection, analysis and reporting of security governance KPIs, including metric categories, reporting cadence, responsibilities, intervention thresholds and integration with maturity frameworks (SAMM, SSDF), proportionate to the criticality level (L1, L2, L3).
tags: [policy, KPIs, governação, métricas, maturidade, SAMM, SSDF, reporting, dashboard, cap14, L1, L2, L3, governance, CISO, GRC]
grupo: governacao
sidebar_position: 35
translation:
  source_locale: pt
  source_path: 020-assets/policies/35_policy-kpis-governacao.md
  source_sha256: d8a637b051fa1798d6acbc9d920cda568790dd18d8b270b12c0d44a2a842c654
  source_commit: e3f4c09a936478942dae5016870d3b556dbde0b4
  target_sha256: b5654d627f19529fa1d0a5193420ef9583e1dd58cc1188c9e5426ef575848c2c
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, capacitacao, chapter_role, cycle_iteration, framework_source_corpus, maturity, mcp_reading_programa, practitioner_manual, programme_line, risk_level, role_procurement, role_tech_lead, sbdtoe_sbd, traceability, trilho_formativo]
  glossary_sha256: 75c650afccea81b71e450f1c75f4a1a0e8433296312965a1709f50e750ba6b25
  translated_at: 2026-12-08T12:49:13Z
  stamped_at: 2026-12-08T12:49:13Z
  reviewed_by: null
---

# Security Governance KPIs Policy

## 1. Objective {#1-objetivo}

This policy defines the requirements for the **definition, collection, analysis and reporting of key performance indicators (KPIs) of the organisation's security governance programme**.

Without metrics, it is not possible to know whether a security programme works, whether it is improving or whether resources are applied to the right problems. Security governance KPIs turn technical activity into evidence of performance, which allows executive management to take well-founded strategic decisions, to identify systemic deviations before they become incidents, and to demonstrate maturity to regulators and auditors. Poorly defined metrics, or metrics collected without rigour, create unfounded confidence and divert attention from the real risks.

The objective of this policy is to ensure that:

- The security programme has a defined set of KPIs, with established sources, owners and collection cadence
- The KPIs cover the relevant governance dimensions: compliance, operations, incidents, suppliers and maturity
- Reporting is carried out with a cadence proportionate to the risk level and distributed to the correct recipients
- Deviations in critical KPIs give rise to corrective actions with an owner and a deadline
- The maturity level of the programme is assessed periodically with reference to recognised frameworks

---

## 2. Scope and applicability {#2-âmbito-e-obrigatoriedade}

| Level | Applicability |
|---|---|
| L1 | Basic; minimum compliance KPIs; annual reporting to management |
| L2 | Mandatory; defined set of KPIs; dashboard recommended; half-yearly reporting |
| L3 | Mandatory; complete KPIs; dashboard configured; automatic alerts; quarterly reporting to executive management |

---

## 3. KPI categories {#3-categorias-de-kpis}

Security governance KPIs must cover the following categories. Targets that do not refer to a chapter KPI or to another policy are the Manual's choice.

### 3.1 Compliance and traceability {#31-conformidade-e-rastreabilidade}

| KPI | Description | Target |
|---|---|---|
| % of applications with an up-to-date compliance repository | Applications with a valid repository (last review within the period) | > 90% |
| % of L3 applications with a designated Security Champion | Applications with a formal Security Champion and completed training (`TRN-008`); at L2, an adoption target | 100% at L3 |
| % of SbD-ToE chapters with verified compliance per application | Average coverage of the applicable chapters | > 80% |
| % of active exceptions within the TTL | Non-expired exceptions as a proportion of the active total | > 95% |
| % of exceptions resolved within the deadline | Exceptions with remediation completed within the approved deadline | > 70% |

### 3.2 Remediation quality and speed {#32-qualidade-e-velocidade-de-remediação}

| KPI | Description | Target |
|---|---|---|
| MTTR by severity | Average time between identification and remediation of findings | In line with Policy 19 §4.3 (Critical 30 / 7 / 3 days; High 90 / 30 / 15 days at L1 / L2 / L3) |
| Finding recurrence rate | % of findings of the same type that reappear within 90 days | &lt; 10% |
| % of Critical/High findings remediated within the SLA | Compliance with the SLAs defined in the testing policy | > 90% |
| Rate of active exceptions vs. total findings | Indicator of accumulation of accepted risk | Downward trend |

### 3.3 Operations and incident response {#33-operações-e-resposta-a-incidentes}

| KPI | Description | Target |
|---|---|---|
| % of P1/P2 alerts responded to within the SLA | Compliance with the SLAs of the alert management policy | > 95% |
| True positive rate (P1/P2 alerts) | % of P1/P2 alerts that correspond to real incidents | > 70% (the Manual's choice), as in Policy 31 §6.1 |
| False positive rate (all alerts) | % of alerts that are noise, out of all alerts | In line with the `OPS-K05` KPI by level (≤ 50% at L1, ≤ 30% at L2, ≤ 15% at L3) |
| Number of security incidents per period | Trend of occurrences | Downward or stable trend |
| Mean time to detect (MTTD) | Time between the start of the incident and its detection | ≤ 24 h (L1), ≤ 4 h (L2), ≤ 30 min (L3) (`OPS-K03`) |
| Mean time to respond to incidents (MTTR, OPS-K04) | Time between the alert and the start of the mitigation action | ≤ 8 h (L1), ≤ 4 h (L2), ≤ 1 h (L3) |
| % of incidents with a post-mortem held within the deadline | Post-mortems completed ≤ 5 working days after resolution | 100% for P1; > 80% for P2 |

### 3.4 Pipeline and development {#34-pipeline-e-desenvolvimento}

| KPI | Description | Target |
|---|---|---|
| % of pipelines with active security gates | Proportion of pipelines with SAST, SCA and secrets scanning | > 95% at L2/L3 |
| Pipeline blocking rate due to security | % of executions blocked by a security gate | Internal reference; downward trend desirable |
| % of artefacts with a generated and signed SBOM | SBOM generation coverage | 100% at L3 |
| % of secrets in a vault vs. hardcoded secrets detected | Proportion of secrets managed correctly | Hardcoded = 0 |

### 3.5 Suppliers and third parties {#35-fornecedores-e-terceiros}

| KPI | Description | Target |
|---|---|---|
| % of active suppliers with up-to-date due diligence | Suppliers within the reassessment cycle | 100% |
| % of contracts with compliant security clauses | Contracts that include the mandatory minimum clauses | 100% at L2/L3 |
| % of contractors with technical onboarding completed | Active contractors with a validated training track and quiz | 100% |
| Supplier incident notification SLA | Rate of compliance with the contractual notification deadline | > 90% |

### 3.6 Training and upskilling {#36-formação-e-capacitação}

| KPI | Description | Target |
|---|---|---|
| Mandatory training completion rate | % of staff with a completed training track | > 90% |
| Training quiz pass rate | % of participants with a score ≥ 80% | > 85% |
| % of Security Champions with up-to-date training | Champions with valid, non-expired training | 100% |

---

## 4. Data sources and collection {#4-fontes-de-dados-e-recolha}

| Category | Primary sources | Responsible for collection |
|---|---|---|
| Compliance and traceability | Compliance repositories; GRC tool; owner records | GRC / AppSec |
| Remediation | DefectDojo or a centralised findings platform; tickets | AppSec / DevOps |
| Operations and incidents | SIEM; on-call platform (for example, PagerDuty or OpsGenie); IRP records | SOC / GRC |
| Pipeline and development | CI/CD platform; pipeline records; signed artefacts | DevOps / AppSec |
| Suppliers | Contract records; due diligence results; onboarding | GRC / Procurement |
| Training | LMS; completion records; quiz scores | GRC / HR |

---

## 5. Collection and reporting cadence {#5-cadência-de-recolha-e-reporte}

| Activity | L1 | L2 | L3 |
|---|---|---|---|
| Automatic collection of metrics | Not applicable | Recommended (monthly) | Mandatory (continuous + consolidated monthly) |
| Dashboard updated | Not applicable | Recommended (monthly) | Continuous |
| Report for Tech Lead / AppSec | Not applicable | Monthly | Monthly |
| Report for CISO / Executive Management | Annual | Half-yearly | Quarterly |
| Report for Audit | Annual | Annual | Half-yearly (or on request) |

---

## 6. Intervention thresholds {#6-thresholds-de-intervenção}

Certain deviations in the KPIs must trigger immediate corrective actions, regardless of the regular reporting cycle:

| Condition | Action |
|---|---|
| % of P1 alerts responded to within the SLA &lt; 80% | Immediate review of the on-call and escalation process |
| Finding recurrence rate > 25% | Review of the remediation process and of the development guidelines |
| % of expired exceptions without reassessment > 10% | Audit of exceptions; escalation to decision-makers |
| Active contractor without completed onboarding | Access blocked until onboarding is completed |
| Active supplier with expired due diligence at L3 | Immediate review; suspension of new access until reassessment |
| MTTD of a P1 incident > 24 hours | Review of detection rules and monitoring coverage |

---

## 7. Maturity assessment {#7-avaliação-de-maturidade}

In addition to the operational KPIs, the organisation must periodically assess the maturity level of the security programme with reference to recognised frameworks. The assessment is mandatory for an organisation that has L3 applications and recommended for the others, at the cadence in the table:

| Framework | Dimensions assessed | Cadence |
|---|---|---|
| OWASP SAMM | Governance, Design, Implementation, Verification, Operations | Annual |
| NIST SSDF | Prepare, Protect, Produce, Respond | Annual |
| BSIMM (optional) | Benchmark against industry | Every 2 years |

The result of the maturity assessment must:

- Be documented and compared with the previous assessment (evolution)
- Identify the dimensions with the largest gap against the organisation's maturity target
- Give rise to an improvement plan with priorities, owners and deadlines
- Be presented to executive management as part of the annual security report

:::note
The maturity assessment and the operational KPIs are complementary perspectives. The KPIs measure current performance; the maturity assessment measures the installed capability to sustain that performance over time.
:::

---

## 8. Report format and distribution {#8-formato-e-distribuição-de-relatórios}

| Report type | Recipients | Minimum content |
|---|---|---|
| Monthly operational report | AppSec, Tech Leads, DevOps | Status of operational KPIs; deviations; actions in progress |
| Quarterly / half-yearly report | CISO, Executive Management | Aggregated view of the portfolio; trends; strategic KPIs; action plan |
| Report for audit | Internal / external auditors | Compliance status per chapter; evidence; active exceptions; history |
| Continuous dashboard | AppSec, GRC, CISO | Real-time status of critical operational KPIs; active alerts |

---

## 9. Responsibilities {#9-responsabilidades}

| Role | Responsibility |
|---|---|
| GRC / Compliance | Define and maintain the set of KPIs; coordinate data collection; produce reports; manage threshold alerts |
| AppSec Engineer | Provide data on findings, pipelines and technical compliance; validate the quality of the metrics; support the maturity assessment |
| DevOps / SRE | Provide data on pipelines, alerts and operations; configure collection automation |
| Security Champion | Provide the application's compliance data; update the compliance repository |
| CISO / Executive Management | Analyse reports; approve KPI targets; take data-driven strategic decisions; ensure resources for corrective actions |

---

## 10. Review and audit of this policy {#10-revisão-e-auditoria-desta-política}

This policy must be reviewed annually or after any of the following events:

- A significant change to the security programme that makes the current KPIs inadequate
- A maturity assessment result that identifies gaps in the defined KPIs
- A regulatory change that imposes new measurement or reporting requirements

---

## 11. Normative and technical references {#11-referências-normativas-e-técnicas}

| Reference | Relevance |
|---|---|
| SbD-ToE Ch. 14 - Governance and Contracting | US-05: governance KPIs; US-11: consolidation of KPIs and maturity |
| Organisational Traceability Policy (`34_policy-rastreabilidade-organizacional.md`) | Data source for compliance KPIs |
| Alert Management Policy (`31_policy-gestao-alertas.md`) | Alert quality KPIs and SLAs |
| IRP Policy (`32_policy-irp.md`) | Incident response KPIs (MTTD, MTTR) |
| OWASP SAMM v2 | Software Assurance Maturity Model - maturity framework |
| NIST SSDF (SP 800-218) | Secure Software Development Framework - practices and maturity |
| BSIMM | Building Security In Maturity Model - industry benchmark |
| ISO/IEC 27001:2022 - A.5.31–A.5.36 | Compliance; security reviews and audits |
| DORA - Art. 6, 17 | ICT risk management and reporting requirements |
| NIS2 - Art. 21 | Security measures and governance obligations |
