---
id: arquitetos-software
title: Software Architects
sidebar_label: 🏗️ Software Architects
description: Responsibilities of Software Architects in the SbD-ToE
tags: [arquitetura, design, seguranca, responsabilidades]
sidebar_position: 6
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/arquitetos-software.md
  source_sha256: b736672fbb156a06353b8a9b996383accc85420ed5ac12aaa5714e48a9968621
  source_commit: 4f2546416206eca7f725f6aa11413bd5cbd8e8b8
  target_sha256: 54c8fb17ad9e792128916fa7d91d5b0c1b9dd4a989bb65bddf7b6d2b9aaaf7e8
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, discipline, eu_ai_high_risk_system, eu_ai_system, sbdtoe_sbd, slug_threat_modeling, threat, traceability, validation_evaluation]
  glossary_sha256: e2942acbd2b2edf3c869b771d45c241ac7d1bcec155cc8c92f4137310549f312
  translated_at: 2026-12-07T13:20:27Z
  stamped_at: 2026-12-07T13:20:27Z
  reviewed_by: null
---

# Software Architects

## Overview {#visão-geral}

Architects design solutions that **withstand time and threats**.  
They ensure that security principles are embedded in structural decisions from the outset. They apply **secure patterns from the foundation up**.

### Key Responsibilities {#responsabilidades-principais}
- Design solutions with secure patterns (Ch. 04)
- Anticipate risk implications in integrations and data flows
- Ensure architectural consistency across pipelines, IaC and deploys
- Take documented architectural decisions (ADR)
- Own the design rules: they accept the *policies* that check them automatically and approve the exceptions to those rules

### Organisational Context {#contexto-organizacional}
The architects' work supports the *security by design* principles set out in **GDPR** and the **AI Act**, as well as **NIS2** obligations related to planning appropriate technical measures. Without secure architecture, later fixes are costly and ineffective.

## Regulatory Framework {#enquadramento-regulatório}

They give effect to:
- **GDPR** (data protection by design, Article 25) and **AI Act** (high-risk AI systems «designed and developed in such a way that they achieve an appropriate level of accuracy, robustness, and cybersecurity», Article 15(1))
- **NIS2**: Appropriate structural technical measures

---

## Activities by Chapter {#atividades-por-capítulo}

### Ch. 02 - Security Requirements {#cap-02---requisitos-de-segurança}
Review **classification and requirements** whenever a critical integration or relevant structural change occurs.

**User Stories:**
- [US-02: Review upon relevant change](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-02---revisão-por-alteração-relevante) - Update controls and traceability
- [US-22: Assessment of cryptographic exposure](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-22) - Record and transition plan when protection must hold beyond the horizon (`ENC-010`)

### Ch. 03 - Threat Modelling {#cap-03---threat-modeling}
Create the **initial threat model** with DFDs and STRIDE/LINDDUN, validate the architecture by identifying critical threats before design, update the model on significant changes, apply LINDDUN when personal data is processed.

**User Stories:**
- [US-01: Creating the threat model](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-01---criação-do-modelo-de-ameaça) - Risks visible from the outset
- [US-02: Architecture validation with threat modelling](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-02---validação-de-arquitetura-com-threat-modeling) - Identify threats before design
- [US-03: Updating the model after a technical change](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-03---atualização-do-modelo-após-alteração-técnica) - Keep the model valid
- [US-08: Applying LINDDUN when personal data is processed (new)](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-08---aplicação-linddun-quando-existir-tratamento-de-dados-pessoais--novo) - Coverage of GDPR threats

### Ch. 04 - Secure Architecture {#cap-04---arquitetura-segura}
Define **secure architecture principles**, produce the architecture sheet with controls, record decisions (ADR) with their security rationale, review trust boundaries and integrations, synchronise the threat model with decisions, maintain review triggers and the catalogue of secure patterns, specify isolation controls, run threat modelling in the initial design for L2-L3.

**User Stories:**
- [US-01: Defining secure architecture principles and baseline](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-01---definição-de-princípios-e-baseline-de-arquitetura-segura) - Guide technical decisions
- [US-02: Solution sheet with controls and architectural traceability](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-02---ficha-de-solução-com-controlos-e-rastreabilidade-arquitetural) - Secure and scalable solution
- [US-04: Managing architectural decisions (ADR)](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-04---gestão-de-decisões-arquiteturais-adr) - Traceability and consistency
- [US-05: Reviewing trust boundaries and integrations](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-05---revisão-de-fronteiras-de-confiança-e-integrações) - Validate authentication, authorisation, isolation
- [US-09: Threat Modelling ↔ Architecture synchronisation](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-09---sincronização-threat-modeling--arquitetura) - Controls cover threats
- [US-11: “Living architecture” triggers and review discipline](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-11---triggers-de-arquitetura-viva-e-disciplina-de-revisão) - Up-to-date documentation
- [US-13: Secure architecture pattern catalogue (governed reuse)](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-13---catálogo-de-padrões-de-arquitetura-segura-reutilização-governada) - Reuse of validated designs
- [US-02: Solution sheet with controls and architectural traceability](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-02---ficha-de-solução-com-controlos-e-rastreabilidade-arquitetural) - Resilience to overload and failures
- [US-15: Identifying and governing non-deterministic components](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-15---identificação-e-governação-de-componentes-não-determinísticos) - Specify proportionate controls
- [US-19: Bounded swap of cryptographic mechanisms](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-19) - Swap point in an ADR (L2) and swap demonstrated by a test (L3)
- [US-20: Knowledge sources and memory of an agent](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-20) - A single trust boundary for knowledge sources, and governed memory across sessions (with AppSec Engineer)

### Ch. 08 - IaC and Infrastructure {#cap-08---iac-e-infraestrutura}
Collaborate on **environment segregation** with tagging and least-privilege permissions, govern IaC modules from trusted origins.

**User Stories:**
- [US-02: Environment segregation, tagging and minimum permissions](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-02---segregação-de-ambientes-tagging-e-permissões-mínimas) - Isolation and traceability
- [US-04: Governance and trusted origin of modules](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-04---governança-e-origem-confiável-de-módulos) - Prevent the spread of bad practices

### Ch. 11-12 - Deployment and Operations {#cap-11-12---deploy-e-operações}
Support the **resilient design of production environments** with availability and recovery patterns.

---

## Chapter References {#referências-aos-capítulos}

For full context and framing:

- [Ch. 02 - Security Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Ch. 03 - Threat Modelling](/sbd-toe/sbd-manual/threat-modeling/intro)
- [Ch. 04 - Secure Architecture](/sbd-toe/sbd-manual/arquitetura-segura/intro)
- [Ch. 07 - Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro)
- [Ch. 08 - IaC and Infrastructure](/sbd-toe/sbd-manual/iac-infraestrutura/intro)
- [Ch. 11 - Secure Deployment](/sbd-toe/sbd-manual/deploy-seguro/intro)
- [Ch. 12 - Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)
