---
id: appsec-engineer
title: AppSec Engineer
sidebar_label: 🔐 AppSec Engineer
description: Responsibilities of the AppSec Engineer in the SbD-ToE
tags: [appsec, seguranca, vulnerabilidades, responsabilidades]
sidebar_position: 5
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/appsec-engineer.md
  source_sha256: c9ea75b79bff6a2a8b25d0aeade5a293f025e0fe8c3b5d4f90b3d3d24b6bea67
  source_commit: 493ea79cf8d2998ff84684af84a5cb225e9d4f6e
  target_sha256: ae3791fe41f443a48f8b1d1fb010f484a41a66decafab626aecc3eb8f85cbd78
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, avaliacao, chapter_role, cycle_iteration, framework_source_corpus, lifecycle_phase, mapping, provenance, risk_level, sbdtoe_sbd, slug_threat_modeling, traceability, trilho_formativo, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: abeb937c29bf97f98717dc68883846b85170bb5a4944c1d028c4af0accb5b180
  translated_at: 2026-12-08T16:50:40Z
  stamped_at: 2026-12-08T16:50:40Z
  reviewed_by: null
---

# AppSec Engineer

## Overview {#visão-geral}

The AppSec Engineer links standards to technical execution. They turn regulatory obligations into concrete, auditable controls proportionate to risk, and follow their application throughout the whole lifecycle.

### Key Responsibilities {#responsabilidades-principais}
- Translate standards and regulations into technical requirements
- Facilitate threat modelling sessions and architecture reviews
- Define secure development guidelines
- Support audits and produce security evidence

### Organisational Context {#contexto-organizacional}
They act as the link between technical teams and governance, ensuring the traceability required by NIS2 and DORA. Without AppSec, security policies become detached from technical reality.

## Regulatory Framework {#enquadramento-regulatório}

Essential for:
- **NIS2**: Traceability and vulnerability management
- **DORA**: Supplier governance and operational resilience
- **GDPR**: Security by design and privacy by default

---

## Activities by Chapter {#atividades-por-capítulo}

### Ch. 01 - Application Classification {#cap-01---classificação-de-aplicações}
Review the criticality classification whenever relevant technical changes occur or at a fixed cadence (L1 yearly, L2 half-yearly, L3 quarterly). Verify that expected threats are covered by the controls applied.

**User Stories:**
- [US-03: Review upon relevant change (event-based)](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-03---revisão-por-alteração-relevante-event-based) - Keep the classification up to date
- [US-07: Periodic Time-Based Review of the Classification (Mandatory Cadence)](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-07---revisão-periódica-time-based-da-classificação-cadência-obrigatória) - Fixed cadence per level
- [US-06: Threat mapping by risk level](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-06---mapeamento-de-ameaças-por-nível-de-risco) - Validate the adequacy of controls

### Ch. 02 - Security Requirements {#cap-02---requisitos-de-segurança}
Establish and maintain a security requirements catalogue, versioned and auditable throughout the SDLC.

**User Stories:**
- [US-08: Project requirements catalogue (creation and maintenance)](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-08---catálogo-de-requisitos-do-projeto-criação-e-manutenção) - Consistent and traceable application
- [US-22: Assessment of cryptographic exposure](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-22) - Record and transition plan when protection must hold beyond the horizon (`ENC-010`)

### Ch. 03 - Threat Modelling {#cap-03---threat-modeling}
Document and formally approve residual risks identified in threat modelling, ensuring transparent and auditable decisions.

**User Stories:**
- [US-04: Formal justification of accepted risk](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-04---justificação-formal-de-risco-aceite) - Transparent decisions
- [US-16: Threat Model of the Software Factory](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-16) - Threat model of the factory, condition for the AP2/AP3 appetite (with DevOps / SRE)

### Ch. 04 - Secure Architecture {#cap-04---arquitetura-segura}
Review architecture designs to ensure compliance with established security patterns.

**User Stories:**
- [US-03: Formal review of the architectural design](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-03---revisão-formal-do-design-arquitetural) - Validate technical compliance
- [US-20: Knowledge sources and memory of an agent](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-20) - Knowledge sources and memory of agents in the *threat model* and in the *eval suite* (with Software Architects)

### Ch. 05 - Dependencies and SBOM {#cap-05---dependências-e-sbom}
Run automatic SCA in pipelines and formalise CVE exceptions with explicit governance. Audit manually copied libraries.

**User Stories:**
- [US-03: Automatic SCA with gates](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-03---sca-automático-com-gates) - Detect CVEs before production
- [US-04: Formal, temporary CVE exceptions](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-04---exceções-a-cves-formais-e-temporárias) - Residual risk governance
- [US-09: Periodic Audit of Manually Copied Libraries](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-09---auditoria-periódica-de-bibliotecas-copiadas-manualmente) - Blocking in CI/CD

### Ch. 06 - Secure Development {#cap-06---desenvolvimento-seguro}
Validate external dependencies, record technical exceptions, review guidelines quarterly, define L1-L3 validation profiles, detect dangerous patterns automatically.

**User Stories:**
- [US-03: Dependency Management in Code](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-03---gestão-de-dependências-no-código) - Reduce supply chain risk
- [US-05: Management of Technical Exceptions](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-05---gestão-de-exceções-técnicas) - Traceability and review
- [US-07: Governance and Curation of Guidelines](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-07---governação-e-curadoria-de-guidelines) - Formal governance
- [US-10: Validation Profiles by Risk Level (L1–L3)](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-10---perfis-de-validação-por-nível-de-risco-l1l3) - Adequacy to risk
- [US-13: Validation of Dangerous Patterns and Anti-patterns](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-13---validação-de-padrões-perigosos-e-anti-patterns) - Blocking with educational feedback

### Ch. 07 - Secure CI/CD {#cap-07---cicd-seguro}
Apply distinct gates per L1-L3 and ensure container/SBOM scanners in pipelines. Run DAST in staging.

**User Stories:**
- [US-07: Gates by risk (signal/decision separation)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-07---gates-por-risco-separação-sinaldecisão) - Proportionate security
- [US-08: Extended coverage (containers and SBOM)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-08---cobertura-ampliada-containers-e-sbom) - Containers and SBOM
- [US-11: Dynamic security testing (DAST)](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-11---testes-de-segurança-dinâmicos-dast) - Behavioural validation
- [US-24: Agent that changes the pipeline or its own *guardrails*](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-24) - Sensitive class: human review; agent without direct write access

### Ch. 08 - IaC and Infrastructure {#cap-08---iac-e-infraestrutura}
Govern IaC modules from trusted origins, apply automatic policy enforcement, audit drift periodically.

**User Stories:**
- [US-04: Governance and trusted origin of modules](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-04---governança-e-origem-confiável-de-módulos) - Reduce supply chain risk
- [US-08: Automatic policy enforcement](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-08---enforcement-automático-de-políticas) - Systematic compliance
- [US-11: Detection and correction of drift](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-11---deteção-e-correção-de-drift) - IaC vs infrastructure coherence

### Ch. 09 - Containers and Images {#cap-09---containers-e-imagens}
Digitally sign all images with verifiable provenance. Monitor container behaviour at runtime.

**User Stories:**
- [US-03: Signing and provenance verification of images](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-03---assinatura-e-verificação-de-proveniência-de-imagens-com-cosign-e-rekor) - Integrity and origin
- [US-05: Runtime Monitoring and Incident Response](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-05---monitorização-e-resposta-a-incidentes-em-runtime) - Detection of suspicious events

### Ch. 10 - Security Testing {#cap-10---testes-de-segurança}
Define a testing strategy per application proportionate to risk. Centralise findings on a unified platform and automate delivery to the teams.

**User Stories:**
- [US-01: Formal testing strategy per application](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-01---estratégia-formal-de-testes-por-aplicação) - Coverage proportionate to risk
- [US-10: Centralised Findings Management with Triage and SLA](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-10---gestão-centralizada-de-findings-com-triagem-e-sla) - Unified platform
- [US-11: Automatic Feedback of Findings to Teams](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-11---feedback-automático-de-findings-às-equipas) - Contextualised delivery
- [US-23: Confirming detection during security testing](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-23---confirmar-a-deteção-durante-os-testes-de-segurança) - Detection report with SecOps

### Ch. 11 - Secure Deployment {#cap-11---deploy-seguro}
Define automatic gates and thresholds for deployment. Run technical validation with conditional gates by risk.

**User Stories:**
- [US-03: Approval gates in deployment](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-03---gates-de-aprovação-no-deploy) - Block insecure releases
- [US-11: Pre-deployment technical validations with conditional gates](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-11---validações-técnicas-pré-deploy-com-gates-condicionais) - Proportionate technical validation

### Ch. 12 - Monitoring and Operations {#cap-12---monitorização-e-operações}
Define critical security events and metrics. Classify monitoring domains, correlate multi-source events, tune alerts, apply controls proportionate to risk.

**User Stories:**
- [US-02: Definition of critical events and metrics](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-02---definição-de-eventos-e-métricas-críticas) - Coverage of relevant risks
- [US-06: Classification and Coverage of Monitoring Domains](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-06---classificação-e-cobertura-de-domínios-de-monitorização) - Proportionate coverage
- [US-09: Event Correlation and Behavioural Detection](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-09---correlação-de-eventos-e-deteção-comportamental) - Detection of suspicious patterns
- [US-10: Alert Validation and Tuning](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-10---validação-e-tuning-de-alertas) - Reduce false positives
- [US-11: Proportionality of Controls by Risk (L1–L3) and Domains](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-11---proporcionalidade-de-controlos-por-risco-l1l3-e-domínios) - Balance cost and coverage

### Ch. 13 - Training and Onboarding {#cap-13---formação-e-onboarding}
Provide continuous training per profile, run code clinics, keep training tracks up to date, apply training proportionate to risk, implement validation quizzes, define the DoD per format.

**User Stories:**
- [US-02: Continuous training per profile](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-02---formação-contínua-por-perfil) - Kept current with recent practices
- [US-06: Structured and Recurring Code Clinics](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-06---code-clinics-estruturadas-e-recorrentes) - Continuous learning
- [US-09: Maintenance and Updating of Training Tracks](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-09---manutenção-e-atualização-de-trilhos-formativos) - Reflect current practices
- [US-10: Training Tracks Proportional to Risk (L1–L3)](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-10---trilhos-formativos-proporcionais-por-risco-l1l3) - Adequacy to context
- [US-12: Knowledge Validation via Structured Quizzes](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-12---validação-de-conhecimento-via-quizzes-estruturados) - Auditable record of competence
- [US-15: Delivery Formats and DoD per Format](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-15---formatos-de-entrega-e-dod-por-formato) - Consistency and quality

### Ch. 14 - Governance and Contracting {#cap-14---governança-e-contratação}
Aggregate practices in an organisational dashboard, review exceptions periodically, maintain the compliance repository, run periodic validation, formalise governance with delegated authority levels, maintain the centralised checklist, monitor suppliers.

**User Stories:**
- [US-04: Organisational traceability](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-04---rastreabilidade-organizacional) - Visibility and measurement
- [US-07: Continuous cycle of exception review and reassessment](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-07---ciclo-contínuo-de-revisão-e-reavaliação-de-exceções) - Validate mitigations
- [US-08: Compliance repository per application (systematic control)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-08---repositório-de-conformidade-por-aplicação-controlo-sistemático) - Facilitate audits
- [US-10: Periodic validation of applications (compliance cycle)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-10---validação-periódica-de-aplicações-ciclo-de-conformidade) - Detect deviations
- [US-13: Systematic and periodic control per SbD-ToE chapter](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-13---controlo-sistemático-e-periódico-por-capítulo-sbd-toe) - Actual status of all practices
- [US-18: Continuous Monitoring of Supplier Compliance (Alerts and Escalation)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-18---monitorização-contínua-de-conformidade-de-fornecedores-alertas-e-escalação) - Real-time event detection
- [US-23: Coordinated vulnerability disclosure](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-23---divulgação-coordenada-de-vulnerabilidades) - Published channel and external reports with deadlines
- [US-24: Cryptographic dependencies on suppliers and external services](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-24) - Owner and interface of each external dependency; CBOM or cryptographic declaration from the supplier at L3

---

## Chapter References {#referências-aos-capítulos}

For full context and framing:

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
