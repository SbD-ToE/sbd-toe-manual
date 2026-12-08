---
id: proveniencia-codigo
title: Code Origin and Provenance
description: Treating code as an artefact of controlled provenance in secure development
translation:
  source_locale: pt
  source_path: 010-sbd-manual/06-desenvolvimento-seguro/addon/04-proveniencia-codigo.md
  source_sha256: 9f3d93a1d6c929fba78c24da67379d0d3c78e957b44dd840708708d886a1c100
  source_commit: e85d42be15ef0d0cdba7a2f557e7e72ce3fa28d6
  target_sha256: 6147443e48febe85b308fceeb598ee4964a27079987223b59bc2955383e97b8d
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, provenance, sbdtoe_sbd, validation_evaluation]
  glossary_sha256: f64f284e0cebb5212ad494fa3373ecadaa8b0ad7b3f70f0d72fdfe598073480b
  translated_at: 2026-12-08T12:46:05Z
  stamped_at: 2026-12-08T12:46:05Z
  reviewed_by: null
---

# Code Origin and Provenance

For a long time, secure development started from the implicit assumption that code was written mostly by the team itself, deliberately and with understanding. A typical codebase today results from a combination of code written locally, code reused across projects, adapted examples, automated transformations and suggestions from support tools, and so it has multiple provenance, even when it resides in a single repository.

---

## Why provenance matters {#porque-a-proveniência-importa}

Code provenance is a question of risk. Without a clear understanding of the origin and context of a code fragment, risks arise such as:
- inadvertent use of insecure patterns;
- introduction of implicit dependencies;
- incompatibilities with architectural decisions;
- conflicts with existing security requirements;
- legal or licensing risks.

Treating code of unknown provenance as “normal” is equivalent to accepting an external dependency without analysis, which SbD-ToE rejects.

---

## Internal code as an internal supply chain {#código-interno-como-supply-chain-interno}

Code produced internally must be treated as part of the internal supply chain. Like an external dependency, it has an origin, a context, a history and an associated risk; the perimeter of control changes, and the need for validation remains.

This perspective is consistent with Chapter 05 - Dependencies and Supply Chain, without duplicating its mechanisms.

---

## Provenance is not authorship {#proveniência-não-é-autoria}

**Authorship** says who wrote the code; **provenance** says in what context it arose, with what assumptions and with what degree of understanding. A code fragment may be correctly written and work, and still be unsuitable for the context into which it is incorporated. That is why secure development checks suitability for the context, as well as syntactic correctness.

---

## Practical implications for development {#implicações-práticas-no-desenvolvimento}

Taking on provenance implies that:
- incorporated code must be understood, as well as tested;
- incorporation decisions must be explicit;
- exceptions must be recorded when understanding is partial;
- human review works as a governance mechanism, as well as quality control.

These implications are reflected in the validation rules, in the lifecycle gates and in the evidence required for acceptance.

---

## Closing {#encerramento}

When code is treated as an artefact of controlled provenance, development security rests on verifiable processes, regardless of the “average quality” of the contributions. The model remains applicable when development is fast, distributed and tool-assisted.

---
