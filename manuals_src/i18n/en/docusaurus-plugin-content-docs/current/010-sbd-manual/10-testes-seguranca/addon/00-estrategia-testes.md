---
id: estrategia-testes
title: Continuous Security Validation
description: Strategies and practices for continuously validating application security through automated, manual and offensive testing.
tags: [testes, segurança, validação contínua, SAST, DAST, fuzzing, pentesting, DSOMM, SAMM, SSDF, SLSA]
sidebar_position: 0
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/addon/00-estrategia-testes.md
  source_sha256: 2ca14646582de5ca1617b6ebd2ca4a76d5d121811653be79aa59029a8a81bce2
  source_commit: 90fcfb3d9068dcd36ee0e1b9cb15c9c2baae5136
  target_sha256: 5e15a232dc43186f5d55f32cc2dd8bc083d4da4ce52d62777d317272dd122953
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, cycle_iteration, eu_startups, framework_source_corpus, lifecycle_phase, mapping, maturity, practitioner_manual, risk_level, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: bb7722e249f320ee8220241dd3b597916c5b4cabef7b6dd9e923feadcac6608c
  translated_at: 2026-12-08T12:47:08Z
  stamped_at: 2026-12-08T12:47:08Z
  reviewed_by: null
---


# Security Testing Strategy across the Lifecycle

## Objective {#-objetivo}

To establish an integrated and proportional strategy for applying security testing throughout the software development lifecycle (SDLC), ensuring that:

- The right tests are applied at the right time;
- The depth and frequency of testing are aligned with the application's risk;
- Teams understand the purpose and complementarity of each type of test;
- The strategy can evolve with the organisation's maturity.

An effective strategy avoids both false confidence (many tools without real coverage) and a validation deficit (untested assumptions).

---

## 🔍 What a security testing strategy is {#-o-que-é-uma-estratégia-de-testes-de-segurança}

A security testing strategy defines:

- when to test (e.g. by SDLC phase: coding, build, staging, production);
- what to test (e.g. source code, binaries, APIs, business flows);
- how to test (e.g. static, dynamic, interactive, fuzzing, manual);
- who is responsible for interpreting the results and responding;
- how often (e.g. continuously, per release, by risk);
- the acceptance criteria and minimum thresholds per type of test.

---

## 🧬 SDLC → Testing Mapping {#-mapeamento-sdlc--testes}

| SDLC phase        | Recommended test types                            | Main objective                    |
|---------------------|----------------------------------------------------------|----------------------------------------|
| Planning         | Threat modelling, requirements review                  | Prevention and coverage                  |
| Development     | Linters, SAST, IAST                                     | Early detection in code             |
| Build/CI            | SAST, SCA, regression tests, SBOM generation         | Continuous validation                     |
| Staging/Testing      | DAST, Fuzzing, IAST, manual validation                 | Assessment of real behaviour        |
| Production/Operation   | Monitoring, sample-based validation, pentest       | Post-deploy verification                 |

---

## 🛠️ How to apply in practice {#️-como-aplicar-na-prática}

1. The application's risk is classified (L1–L3) according to Chapter 01.
2. The test types are selected according to the risk level:
   - L1: Linters + SAST + basic manual tests;
   - L2: Addition of DAST, security regression and annual PenTesting; IAST recommended;
   - L3: complete pipeline with fuzzing, IAST, coverage per API type, differential tests and PenTesting;
3. The tests are integrated in the pipeline, with gates, thresholds and traceable artefacts.
4. The testing strategy is documented in the repository or project (e.g. a `SECURITY-TESTS.md` file).
5. The effectiveness of the tests is assessed regularly, based on real findings and incidents.

---

## ✅ Good practices {#-boas-práticas}

- Apply shift-left testing whenever possible (e.g. SAST on the PR);
- Define clear approval criteria (e.g. minimum coverage, 0 critical findings);
- Adopt risk vs test-type matrices for each repository or product;
- Review the strategy periodically with the AppSec team;
- Include the feedback from the tests in the backlog and in continuous improvement processes.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                       | Strategic relevance                         |
|----------------------------------|------------------------------------------------|
| `01-sast.md`                     | Essential part of the start of the strategy        |
| `02-dast.md`                     | Dynamic validation - depends on the context       |
| `06-cobertura-e-priorizacao.md` | Defines the targets and depth of the tests         |
| `07-integracao-pipeline.md`     | Where and how to connect the strategy to CI/CD        |
| Chapter 01 - Application Criticality Classification   | Defines the application's criticality level     |
| Chapter 02 - Requirements        | Defines what must be tested (REQs)           |
| Chapter 06 - Development   | Defines the secure practices to be validated              |
| Chapter 07 - Secure CI/CD      | Defines how the tests integrate into delivery   |
| Chapter 12 - Monitoring and Operations     | Post-deploy observation and runtime validation  |
