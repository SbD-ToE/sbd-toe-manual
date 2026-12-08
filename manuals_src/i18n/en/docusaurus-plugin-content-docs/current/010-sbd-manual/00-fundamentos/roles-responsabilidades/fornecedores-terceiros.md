---
id: fornecedores-terceiros
title: Suppliers / Third Parties
sidebar_label: 🤝 Suppliers / Third Parties
description: Responsibilities of Suppliers and Third Parties in the SbD-ToE
tags: [fornecedores, terceiros, supply-chain, responsabilidades]
sidebar_position: 13
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/fornecedores-terceiros.md
  source_sha256: c61e6c037a7910f015a9d669ca13876e8e2b07dac6038619c5c051cbbfed7c08
  source_commit: 36f7e8b138b448a52466485cd98a89ff1e128440
  target_sha256: 243d83eeb860ae5857408328b1a6ee389fc879c2d9a141a21ecb3f725c0545a1
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, practitioner_manual, role_rh_peopleops, sbdtoe_sbd, traceability, validation_evaluation]
  glossary_sha256: cce649bf48194189ace57f6dd8b3c2913977fd9a2833a2525a6df3c0f00050ad
  translated_at: 2026-12-08T12:44:24Z
  stamped_at: 2026-12-08T12:44:24Z
  reviewed_by: null
---

# Suppliers / Third Parties

## Overview {#visão-geral}

Suppliers and third parties are part of the chain of responsibility and lie outside the Manual's domain of prescription.  
The Manual tells the organisation what it must require, verify and record; it does not tell the supplier how to work, and what is required of the supplier is in the contract. A supplier that adopts SbD-ToE will find its own practices here.

The boundary follows the process: whoever is contracted to work inside the organisation's repositories, pipelines and environments operates inside its process, and the practices apply to them as to any team (Ch. 14, US-15 to US-20).

### Key Responsibilities {#responsabilidades-principais}
- Comply with contractual security clauses (Ch. 14)
- Deliver an up-to-date SBOM and evidence of compliance
- Ensure that external components meet security requirements
- Submit to periodic validation

### Organisational Context {#contexto-organizacional}
They are critical for NIS2 and DORA, which mandate explicit management of the digital supply chain (Art. 21 NIS2, Art. 28-30 DORA) and continuous assessment of third parties.

## Regulatory Framework {#enquadramento-regulatório}

Supply chain management is an explicit requirement in:
- **NIS2**: Art. 21 - Supply chain cybersecurity risk management measures
- **DORA**: Art. 28-30 - Management of third-party ICT risk

---

## Activities by Chapter {#atividades-por-capítulo}

What the organisation requires, verifies and records, per chapter:

### Ch. 05 - Dependencies and SBOM {#cap-05---dependências-e-sbom}
The organisation requires an up-to-date SBOM for the components delivered and verifies it at acceptance, to maintain complete traceability of the chain.

### Ch. 08-09 - IaC and Containers {#cap-08-09---iac-e-containers}
The organisation requires vulnerability validation and digital signature on the IaC modules and images supplied, and verifies them before promotion.

### Ch. 13 - Training and Onboarding {#cap-13---formação-e-onboarding}
The organisation requires and records the minimum training before granting access to systems or data (NIS2/DORA compliance): mandatory from L2; recommended at L1, with a mandatory statement of responsibility.

**User Stories:**
- [US-13: Operationalising Third-Party Training](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle#us-13---operacionalização-de-formação-de-terceiros) - Receive mandatory training (GRC / Compliance / Executive Management responsible for ensuring it)

### Ch. 14 - Governance and Contracting {#cap-14---governança-e-contratação}
The organisation sets the contractual security clauses, validates the supplier before onboarding, monitors compliance throughout the contract and carries out formal offboarding at the end.

**User Stories:**
- [US-03: Continuous validation of suppliers](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-03---validação-contínua-de-fornecedores) - GRC validates compliance
- [US-15: Technical Preparation and Validation of Contractors Before Access](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso) - Security Champion + HR / People Operations carry out the preparation
- [US-17: Secure Offboarding of Contractors and Supplier Termination](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-17---offboarding-seguro-de-contractors-e-rescisão-de-fornecedores) - Security Champion + HR / People Operations + DevOps / SRE carry out the offboarding
- [US-14: Continuous reassessment and rotation of suppliers post-onboarding](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-14---reavaliação-contínua-e-rotação-de-fornecedores-pós-onboarding) - Undergo reassessment
- [US-18: Continuous Monitoring of Supplier Compliance (Alerts and Escalation)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-18---monitorização-contínua-de-conformidade-de-fornecedores-alertas-e-escalação) - Allow monitoring (AppSec Engineer / Operations (Ops) carry it out)
- [US-16: Mandatory Training Track Before Access (Contractors)](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-16---trilho-de-formação-obrigatória-pré-acesso-contractors) - Complete the training before access (CISO / Training Manager responsible for executing it)

---

## Chapter References {#referências-aos-capítulos}

For full context and framing:

- [Ch. 05 - Dependencies and SBOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)
- [Ch. 08 - IaC and Infrastructure](/sbd-toe/sbd-manual/iac-infraestrutura/intro)
- [Ch. 09 - Containers and Images](/sbd-toe/sbd-manual/containers-imagens/intro)
- [Ch. 13 - Training and Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Ch. 14 - Governance and Contracting](/sbd-toe/sbd-manual/governanca-contratacao/intro)
