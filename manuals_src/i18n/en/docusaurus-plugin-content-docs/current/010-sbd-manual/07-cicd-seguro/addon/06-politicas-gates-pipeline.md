---
id: politicas-gates-pipeline
title: Policies and Gates by Application Level
sidebar_position: 6
description: Definition of automated policies in the pipeline with security gates that vary according to the risk level of the application.
tags: [cicd, gates, políticas, risco, segurança, validações]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/07-cicd-seguro/addon/06-politicas-gates-pipeline.md
  source_sha256: 9cf0c0c3b8700bba9cf6506a83871efb3e5fe1e020a8195b0e3329171736b901
  source_commit: 16831f2c52c544ae8cdfcb2f95fa54bd315e280d
  target_sha256: 12e19cdae416886896401c5d273c42ce4d8dcbe150e1ef1742172ecb90dd658f
  engine: claude-fable-5-2
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, provenance, risk_level, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 75429002251f7e051589f83b2f184b39c69e6564fd5732033e10448f2a9d644d
  translated_at: 2026-11-30T16:05:21Z
  stamped_at: 2026-11-30T16:05:21Z
  reviewed_by: null
---


# Policies and gates by application level

Not all applications require the same level of security, but **all must comply with clear policies**, proportional to their risk. This practice defines the automated application of **policies, gates and controls by application level**, ensuring that:

- Criticality dictates the rigour of the control mechanisms;
- Bypass is only possible upon formal and auditable justification.

> The absence of a clear policy inevitably leads to inconsistent and permissive pipelines.

---

## 🎯 Objectives {#-objetivos}

- Prevent critical applications from advancing in the pipeline without mandatory validations;
- Ensure that security policies are applied consistently, automatically and auditably;
- Prevent informal bypass of critical stages in CI/CD.

---

## 🛠️ Practices {#️-práticas}

1. **Explicit classification of the application (L1–L3)**  
   - The risk level of the application must be defined (e.g. in a `.risk-level.yml` file, an environment variable, a repository tag);
   - That classification must determine the behaviour of the pipeline.

2. **Conditional application of policies and controls**  
   - L3 applications require signed provenance, formal review of findings, minimum coverage, etc.;
   - Policies must be coded directly into the pipeline (e.g. YAML templates, conditional workflows, policy-as-code).

3. **Automated, blocking security gates**  
   - Automated checks must prevent the pipeline from advancing if controls are not met;
   - SAST, SCA and SBOM per build are mandatory at all levels; at L2 and L3, so are the remaining ones (e.g. coverage, analysis of findings).

4. **Formal management of exceptions and bypass**  
   - Exceptions must be recorded, justified and formally approved (e.g. via `change request`);
   - Advancing with critical applications without explicit security validation is not permitted.

5. **Periodic review and update of policies**  
   - Policies must be maintained in versioned and auditable templates;
   - There must be a mechanism to verify the version of the policy applied (e.g. `policy-version.yml`).

---

## ⚖️ Proportional application by risk level {#️-aplicação-proporcional-por-nível-de-risco}

| Level | Policy requirements                                     | Blocking criteria                                   |
|-------|-------------------------------------------------------------|----------------------------------------------------------|
| **L1** | Basic rules: clean build, SAST and SCA, basic SBOM per build, image scanning where containers exist | High/Critical findings from SAST and SCA block; image scanning blocks Critical |
| **L2** | Validated findings; minimum coverage; secrets checked; full and signed SBOM | High-severity findings prevent promotion             |
| **L3** | Complete gates: SAST, DAST, IaC, SBOM, provenance        | Advances only with formal security approval              |

---

## 📌 Practical examples {#-exemplos-práticos}

- **GitHub Actions**  
  - Conditional workflows with `.risk-level.yml`;  
  - `required status checks` for specific gates (SAST passed, coverage OK).

- **GitLab CI**  
  - `rules:` with variables such as `APP_CRITICALITY=L3`;  
  - `when: manual` stages with security approval for L3.

- **Azure DevOps**  
  - `Environments` with `approval gates` and `branch protection`;  
  - YAML + branch policies for conditional enforcement.

- **Jenkins**  
  - Use of `when { expression { isCritical() } }` to activate enhanced stages;  
  - Integration with policy-as-code tools (e.g. Open Policy Agent - OPA).

---

## 📉 Mitigated risks {#-riscos-mitigados}

- Deploys of critical applications without mandatory validation (OSC&R: CI0006, CI0014);
- Divergence between organisational policy and what the pipeline applies;
- Informal or accidental bypass of security stages (OSC&R: CI0002).

---