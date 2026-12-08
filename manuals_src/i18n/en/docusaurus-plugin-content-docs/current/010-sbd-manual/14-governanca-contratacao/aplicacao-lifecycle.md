---
id: aplicacao-lifecycle
title: How to Do It
description: Practical integration of governance, exception and contracting practices into the SbD-ToE lifecycle
tags: [tipo:aplicacao, ciclo-vida, governanca, contratacao, excecoes, rastreabilidade]
genia: us-format-normalization
translation:
  source_locale: pt
  source_path: 010-sbd-manual/14-governanca-contratacao/aplicacao-lifecycle.md
  source_sha256: df025473261cdc69aa311a71e275c67a11505a532a41f10ecd2fbb09479e389f
  source_commit: dbaccf6fe3efa1e60f5b249fa18bee06847c4eb5
  target_sha256: 2dd075a8bbbba8e187d09b1ba781c9d03bee1ff051669ea0886286ef459e7fd7
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, avaliacao, chapter_role, como_fazer, cra_actively_exploited_vulnerability, cycle_iteration, eu_startups, lifecycle_phase, maturity, mcp_reading_programa, nis2_significant_incident, papel_suporte, practitioner_manual, programme_line, provenance, requirement_runtime, risk_level, role_juridico, role_procurement, role_rh_peopleops, role_tech_lead, sbdtoe_sbd, slug_threat_modeling, threat, traceability, transversal, trilho_formativo, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 2db5947ce231668edcae036008887853dec6a27299d7c5bf556b81cc5316fb7b
  translated_at: 2026-12-08T12:48:29Z
  stamped_at: 2026-12-08T12:48:29Z
  reviewed_by: null
---

# Applying Governance and Contracting Throughout the Lifecycle

## 🧭 When to apply {#-quando-aplicar}

| Phase / Event | Expected action | Evidence |
|---------------|--------------|-----------|
| Planning | Define contractual clauses and metrics | Approved documents |
| Governance | Record exceptions, apply clauses to suppliers | GRC record |
| Validation | Supplier audits, exception reviews | Audit reports |
| Operations | Continuous KPI reporting | Dashboards |
| Audit | Organisational review | Consolidated report |

---

## 👥 Who carries out each action {#-quem-executa-cada-ação}

| Role | Responsibility |
|-------|------------------|
| **Developer** | Record exceptions and comply with policies |
| **AppSec Engineer** | Validate exceptions, oversee traceability |
| **DevOps / SRE** | Ensure technical execution in line with the clauses |
| **Executive Management** | Approve residual risk |
| **Legal + Procurement** | Integrate security clauses into contracts |
| **GRC / Compliance** | Consolidate metrics and audit suppliers |

---

## 📖 Normalised User Stories {#-user-stories-normalizadas}

### US-01 - Formal exception process with approval authorities by risk level {#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco}
**Context.** When there is no formal exception process, controls stop being met without anyone knowing; when approval authorities are not defined by risk level, decisions become inconsistent and responsibility is dispersed.  

:::userstory
**Story.**   
As a **Developer** (proposer), I want to submit security exceptions through a formal flow that routes them to the approval authority of Policy 05 §6, by the application's level and by severity, so that risk-proportionate approval, deadlines and reassessment are ensured.  

**Acceptance criteria (BDD).**  
- **Given** that a control cannot be met in an application classified as L1, L2 or L3  
  **When** the exception is submitted with technical justification and compensation  
  **Then** it is routed to the appropriate approval authority, assessed, and approved or rejected  
- **And** revalidation is automatically scheduled for the expiry date, within the TTL of Policy 05 §7  
- **Given** an exception of Critical severity in an L3 application  
  **When** it is submitted  
  **Then** it is refused without routing: Critical is not acceptable at L3  

**Checklist.**  
- [ ] Exception recorded in a GRC tool with mandatory fields: application, risk (L1–L3), missing control, justification, compensation, owner; at L1 the simple form is enough, in one line, with the deadline (at most 90 days) and the approver of Policy 05 §6 (`GOV-005`)  
- [ ] Approval authority determined automatically by level and by severity, in line with Policy 05 §6; whoever requests the exception does not approve it ([role incompatibility](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro))  
- [ ] Formal approval received (digital signature or timestamp record)  
- [ ] Revalidation schedule created and owner notified (15 days before expiry, or at the midpoint of the TTL if it is shorter than 30 days)  
- [ ] Mitigation issue created in the security backlog for the next release  
- [ ] Automatic notification sent to the owner if the exception is approaching expiry  
- [ ] Explicit compensation recorded and evidence of the decision retained for the period of the applicable policy  

:::

**Artefacts & evidence.** Versioned exception register, Formalised decision with approval authority, Revalidation schedule, Backlog issue, Automatic notifications  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes | Formal record in the simple form: one line with owner, deadline ≤ 90 days and approver of Policy 05 §6 (`GOV-005`) |
| L2    | Yes | Full formal record |
| L3    | Yes | Full formal record |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Governance | Whenever there is a deviation | Developer (submission) + AppSec Engineer (assessment) + approver of the approval authority of Policy 05 §6 | Approval within 5 days (L1–L2), 3 days (L3) (the Manual's choice); revalidation alert 15 days before expiry, or at the midpoint of the TTL if it is shorter than 30 days |
| Sprint review | End-of-iteration review (Sprint Review, in Scrum), at L3: status of the application's active exceptions | AppSec Engineer + Product Owner | Status reviewed in each iteration (Policy 05 §9); periodic reassessment is that of [US-07](#us-07---ciclo-contínuo-de-revisão-e-reavaliação-de-exceções) |

**Exceptions by domain.**

Exceptions to controls follow Policy 05; acceptance of residual risk (Chs. 01 and 03) follows Policy 03, and CVE exceptions (Ch. 05) follow Policy 12.

| Chapter | Domain trigger | Story | Specifics |
|---|---|---|---|
| 01 Classification | Acceptance of residual risk linked to the application's classification | [01-US-08](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-08---aceitação-de-risco-com-ttl-e-revalidação-obrigatória); prohibitions in [01-US-13](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-13---interdições-de-aceitação-de-risco-em-automação-e-apoio-à-decisão) | [Risk acceptance criteria](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco) |
| 02 Requirements | Requirement mandatory for the level that does not apply | [02-US-03](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-03---gestão-de-exceções-com-ttl-e-revalidação-obrigatória) | [Exception management](/sbd-toe/sbd-manual/requisitos-seguranca/addon/gestao-excecoes) |
| 03 Threat modelling | Identified threat that remains without mitigation (accepted risk) | [03-US-04](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-04---justificação-formal-de-risco-aceite) | — (follows 01-US-08) |
| 04 Architecture | ARC control that the architecture does not meet (ADR) | [04-US-10](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-10---gestão-de-exceções-arquiteturais-com-controlos-compensatórios) | [Architecture exceptions](/sbd-toe/sbd-manual/arquitetura-segura/addon/excecoes) |
| 05 Dependencies | CVE in a dependency without a viable fix | [05-US-04](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-04---exceções-a-cves-formais-e-temporárias) | [Exceptions and risk acceptance](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/excecoes-e-aceitacao-risco) |
| 06 Development | SAST, linter or code review finding that remains in the code | [06-US-05](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-05---gestão-de-exceções-técnicas) | [Exceptions and justifications](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/excecoes-e-justificacoes) |
| 07 CI/CD | Bypass of a gate or of a pipeline policy | [07-US-10](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-10---gestão-de-exceções-bypass-controlado) | [Exceptions and visibility](/sbd-toe/sbd-manual/cicd-seguro/addon/controle-excecoes-visibilidade) |
| 08 IaC | Policy-as-code rule violated by a module or resource | [08-US-14](/sbd-toe/sbd-manual/iac-infraestrutura/aplicacao-lifecycle#us-14---exceções-formais-em-iac) | [Exceptions in IaC](/sbd-toe/sbd-manual/iac-infraestrutura/addon/gestao-excecoes) |
| 09 Containers | Finding or admission policy that blocks an image | [09-US-17](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-17---exceções-temporárias-a-findingspolicies-com-ttl-compensações-e-revalidação) | [Exceptions in containers](/sbd-toe/sbd-manual/containers-imagens/addon/excecoes-containers) |
| 10 Testing | Test finding that proceeds to release; override of a gate | [10-US-07](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-07---critérios-de-release-e-aceitação-de-risco) (release); decision rule in [10-US-16](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-16---separação-formal-entre-sinal-automático-e-decisão-de-bloqueiooverride) | — |
| 11 Deploy | Deploy gate not met; emergency deploy (*break glass*) | [11-US-03](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-03---gates-de-aprovação-no-deploy) | [Exceptions in deploy](/sbd-toe/sbd-manual/deploy-seguro/addon/excecoes-deploy) |
| 12 Operations | Alert suppression; log retention below the minimum | [12-US-14](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-14---não-logging-de-secrets-e-gestão-de-exceções-operacionais) | [Exceptions in operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/excecoes-operacoes) |
| 13 Training | Access before completing the mandatory onboarding | — (the 13-US-01 checklist already requires exceptions documented with AppSec/Management approval) | — |
| 14 Governance | Cross-cutting process and reassessment cycle | 14-US-01 (this one) and [14-US-07](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-07---ciclo-contínuo-de-revisão-e-reavaliação-de-exceções) | [Canonical process](/sbd-toe/sbd-manual/governanca-contratacao/addon/processo-excecoes) |

---

### US-02 - Security contractual clauses {#us-02---cláusulas-contratuais-de-segurança}
**Context.** A supplier without security clauses in the contract can compromise the entire supply chain without the organisation having any means of requiring or verifying them.  

:::userstory
**Story.**   
As **Legal + Procurement**, I want **to include SbD-ToE clauses in contracts**, so that **supplier compliance is guaranteed**.  

**Acceptance criteria (BDD).**  
- **Given** a new contract or a contract renewal  
  **When** clauses are applied or reviewed  
  **Then** the supplier commits to complying with security practices  

**Checklist.**  
- [ ] Clauses published in a contract template  
- [ ] Contracts legally validated  
- [ ] Compliance monitoring  
- [ ] Clauses reviewed at each contract renewal (GOV-006)  
- [ ] Record of the clauses applied per active contract, proportional to the level (GOV-006)  
- [ ] Recommended at L2 and L3: SaaS and API suppliers with a clause for prior notification of material changes and of discontinuation (Policy 33 §4.2)  

:::

**Artefacts & evidence.** Contracts, clauses  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes | Minimum clauses |
| L2    | Yes | Full clauses; prior notification of changes recommended (SaaS and API) |
| L3    | Yes | Full clauses + audits; prior notification of changes recommended (SaaS and API) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Planning | New contract | Legal + Procurement | According to the US cycle |
| Planning | Contract renewal | Legal + Procurement | Clauses reviewed before renewal |

---

### US-03 - Continuous supplier validation {#us-03---validação-contínua-de-fornecedores}
**Context.** A compromised supplier propagates risk to the applications and the data to which it has access.  

:::userstory
**Story.**   
As **GRC / Compliance**, I want **to validate suppliers continuously**, so that **compliance and contractual security are ensured**.  

**Acceptance criteria (BDD).**  
- **Given** an active supplier  
  **When** an audit takes place  
  **Then** the report documents compliance  

**Checklist.**  
- [ ] Annual (L2), half-yearly (L3) and critical-event audit (GOV-010); at L1, reassessment mandatory at the triggers of Policy 33 §6.2 and annual audit recommended  
- [ ] Report published  
- [ ] Findings recorded  

:::

**Artefacts & evidence.** Audit reports  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes (by event) | Reassessment at the triggers of [Policy 33 §6.2](/sbd-toe/assets/policies/policy-contratacao-segura#62-reavaliação-periódica); annual audit recommended |
| L2    | Yes | Annual audit (`GOV-010`) |
| L3    | Yes | Half-yearly audit (`GOV-010`) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Validation | Audit of an active supplier | GRC / Compliance | Annual (L2), half-yearly (L3) and critical-event audit |

---

### US-04 - Organisational traceability {#us-04---rastreabilidade-organizacional}
**Context.** Management only has visibility of the security status of applications if decisions and their evidence are traceable.  

:::userstory
**Story.**   
As an **AppSec Engineer**, I want **to aggregate security practices by project into an organisational dashboard**, so that **visibility is provided and adoption is measured**.  

**Acceptance criteria (BDD).**  
- **Given** active projects  
  **When** metrics are collected  
  **Then** the dashboard shows the overall status  

**Checklist.**  
- [ ] Dashboard configured  
- [ ] Metrics per chapter collected  
- [ ] Reports delivered to senior management  

:::

**Artefacts & evidence.** Dashboard, reports  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Recommended | Basic record (`GOV-008` applies from L2) |
| L2    | Yes | Reports; dashboard recommended (Policy 34 §6) |
| L3    | Yes | Reports and dashboard |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Operations | Collection of metrics from active projects | AppSec Engineer + GRC / Compliance | According to the US cycle |

---

### US-05 - Governance KPIs {#us-05---kpis-de-governação}
**Context.** Improvement of the governance programme can only be demonstrated with metrics that are defined and collected regularly.  

:::userstory
**Story.**   
As **Executive Management**, I want **to define and monitor governance KPIs**, so that **the effectiveness of the SbD-ToE programme is assessed**.  

**Acceptance criteria (BDD).**  
- **Given** the reporting cycle of Policy 35 §5: annual (L1), half-yearly (L2), quarterly (L3)  
  **When** KPIs are measured  
  **Then** a report is shared with senior management  

**Checklist.**  
- [ ] KPIs defined (e.g. exceptions, audited suppliers)  
- [ ] Metrics collected  
- [ ] Report shared  

:::

**Artefacts & evidence.** KPI reports  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes | Basic: minimum compliance KPIs and annual reporting (Policy 35 §2) |
| L2    | Yes | Full KPIs |
| L3    | Yes | Full KPIs |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Audit | KPI reporting cycle | Executive Management + GRC / Compliance | In line with Policy 35 §5: annual (L1), half-yearly (L2), quarterly (L3) |

---

### US-06 - Execution of a formal supplier validation flow {#us-06---execução-de-fluxo-formal-de-validação-de-fornecedores}
**Context.** A supplier that has not been validated introduces into the supply chain a risk that is neither recorded nor traced.  

:::userstory
**Story.**   
As a **Procurement Officer**, I want **to execute the formal supplier validation flow (questionnaire → AppSec analysis → approval)**, so that **new suppliers are guaranteed to meet minimum requirements before onboarding**.  

**Acceptance criteria (BDD).**  
- **Given** a new supplier with access to data, code or pipelines  
  **When** the validation flow is initiated  
  **Then** the questionnaire is sent, analysed by AppSec, and the approval/exception is recorded  

**Checklist.**  
- [ ] Validation checklist completed (questionnaire, clauses, evidence)  
- [ ] Technical analysis by the AppSec Engineer documented  
- [ ] Formalised decision (Approval / Rejection / Exception) recorded in GRC  
- [ ] Supplier Owner designated and notified  
- [ ] At L3: approval conditional on an SBOM (developed software), a CBOM or cryptographic declaration of what it supplies (and, if it supports a function covered by the `ENC-010`, its migration plan), an incident notification SLA and a formal right-to-audit clause (GOV-007; Policy 33 §3.1, §4.1 and §4.2)  

:::

**Artefacts & evidence.** Questionnaire form, AppSec analysis report, GRC record  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes | Questionnaire or checklist |
| L2    | Yes | Questionnaire or checklist + AppSec analysis |
| L3    | Yes | As L2 + SBOM, CBOM or cryptographic declaration, incident notification SLA and formal right to audit |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Planning | New supplier with access to data, code or pipelines; start of the validation flow | AppSec Engineer + Procurement Officer | 2 weeks (L1 and L2), 1 week (L3) (the Manual's choice) |

**Useful links.**  
- [Supplier Validation Model](./addon/modelo-validacao-fornecedores)
- [Practical Examples](./addon/exemplos-aplicacao-governanca)

---

### US-07 - Continuous cycle of exception review and reassessment {#us-07---ciclo-contínuo-de-revisão-e-reavaliação-de-exceções}
**Context.** An exception that nobody follows up stops being temporary and becomes a permanent unmitigated risk.  

:::userstory
**Story.**   
As an **AppSec Engineer**, I want to reassess exceptions when an event changes their premise and to review periodically the set of active exceptions of each application, so that no exception outlives the context that justified it.  

**Acceptance criteria (BDD).**  
- **Given** an active exception  
  **When** an incident linked to the control, an architecture or classification change, or the go-live release occurs  
  **Then** it is reassessed before the deadline and maintained, closed or escalated  
- **Given** an active exception  
  **When** the expiry date arrives (TTL of Policy 05 §7)  
  **Then** it is reassessed and closed, renewed with a new approval or escalated (Policy 05 §8), and the report goes to the security owner  

**Checklist.**  
- [ ] Expiry dates recorded according to the TTLs of Policy 05 §7 (each renewal is the periodic reassessment of the exception)  
- [ ] Exception register updated with the new review date  
- [ ] Reassessment documented (maintained, extended, closed)  
- [ ] Security Owner notified and decision approved  
- [ ] Expired exception without reassessment recorded as active non-compliance and escalated to AppSec (Policy 05 §8)  
- [ ] At L3, status of exceptions reviewed in the sprint review (Policy 05 §9)  

:::

**Artefacts & evidence.** Exception table with deadlines, Reassessment report, Notification to owner  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes | Reassessment by event and at expiry, in the simple form (`GOV-005`) |
| L2    | Yes | Reassessment at each renewal (Policy 05 §7–§8); exceptions renewed several times reviewed in the classification review (Policy 04) |
| L3    | Yes | As at L2, and the status of exceptions reviewed in each iteration (Policy 05 §9) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Operations | Expiry (TTL of Policy 05 §7), Critical incident, Architecture change | AppSec Engineer + GRC / Compliance | Reassessment within 5 working days |
| Validation | Exception renewal (Policy 05 §7), Critical incident, Architecture change | AppSec Engineer + GRC / Compliance | Reassessment within 5 working days |

**Useful links.**  
- [Continuous Validation](./addon/validacao-continuada)

---

### US-08 - Compliance repository per application (systematic control) {#us-08---repositório-de-conformidade-por-aplicação-controlo-sistemático}
**Context.** Without a centralised repository, auditors and management cannot see the security status of applications.  

:::userstory
**Story.**   
As **AppSec Engineer + Scrum Master / Team Lead**, I want **to maintain a structured compliance repository for each application**, so that **the status of all SbD-ToE practices is consolidated and internal and external audits are facilitated**.  

**Acceptance criteria (BDD).**  
- **Given** an application classified as L1, L2 or L3  
  **When** the repository is created or updated  
  **Then** it reflects the status of all chapters (2–13) in a structured checklist  

**Checklist.**  
- [ ] Repository created (YAML file, versioned MD or GRC dashboard)  
- [ ] Checklist per chapter (02–13) included with binary status (Yes/No/Exception)  
- [ ] Validation evidence linked (links to reports, tests, scans, audits)  
- [ ] Change history maintained and auditable  
- [ ] Application classification (level and date of the last classification) and responsible Tech Lead recorded ([Policy 34 §3.1](/sbd-toe/assets/policies/policy-rastreabilidade-organizacional#31-formato-e-conteúdo-mínimo))  
- [ ] At L2/L3: link to the security owner ([US-09](#us-09---designação-formal-de-owners-de-segurança-por-aplicação)), to the active exceptions ([US-01](#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco)) and to the validated suppliers ([US-06](#us-06---execução-de-fluxo-formal-de-validação-de-fornecedores)) (GOV-008; Policy 34 §3.1)  
- [ ] Updated per relevant release, critical event or risk change (change of criticality level, architecture or owner; Policy 34 §3.2)  

:::

**Artefacts & evidence.** Compliance file (YAML/MD), Links to validation reports, Version history  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Recommended | Basic record (`GOV-008` applies from L2) |
| L2    | Yes | Repository per application |
| L3    | Yes | Repository per application |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Planning | Creation or update of the repository; relevant release, critical event or risk change | AppSec Engineer + Scrum Master / Team Lead + GRC / Compliance | Update per release or 5 days after a critical event |
| Governance | Creation or update of the repository; relevant release, critical event or risk change | AppSec Engineer + Scrum Master / Team Lead + GRC / Compliance | Update per release or 5 days after a critical event |
| Validation | Creation or update of the repository; relevant release, critical event or risk change | AppSec Engineer + Scrum Master / Team Lead + GRC / Compliance | Update per release or 5 days after a critical event |

**Useful links.**  
- [Systematic Control of SbD-ToE Practices](./addon/controlos-praticas-sbd)
- [Organisational Traceability](./addon/rastreabilidade-organizacional)

---

### US-09 - Formal designation of security owners per application {#us-09---designação-formal-de-owners-de-segurança-por-aplicação}
**Context.** When no one answers for the security of an application, exceptions and validations go unattended.  

:::userstory
**Story.**   
As **Executive Management**, I want **to formally designate a security owner (for example, the Security Champion) for each application**, so that **clear accountability, continuity of security decisions and risk communication are guaranteed**.  

**Acceptance criteria (BDD).**  
- **Given** an application classified as L1, L2 or L3  
  **When** the security owner is designated  
  **Then** they are responsible for submitting exceptions, validations, risk communication and policy compliance  

**Checklist.**  
- [ ] Security owner designated in writing (official e-mail, document, HR system)  
- [ ] Responsibilities documented (exceptions, validation, communication, traceability)  
- [ ] SbD-ToE training completed (Ch. 13 - Training and Onboarding): mandatory at L2/L3, recommended at L1  
- [ ] Centralised register maintained (Git, Confluence, SharePoint)  
- [ ] Formal notification to the previous owner (if there is rotation)  

:::

**Artefacts & evidence.** Designation document, Proof of training, Centralised register of owners  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes | Owner designated (may be the Tech Lead) |
| L2    | Yes | Owner designated |
| L3    | Yes | Owner designated |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Planning | L1–L3 application; project kick-off or owner rotation | Executive Management + Security Champion + AppSec Engineer | Designation at project kick-off or change of owner |

**Useful links.**  
- [Governance Model](./addon/modelo-governancao)
- [Training and Onboarding (Ch. 13)](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle)  

---

### US-10 - Periodic validation of applications (compliance cycle) {#us-10---validação-periódica-de-aplicações-ciclo-de-conformidade}
**Context.** Without recurring validations, deviations are only detected in an audit or an incident.  

:::userstory
**Story.**   
As **AppSec Engineer + GRC / Compliance**, I want **to execute periodic compliance validations against SbD-ToE on each application**, so that **requirements are ensured to remain applied and effective, deviations are detected early, and evidence is kept up to date**.  

**Acceptance criteria (BDD).**  
- **Given** a review schedule defined by criticality (L3 quarterly, L2 half-yearly; at L1, review by event under Policy 34 §5.1 and annual recommended)  
  **When** the review cycle arrives  
  **Then** the application is reassessed, evidence collected, and status updated in the repository  

**Checklist.**  
- [ ] Review schedule defined and communicated to the Scrum Master / Team Lead  
- [ ] Validation checklist per chapter executed  
- [ ] Evidence collected (tests, scans, reviews, external audits)  
- [ ] Compliance report generated with clear status  
- [ ] Findings and deviations recorded in a tracking system (Jira, etc.)  
- [ ] Action plan created for critical non-conformities  

:::

**Artefacts & evidence.** Validation report per cycle, Completed checklist, Action plan for findings, Cycle history  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes (by event) | Review at the triggers of [Policy 34 §5.1](/sbd-toe/assets/policies/policy-rastreabilidade-organizacional#51-cadência-de-validação); annual cycle recommended (`GOV-010` only at L2/L3) |
| L2    | Yes | Half-yearly (`GOV-010`) |
| L3    | Yes | Quarterly (`GOV-010`) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Validation | Cyclical schedule, Relevant release, Critical incident | AppSec Engineer + GRC / Compliance + Scrum Master / Team Lead | Cycle completed within 2 weeks of the trigger |
| Audit | Cyclical schedule, Relevant release, Critical incident | AppSec Engineer + GRC / Compliance + Scrum Master / Team Lead | Cycle completed within 2 weeks of the trigger |

**Useful links.**  
- [Continuous Validation](./addon/validacao-continuada)
- [Systematic Control of Practices](./addon/controlos-praticas-sbd)

---

### US-11 - Consolidation of governance and maturity KPIs {#us-11---consolidação-de-kpis-de-governação-e-maturidade}
**Context.** Executive decisions on the effectiveness of the SbD-ToE need consolidated metrics to support them.  

:::userstory
**Story.**   
As **CISO + Executive Management**, I want **to consolidate and report governance KPIs (exceptions, audited suppliers, compliance per chapter, maturity)**, so that **the organisation's security maturity is assessed objectively and strategic decisions are taken**.  

**Acceptance criteria (BDD).**  
- **Given** compliance and exception data per application  
  **When** the reporting cycle arrives (quarterly/half-yearly)  
  **Then** KPIs are calculated, visualised and reported to senior management  

**Checklist.**  
- [ ] KPIs defined (e.g. % applications with traceability, % exceptions resolved, % suppliers audited, SAMM/SSDF maturity level), including at least: active exceptions by domain, % applications with an assigned owner, % contracts with security clauses (GOV-011)  
- [ ] KPI targets approved by the CISO / Executive Management ([Policy 35 §9](/sbd-toe/assets/policies/policy-kpis-governacao#9-responsabilidades)); deviations from the thresholds trigger corrective action, immediately at the intervention thresholds of Policy 35 §6 (GOV-011)  
- [ ] Dashboard configured with metrics per chapter and per application  
- [ ] Data aggregated from all projects, teams and suppliers  
- [ ] Consolidated report delivered to Executive Management, CISO and GRC  
- [ ] Trends identified and recommendations included  
- [ ] History maintained for trend analysis  
- [ ] At L3: maturity assessment (OWASP SAMM, NIST SSDF or equivalent) at least annually, documented and compared with the previous one, with an evolution plan with targets, owners and deadlines, presented to Executive Management (GOV-012; [Policy 35 §7](/sbd-toe/assets/policies/policy-kpis-governacao#7-avaliação-de-maturidade))  

:::

**Artefacts & evidence.** KPI dashboard, Quarterly/half-yearly consolidated report, Trend history, Executive analysis, Record of corrective actions per deviation, Annual maturity assessment and evolution plan (L3)  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes | Basic: minimum compliance KPIs and annual reporting (Policy 35 §2) |
| L2    | Yes | Consolidated KPIs |
| L3    | Yes | Consolidated KPIs + annual maturity assessment (`GOV-012`) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Audit | In line with Policy 35: annual (L1), half-yearly (L2), quarterly (L3) | GRC / Compliance + AppSec Engineer + CISO | Report published 5 days after the end of the period |
| Operations | In line with Policy 35: annual (L1), half-yearly (L2), quarterly (L3) | GRC / Compliance + AppSec Engineer + CISO | Report published 5 days after the end of the period |
| Audit | Maturity assessment, at L3 | GRC / Compliance + AppSec Engineer + CISO | At least annually; result in the annual report to Executive Management (Policy 35 §7) |

**Useful links.**  
- [Governance and Maturity](./addon/governancao-maturidade)
- [Organisational Traceability](./addon/rastreabilidade-organizacional)

---

### US-12 - Formalisation of a governance model by risk level {#us-12---formalização-de-modelo-de-governação-por-nível-de-risco}
**Context.** Without a documented formal model, security decisions are scattered across AppSec, management and Legal, and the lack of explicit approval criteria by level leads to inconsistent decisions and to risk that is not traced.

:::userstory
**Story.**   
As **CISO + AppSec Engineer**, I want **to formalise and document the governance model with explicit approval authority levels and clear roles and responsibilities**, so that **security decisions are guaranteed to be taken with appropriate authority, consistency, and full traceability**.

**Acceptance criteria (BDD).**  
- **Given** that the organisation adopts SbD-ToE  
  **When** a new governance model is defined or revised  
  **Then** it is documented with approval authorities per L1–L3, approved by senior management, and communicated to all stakeholders  

**Checklist.**  
- [ ] Formal "SbD-ToE Security Governance Policy" document approved by senior management  
- [ ] Approval authority levels defined by level (L1–L3) and by severity, in line with [Policy 05 §6](/sbd-toe/assets/policies/policy-gestao-excecoes#6-alçadas-de-aprovação-por-nível-e-severidade) (exceptions) and [Policy 03 §7](/sbd-toe/assets/policies/policy-aceitacao-risco#7-alçadas-de-aprovação) (risk acceptance)  
- [ ] Roles and responsibilities mapped by function (Dev, AppSec, Management, Legal, GRC, CISO)  
- [ ] Decision record template created (Jira / SharePoint / Git) with mandatory fields  
- [ ] Escalation flow documented with SLAs per level  
- [ ] Training delivered to all approvers (Ch. 13 - training track for the profile, Policy 37 §4)  
- [ ] Official communication published on corporate channels  

:::

**Artefacts & evidence.** Policy document, Decision template, Repository of recorded decisions, Proof of approver training, Communication e-mail  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes | Model approved by senior management, with the approval authorities of Policies 05 §6 and 03 §7 |
| L2    | Yes | Model approved by senior management |
| L3    | Yes | Model approved by senior management |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Planning | SbD-ToE kick-off, annual review, organisational change | CISO + AppSec Engineer + GRC / Compliance + Legal | Publication within 2 weeks |
| Governance | SbD-ToE kick-off, annual review, organisational change | CISO + AppSec Engineer + GRC / Compliance + Legal | Publication within 2 weeks |

**Useful links.**  
- [Governance Model](./addon/modelo-governancao)
- [Decision Examples](./addon/exemplos-aplicacao-governanca)
- [Governance Training (Ch. 13)](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle)  

---

### US-13 - Systematic and periodic control per SbD-ToE chapter {#us-13---controlo-sistemático-e-periódico-por-capítulo-sbd-toe}
**Context.** Without a centralised checklist, an application's compliance status with Ch. 2 to 13 is not visible: deviations only appear in an audit or a critical incident, and management does not follow progress.

:::userstory
**Story.**   
As **AppSec Engineer + Scrum Master / Team Lead**, I want **to maintain a centralised, versioned and auditable checklist of compliance with all SbD-ToE chapters (2–13), with periodic verification per release or critical event**, so that **the real status of all practices is consolidated and audits, risk decisions, and demonstration of regulatory compliance are facilitated**.

**Acceptance criteria (BDD).**  
- **Given** an application classified as L1, L2 or L3  
  **When** a validation cycle is triggered (per release, quarterly for L3, half-yearly for L2, or critical event)  
  **Then** the checklist is completed with status, evidence is linked, and a report is generated  

**Checklist.**  
- [ ] Versioned checklist file created in a repository (YAML, MD or GRC dashboard) with the structure: Chapter | Practice | Status (Yes/No/Exception/N/A) | Evidence (link/reference) | Owner | Validation date  
- [ ] Integration with the version control system (Git) or GRC with auditable history  
- [ ] Triggers defined and automated: relevant release, critical event (incident, CVE), scheduled cycle (L3 quarterly, L2 half-yearly; at L1, by event, with an annual cycle recommended)  
- [ ] History maintained with dated changes and those responsible (audit trail)  
- [ ] Consolidated report generated per cycle with % compliance, critical findings, and action plan  
- [ ] Evidence artefacts linked or referenced in the checklist (links to tests, scans, reports, audits)  
- [ ] Automatic notification sent to the Scrum Master / Team Lead and AppSec Engineer when a cycle is triggered  

:::

**Artefacts & evidence.** Versioned checklist file (YAML/MD), Git history or GRC dashboard, Reports per cycle, Links to validation artefacts, Action plan for non-conformities, Version history  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes (by event) | Basic checklist, updated at the triggers of [Policy 34 §5.1](/sbd-toe/assets/policies/policy-rastreabilidade-organizacional#51-cadência-de-validação) (`GOV-010` applies from L2) |
| L2    | Yes | Full checklist, half-yearly |
| L3    | Yes | Full checklist, quarterly |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Planning | Relevant release, critical event, scheduled cycle (quarterly/half-yearly/annual) | AppSec Engineer (validation) + Scrum Master / Team Lead (completion) + GRC / Compliance (consolidation) | Update within 5 working days of the trigger |
| Governance | Relevant release, critical event, scheduled cycle (quarterly/half-yearly/annual) | AppSec Engineer (validation) + Scrum Master / Team Lead (completion) + GRC / Compliance (consolidation) | Update within 5 working days of the trigger |
| Validation | Relevant release, critical event, scheduled cycle (quarterly/half-yearly/annual) | AppSec Engineer (validation) + Scrum Master / Team Lead (completion) + GRC / Compliance (consolidation) | Update within 5 working days of the trigger |
| Audit | Relevant release, critical event, scheduled cycle (quarterly/half-yearly/annual) | AppSec Engineer (validation) + Scrum Master / Team Lead (completion) + GRC / Compliance (consolidation) | Update within 5 working days of the trigger |

**Useful links.**  
- [Systematic Control of SbD-ToE Practices](./addon/controlos-praticas-sbd)
- [Organisational Traceability](./addon/rastreabilidade-organizacional)
- [Periodic Validation](./addon/validacao-continuada)

---

### US-14 - Continuous reassessment and rotation of suppliers post-onboarding {#us-14---reavaliação-contínua-e-rotação-de-fornecedores-pós-onboarding}
**Context.** Suppliers are validated at onboarding, but, without periodic review, the deviations that emerge later (new unmitigated CVEs, SLA not met, changes of ownership, evolution of risk) go unnoticed, residual risk accumulates and contracts expire without the validation being renewed.

:::userstory
**Story.**   
As **Procurement Officer + AppSec Engineer**, I want to **reassess and re-approve suppliers periodically (annual at L2, half-yearly at L3 and upon a critical event; at L1, annual recommended and upon a critical event), with updated technical validation, SLA compliance analysis, and escalation for a decision on penalty or replacement if necessary**, so as to **ensure that they continue to meet requirements and SLAs, that risk is mitigated, and that continuity decisions are evidence-based**.

**Acceptance criteria (BDD).**  
- **Given** an active supplier with a contract in force  
  **When** the scheduled review date arrives (calendar) or a critical event occurs (incident, critical CVE, SLA change)  
  **Then** the supplier is reassessed with an updated questionnaire, validated technical evidence (SBOM and, at L3, CBOM or cryptographic declaration; SLA compliance; changes) and the decision is formalised  

**Checklist.**  
- [ ] Supplier review schedule defined and communicated (annual at L2, half-yearly at L3, and upon a critical event; at L1, annual recommended)  
- [ ] Updated questionnaire with security and SLA questions sent to the supplier  
- [ ] Technical analysis documented (AppSec): SBOM validated, CVEs analysed, SLA compliance verified, organisational/technical changes identified  
- [ ] Decision formalised and recorded in GRC: Approved / Exception created / Penalty proposed / Termination initiated  
- [ ] Owner formally notified by e-mail with the decision and next review date  
- [ ] Mitigation plan created if gaps are identified (deadline, AppSec owner, expected validation)  
- [ ] Register updated in the supplier repository with date, decision-maker, and history  

:::

**Artefacts & evidence.** Review schedule, Updated questionnaire + answers, Documented technical analysis, Decision recorded in GRC, Formal communication to the supplier, Mitigation plan if applicable, Decision history  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes (by event) | Reassessment at the triggers of [Policy 33 §6.2](/sbd-toe/assets/policies/policy-contratacao-segura#62-reavaliação-periódica); annual cycle recommended |
| L2    | Yes | Annual + critical event (`GOV-010`) |
| L3    | Yes | Half-yearly + critical event (`GOV-010`) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Validation | Scheduled calendar (annual/half-yearly), Critical incident, Unmitigated critical CVE, Change of contract/ownership/SLA | AppSec Engineer (technical analysis) + Procurement Officer (coordination) + GRC / Compliance (decision and record) | Reassessment completed within 2 weeks of the trigger |
| Operations | Scheduled calendar (annual/half-yearly), Critical incident, Unmitigated critical CVE, Change of contract/ownership/SLA | AppSec Engineer (technical analysis) + Procurement Officer (coordination) + GRC / Compliance (decision and record) | Reassessment completed within 2 weeks of the trigger |

**Useful links.**  
- [Supplier Validation Model](./addon/modelo-validacao-fornecedores)
- [Continuous Validation](./addon/validacao-continuada)
- [Application Examples](./addon/exemplos-aplicacao-governanca)

---

### US-15 - Technical Preparation and Validation of Contractors Before Access {#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso}
**Context.** A contractor who receives access without knowing the security policies, the mandatory tools and the procedures runs the risk of making involuntary errors, such as exposing credentials, accessing data without authorisation or following insecure practices.

:::userstory
**Story.**   
As **Security Champion + HR / People Operations**, I want **to execute a structured technical preparation process for contractors (screening, mandatory training, comprehension test, sandbox environment) before they gain access to systems**, so that **they are guaranteed to be prepared, to have understood fundamental policies, and to be able to work securely**.

**Acceptance criteria (BDD).**  
- **Given** a new contractor approved by Procurement (US-06) and a signed contract  
  **When** the project start date arrives  
  **Then** the preparation track is triggered: mandatory training, quiz, sandbox setup, NDA confirmation  

**Checklist.**  
- [ ] Preparation checklist completed (skills screening, expected security level, required training defined)  
- [ ] Profile-based training track (Dev, DevOps, QA, etc.) started in the LMS or training platform  
- [ ] At L2/L3: security policy comprehension quiz completed (minimum score 80%; [Policy 33 §5.1](/sbd-toe/assets/policies/policy-contratacao-segura#51-processo-de-onboarding))  
- [ ] At L2/L3: access to a sandbox environment provided for practice (e.g. private Git repository, demo application, security tools) (`GOV-013`); it may be a shared practice sandbox, rather than one per contractor  
- [ ] NDA and confidentiality agreement digitally signed with timestamp  
- [ ] Technical onboarding checklist completed and validated by the team (Security Champion + Tech Lead)  
- [ ] Real access to systems granted only after all approval steps  
- [ ] "Ready for access" record documented in GRC with date, validator, and reference to all validations  

:::

**Artefacts & evidence.** Completed preparation checklist, Confirmed LMS enrolment, Validated quiz score, Sandbox access credentials, Digitally signed agreements, Onboarding checklist, GRC "ready for access" record

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Recommended | Basic preparation (`GOV-013` recommended at L1) |
| L2    | Yes | Full preparation + validated quiz |
| L3    | Yes | Full preparation + validated quiz |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Planning | Contract signed, project start date | HR / People Operations (coordination) + AppSec Engineer (validation) + Tech Lead (sandbox setup) | Completion 2–3 working days before the start date (the Manual's choice); Notification: Contractor informed by e-mail about the track |

**Useful links.**  
- [Ch. 13 - Training and Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle)  
- [Supplier Validation - US-06](#us-06---execução-de-fluxo-formal-de-validação-de-fornecedores)  
- [Contractor Validation Template](/sbd-toe/sbd-manual/governanca-contratacao/addon/template-validacao-contractors)
- [Sandbox Preparation Guide](/sbd-toe/sbd-manual/formacao-onboarding/addon/guia-preparacao-sandbox)  
- Canonical grounding: [`GOV-013`](./addon/catalogo-requisitos-governanca)  

---

### US-16 - Mandatory Training Track Before Access (Contractors) {#us-16---trilho-de-formação-obrigatória-pré-acesso-contractors}
**Context.** A contractor must not start work without having completed the mandatory security training. This story links Ch. 13 (Training) with Ch. 14 (Governance): who approves, with what SLA and how it is recorded.

:::userstory
**Story.**   
As **CISO + Training Manager**, I want **to define and execute a mandatory training track per contractor profile, with an explicit completion SLA before technical access**, so that **minimum security awareness, regulatory compliance (DORA, NIS2), and traceability of preparation are guaranteed**.

**Acceptance criteria (BDD).**  
- **Given** a newly hired contractor  
  **When** a training track is assigned in the LMS  
  **Then** they must complete the mandatory courses for the level, pass the quiz (minimum score 80%, at L2/L3) and have a consolidated record before real access  

**Checklist.**  
- [ ] Training track defined per profile (Developer, DevOps, QA, Architecture, etc.) with estimated duration  
- [ ] Mandatory courses listed and mapped to SbD-ToE chapters:  
    - **[O1] General Security Awareness** (2h) → Ch. 00 + 02 + 14  
    - **[O2] SbD-ToE Overview** (1h) → Ch. 01–03 (risk, requirements, threat modelling)  
    - **[O3] Secure Coding & SAST** (2h) → Ch. 06 (if developer)  
    - **[O4] CI/CD Security & Artefacts** (1h) → Ch. 07 (if DevOps)  
    - **[O5] Incident Response Basics** (1h) → Ch. 12  
    - **[O6] Supply Chain & Dependencies** (1h) → Ch. 05 (if involved with builds)  
- [ ] At L2/L3: assessment quiz per course (minimum score 80%) completed ([Policy 33 §5.1](/sbd-toe/assets/policies/policy-contratacao-segura#51-processo-de-onboarding))  
- [ ] Centralised register updated (LMS or Confluence) with dates, scores, validator  
- [ ] Statement of responsibility and confidentiality signed before access, at all levels ([Policy 33 §5.1](/sbd-toe/assets/policies/policy-contratacao-segura#51-processo-de-onboarding))  
- [ ] Completion SLA communicated to the contractor: the sign-off deadline of [US-15](#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso)  
- [ ] Automatic notification sent if the SLA is at risk (e.g. 2 days before the deadline)  
- [ ] At L2/L3: "training complete" sign-off provided to the AppSec Engineer (releases technical access); at L1, technical access depends on the signed statement ([Policy 33 §5.2](/sbd-toe/assets/policies/policy-contratacao-segura#52-bloqueio-de-acesso))  
- [ ] History kept in line with [Policy 33](/sbd-toe/assets/policies/policy-contratacao-segura#8-registo-e-rastreabilidade) (duration of the contract + 1 year)  

:::

**Artefacts & evidence.** Training track defined per profile, LMS enrolment, Quiz completion records, Completion sign-off, SLA compliance checklist, Notifications sent

> **Reference:** The levels of the training track, the quiz and the statement follow [Policy 33 §5.1](/sbd-toe/assets/policies/policy-contratacao-segura#51-processo-de-onboarding): track recommended at L1, 80% quiz mandatory at L2 and L3, statement at all levels. [`GOV-013`](./addon/catalogo-requisitos-governanca) sets the *sign-off* before access and the traceable record.

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Recommended | Track proportional to the access profile; the statement of responsibility and confidentiality is mandatory |
| L2    | Yes | Full track + minimum score of 80 % |
| L3    | Yes | Full track + minimum score of 80 % |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Planning | Contractor approved (end of US-06/US-15) | AppSec Engineer (completion validation) + Training Manager (track coordination; HR traceability) | At L2/L3, training completed before real access; at L1, signed statement before access; Notification: weekly if at risk, daily if `<`3 days |
| Governance | Contractor approved (end of US-06/US-15) | AppSec Engineer (completion validation) + Training Manager (track coordination; HR traceability) | At L2/L3, training completed before real access; at L1, signed statement before access; Notification: weekly if at risk, daily if `<`3 days |

**Useful links.**  
- [Ch. 13 - Training and Onboarding](/sbd-toe/sbd-manual/formacao-onboarding/aplicacao-lifecycle)  
- [Designation of Security Owners - US-09](#us-09---designação-formal-de-owners-de-segurança-por-aplicação)  
- [Technical Preparation - US-15](#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso)  
- Canonical grounding: [`GOV-013`](./addon/catalogo-requisitos-governanca)  

---

### US-17 - Secure Offboarding of Contractors and Supplier Termination {#us-17---offboarding-seguro-de-contractors-e-rescisão-de-fornecedores}
**Context.** When a contractor finishes the project or contract without a formal process, access may remain active and assets (code, credentials, documents) may not be recovered, with a risk of information leakage, residual access and breach of confidentiality.

:::userstory
**Story.**   
As **Security Champion + HR / People Operations + DevOps / SRE**, I want **to execute a formal and automatic secure offboarding process when a contractor finishes or a supplier is terminated**, so that **access is guaranteed to be fully revoked, assets recovered, confidentiality maintained, and legal compliance ensured**.

**Acceptance criteria (BDD).**  
- **Given** a contractor whose end date is known (or a supplier terminated with notice)  
  **When** the offboarding date arrives  
  **Then** access is revoked, assets recovered, and completion documented  

**Checklist.**  
- [ ] Offboarding checklist prepared 2 weeks in advance (DevOps / SRE, HR / People Operations, AppSec Engineer, Tech Lead)  
- [ ] Formal notification sent to the contractor/supplier with the exact deactivation date  
- [ ] Access to systems revoked (on the same day as the end date; ≤ 2 h for unplanned departures; immediately for security reasons):  
    - User accounts deactivated in Git, Jira, CI/CD  
    - SSH keys and API tokens removed  
    - VPN, cloud IAM access revoked  
    - MFA removed  
    - Corporate e-mail accounts deactivated (if applicable)  
- [ ] Assets recovered:  
    - Code/repositories transferred or archived (if the contractor developed them)  
    - Documentation delivered and versioned  
    - Laptop/hardware returned, wiped, and certified clean  
    - Secrets (API keys, passwords) rotated  
- [ ] Last backup of the contractor's work performed (e.g. clone of private repos)  
- [ ] Formal "offboarding complete" sign-off recorded in GRC with timestamp  
- [ ] Removal of access also for internal team members who leave the organisation, within the deadlines of [Policy 33 §7.2](/sbd-toe/assets/policies/policy-contratacao-segura#72-prazos-de-offboarding) (GOV-017)  
- [ ] Legal reminder sent to the contractor: Confidentiality obligations continue after termination (duration, consequences)  
- [ ] Offboarding report archived for 5 years ([Policy 33](/sbd-toe/assets/policies/policy-contratacao-segura#8-registo-e-rastreabilidade))  

:::

**Artefacts & evidence.** Completed offboarding checklist, Confirmation of access deactivation, Backup certificate, Recovered assets (inventory), GRC sign-off, Legal notice, Archived report

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes | Basic, with the deadlines of Policy 33 §7.2 |
| L2    | Yes | Full |
| L3    | Yes | Full + audit trail |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Operations | Known end date (scheduled), Immediate termination (unscheduled) | DevOps / SRE (technical access) + AppSec Engineer (validation) + HR / People Operations (timeline coordination; checkpoints) | Access revocation on the day of termination itself; ≤ 2 h for an unplanned departure; immediate when the departure is for security reasons ([Policy 33 §7.2](/sbd-toe/assets/policies/policy-contratacao-segura#72-prazos-de-offboarding)); Notification: HR sends notice 2 weeks in advance |
| Validation | Known end date (scheduled), Immediate termination (unscheduled) | DevOps / SRE (technical access) + AppSec Engineer (validation) + HR / People Operations (timeline coordination; checkpoints) | Access revocation on the day of termination itself; ≤ 2 h for an unplanned departure; immediate when the departure is for security reasons ([Policy 33 §7.2](/sbd-toe/assets/policies/policy-contratacao-segura#72-prazos-de-offboarding)); Notification: HR sends notice 2 weeks in advance |

**Useful links.**  
- [Supplier Reassessment - US-14](#us-14---reavaliação-contínua-e-rotação-de-fornecedores-pós-onboarding)  
- [Technical Preparation - US-15](#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso)  
- [Offboarding Checklist](/sbd-toe/sbd-manual/governanca-contratacao/addon/checklist-offboarding)  

---

### US-18 - Continuous Monitoring of Supplier Compliance (Alerts and Escalation) {#us-18---monitorização-contínua-de-conformidade-de-fornecedores-alertas-e-escalação}
**Context.** Suppliers are assessed periodically (US-14), but the risk that arises between cycles (CVEs, critical incidents, SLA changes, data breaches) is only detected if it is monitored continuously.

:::userstory
**Story.**   
As **AppSec Engineer + Operations (Ops)**, I want **to continuously monitor the compliance of critical suppliers (incidents, CVEs, SLA, organisational changes) and escalate automatically if gaps emerge**, so that **residual risk between formal assessment cycles is reduced and critical events are detected in real time**.

**Acceptance criteria (BDD).**  
- **Given** a critical supplier (L2–L3) with a contract in force  
  **When** an incident, critical CVE, SLA breach, or organisational change is reported  
  **Then** an automatic alert is generated and escalated to AppSec and Procurement  

**Checklist.**  
- [ ] Integration with the supplier's incident feed (status page, e-mail alerts, API)  
- [ ] Continuous monitoring of CVEs in the supplier's technical stack (via SBOM/SCA tool)  
- [ ] Automatic alert triggered if (indicative values, the Manual's choice):  
    - Critical CVE in a supplier dependency not mitigated within 72h (L3) or 7 days (L2)  
    - Security incident reported by the supplier  
    - SLA not met (e.g. uptime `<`99.5% for L3, `<`99% for L2)  
    - Change of ownership, location, or subcontracting  
- [ ] Automatic escalation with priority:  
    - **P1 (exploited critical CVE, serious incident):** immediate → AppSec Engineer + Procurement Officer + CISO  
    - **P2 (critical CVE with no known exploitation, significant incident):** ≤ 1h → AppSec Engineer + Procurement Officer  
    - **P3 (high CVE, moderate incident):** ≤ 4h → AppSec Engineer  
    - **Regulatory track (any severity):** GRC/Compliance + DPO ≤ 1h after confirmation ([Policy 32 §4.1](/sbd-toe/assets/policies/policy-irp#41-triagem-t0----15-minutos-de-detecção))  
- [ ] Automatic trigger of a special out-of-cycle review (US-14) if there is a critical gap  
- [ ] Record of alert, escalation, and action documented in GRC (audit trail)  
- [ ] Real-time dashboard with the status of critical suppliers and active alerts (visible to the board)  

:::

**Artefacts & evidence.** Incident feed configured, Active CVE monitoring, Alerts documented with timestamps, Escalation records, Dashboard, GRC audit trail

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | No | — |
| L2    | Recommended | Continuous monitoring recommended |
| L3    | Yes | Continuous monitoring with alerts and escalation |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Operations | Incident, critical CVE, SLA breach, contractual change | AppSec Engineer (initial setup) + Operations (Ops) (24x7 operation) | Triage ≤ 15 min after the alert; escalation by severity (P1 immediate; P2 ≤ 1h); GRC/Compliance + DPO ≤ 1h if there is a regulatory track |

**Useful links.**  
- [Supplier Reassessment - US-14](#us-14---reavaliação-contínua-e-rotação-de-fornecedores-pós-onboarding)  
- [Monitoring and Operations - Ch. 12](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle)  
- [Dependencies and SCA - Ch. 05](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle)  

---

### US-19 - Periodic Access Review: Contractors, Internal Identities and Privileged Accounts (Least Privilege) {#us-19}
**Context.** Contractors and staff gain initial access, but permissions accumulate over time ("access creep"). A compromised administration account is worth more than many user accounts. Without periodic review by identity type, the principle of least privilege is no longer met.

:::userstory
**Story.**   
As **Security Champion + DevOps / SRE + Tech Lead**, I want **to review periodically, at the cadence of each identity type, the access of active contractors, of internal identities and of the privileged and administration accounts of the supporting systems, validating that they only have the access needed for the project**, so that **the principle of least privilege is maintained, the risk of excessive access is reduced, and obsolete access is removed**.

**Acceptance criteria (BDD).**  
- **Given** active identities with access to systems (repos, CI/CD, databases, cloud IAM, VPN): contractors, internal identities and privileged and administration accounts  
  **When** the review cycle for the identity type arrives (contractors: half-yearly at L1, quarterly at L2/L3; internal identities: annual at L1, half-yearly at L2, quarterly at L3; privileged and administration accounts: quarterly at all levels)  
  **Then** access is validated with the Tech Lead, and excessive access is removed on the same day  
- **Given** a privileged or administration account of the supporting systems (production, cloud, CI/CD, databases, administration consoles)  
  **When** it is reviewed  
  **Then** it is confirmed to be dedicated and individual, separate from the everyday-use account, with multi-factor authentication and logging of actions  

**Checklist.**  
- [ ] List of active identities extracted from systems (Git orgs, Jira, VPN, Cloud IAM, databases), by type: contractors, internal identities, privileged and administration accounts  
- [ ] Schedule by identity type: contractors half-yearly (L1) and quarterly (L2/L3); internal identities annual (L1), half-yearly (L2) and quarterly (L3); privileged and administration accounts quarterly at all levels (GOV-014)  
- [ ] For each identity:  
    - Access listed in detail (repositories, CI/CD pipelines, databases, cloud resources, etc.)  
    - Tech Lead validates each access: **Needed for the current project?** (Yes/No/Modify)  
    - If **Not needed:** access removed on the same day  
    - If **Modify:** new scope configured, old one revoked  
    - If **Yes:** maintained with dated confirmation  
- [ ] Privileged and administration accounts of the supporting systems dedicated and individual, separate from everyday-use accounts, with multi-factor authentication and logging of actions (GOV-016)  
- [ ] At L2/L3: privileged access granted on a need basis and time-limited (*just-in-time*); emergency access (*break-glass*) logged and reviewed; administration consoles restricted to those who administer (GOV-016)  
- [ ] At L3: automated privileged access management (PAM) and logging of privileged sessions (GOV-016)  
- [ ] Service provider connections authorised and time-limited (GOV-016)  
- [ ] Review checklist completed and digitally signed by the Tech Lead + Security Champion  
- [ ] Notification sent to each holder informing them of the review outcome  
- [ ] If access is removed: clear notification indicating the reason and completion date  
- [ ] Record of changes documented in the audit trail (Git logs, IAM change log, etc.)  
- [ ] Consolidated report (% of access maintained, % removed) delivered to the AppSec Engineer  

:::

**Artefacts & evidence.** List of identities and access by type, Signed checklist, Notifications sent, Git/IAM change logs, Record of privileged and *break-glass* access, Consolidated report, Sign-off

> **Reference:** `GOV-016` covers the privileged and administration accounts of the systems that support the application; what the application itself imposes on its administrators belongs to [Ch. 02](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle) (`ACC-004`, `AUT-001`). The cadences for internal identities and privileged accounts are a choice of the Manual (`GOV-014`).

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes | Contractors half-yearly; internal annual; privileged quarterly (dedicated accounts, MFA, logging of actions) |
| L2    | Yes | Contractors and privileged quarterly; internal half-yearly; + *just-in-time* and *break-glass* logged |
| L3    | Yes | All quarterly; + PAM and logging of privileged sessions |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Validation | Schedule by identity type (contractors: half-yearly L1, quarterly L2/L3; internal: annual L1, half-yearly L2, quarterly L3; privileged: quarterly), Project change, Incident | Security Champion (coordination) + Tech Lead (validation of need) + DevOps / SRE (technical changes) | Review started and completed within **1 week** |

**Useful links.**  
- [Technical Preparation - US-15](#us-15---preparação-técnica-e-validação-de-contractors-pré-acesso)  
- [Offboarding - US-17](#us-17---offboarding-seguro-de-contractors-e-rescisão-de-fornecedores)  
- [Authentication and Access Requirements - Ch. 02](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle)  
- Canonical grounding: [`GOV-014`, `GOV-016`](./addon/catalogo-requisitos-governanca)  

---

### US-20 - Post-Project Feedback and Contractor Rating {#us-20---feedback-pós-projeto-e-rating-de-contractors}
**Context.** When a contractor finishes the project without an assessment of their security performance, the organisation has no data to decide on a new hire or a referral.

:::userstory
**Story.**   
As **Security Champion + Tech Lead**, I want **to collect structured post-project feedback on contractors covering security understanding, incidents, and recommendations**, so that **re-hire decisions are informed, the preparation programme is improved, and an assessment database is created**.

**Acceptance criteria (BDD).**  
- **Given** a contractor whose project is ending  
  **When** offboarding is initiated (US-17)  
  **Then** a feedback form is sent for the Tech Lead + AppSec Engineer to complete  

**Checklist.**  
- [ ] Feedback form created with structured questions:  
    - **Security:** Understanding of policies (scale 1–5), Best practices applied (Yes/No), Incidents during the project (Yes/No + desc)  
    - **Performance:** Code quality (1–5), Testing (1–5), Documentation (1–5)  
    - **Compliance:** Contractor followed mandatory procedures (Yes/No), Violations (Yes/No + desc)  
    - **Recommendations:** Areas for improvement in training/preparation, Overall security rating (1–5 stars)  
    - **Decision:** Re-hire recommended? (Yes/No/Maybe + justification)  
- [ ] Feedback collected from the Tech Lead + AppSec Engineer + Security Champion (consensus)  
- [ ] Result recorded in a centralised system (HR, Procurement, GRC) with date and reviewers  
- [ ] Rating (positive/neutral/negative) stored as a reference for future hiring  
- [ ] If there are multiple contractors from the same supplier: aggregated insights for supplier review (US-14)  
- [ ] Consolidated results published in a quarterly report of the contractor programme  

:::

**Artefacts & evidence.** Completed feedback form, Ratings recorded (HR/GRC system), Aggregation per supplier, Quarterly report, History of assessments

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | No | Optional |
| L2    | Recommended | Feedback recommended |
| L3    | Yes | Feedback and rating recorded |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Operations | Offboarding initiated (US-17) | Security Champion (coordination) + Tech Lead + AppSec Engineer (completion) | Feedback completed within **3 working days** after the end of the contract |

**Useful links.**  
- [Offboarding - US-17](#us-17---offboarding-seguro-de-contractors-e-rescisão-de-fornecedores)  
- [Supplier Reassessment - US-14](#us-14---reavaliação-contínua-e-rotação-de-fornecedores-pós-onboarding)  
- [Designation of Owners - US-09](#us-09---designação-formal-de-owners-de-segurança-por-aplicação)  

---

### US-21 - Contracting AI model suppliers {#us-21}

**Context.**
US-14 covers continuous reassessment of suppliers in general. When it comes to an **AI model supplier** (Anthropic, OpenAI, Google, Mistral, Cohere, HuggingFace, in-house *self-hosted* providers), clauses arise that traditional contracts did not cover: *data retention*, *training opt-out*, processing location (GDPR), audit rights over inference logs, SLA for notification of version changes, declared compliance with AI Act Art. 53/55 when the supplier supplies GPAI. This US operationalises those contractual requirements before the supplier enters the approved list (cross-link [`DEP-014`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-014)).

:::userstory
**Story.**
As **GRC / Compliance + Procurement** with support from **Legal**, I want each contract with an AI model supplier to include minimum clauses covering data handling, location, *audit rights*, change notification and applicable regulatory compliance, so that operational use of the supplier is legally and technically sustainable.

**Acceptance criteria (BDD).**
- **Given** that a new AI supplier is intended to be adopted for operational use
  **When** contractual due diligence begins
  **Then** the *due diligence* (cross-link Policy 33 §3) is extended with the AI-specific criteria: data retention, training opt-out, location (GDPR Art. 44–49), audit rights, notification SLA, AI Act Art. 53/55 when GPAI
- **Given** that the contract is finalised
  **When** the supplier is added to the approved list ([`DEP-014`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-014))
  **Then** the `contract_ref` references the contract in force and records critical clauses
- **Given** that the supplier changes its data model (e.g. a new training policy) or the model's major version
  **When** it is notified according to the contractual SLA
  **Then** a review runs (`appsec` + `grc`) before the *cutover*; without adequate notification, a proactive review is triggered

**Checklist.**
- [ ] Universal clauses of [US-02](#us-02---cláusulas-contratuais-de-segurança) (Policy 33 §4.1) applied at all levels: the model supplier is a supplier
- [ ] *Data retention*: declared (preference for zero retention for sensitive data); compatible with the classification of the data the system sends
- [ ] *Training opt-out*: contracted when applicable; declared when "opt-out by default"
- [ ] **Processing location**: documented; compliant with GDPR Art. 44–49 when there is personal data; clauses for *international transfers* when applicable
- [ ] **Audit rights**: contracted access to inference logs or equivalent when required (typical at L3)
- [ ] **Prior notification SLA** for changes that alter behaviour (major model version, data policy, discontinuation)
- [ ] **Availability SLA** declared; architectural *fallback* in case of *outage* (cross-link Ch. 04 §AI/ML)
- [ ] **Declared compliance with AI Act Article 53 (and Article 55, if the model has systemic risk)** when the supplier supplies GPAI
- [ ] **Declared compliance with GDPR Article 28** (processors) when personal data are involved
- [ ] Supplier included in the approved list ([`DEP-014`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-014)) with `risk_classification`
- [ ] Critical clauses recorded in the supplier's record sheet; review scheduled

:::

**🧾 Artefacts & evidence.**
- Contract signed with explicit clauses (referenced in `contract_ref` of the approved list)
- Supplier record sheet in the governance repository (`governance/ai-providers/<provider>.md`) with critical clauses
- Record of notifications received from the supplier + actions taken
- Periodic review documented according to the risk level

**⚖️ Proportionality L1–L3.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Recommended (AI-specific clauses; Policy 33 §10.7, Policy 39 §8, DEP-014) | Location + zero retention for sensitive data; the universal clauses of [US-02](#us-02---cláusulas-contratuais-de-segurança) (Policy 33 §4.1) are already mandatory |
| L2 | Yes | Detailed clauses: retention, opt-out, location, SLA; audit rights recommended ([Policy 33 §10.7](/sbd-toe/assets/policies/policy-contratacao-segura#107-operacionalização)) |
| L3 | Yes | Detailed clauses + operational audit rights + AI Act Article 53 (and Article 55, if the model has systemic risk) when GPAI; Legal review mandatory |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Pre-onboarding | Adoption of a new AI supplier | GRC / Compliance + Procurement + Legal | Before operational use |
| Operations | Change notification by the supplier | AppSec Engineer + GRC / Compliance | According to the contractual SLA; pre-*cutover* |
| Periodic review | Cadence by risk level | GRC / Compliance | L1 annual / L2 half-yearly / L3 quarterly; this is the review of the supplier's clauses, distinct from the general reassessment of suppliers (Policy 33 §10.7) |
| Discontinuation | Provider removed from the list | GRC / Compliance + DevOps / SRE | Migration plan before operational removal |

**Useful links.**
- 🔗 [`DEP-014` — List of approved AI providers](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-014)
- 🔗 [US-14 of Ch. 05 — AI BOM](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle)
- 🔗 [Policy 33 — Secure Contracting (AI providers annex)](/sbd-toe/assets/policies/policy-contratacao-segura)
- 🔗 [Policy 39 — AI BOM and Supply Chain](/sbd-toe/assets/policies/policy-ai-bom-supply-chain)
- 🔗 [Cross-check AI Act](/sbd-toe/cross-check-normativo/ai-act/intro)
- 🔗 [Cross-check GDPR](/sbd-toe/cross-check-normativo/gdpr/intro)

---

### US-22 - Formal approval and periodic audit of organisational policies {#us-22}

A policy not approved by senior management has no authority; a policy that is not audited loses adherence over time.  

**Context.** The chapter prescribes a set of relevant organisational policies (exception management, secure contracting, organisational traceability, supplier audit, governance KPIs — see intro §Relevant Organisational Policies) and the canonical checklist requires them to be *formally approved and audited*. US-12 formalises the policy for the **governance model**, but the rest of the body of policies is left without a user story that operationalises its cycle of approval by senior management and periodic audit. Without this cycle, the policies exist as a document but not as a living control: no one confirms that they remain approved, up to date and complied with.  

:::userstory
**Story.**   
As **GRC / Compliance** with the support of **CISO + Executive Management**, I want **to keep each organisational policy of the chapter in a formal cycle of approval by senior management and periodic adherence audit**, so that **the body of policies is guaranteed to have authority, be up to date and be effectively complied with and auditable**.  

**Acceptance criteria (BDD).**  
- **Given** a relevant organisational policy (exceptions, secure contracting, traceability, supplier audit, governance KPIs)  
  **When** it is created or revised  
  **Then** it is submitted for formal approval by senior management, with version, date and approver recorded before it comes into force  
- **Given** a policy in force  
  **When** the defined audit cycle arrives (at most annual)  
  **Then** practical adherence is audited, deviations are recorded and corrective action is generated with an owner and deadline  

**Checklist.**  
- [ ] Inventory of the chapter's relevant organisational policies maintained and versioned, with status (Mandatory/Recommended), owner and date of last approval  
- [ ] Each policy has formal senior-management approval recorded (version, date, approver) before it comes into force; review at least annually or after significant organisational change  
- [ ] Periodic adherence audit executed per defined cycle, with deviations recorded and corrective actions (owner + deadline) tracked through to closure  

:::

**Artefacts & evidence.** Versioned inventory of policies with status and owner; record of formal approval by senior management (version/date/approver); adherence audit report per cycle; corrective action plan for deviations.  

**Proportionality L1–L3.**  
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes | Mandatory policies approved; informal annual audit |
| L2    | Yes | Full set approved; formal annual audit with deviations recorded |
| L3    | Yes | Full set approved; formal audit ≤ annual + review upon organisational change; corrective actions tracked through to closure |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Planning | Creation or revision of a policy | GRC / Compliance + CISO + Executive Management (approval) | Approval before coming into force |
| Audit | Periodic cycle (≤ annual) or organisational change | GRC / Compliance + AppSec Engineer | Audit completed within the cycle; corrective actions with a defined deadline |

**Useful links.**  
- [Periodic Review Checklist — Governance and Contracting](/sbd-toe/sbd-manual/governanca-contratacao/canon/checklist-revisao)
- [Formal governance model — US-12](#us-12---formalização-de-modelo-de-governação-por-nível-de-risco)
- [Canonical exception management process](./addon/processo-excecoes)
- [Security Exception Management Policy](/sbd-toe/assets/policies/policy-gestao-excecoes)
- [Secure Contracting Policy](/sbd-toe/assets/policies/policy-contratacao-segura)
- [Organisational Traceability Policy](/sbd-toe/assets/policies/policy-rastreabilidade-organizacional)
- [Security Governance KPIs Policy](/sbd-toe/assets/policies/policy-kpis-governacao)

---

### US-23 - Coordinated vulnerability disclosure {#us-23---divulgação-coordenada-de-vulnerabilidades}

Vulnerabilities that arrive from outside do not pass through the internal scanners: without a known channel and response deadlines, they are lost or become public before the fix.

**Context.** `GOV-015` (mandatory from L1) requires a published coordinated vulnerability disclosure policy, with the scope of the systems covered and a channel for receiving external reports (e.g. `security.txt` according to RFC 9116, or a dedicated address); receipt is acknowledged and the initial assessment is carried out within defined deadlines (a choice of the Manual: acknowledgement within 5 working days, initial assessment within 15 days). Confirmed reports are handled as findings, affected users are informed of the fix or mitigation and disclosure is coordinated with the author of the report. The policy does not require rewards (*bug bounty*).

:::userstory
**Story.**
As an **AppSec Engineer**, with **GRC / Compliance**, I want to publish a vulnerability reporting channel and handle each external report within defined deadlines, so that no report is lost or becomes public before the fix, and affected users are informed of the fix or mitigation.

**Acceptance criteria (BDD).**
- **Given** an application on its way to go-live
  **When** the release is prepared
  **Then** the coordinated disclosure policy and the reporting channel are published, with the scope of the systems covered
- **Given** an external report received
  **When** the defined deadlines run
  **Then** receipt is acknowledged within 5 working days and the initial assessment is carried out within 15 days
- **Given** a confirmed report
  **When** it is recorded
  **Then** it is handled as a finding, with the SLAs of Policy 19 §4.3, and disclosure is coordinated with the author of the report
- **Given** a reported vulnerability that is being actively exploited
  **When** it is confirmed
  **Then** GRC / Compliance decides on the regulatory notification track of Policy 32 §6

**Checklist.**
- [ ] Coordinated disclosure policy published, with the scope of the systems covered
- [ ] Reporting channel published (`security.txt` according to RFC 9116, or a dedicated address)
- [ ] Receipt acknowledged within 5 working days and initial assessment within 15 days
- [ ] Confirmed reports handled as findings, with the SLAs of Policy 19 §4.3
- [ ] Affected users informed of the fix or mitigation
- [ ] Disclosure coordinated with the author of the report
- [ ] Actively exploited vulnerability routed to GRC / Compliance for the track of Policy 32 §6

:::

**Artefacts & evidence.** Published coordinated disclosure policy; `security.txt` or dedicated address; register of reports with dates of receipt, acknowledgement and initial assessment; findings linked to confirmed reports; communication to affected users; GRC / Compliance decision on regulatory notification, where applicable.

> **Reference:** The acknowledgement and initial assessment deadlines are a choice of the Manual (`GOV-015`); an applicable regime may set others. The management of findings follows Ch. 10 (`TST-003`) and regulatory notification follows [Policy 32 §6](/sbd-toe/assets/policies/policy-irp#6-notificação-regulatória).

**Proportionality L1–L3.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes | Policy published and reception channel (`GOV-015`) |
| L2    | Yes | Same |
| L3    | Yes | Same |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Release | Preparation of the go-live | AppSec Engineer + GRC / Compliance | Channel and policy published before go-live |
| Operations | External report received | AppSec Engineer | Acknowledgement within 5 working days; initial assessment within 15 days; fix within the SLAs of Policy 19 §4.3 |
| Operations | Reported vulnerability actively exploited | GRC / Compliance | In line with Policy 32 §6 |

**Useful links.**
- [Governance Requirements Catalogue (GOV-015)](/sbd-toe/sbd-manual/governanca-contratacao/addon/catalogo-requisitos-governanca)
- [Testing Strategy Policy (§4.3)](/sbd-toe/assets/policies/policy-estrategia-testes#43-slas-de-triagem-e-resolução)


---

### US-24 - Cryptographic dependencies on suppliers and external services {#us-24}

Part of the cryptography an application depends on lies outside its code, in the key management service, the identity provider, the certificate authority or a supplier's software. The application does not manage that infrastructure, but it depends on it and must know who answers for it.

**Context.** The [`ENC-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) requires the external cryptographic services to be identified from L1. The [`GOV-007`](/sbd-toe/sbd-manual/governanca-contratacao/addon/catalogo-requisitos-governanca#catálogo-gov---governação-e-contratação) requires, at L3, the CBOM or a cryptographic declaration from the supplier and, when the supplier supports a function covered by the `ENC-010`, its migration plan. The organisation's cryptographic policy, its PKI and its HSMs are outside the scope of the Manual: the application identifies the dependency, the interface and the owner, and hands that information over to the organisation's migration programme.

:::userstory
**Story.**
As **Procurement Officer**, with the **AppSec Engineer**, I want to obtain from suppliers and external services the cryptographic information on which the application depends and, at L3, the CBOM or a cryptographic declaration and the migration plan where applicable, so that dependencies outside the team's control have an owner and do not hold back the transition.

**Acceptance criteria (BDD).**
- **Given** an external cryptographic service on which the application depends
  **When** it is identified
  **Then** it is recorded with the interface used and the owner
- **Given** the validation of a supplier for an L3 application
  **When** onboarding or reassessment takes place
  **Then** the supplier delivers the CBOM or a cryptographic declaration of what it supplies and, when it supports a function covered by the `ENC-010`, its migration plan
- **Given** a supplier declaration
  **When** it is assessed
  **Then** what is declared is distinguished from what has been verified, and the decision is recorded
- **Given** the purchase of long-lived equipment or components with a hardware root of trust, in an L3 application
  **When** the supplier is assessed
  **Then** it declares how the root-of-trust mechanism is swapped (for example, a dual root or *hash*-based *firmware* signing), and the answer feeds into the purchase decision

**Checklist.**
- [ ] External cryptographic services identified with interface and owner (L1+)
- [ ] At L3: CBOM or cryptographic declaration from the supplier
- [ ] At L3: supplier migration plan when it supports a function of the `ENC-010`
- [ ] At L3: declaration of how the root-of-trust mechanism is swapped, when purchasing long-lived equipment or components
- [ ] Declared and verified distinguished in the validation record
- [ ] Information handed over to the organisation's migration programme, where one exists

:::

**Artefacts & evidence.** Record of external cryptographic dependencies with an owner; CBOM or cryptographic declaration from the supplier (L3); supplier migration plan (L3, where applicable).

**Proportionality L1–L3.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes | External dependencies identified with an owner |
| L2    | Yes | Same, in the CBOM |
| L3    | Yes | Same + CBOM or cryptographic declaration from the supplier and migration plan where applicable; root-of-trust swap declared for long-lived equipment |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Pre-onboarding | Contracting or renewal of a supplier with a cryptographic function | Procurement Officer + AppSec Engineer | Before onboarding |
| Periodic review | Supplier reassessment or review of the `ENC-010` plan | AppSec Engineer | At reassessment |

**Useful links.** [US-06 — Supplier validation](#us-06---execução-de-fluxo-formal-de-validação-de-fornecedores) · [Policy 33 — Secure Contracting](/sbd-toe/assets/policies/policy-contratacao-segura) · [Policy 11 §12 — CBOM](/sbd-toe/assets/policies/policy-sbom#12-cbom-inventário-criptográfico)

---

## 📊 Global Traceability Matrix {#-matriz-de-rastreabilidade-global}

The following table consolidates the traceability practices applied in each chapter, showing the focal point for audit and governance:

| Chapter | US | Context | Main artefact | Responsible |
|----------|----|---------|--------------------|-------------|
| **Ch. 02** | US-04 | Requirements with `SEC-Lx-*` tags | Backlog with traceability | QA / Product Owner |
| **Ch. 07** | US-09 | Logs and commit-build-release correlation | CI/CD reports + audit trail | DevOps / SRE |
| **Ch. 08** | US-05 | Versioned and traceable modules | IaC module history | DevOps / SRE |
| **Ch. 09** | US-06 | SBOM with provenance per image | `sbom.json` + metadata | DevOps / SRE |
| **Ch. 11** | US-05 | End-to-end traceability (build → deploy → runtime) | Attestations + deploy logs | DevOps / SRE |
| **Ch. 12** | US-09 | Correlated security events | Events + SIEM logs | Operations (Ops) / AppSec Engineer |
| **Ch. 14** | US-04 | Organisational metrics dashboard | Dashboard + quarterly reports | AppSec Engineer + GRC / Compliance |

**Notes:**
- Each chapter has **a traceability focal point** that is integrated into the organisational matrix
- **Ch. 14 - US-04** aggregates data from all chapters for executive visibility
- All artefacts must be **versioned** and **auditable** according to level L1–L3
- **Minimum SLA:** that of [Policy 35 §5](/sbd-toe/assets/policies/policy-kpis-governacao#5-cadência-de-recolha-e-reporte): report to the CISO / Executive Management annually (L1), half-yearly (L2) and quarterly (L3); dashboard monthly (L2) and continuous (L3)

---

## 📦 Expected artefacts {#-artefactos-esperados}

| Artefact | Evidence |
|-----------|-----------|
| Exception register with approval authorities | Versioned GRC tool, auditable decisions |
| Contracts with clauses | Legally validated documents |
| Supplier reports | Audits and findings, technical analysis |
| Organisational dashboard | Metrics per project and application |
| KPI reports | Quarterly/half-yearly consolidation |
| Supplier validation form | Completed questionnaire, AppSec analysis, GRC record |
| Exception table with revalidation schedule | Traceability with expiry dates |
| Compliance repository per app | Versioned YAML/MD file, Auditable history |
| Owner designation document | Centralised register with validated training |
| Periodic validation reports | Checklist + Action plan, cycle history |
| KPI and maturity dashboard | Metrics per chapter, Historical trends |
| SbD-ToE Governance Policy | Approved document, Approval authority levels, Decision template |
| Centralised compliance checklist | Versioned file per app (YAML/MD), Git history |
| Supplier reassessment schedule | Quarterly/half-yearly/annual planning, Automatic notifications |
| Coordinated disclosure policy and reporting channel | `security.txt` or dedicated address, register of reports with deadlines |

---

## ⚖️ L1–L3 proportionality matrix {#️-matriz-de-proporcionalidade-l1l3}

| Practice | L1 | L2 | L3 |
|---------|----|----|----|
| Formal exceptions with approval authorities | Mandatory (formal record in the simple form; approval authority of Policy 05 §6) | Mandatory | Mandatory |
| Contractual clauses | Mandatory (minimum clauses) | Mandatory; prior notification of changes recommended (SaaS and API) | Mandatory + audits; prior notification of changes recommended (SaaS and API) |
| Continuous supplier validation | Mandatory by event (Policy 33 §6.2); annual recommended | Mandatory (annual) | Mandatory (half-yearly) |
| Cryptographic dependencies on suppliers (US-24) | Identified, with an owner | Same, in the CBOM | Same + CBOM or cryptographic declaration and migration plan where applicable; root-of-trust swap declared for long-lived equipment |
| Organisational traceability | Recommended (basic record) | Reports mandatory; dashboard recommended | Mandatory |
| Governance KPIs | Mandatory (basic: minimum compliance KPIs and annual reporting, Policy 35 §2) | Mandatory | Mandatory |
| Formal supplier validation flow | Mandatory (questionnaire or checklist) | Mandatory | Mandatory + SBOM, CBOM or cryptographic declaration, incident notification SLA and formal right to audit |
| Continuous review of exceptions | Mandatory (by event and at expiry, in the simple form) | Mandatory (at each renewal, Policy 05 §8) | Mandatory (at each renewal + in each iteration, Policy 05 §9) |
| Compliance repository per app | Recommended (basic record) | Mandatory | Mandatory |
| Formal designation of security owners | Mandatory | Mandatory | Mandatory |
| Periodic compliance validation | Mandatory by event (Policy 34 §5.1); annual recommended | Mandatory (half-yearly) | Mandatory (quarterly) |
| Maturity KPIs and executive reporting | Mandatory (basic: minimum compliance KPIs and annual reporting, Policy 35 §2) | Mandatory | Mandatory |
| Formal governance model | Mandatory (model approved by senior management, with the approval authorities of Policies 05 §6 and 03 §7) | Mandatory | Mandatory |
| Centralised checklist per chapter | Recommended (basic, updated by event) | Mandatory | Mandatory |
| Post-onboarding supplier reassessment | Mandatory by event (Policy 33 §6.2); annual recommended | Annual / critical event | Half-yearly / critical event |
| Technical preparation of contractors | Recommended (basic) | Mandatory + validated quiz | Mandatory + validated quiz |
| Pre-access training track | Recommended (proportional to the access profile) + mandatory statement of responsibility and confidentiality | Mandatory + 80% score | Mandatory + 80% score |
| Secure offboarding | Basic (deadlines of Policy 33 §7.2 at all levels) | Mandatory | Mandatory + audit trail |
| Continuous supplier monitoring | No | Recommended | Mandatory |
| Periodic access review (contractors, internal, privileged) | Contractors half-yearly; internal annual; privileged quarterly | Contractors and privileged quarterly; internal half-yearly | Quarterly |
| Post-project feedback | Optional | Recommended | Mandatory |
| Coordinated vulnerability disclosure | Mandatory | Mandatory | Mandatory |
| Contracting AI model suppliers (US-21) | Recommended (AI-specific clauses); universal clauses of US-02 mandatory | Detailed clauses; audit rights recommended | Detailed clauses + operational audit rights + AI Act when GPAI; Legal review |
| Approval and audit of organisational policies (US-22) | Mandatory policies approved; informal annual audit | Full set approved; formal annual audit | Full set; formal audit ≤ annual + review upon organisational change |

---

## Final recommendations {#-recomendações-finais}

- Exceptions follow US-01, with approval authorities by level, and US-07, which ensures continuous traceability and automatic revalidation.  
- The formal governance model (US-12) sets the criteria, the approval authorities per L1–L3 and the mandatory training of those who approve (Ch. 13).  
- Suppliers enter the model through contractual integration (US-02), initial validation (US-06), periodic reassessment (US-14) and continuous monitoring (US-18).  
- Contractors have a lifecycle of their own: technical preparation (US-15), mandatory training (US-16), access review (US-19) and offboarding (US-17).  
- The designation of owners (US-09) gives continuity to security decisions.  
- The compliance repository (US-08) and the checklist per chapter (US-13) consolidate the status of practices per application, chapter and cycle.  
- Periodic validations (US-10, US-13, US-14, US-19) detect deviations early.  
- Governance KPIs (US-05, US-11) and organisational traceability (US-04) give management the evidence on which to decide.  
- Preparation of and feedback on contractors (US-15, US-16, US-20) feed the decision on future hires.
