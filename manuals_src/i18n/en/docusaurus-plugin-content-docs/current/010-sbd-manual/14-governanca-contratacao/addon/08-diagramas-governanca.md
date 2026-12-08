---
id: diagramas-governanca
title: Security Governance Diagrams
sidebar_position: 8
description: Visual diagrams of the governance, exception and formal validation flows
tags: [diagramas, excecoes, fluxo, validacao]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/14-governanca-contratacao/addon/08-diagramas-governanca.md
  source_sha256: 944da5d906accb82e96a2fa91d89186f976123ba9e3da96b90147b346c0b485f
  source_commit: b1fdde955a9dd6b69fb09cb4eaaa4c452460b2ea
  target_sha256: eae6c0e59e93503123a7463d7535dc6ef94e7910dff6613cbdc62ff267177e52
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, cycle_iteration, requirement_runtime, role_procurement, traceability, validation_evaluation]
  glossary_sha256: 857b889e7cd410fdc3a8c7297063c67004f2a98cd40f86250c234865af785301
  translated_at: 2026-12-07T21:09:51Z
  stamped_at: 2026-12-07T21:09:51Z
  reviewed_by: null
---


# Governance Support Diagrams

This annex includes diagrams representing the main decision, traceability and validation flows described in Chapter 14 - Governance and Contracting.

---

## 📌 1. Exception approval flow {#-1-fluxo-de-aprovação-de-exceção}

```mermaid
flowchart TD
  A["Requirement not applicable"] --> B["Documented technical justification"]
  B --> C["Compensation proposal"]
  C --> D["AppSec assessment"]
  D --> E{"Formal approval?"}
  E -->|"Yes"| F["Exception recorded with owner and validity"]
  E -->|"No"| G["Mandatory control applies"]
```

---

## 📅 2. External supplier onboarding {#-2-onboarding-de-fornecedor-externo}

```mermaid
flowchart TD
  A["Supplier integration request"] --> B["System risk classification"]
  B --> C["Security checklist and questionnaire"]
  C --> D["AppSec + Procurement analysis"]
  D --> E{"Requirements met?"}
  E -->|"Yes"| F["Onboarding approval"]
  E -->|"No"| G["Negotiation / Compensation / Rejection"]
```

---

## 🔗 3. Organisational traceability {#-3-rastreabilidade-organizacional}

The sequence, from the classified risk to the owner and revalidation, is on the [organisational traceability](./rastreabilidade-organizacional#-sugestão-de-visualização) page.

---

## 🔄 4. Continuous review and validation cycle {#-4-ciclo-de-revisão-e-validação-continuada}

```mermaid
flowchart TD
  A["Release / Critical event"] --> B["Risk reassessment"]
  B --> C["Review of applied requirements"]
  C --> D["Compliance validation + evidence"]
  D --> E{"Have the risk or requirements changed?"}
  E -->|"Yes"| F["Register / exception update"]
  E -->|"No"| G["Confirmation and cycle closure"]
```
