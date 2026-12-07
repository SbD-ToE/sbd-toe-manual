---
id: product-owner
title: Product Owner (PO)
sidebar_label: 📋 Product Owner (PO)
description: Responsibilities of the Product Owner in SbD-ToE
tags: [product-owner, po, produto, responsabilidades]
sidebar_position: 8
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/roles-responsabilidades/product-owner.md
  source_sha256: 9744d7ace501c95380cc5e85defaaa4e8a1137246d826110e8827078b2bf189b
  source_commit: 4f2546416206eca7f725f6aa11413bd5cbd8e8b8
  target_sha256: 3a6dc699fbdcd30bd5939afbd02b9aee0509a386a6b682b30d0a41883d4ac512
  engine: claude-opus-5-5
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, cycle_iteration, lifecycle_phase, requirement_runtime, role_tech_lead, sbdtoe_sbd, slug_threat_modeling, validation_evaluation]
  glossary_sha256: 172e84b3a7538257ba77637135f25557510c5ba8eb3d99fe3a36b41728f8c544
  translated_at: 2026-12-07T13:20:28Z
  stamped_at: 2026-12-07T13:20:28Z
  reviewed_by: null
---

# Product Owner (PO)

## Overview {#visão-geral}

The Product Owner **balances business and security**, ensuring that security is not seen as a cost but as **value intrinsic to the product**.  
Responsible for prioritising security requirements, validating the impact of architectural decisions and defining the security acceptance criteria of each release.

### Key Responsibilities {#responsabilidades-principais}
- Balance business priorities with security requirements
- Ensure that security stories enter and remain in the backlog
- Approve acceptance criteria that include security
- They define the release acceptance criteria that inform the go/no-go, approved by the roles of Policy 26 §4.1

### Organisational Context {#contexto-organizacional}
The PO supports obligations under **DORA** (integration of security and digital continuity into all products) and **NIS2** (integration of risk management into business processes).

## Regulatory Framework {#enquadramento-regulatório}

Supports:
- **DORA**: Integration of digital resilience into the lifecycle
- **NIS2**: Incorporation of risk management into the business

---

## Activities by Chapter {#atividades-por-capítulo}

### Ch. 01 - Application Classification {#cap-01---classificação-de-aplicações}
Validate **risk classifications** against the product's strategic objectives.

### Ch. 02 - Security Requirements {#cap-02---requisitos-de-segurança}
Select **requirements applicable to the project** in proportion to risk. Ensure that each requirement in the backlog contains clear, testable security acceptance criteria.

**User Stories:**
- [US-01: Selection of requirements by criticality](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-01---seleção-de-requisitos-por-criticidade) - Security proportional to risk
- [US-05: Definition of validation criteria](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-05---definição-de-critérios-de-validação) - Consistent validation
- [US-23: Security specification for implementation by an agent](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-23) - A versioned specification, with the applicable requirements, for each change handed to an agent (with Tech Lead)

### Ch. 03 - Threat Modelling {#cap-03---threat-modeling}
Prioritise **identified threats** according to business impact, optimising mitigation and investment.

**User Stories:**
- [US-06: Business impact validation](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-06---validação-de-impacto-no-negócio) - Optimise mitigation resources

### Ch. 04 - Secure Architecture {#cap-04---arquitetura-segura}
Validate the **impact of architecture requirements** to prioritise mitigation. Manage exceptions with approval and compensating controls.

**User Stories:**
- [US-08: Assessing business impact and prioritising trade-offs](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-08---avaliação-de-impacto-no-negócio-e-priorização-de-trade-offs) - Prioritise mitigation
- [US-10: Managing architectural exceptions with compensating controls](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-10---gestão-de-exceções-arquiteturais-com-controlos-compensatórios) - Balance risk and delivery (with AppSec Engineer)

### Ch. 05 - Dependencies and SBOM {#cap-05---dependências-e-sbom}
Define the **release acceptance criteria** in the face of findings and exceptions; the go/no-go is approved by the roles of Policy 26 §4.1.

### Ch. 07 - Secure CI/CD {#cap-07---cicd-seguro}
Define **release gates** that block insecure versions, ensuring compliance with established thresholds.

### Ch. 11 - Secure Deployment {#cap-11---deploy-seguro}
Define the **release security criteria**; the go and the production deploy are approved by the roles of Policies 26 §4.1 and 25 §4.

### Ch. 13-14 - Training and Governance {#cap-13-14---formação-e-governança}
Ensure that **training and contractual clauses** reflect secure practices and support product decisions.

---

## Chapter References {#referências-aos-capítulos}

For full context and framing:

- [Ch. 01 - Application Classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Ch. 02 - Security Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro)
- [Ch. 03 - Threat Modelling](/sbd-toe/sbd-manual/threat-modeling/intro)
- [Ch. 04 - Secure Architecture](/sbd-toe/sbd-manual/arquitetura-segura/intro)
- [Ch. 05 - Dependencies and SBOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)
- [Ch. 07 - Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro)
- [Ch. 11 - Secure Deployment](/sbd-toe/sbd-manual/deploy-seguro/intro)
- [Ch. 13 - Training and Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/intro)
- [Ch. 14 - Governance and Contracting](/sbd-toe/sbd-manual/governanca-contratacao/intro)
