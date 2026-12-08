---
id: intro
title: Organisational Roles and Responsibilities
sidebar_label: Roles and Responsibilities
description: The 17 roles involved in implementing SbD-ToE, with responsibilities mapped to the technical chapters and regulations (NIS2, DORA, GDPR)
tags: [roles, responsabilidades, governance, organizacao, nis2, dora]
sidebar_position: 0
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/intro.md
  source_sha256: bc159977369b4cc3b0336f81a29012dcb7f711e97392efeb0387120991837c3b
  source_commit: 36f7e8b138b448a52466485cd98a89ff1e128440
  target_sha256: d4d7e2006e40044383db39913c809916b1a34324f6872ed039fbe3a88fc824a6
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, como_fazer, framework_source_corpus, papel_suporte, practitioner_manual, role_juridico, role_procurement, role_rh_peopleops, role_secops, role_tech_lead, sbdtoe_sbd, traceability, validation_evaluation]
  glossary_sha256: 3dee529157ff4cc3295de3f905333c5747c620c1b99b43003d062246f3772adc
  translated_at: 2026-12-08T12:44:28Z
  stamped_at: 2026-12-08T12:44:28Z
  reviewed_by: null
---

# Organisational Roles and Responsibilities

## Structure and scope {#estrutura-e-âmbito}

SbD-ToE defines 17 organisational roles with specific responsibilities linked to the technical chapters and to regulatory obligations (NIS2, DORA, GDPR). Each role is documented with User Stories mapped to the chapters where it is involved.

A role is a set of responsibilities, not a person. One person may hold several roles; the only restrictions on who holds them are the incompatibilities (for example, whoever writes a change does not approve it, and whoever requests an exception does not approve it). The formal list (roles, aliases, specialisations, composites and incompatibilities) is kept as data in this folder (`_roles.yaml`) and is the source the knowledge graph reads.

## Assignment Principles {#princípios-de-atribuição}

### Existing Activities, Formalised {#atividades-existentes-formalizadas}

The activities prescribed in the SbD-ToE formalise processes that already exist:

- Vulnerability remediation → Developer role
- Validation of security criteria → role of QA
- Prioritisation of security requirements → Product Owner role
- Pipelines with security controls → DevOps role

The Manual typifies these activities for traceability and regulatory compliance.

### Structural Flexibility {#flexibilidade-estrutural}

Role assignment varies by organisation. Several roles may be concentrated in one person, or distributed across specialised teams. SbD-ToE requires the activities to be carried out and does not prescribe the organisational structure.

---

## 📋 The 17 roles {#os-17-roles}

Each role has its own document, with:
- Description of the role and general responsibilities
- Specific activities per chapter of the Manual
- Regulatory framework (NIS2, DORA, GDPR, AI Act)
- References to the «How to Do It» pages where those activities are detailed

**Technical roles:**
- [Developer](developer)
- [Quality Assurance (QA)](qa)
- [DevOps / SRE](devops-sre)
- [AppSec Engineer](appsec-engineer)
- [Software Architects](arquitetos-software)
- [SecOps (Security Operations)](operacoes)

**Product and management roles:**
- [Product Owner](product-owner)
- [Scrum Master / Team Lead](scrum-master)
- [Tech Lead](tech-lead)
- [Executive Management](gestao-executiva)

**Security and governance roles:**
- [Security Champion](security-champion)
- [GRC / Compliance](grc-compliance)

**Other domains of the organisation** (the Manual says what must exist, not how they work):
- [HR / People Operations](rh-peopleops)
- [Procurement](procurement)
- [Legal](legal)

**Third parties:**
- [Suppliers / Third Parties](fornecedores-terceiros)
- [Auditors](auditores)

## Each Role Includes {#cada-papel-inclui}

- Primary responsibility and scope of action
- Regulatory framework (NIS2, DORA, GDPR, ISO, NIST)
- User Stories per chapter
- Links to the technical chapters

---

## Note: composite functions (operational, not canonical) {#nota-funções-compostas-operacionais-não-canónicas}

In organisations with **significant adoption of AI agents** with tool-use in the SDLC (autonomy levels A2+, see [Ch. 02](../../requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia)), the need arises to operate the risk specific to those agents: *mandates*, *intent events*, *kill-switches*, agentic telemetry, *prompt injection* in production, provider *drift*.

The Manual does not create a canonical role for this. It recognises a **composite function**, informally called "AI Reliability Engineer", which combines, in proportions that vary with the organisation, three of the roles already defined:

- **`AppSec Engineer`**: agentic *threat modelling*, validation of *mandates*, review of *intent events*, response to *off-policy actions*
- **`DevOps / SRE`**: provisioning of *workload identity* for agents, operational *kill-switch*, telemetry *sinks*, *kill-switch* drills
- **`GRC / Compliance`**: regulatory compliance of the *mandates* (AI Act, GDPR), A3/A4 approval, periodic audit of the register

The function operates under an **explicit mandate from the `CISO`** (or equivalent) that delimits what this function may decide without escalating, and it keeps the canonical roles unchanged, which preserves the stability of the SbD-ToE ontology and its compatibility with the texts that cite these roles.


---
