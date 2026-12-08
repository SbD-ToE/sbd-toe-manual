---
id: gestao-excecoes
title: Exceptions to Application Security Requirements
description: Specifics of exception management in the context of the application requirements of Ch. 02
tags: [exceções, requisitos, risco, validação, aplicacional]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/02-requisitos-seguranca/addon/08-gestao-excecoes.md
  source_sha256: 6a2e87b5a0487dc68fe93ea3ce1d4bc1ab57a38c8acd6d1e984f56eee24e6f08
  source_commit: 367eca29aa7bbc98e0ff4b7997ee53696da22eb9
  target_sha256: ac1ba50cce3a72a50900e1e7432d25531c24941ec807b7b363239f1b37e10004
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, framework_source_corpus, requirement_runtime, traceability, validation_evaluation]
  glossary_sha256: c801a96ce95dd623d92a0c7cdab49e9fdfdbc1a9d0317859f10098f20c79f7e5
  translated_at: 2026-12-08T12:45:07Z
  stamped_at: 2026-12-08T12:45:07Z
  reviewed_by: null
---

# Exceptions to Application Security Requirements

> The base process, approval authorities, mandatory fields, chain of authority and lifecycle are defined in **Ch. 14 - `addon/12-processo-excecoes.md`**. This file defines only the specifics of this domain.

---

## Scope {#âmbito}

Exceptions to requirements of the application catalogue: `AUT`, `ACC`, `LOG`, `SES`, `VAL`, `FIL`, `ERR`, `CFG`, `ENC`, `PRI`, `API`, `INT`, `REQ`, `DST`, `IDE`.

---

## Triggers specific to this domain {#triggers-específicos-deste-domínio}

- framework or library without native support for the control (e.g. absence of MFA, limited input validation);
- third-party component integrated with no possibility of modification within the scope of the project;
- MVP or proof-of-concept context with an explicitly bounded L1 risk scope;
- conflict with a functional or contractual requirement, with documented evidence;
- progressive migration of a legacy system with a known and time-bounded window of non-compliance.

---

## Identification of the affected requirement {#identificação-do-requisito-afectado}

The "Affected requirement" field must identify:

- the canonical ID from the application catalogue (e.g. `AUT-003`, `VAL-002`, `ENC-005`);
- the project's operational tag (e.g. `SEC-L2-AUT-BRUTE`).

---

## Cross-references {#referências-cruzadas}

| Document | Relation |
|---|---|
| `01-catalogo-requisitos.md` | Application catalogue - requirements that may have exceptions |
| `04-rastreabilidade-controlo.md` | Traceability matrix where the exception is recorded |
| Ch. 14 - `addon/12-processo-excecoes.md` | Canonical exception management process |
