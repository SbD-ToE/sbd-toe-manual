---
id: politicas-gates-pipeline
title: Policies and Gates by Application Level
sidebar_position: 6
description: Definition of automated policies in the pipeline with security gates that vary according to the risk level of the application.
tags: [cicd, gates, políticas, risco, segurança, validações]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/07-cicd-seguro/addon/06-politicas-gates-pipeline.md
  source_sha256: 3540320d7108a041e8ba0ae7bf3f2d2f9e90cf6744f118277be23ea50647f642
  source_commit: 7e2b1ec9109dd2e63c0d02942af5d107d73504b1
  target_sha256: 92f6cb80c06069ba55329f3fcc721a63600a61f417548e9eda727d76aef7dee5
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, provenance, risk_level, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 75429002251f7e051589f83b2f184b39c69e6564fd5732033e10448f2a9d644d
  translated_at: 2026-12-08T12:46:22Z
  stamped_at: 2026-12-08T12:46:22Z
  reviewed_by: null
---


# Policies and gates by application level

Not all applications require the same level of security, but all must comply with clear policies, proportional to their risk. This practice defines the automated application of policies, gates and controls by application level, ensuring that:

- Criticality dictates the rigour of the control mechanisms;
- Bypass is only possible upon formal and auditable justification.

> Without a clear policy, pipelines become inconsistent and permissive.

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
| **L2** | Validated findings; minimum coverage; secrets checked; full and signed SBOM; DAST in staging | High/Critical findings (SAST, SCA, images, DAST in staging) prevent promotion |
| **L3** | Complete gates: SAST, DAST, IaC, SBOM, provenance        | Medium+ findings from SAST, SCA and images block (Policy 17 §4.1); advances only with formal security approval (under appetite AP3, that of the promotion criteria; [«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)) |

---

## 📝 Practical examples {#-exemplos-práticos}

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