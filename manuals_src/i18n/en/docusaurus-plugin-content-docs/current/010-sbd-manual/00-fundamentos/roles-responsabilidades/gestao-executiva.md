---
id: gestao-executiva
title: Executive Management / CISO
sidebar_label: 🏛️ Executive Management / CISO
description: Responsibilities of Executive Management in SbD-ToE
tags: [gestao-executiva, ciso, governance, responsabilidades]
sidebar_position: 10
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/gestao-executiva.md
  source_sha256: 585b9a1b1e0cda55e4d8af633e76daf341567a48a42357a0b95596501b5ab4b5
  source_commit: 36f7e8b138b448a52466485cd98a89ff1e128440
  target_sha256: bdf0f8ab495e7dfdf08e6aa352bace95458acde1810dffb8af27a42770377a86
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, capacitacao, chapter_role, dora_digital_operational_resilience, eu_management_body, maturity, mcp_reading_programa, papel_suporte, programme_line, risk_level, sbdtoe_sbd, traceability, trilho_formativo]
  glossary_sha256: 97cb9814469c626f7ac4a8790f076253150468943b18c3e6a84cc8ade3ae130b
  translated_at: 2026-12-08T12:44:25Z
  stamped_at: 2026-12-08T12:44:25Z
  reviewed_by: null
---

# Executive Management / CISO

## Overview {#visão-geral}

Executive Management sets the direction of the programme and secures the conditions for applying it. Without sponsorship at the highest level, security loses priority and resources; the CISO translates the strategy into executable programmes.

### Key Responsibilities {#responsabilidades-principais}
- Sponsor and secure the conditions for applying SbD-ToE
- Define the budget and support the choice of tooling and training
- Assume final responsibility for security governance
- Take strategic decisions on residual risk

### Organisational Context {#contexto-organizacional}
This role is central to NIS2 and DORA, which explicitly assign the management body responsibility for overseeing and executing cybersecurity and digital operational resilience measures.

## Regulatory Framework {#enquadramento-regulatório}

**NIS2** and **DORA** assign **explicit responsibility to the management body** for digital security and operational resilience.

---

## Activities by Chapter {#atividades-por-capítulo}

### Ch. 01 - Application Classification {#cap-01---classificação-de-aplicações}
Publish formal organisational policies (Risk Classification, Risk Acceptance, Periodic Review, Traceability/Audit) to ensure uniform criteria.

**User Stories:**
- [Formal organisational policies](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle) - Uniform, auditable operation

### Ch. 02 - Security Requirements {#cap-02---requisitos-de-segurança}
Approve minimum requirement templates and publish the policy for applying them, with training for technical teams.

**User Stories:**
- [US-13: Policy, Training and Operational Procedures](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-13---política-formação-e-procedimentos-operacionais) - Clear procedures and SLAs (with GRC / Compliance)

### Ch. 04 - Secure Architecture {#cap-04---arquitetura-segura}
Establish a formal architecture approval process for L3, with a technical committee or governance review.

**User Stories:**
- [US-14: Formal architecture review for L3 (reinforced governance)](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-14---revisão-formal-de-arquitetura-para-l3-governação-reforçada) - Mitigate structural risks before go-live (with Software Architects)

### Ch. 05-09 - Tooling and Infrastructure {#cap-05-09---tooling-e-infraestrutura}
Support investment in tooling (SCA, SAST, DAST, SBOM, policy engines) and automated processes.

### Ch. 07 - Secure CI/CD {#cap-07---cicd-seguro}
View the CI/CD metrics dashboard (coverage, exceptions, gate blocks, remediation time) for informed decision-making.

**User Stories:**
- [US-12: Organisational metrics and compliance](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-12---métricas-e-conformidade-organizacional) - Strategic corrective action

### Ch. 10 - Security Testing {#cap-10---testes-de-segurança}
Establish security acceptance criteria per release and a residual-risk acceptance process.

**User Stories:**
- [US-07: Release criteria and risk acceptance](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-07---critérios-de-release-e-aceitação-de-risco) - Informed go/no-go decisions

### Ch. 11 - Deployment and Operations {#cap-11---deploy-e-operações}
Decide on high risks in production and ensure traceability from commit → build → release → deploy.

**User Stories:**
- [US-05: End-to-end traceability](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-05---rastreabilidade-end-to-end) - Audit risk decisions (Product Owner responsible)

### Ch. 13 - Training and Onboarding {#cap-13---formação-e-onboarding}
Run incident simulations (war room) regularly, define upskilling KPIs, ensure minimum training for third parties, and define a mandatory training track per contractor profile.

**User Stories:**
- [US-08: War Room and Incident Simulations](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-08---war-room-e-simulações-de-incidentes) - Validate response processes (with GRC / Compliance)
- [US-14: Upskilling KPIs and Reporting (GRC)](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-14---kpis-de-capacitação-e-reporte-grc) - Evaluate real impact (with GRC / Compliance)
- [US-13: Operationalising Third-Party Training](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-13---operacionalização-de-formação-de-terceiros) - Comply with NIS2/DORA (with GRC / Compliance)

### Ch. 14 - Governance and Contracting {#cap-14---governança-e-contratação}
Define and monitor governance KPIs, appoint a Security Champion per critical application, consolidate and report KPIs, and formalise a governance model with delegated authority levels.

**User Stories:**
- [US-05: Governance KPIs](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-05---kpis-de-governação) - Evaluate SbD-ToE effectiveness
- [US-09: Formal designation of security owners per application](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-09---designação-formal-de-owners-de-segurança-por-aplicação) - Clear accountability
- [US-11: Consolidation of governance and maturity KPIs](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-11---consolidação-de-kpis-de-governação-e-maturidade) - Evaluate organisational maturity
- [US-12: Formalisation of a governance model by risk level](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-12---formalização-de-modelo-de-governação-por-nível-de-risco) - Appropriate authority (with AppSec Engineer)
- [US-16: Mandatory Training Track Before Access (Contractors)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-16---trilho-de-formação-obrigatória-pré-acesso-contractors) - SLA before technical access (with Training Manager)

---

## Chapter References {#referências-aos-capítulos}

For full context and framing:

- [Ch. 01 - Application Classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Ch. 02 - Security Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Ch. 04 - Secure Architecture](/sbd-toe/sbd-manual/arquitetura-segura/intro)
- [Ch. 05 - Dependencies and SBOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)
- [Ch. 07 - Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro)
- [Ch. 09 - Containers and Images](/sbd-toe/sbd-manual/containers-imagens/intro)
- [Ch. 10 - Security Testing](/sbd-toe/sbd-manual/testes-seguranca/intro)
- [Ch. 11 - Secure Deployment](/sbd-toe/sbd-manual/deploy-seguro/intro)
- [Ch. 12 - Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)
- [Ch. 13 - Training and Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Ch. 14 - Governance and Contracting](/sbd-toe/sbd-manual/governanca-contratacao/intro)
