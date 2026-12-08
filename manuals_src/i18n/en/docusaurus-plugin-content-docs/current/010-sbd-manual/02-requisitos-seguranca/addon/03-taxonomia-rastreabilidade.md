---
id: taxonomia-rastreabilidade
title: Requirements Traceability Taxonomy
description: Two complementary identification systems - the canonical SbD-ToE catalogue and the project's operational tags - and how to articulate them across the lifecycle.
tags: [taxonomia, rastreabilidade, requisitos, domínios, ALM]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/02-requisitos-seguranca/addon/03-taxonomia-rastreabilidade.md
  source_sha256: f7152d80bcb536c20a5b38dfef833bf49e13e54654ae18d3d394fd34ff330a19
  source_commit: 367eca29aa7bbc98e0ff4b7997ee53696da22eb9
  target_sha256: 464400f13bca31fd8ff963dbe984e93b7ae27a1e899b35c0e060a3dbbcdae2ff
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, cycle_iteration, framework_source_corpus, lifecycle_phase, normative_empirical, practitioner_manual, requirement_runtime, risk_level, sbdtoe_sbd, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 2d7fb0237e48d1c2e3a7b41c46353ea53bbcc10e7c6b1b9e4d59642563705529
  translated_at: 2026-12-08T12:45:04Z
  stamped_at: 2026-12-08T12:45:04Z
  reviewed_by: null
---

# Security Requirements Taxonomy and Traceability

SbD-ToE operates with two complementary identification systems, each with a distinct purpose. Understanding the difference and the relationship between them is a precondition for effective traceability - without it, the requirements catalogue becomes disconnected from the real development work.

---

## 1) Two systems, two purposes {#1-dois-sistemas-dois-propósitos}

### Canonical ID (SbD-ToE catalogue) {#id-canónico-catálogo-sbd-toe}

The Ch. 02 requirements catalogue assigns each requirement a stable canonical identifier:

```
CATEGORIA-NNN
```

| Component | Description | Example |
|------------|-----------|---------|
| `CATEGORIA` | 2–3 upper-case letters, identifies the security domain | `AUT`, `LOG`, `VAL` |
| `NNN` | 3-digit sequential number | `001`, `003`, `012` |

**Examples:** `AUT-001` (mandatory MFA), `LOG-003` (log integrity protection), `VAL-002` (use of *whitelists* instead of *blacklists*)

This ID is the permanent normative reference - it identifies the requirement in the manual, in regulatory cross-checks, in control matrices and in architecture documentation. It is independent of any specific project.

---

### Operational tag (per-project instantiation) {#tag-operacional-instanciação-por-projecto}

When a canonical requirement is adopted by a concrete project, it is instantiated with that project's context - notably the risk level - giving rise to a traceable operational tag:

```
SEC-Lx-DOMINIO-CODIGO
```

| Component | Description | Example |
|------------|-----------|---------|
| `SEC` | Fixed prefix - indicates a security requirement | `SEC` |
| `Lx` | Risk level of the application (L1, L2 or L3) | `L2` |
| `DOMINIO` | Technical domain, aligned with the catalogue | `AUT`, `LOG` |
| `CODIGO` | Abbreviated semantic code of the requirement | `MFA`, `BRUTE` |

**Full example:** `SEC-L2-AUT-MFA`

This tag is the identifier used in the project's lifecycle artefacts - backlog, code, tests, pipeline, audit evidence.

---

## 2) The relationship between the two systems {#2-a-relação-entre-os-dois-sistemas}

The canonical ID is the source; the operational tag is the contextualised instance. The flow is always downward:

```
Catálogo SbD-ToE          Projecto concreto
─────────────────          ────────────────────────────────
AUT-001                →   SEC-L2-AUT-MFA   (aplicação pública, risco L2)
AUT-003                →   SEC-L2-AUT-BRUTE (aplicação pública, risco L2)
AUT-003                →   SEC-L1-AUT-BRUTE (ferramenta interna, risco L1)
LOG-003                →   SEC-L2-LOG-INTEG
VAL-004                →   SEC-L3-VAL-SQLI  (app com dados regulados, risco L3)
```

The same canonical requirement can give rise to different tags in different projects, because the `Lx` in the tag is the application's level. What each project is required to do comes from crossing that level with the requirement's column in the catalogue: a requirement marked «✔» at L1 applies to any application, and a requirement marked «-» at L1 only applies from the level at which the catalogue marks it.

More importantly: traceability does not end at the operational tag. The tag is the project's visible identifier, but the minimum expected chain must continue upstream and downstream:

```text
classificação / risco → requisito canónico → tag operacional → ameaça / driver de risco
→ critério de validação / teste / revisão → evidência → exceção / decisão de revisão
```

Without this chain, the requirement is “present” in the project but ceases to be governable, auditable and reassessable when the context changes.

---

## 3) Supported technical domains {#3-domínios-técnicos-suportados}

| Domain | Associated canonical category |
|---------|------------------------------|
| `AUT` | Authentication and identity management |
| `ACC` | Access control and authorisation |
| `LOG` | Logging, auditing and monitoring |
| `SES` | Sessions and state management |
| `VAL` | Data validation and sanitisation |
| `FIL` | File handling |
| `ERR` | Error and message handling |
| `CFG` | Secure configuration and parameter management |
| `API` | Security of APIs and external services |
| `INT` | Integrations and message exchanges |
| `REQ` | Requirements definition and management |
| `DST` | Artefact distribution |
| `IDE` | Development tools and environments |
| `ENC` | Sensitive data and cryptography |
| `PRI` | Personal data (engineering) |

---

## 4) Where to apply each system {#4-onde-aplicar-cada-sistema}

| Context | System to use | Example |
|----------|---------------|---------|
| SbD-ToE Manual, normative cross-checks, architecture | Canonical ID | `LOG-003` |
| Backlog (stories, epics, tasks) | Operational tag | `SEC-L2-LOG-INTEG` |
| Comments in source code | Operational tag | `// SEC-L3-VAL-SQLI` |
| CI/CD gates and automated validations | Operational tag | `SEC-L2-AUT-MFA` |
| Test cases and acceptance criteria | Operational tag + reference to the canonical ID | `SEC-L2-AUT-MFA` → `AUT-001` |
| Audit reports and evidence | Both - full traceability | `AUT-001` / `SEC-L2-AUT-MFA` |

The presence of the canonical ID in reports and evidence is what links the project's work to the normative catalogue - and, by extension, to external frameworks such as ASVS, NIST or regulatory requirements.

---

## 5) Verification and maintenance {#5-verificação-e-manutenção}

Operational tags must be validated periodically against:
- The [canonical catalogue](./catalogo-requisitos) - to guarantee that the referenced IDs exist and are up to date;
- The level column in the catalogue ([application of requirements by risk level](./matriz-controlos-por-risco)) - to confirm that the tag's `Lx` level is consistent with the application's current classification.

Whenever there is a material change of risk, architecture, integration, data processed or form of validation, this verification must be treated as a requirement review event. In such cases, the organisation must confirm whether:

- the requirement remains applicable as it stands;
- the operational tag remains consistent with the project's `Lx` level;
- the link to *Threat Modelling* and to validation remains valid;
- any [documented exception](./gestao-excecoes) has ceased to be acceptable or needs revalidation.

The organisation must keep a record of:
- Adopted requirements and their canonical IDs;
- Active operational tags per project/application;
- Records of review, change or re-trigger;
- Validations carried out and evidence generated;
- [Documented exceptions](./gestao-excecoes).

---

> 📌 The distinction between canonical ID and operational tag is not merely formal - it is the mechanism that allows **centralised governance of the catalogue** with **decentralised, traceable and auditable implementation** in each project.
