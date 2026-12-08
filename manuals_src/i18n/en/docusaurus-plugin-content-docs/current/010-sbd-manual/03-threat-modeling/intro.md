---
id: intro
title: Chapter 3 - Threat Modelling
description: Structured identification, analysis and mitigation of threats during the development lifecycle
tags: [threat-modeling, stride, linddun, requisitos, mitigacao, risco, arquitetura, SAMM, SSDF, SLSA, DSOMM]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/03-threat-modeling/intro.md
  source_sha256: fdf0b1b1bc55b2cf08e7dbb963e2a79b8ef0e2542d22e3b788e7d20bf7f091df
  source_commit: 493ea79cf8d2998ff84684af84a5cb225e9d4f6e
  target_sha256: c9edbe6528aae045ab416caf2b1e1456d472e10d00e0a1176a1e11fe2b5898fe
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [basilar, chapter_role, cycle_iteration, framework_source_corpus, papel_suporte, plain_rag, practitioner_manual, requirement_runtime, risk_level, sbdtoe_sbd, slug_threat_modeling, threat, traceability, validation_evaluation]
  glossary_sha256: e8aae862a7e3c7af3e775d6a3081850f1a15c6b17db9df5ab37e72c69f270d62
  translated_at: 2026-12-08T16:50:50Z
  stamped_at: 2026-12-08T16:50:50Z
  reviewed_by: null
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="basilar" title="Capítulo Basilar">

This chapter is considered **foundational** in the *Security by Design - Theory of Everything (SbD-ToE)* model.
Its application is **mandatory** to guarantee the coherence, traceability and effectiveness of the remaining security practices: at L2 and L3 in its full form, and at L1 in the light LINDDUN analysis when the application processes personal data (`THR-003`).

The absence or partial application of Threat Modelling compromises the **formal link between risk, architecture and requirements**, making a consistent adoption of SbD-ToE unfeasible.

</ChapterTypeCallout>

# Chapter 3 - Threat Modelling

## 1. 🧭 What it covers technically {#1--o-que-cobre-tecnicamente}

**Threat Modelling** is the practice that makes it possible to anticipate real threats before implementation, on the basis of the application's architecture, data flows and risk context. It is treated as a structured decision process, subject to human validation and with the production of verifiable evidence. The absence of a threat from a model does not prove that it does not exist, and for that reason the risks of omission and bias must be explicitly assumed and mitigated.

In SbD-ToE, Threat Modelling is the **formal origin of the mitigation requirements**, directly linking:
- the risk classification (Ch. 1),
- the security requirements (Ch. 2),
- and the architecture decisions (Ch. 4).

This chapter covers:

- The systematic integration of threat modelling into the development lifecycle
- Structured threat analysis methods (STRIDE, LINDDUN, PASTA)
- Creation and maintenance of architecture-based threat models (DFDs, trust boundaries)
- Identification of relevant technical and business threats
- Explicit derivation of requirements and controls from the identified threats
- Traceability between threat → requirement → mitigation → validation
- Controlled reuse of models in standardised architectures
- **Extension to AI/ML systems** — systems with artificial intelligence components (LLMs, predictive models, RAG, autonomous agents) require extended threat modelling with specific adversarial threats (model poisoning, prompt injection, data exfiltration, AI supply chain compromise) catalogued in MITRE ATLAS and NIST AI 100-2; see [Methodologies — §AI/ML](./addon/metodologias-e-ferramentas#ai-ml) and requirement [THR-008](./addon/catalogo-requisitos-threat-modeling)
- **The development cycle with agents and the attacker who uses AI** — when agents build the software, the factory itself is modelled as a system ([factory model](./addon/metodologias-e-ferramentas#fabrica), US-16); AI used by attackers changes the assumptions of the exercise ([the attacker who uses AI](./addon/metodologias-e-ferramentas#atacante-com-ia))

---

## 2. 🧪 Practical prescription: what, who, how, when, why and to what end {#2--prescrição-prática-o-quê-quem-como-quando-porquê-e-para-quê}

### 🔐 Threat Modelling as the link between risk, architecture and control {#-threat-modeling-como-elo-entre-risco-arquitetura-e-controlo}

Threat modelling links risk classification, architecture and controls: it is from it that security requirements receive their context, and the controls applied the justification of their origin.

### 📌 What must be done {#-o-que-deve-ser-feito}

- Carry out threat modelling on the basis of the **application's risk level**
- Model data flows and trust boundaries on the basis of architecture artefacts
- Identify relevant threats using recognised models
- Associate each threat with:
  - one or more mitigation requirements,
  - technical or organisational controls,
  - and validation criteria
- Document decisions, accepted risks and future actions
- Validate the threat model as part of the architecture review

### ⚙️ How it must be done {#️-como-deve-ser-feito}

- Use clear, versioned diagrams (DFDs, context diagrams)
- Apply methodologies such as STRIDE, LINDDUN or PASTA proportionally
- Integrate the exercise into existing rituals (design review, technical refinement)
- Create traceable backlog items for each relevant mitigation
- Align the derived requirements with the Requirements Catalogue (Ch. 2)
- Reuse models only when the architecture and the context are equivalent

> Specialised tools support the process, without replacing human analysis or technical validation.

### 📆 When to apply {#-quando-aplicar}

- At the start of relevant projects or epics
- Before external integrations, exposures or architectural changes
- Whenever the application is classified as **L2 or L3**
- Whenever changes occur that may alter the threat profile

### 👥 Who is involved {#-quem-está-envolvido}

| Role/Function              | Main responsibilities                                   |
|---------------------------|----------------------------------------------------------------|
| Software Architects / DevOps / SRE   | Facilitate the process and keep the models up to date           |
| Development Team | Explain flows, logic and attack surfaces                |
| Security / AppSec        | Identify relevant threats, vectors and attack techniques   |
| Product Owner / Business   | Validate the impact, priority and acceptability of the risk          |

---

## 3. ⚠️ Caveats and limitations {#3-️-caveats-e-limitações}

A model that is too abstract no longer serves for deciding, and documentation that is not versioned loses operational value. Automated tools do not capture the business context, and an exercise with no link to requirements and the backlog has no effect on what is built.

---

## 4. 💡 Examples and reuse {#4--exemplos-e-reutilização}

- Examples of applying STRIDE by architecture type
- Examples of privacy-focused threat modelling (LINDDUN)
- Examples of integration with supporting tools (e.g. IriusRisk)

---

## 5. 🔍 What more can be done (and why) {#5--o-que-pode-ser-feito-mais-e-porquê}

- Create internal libraries of reusable threats by system type
- Integrate threat modelling with validation pipelines and architecture gates
- Use the history of incidents and findings to enrich the models
- Train technical facilitators for iterative, lightweight sessions

---

## 🧩 Links to other chapters {#-ligações-a-outros-capítulos}

| Chapter | Technical relationship |
|---------|-----------------|
| Ch. 1 – Application Criticality Classification | Determines when threat modelling is mandatory |
| Ch. 2 – Security Requirements | Receives requirements derived from the threats |
| Ch. 4 – Secure Architecture | Primary source of the modelled artefacts |
| Ch. 7 – Secure CI/CD | Supports traceability and validation |
| Ch. 10 – Security Testing | Validates derived requirements |

---

> 📌 This chapter is mandatory for L2 and L3 applications, and at L1 for the light LINDDUN analysis when there is personal data (`THR-003`). It is the mechanism that guarantees that security requirements respond to real threats and that the architecture is assessed before the application reaches production.

---

## 📜 Relevant Organisational Policies {#-políticas-organizacionais-relevantes}

| Policy | Mandatory? | Application | Minimum content |
|----------|--------------|-----------|------------------|
| [Threat Modelling Policy](/sbd-toe/assets/policies/policy-threat-modeling) | ✅ Yes (L2–L3; at L1, light LINDDUN when there is personal data) | AppSec, Architecture | Mandatory methodology, scope, minimum artefacts, traceability and cadence |

[📎 See the details of the policies recommended for this chapter](./policies-relevantes)  
For the printed version, see the **manual's Organisational Policies Annex**.
