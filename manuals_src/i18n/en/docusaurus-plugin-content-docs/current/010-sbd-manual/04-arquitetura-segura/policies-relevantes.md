---
id: policies-relevantes
title: Policies
description: Organisational policies that support the adoption of secure architecture practices
tags: [politicas, arquitetura, governanca]
sidebar_position: 60
translation:
  source_locale: pt
  source_path: 010-sbd-manual/04-arquitetura-segura/policies-relevantes.md
  source_sha256: dd0de78e4e6db34736ede186686e7bc42f013a9d5b6d46cc0cef98f88d98c6d9
  source_commit: 37adfc9828a049bef2ed6ba6c3da02d82adfacb3
  target_sha256: 604d6be4bae11a28c3ec1f1d062c7f44fe6e9a70eaa622ad6082722ce4ecd2bc
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, cycle_iteration, lifecycle_phase, mapping, requirement_runtime, traceability, validation_evaluation]
  glossary_sha256: 941855368150440e5eac041b3054256b55728667167900571e1fb4c99556a773
  translated_at: 2026-12-08T12:45:42Z
  stamped_at: 2026-12-08T12:45:42Z
  reviewed_by: null
---

# Organisational Policies - Secure Architecture

The effective adoption of Chapter 04 - Secure Architecture - requires the existence of **formal organisational policies** that sustain, legitimise and make auditable the application of the practices described here.

---

## 📌 Fundamental note {#-nota-fundamental}

> ⚠️ The technical practices of defining trust zones, validating the architecture, justified exceptions and traceability **must be supported by approved and published organisational policies**.

These policies formalise responsibilities and technical acceptance criteria, make architecture governance visible throughout the lifecycle, enable objective auditing of architectural decisions and exceptions, and support traceability between requirements, architecture and technical evidence.

> 🧩 This chapter puts into practice the formal decisions that the policies take on architecture.

---

## 🧾 Recommended policies {#-políticas-recomendadas}

| Policy Name                                 | Mandatory | Application                                 | Minimum expected content                                                                 |
|--------------------------------------------------|--------------|--------------------------------------------|--------------------------------------------------------------------------------------------|
| [Secure Architecture Policy](/sbd-toe/assets/policies/policy-arquitetura-segura)                   | ✅ Yes       | All teams with technical responsibility; at L1 in simplified form (trust zones, exposure, boundaries and diagram) | Mandatory patterns, definition of trust zones, segmentation, minimum requirements     |
| [Secure Architecture Policy, §9 — Formal approval](/sbd-toe/assets/policies/policy-arquitetura-segura#9-aprovação-formal) | ✅ Yes (L2–L3) | L2–L3 projects with architectural impact (`ARC-003`) | Formal review process, roles and responsibilities, technical acceptance criteria    |
| [Secure Architecture Policy, §4 — Baseline and documentation](/sbd-toe/assets/policies/policy-arquitetura-segura#4-baseline-e-documentação-obrigatória) | ✅ Yes   | All systems; at L1, the versioned diagram (`ARC-010`) | Diagram rules, version control, update upon structural changes               |
| [Secure CI/CD Policy](/sbd-toe/assets/policies/policy-cicd-seguro)        | ✅ Yes (L3); recommended at L2 | Projects with CI/CD | Automated validation of the topology in the pipeline (`ARC-013`) |
| [Traceability and Audit Policy](/sbd-toe/assets/policies/policy-rastreabilidade)        | ✅ Yes (L2–L3) | Projects subject to control or audit (`ARC-004`) | Requirements mapping (`ARC-*`) → component → technical control                         |
| [Security Exception Management Policy](/sbd-toe/assets/policies/policy-gestao-excecoes)     | ✅ Yes       | Whenever there is an exception to a requirement that the level demands | Formal form, review cycle, compensating plan, validity and technical owner         |

---

## 📋 Suggested structure of each policy {#-estrutura-sugerida-de-cada-política}

Each organisational policy must contain:

- **Objective and scope** (e.g. applies to all L2+ projects);
- **Mandatory technical criteria** (e.g. checklists, exception model);
- **Roles and responsibilities** (architecture, security, development, operations);
- **Requirement for evidence and traceability** (e.g. diagram, validation records);
- **Process for reviewing and updating the policy itself** (e.g. annual);
- **Integration with release processes and technical audit**.

---

## ✅ Final recommendations {#-recomendações-finais}

- These policies must be formal, accessible and approved by the architecture and security areas;
- Their application must be integrated into the lifecycle through templates, gates and CI/CD practices.
