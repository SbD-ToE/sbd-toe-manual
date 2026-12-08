---
id: matriz-controles-por-risco
title: Controls Matrix by Risk Level
sidebar_position: 8
description: Proportional application of the monitoring and response controls according to the application's risk classification.
tags: [proporcionalidade, risco, matriz, controles, L1, L2, L3]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/12-monitorizacao-operacoes/addon/08-matriz-controles-por-risco.md
  source_sha256: b805387d7f7650bb26aac0c64ca8cb3df6c838af070948df4c250d0451b47d6e
  source_commit: ad1e3574412fd938afb218789195a1eb92dce51d
  target_sha256: 02d16865692d1282e1abea0653a95e32c9eac7d9e28c0966d609958b02845f30
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, como_fazer, mapping, normative_empirical, piso_limiar, requirement_runtime, risk_level]
  glossary_sha256: 233298b875795eec790d51979777fd09aad08382fe3f34f7e692af8f19267202
  translated_at: 2026-12-08T12:55:43Z
  stamped_at: 2026-12-08T12:55:43Z
  reviewed_by: null
---

# Controls Matrix by Risk Level - Monitoring and Operations

The monitoring and operations controls that each application has to meet, depending on its risk level (L1 to L3, according to the model of [Chapter 01](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)), are in the requirements catalogues, which state, for each requirement, whether it applies at L1, L2 and L3 and with which acceptance criterion:

- the [Monitoring and Operations Requirements Catalogue](./catalogo-requisitos-operacoes) (`OPS-001` to `OPS-017`);
- the logging and monitoring requirements of the base catalogue (`LOG-*`, [Ch. 02](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#log)).

The [Ch. 02 catalogue mapping](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#mapeamento-de-catalogos) lists the remaining catalogues by technical domain. How to apply each control, with what changes from level to level, is set out in the stories of this chapter's [How to Do It](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle).

An L1 application with external exposure or sensitive data does not change requirements for that reason: what moves it up is its classification, reviewed through the axes model of Chapter 01. When a regulation applies, a regulatory floor from the [normative cross-check](/sbd-toe/cross-check-normativo/intro) may raise the minimum.
