---
id: fuzzing
title: Directed and Random Fuzzing
description: Testing with unexpected or malformed data to discover flaws in parsers, APIs and internal logic.
tags: [fuzzing, testes aleatórios, fuzzers, cobertura, validação]
sidebar_position: 5
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/addon/04-fuzzing.md
  source_sha256: 7bb62af452b95cae72fdffc5b75b4204bdbc6eebb76519e4f2280567c9c0342f
  source_commit: 90fcfb3d9068dcd36ee0e1b9cb15c9c2baae5136
  target_sha256: ea11d790220df2aa70a5942fd259c4472e537eed87b48266c2ece987480d312a
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role]
  glossary_sha256: 380d336d45434cc5357f0dcf568d4a92302a8e339307b32fdfa4de07e714c09a
  translated_at: 2026-12-08T12:47:12Z
  stamped_at: 2026-12-08T12:47:12Z
  reviewed_by: null
---


# Security Fuzzing

## Objective {#-objetivo}

To discover vulnerabilities and robustness flaws through the automated, large-scale generation of malformed, unexpected or random inputs, with the aim of:

- Testing the limits of the application;
- Detecting unhandled exceptions, parsing failures, crashes;
- Reproducing anomalous behaviour or edge cases;
- Validating the application's resilience to inputs outside what is expected.

Fuzzing tests the unexpected, that is, what planned tests do not cover.

---

## 🔍 What fuzzing is {#-o-que-é-fuzzing}

Fuzzing is a security technique that consists of feeding the application with randomly or systematically generated inputs, with the intent of provoking errors, failures or crashes.

Common types:

- REST API fuzzing (inputs in JSON, headers, parameters);
- Fuzzing of binary protocols or structured messages;
- File or parser fuzzing (e.g. XML, PDF, image);
- Coverage-guided fuzzing (instrumentation to maximise the paths explored);
- Mutation-based fuzzing (variations on known real inputs).

Fuzzing identifies error conditions that may indicate exploitable weaknesses; the vulnerability itself is confirmed afterwards, during analysis.

---

## ⚙️ How to apply {#️-como-aplicar}

1. Select the target and test context (e.g. REST endpoint, file, API flow);
2. Configure the fuzzer with the relevant input types (structure, types, encoding);
3. Run fuzzing in an isolated or controlled environment, with observability (logging, crash dump);
4. Instrument the application with coverage or exception detection (optional);
5. Analyse anomalous or inconsistent behaviour: unexpected responses, silent failures, crashes;
6. Report occurrences as robustness findings, with evidence and reproducibility.

---

## ✅ Good practices {#-boas-práticas}

- Use fuzzing on critical endpoints and external APIs;
- Prioritise rich formats (JSON, XML, JWT) and less validated fields;
- Repeat fuzzing after changes to parsing or input libraries;
- Use tools with coverage feedback for better exploration;
- Integrate fuzzing as a separate stage in the pipeline or in the nightly build;
- Combine with logs, tracing and crash reports for effective analysis.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                       | Strategic relevance                       |
|--------------------------------|----------------------------------------------|
| Chapter 02 - Requirements       | Related to `EX-REQ-309`, `EX-REQ-406`         |
| `02-dast.md`                   | Complements with more unpredictable inputs  |
| `06-cobertura-e-priorizacao.md`| Used in areas with fewer manual tests      |
| Chapter 07 - Secure CI/CD     | Applied in dedicated jobs or parallel environments |
| `08-gestao-findings.md`        | Fuzzing findings may require specialised triage |

*Illustrative identifiers (`EX-…`); they do not correspond to the Ch. 02 Requirements Catalogue.*
