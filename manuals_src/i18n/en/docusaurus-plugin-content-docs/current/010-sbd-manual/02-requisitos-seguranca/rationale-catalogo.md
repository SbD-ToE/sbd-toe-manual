---
id: rationale-catalogo
title: ℹ️ Rationale
description: Rationale and logical structure of the requirements domains used in the catalogue
tags: [estrutura, requisitos, temas, asvs, rastreabilidade, ia]
sidebar_position: 2
translation:
  source_locale: pt
  source_path: 010-sbd-manual/02-requisitos-seguranca/rationale-catalogo.md
  source_sha256: e66b7235d378ac70aa018e033af873c8c83bf90031446f5645349aa5f45ab967
  source_commit: 7fd0b3744234b3e24673d2986f79b16eafda19ae
  target_sha256: 51fb83d266445f896c530a03a545d58404c1b1af8b9494bffb492ba5a7a1a1da
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, framework_source_corpus, lifecycle_phase, maturity, normative_empirical, practitioner_manual, risk_level, sbdtoe_sbd, traceability, transversal, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 7cefccb946dbb4e5a359f7173db20ae2b65b996ec4aead9e5e446437bbefc4d9
  translated_at: 2026-12-08T12:45:17Z
  stamped_at: 2026-12-08T12:45:17Z
  reviewed_by: null
---

## Rationale for the Structure of the Application Requirements {#rationale-para-a-estrutura-dos-requisitos-aplicacionais}

The definition of the application requirements in this manual follows a structure of 15 domains, identified by the prefix of the requirements (`AUT`, `ACC`, `LOG`, …), created with the aim of offering a comprehensive, practical and risk-proportional approach, suited to applying the principles of *Security by Design* throughout the entire software lifecycle.

This structure seeks to balance normative rigour, practical applicability and technological neutrality, allowing its consistent use in traditional, cloud-native, highly automated or automatic-generation-assisted development contexts.

---

## 🧩 Origin and Foundation {#-origem-e-fundamento}

The structure adopted is based primarily on the OWASP ASVS v5.0 (Application Security Verification Standard) framework, recognised as a global reference for the definition and verification of application security requirements.

However, the version presented here:

- **Incorporates and cross-references requirements** inspired by other maturity and security frameworks, namely:
  - **NIST SP 800-53 Rev. 5**
  - **OWASP SAMM v2**
  - **BSIMM13** (by inference from public sources)
  - **SLSA v1.0**
  - **CIS Controls v8**
- **Groups and adapts ASVS domains** to better reflect the way systems are actually designed, developed, integrated and operated in modern environments.

In this way, the domains cover classic functional and technical security concerns (e.g. authentication, encryption, access control) as well as requirements definition (`REQ`), artefact distribution (`DST`) and development tools (`IDE`). Development practices, supply chain and continuous integration have their own catalogue in the technical chapters.

Notwithstanding this consolidation - which can and should be adapted to each organisation - the manual includes in other chapters requirements specific to each technical domain, such as Secure Architecture, CI/CD, Supply Chain, Infrastructure as Code or Containers.

This chapter deliberately addresses the requirements that can be classified as cross-cutting application security requirements, applicable to a concrete application and proportional to its risk level.

---

## 🧠 Motivations for Adjustments and Consolidation {#-motivações-para-ajustes-e-consolidação}

The domain-based structure was developed on the basis of the following fundamental motivations:

- **Functional clarity**  
  The domains are named so that any technical team can quickly understand their scope and application.

- **Proportionality to risk**  
  All requirements can be classified by application risk level (L1, L2, L3), allowing a graduated and justifiable application.

- **Alignment with real engineering practices**  
  The groupings reflect the way organisations structure teams, processes, pipelines and technical responsibilities.

- **Coverage of what falls outside application frameworks**  
  Domains such as *Threat Modelling*, *SBOM/SCA*, *Secure CI/CD*, *Security Testing* and *Governance* are outside the scope of application verification frameworks such as ASVS, and so they have their own catalogue in the corresponding chapters.

---

## 🤖 Note on Automation and the Use of AI in Development {#-nota-sobre-automação-e-uso-de-ia-no-desenvolvimento}

The domain-based structure does not assume a manual development model, nor does it ignore the growing adoption of automation, advanced pipelines or AI-based assistants in the software engineering process.

However, this pervasiveness does not justify creating new application requirements domains, since:

- automation does not change the nature of application risks;
- security requirements remain valid regardless of how the code is produced;
- the impact of automation manifests itself above all at the level of governance, validation, traceability and evidence.

For this reason, the manual opts to:
- keep the domain-based catalogue stable and technologically neutral;
- explicitly address the use of automation and AI through cross-cutting prescriptions and application rules, documented in annexes and in the lifecycle (e.g. governance of the use of automation, CI/CD gates, mandatory human review).

This decision preserves the longevity and coherence of the model, avoiding dependence on specific technologies.

---

## 🧷 Link to the Chapters of the Manual {#-ligação-aos-capítulos-do-manual}

The requirements domains function as a common basis for the practical application of the following chapters of the manual, making it possible to:

- **Anchor architecture and development decisions in concrete and verifiable security requirements**;
- **Define the minimum security levels expected by application type**, on the basis of its risk classification;
- **Reinforce traceability between requirements, practices, tests and quality control**;
- **Support the threat modelling, onboarding, continuous verification and operational checklist models** presented in the following chapters.

Each domain is linked to the technical chapters that apply it, and the process and platform domains have their own catalogue in those chapters (for example, `DEP` in Chapter 5 and `CIC` in Chapter 7).

> The domain-based structure is also reused in the **practical checklists**, in the **traceability matrices** and in the **coverage of normative frameworks** that accompany this manual.

---
