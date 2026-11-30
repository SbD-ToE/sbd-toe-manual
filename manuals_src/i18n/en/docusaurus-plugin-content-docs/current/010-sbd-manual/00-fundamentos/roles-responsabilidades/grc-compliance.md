---
id: grc-compliance
title: GRC / Compliance
sidebar_label: 📑 GRC / Compliance
description: Responsibilities of GRC/Compliance in SbD-ToE
tags: [grc, compliance, governance, responsabilidades]
sidebar_position: 11
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/grc-compliance.md
  source_sha256: 0c3eee3053e91048ad3a1e6f0c7a44c1797e40f73b07fc81593437d8e0c6a244
  source_commit: ab0e9e052026b460346119034c613ffca94c4259
  target_sha256: c927587dc9556b429fc57cc82fa44c49e8903f961db438314a3339e3796c867e
  engine: claude-opus-5-5
  prompt_sha256: 08d32de4a4f6d574fc1f0eafc6b83ac308535546bb6b11a18a339b25053005c0
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [capacitacao, chapter_role, cycle_iteration, maturity, papel_suporte, sbdtoe_sbd, traceability, transversal, validation_evaluation]
  glossary_sha256: 1771415114ed3ca33d72ec4ca162a082ea67e5f924208d1186db3d7fd36e7ad4
  translated_at: 2026-11-27T19:36:46Z
  stamped_at: 2026-11-27T19:36:46Z
  reviewed_by: null
---

# GRC / Compliance

## Overview {#visão-geral}

GRC ensures that **internal practices are aligned with external standards and regulations**.  
It coordinates audits, maintains residual-risk documentation, manages exceptions and provides the documentary evidence required by NIS2, DORA and GDPR.

### Key Responsibilities {#responsabilidades-principais}
- Ensure traceability to standards (SSDF, ISO) and regulations (NIS2, DORA, GDPR, AI Act)
- Monitor exceptions and ensure residual-risk documentation
- Coordinate internal and external audits
- Link technical requirements to legal obligations

### Organisational Context {#contexto-organizacional}
GRC is the guarantor of the **documentary evidence** required by NIS2 (audit, reporting) and DORA (operational resilience and third-party management). Without GRC, there is no demonstration of compliance.

## Regulatory Framework {#enquadramento-regulatório}

Provides the documentary evidence required by:
- **NIS2**: Audits, reporting, traceability
- **DORA**: Resilience, third-party governance, testing
- **GDPR**: Demonstration of compliance (*accountability*)

---

## Activities by Chapter {#atividades-por-capítulo}

### Ch. 01 - Application Classification {#cap-01---classificação-de-aplicações}
Record **residual risk** after applying controls, record acceptances with an explicit TTL, and consolidate monthly/quarterly KPIs on classification and exceptions.

**User Stories:**
- [US-04: Residual risk analysis](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-04---análise-de-risco-residual) - Substantiate acceptance decisions
- [US-08: Residual risk acceptance proportionate to the classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-08---aceitação-de-risco-com-ttl-e-revalidação-obrigatória) - Avoid permanent exceptions
- [Classification governance KPIs](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle) - Demonstrate maturity

### Ch. 02 - Security Requirements {#cap-02---requisitos-de-segurança}
Publish the policy for applying requirements and provide training (with Executive Management / CISO).

**User Stories:**
- [US-13: Policy, Training and Operational Procedures](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-13---política-formação-e-procedimentos-operacionais) - Clear procedures (with Executive Management / CISO)

### Ch. 07 - Secure CI/CD {#cap-07---cicd-seguro}
Trace **commit → pipeline → release** to support audits. Ensure that exceptions are recorded, approved and temporary.

**User Stories:**
- [US-09: End-to-end traceability (commit→pipeline→release)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-09---rastreabilidade-ponta-a-ponta-commitpipelinerelease) - Support audits
- [US-10: Exception management (controlled bypass)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-10---gestão-de-exceções-bypass-controlado) - Avoid technical debt

### Ch. 08 - IaC and Infrastructure {#cap-08---iac-e-infraestrutura}
Map **IaC file → resource → environment** to validate impact and traceability. Ensure change windows and approvals by role. Record exceptions with a deadline and countermeasures.

**User Stories:**
- [US-07: File → resource → environment traceability](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-07---rastreabilidade-ficheiro--recurso--ambiente) - Validate impact (with Auditors)
- [US-13: Change window and approvals by role](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-13---janela-de-mudança-e-aprovações-por-papel) - Reduce operational risk (with Auditors)
- [US-14: Formal exceptions in IaC](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-14---exceções-formais-em-iac) - Avoid structural debt (with AppSec Engineer)

### Ch. 12 - Monitoring and Operations {#cap-12---monitorização-e-operações}
Measure **incident MTTD and MTTR**. Document compliance between controls and regulatory requirements (SSDF, NIS2, ISO 27001).

**User Stories:**
- [US-05: Effectiveness metrics (MTTD/MTTR)](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-05---métricas-de-eficácia-mttdmttr) - Evaluate effectiveness
- [US-12: Traceability and Compliance with Regulations (SSDF, NIS2, ISO 27001)](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-12---rastreabilidade-e-conformidade-com-regulações-ssdf-nis2-iso-27001) - Demonstrate alignment (with Auditors)
- [US-20: Incident post-mortem](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-20---post-mortem-de-incidente) - Root cause and review of the affected artefacts

### Ch. 13 - Training and Onboarding {#cap-13---formação-e-onboarding}
Measure **upskilling KPIs**, run incident simulations, ensure minimum training for third parties, and define and collect KPIs.

**User Stories:**
- [US-05: Measuring training effectiveness](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-05---medição-de-eficácia-da-formação) - Evaluate impact in audit
- [US-08: War Room and Incident Simulations](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-08---war-room-e-simulações-de-incidentes) - Validate processes (with Executive Management)
- [US-14: Upskilling KPIs and Reporting (GRC)](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-14---kpis-de-capacitação-e-reporte-grc) - Report compliance (with Executive Management)
- [US-13: Operationalising Third-Party Training](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-13---operacionalização-de-formação-de-terceiros) - NIS2/DORA (with Executive Management)

### Ch. 14 - Governance and Contracting {#cap-14---governança-e-contratação}
Validate **suppliers continuously**, run periodic compliance validations, and formally validate employee onboarding.

**User Stories:**
- [US-03: Continuous supplier validation](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-03---validação-contínua-de-fornecedores) - Contractual compliance
- [US-10: Periodic validation of applications (compliance cycle)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-10---validação-periódica-de-aplicações-ciclo-de-conformidade) - Detect deviations (with AppSec Engineer)

### Cross-cutting - All Chapters {#transversal---todos-os-capítulos}
Link **technical requirements to legal obligations** (NIS2, DORA, GDPR, AI Act). Coordinate audits and maintain documentary traceability.

---

## Chapter References {#referências-aos-capítulos}

For full context and framing:

- [Ch. 01 - Application Classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Ch. 02 - Security Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Ch. 04 - Secure Architecture](/sbd-toe/sbd-manual/arquitetura-segura/intro)
- [Ch. 07 - Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro)
- [Ch. 08 - IaC and Infrastructure](/sbd-toe/sbd-manual/iac-infraestrutura/intro)
- [Ch. 09 - Containers and Images](/sbd-toe/sbd-manual/containers-imagens/intro)
- [Ch. 12 - Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)
- [Ch. 13 - Training and Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Ch. 14 - Governance and Contracting](/sbd-toe/sbd-manual/governanca-contratacao/intro)
