---
id: baseline
title: Minimum Cross-Cutting Obligations
sidebar_label: 🛡️ Mandatory Baseline
description: The hard core of practices that every application must meet, regardless of risk level
tags: [obrigacoes, baseline, minimo, must, nis2, dora, gdpr]
sidebar_position: 4
translation:
  source_locale: pt
  source_path: 010-sbd-manual/00-fundamentos/baseline.md
  source_sha256: 435ad72235cbf17d9f0ae472857f33512fab98dd83f0b2ff3824d6d1f867212a
  source_commit: 0658b1136140a7e38ba20db6be14263e6337c0fd
  target_sha256: ecf1fc762a045711ea8bf571c16aa7225af5d54fbf744968f5a9dab324e82206
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, cycle_iteration, gdpr_security_of_processing, layer, lifecycle_phase, mapping, maturity, normative_empirical, papel_suporte, piso_limiar, piso_relacao, practitioner_manual, requirement_runtime, risk_level, role_juridico, sbdtoe_sbd, traceability, transversal, validation_evaluation]
  glossary_sha256: 38766f355aa21dcc0365555d485925c76e432f649c04835403ca6bb9543cdeac
  translated_at: 2026-12-08T12:44:12Z
  stamped_at: 2026-12-08T12:44:12Z
  reviewed_by: null
---

# Minimum Cross-Cutting Obligations

Software security needs a common minimum floor that does not depend on the criticality of each application. Without it, each team decides for itself: some apply robust practices, others none, and the whole becomes inconsistent and hard to audit.

The **minimum cross-cutting obligations** are therefore the base of SbD-ToE. They add to L1–L3 proportionality as a uniform layer: whatever the application, an elementary set of controls is always in place.

These obligations apply to the code and to the application, and also to the processes, pipelines, environments, automations and external integrations that take part in the software lifecycle.

Not applying a minimum obligation is a formal organisational decision, which must be explicitly justified, approved and traceable in accordance with the SbD-ToE governance model (Ch. 14).

---

## 🎯 The Hard Core: 8 Cross-Cutting Obligations {#-o-núcleo-duro-8-obrigações-transversais}

Regardless of the risk level, **every application** must implement:

### 1️⃣ **Criticality Classification** (Ch. 01) {#1️⃣-classificação-da-criticidade-cap-01}
**What**: Before any development starts, classify the risk level of the application (L1, L2, L3).

**Why**: Without classification there is no way to determine which practices to apply, and the decision on security investment becomes arbitrary.

**Responsible**: Product Owner, Software Architect, CISO

**Regulations**: NIS2 (risk assessment), DORA (criticality classification)

---

### 2️⃣ **Minimum Security Requirements** (Ch. 02) {#2️⃣-requisitos-mínimos-de-segurança-cap-02}
**What**: Define and trace a minimum set of security requirements that the application must meet.

**Why**: Explicit requirements allow DevOps and QA to validate the implementation; without them, security remains undefined.

**Responsible**: Product Owner, AppSec, QA

**Regulations**: NIS2 (technical measures), GDPR (data protection by design)

---

### 3️⃣ **Explicit Dependency Management** (Ch. 05) {#3️⃣-gestão-explícita-de-dependências-cap-05}
**What**: Maintain an up-to-date inventory of all critical dependencies (frameworks, libraries, systems). Include versions and vulnerability alerts.

**Why**: Unmanaged or outdated dependencies bring known vulnerabilities that remain unfixed, one of the basic failures that incident reports describe again and again (see [Real Incident Studies](#estudos-de-incidentes-reais)). The inventory is also the basis for incident response.

**Responsible**: DevOps, Developers, AppSec

**Regulations**: NIS2 (supply chain risk), DORA (vendor management)

---

### 4️⃣ **Basic Coding Guidelines and Automated Validation** (Ch. 06) {#4️⃣-coding-guidelines-básicas-e-validação-automática-cap-06}
**What**: Apply a minimum set of secure coding guidelines (e.g. avoid injection, validate inputs, use secure hashing). Configure automated SAST (Static Application Security Testing) on every build.

**Why**: Guidelines and SAST combined detect part of the trivial vulnerabilities early; the operational cost and the limits of detection are described in [Pragmatism and Universal Application](#-pragmatismo-e-aplicação-universal).

**Responsible**: Developers, AppSec, DevOps

**Regulations**: GDPR (security by design), NIS2 (technical measures)

---

### 5️⃣ **CI/CD Pipelines with Minimum Checks** (Ch. 07) {#5️⃣-pipelines-cicd-com-verificações-mínimas-cap-07}
**What**: Run CI/CD pipelines with minimum security gates (SAST, dependency scanning, secret scanning). Never deploy without validations.

**Why**: Automated pipelines apply the same checks to every change, without depending on a manual step that may be forgotten. These checks can be fully automated, provided the execution and blocking criteria are objective, deterministic and auditable. Automated validation replaces human approval when the owner of that approval has accepted it as sufficient and deterministic; whatever deviates from it goes back to that owner as an exception.

**Responsible**: DevOps, AppSec

**Regulations**: NIS2 (change control), DORA (change management)

---

### 6️⃣ **Essential Logging and Monitoring** (Ch. 12) {#6️⃣-registo-e-monitorização-essencial-cap-12}
**What**: Enable minimum logging on every service (authentication events, critical changes, errors), in a structured format persisted outside the instance (`OPS-001`). From L2, correlate logs at a central point and monitor for anomalies.

**Why**: Logs are the foundation of incident detection and of regulatory accountability.

**Responsible**: DevOps, Operations, CISO

**Regulations**: NIS2 (incident logging), DORA (monitoring), GDPR (audit trails)

---

### 7️⃣ **Initial Security Training** (Ch. 13) {#7️⃣-formação-inicial-em-segurança-cap-13}
**What**: Ensure that every team member (Developers, QA, DevOps, etc.) receives mandatory initial training in software security, aligned with their roles.

**Why**: The controls in the other chapters assume people who know them and know how to apply them, and initial training gives each role that starting point.

**Responsible**: CISO, Security Champion, Executive Management

**Regulations**: NIS2 (competence), DORA (staff training)

---

### 8️⃣ **Minimum Security Clauses for Suppliers** (Ch. 14) {#8️⃣-cláusulas-mínimas-de-segurança-em-fornecedores-cap-14}
**What**: Include minimum security clauses in contracts with suppliers/third parties (commitment to data responsibility, right of audit, incident notification).

**Why**: Suppliers and third parties with access to data, code or systems bring risk that the organisation does not control directly. Without contractual clauses, there is no way to demand compliance with them.

**Responsible**: GRC, CISO, Legal

**Regulations**: NIS2 (supply chain), DORA (vendor management), GDPR (data processors)

---

## 📊 Coverage Map {#-mapa-de-cobertura}

| Obligation | Chapter | Responsible | Validation |
|-----------|----------|-------------|-----------|
| 1. Classification | 01 | Product Owner / Software Architect | Approver by level (`CLA-002`) |
| 2. Requirements | 02 | AppSec / Product Owner | QA / GRC |
| 3. Dependencies | 05 | DevOps / Developers | SCA tools / AppSec |
| 4. Coding Guidelines | 06 | Developers | SAST tools / Code review |
| 5. CI/CD Gates | 07 | DevOps | Automated pipelines |
| 6. Logging | 12 | DevOps / Operations | Monitoring tools / Auditors |
| 7. Training | 13 | CISO / Security Champion | Attendance records |
| 8. Contracts | 14 | GRC / Legal | Contract review / Auditors |

---

## 💡 Technical and Scientific Rationale {#-racional-técnico-científico}

The definition of these minimum obligations rests on:

### Studies of Real Incidents {#estudos-de-incidentes-reais}
Published incident reports, such as the Verizon DBIR and the ENISA Threat Landscape, repeatedly describe incidents that stem from basic failures: compromised credentials, known vulnerabilities left unpatched, missing logging. They are context for the choice of these obligations, not proof of their effectiveness; each edition's figures apply to the population and period that edition studies.

### OWASP Top 10 {#owasp-top-10}
The minimum obligations address the categories of the OWASP Top 10 (2021 edition), without guaranteeing that they prevent them:
- **A01 Broken Access Control** → Clear requirements (obligation 2)
- **A02 Cryptographic Failures** → Requirements and coding guidelines (2, 4)
- **A03 Injection** → Coding guidelines and SAST in the pipeline (4, 5)
- **A04 Insecure Design** → Requirements and risk classification (1, 2); threat modelling (Ch. 03) goes deeper
- **A05 Security Misconfiguration** → Guidelines and pipeline checks (4, 5)
- **A06 Vulnerable and Outdated Components** → Dependency management (3)
- **A07 Identification and Authentication Failures** → Requirements (2)
- **A08 Software and Data Integrity Failures** → Pipeline checks (5)
- **A09 Security Logging and Monitoring Failures** → Logging and monitoring (6)
- **A10 SSRF** → Requirements and guidelines (2, 4); threat modelling (Ch. 03) goes deeper

### Maturity Models {#modelos-de-maturidade}
The practices in these obligations correspond to baseline practices of the maturity models used as reference (OWASP SAMM, BSIMM). This is a correspondence of content, not a measurement: the Manual does not claim that all mature organisations share them.

---

## ⚖️ Baseline vs. Proportionality (L1–L3) {#️-baseline-vs-proporcionalidade-l1l3}

The minimum obligations do not replace L1–L3 proportionality; they add to it.

```
┌──────────────────────────────────────┐
│   8 Obrigações Mínimas (SEMPRE)      │
├──────────────────────────────────────┤
│  L1 (Baixo Risco)                    │
│  - Mínimos acima + validações básicas│
├──────────────────────────────────────┤
│  L2 (Risco Moderado)                 │
│  - Mínimos + práticas robustas       │
│  - Threat modeling, security reviews │
├──────────────────────────────────────┤
│  L3 (Risco Crítico)                  │
│  - Mínimos + aplicação integral      │
│  - Red teaming, auditorias rigorosas │
└──────────────────────────────────────┘
```

What changes between levels is the intensity, depth and formalisation; the baseline is cross-cutting and applies at all of them.

---

## 🔄 Pragmatism and Universal Application {#-pragmatismo-e-aplicação-universal}

There is also a reason of efficiency: in many cases, applying certain practices to every application takes less work than discussing them case by case.

### Practical Examples {#exemplos-práticos}

**SAST in every repository**  
→ There are open-source tools with no licence cost; the operational cost (configuration, triage of results, maintenance) is always there.  
→ Catches part of the trivial defects early; the false-positive rate depends on the tool, the configuration and the code.

**Automated dependency scanning in pipelines**  
→ A standard job in every project simplifies the policy.  
→ Avoids the library-by-library discussion over whether each one is critical.

**Logging and monitoring by default**  
→ From L2, enabling collectors on all services makes audits easier.  
→ Provides the basis for detecting incidents; how fast they are detected depends on monitoring and response.

**Minimum contract templates**  
→ Applying the same clauses to every supplier reduces negotiation and keeps the legal position consistent.

---

## 📋 Implementation Checklist {#-checklist-de-implementação}

For each application, validate:

- [ ] **Classification (L1/L2/L3)** documented and approved
- [ ] **Minimum security requirements** defined and traced
- [ ] **SBOM/dependency inventory** up to date
- [ ] **SAST configured** and integrated into CI/CD
- [ ] **Dependency scanning active** with alerts
- [ ] **Coding guidelines** distributed to the team
- [ ] **CI/CD gates** implemented (SAST, deps, secrets)
- [ ] **Minimum logging** implemented, structured and persisted outside the instance (centralised from L2)
- [ ] **Essential monitoring** active from L2 (critical alerts and anomaly detection; `OPS-005`, `LOG-007`)
- [ ] **Security training** completed by everyone
- [ ] **Contractual clauses** in force with suppliers

---

## 🔗 Regulatory Alignment {#-alinhamento-regulatório}

The 8 obligations contribute to several regimes; they are not equivalent to compliance with any of them. Obligation-by-obligation coverage, with what the Manual covers, the declared gaps and what is out of scope, is on the [normative cross-check](/sbd-toe/cross-check-normativo/intro) pages.

### NIS2 (Directive on Network and Information Security) {#nis2-directive-on-network-and-information-security}
- They contribute to the technical measures of Art. 21 (logging, monitoring, vulnerability management, risk assessment). See the [NIS2 cross-check](/sbd-toe/cross-check-normativo/nis2/intro).

### DORA (Digital Operational Resilience Act) {#dora-digital-operational-resilience-act}
- Obligations 5 to 8 contribute most (pipeline, logging, training, suppliers). See the [DORA cross-check](/sbd-toe/cross-check-normativo/dora/intro).

### GDPR (General Data Protection Regulation) {#gdpr-general-data-protection-regulation}
- Obligations 2, 4 and 6 contribute most, to data protection by design and security of processing. See the [GDPR cross-check](/sbd-toe/cross-check-normativo/gdpr/intro).

### PCI-DSS (Payment Card Industry) {#pci-dss-payment-card-industry}
- Used as a reference, with no published cross-check and no requirement-by-requirement mapping. There is thematic overlap with several of the standard's requirements; that is not compliance.

### **ISO/IEC 27001** {#isoiec-27001}
- Used as a reference, with no published cross-check. Several obligations correspond to Annex A controls; the correspondence is not mapped control by control.

---

## 📈 Expected Impact {#-impacto-esperado}

With the 8 obligations implemented, effects in this direction are expected. They are **hypotheses**, with no effectiveness demonstrated by the Manual: they depend on the context, the starting point and the quality of implementation, and each organisation measures them with the chapters' KPIs.

| Area | Expected effect (hypothesis) |
|---------|---------|
| **Trivial vulnerabilities** | Fewer, through guidelines and SAST |
| **Dependency-related incidents** | Fewer, through SCA and inventory |
| **Time to detect (MTTD)** | Shorter, through logging and monitoring |
| **Time to respond (MTTR)** | Shorter, through centralised logs |
| **Audit readiness** | Greater, through traceability |
| **Remediation cost** | Lower, through earlier detection |

---

## 🎯 Next Steps {#-próximos-passos}

1. **Assess the current state**: which obligations are implemented and which are missing.
2. **Prioritise the gaps**, starting, as a recommendation, with obligations 1, 2, 5 and 7.
3. **Assign owners**: each obligation has an owner.
4. **Set the deadline** for implementing the eight obligations.
5. **Measure** each obligation with the KPIs of the corresponding chapter.

---

**Related Reading**:
- [Roles and Responsibilities](./roles-responsabilidades/intro) - Who implements each obligation
- [Ch. 01 - Classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro) - How to classify applications
- [Ch. 02 - Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro) - How to define requirements

---

**Final note**: the baseline always applies, and the way it is implemented varies with the organisation. A small organisation can meet the eight obligations with open-source tools; a large organisation will do so with formalised processes and the regulatory compliance required of it.
