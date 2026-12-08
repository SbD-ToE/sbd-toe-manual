---
id: policies-relevantes
title: Policies
description: Policies needed to frame and reinforce the secure development practices defined in this chapter
tags: [políticas, desenvolvimento, validação, codificação segura, GenAI, exceções]
sidebar_position: 60
translation:
  source_locale: pt
  source_path: 010-sbd-manual/06-desenvolvimento-seguro/policies-relevantes.md
  source_sha256: 4e265e52fb9f9914d53fafc16b13d0954f7a8d360c1df268f1acdc5f9835af18
  source_commit: e85d42be15ef0d0cdba7a2f557e7e72ce3fa28d6
  target_sha256: 40c83c40d01fde0ad974ce307209d4371c7f91c12e885e764f0be2ff659d322f
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, lifecycle_phase, maturity, practitioner_manual, role_tech_lead, validation_evaluation]
  glossary_sha256: d62230233a3820c9d2c9be1fb2cfd116ecacdb8cf6cf80313ec9c81e70d03c0d
  translated_at: 2026-12-08T12:46:15Z
  stamped_at: 2026-12-08T12:46:15Z
  reviewed_by: null
---


# Organisational Policies - Secure Development

The effective application of Chapter 06 - Secure Development - requires formal organisational policies that frame and legitimise the practices of secure coding, code review and validation.

These policies ensure that:

- Security is treated as an essential quality criterion;
- Security requirements have concrete expression in the development lifecycle;
- There are clear, auditable rules that can be applied across engineering teams.

---

## 📄 Relevant Organisational Policies {#-políticas-organizacionais-relevantes}

| Policy Name                                  | Mandatory? | Application                            | Summary of the required content |
|---------------------------------------------------|--------------|---------------------------------------|-------------------------------|
| [Secure Development Guidelines Curation Policy](/sbd-toe/assets/policies/policy-guidelines-desenvolvimento)         | ✅ Yes       | All development teams  | Formal guide with good practices, prohibited patterns and mandatory rules per stack or language. |
| [Code Review Policy](/sbd-toe/assets/policies/policy-revisao-codigo)         | ✅ Yes       | All repositories and pipelines     | Requirements for peer review, security checklist, traceable approval and blocking. |
| [Dependency Management Policy](/sbd-toe/assets/policies/policy-dependencias)   | ✅ Yes       | Introduction of libraries and packages    | Formal process to approve and track reused external or internal dependencies. |
| [Security Exception Management Policy](/sbd-toe/assets/policies/policy-gestao-excecoes)     | ✅ Yes       | Security team, tech leads        | Acceptable exception cases, documentation requirements, deadline and formal approval. |
| [Development Support Tools Usage Policy](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio) | ✅ Yes       | Teams with access to GenAI tools | Criteria for the use of automatic suggestions; validation, origin annotation, mandatory review. |

---

## 📃 Minimum structure of each policy {#-estrutura-mínima-de-cada-política}

Each organisational policy must contain, at a minimum:

- **Objective and scope** of the policy;
- **Mandatory criteria** per application type, language, stack or team;
- **Roles and responsibilities** (devs, reviewers, tech leads, security);
- **Mandatory integration points** in the SDLC or pipeline;
- **Requirement for traceable evidence** (tags, logs, reports);
- **Review frequency** and validation of the policy itself.

---

## ✅ Final recommendations {#-recomendações-finais}

- The policies must be officially approved and published by security and engineering management;
- They must be accessible, communicated effectively and integrated into onboarding and technical review processes;
- There must be mechanisms for validating and auditing the application of the policies;
- Their existence and application are formal criteria of maturity in secure development;
- It is recommended that the policies be accompanied by practical examples, checklists and reusable templates.

> 📁 The policies referred to are published in the «Organisational Policies» section of the Manual and serve as the basis for the version adapted by each organisation.
