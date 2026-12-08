---
id: intro
title: Training and Upskilling
description: Strategies and practices to ensure that teams, profiles and stakeholders are prepared to apply Security by Design
tags: [formacao, capacitacao, onboarding, champions, aprendizagem, DSOMM, SAMM]
sidebar_position: 0
translation:
  source_locale: pt
  source_path: 010-sbd-manual/13-formacao-onboarding/intro.md
  source_sha256: f99d105e53e4deb1d9a438a398cb490d25e49aff78bfbd19dabf9c781d04df04
  source_commit: bf8c3ab09096e5c5dfe1c6ff9ce18f872952d82a
  target_sha256: a97fbc45688fae4c7dd507f7aaaaa95c21961784c707eedec6938d180d88be7b
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [basilar, capacitacao, chapter_role, cycle_iteration, lifecycle_phase, mapping, maturity, mcp_reading_programa, papel_suporte, practitioner_manual, programme_line, role_rh_peopleops, sbdtoe_sbd, traceability, validation_evaluation]
  glossary_sha256: 05fba642a2ee8f3339b32c58ae5a0b081072397b196d336110a9be04492bd513
  translated_at: 2026-12-08T12:48:15Z
  stamped_at: 2026-12-08T12:48:15Z
  reviewed_by: null
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="organizacional" title="Capítulo Organizacional">

This chapter is considered **organisational** in the *Security by Design - Theory of Everything (SbD-ToE)* model.
Its function is to **ensure the adoption, governance and sustainable evolution** of the security practices defined in the foundational and operational chapters.

The organisational chapters establish the human and procedural structure that makes it possible to consolidate the SbD-ToE in the organisation.
Without these elements, security by design becomes ad hoc and dependent on individuals, losing the **organisational consistency and resilience** needed for long-term maturity.

</ChapterTypeCallout>


# Training and Upskilling

Security training is what takes the technical prescriptions into operational practice. Ch. 12 (Monitoring and Operations), for example, provides visibility at runtime, but depends on trained teams to interpret alerts and react; Ch. 14 (Governance and Contracting) defines organisational commitments that are only met if the teams have the necessary knowledge.  

This chapter defines how security becomes part of the organisation's everyday work, through:

- Onboarding programmes for new members.  
- Continuous training for Dev, QA, DevOps, AppSec, Management.  
- Security *champions* programmes.  
- Practical exercises (labs, CTFs, simulations).  
- Training effectiveness KPIs.  
- Integration into backlog and individual development plans.  

This chapter treats people as a resilience factor: an organisation may have secure pipelines and defined requirements and still see security degrade in practice if its engineers, testers, DevOps or managers are not trained.

The extensive use of automated tools throughout the lifecycle does not remove the need for human understanding of the processes, their limits and the associated responsibilities. The training defined in this chapter ensures that all the parties involved understand how the adopted operating model really works, whatever the degree of automation.

---

## 🧪 2. Practical prescription {#-2-prescrição-prática}

- **What to do:** continuous training plan, onboarding with security, labs, effectiveness metrics.  
- **How:** LMS with training tracks per profile, champions per team, periodic reviews.  
- **When:** initial onboarding, quarterly cycles, whenever new controls are introduced.  
- **Why:** reduce human error, create a security culture, meet regulatory requirements.  

---

## 👥 Roles involved {#-papéis-envolvidos}

- **Developer** → receive practical training in SAST, dependencies, IaC.  
- **QA** → upskilling in fuzzing, regressions, validation.  
- **AppSec Engineer** → produce content, deliver training, manage champions.  
- **DevOps / SRE** → upskilling in secure pipelines and monitoring.  
- **Executive Management** → training in risk acceptance and governance.  
- **HR / People Operations** → manage the LMS, onboarding and individual plans.  
- **Security Champion** → evangelise and support teams.  
- **Suppliers / Third Parties** → suppliers with access must receive minimum training.  

---

## 🔗 Integration in the cycle {#-integração-no-ciclo}

Upskilling must be present throughout the cycle:  
- **Planning:** definition of training requirements for each profile.  
- **Development:** labs and specific tracks integrated into the backlog.  
- **Testing/Release:** validation exercises linked to secure practices.  
- **Operations:** incident simulations for response training.  
- **Audit:** collection of effectiveness metrics (KPIs, internal audits).  

In this way, training is integrated into the SDLC.

---

## 📊 Organisational traceability {#-rastreabilidade-organizacional}

- **Upskilling KPIs**: completion rate, knowledge retention, practical application in audits.  
- **Effectiveness metrics**: reduction of repeated findings in code, decrease in incidents attributed to human error.  
- **Governance**: periodic reports to GRC and integration into individual performance objectives.  
- **Compliance**: direct mapping to SSDF PO.2 (roles and responsibilities, including role-based training, PO.2.2) and to the SAMM Education & Guidance practice (Governance function).  

---

## Conclusion {#-conclusão}

Each component of the chapter addresses a concrete failure: secure onboarding prevents the organisation from accumulating basic failures, continuous training keeps practices up to date, champions give teams a nearby security reference and metrics make it possible to demonstrate improvement. This chapter is organisational: it is here that the practices of the SbD-ToE move from the document into the teams' work.

---

## 📜 Relevant Organisational Policies {#-políticas-organizacionais-relevantes}

| Policy | Mandatory? | Application | Minimum content |
|----------|--------------|-----------|-----------------|
| [Security Training and Upskilling Policy](/sbd-toe/assets/policies/policy-formacao-seguranca) (Policy 37) | Yes | HR / People Operations + AppSec Engineer | Tracks by profile and level, content updates, annual plan, periodic review |
| [Policy 37 §3 — Onboarding](/sbd-toe/assets/policies/policy-formacao-seguranca#3-onboarding-de-novos-colaboradores) | Yes | HR / People Operations + Executive Management | Mandatory training at the start, with validation before access |
| [Policy 37 §5 — Security Champions](/sbd-toe/assets/policies/policy-formacao-seguranca#5-programa-de-security-champions) | Mandatory at L3; recommended at L2 (`TRN-008`) | AppSec Engineer + Developer | Formal programme with clear roles |
| [Security Governance KPIs Policy](/sbd-toe/assets/policies/policy-kpis-governacao) (Policy 35) | Yes (at L1, basic form: minimum KPIs and annual reporting, `GOV-011`); training KPIs mandatory at L2/L3 (`TRN-009`) | GRC / Compliance | KPIs, effectiveness, audit reports |
| [Policy 37 §6 — Practical exercises and simulations](/sbd-toe/assets/policies/policy-formacao-seguranca#6-exercícios-práticos-e-simulações) | Mandatory at L3; recommended at L2 | AppSec Engineer + QA + Developer | Labs, CTFs, simulations |

In the printed version, consult the **Manual's Organisational Policies Annex**, where these policies are consolidated on a cross-cutting basis.

---
