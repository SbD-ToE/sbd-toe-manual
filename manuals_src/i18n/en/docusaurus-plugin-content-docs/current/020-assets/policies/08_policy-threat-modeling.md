---
id: policy-threat-modeling
title: Threat Modelling Policy
description: Organisational policy that defines the mandatory nature, methodology, execution triggers, formal approval requirements, traceability and management of threat modelling artefacts throughout the lifecycle of applications classified L2 and L3, and the lightweight LINDDUN strand in L1 applications that process personal data.
tags: [policy, threat modeling, STRIDE, LINDDUN, PASTA, ameaças, cap03, cap04, L2, L3, governance, arquitetura, rastreabilidade]
grupo: design-analise
sidebar_position: 8
translation:
  source_locale: pt
  source_path: 020-assets/policies/08_policy-threat-modeling.md
  source_sha256: 4f4219e44f415a4fc3cc30137f422486d196515f94b7caf89edf7c670640d0e5
  source_commit: 493ea79cf8d2998ff84684af84a5cb225e9d4f6e
  target_sha256: 02db3663b3c7f2c59e7a861db004169c9e59770682f4d6cfe496502daab468d4
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, cycle_iteration, gap_family, lifecycle_phase, nist_sp_800_154_title, owasp_threat_modeling_cheat_sheet, requirement_runtime, risk_level, role_tech_lead, sbdtoe_sbd, slug_threat_modeling, threat, traceability]
  glossary_sha256: 78e445fa2fbdd6f3c682cd56ba1f001e4ff0f8508ae242e9e394de4bd8b2b5e5
  translated_at: 2026-12-08T16:50:51Z
  stamped_at: 2026-12-08T16:50:51Z
  reviewed_by: null
---

# Threat Modelling Policy

## 1. Objective {#1-objetivo}

This policy defines the requirements for carrying out **threat modelling** (systematic modelling of threats) in applications classified as L2 or L3. At L1, when the application processes personal data, the LINDDUN strand applies in lightweight form (§3).

Threat modelling is the link between risk classification, security requirements and the controls applied. Without threat modelling, security requirements lose their context and the controls applied no longer have a justified origin, being applied out of habit or convention, with no risk analysis to support them.

The objective of this policy is to ensure that:

- The threats relevant to each application are identified systematically
- Decisions to mitigate, accept or transfer risk are documented and approved
- The threat model remains valid and up to date throughout the lifecycle
- The artefacts produced are traceable, protected and auditable

---

## 2. Scope and applicability {#2-âmbito-e-obrigatoriedade}

| Level | Applicability |
|---|---|
| L1 | Optional; recommended for applications with critical logic or external exposure. With personal data, lightweight LINDDUN mandatory (§3) |
| L2 | Mandatory; review by AppSec independent of the team before go-live |
| L3 | Mandatory; with independent review and formal approval |

---

## 3. Methodologies {#3-metodologias}

The organisation adopts the following methodologies, selected proportionally to the context:

| Methodology | Focus | When to apply |
|---|---|---|
| **STRIDE** | Technical threats (Spoofing, Tampering, Repudiation, Information Disclosure, DoS, Elevation of Privilege) | Exposed applications or those with critical logic - base use at L2 and L3 |
| **LINDDUN** | Privacy threats | Systems with personal data, subject to the GDPR or consent obligations |
| **PASTA** | Modelling based on business risk | Regulated or critical systems, or contexts with high formal demands |

STRIDE is the base methodology at L2 and L3. Whenever personal data exists, LINDDUN is mandatory at all levels: at L1 in lightweight form (the seven categories worked through over the personal-data flows), at L2 and L3 as a formal analysis. At L3 and in regulated systems, PASTA or an equivalent risk-based methodology applies.

---

## 4. When to carry out threat modelling {#4-quando-realizar-threat-modeling}

### 4.1 Mandatory triggers {#41-triggers-obrigatórios}

| Event | Applicability |
|---|:---:|
| Start of a new project or product (L2/L3) | Mandatory |
| New external integration or additional exposure | Mandatory |
| Significant architecture change | Mandatory |
| New type of sensitive data processed | Mandatory |
| Addition of a new user profile with privileges | Mandatory |
| Pentest result revealing a gap in the model | Mandatory |
| Post-incident originating in an unmodelled threat | Mandatory |

The model is updated at most 30 days after the trigger (`THR-006`) and always before the change that gave rise to it is promoted to production.

### 4.2 Periodic cadence {#42-cadência-periódica}

In addition to the triggers, the threat model must be reviewed at a minimum cadence:

| Level | Minimum cadence |
|---|---|
| L2 | Annual or with each major release |
| L3 | Half-yearly or with each major release |

---

## 5. Threat modelling process {#5-processo-de-threat-modeling}

### 5.1 Mandatory steps {#51-passos-obrigatórios}

1. **Define scope and assumptions:** system boundaries, components included, trust assumptions, attacker profiles (including the attacker's use of AI; see [Ch. 03](/sbd-toe/sbd-manual/threat-modeling/addon/metodologias-e-ferramentas#atacante-com-ia))
2. **Create or update the architecture diagram:** DFD (Data Flow Diagram) or equivalent, with explicit trust boundaries
3. **Identify threats:** using the selected methodology (STRIDE, LINDDUN, PASTA)
4. **Assess and prioritise:** impact, likelihood, severity per threat
5. **Decide per threat:** mitigate, accept, transfer or reject, with documented justification
6. **Map to requirements and controls:** link each mitigated threat to the corresponding requirement or control
7. **Approve formally:** by the approval authority appropriate to the risk level
8. **Archive:** approved version with traceability metadata

### 5.2 Minimum model content checklist {#52-checklist-de-conteúdo-mínimo-do-modelo}

- [ ] Scope, assumptions and boundaries documented
- [ ] Architecture diagram with trust boundaries
- [ ] List of threats identified per component/flow
- [ ] Documented decision per threat (mitigate / accept / transfer / reject)
- [ ] Link to security requirements (canonical catalogue IDs or `SEC-Lx-*` tags) for mitigated threats
- [ ] Accepted risks with justification and reference to the risk acceptance process
- [ ] With encrypted or signed data, the [cryptographic threats table](/sbd-toe/sbd-manual/threat-modeling/addon/mapeamento-threats-requisitos#-ameaças-criptográficas) worked through
- [ ] Version, date and person responsible for preparing it
- [ ] Formal approval recorded

---

## 6. Formal approval {#6-aprovação-formal}

The threat model is only valid as a security control when there is documented formal approval.

| Level | Minimum approval required |
|---|---|
| L2 | AppSec Engineer independent of the team + Tech Lead, before go-live |
| L3 | AppSec Engineer + Software Architect + independent review |

The approval must include:
- Confirmation that the scope is correct and complete
- Confirmation that the decisions per threat are technically grounded
- Date and identification of the approver

---

## 7. Update upon technical change {#7-atualização-por-alteração-técnica}

Whenever a significant change occurs, the threat model must be updated before promotion to production and at most 30 days after the trigger (`THR-006`):

- [ ] Significant change identified and documented
- [ ] New or changed threats recorded
- [ ] Mitigation or acceptance decisions updated
- [ ] New version formally approved
- [ ] Link to the commit or PR that gave rise to the change

The CI/CD pipeline must include a gate that checks whether the threat model is up to date with respect to relevant changes. At L2, the gate does not block: it raises an alert and opens the obligation to review the model, within the deadline of `THR-006`. At L3, it blocks promotion when the model is out of date without an approved justification.

---

## 8. Integration with architecture {#8-integração-com-arquitetura}

Threat modelling and secure architecture must be synchronised bidirectionally:

- Architecture decisions must reflect the threats prioritised in the model
- Architectural changes must trigger an update of the threat model where applicable
- Architecture Decision Records (ADR) must reference relevant threats when the decision has a security impact

---

## 9. Protection and retention of artefacts {#9-proteção-e-retenção-dos-artefactos}

Threat modelling artefacts (diagrams, models, decisions) are sensitive assets, because they contain information about the internal architecture, data flows and identified vulnerabilities.

### 9.1 Access control {#91-controlo-de-acesso}

- Access restricted according to the principle of least privilege
- Sharing only with functions that need access to carry out their responsibilities
- Do not publish in public repositories or in systems without access control

### 9.2 Classification {#92-classificação}

| Level | Minimum recommended classification |
|---|---|
| L2 | Confidential - internal to the product and security team |
| L3 | Confidential / Restricted - access limited to AppSec, architecture and management |

### 9.3 Retention {#93-retenção}

| Artefact | Minimum retention |
|---|---|
| Threat model (active version) | While the application is active |
| Approved historical versions | 3 years after replacement |
| Approval records | 1 year (L1), 2 years (L2), 3 years (L3) |
| Associated accepted risks | As per the Residual Risk Acceptance Policy |

---

## 10. Reuse of previous models {#10-reutilização-de-modelos-anteriores}

Reusing a previous threat model as the basis for a new project or review is permitted, provided that:

- [ ] The previous model is explicitly identified as the reference
- [ ] Differences in context, architecture and flows are analysed and documented
- [ ] Inherited critical decisions are explicitly revalidated
- [ ] The reuse is recorded together with the person responsible for the review

A model reused without explicit review does not count as threat modelling, because the original model is not valid for a different context.

---

## 11. Proportionality by level {#11-proporcionalidade-por-nível}

| Requirement | L1 | L2 | L3 |
|---|---|---|---|
| Threat modelling mandatory | Not mandatory (recommended with critical logic or external exposure; lightweight LINDDUN mandatory with personal data) | Mandatory | Mandatory |
| STRIDE as base methodology | Recommended | Mandatory | Mandatory |
| LINDDUN (personal data) | Mandatory (lightweight form) | Mandatory | Mandatory |
| Formal approval | Not applicable | AppSec independent of the team + Tech Lead | AppSec + Architect + independent review |
| Gate in the CI/CD pipeline | Not applicable | Mandatory (non-blocking: alert and review obligation) | Mandatory (blocking) |
| Periodic review | On request | Annual / major release | Half-yearly / major release |
| Artefacts with access control | Recommended | Mandatory | Mandatory |

---

## 12. Responsibilities {#12-responsabilidades}

| Role | Responsibility |
|---|---|
| Software Architect | Lead or coordinate threat modelling; keep the architecture diagram up to date |
| AppSec Engineer | Support threat identification; approve the model; ensure traceability |
| Tech Lead / Developer | Take part in the threat modelling session; implement assigned mitigations |
| DevOps / SRE | Configure the consistency gate in the pipeline; manage protected storage of the artefacts |
| GRC / Compliance | Ensure that all L2/L3 applications have an approved and up-to-date model |

---

## 13. Review and audit of this policy {#13-revisão-e-auditoria-desta-política}

This policy must be reviewed annually or after any of the following events:

- Incident originating in an unmodelled threat
- Update of the reference methodologies (STRIDE, LINDDUN, PASTA)
- Regulatory change with an impact on the mandatory nature of threat modelling

---

## 14. Normative and technical references {#14-referências-normativas-e-técnicas}

| Reference | Relevance |
|---|---|
| SbD-ToE Ch. 03 - Threat Modelling | Methodologies, user stories, artefacts, integration into the SDLC |
| SbD-ToE Ch. 04 - Secure Architecture | Threat modelling ↔ architecture synchronisation |
| SbD-ToE Ch. 02 - Security Requirements | Threat → requirement link |
| STRIDE (Microsoft) | Methodology for categorising technical threats |
| LINDDUN | Privacy threat methodology |
| PASTA | Process for Attack Simulation and Threat Analysis |
| OWASP Threat Modeling Cheat Sheet | Practical implementation guide |
| NIST SP 800-154 | Guide to Data-Centric System Threat Modeling |
| SSDF PW.1 | Threat analysis as the basis for security requirements |
| ISO/IEC 27005 | Information security risk management |
