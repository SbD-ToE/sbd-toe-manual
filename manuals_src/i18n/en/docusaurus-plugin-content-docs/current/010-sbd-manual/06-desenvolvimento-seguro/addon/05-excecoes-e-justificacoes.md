---
id: excecoes-e-justificacoes
title: Exceptions in Secure Development
sidebar_position: 5
description: Specifics of exception management in the context of secure development - SAST, linters and code review
tags: [exceções, validação, rastreabilidade, segurança, desenvolvimento, sast]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/06-desenvolvimento-seguro/addon/05-excecoes-e-justificacoes.md
  source_sha256: 0390660fa2c80f2dab9a9dda3d1e7e1de7b258a0721718ee13cca428b567a0b8
  source_commit: e85d42be15ef0d0cdba7a2f557e7e72ce3fa28d6
  target_sha256: a75d564c5f716eeb3830c6ff783fd1024f6443f4c1b67d96cb934bf4771ee4da
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, framework_source_corpus, traceability]
  glossary_sha256: 49d53669192f4e2a25f1ca7da322b75182814e9c9a4b825f3a1bab65adde5df5
  translated_at: 2026-12-08T12:46:05Z
  stamped_at: 2026-12-08T12:46:05Z
  reviewed_by: null
---

# Exceptions in Secure Development

> The base process, approval authorities, mandatory fields, chain of authority and lifecycle are defined in Ch. 14 - `addon/12-processo-excecoes.md`. This file defines only the specifics of this domain.

---

## Scope {#âmbito}

Exceptions to practices and controls identified by SAST tools, linters or code review during development.

---

## Triggers specific to this domain {#triggers-específicos-deste-domínio}

- a SAST tool finding classified as a false positive with demonstrable technical evidence;
- a mandatory practice incompatible with a constraint of an external framework or library with no viable alternative;
- backward compatibility with a component that cannot be modified within the scope of the project;
- a temporary deviation accepted in a PR with a dated and recorded resolution plan.

---

## Recording mechanisms in SAST tools {#mecanismos-de-registo-em-ferramentas-sast}

SAST tools allow findings to be marked directly in the report - `mute`, `waive`, `false positive accepted`, inline annotation. These markings are valid as a technical record; formal approval and the chain of authority remain those of the canonical process.

---

## Traceability in the repository {#rastreabilidade-no-repositório}

In addition to the record in the tracking system, the exception must be visible in the repository:

- **Versioned file:** `excecoes-aprovadas.yml` with a reference to the finding, justification, approver and validity;
- **Inline annotation:** a `@sec:justificado: <ID-excepção>` comment in the affected code;
- **PR / merge commit:** an explicit link to the exception record in the PR body or in the commit message.

The record in the repository complements the record in the tracking system and gives direct traceability to the code.

---

## Cross-references {#referências-cruzadas}

| Document | Relation |
|---|---|
| `addon/01-boas-praticas-codigo.md` | Practices that may have associated exceptions |
| `addon/02-linters-validacoes.md` | Tools that generate findings that are candidates for exception |
| `addon/08-validacoes-codigo.md` | Code review and blocking in PRs |
| Ch. 14 - `addon/12-processo-excecoes.md` | Canonical exception management process |
