---
id: aplicacao-lifecycle
title: How to Do It
description: How to apply secure development practices in each phase of the SDLC, with reusable user stories, auditable artefacts and an L1–L3 proportionality matrix
tags: [tipo:aplicacao, ciclo-vida, desenvolvimento, codificacao-segura, validacao, user-stories]
genia: us-format-normalization
translation:
  source_locale: pt
  source_path: 010-sbd-manual/06-desenvolvimento-seguro/aplicacao-lifecycle.md
  source_sha256: fabbf41addad729ddade8172179e7b0f83b000ec289f9abee905547d717330ae
  source_commit: 49cc00e9ef1910f2a097a789898bb96ec7b30f99
  target_sha256: 004d2bb6ed0108761baae1028a4d9b4ee3c890967332e239a0ad07c11bb248bf
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, chapter_role, como_fazer, cra_support_period, cycle_iteration, discipline, eu_placing_on_market, eu_startups, framework_source_corpus, lifecycle_phase, mapping, practitioner_manual, provenance, requirement_runtime, risk_level, role_tech_lead, sbdtoe_sbd, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 02780acf6c9375a5023b945133fc0a158f822c2702f3cdbd93b5718e67e49a3a
  translated_at: 2026-12-08T12:46:11Z
  stamped_at: 2026-12-08T12:46:11Z
  reviewed_by: null
---

# Applying in the Lifecycle - Secure Development

Secure development requires consistent application in every phase of the software lifecycle. This document shows how the chapter's prescriptions translate into daily practice: when to apply them, who carries them out, which user stories enter the backlog and which evidence enables audit and governance. The goal is for secure development to be a measurable and traceable habit, part of product quality.

---

## 🧭 When to apply {#-quando-aplicar}

Security accompanies the project from the outset, and not only in the final phases. The following table shows at which moments of the SDLC each practice must be applied and the action expected at each of them.

| SDLC Phase          | Specific moment                          | Expected action                                       |
|-----------------------|----------------------------------------------|-----------------------------------------------------|
| Planning           | Definition of stack, dependencies, guidelines | Create/adapt secure guidelines                    |
| Development       | When writing/refactoring code                 | Apply linters, local validations                  |
| Code Review     | On every PR / merge                           | Checklist and formal validation                        |
| Continuous Integration   | Pipeline execution                         | SAST, validation of dependencies and *rulesets*        |
| Pre-production          | Go-live / release                            | Validation of exceptions, final checklist              |
| Operation / Maintenance | Updates, patches, refactorings        | Review of guidelines, dependencies and exceptions      |

---

## 🧱 Secure development gates (proposed → reviewed → validated → accepted) {#-gates-de-desenvolvimento-seguro-proposto--revisto--validado--aceite}

With frequent deliveries and contributions from diverse origins, secure development cannot depend on “trust” in the origin of the code. SbD-ToE treats all code as untrusted input until there is sufficient validation and verifiable evidence.

For this reason, code acceptance must be treated as a process with explicit states:

- **Proposed**: change created, not yet understood or validated (maximum risk).  
- **Reviewed**: human technical understanding confirmed (reduced risk).  
- **Validated**: empirical validation completed (tests + relevant automated validations).  
- **Accepted**: explicit decision to incorporate, assigned to an identifiable role, with recorded evidence.

These states are practical mechanisms for reducing the risk introduced by the development process.

| Gate | Entry state | Mandatory action | Minimum evidence | Responsible role |
|-----|-------------------|------------------|------------------|------------------|
| G1 | Proposed | Structured human review with a checklist | Approval recorded in the PR + checklist | **Scrum Master / Team Lead** (with execution by **Developer** / **Quality Assurance (QA)**) |
| G2 | Reviewed | Automated technical validation | CI/CD reports + logs + tests | **DevOps / SRE** + **Developer** |
| G3 | Validated | Final acceptance decision | Final approval + reference to exceptions | **Tech Lead** (L1) · **AppSec Engineer** (L2/L3) · **Executive Management** (L3 when applicable) |

> Failing a gate implies correction or rejection.  
> A PR must not be “accepted” without passing through G1–G3 with evidence.

> G1, with human review of every PR, applies under appetite AP1, the default level. With appetite AP2 or AP3 declared for the change class, and its preparation, G1 is done by sampling and by exception (AP2), or by independent verification with a sample reviewed afterwards (AP3), and G3 is decided by the criteria approved under AP3. Sensitive classes always stay at AP1, and exceptions are always human ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)).

---

## 👥 Who carries out each action {#-quem-executa-cada-ação}

Several roles contribute to security in development, in complementary ways. The following table sets out these responsibilities, using only the roles defined in SbD-ToE.

| Role (SbD-ToE) | Key responsibilities |
|---|---|
| **Developer** | Apply guidelines, linters and local validations; record deviations and propose *tailoring* when necessary |
| **Quality Assurance (QA)** | Validate quality and security criteria in PRs; confirm criteria and exceptions; support evidence and traceability |
| **Scrum Master / Team Lead** | Ensure that G1 and G3 are carried out; confirm checklists; ensure integration into the agile cycle; block merges without evidence |
| **Tech Lead** | Give final PR acceptance at L1 (G3); review PRs with GenAI output (Policy 16 §10); validate new dependencies; give final release approval at L1 (Policy 26 §4.1); ensure the independent review of PRs written by agents (US-18) |
| **DevOps / SRE** | Automate linters/SAST; version and distribute organisational *rulesets*; apply enforcement and *quality gates* in pipelines |
| **AppSec Engineer** | Define minimum criteria; approve exceptions; validate critical dependencies; map requirements and findings to OWASP/ASVS/CWE; define L1–L3 profiles |
| **Software Architects** | Define standards per stack, structural decisions and baseline guidelines; approve the technical curation of guidelines/rulesets; ensure architectural consistency |
| **Product Owner (PO)** | Prioritise work (including debt and exceptions); ensure that security requirements enter the backlog and are accepted with objective criteria |

> Note: tools may support and automate, and responsibility for accepting code is always assigned to identifiable human roles.

---

## 📖 Reusable User Stories {#-user-stories-reutilizáveis}

### US-01 - Secure Development Guidelines {#us-01---guidelines-de-desenvolvimento-seguro}

**Context.**  
Clear guidelines, versioned per *stack*, avoid ad-hoc decisions and ensure consistency. They work as a governance mechanism, updated, reviewed and applied day to day. The existence of *rulesets* derived from linters and automated analysers, with documented *tailoring*, significantly reduces the risks of subjective interpretation.

:::userstory
**Story.**   
As a **Developer**, I want to apply the approved secure code guidelines, so that consistency is ensured and vulnerabilities are reduced from the start.

**Acceptance criteria (BDD).**
- **Given** that the team starts development on a defined *stack*  
  **When** the Developer consults the approved guidelines  
  **Then** they apply the mandatory minimum rules and record any justified deviation

**Checklist.**
- [ ] `guidelines-stack.md` referenced in the project README  
- [ ] Linter/analyser configuration files present and versioned  
- [ ] Minimum rules applied  
- [ ] *Tailoring* documented (`rules/README.md`) and approved (by **Software Architects** / **AppSec Engineer** as applicable)  
- [ ] Deviations recorded in `excecoes-seguranca.md`  
- [ ] Evidence of PR review
:::

**Artefacts & evidence.**
- Artefacts: `guidelines-stack.md`, `rules/` directory  
- Evidence: commit IDs + PR history

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes          | Upstream rules with minimal adjustments |
| L2    | Yes          | Curated organisational set |
| L3    | Yes          | Periodic audit and *policy-as-code* |

**Integration into the SDLC.**
| Phase        | Trigger            | Responsible                                   | SLA              |
|-------------|--------------------|-----------------------------------------------|------------------|
| Planning | Stack definition | **Software Architects** + **Developer**    | Before the 1st sprint |

**Useful links.**  
[Secure Development](/sbd-toe/sbd-manual/desenvolvimento-seguro/intro)

---

### US-02 - Secure Code Review {#us-02---revisão-de-código-segura}

**Context.**  
Code review is also a security control point. When systematised with a checklist, reviews prevent vulnerabilities, promote knowledge sharing and create a formal record of compliance.

:::userstory
**Story.**   
As a **Scrum Master / Team Lead**, I want to ensure that every PR covered by Policy 15 §2 is reviewed with a security checklist, so that vulnerabilities are prevented and a record of compliance is kept.

*(Carried out by: **Developer** / **Quality Assurance (QA)** under the governance of the **Scrum Master / Team Lead**)*

**Acceptance criteria (BDD).**
- **Given** that a PR is created  
  **When** it is submitted for review  
  **Then** the security checklist is filled in and the PR is only accepted after validation

**Checklist.**
- [ ] `checklist-pr.md` included in the **PR template**  
- [ ] Critical items validated (authentication, inputs, dependencies)  
- [ ] Security comments recorded when applicable  
- [ ] Security events of the changed flow recorded in accordance with the catalogue of critical events (Ch. 12, OPS-002), with the minimum fields of Policy 29 §4  
- [ ] **PR automatically rejected if the checklist is not complete**  
- [ ] The PR only progresses when there is recorded human approval (“reviewed” state) or, with appetite AP2 or AP3 declared, under the terms of G1 above
:::

**Artefacts & evidence.**  
`checklist-pr.md` (PR template), history and comments in the PR

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes          | Checklist mandatory for changes in the sensitive classes (`DEV-004`); for the remaining business logic, review recommended (Policy 15 §2) |
| L2    | Yes          | Complete checklist and one reviewer on every PR; **AppSec Engineer** for the sensitive classes |
| L3    | Yes          | Two reviewers, with a review dedicated to security; **AppSec Engineer** for the sensitive classes |

**Integration into the SDLC.**
| Phase              | Trigger  | Responsible                                                     | SLA          |
|-------------------|----------|------------------------------------------------------------------|--------------|
| Code review | PR opened | **Developer** / **Quality Assurance (QA)** + **Scrum Master / Team Lead** | Before the merge |

---

### US-03 - Dependency Management in Code {#us-03---gestão-de-dependências-no-código}

**Context.**  
Every external dependency added to the project is a potential entry point for supply chain risks. Rigorous management of these dependencies ensures that obsolete, vulnerable or malicious software is not introduced.

:::userstory
**Story.**   
As a **Developer**, I want to justify in the PR each external dependency that I introduce, so that its entry into the code is decided on the basis of need, licence, maintenance and known CVEs.

**Acceptance criteria (BDD).**
- **Given** that a PR introduces a new dependency  
  **When** it is submitted for review  
  **Then** it includes the justification for the dependency and proceeds to approval in accordance with [05-US-01](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-01---gestão-de-dependências-seguras)

**Checklist.**
- [ ] Justification for the dependency in the PR (need, licence, maintenance and known CVEs)  
- [ ] Dependency listed in `sbom-deps.json`  
- [ ] No critical CVEs (or formal exception approved)  
- [ ] Approval in accordance with [05-US-01](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-01---gestão-de-dependências-seguras) (formal and recorded from L2 onwards)  
- [ ] *Lock file* versioned in accordance with [05-US-15](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-15---pinning-de-versões-e-integridade-por-hash)
:::

**Artefacts & evidence.**
- Artefact: `sbom-deps.json`  
- Evidence: justification in the PR; from L2 onwards, record in `dependencies-approval.md`

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes          | Justification in the PR; formal approval is recommended and the record in `dependencies-approval.md` is optional (Policy 10 §3.3) |
| L2    | Yes          | Formal approval and record in `dependencies-approval.md` (Policy 10 §3.3) + recorded provenance |
| L3    | Yes          | Approval by the **AppSec Engineer** (Policy 10 §11) |

**Integration into the SDLC.**
| Phase            | Trigger              | Responsible                         | SLA            |
|-----------------|----------------------|-------------------------------------|----------------|
| Development | Dependency inclusion | **Developer** + **Tech Lead** / **AppSec Engineer** (L3) | Before the merge |

**Note - intersects with other practices**  
The approval of the dependency follows [05-US-01](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-01---gestão-de-dependências-seguras) and the *pinning* follows [05-US-15](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-15---pinning-de-versões-e-integridade-por-hash), with the levels of Ch. 05; this story keeps the justification in the PR, which the chapter requires at L1 («justified dependencies»). It also intersects with [Dependencies, SBOM and SCA](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro) and, to some extent, enables *drift* monitoring as indicated in [Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro).

---

### US-04 - Automation in CI/CD (Linters & SAST) {#us-04---automatização-em-cicd-linters--sast}

**Context.**  
Automating validations in CI/CD pipelines ensures consistency, speeds up the detection of flaws and creates continuous evidence. Automation removes distraction and forgetfulness from repetitive controls.

:::userstory
**Story.**   
As **DevOps / SRE**, I want to integrate linters and SAST into the pipeline, so that flaws are detected early and continuous evidence is generated.

**Acceptance criteria (BDD).**
- **Given** that the pipeline is executed  
  **When** linters and SAST run  
  **Then** reports are archived and the build fails on critical findings

**Checklist.**
- [ ] Jobs configured in the pipeline  
- [ ] Severity limits (*thresholds*) defined  
- [ ] Reports archived immutably  
- [ ] Build fails on High/Critical (L1 and L2) and Medium+ (L3) findings, in accordance with Policy 17 §4.1  
- [ ] The PR only progresses to “validated” when G2 is satisfied (CI/CD evidence)
:::

**Artefacts & evidence.**
- Artefact: `ci/pipeline.yml`  
- Evidence: archived SARIF/JSON reports

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes          | Security linters + SAST blocking High/Critical findings |
| L2    | Yes          | Full SAST + severity *gating* (High/Critical blocking) |
| L3    | Yes          | SAST + additional validations (IaC/DAST) |

**Integration into the SDLC.**
| Phase | Trigger            | Responsible       | SLA        |
|------|--------------------|-------------------|------------|
| CI/CD| Pipeline execution  | **DevOps / SRE**  | Every build |

**Useful links.**  
[Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro)

---

### US-05 - Management of Technical Exceptions {#us-05---gestão-de-exceções-técnicas}

**Context.**  
Not every control can always be applied in good time, and so there are technical exceptions. If they are not formally recorded, approved and temporary, they become risk debt and create persistent vulnerabilities.

:::userstory
**Story.**   
As an **AppSec Engineer**, I want technical exceptions to be recorded and approved by the approval authority of Policy 05 §6, so that traceability, mitigation and future review are ensured.

**Acceptance criteria (BDD).**
- **Given** that an exception is requested  
  **When** the approver at the authority level of Policy 05 §6 assesses the proposed justification and mitigation  
  **Then** they approve or reject the exception and set the expiry date, within the TTL of Policy 05 §7

**Checklist.**
- [ ] Exception recorded in `excecoes-seguranca.md`  
- [ ] Alternative mitigation defined  
- [ ] Expiry date assigned  
- [ ] Reassessment scheduled
:::

**Artefacts & evidence.**
- Artefact: `excecoes-seguranca.md`  
- Evidence: formal approval in an issue/PR

**Exception in this domain.**
| Field | In this domain |
|---|---|
| Trigger | SAST, linter or code review finding that remains in the code (demonstrable false positive, framework constraint, backward compatibility) |
| Technical mechanism | Marking in the tool (`mute`, `waive`) plus an inline annotation `@sec:justificado: <ID-exceção>` and an entry in `excecoes-aprovadas.yml`; marking in the tool does not replace approval |
| Typical compensating mitigation | Upstream validation, a test targeted at the affected path, mandatory code review of the file |
| Evidence | `excecoes-seguranca.md` or `excecoes-aprovadas.yml`, approval in the PR |
| Rules | Approval authority (§6), TTL and alert (§7) and reassessment (§8) of [Policy 05](/sbd-toe/assets/policies/policy-gestao-excecoes); process in [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Critical is not acceptable at L3. |
| More restrictive in this domain | Revalidation per sprint at L2; executive approval and compensating plan at L3 |

Specifics: [Exceptions and justifications](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/excecoes-e-justificacoes).

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes          | One-line record with owner, justification, a deadline of at most 90 days and the approver at the authority level of Policy 05 §6 (`DEV-005`) |
| L2    | Yes          | Revalidation per sprint |
| L3    | Yes          | Executive approval + compensating plan |

**Integration into the SDLC.**
| Phase    | Trigger            | Responsible                                  | SLA              |
|---------|--------------------|-----------------------------------------------|------------------|
| Release | Exception requested | **AppSec Engineer** + **Product Owner (PO)** | Before go-live |

**Useful links.**  
[Security Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro)

---

### US-06 - Validated Use of GenAI {#us-06---uso-validado-de-genia}

**Context.**  
Generative AI tools (GenAI) speed up code writing, but they can introduce vulnerabilities, licence violations and misalignment with mandatory technical rules. Their use must be traceable, validated and always subject to human technical review.  
Review of every PR applies under appetite AP1; with appetite AP2 or AP3 declared and its preparation, it is done by sampling and by exception or by independent verification, outside the sensitive classes ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)).  
Whoever submits always reviews the output before submitting, at any level. Code review focused on GenAI output belongs to the Tech Lead, to whom Policy 16 §10 assigns it, and Policy 16 §4 makes it recommended at L1, mandatory at L2 and mandatory with AppSec at L3. 02-US-14 (Ch. 02) refers here.

:::userstory
**Story.**   
As a **Developer**, with review by the **Tech Lead**, I want to use generative AI with mandatory human review, SAST/SCA gates and explicit technical constraints, so that productivity is accelerated without compromising security.

**Acceptance criteria (BDD).**
- **Given** that a Developer generates code, configuration or tests with an automated assistant (including GenAI)  
  **When** they submit the PR  
  **Then** the PR is only accepted after the recorded review by whoever submits it, at any level, and the SAST/SCA gates; at L2 and L3, also after review by another person (`IDE-003`)
- **Given** that a Developer generates code with GenAI  
  **When** they submit it for review  
  **Then** the code is only accepted if it complies with the guidelines, the project's technical constraints and licensing
- And the PR does not progress without evidence of human review (G1) and validation (G2)

**Checklist.**
- [ ] Human technical review of the output by the **Developer** who submits it, from L1 onwards; review focused on GenAI output by the **Tech Lead**, recommended at L1 and mandatory from L2 onwards, with the **AppSec Engineer** at L3 (Policy 16 §4)  
- [ ] SAST/SCA gates executed, in accordance with Policy 17 §4.1, from L1 onwards  
- [ ] Use recorded in `uso-genia.md` or in the PR (optional at L1; mandatory from L2 onwards)  
- [ ] Technical constraints versioned and applicable to the project (`constrangimentos-dev.md`) (recommended at L1; mandatory from L2 onwards)  
- [ ] Licence compliance verified (recommended at L1; mandatory from L2 onwards)  
- [ ] No secret, credential or sensitive data included in prompts or generated artefacts  
- [ ] Evidence attached to the PR (includes links to validations and to the relevant constraint)
:::

**Artefacts & evidence.**
- Artefacts: `uso-genia.md`, `constrangimentos-dev.md`  
- Evidence: review comments + validations in the PR

> **AI note:** This story applies to all code, configuration or tests generated with automated assistants, including generative AI. That output can introduce vulnerabilities, licence violations and misalignment with the project's technical constraints, and is therefore treated as third-party code. The practice is the code review of 06-US-02 with the SAST/SCA gates, mandatory from L1 onwards; AI adds the recording of AI use in the PR and the licence check, mandatory from L2 onwards (Policy 16 §4), and responsibility for approval remains human. 02-US-14 refers to this story.

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes          | Review by whoever submits + SAST/SCA gates; recording of use optional; licence and constraints recommended |
| L2    | Yes          | Same as L1 + review by another person (`IDE-003`), recording of use, licence check and constraints mandatory |
| L3    | Yes          | Same as L2 + formal review with AppSec Engineer + additional validations + reinforced evidence |

**Integration into the SDLC.**
| Phase            | Trigger   | Responsible                         | SLA           |
|-----------------|-----------|--------------------------------------|---------------|
| Development | GenAI use  | **Developer** + **Tech Lead** | Before the merge |

**Useful links.**  
[Secure Development](/sbd-toe/sbd-manual/desenvolvimento-seguro/intro)

---

### US-07 - Governance and Curation of Guidelines {#us-07---governação-e-curadoria-de-guidelines}

**Context.**  
Active governance of the guidelines ensures that they evolve with technologies and with emerging vulnerabilities. Formal publication and periodic review are mechanisms of control and compliance.

:::userstory
**Story.**  
As an **AppSec Engineer**, I want to review and publish curated guidelines at the cadence of the risk level, so that continuous updating and formal governance of secure development practices are ensured.

**Acceptance criteria (BDD).**
- **Given** that the review cycle is under way or a new *stack* emerges  
  **When** the *rulesets* are updated  
  **Then** a **release/tag** approved by **Software Architects** and **AppSec Engineer** is published (and, when applicable, operationalised by **DevOps / SRE**)

**Checklist.**
- [ ] *Rulesets* assessed and documented  
- [ ] *Tailoring* validated  
- [ ] Configurations versioned and published  
- [ ] Changelog included in the release  
- [ ] Periodic review recorded, at the cadence of the level (Policy 14 §6)  
- [ ] Mapping updated for ASVS/CWE
:::

**Artefacts & evidence.**
- Artefact: `rules/` directory  
- Evidence: release/tag + changelog

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes          | *Default* upstream rules, approved and reviewed within the validity period; annual review or on a major stack change (Policy 14 §6) |
| L2    | Yes          | Mandatory organisational curation; quarterly review or on a major stack change |
| L3    | Yes          | *Policy-as-code* + controlled distribution; continuous review, with a formal quarterly review and automatic alerts for new upstream rules |

**Integration into the SDLC.**
| Phase       | Trigger               | Responsible                                                     | SLA       |
|------------|-----------------------|------------------------------------------------------------------|-----------|
| Governance | New stack or review | **Software Architects** + **AppSec Engineer** + **DevOps / SRE** | Within 2 wks. |

---

### US-08 - Traceability with Security Annotations {#us-08---rastreabilidade-com-anotações-de-segurança}

**Context.**  
Security validations must be traceable back to the original requirements. Standardised annotations (`@sec:*`) in code and tests make it possible to link implementation, requirements and audit evidence unambiguously.

:::userstory
**Story.**   
As a **Developer**, I want to annotate security validations with `@sec:*`, so that end-to-end traceability up to the backlog is ensured.

**Acceptance criteria (BDD).**
- **Given** that a Developer implements a security requirement  
  **When** they add the `@sec:*` annotation  
  **Then** the requirement becomes traceable up to the backlog and the CI/CD reports

**Checklist.**
- [ ] Annotations included in code/tests  
- [ ] Cross-reference to requirements (`SEC-*`)  
- [ ] Reports export the annotations  
- [ ] Evidence archived
:::

**Artefacts & evidence.**
- Artefact: commented code, annotated tests  
- Evidence: CI/CD reports

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | No          | May be applied in critical modules (`DEV-009` only at L3) |
| L2    | Recommended  | All security validations |
| L3    | Yes          | Annotations + automated validation |

**Integration into the SDLC.**
| Phase            | Trigger                    | Responsible                         | SLA        |
|-----------------|----------------------------|--------------------------------------|------------|
| Development | Requirement implementation | **Developer** + **Quality Assurance (QA)** | By the merge |

---

### US-09 - Pre-release Security Gate {#us-09---gate-de-segurança-pré-release}

**Context.**  
Before each *release* there must be an objective control point that consolidates all the security evidence - SAST reports, SBOM, exceptions, checklists and approvals.

:::userstory
**Story.**  
As **DevOps / SRE**, I want to execute a pre-release security gate that aggregates all the validation evidence, so that only publications compliant with the security requirements are allowed.

**Acceptance criteria (BDD).**
- **Given** that there is a candidate *release*  
- And the L1–L3 risk level has been assigned  
  **When** the *security gate* is executed  
  **Then** the result is binary (Approved/Rejected) and is recorded as a release artefact

**Checklist.**
- [ ] `release-security-gate` *job* configured in the pipeline  
- [ ] Aggregated report attached to the *tag/release*  
- [ ] Links to SAST, SBOM, exceptions and PR checklist  
- [ ] Automatic blocking in the event of failure  
- [ ] Final approval by the approval authority of Policy 26 §4.1: **Tech Lead** at L1; **Tech Lead** + **AppSec Engineer** at L2; at L3, approval by three roles: **Tech Lead**, **AppSec Engineer** and **CISO** (or Security Officer by delegation from the CISO)
:::

**Artefacts & evidence.** `gate-relatorio.md`, CI/CD attachments, signed *tag/release*

**Proportionality.**
| Level | Mandatory? | Adjustments |
|-------|---------------|---------|
| L1 | Yes | Basic gate (SAST + SBOM + checklist) |
| L2 | Yes | Reinforced gate with exceptions policy |
| L3 | Yes | *Policy-as-code* and three-role approval (Policy 26 §4.1) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Pre-release | Execution of the *security gate* on a release candidate | **DevOps / SRE** | Binary result recorded as a release artefact, with automatic blocking on failure |

---

### US-10 - Validation Profiles by Risk Level (L1–L3) {#us-10---perfis-de-validação-por-nível-de-risco-l1l3}

**Context.**  
Proportional application of controls ensures efficiency and consistency. Each application must inherit a technical validation profile compatible with its risk classification.

:::userstory
**Story.**  
As an **AppSec Engineer**, I want to define and apply L1–L3 validation profiles that determine rules, limits and *quality gates* appropriate to the risk, so that execution and audit are standardised.

**Acceptance criteria (BDD).**
- **Given** that the application has an L1/L2/L3 classification  
  **When** the pipeline is executed  
  **Then** the rules and limits corresponding to the defined profile are applied

**Checklist.**
- [ ] L1–L3 profiles documented and approved  
- [ ] Corresponding *rulesets* in the pipeline  
- [ ] Severity and coverage metrics defined  
- [ ] Gates G1–G3 parameterised per profile (thresholds and exceptions)  
- [ ] Quarterly audit of profiles and thresholds
:::

**Artefacts & evidence.** `matriz-proporcionalidade-dev.md`, `ci/pipeline.yml`, audit reports

**Proportionality.**
| Level | Mandatory? | Adjustments |
|-------|---------------|---------|
| L1 | Yes | Profile with linters + SAST with High/Critical blocking (`DEV-003`) + checklist for the sensitive classes |
| L2 | Yes | Profile with full SAST + thresholds + review by one reviewer (Policy 15 §2) |
| L3 | Yes | Profile with *policy-as-code* + reinforced gates + auditable retention |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| CI/CD | Pipeline execution on an application classified L1–L3 | **AppSec Engineer** | On every execution, with the rules and limits of the corresponding profile |

---

### US-11 - Central Archive of Validation Evidence {#us-11---arquivo-central-de-evidências-de-validação}

**Context.**  
Controlled retention of evidence is an audit and compliance requirement. Proof of the execution of controls must be exported and archived in a secure, immutable and auditable way.

:::userstory
**Story.**  
As **Quality Assurance (QA)** and **DevOps / SRE**, I want to centrally archive all validation evidence (SAST reports, SBOM, exceptions, `@sec:*`), so that traceability and compliance with audit requirements are ensured.

**Acceptance criteria (BDD).**
- **Given** that the pipeline executes validations  
  **When** it completes the execution  
  **Then** it exports and archives reports and evidence in a controlled and versioned repository

**Checklist.**
- [ ] Evidence repository defined (preferably WORM)  
- [ ] Automatic export per *build/release*  
- [ ] Evidence index per application and *commit*  
- [ ] Retention policy defined (1 year at L1, 2 years at L2, 3 years at L3; for products within the scope of the CRA, at least 10 years after placing on the market or the support period, whichever is longer)  
- [ ] Audited and controlled access
:::

**Artefacts & evidence.**  
`evidencias/` directory, `evidencias-index.json`, access logs

> **Reference:** The periods of 1, 2 and 3 years are those of the validation evidence package per *release* ([Policy 06 §10](/sbd-toe/assets/policies/policy-rastreabilidade#10-prazos-de-retenção-mínimos)). The operational logs of the pipeline have their own, shorter period (30 days, 90 days, 1 year, in the same table), and are covered in [US-09 of Ch. 07](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-09---rastreabilidade-ponta-a-ponta-commitpipelinerelease).

**Proportionality.**
| Level | Mandatory? | Adjustments |
|-------|---------------|---------|
| L1 | Yes | Minimum retention and basic export |
| L2 | Yes | Signed export + index per component |
| L3 | Yes | Immutable storage and periodic integrity verification |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| CI/CD | Completion of the execution of validations in the pipeline | **Quality Assurance (QA)** + **DevOps / SRE** | Export per *build*/*release*; evidence package per *release* retained for 1 year (L1), 2 years (L2), 3 years (L3), ≥ 10 years (or the support period, if longer) for products within the scope of the CRA (Policy 06 §10) |

---

### US-12 - Mandatory Local Validations (Pre-commit) {#us-12---validações-locais-obrigatórias-pre-commit}

**Context.**  
Validations executed locally before any push shorten feedback cycles, increase code consistency and reduce the load on the pipeline. Git hooks and local linters are the first controls to run.

:::userstory
**Story.**  
As a **Developer**, I want to run linters and security validations locally before committing, so that trivial errors and easily correctable vulnerabilities are detected without depending on the CI/CD pipeline.

**Acceptance criteria (BDD).**
- **Given** that a Developer uses an IDE or terminal in the project  
  **When** they run `make lint` or the pre-commit hook runs automatically  
  **Then** they receive immediate feedback on linting errors and locally detectable vulnerabilities  
- And critical failures block the commit

**Checklist.**
- [ ] Git hooks configured (`.husky/pre-commit` or `.git/hooks/`)  
- [ ] `make lint` and `make check-security` targets functional  
- [ ] Local minimum rules aligned with CI/CD  
- [ ] Critical failures block the commit; warnings allow a *bypass* with a flag  
- [ ] Documentation in `README.md` with setup and usage commands  
- [ ] Safe *bypass* (`SKIP_HOOKS=1`) available with traceability
:::

**Artefacts & evidence.**
- Artefacts: `.husky/pre-commit`, `Makefile` (targets `lint`, `check-security`), `.eslintrc.json` (or equivalent per stack)  
- Evidence: pre-commit execution logs in the commit history, output in the PR

**Proportionality.**
| Level | Mandatory? | Adjustments |
|-------|---------------|---------|
| L1 | Yes | Linter with security rules active locally (hook or IDE) |
| L2 | Yes | Mandatory linters + *secrets scanning* |
| L3 | Yes | Pre-commit + light local SAST + pattern validation |

**Integration into the SDLC.**
| Phase       | Trigger           | Responsible   | SLA |
|------------|-------------------|---------------|-----|
| Dev (Local)| Commit preparation | **Developer** | Immediate (local execution) |

**Useful links.**
- US-01 (Development Guidelines)
- US-04 (Automation in CI/CD)
- Ch. 06, addon 02 (Linters and Validations)

---

### US-13 - Validation of Dangerous Patterns and Anti-patterns {#us-13---validação-de-padrões-perigosos-e-anti-patterns}

**Context.**  
Insecure code patterns (eval, SQL concatenation, *hardcoded secrets*, XSS, etc.) must be detected automatically and blocked, with education on secure alternatives.

:::userstory
**Story.**  
As an **AppSec Engineer**, I want the pipeline to automatically detect dangerous patterns (eval, innerHTML without sanitisation, SQL concatenation, secrets, etc.) and block the build, with an educational message and a link to fix it.

**Acceptance criteria (BDD).**
- **Given** that a PR introduces a dangerous code pattern  
  **When** SAST/linters/semgrep run  
  **Then** the build fails with an explanatory message, a reference to CWE and a secure alternative  
- And the occurrence is recorded for trend measurement

**Checklist.**
- [ ] SAST/Semgrep rules configured for dangerous patterns per stack (Python, JS, Java, etc.)  
- [ ] Educational error messages with insecure vs. secure examples  
- [ ] Cross-reference with Ch. 06, addon 01 (Good Practices) and with OWASP/CWE  
- [ ] Clear severity scale: **critical** (eval, exec), **high** (SQL concat, XSS); *hardcoded* secrets always block, whatever the severity (Policy 17 §4.1)  
- [ ] PR template with "How to fix this pattern" per category  
- [ ] Metrics of detections and resolutions reported on a dashboard
:::

**Artefacts & evidence.**
- Artefacts: `.semgrep.yml`, `sonar-project.properties`, SAST rules (SonarQube, Checkmarx, Snyk)  
- Evidence: PR reports with findings + education, history of resolutions

**Proportionality.**
| Level | Mandatory? | Adjustments |
|-------|---------------|---------|
| L1 | Yes | Detection and blocking of critical and high patterns (eval, exec, SQL, XSS) and of any *hardcoded* secret |
| L2 | Yes | As L1, with rules expanded per stack |
| L3 | Yes | Complete detection, with blocking from medium upwards (Policy 17 §4.1), context and educational reinforcement |

**Integration into the SDLC.**
| Phase              | Trigger                  | Responsible                         | SLA |
|-------------------|--------------------------|--------------------------------------|-----|
| CI/CD (Analysis)  | PR opened or commit on dev | **DevOps / SRE** + **AppSec Engineer** | On every build |

**Useful links.**
- US-01, addon 01 (Code Good Practices)
- US-04 (Automation in CI/CD)
- US-08 (Annotations for Traceability)
- Ch. 06, addon 01 (Good Practices)

---

### US-14 - Compliance Monitoring and Security Metrics {#us-14---monitorização-de-conformidade-e-métricas-de-segurança}

**Context.**  
Continuous security metrics (linter coverage, active exceptions, resolved findings, L1–L3 compliance) enable informed governance and rapid identification of deviations.

:::userstory
**Story.**  
As a **Scrum Master / Team Lead** and an **AppSec Engineer**, I want to view a dashboard of security metrics (SAST coverage, active/expired exceptions, resolved findings, compliance per level L1–L3) for informed decision-making and rapid corrective action.

**Acceptance criteria (BDD).**
- **Given** that multiple releases and sprints are under way  
  **When** the team accesses the compliance dashboard  
  **Then** the dashboard shows the compliance trend, the pending exceptions and the recommended actions  
- And I receive automatic alerts for critical deviations (e.g.: an expired exception without reassessment)

**Checklist.**
- [ ] Centralised dashboard (e.g.: Grafana, Kibana, internal panel) with Ch. 06 data  
- [ ] Key metrics: SAST coverage, active/expired exceptions, resolved findings, L1–L3 compliance  
- [ ] Aggregation by application, stack, risk level and sprint  
- [ ] Automatic alerts for deviations (e.g.: expired exception, drop in compliance)  
- [ ] Monthly/quarterly export for internal and regulatory audit  
- [ ] Link with US-11 (Evidence Archive) for complete traceability
:::

**Artefacts & evidence.**
- Artefacts: Dashboard configs (Grafana JSON, Elasticsearch queries), aggregation scripts  
- Evidence: monthly/quarterly dashboard captures, trend reports, generated alerts

**Proportionality.**
| Level | Mandatory? | Adjustments |
|-------|---------------|---------|
| L1 | Recommended | Basic metrics (SAST coverage, exceptions) |
| L2 | Yes | Dashboard with alerts for deviations |
| L3 | Yes | Continuous dashboard + automated audit + remediation SLA |

**Integration into the SDLC.**
| Phase                     | Trigger                     | Responsible                                              | SLA |
|--------------------------|-----------------------------|----------------------------------------------------------|-----|
| Governance (Quarterly +)| On demand / schedule   | **AppSec Engineer** + **DevOps / SRE** + **GRC / Compliance** (when applicable) | Monthly report |

**Useful links.**
- US-07 (Governance and Curation of Guidelines)
- US-09 (Pre-release Security Gate)
- US-11 (Central Evidence Archive)
- Ch. 12 (Monitoring and Operations)

---

### US-15 - GenAI Prompts and Outputs under Code Discipline {#us-15---prompts-e-outputs-de-genai-sob-disciplina-de-código}

**Context.** The files that configure assistants and the outputs they return are treated as code: versioned, reviewed and validated. The *system prompts*, *skill files*, *agent files* and the assistants' rules and instructions files (for example, `.claude/skills/*.md`, `.cursorrules` or `.github/copilot-instructions.md`) decide what the assistant knows and which *tools* it may invoke; if they change without review, the operational behaviour changes without a trace. Symmetrically, when a model's structured output feeds a *tool call*, a record or an automated decision, its format and semantics have to be validated server-side before being consumed. Both artefacts frequently escape the discipline of *secure development*.  

:::userstory
**Story.**   
As an **AppSec Engineer**, I want the *prompts*, *skill files*, *agent files* and *rules* to be managed as code and the models' *structured outputs* to be validated server-side, so that silent operational change and the consumption of untrusted output are prevented.  

**Acceptance criteria (BDD).**  
- **Given** that there is a *skill file*, *agent file*, *prompt* or *rules* in the project  
  **When** it is changed or generated by a canonical tool  
  **Then** it goes through *code review*, *secret scanning* and *drift detection*, and is listed in a versioned inventory with an *owner*  
- **Given** that a model output feeds application logic  
  **When** it is received by the server  
  **Then** it is validated against a versioned *schema* (syntactically and semantically) before any action, and in case of failure the system does not consume the output and follows the declared *fallback*  

**Checklist.**  
- [ ] *Prompts*, *skill files*, *agent files* and *rules* versioned in VCS, with *code review*, extended *secret scanning* and *drift detection* configured  
- [ ] Versioned inventory of active *skill files*/*agent files*/*rules* per project, with an *owner* and a re-review cadence  
- [ ] *Schema* (JSON Schema/Pydantic/Zod) declared server-side, versioned and referenced in the log; syntactic and semantic validation mandatory before execution  
- [ ] The *provider*'s native *structured outputs* mechanisms adopted when feasible; no permissive *parsing* of raw text nor output feeding `eval()`  

:::

**Artefacts & evidence.** Inventory of *skill files*/*agent files*/*rules*; versioned *schemas* in the repository; *code review*, *secret scanning* and *drift detection* reports; logs with the *schema version* of failed validations.  

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes          | Versioned *prompts*/*rules* + *code review*; *schema* declared and validated server-side |
| L2    | Yes          | Same as L1 + extended *secret scanning*, inventory with an *owner*, per-action semantic validation |
| L3    | Yes          | Same as L2 + automatic *drift detection*, canonical *tool definitions* and *schema* telemetry for *post-mortem* |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Code review | Change to a *prompt*/*skill*/*agent*/*rules* or consumption of model output | **AppSec Engineer** + **Developer** | Before the merge |

**Useful links.** [Prompts and skill files as code](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/genia-e-seguranca#prompts-como-codigo) · [Structured outputs](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/genia-e-seguranca#structured-outputs)

---

### US-16 - Provenance and Quality Gate with an Approved Baseline {#us-16---proveniência-e-quality-gate-com-baseline-aprovada}

**Context.** The provenance of all incorporated code is identified, and integration is governed by a *quality gate* with an approved *baseline* and *thresholds*. The risk of a contribution does not depend on its origin (human, reused or generated by GenAI), but on its understanding, validation and accountability. Code reused or adapted from an external, non-internal origin requires the same provenance identification and human review as code generated by GenAI. In parallel, the SAST gate can only be operationalised with a false-positive *baseline* approved by AppSec — without it, the noise of findings creates pressure to disable it — and integration must be governed by quality profiles with security *thresholds* versioned per risk level.  

:::userstory
**Story.**   
As an **AppSec Engineer**, I want the provenance of all incorporated code to be identified and integration to pass a *quality gate* with an approved false-positive *baseline* and *thresholds*, so that incorporation is accountable and the gate is operable and cannot be bypassed.  

**Acceptance criteria (BDD).**  
- **Given** that code of external origin (reused, adapted or generated by GenAI) is proposed  
  **When** it is incorporated  
  **Then** its provenance is identified before incorporation and there is evidence of human review per PR for non-internal provenance  
- **Given** that the SAST runs in the pipeline  
  **When** it produces findings  
  **Then** it applies the false-positive *baseline* approved by AppSec and the quality profiles with *thresholds* per risk level, blocking the pipeline or requiring documented approval in the event of a deviation  

**Checklist.**  
- [ ] Provenance of incorporated code (internal, reused, adapted or GenAI) identified before incorporation, with a documented provenance policy  
- [ ] Human review per PR recorded for code of non-internal provenance (under appetite AP2/AP3, by sampling and by exception or by independent verification; `DEV-006`)  
- [ ] SAST false-positive *baseline* versioned and approved by **AppSec Engineer**  
- [ ] Quality profiles with security *thresholds* per risk level versioned; deviations block the pipeline or require explicit documented approval  

:::

**Artefacts & evidence.** Provenance policy; provenance record per component; versioned false-positive *baseline*; versioned quality profiles (e.g.: *Quality Gates*); SAST reports and deviation approvals.  

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes          | SAST with a *baseline* approved by AppSec and High/Critical blocking (`DEV-003`); flagging of provenance recommended (`DEV-006` mandatory from L2 onwards) |
| L2    | Yes          | Provenance identified + human review for non-internal origin; *baseline* approved by AppSec + *thresholds* per profile |
| L3    | Yes          | Same as L2 + *policy-as-code* for the gate, periodic audit of the *baseline* and of the profiles, auditable retention of deviations |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| CI/CD | Incorporation of code of non-internal origin / execution of the SAST | **Developer** + **AppSec Engineer** | Before the merge |

**Useful links.** [Code Provenance](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/proveniencia-codigo) · [Requirements Catalogue (DEV-003/006/008)](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/catalogo-requisitos-desenvolvimento)

---

### US-17 - Security criteria in the team's Definition of Done {#us-17---critérios-de-segurança-na-definition-of-done-da-equipa}

**Context.**
The security acceptance criteria of each card ([Ch. 02, US-05](/sbd-toe/sbd-manual/requisitos-seguranca/aplicacao-lifecycle#us-05---definição-de-critérios-de-validação)) and the release gates are not enough to guarantee that all of the team's work meets the security minimum. That minimum belongs to the Definition of Done (or to the equivalent completion criteria of the team's method), which applies to all items.

:::userstory
**Story.**
As a **Scrum Master / Team Lead**, I want the team's Definition of Done to include verifiable security criteria, so that no item is considered done without the minimum requirements of its risk level.

**Acceptance criteria (BDD).**
- **Given** that the team defines or reviews its Definition of Done
  **When** the application is at level L1, L2 or L3
  **Then** the Definition of Done includes the minimum requirements of the level (Ch. 02), each with the means of validating it
- **Given** the planning of an iteration (Sprint Planning, in Scrum)
  **When** the team chooses the items
  **Then** the security criteria of the Definition of Done count towards what the team commits to deliver

**Checklist.**
- [ ] Definition of Done versioned and accessible to the team
- [ ] Minimum security criteria of the level included, with reference to the catalogue of Ch. 02
- [ ] Each criterion with a means of validation (test, review, gate or evidence)
- [ ] Review of the Definition of Done when the application's level changes ([Ch. 01, US-03](/sbd-toe/sbd-manual/classificacao-aplicacoes/aplicacao-lifecycle#us-03---revisão-por-alteração-relevante-event-based))
:::

**Artefacts & evidence.**
- Artefact: `definition-of-done.md` (or equivalent) with the security criteria
- Evidence: version history and completed items with the validation recorded

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Recommended  | Minimum requirements of the level (Ch. 02) |
| L2    | Recommended  | Minimum requirements of the level (Ch. 02) |
| L3    | Recommended  | Minimum requirements of the level (Ch. 02) |

**Integration into the SDLC.**
| Phase        | Trigger                                   | Responsible                                         | SLA |
|-------------|-------------------------------------------|-----------------------------------------------------|-----|
| Planning | Start of the project or change of the risk level | **Scrum Master / Team Lead** + **AppSec Engineer** | Before the first iteration |
| Planning | Planning of each iteration              | **Scrum Master / Team Lead** + **Developer**        | Security criteria applied to the chosen items |

**Useful links.** [Requirements catalogue (Ch. 02)](/sbd-toe/sbd-manual/requisitos-seguranca/addon/catalogo-requisitos) · [Scrum Master / Team Lead](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/scrum-master)

---

### US-18 - Independent review of a PR written by an agent {#us-18}

**Context.** A PR written by an agent arrives fast and tends to look well written, and the risk is that no one is, in fact, independent of whoever wrote it. When an agent opens PRs (level A1 or A2), the code review rules still apply: self-review is prohibited ([Policy 15 §5.2](/sbd-toe/assets/policies/policy-revisao-codigo#52-self-review)) and whoever writes does not approve (incompatibility INC-01 of the [roles](/sbd-toe/sbd-manual/fundamentos/roles-responsabilidades/intro)). With agents, this has three practical consequences: the agent that wrote the PR neither approves nor *merges* it, and its identity does not have that permission on the protected branch; the agent's *owner* is not an independent reviewer of their agent's PRs when they are the one who requested the work; and a second agent can verify, but it does not replace the human review of appetite AP1. The volume of PRs that agents generate tires reviewers, and, to review less without losing control, the application declares appetite AP2 or AP3 with the preparation that sustains it ([automation annex, «Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).

:::userstory
**Story.**
As **Tech Lead**, I want every PR written by an agent to be reviewed by someone independent of the author, with the protected branch guarded against approval and *merge* by the agent itself, so that review remains an effective control.

**Acceptance criteria (BDD).**
- **Given** a PR opened by an agent
  **When** it is submitted for *merge*
  **Then** it is marked as written by an agent (agent identity and mandate), and the approval comes from a person who is not the agent; in L2 and L3, also not whoever requested the work from it
- **Given** an agent's identity
  **When** it tries to approve or *merge* a PR on the protected branch
  **Then** the platform refuses, because the agent's identity does not have that permission
- **Given** an application with appetite AP2 or AP3 declared for the change class, with the preparation verified
  **When** the agent's PR touches no sensitive class and passes the gates and the independent verifier
  **Then** it follows the appetite rule: it enters the sample for human review (AP2) or is *merged* under the approved criteria, with the sample reviewed afterwards (AP3)
- **Given** an agent's PR that the pipeline's deterministic classification places in a sensitive class, or that it cannot classify
  **When** it is submitted
  **Then** it has human review, whatever the declared appetite

**Checklist.**
- [ ] Agent PRs identified (agent identity, reference to the mandate)
- [ ] Branch protection: the agent's identity neither approves nor *merges*
- [ ] Reviewer independent of the agent and of whoever requested the work
- [ ] Automatic verifier distinct from the authoring agent, when used
- [ ] Sensitive classes always with human review
- [ ] Under AP2/AP3: sampling defined and record of the sample reviewed

:::

**Artefacts & evidence.** Configuration of branch protection and of the agent identity's permissions; PRs carrying the agent authorship mark; review record with the reviewer; under AP2/AP3, record of the sample.

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|-------|--------------|---------|
| L1    | Yes          | When agents open PRs: branch protection and a reviewer distinct from the agent |
| L2    | Yes          | Same as L1 + reviewer independent of whoever requested the work; verifier distinct from the author |
| L3    | Yes          | Same as L2 + review with AppSec for the sensitive classes (Policy 15 §2) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Development | Agent opens a PR | Tech Lead | Before the *merge* |

**Useful links.** [Policy 15 — Code review](/sbd-toe/assets/policies/policy-revisao-codigo) · [`DEV-004`, `DEV-006`](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/catalogo-requisitos-desenvolvimento#catálogo-dev---desenvolvimento-seguro) · [Degrees of agentification (playbook)](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc#graus-de-agentificacao)

---

## 📦 Expected Artefacts {#-artefactos-esperados}

| Artefact                  | Auditable evidence                                      |
|---------------------------|----------------------------------------------------------|
| `guidelines-stack.md`     | Curated and approved guidelines, with a *changelog*          |
| `rules/`                  | Versioned and approved *rulesets*                       |
| `checklist-pr.md`         | Formal checklist integrated into PRs                        |
| `sbom-deps.json`          | SBOM validated and approved                                 |
| `gate-relatorio.md`       | Consolidated *security gate* report                 |
| `excecoes-seguranca.md`   | Record of exceptions and approvals                         |
| `uso-genia.md`            | Record and review of GenAI use                        |
| `constrangimentos-dev.md` | Versioned technical constraints (includes GenAI)     |
| `.husky/pre-commit`       | Git hooks configured and functional (US-12)              |
| `Makefile` (lint targets) | Local validations available (US-12)                    |
| `.semgrep.yml`            | Dangerous pattern detection rules (US-13)           |
| `sonar-rules.txt`         | Configuration of dangerous patterns in SAST (US-13)        |
| `evidencias/`             | Centralised and indexed evidence archive            |
| `dashboard-metrics.json`  | Compliance dashboard config (US-14)              |
| `compliance-report.md`    | Monthly/quarterly metrics report (US-14)          |
| `definition-of-done.md`  | Definition of Done with the security criteria of the level (US-17) |

---

## ⚖️ L1–L3 Proportionality Matrix {#️-matriz-de-proporcionalidade-l1l3}

| Practice / Control | L1 (low) | L2 (medium) | L3 (critical) |
|--------------------|------------|-------------|--------------|
| Guidelines | Upstream rules | Curated per stack | Audited and *policy-as-code* |
| Code review | Checklist for the sensitive classes | One reviewer (AppSec for the sensitive classes) | Two reviewers (AppSec for the sensitive classes) |
| Dependencies | Simple validation | Formal validation | Traceable SBOM |
| CI/CD | Security linters + SAST (High/Critical blocking) | Mandatory SAST (High/Critical blocking) | SAST + IaC/DAST + policies |
| Exceptions | One-line record, ≤ 90 days, approval authority of Policy 05 §6 | Revalidation per sprint | Executive approval + compensating plan |
| GenAI | Review by whoever submits + SAST/SCA gates; optional record | + review by another person (`IDE-003`), record, licences and constraints mandatory | Formal review with AppSec, licences and reinforced evidence |
| Governance | Annual curation | Quarterly | Continuous and automated |
| Evidence | Manual export | Automatic export | Immutable and audited archive |
| Security Gate | Basic | Complete | Reinforced and automated |
| Local Validations (US-12) | Mandatory (local security linter) | Mandatory | Mandatory + light SAST |
| Dangerous Patterns (US-13) | Critical + High + secrets | Critical + High + secrets | Complete (Medium+ blocking) + education |
| Metrics & Compliance (US-14) | Recommended | With alerts | Continuous + SLA |
| GenAI prompts and outputs (US-15) | Versioned + *code review*; *schema* validated server-side | + extended *secret scanning*, inventory with an *owner* | + *drift detection* and *schema* telemetry |
| Provenance and quality gate (US-16) | Provenance flagged (recommended); SAST with an approved baseline | Provenance identified + human review; *thresholds* per profile | + *policy-as-code* for the gate and periodic audit |
| Definition of Done (US-17) | Recommended: minimum requirements of the level (Ch. 02) | Recommended: minimum requirements of the level (Ch. 02) | Recommended: minimum requirements of the level (Ch. 02) |
| PR written by an agent (US-18) | Branch protection; reviewer distinct from the agent | + reviewer independent of whoever requested the work; distinct verifier | + AppSec for the sensitive classes |

---

## 📌 Final Recommendations {#-recomendações-finais}

Secure development must be treated as a continuous and measurable process. The *user stories* in this chapter operationalise the normative prescriptions, so that each practice leaves a verifiable trail and the degree of application is proportional to risk. Integrated into the backlog and the pipeline, these actions turn software security into a daily, auditable discipline.
