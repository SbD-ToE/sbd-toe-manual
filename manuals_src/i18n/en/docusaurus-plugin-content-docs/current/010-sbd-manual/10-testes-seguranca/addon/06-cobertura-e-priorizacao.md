---
id: cobertura-e-priorizacao
title: Security Test Coverage and Prioritisation
description: Strategies for prioritising tests based on risk and ensuring effective coverage of the requirements.
tags: [cobertura, testes, segurança, priorização, risco]
sidebar_position: 7
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/addon/06-cobertura-e-priorizacao.md
  source_sha256: a2e1251cfa8c5924ef772b09e7537ae757b66b456d0e042cfcaa15b7fa87a49f
  source_commit: 4389828ccf146ce79414025464b803f6a3e2212b
  target_sha256: 896cb4d364dbe49a12a105feaebb776ddc2f683034127dac6c29d2bd72fcf505
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, framework_source_corpus, risk_level]
  glossary_sha256: d1b1a81ffcc5a6f5428ae7cdbc9447f5c6daf50d21ce00a3f20252d6d71fbfd6
  translated_at: 2026-12-08T12:47:14Z
  stamped_at: 2026-12-08T12:47:14Z
  reviewed_by: null
---


# Coverage and Prioritisation of Security Testing

## Objective {#-objetivo}

To define which components, functionalities and interfaces must be tested, with what depth and frequency, and with what type of test, based on:

- The application's risk level and criticality;
- Frequency of change and external exposure;
- History of previous flaws or findings;
- Security dependencies on other systems.

---

## 🔍 What coverage and prioritisation in security are {#-o-que-é-cobertura-e-priorização-em-segurança}

Coverage refers to the percentage of the system that is covered by security testing - including:

- Source code;
- APIs and endpoints;
- Functional flows;
- Integrations and dependencies.

Prioritisation defines what to test first or more intensively, based on:

- Likelihood of exploitation;
- Impact in the event of a flaw;
- Ease of testing;
- Regulatory or reputational risks.

A risk x test-frequency matrix helps to operationalise the strategy.

---

## ⚙️ How to apply {#️-como-aplicar}

1. Map attack surfaces and exposed interfaces (e.g. public APIs, management panels);
2. Classify areas by functional criticality and security impact;
3. Define a minimum test frequency per risk category in line with the testing strategy (`TST-001`), Policy 19 §2 (techniques and when they run) and Policy 36 §9 (pentest cadence);
4. Flag coverage gaps (e.g. untested endpoints, uninstrumented code);
5. Adjust test depth according to the type (e.g. fuzzing for parsers, DAST for external interfaces);
6. Review the coverage map periodically with the technical and security teams.

---

## ✅ Good practices {#-boas-práticas}

- Include security coverage in the quality criteria;
- Track real coverage with metrics (e.g. % of APIs tested);
- Prioritise new, critical or recently changed functionalities;
- Use tagging by component and criticality in the tests;
- Assess the effective coverage of automated tests (not just their presence);
- Validate whether regressions and findings are being reviewed in the highest-risk areas.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                       | Strategic relevance                          |
|--------------------------------|--------------------------------------------------|
| Chapter 01 - Application Criticality Classification  | Defines classification and criticality criteria |
| Chapter 02 - Requirements       | Defines what must be validated and why         |
| `01-sast.md` to `04-fuzzing.md` | Test types applicable to prioritised areas   |
| `05-validacao-regressao.md`    | Helps define persistent targets            |
| `08-gestao-findings.md`        | Relates findings to tested or untested areas    |
