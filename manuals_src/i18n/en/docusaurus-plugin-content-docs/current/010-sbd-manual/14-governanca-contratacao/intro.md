---
id: intro
title: Governance and Contracting
description: Structures, policies and practices to ensure organisational governance, supplier integration and transparency in the SbD-ToE cycle
tags: [governanca, contratacao, fornecedores, excecoes, rastreabilidade, conformidade, KPIs]
sidebar_position: 0
translation:
  source_locale: pt
  source_path: 010-sbd-manual/14-governanca-contratacao/intro.md
  source_sha256: e9bb8e15a81ed25e1854183cc1fca52b48828259f53027abc7b7389909958690
  source_commit: 6897d2f454a299174ff80e5de277486f63fbd0da
  target_sha256: 26e64a0fced278d23edb19ee9285b2e755612cdb1c92667e43182637d5e63fc4
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, basilar, chapter_role, como_fazer, cycle_iteration, layer, maturity, papel_suporte, practitioner_manual, role_juridico, role_procurement, sbdtoe_sbd, traceability, transversal, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 3c0c4c7747dcc0c8a833856e0006fd3337b7101e37afda2382220eef7bdd611a
  translated_at: 2026-12-08T12:48:32Z
  stamped_at: 2026-12-08T12:48:32Z
  reviewed_by: null
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="organizacional" title="Capítulo Organizacional">

This chapter is considered **organisational** in the *Security by Design - Theory of Everything (SbD-ToE)* model.
Its function is to **ensure the adoption, governance and sustainable evolution** of the security practices defined in the foundational and operational chapters.

The organisational chapters establish the human, procedural and decision-making structure
that makes it possible to consolidate the SbD-ToE in the organisation.
Without these elements, security by design becomes ad hoc and dependent on individuals,
losing the **organisational consistency, authority and resilience** needed for long-term maturity.

</ChapterTypeCallout>


# Governance and Contracting

The earlier chapters prescribe what must be done at the technical level; this one defines how those practices become mandatory, visible, auditable and governed at the level of the organisation.

The chapter establishes the governance and authority model that frames all the security practices of the SbD-ToE: who decides, with what legitimacy, under what conditions and with what evidence.

It provides the structure to bring together the dispersed efforts of technical teams, so that security is controlled as a responsibility of the organisation, and introduces formal mechanisms of exceptions, contracting, traceability and measurement, through:

- Definition of **formal governance models** for security.  
- An explicit process of **exception management and risk acceptance**, with recording and approval.  
- Mandatory integration of **security contractual clauses** in procurement and outsourcing.  
- **Continuous supplier validation** (audits, due diligence).  
- **Organisational traceability**: a consolidated view of practices per project.  
- Definition, collection and analysis of **governance KPIs** (exceptions, incidents, training coverage, etc.).  

In highly automated contexts, the organisation must explicitly define which types of decisions may be executed automatically, what their limits are and who retains final responsibility for their effects.

Delegating execution to processes or systems is always a conscious, documented and revocable organisational decision.

With this chapter, the organisation can answer, objectively and defensibly, a central question:  
*“Can the organisation demonstrate, with evidence, what is being done in security by all teams and suppliers?”*

---

## 🧪 2. Practical prescription {#-2-prescrição-prática}

- **What to do:**  
  - Create a **formal and approved** security governance model.  
  - Establish an **explicit flow** of exceptions and risk acceptance - canonical process in [`addon/12-processo-excecoes.md`](./addon/processo-excecoes).
  - Integrate **SbD-ToE contractual clauses** with suppliers and partners.  
  - Define audits and mechanisms of **continuous validation of third parties**.  
  - Collect, analyse and report **governance KPIs** systematically.  

- **How to do it:**  
  - Through governance documents **approved by management**.  
  - Using a **GRC** tool to track exceptions, decisions and metrics.  
  - Involving legal and procurement in the contracting processes.  
  - Ensuring **periodic reporting** to management and decision-making bodies.  

- **When:**  
  - In all new projects and contracting processes.  
  - Whenever there are exceptions to the prescribed practices.  
  - In regular (e.g. quarterly) governance and review cycles.  

- **Why:**  
  - Turn security into an **institutionalised and governed practice**.  
  - Make the state of adoption **visible, measurable and auditable**.  
  - Ensure regulatory compliance (ISO 27001, NIS2, SSDF, among others).  

---

## 👥 Roles involved {#-papéis-envolvidos}

Effective governance requires clearly defined roles, with proportional authority and explicit responsibilities.

- **Developer** → records exceptions and applies the agreed practices.  
- **AppSec Engineer** → validates exceptions and oversees traceability.  
- **DevOps / SRE** → ensures practical application in pipelines and deploy.  
- **Executive Management** → approves residual risk and governs organisational adoption.  
- **Legal + Procurement** → integrates security clauses into contracts.  
- **GRC / Compliance** → collects evidence, manages metrics and audits.  

Each role exercises the authority that the governance model assigns to it and has user stories associated with it in the `aplicacao-lifecycle.md`.

---

## 🔗 Integration in the cycle {#-integração-no-ciclo}

Governance acts as a **horizontal and cross-cutting** layer throughout the SbD-ToE cycle:

- **Planning:** definition of clauses, policies and metrics.  
- **Execution:** recording of exceptions, contractual integration, continuous reporting.  
- **Validation:** supplier audits, verification of KPIs.  
- **Operations:** integration with incidents and monitoring.  
- **Organisational audit:** consolidated evidence of adoption per chapter.  

The existence of automated technical mechanisms does not, in itself, create authority, nor does it replace the governance models defined here.

---

## 📊 Organisational traceability {#-rastreabilidade-organizacional}

Effective governance requires complete and consistent traceability:

- **Exceptions recorded and approved** in a GRC tool.  
- **Contractual clauses tracked** in supplier contracts.  
- **KPIs consolidated** in an organisational dashboard
  (e.g. % of teams with champions, no. of approved exceptions, mean time to resolution).  
- **Explicit linkage to regulatory frameworks**
  (ISO, NIS2, SSDF) ensures completeness and compliance.  

---

## Conclusion {#-conclusão}

This chapter closes the SbD-ToE cycle at the level of the organisation: team practices become a governed and auditable process, management gains visibility of the state of adoption, effectiveness is measured through KPIs and security is explicitly included in contracts with suppliers. Without it, the SbD-ToE is limited to the technical practice of each team.

---

## 📜 Relevant Organisational Policies {#-políticas-organizacionais-relevantes}

| Policy | Mandatory? | Application | Minimum content |
|----------|--------------|-----------|-----------------|
| [Security Exception Management Policy](/sbd-toe/assets/policies/policy-gestao-excecoes) | Yes | AppSec Engineer + Executive Management | Formal request, approval and deadline flow |
| [Secure Contracting Policy](/sbd-toe/assets/policies/policy-contratacao-segura) | Yes | Legal + Procurement | SbD-ToE clauses, continuous validation |
| [Organisational Traceability Policy](/sbd-toe/assets/policies/policy-rastreabilidade-organizacional) | Yes | GRC / Compliance | Centralised register, dashboards |
| [Secure Contracting Policy — Supplier reassessment (§6)](/sbd-toe/assets/policies/policy-contratacao-segura#6-monitorização-de-conformidade-de-fornecedores-activos) | Yes; formal right to audit at L3 | Procurement + AppSec Engineer | Periodic reassessment and security audits |
| [Security Governance KPIs Policy](/sbd-toe/assets/policies/policy-kpis-governacao) (Policy 35) | Yes (at L1, basic form: minimum KPIs and annual reporting, `GOV-011`) | GRC / Compliance + Executive Management | Metrics, reports, objectives |

In the printed version, consult the **Manual's Organisational Policies Annex**,
where these policies are consolidated on a cross-cutting basis.
