---
id: intro
title: Application Criticality Classification
description: Determining the criticality of applications in order to apply proportionality in security controls
tags: [base, classificacao, risco, proporcionalidade, ciclo-vida]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/01-classificacao-aplicacoes/intro.md
  source_sha256: 32e87fc808ab2812986ee656248dd8f3232d680d4bedc20073bec1fc241c9009
  source_commit: 256f441240c3cf9fd9940af614a2f6c31f68c120
  target_sha256: 5482dd86c443498d9a60890c6dc0d9286f6084f080956335944f54bf50b9dd59
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [basilar, chapter_role, cra_pde, cycle_iteration, dora_financial_entity, eu_ai_high_risk_system, eu_ai_system, eu_startups, evidenciabilidade, lifecycle_phase, mapping, normative_empirical, papel_suporte, piso_limiar, practitioner_manual, risk_level, role_tech_lead, sbdtoe_sbd, traceability]
  glossary_sha256: 33121594d33a3bd66ccfc6844d488004ef2db461f18960700a9e5adabc6e1a5a
  translated_at: 2026-12-08T12:44:59Z
  stamped_at: 2026-12-08T12:44:59Z
  reviewed_by: null
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="basilar" title="Capítulo Basilar">

This chapter is considered foundational in the *Security by Design – Theory of Everything (SbD-ToE)* model.
Its application is mandatory to guarantee the coherence, traceability and effectiveness of the remaining security practices.

The foundational chapters constitute the technical and methodological foundation of the model.
The absence or partial application of any one of them compromises the overall integrity of SbD-ToE, making the coherent adoption of the operational and governance practices unfeasible.

</ChapterTypeCallout>

# Application Criticality Classification

This chapter defines how to classify applications according to their criticality, so that security requirements, controls, validations and evidence are applied proportionally throughout the whole lifecycle.

In SbD-ToE, classification characterises application risk well enough to support consistent technical and organisational decisions; the technologies and tools used are not, in themselves, the object of the classification.

Automation and decision-support tools (including AI) are part of the SDLC and enter the classification whenever they change the exposure, the data, the impact or the way decisions and validations are made. Their presence does not create new risk categories; it influences the internal attributes of the risk and, therefore, the controls needed.

The chapter proposes a simple, low-cost classification model, suited to most application contexts. The organisation may, however, opt for an existing alternative model (for example DRP/BIA or another formal risk analysis method), provided that it can map its results to the application development context.

The chapter has two objectives: to classify applications consistently, so that proportionality is adequate, and to provide clear and traceable mechanisms for doing so, without depending on heavy processes or specific tools.

> 📌 Criticality classification is the entry point for the chapters:  
> [Chapter 02 – Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro),  
> [Chapter 04 – Architecture](/sbd-toe/sbd-manual/arquitetura-segura/intro),  
> [Chapter 07 – CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro) and  
> [Chapter 10 – Testing](/sbd-toe/sbd-manual/testes-seguranca/intro).

---

## 🧠 Conceptual note: risk and attributes {#-nota-conceptual-risco-e-atributos}

SbD-ToE treats risk as a single concept, regardless of its technical or procedural origin.  
What varies are the attributes of the risk - such as origin, mechanism, detectability, reproducibility and evidentiability - which directly influence the applicable requirements and controls.

> 📌 See: [Risk Attributes](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/atributos-risco)

---

## 🧭 Note: regulatory context {#-nota-contexto-regulatório}

Risk level L1–L3 measures the application's own risk. Independently of it, the application may be under a regime that makes some requirements mandatory at any level: a financial entity under DORA, a product with digital elements under the CRA or a high-risk AI system under the AI Act, for example. For this reason, the classification record also declares the applicable regulatory contexts, with the evidence that grounds them, and reviews them at the same points at which it reviews the classification.

The requirement catalogues do not change with the regime. What each context requires above the level (each floor, with the Article that grounds it) is in the normative cross-check, on each regulation's “Applicable requirements” page.

> 📌 See: [Normative cross-check](/sbd-toe/cross-check-normativo/intro)

---

## 🧪 Practical prescription: what, who, how, when, why and to what end {#-prescrição-prática-o-quê-quem-como-quando-porquê-e-para-quê}

### 📌 What must be done {#-o-que-deve-ser-feito}

1. Classify the application according to exposure, sensitive data and impact, as proposed in the manual, or adopt another equivalent model;
2. Explicitly consider how automation and decision support (incl. AI) influence the relevant risk attributes;
3. Document the classification, the assumptions and the evidence used;
4. Apply minimum controls based on the level assigned;
5. Review the classification at key points of the lifecycle;
6. Apply formal criteria for risk acceptance, where necessary.

---

### ⚙️ How it must be done {#️-como-deve-ser-feito}

- Use the [Classification Model](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/modelo-classificacao-eixos);  
- Or an alternative model adopted by the organisation (e.g. [Adoption of DRP/BIA](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/adopcao-drp-bia));  
- Where automated/assistive tooling exists (incl. AI), assess its impact on the risk attributes and calibrate E/D/I accordingly;  
- Incorporate the [Risk Classification Lifecycle](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/ciclo-vida-risco);  
- Apply the [Risk Acceptance Criteria](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco);  
- Consider real threats through the [Threat Mapping by Risk Level](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/mapeamento-ameacas-risco);  
- Record decisions in a versioned repository, a risk tool or traceable documentation.

---

### 📆 When to apply {#-quando-aplicar}

- During the initial phase of the project or the definition of the architecture;
- Whenever there are relevant changes: new functionality, data, exposure or integrations;
- When automation/assistance mechanisms (incl. AI) with an impact on the risk attributes are introduced or changed;
- At major releases or critical milestones (e.g. production);
- After relevant security incidents;
- Periodically, in accordance with Policy 04 (annual at L1, half-yearly at L2, quarterly at L3), and at each architecture review or security roadmap review.

---

### 👥 Who is involved and how {#-quem-está-envolvido-e-como}

| Role                | Contribution                                                                 |
| -------------------- | -------------------------------------------------------------------------- |
| Developer / Tech Lead | Propose the classification, identify relevant changes                    |
| AppSec Engineer      | Validate the model applied, adjust the risk level, apply the matrix             |
| Software Architects | Review technical implications, flows and exposure                            |
| Product Owner / Executive Management | Approve risk acceptance, assess the impact of exceptions        |
| GRC / Compliance     | Ensure traceability and normative alignment                           |
| QA                   | Validate compliance with the requirements per risk level before go-live       |

> ✅ *All contributions must be recorded and versioned for traceability and audit purposes.*

---

### 🎯 Why / To what end {#-porquê--para-quê}

- Guarantee proportionality in the security controls applied;
- Reduce costs by avoiding over-protection or unnecessary exposure;
- Support normative compliance and audits;
- Inform strategic decisions (roadmap, budgeting, outsourcing);
- Promote continuous improvement and risk visibility.

> 📌 The minimum controls of each level are in the requirements catalogues; see  
> [Minimum Controls by Risk Level](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/matriz-controlos-por-risco).

---

## 🧪 Risk Classification Lifecycle {#-ciclo-de-vida-da-classificação-de-risco}

Risk classification is a continuous process and must be reviewed:

- On changes to architecture, exposure, data or automation/assistance;
- Before critical releases;
- Periodically (annual at L1, half-yearly at L2, quarterly at L3, under Policy 04);
- After relevant incidents or detections.

> 📌 See: [Risk Classification Lifecycle](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/ciclo-vida-risco)

This continuous reassessment ensures that the controls applied remain proportional and up to date.

---

## ✅ Risk Acceptance Criteria {#-critérios-para-aceitação-de-risco}

Not every identified risk requires additional mitigation. Some may be formally accepted, provided that they meet clear criteria:

- Compatibility with the application's L1–L3 level;
- Residual value within the defined thresholds;
- Sufficient evidence of the controls applied;
- Formal documentation of the decision and of the review deadline.

> 📌 See: [Risk Acceptance Criteria](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)

---

## 🛡️ Mapping Threats to Risks {#️-mapeamento-de-ameaças-a-riscos}

To ensure that the classification reflects the technical reality, it is essential to map known threats (e.g. STRIDE, MITRE ATT&CK) to the adopted risk model.

> 📌 See: [Threat Mapping by Risk Level](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/mapeamento-ameacas-risco)

---

## 📜 Relevant Organisational Policies {#-políticas-organizacionais-relevantes}

The practical application of this chapter requires formal policies that ensure standardisation, traceability and governance of risk:

| Policy                                        | Mandatory? | Application                                | Minimum expected content                                                             |
| ----------------------------------------------- | ------------ | ---------------------------------------- | ------------------------------------------------------------------------------------ |
| [Application Risk Classification Policy](/sbd-toe/assets/policies/policy-classificacao-risco) | ✅ Yes        | All projects and product teams   | Classification model; moments of application; formal record.                      |
| [Residual Risk Acceptance Policy](/sbd-toe/assets/policies/policy-aceitacao-risco)         | ✅ Yes        | Security, management, product owners      | Acceptance criteria; those responsible; validity; traceable evidence.                |
| [Periodic Risk Review Policy](/sbd-toe/assets/policies/policy-revisao-periodica-risco)          | ✅ Yes        | The whole organisation                       | Minimum frequency; mandatory triggers; documentation.                              |
| [Traceability and Audit Policy](/sbd-toe/assets/policies/policy-rastreabilidade)         | ✅ Yes        | All projects (inventory at all levels, `CLA-008`) | Versioning; link to architecture, requirements and controls.                        |

> 📌 See the details in the **manual's policy annex**.
