---
id: kpis-arquitetura-visao-geral
title: KPI Architecture - Overview
sidebar_position: 91
description: Reference diagrams of the SbD-ToE measurement architecture - layer cascade, chapter-dimension mapping, and adoptability funnel.
tags: [kpi, arquitectura, dashboard, metricas, governacao]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/14-governanca-contratacao/kpis-arquitetura-visao-geral.md
  source_sha256: 09f3cacf09f2487da0fc87f7e4460cffca5ef74152bde1d5f2c384d20c57a5e1
  source_commit: 3ca2f17766a01f5bfa45052c0e7b615047f82375
  target_sha256: 76a8f9fc3f2d0606be0c200122172070e5f3bed839ded4643adb88b95012ef9c
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, mapping, maturity, mcp_reading_programa, programme_line, sbdtoe_sbd, transversal]
  glossary_sha256: 9deb1ab5ce73d6a4aed8a7f71eeef2a390681ed93fb9c656dff836b7d1bde6eb
  translated_at: 2026-12-07T21:09:52Z
  stamped_at: 2026-12-07T21:09:52Z
  reviewed_by: null
---

<!--template: sbdtoe-addon -->

# KPI Architecture - Overview

For definitions, thresholds and the full catalogue of indicators, see [`kpis-governanca`](./kpis-governanca).

---

## D1 - Layer cascade {#d1---cascata-de-camadas}

```mermaid
flowchart LR
    F["Foundation\nF-01 · F-02 · F-03 · F-04\ncommon denominator"]
    D["Domain\n14 chapters\nCLA-K → GOV-K"]
    T["Cross-cutting\n6 dimensions\nT-01 → T-06"]
    E["Executive\ndashboard"]

    F -->|"F-02 =\ndenominator"| D
    D -->|"feed"| T
    T -->|"summarise"| E
```

---

## D2 - Mapping chapter → cross-cutting dimension {#d2---mapeamento-capítulo--dimensão-transversal}

| Chapter | T-01 Coverage | T-02 Exceptions | T-03 Speed | T-04 Ownership | T-05 Chain | T-06 Maturity |
|----------|:--------------:|:--------------:|:---------------:|:--------------:|:-----------:|:---------------:|
| Ch.01 · CLA-K | ✔ | - | - | - | - | ✔ |
| Ch.02 · RQS-K | ✔ | - | - | - | - | ✔ |
| Ch.03 · THR-K | ✔ | - | - | - | - | ✔ |
| Ch.04 · ARC-K | ✔ | - | - | ✔ | - | ✔ |
| Ch.05 · DEP-K | ✔ | - | ✔ | - | ✔ | - |
| Ch.06 · DEV-K | ✔ | ✔ | ✔ | - | - | - |
| Ch.07 · CIC-K | ✔ | ✔ | ✔ | - | - | - |
| Ch.08 · IAC-K | ✔ | ✔ | - | - | - | - |
| Ch.09 · CNT-K | ✔ | - | ✔ | - | ✔ | - |
| Ch.10 · TST-K | ✔ | - | ✔ | - | - | - |
| Ch.11 · DPL-K | ✔ | ✔ | - | - | - | - |
| Ch.12 · OPS-K | - | - | ✔ | - | - | - |
| Ch.13 · TRN-K | - | - | - | ✔ | - | - |
| Ch.14 · GOV-K | - | ✔ | - | ✔ | ✔ | - |
| **Contributors** | **12** | **5** | **7** | **3** | **3** | **4** |

**Reading:** T-01 (Coverage) is the most cross-cutting dimension - present in 12 of the 14 chapters. T-04 (Ownership) and T-05 (Supply chain) have concentrated coverage, which is expected: only the chapters with direct responsibility for supply chain and ownership contribute.

---

## D3 - Adoptability funnel {#d3---funil-de-adoptabilidade}

```mermaid
flowchart TB
    F1["F-01\nTotal applications\nin the portfolio"]
    F2["F-02\nClassified applications\nL1 / L2 / L3"]
    F3["F-03\nMapped requirements\n(Ch.02 → Ch.12)"]
    F4["F-04\nControls validated\nby evidence"]

    F1 -->|"CLA-K01 = 100%"| F2
    F2 -->|"RQS-K01"| F3
    F3 -->|"Domain KPIs\n≥ threshold"| F4
```

| Observed gap | Diagnosis | Priority action |
|---------------|-------------|-------------------|
| F-01 unknown | Incomplete inventory - the entire measurement programme is invalid | Complete the inventory before any other metric |
| F-02 ≪ F-01 | Classification lagging behind | Activate CLA-K01; without classification there is no valid denominator |
| F-03 ≪ F-02 | Requirements not mapped - controls without a formal basis | Activate RQS-K01 |
| F-04 ≪ F-03 | Controls declared but not validated | Activate the evidence process |
| F-04 ≈ F-03 | Mature programme | Focus on T-03, T-02 and T-06 |
