---
id: matriz-controlos-por-risco
title: Minimum Controls Matrix by Risk Level
sidebar_position: 5
tags: [tipo:matriz, risco, controlos, proporcionalidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/01-classificacao-aplicacoes/addon/05-matriz-controlos-por-risco.md
  source_sha256: 49126db34df2311091b849321096db3de3b4d6d52e72441b91a79dceb68994ae
  source_commit: 45fc43c4547c3db5c6e91dfaaa442d3e14a78e89
  target_sha256: 4d9b6a41f534e5a76e2c8d3b89736eda1e869edf869b2a3c76170bfb6fe348cd
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, cycle_iteration, deterministic, evidenciabilidade, instrument, lifecycle_phase, normative_empirical, practitioner_manual, provenance, risk_level, sbdtoe_sbd, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: bcc665699f65753566f7264035b273bc1eed64e9e7a4d0c3b570e364b67d2530
  translated_at: 2026-12-07T09:36:26Z
  stamped_at: 2026-12-07T09:36:26Z
  reviewed_by: null
---

<!--template: sbdtoe-core -->

# Minimum Controls Matrix by Risk Level

This matrix defines the **minimum floor of security controls expected**, by technical domain, according to the **application's risk level (L1–L3)**, as determined in Chapter 01.

The controls listed here are a **mandatory baseline** for each risk level and must be understood as **enforceable minimums**, not as an upper limit of application.

The matrix can be used:
- as an independent technical reference;
- as a basis for release criteria;
- as input for risk acceptance models;
- as an instrument for control, audit or organisational KPIs.

---

## 🧠 Normative framing {#-enquadramento-normativo}

In *Security by Design – Theory of Everything (SbD-ToE)*, the application's risk level determines **the minimum degree of rigour** expected in the application of security controls.

However:

- the **L1–L3** level results from a **simplified projection** of the risk (E/D/I model);
- the **attributes of the risk** (detectability, evidentiability, reproducibility, delegation, real impact) may require **additional reinforcement**;
- the absence of adequate evidence **invalidates the effective application of the control**, even if it is “planned”.

This matrix must therefore be applied **together** with:
- the risk classification model;
- the acceptance criteria;
- the residual risk analysis;
- and the risk lifecycle.

---

## 🛠️ Controls Matrix by Risk Level {#️-matriz-de-controlos-por-nível-de-risco}

| Domain                          | Low Risk (L1)                              | Medium Risk (L2)                                           | High Risk (L3)                                                      |
|----------------------------------|-----------------------------------------------|-------------------------------------------------------------|-------------------------------------------------------------------------|
| Requirements (Ch. 2)              | ASVS N1 (adapted)                            | ASVS N2 + formal criteria                                 | ASVS N2/N3 complete + validation by security                            |
| Threat Modelling (Ch. 3)         | Informal or omitted                           | Regular collaborative sessions                             | Formal with DFDs + STRIDE and recording                                       |
| Secure Architecture (Ch. 4)      | Minimum patterns                               | Technical review + trust zones                        | Formal review + mitigation documentation                               |
| Dependencies (Ch. 5)            | `npm audit` / `dotnet list`                   | SCA with severity policy                              | Automated SCA + SBOM + alerts                                        |
| Development (Ch. 6)         | Linters + basic review                      | Guides + specific PR rules                            | Mandatory review + reinforced secure review practices              |
| CI/CD (Ch. 7)                   | Protected credentials                        | Validation of environments and secrets                           | Provenance, SLSA + integrity controls                            |
| IaC (Ch. 8)                     | Manually reviewed scripts                  | Scanners (e.g. tfsec)                                       | Formal policies + mandatory enforcement in the pipeline                  |
| Containers (Ch. 9)              | Trusted images + updates                     | Hardening + image scanning                              | Signing, formal policy, runtime protection                          |
| Security Testing (Ch. 10)    | Manual checklists                            | Ad hoc SAST + DAST                                        | Fuzzing, regression, continuous DAST                                         |
| Secure Deployment (Ch. 11)          | Checklist + basic reversibility            | Dual approval + version control                       | Formal security validation process                                 |
| Operations (Ch. 12)              | Local logging                                 | Basic alerts + lightweight SIEM                                 | Integration with IRP + real-time detection                                |
| Training (Ch. 13)               | Brief onboarding session                    | Annual training + practical sessions                           | Formal training + periodic assessments                                    |
| Governance (Ch. 14)             | Simple security clauses                | Templates with compliance                                  | Requirements by risk + validation before onboarding                     |

---

## ⚠️ Mandatory control step-up rule {#️-regra-de-reforço-obrigatório-de-controlos}

> ⚠️ **Essential normative note**

Whenever the **attributes of the risk** indicate:
- low detectability;
- low evidentiability;
- non-deterministic behaviour;
- high delegation or automatic execution with real impact  
  (including advanced automation or decision support),

**controls equivalent to the next level up** must be applied,  
**regardless** of the L1–L3 classification initially assigned.

This rule applies to any technology or development practice and **does not depend on the explicit presence of AI**.

Automatic execution with real impact **does not trigger the reinforcement** when the application has declared appetite AP2 or AP3 with the required preparation ([automation annex, «Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-preparacao)): that preparation (independent verification, pre-approved criteria, limited blast radius, continuous observation, *kill-switch*) is the control the reinforcement would ask for. If the preparation fails, the application returns to AP1 and the rule applies. The levels do not change, and the other attributes still trigger the reinforcement.

---

## 🔄 Updating and maintaining the matrix {#-atualização-e-manutenção-da-matriz}

This matrix must be:
- reviewed whenever relevant changes occur in the manual;
- adjusted to the regulatory and organisational context;
- kept consistent with internal security and risk policies.

Its use does not dispense with:
- contextual analysis;
- production of evidence;
- formal recording of the decisions taken.

---

## 📌 Final note {#-nota-final}

This matrix **does not define “the maximum to do”**,  
it defines **the acceptable minimum** for each risk level.

Effective security results from the **conscious, evidentiable and proportional application** of controls -  
not from mere compliance with a table.

---

## 🔗 Useful links {#-ligações-úteis}

- [Chapter 01 – Application Criticality Classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Classification Model by Axes (E/D/I)](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/modelo-classificacao-eixos)
- [Risk Acceptance Criteria](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)
- [Residual Risk Analysis](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/risco-residual)
