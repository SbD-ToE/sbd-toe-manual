---
id: kpis-metricas-iac
title: KPIs and Metrics - IaC and Infrastructure
sidebar_position: 12
description: Technical and operational indicators for assessing the effectiveness of security controls in Infrastructure as Code, with thresholds by risk level and mapping to the cross-cutting SbD-ToE governance dimensions.
tags: [kpi, metricas, IAC, infraestrutura, policy-as-code, drift, opa, sentinel, L1, L2, L3]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/08-iac-infraestrutura/addon/12-kpis-metricas.md
  source_sha256: 8f75a882df78f3e7c251c586718cde6bfd501768f09e0bf31379ee52c0202a5f
  source_commit: 171167c28dc2ffd12b4ddeb24a7e389c440c64c1
  target_sha256: b8df65e44a1613754fa0339c6b91ca81a2cbd4bfa9d9ed2f68544cff3bd1bde5
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, framework_source_corpus, gap_family, mapping, practitioner_manual, requirement_runtime, risk_level, sbdtoe_sbd, transversal, validation_evaluation]
  glossary_sha256: 43ccb4b706a57d6c7fac86dbbb51484620e78b7fe3c4970b42d3b0d389cef16c
  translated_at: 2026-12-08T12:46:42Z
  stamped_at: 2026-12-08T12:46:42Z
  reviewed_by: null
---

<!--template: sbdtoe-addon -->

# KPIs and Metrics - IaC and Infrastructure

## Scope and purpose {#âmbito-e-propósito}

The indicators of this domain assess the security of infrastructure defined as code: the coverage of policy-as-code, the detection and resolution of configuration drift, the absence of secrets in IaC repositories, and the proportion of infrastructure managed declaratively vs provisioned manually.

IaC inverts the classic problem of infrastructure security: instead of auditing the states of systems in production, the code that defines them is audited. This shift to the left only has value if policy enforcement is effective and drift is detected and resolved quickly. Residual manual infrastructure in critical systems is a control gap, not an operational exception.

The IAC indicators feed the cross-cutting dimensions T-01 (Control coverage) and T-02 (Exception health).

---

## Denominator and portfolio foundation {#denominador-e-fundação-de-portfólio}

The indicators of this domain use as their denominator F-02 - applications with a formal risk classification (Ch. 01, CLA-K01). The percentages are interpretable only in relation to the set of applications classified at the relevant risk level - not in relation to the total portfolio or to ad-hoc subsets.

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
| Qt | Quantitative, temporal (days) |

---

## Indicator catalogue {#catálogo-de-indicadores}

| ID | Indicator | Type | L1 | L2 | L3 | Dim. T | Period |
|----|-----------|:----:|:--:|:--:|:--:|:------:|---------|
| IAC-K01 | % of IaC modules/stacks with policy validation active and in blocking mode in the pipeline (scanner rules; at L3, the organisation's own policies) | Q% | 100% | 100% | 100% | T-01 | Monthly |
| IAC-K02 | # of infrastructure resources with drift detected and unresolved for more than 7 days | Q# ↓ | ≤ 10 | ≤ 3 | = 0 | T-01 | Weekly |
| IAC-K03 | % of production infrastructure of L2/L3 systems provisioned manually (not managed by IaC) | Q% ↓ | - | ≤ 10% (adoption target, the Manual's choice) | = 0% (adoption target, the Manual's choice) | T-01 | Quarterly |
| IAC-K04 | % of active policy exceptions in IaC with a formal record, approver and expiry date | Q% | 100% | 100% | 100% | T-02 | Monthly |
| IAC-K05 | # of secrets detected in IaC repositories and not removed and rotated within 24h | Q# ↓ | = 0 | = 0 | = 0 | T-01 | Continuous |
| IAC-K06 | % of reusable IaC modules (internal or from a private registry) without an active security review | Q% ↓ | - | ≤ 15% | = 0% | T-01 | Half-yearly |
| IAC-K07 | % of IaC pipelines with a mandatory plan + review before apply in production | Q% | 100% | 100% | 100% | T-01 | Monthly |

---

## Complementary definitions {#definições-complementares}

**100 % targets and adoption targets:** IAC-K01, IAC-K04 and IAC-K07 measure requirements that are mandatory at all levels (`IAC-003`; Policy 05; `IAC-007`), and the target is therefore 100 %: a value below it is a deviation to be handled as an exception. IAC-K03 measures the adoption of IaC in production infrastructure, which the catalogue does not set as a requirement; its values are adoption targets.

**IAC-K01 - Policy validation in blocking mode:** only modules where a policy failure (OPA/Rego, Sentinel, Checkov, tfsec, kube-linter, cfn-guard) blocks the pipeline count. Runs in `plan-only` mode without blocking do not satisfy this criterion.

**IAC-K02 - Drift:** a deviation between the state declared in the IaC code and the effective state of the resource in the cloud/on-premise. Drift detection tools: `terraform plan` with analysed output, AWS Config, Azure Policy, Driftctl. The 7-day deadline counts from the first record of detected drift.

**IAC-K03 - Manual infrastructure:** includes resources created through the web console, CLI without IaC, or imperative scripts without a declarative equivalent. Emergency resources created manually with an associated ticket and a migration plan to IaC have a 30-day deadline before entering this count.

**IAC-K04 - Policy exception:** an exception is considered formal if it includes: the ID of the excepted policy, a technical justification, an owner, an approver with authority proportional to the risk level, and an expiry date. Comments in the code without external approval do not satisfy this criterion.

**IAC-K05 - Secret in IaC:** includes any value that satisfies the detection rules of secret scanners applied to infrastructure repositories (Terraform, Helm, Ansible, CloudFormation). "Removed and rotated" requires: removal from the git history (rebase or filter-repo) AND rotation of the credential in the target system.

**IAC-K06 - Module with an active review:** a module is considered to have an active review if it has been subject to security analysis in the last 12 months or since the last major version, with documented evidence.

---

## Collection and instrumentation {#recolha-e-instrumentação}

| Indicator | Primary source | Reference tools | Automation |
|-----------|---------------|--------------------------|-----------|
| IAC-K01 | Pipeline configuration + policy results | Checkov, tfsec, OPA/Rego, Sentinel | Yes |
| IAC-K02 | Drift detection tool | Driftctl, `terraform plan`, AWS Config | Yes |
| IAC-K03 | Inventory of cloud resources vs IaC repository | Cloud asset inventory + IaC state | Partial |
| IAC-K04 | `exceptions/` directory + approval system | File review + GRC record | Partial |
| IAC-K05 | Pre-commit hooks + CI scanner in IaC repositories | GitLeaks, TruffleHog (IaC config) | Yes |
| IAC-K06 | Register of internal modules + review history | Wiki/Confluence + git log | No |
| IAC-K07 | Pipeline configuration (workflow YAML) | IaC pipeline audit | Partial |

---

## Cross-references {#referências-cruzadas}

| Document | Relation |
|-----------|---------|
| `addon/08-matriz-requisitos-iac.md` | Requirements IAC-001..013 that underpin the indicators |
| `addon/09-gestao-excecoes.md` | IaC policy exception process (IAC-K04) |
| `addon/06-controle-enforcement.md` | Enforcement mechanisms that feed IAC-K01/K07 |
| Ch. 14 `kpis-governanca.md` | Cross-cutting dimensions T-01, T-02 |
