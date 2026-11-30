---
id: auditores
title: Internal and External Auditors
sidebar_label: 📋 Internal and External Auditors
description: Responsibilities of Auditors in the SbD-ToE
tags: [auditores, auditoria, compliance, responsabilidades]
sidebar_position: 14
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/auditores.md
  source_sha256: 5b69f7ac86f6608d09df3ab7cef5bace231d95c81d813025f08c1af57d57e5e4
  source_commit: ab0e9e052026b460346119034c613ffca94c4259
  target_sha256: b7472132eda3934ba9316bc0ea5c46df38201f48127906bb50ecb7490b84d70e
  engine: claude-opus-5-5
  prompt_sha256: 08d32de4a4f6d574fc1f0eafc6b83ac308535546bb6b11a18a339b25053005c0
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, framework_source_corpus, papel_suporte, sbdtoe_sbd, slug_threat_modeling, traceability, transversal, validation_evaluation]
  glossary_sha256: 649602109eacbf6444eeb295a5ab4f2a0e33156323faa4ee57819449ff1b7bc5
  translated_at: 2026-11-27T19:36:43Z
  stamped_at: 2026-11-27T19:36:43Z
  reviewed_by: null
---

# Internal and External Auditors

## Overview {#visão-geral}

Auditors **validate the effective application of the practices** described in the SbD-ToE.  
They verify risk classifications, traceability, evidence of application, and alignment with regulatory requirements across all chapters.

### Key Responsibilities {#responsabilidades-principais}
- Validate the effective application of the prescribed practices
- Assess risk classifications, requirements, traceability and evidence
- Produce independent reports and improvement recommendations
- Do not audit processes, controls or decisions they took part in: the auditor and the audited function are different people
- Attest compliance before the authorities

### Organisational Context {#contexto-organizacional}
They are essential instruments for demonstrating compliance to supervisory authorities, as required by **NIS2**, **DORA**, **GDPR** and **ISO 27001**.

## Regulatory Framework {#enquadramento-regulatório}

They are formal instruments for demonstrating compliance to the authorities:
- **NIS2**: Security and compliance audits
- **DORA**: Resilience testing and third-party audits
- **GDPR**: Data protection audits
- **ISO 27001/27002**: ISMS audits

---

## Activities by Chapter {#atividades-por-capítulo}

### Cross-cutting - All Chapters {#transversal---todos-os-capítulos}
Validate **evidence of practice application**, verify **traceability of decisions** (ADR, exceptions, risk acceptances), confirm **alignment with regulatory requirements** (NIS2, DORA, GDPR, SSDF, ISO 27001).

**Associated requirements:**
- [US-12: Traceability and Compliance with Regulations (SSDF, NIS2, ISO 27001)](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-12---rastreabilidade-e-conformidade-com-regulações-ssdf-nis2-iso-27001) - GRC / Compliance documents, Auditors validate

### Ch. 01 - Application Classification {#cap-01---classificação-de-aplicações}
Verify **risk classifications** and their adequacy to the technical and business context. Validate governance KPIs.

**Associated requirements:**
- [Classification governance KPIs](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle) - GRC / Compliance consolidates, Auditors validate
- [Formal organisational policies](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle) - Executive Management publishes, Auditors validate application

### Ch. 02 - Security Requirements {#cap-02---requisitos-de-segurança}
Validate the **implementation of requirements per level** (L1/L2/L3), verify traceability requirements → controls → evidence.

### Ch. 07 - Secure CI/CD {#cap-07---cicd-seguro}
Validate **commit → pipeline → release traceability**, verify exception management.

**Associated requirements:**
- [US-09: End-to-end traceability (commit→pipeline→release)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-09---rastreabilidade-ponta-a-ponta-commitpipelinerelease) - GRC / Compliance traces, Auditors validate
- [US-10: Exception management (controlled bypass)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-10---gestão-de-exceções-bypass-controlado) - GRC / Compliance manages, Auditors validate

### Ch. 08 - IaC and Infrastructure {#cap-08---iac-e-infraestrutura}
Validate **file → resource → environment traceability**, verify change windows and approvals, validate formal exceptions.

**Associated requirements:**
- [US-07: File → resource → environment traceability](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-07---rastreabilidade-ficheiro--recurso--ambiente) - GRC / Compliance documents, Auditors validate
- [US-13: Change window and approvals by role](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-13---janela-de-mudança-e-aprovações-por-papel) - GRC / Compliance defines, Auditors validate
- [US-14: Formal exceptions in IaC](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-14---exceções-formais-em-iac) - GRC / Compliance / AppSec Engineer manage, Auditors validate

### Ch. 14 - Governance and Contracting {#cap-14---governança-e-contratação}
Audit **exception documentation**, verify **formal approvals**, validate **contractual compliance with suppliers**, verify complete traceability.

**Associated requirements:**
- [US-08: Compliance repository per application (systematic control)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-08---repositório-de-conformidade-por-aplicação-controlo-sistemático) - AppSec Engineer / Scrum Master / Team Lead maintain, Auditors validate
- [US-10: Periodic validation of applications (compliance cycle)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-10---validação-periódica-de-aplicações-ciclo-de-conformidade) - AppSec Engineer / GRC / Compliance carry out, Auditors validate
- [US-13: Systematic and periodic control per SbD-ToE chapter](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-13---controlo-sistemático-e-periódico-por-capítulo-sbd-toe) - AppSec Engineer / Scrum Master / Team Lead maintain, Auditors use

---

## Chapter References {#referências-aos-capítulos}

Auditors use every chapter as a source of evidence:

- [Ch. 01 - Application Classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Ch. 02 - Security Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Ch. 03 - Threat Modelling](/sbd-toe/sbd-manual/threat-modeling/intro)
- [Ch. 04 - Secure Architecture](/sbd-toe/sbd-manual/arquitetura-segura/intro)
- [Ch. 05 - Dependencies and SBOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)
- [Ch. 06 - Secure Development](/sbd-toe/sbd-manual/desenvolvimento-seguro/intro)
- [Ch. 07 - Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro)
- [Ch. 08 - IaC and Infrastructure](/sbd-toe/sbd-manual/iac-infraestrutura/intro)
- [Ch. 09 - Containers and Images](/sbd-toe/sbd-manual/containers-imagens/intro)
- [Ch. 10 - Security Testing](/sbd-toe/sbd-manual/testes-seguranca/intro)
- [Ch. 11 - Secure Deployment](/sbd-toe/sbd-manual/deploy-seguro/intro)
- [Ch. 12 - Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)
- [Ch. 13 - Training and Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Ch. 14 - Governance and Contracting](/sbd-toe/sbd-manual/governanca-contratacao/intro)
