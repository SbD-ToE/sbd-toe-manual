---
id: kpis-metricas-dependencias
title: KPIs and Metrics - Dependencies, SBOM and SCA
sidebar_position: 10
description: Technical and operational indicators for the assessment of the effectiveness of the controls for dependency management, SBOM generation and software composition analysis, with thresholds per risk level and mapping to the cross-cutting SbD-ToE governance dimensions.
tags: [kpi, metricas, DEP, sbom, sca, dependencias, cve, supply-chain, L1, L2, L3]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/addon/10-kpis-metricas.md
  source_sha256: 3b8a1b8e5ac511975d54479fe3fe7d986c1f7d608fef4e8fc3f09bbda9095a4b
  source_commit: 13d4cd178f2761170783f3feb75619e658a81355
  target_sha256: f6864512b4fa203d924f18eaf160a346143cc27671d90df0ddf423b7a02af3fe
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, framework_source_corpus, mapping, practitioner_manual, requirement_runtime, risk_level, role_procurement, sbdtoe_sbd, snyk_license, traceability, transversal]
  glossary_sha256: 4da6f81db24f3877bff22ae2bb78cf7bea42ca126debab592ef96ddef0a058b4
  translated_at: 2026-12-08T12:45:52Z
  stamped_at: 2026-12-08T12:45:52Z
  reviewed_by: null
---

<!--template: sbdtoe-addon -->

# KPIs and Metrics - Dependencies, SBOM and SCA

## Scope and purpose {#âmbito-e-propósito}

The indicators of this domain assess the **capacity of an organisation to know, control and react to the risk introduced by software dependencies**. Dependency management is a highly quantifiable domain: the SBOM is a structured artefact, CVEs have normalised CVSS scores, and remediation deadlines are traceable with temporal precision.

Having no visibility over dependencies amounts to accepting, without saying so, a risk that is not quantified. These indicators turn that risk into actionable data.

The DEP indicators feed the cross-cutting dimensions **T-01 (Control coverage)**, **T-03 (Resolution speed)** and **T-05 (Supply chain)**.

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
| Qt | Quantitative, temporal (days) |

---

## Indicator catalogue {#catálogo-de-indicadores}

| ID | Indicator | Type | L1 | L2 | L3 | Dim. T | Period |
|----|-----------|:----:|:--:|:--:|:--:|:------:|---------|
| DEP-K01 | % of applications with an SBOM generated automatically and updated at each release | Q% | 100% | 100% | 100% | T-01, T-05 | Per release |
| DEP-K02 | % of critical CVEs (CVSS ≥ 9.0) in direct dependencies mitigated within SLA | Q% | 100% (SLA: 30d) | 100% (SLA: 7d) | 100% (SLA: 3d) | T-03 | Continuous |
| DEP-K03 | % of high CVEs (CVSS 7.0–8.9) in direct dependencies mitigated within SLA | Q% | 100% (SLA: 90d) | 100% (SLA: 30d) | 100% (SLA: 15d) | T-03 | Monthly |
| DEP-K04 | # of direct dependencies without an active maintainer (EOL, abandoned ≥ 24 months) in production | Q# ↓ | ≤ 5 | ≤ 2 | = 0 | T-05 | Quarterly |
| DEP-K05 | % of pipelines with automated SCA integrated with a blocking gate by severity (critical and high; also medium at L3) | Q% | 100% | 100% | 100% | T-01 | Monthly |
| DEP-K06 | % of dependencies with a licence incompatible with organisational policy active in production | Q% ↓ | - | = 0% | = 0% | T-05 | Quarterly |
| DEP-K07 | % of L3 applications with an SBOM delivered to relevant stakeholders (GRC, procurement, customer) | Q% | - | - | ≥ 80% (adoption target, the Manual's choice) | T-05 | Per major release |

Indicators that measure a requirement that is mandatory at the level have a target of 100 %, that is, no deviation without a formal exception: `DEP-K01` (`DEP-001`), `DEP-K02` and `DEP-K03` (`DEP-007`) and `DEP-K05` (`DEP-002`). A lower target would read as a waiver of part of the obligation. Values below 100 % are for recommended practices and are adoption targets.

---

## Complementary definitions {#definições-complementares}

**DEP-K02/K03 - Mitigation SLA:** the SLA counts from the date of publication of the CVE in NVD/OSV, or from the date of detection by the SCA scanner, whichever is later. Valid mitigation includes: update of the dependency, removal of the dependency, or a formal documented exception with compensation (which suspends the counter but does not close the indicator).

**DEP-K04 - Abandoned dependency:** the Manual uses two thresholds, which measure different things. Twelve months without maintenance is a signal to assess when the dependency is approved ([Policy 10](/sbd-toe/assets/policies/policy-dependencias)). For this indicator, a dependency is considered abandoned, with no active maintainer, when the repository has had no relevant commits for ≥ 24 months AND there is no active long-term support version. Dependencies with an active internal fork are excluded from this count if the fork has a documented patch policy.

**DEP-K05 - Blocking gate:** the SCA only counts for this indicator if it blocks the pipeline in the event of a CVE of critical or high severity (and medium at L3) without a formal exception, as `DEP-002` requires. SCA in report-only mode does not satisfy this criterion.

**DEP-K06 - Incompatible licence:** defined by the organisational licensing policy. In the absence of a formal policy, the reference used is incompatibility with strong copyleft licences (GPL v3, AGPL) in the context of proprietary software, or licences without OSI approval in an open-source context.

---

## Collection and instrumentation {#recolha-e-instrumentação}

| Indicator | Primary source | Reference tools | Automation |
|-----------|---------------|--------------------------|-----------|
| DEP-K01 | Build pipeline; release register | Syft, CycloneDX, SPDX tools | Yes |
| DEP-K02/K03 | SCA scanner + NVD/OSV feed | Grype, Trivy, Snyk, Dependabot | Yes |
| DEP-K04 | SCA scanner + repos.github.com / deps.dev | OSS Insight, deps.dev API | Partial |
| DEP-K05 | Pipeline configuration (YAML audit) | Pipeline inspection + SCA results | Partial |
| DEP-K06 | SCA licence scanner | FOSSA, LicenseFinder, Snyk License | Yes |
| DEP-K07 | GRC delivery register / contract | Manual or GRC integration | No |

---

## SLA thresholds per level - summary {#thresholds-de-sla-por-nível---resumo}

| Severity (CVSS) | L1 | L2 | L3 |
|-------------------|:--:|:--:|:--:|
| Critical (≥ 9.0) | 30 days | 7 days | 3 days |
| High (7.0–8.9) | 90 days | 30 days | 15 days |
| Medium (4.0–6.9) | 180 days | 90 days | 45 days |
| Low (&lt; 4.0) | 365 days | 180 days | 90 days |

These thresholds are those of the single ladder in [Policy 19 §4.3](/sbd-toe/assets/policies/policy-estrategia-testes#43-slas-de-triagem-e-resolução), the Manual's choice. NIS2 and DORA require handling and remediation processes without setting a number of days; the most demanding deadline set by the law, supervisors, the sector or contracts prevails.

---

## Cross-references {#referências-cruzadas}

| Document | Relation |
|-----------|---------|
| [`00-catalogo-requisitos.md`](./catalogo-requisitos-dependencias) | Requirements DEP-001..014 that underpin the indicators |
| [`08-rastreabilidade-vulnerabilidades.md`](./rastreabilidade-vulnerabilidades) | CVE → application → resolution traceability model |
| [`09-excecoes-e-aceitacao-risco.md`](./excecoes-e-aceitacao-risco) | CVEs without resolution within SLA require a formal exception |
| Ch. 14 `kpis-governanca.md` | Cross-cutting dimensions T-01, T-03, T-05 |
