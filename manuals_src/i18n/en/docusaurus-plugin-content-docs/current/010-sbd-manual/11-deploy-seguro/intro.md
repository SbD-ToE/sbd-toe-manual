---
id: intro
title: Secure Deployment
description: Principles and controls to ensure a secure, validated and traceable deployment process in production environments
tags: [deploy, seguranca, producao, rollback, gates, sdlc]
sidebar_position: 0
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/intro.md
  source_sha256: 539ed3b4c6f16c2f3058f2a5864b99dffb48d12f01ff14a6b8856c64f4ed2341
  source_commit: a2de38796b67661f6be927d90b10c956dfcd1227
  target_sha256: 79fb290e06351689d3cb0492ef190a9db6c4ee3bee6ff6782f3709d6cf9e1b81
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, basilar, chapter_role, como_fazer, cycle_iteration, eu_startups, lifecycle_phase, papel_suporte, practitioner_manual, provenance, role_tech_lead, sbdtoe_sbd, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: ec3a61b32a66165b66f79225119be4bdf3a8e25d63e42db15def74bc015de1c1
  translated_at: 2026-12-08T12:47:39Z
  stamped_at: 2026-12-08T12:47:39Z
  reviewed_by: null
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="operacional" title="Capítulo Operacional">

This chapter is considered **operational** in the *Security by Design – Theory of Everything (SbD-ToE)* model.
Its function is to **apply, automate and validate** practices defined in the foundational chapters, ensuring their continuous and measurable execution.

The operational chapters implement the SbD-ToE in specific technical contexts, translating foundational prescriptions into practices of **verifiable execution**, with **auditable evidence** throughout the software lifecycle.

</ChapterTypeCallout>

# Secure Deployment

## Context and objective {#contexto-e-objetivo}

*Deployment* is one of the most delicate moments of the lifecycle. The application may arrive intact, tested and audited and, even so, lose those guarantees if the transition to production is carried out insecurely.

In the *release* and initial operation phase, a compromise can arise from failures of traceability, absence of *rollback*, excessive permissions, poor secrets management or promotion of artefacts without verifiable provenance.

This chapter establishes the practices that make each *deployment* auditable, reversible and proportional to the application's risk. The security of the *deployment* also includes governance, that is, the ability to explain, before an audit or an incident, who decided, what was approved, what evidence supported the decision and how the integrity of what reached production was guaranteed.

This chapter complements two others:
- **Secure CI/CD** - where the integrity of the *build*, technical traceability and control of the pipeline are guaranteed.  
- **Monitoring and Operations** - where the detection of anomalies, incident response and validation at *runtime* are covered.

---

## 🧭 What it covers technically {#-o-que-cobre-tecnicamente}

The technical scope of secure deployment includes, at least, the following axes:

- Formal approval and automatic *release* *gates*, with criteria defined by severity and criticality (L1–L3).  
- Promotion only from signed artefacts, with verifiable provenance and an associated SBOM.  
- Functional and security validation in *staging* before promotion.  
- Rigorous management of the credentials and secrets used at the moment of *deployment* (least privilege, short duration, auditing).  
- Secure *rollback*, configured and tested periodically.  
- *End-to-end* traceability, making it possible to trace each incident back to the original *commit* and artefact.  
- Post-*deployment* monitoring, to assess health and integrity in good time and support containment decisions.

These elements must be applied as a coherent set of controls, because the robustness of the process results from the complementarity between prevention (*gates* and provenance), detection (monitoring), containment (*rollback* and *feature flags*) and audit (traceability and evidence).

---

## Automation and Governance in Deployment {#-automação-e-governação-no-deploy}

Secure *deployment* combines extensive automation with explicit governance, and distinguishes two types of decision.

### Deterministic Decisions (Sovereign Automation) {#decisões-determinísticas-automação-soberana}

When criteria are **objective, reproducible and context-free**, automation may operate without human intervention:

- **Technical gates**: SCA or an image scanner detects a critical CVE → automatic block
- **Provenance**: Invalid artefact signature → automatic rejection
- **Automatic rollback**: Error metric >threshold → immediate rollback
- **Secret scanning**: Credential detected → build interrupted

**Principle**: deterministic automation may operate without human approval when the criteria are formally defined and versioned.

### Non-Deterministic Decisions (Mandatory Governance) {#decisões-não-determinísticas-governação-obrigatória}

Non-deterministic automation must not operate without human governance.

When decisions involve **context, trade-offs or heuristics**, they require human validation and traceability:

- **Exceptions to findings**: Non-applicable CVE → AppSec approves + justification + time validity
- **Go/no-go approval**: Residual risk accepted → approvers of Policy 26 §4.1 (Tech Lead; + AppSec Engineer at L2; + CISO, or Security Officer by delegation from the CISO, at L3, in three-role approval), with the Product Owner's criteria + evidence
- **Database rollback**: Migration reversible but with data loss → SRE + Management decide

**Principle**: every non-deterministic decision requires:
- **Who** (responsible role)
- **When** (timestamp + validity)
- **Why** (technical justification)
- **Evidence** (auditable documentation)

**Principle**: at the default level (AP1), non-deterministic decisions are not automated. Automation may assist, and the decision stays with a person, with validation, approval and traceability. With appetite AP2 or AP3 declared and the preparation it requires, decisions are taken by pre-approved criteria, with the person where the level places them: in sampling and exceptions at AP2, in the criteria and the mandate at AP3. Governance decisions (classifying, approving exceptions, accepting risk) always stay with a person ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).

### Automation Guardrails {#guardrails-de-automação}

Even automated decisions have explicit limits for irreversible actions:

| Action | Limit | Reason |
|------|--------|-------|
| Automatic rollback | Up to version N-1 only (the Manual's choice) | Prevent cascading rollbacks |
| Data purge | Always manual + approval | Irreversible |
| Permission changes | Always manual + review | High lateral impact |
| Secret injection | Approved environments only | Prevent leakage of secrets |

**Principle**: automation must not execute irreversible actions or actions with critical lateral impact without human intervention. Even in deterministic contexts, high-risk actions require approval.

The boundary is that of the [sensitive classes of the appetite](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis): irreversible in fact (purge, destruction, public release), identities and permissions, network, security configuration, which always keep human intervention, at any level of appetite. A promotion or a *deploy* that the tested automatic *rollback* undoes is not irreversible for this purpose: with appetite AP3 declared and its preparation, it follows the pre-approved criteria.

---

## 🔐 Exception Management {#-gestão-de-exceções}

Exceptions to automatic gates (e.g. non-applicable CVE, SAST false positive) follow a formal process:

1. **Exception template** (versioned in the repo):
   ```yaml
   exception_id: EX-2026-001
   finding_id: SAST-SQL-001
   justification: "Query parametrizada, não-vulnerável"
   approved_by: "AppSec Engineer (email@example.com)"
   approved_date: "2026-01-04"
   expiration_date: "2026-03-05"  # Tecto da Política 05 §7 (p. ex. 60 dias em L2, Low/Medium)
   evidence: "link/to/code-review-PR-123"
   ```

2. **Approver by severity**: the approval authority of [Policy 05 §6](/sbd-toe/assets/policies/policy-gestao-excecoes#6-alçadas-de-aprovação-por-nível-e-severidade), by level and by severity (at L3, Critical is not acceptable as an exception).

3. **Time validity**: Exceptions expire automatically (ceilings of Policy 05 §7: L1 90 days; L2 60 days (Low/Medium) and 30 days (High); L3 30 days (Low/Medium) and 14 days (High); Critical 7 days with a remediation plan, not acceptable at L3)

4. **Reassessment**: Before expiry, a new analysis is mandatory

---

## 🧪 Practical prescription {#-prescrição-prática}

In a mature organisation, *deployment* works as a repeatable mechanism of validation and risk containment, with objective evidence.

- **What to do**  
  Ensure that all *deployments* occur only from trusted artefacts, pass through *gates* and validations in *staging*, and have an operational *rollback* ready.

- **How to do it**  
  Automate pipelines with versioned configuration, apply the principle of least privilege, rehearse *rollback* at a defined cadence and integrate *deployment* telemetry with monitoring and incident response.

- **When**  
  At each *release*, on relevant infrastructure/configuration changes and whenever an incident requires containment or rollback.

- **Why**  
  Because *deployment* is the point where a failure can have an immediate impact on availability, integrity and exposure. These practices align with reference controls (e.g. NIST SSDF in validation and verification; SLSA in provenance), and support the typical demands of frameworks and cybersecurity obligations applicable to software in production.

---

## 👥 Roles involved {#-papéis-envolvidos}

Secure *deployment* requires coordination between several roles:

- **Dev** → ensures that the artefact is ready, versioned and documented.  
- **QA/Testing** → runs functional and security validations in *staging*.  
- **AppSec** → defines *gates*, criteria and the exceptions process with traceability and time validity.  
- **DevOps / SRE** → runs pipelines, prepares *rollback* and ensures technical traceability and evidence.  
- **Tech Lead** → approves the *go/no-go* and the production *deployment*, together with the other approvers for the level (Policies 26 §4.1 and 25 §4).  
- **Product Owner** → defines the release acceptance criteria; residual risk is accepted by the approval authority of Policy 03 §7.

It is this distribution of responsibilities that allows each *deployment* to withstand operational failures and regulatory scrutiny.

---

## 📜 Relevant Organisational Policies {#-políticas-organizacionais-relevantes}

| Policy | Mandatory? | Application | Minimum content |
|----------|--------------|-----------|-----------------|
| [Secure Deployment Policy](/sbd-toe/assets/policies/policy-deploy-seguro) | Yes | DevOps / SRE + AppSec | Promotion only of artefacts with verified provenance (hash at L1; signature at L2/L3) and traceable; security *gates* at all levels; validation in staging at L2/L3; evidence |
| [Release Approval Policy](/sbd-toe/assets/policies/policy-aprovacao-release) | Yes | Tech Lead + AppSec (approval); Product Owner (criteria) | Formal *gates*; criteria by criticality; recorded, time-limited exceptions |
| [Rollback Policy](/sbd-toe/assets/policies/policy-rollback) | Yes | DevOps / SRE | *Rollback* defined by type, tested periodically, with evidence |
| [Post-Deployment Monitoring Policy](/sbd-toe/assets/policies/policy-monitorizacao-pos-deploy) | Yes at L2/L3; recommended at L1 | DevOps / SRE | Metrics/alerts; correlation with *deployment* events; response process |
| [Structured Logging Policy](/sbd-toe/assets/policies/policy-logging-estruturado) | Yes | DevOps / SRE + AppSec | Mandatory security events; structured format; retention; correlation with *deployment* events |

In the printed version, consult the **Manual's Organisational Policies Annex**, where these policies are consolidated on a cross-cutting basis.
