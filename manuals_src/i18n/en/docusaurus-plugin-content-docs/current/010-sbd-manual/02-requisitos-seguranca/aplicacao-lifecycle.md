---
id: aplicacao-lifecycle
title: How to Do It
description: Integration of requirements practices throughout the phases of the development lifecycle
tags: [tipo:aplicacao, ciclo-vida, requisitos, validacao, rastreabilidade, excecoes]
genia: us-format-normalization
translation:
  source_locale: pt
  source_path: 010-sbd-manual/02-requisitos-seguranca/aplicacao-lifecycle.md
  source_sha256: 9e1326694a9c56059172b8a9815968901992e40bcce0ac2540249d612a144da2
  source_commit: 493ea79cf8d2998ff84684af84a5cb225e9d4f6e
  target_sha256: 1fbc4de690ead38cecf9be4c951fab66f2e924dae24bdbfd9fc8c554326bdc83
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, avaliacao, chapter_role, como_fazer, cycle_iteration, discipline, esquema_regime, eu_startups, framework_source_corpus, layer, lifecycle_phase, mapping, maturity, mcp, papel_suporte, practitioner_manual, provenance, requirement_runtime, risk_level, role_tech_lead, schema, slug_threat_modeling, threat, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 7fd2ac976f3ea04d9347934ed72c4910684df5d1a3132d31e12c85b0e8eb6cca
  translated_at: 2026-12-08T16:50:43Z
  stamped_at: 2026-12-08T16:50:43Z
  reviewed_by: null
---

# Applying Security Requirements in the Lifecycle

This document prescribes how to apply systematically the requirements defined in Chapter 2 throughout the development lifecycle, ensuring traceability, proportionality to risk, continuous validation and an explicit discipline of review/versioning.

It includes reusable *user story* templates, actions per role, expected artefacts and application tables per criticality level (L1–L3).

> **Framing note:** L1–L3 classify the **application's risk** (impact and exposure).  
> Process characteristics (e.g. a high degree of automation, artefact generation, third-party dependency) do not change the classification; they may, however, demand more rigour in validation, evidence and operational control.

> **Requirement governance principle:** a security requirement follows the evolution of the application. Whenever material changes occur in the risk, the data processed, the exposed surface, the architecture or the integrations, the team must reassess the set of applicable requirements, record the review decision and update the traceability chain to *Threat Modelling*, validation and exceptions, where they exist.

---

## 📅 When to apply security requirements {#-quando-aplicar-os-requisitos-de-segurança}

| Phase / Event                    | Expected action                                                                 | Main artefact                      |
| -------------------------------- | ----------------------------------------------------------------------------- | ---------------------------------------- |
| Project start                | Proportional selection of requirements based on criticality                    | Catalogues, level column ([application by level](/sbd-toe/sbd-manual/requisitos-seguranca/addon/matriz-controlos-por-risco)) |
| Grooming / Planning           | Turn requirements into traceable cards                                 | Backlog (cards + `SEC-...` tags)         |
| New feature / refactor   | Revalidate applicable requirements, record the review decision and update links to risk, threat and validation | Story/technical task + review record |
| Integration or external exposure  | Review authentication, logging, access control and API requirements, updating the baseline and operational tags where applicable | Integration issue/checklist + updated baseline |
| Sprint review / Testing           | Verify security acceptance criteria and collect evidence            | Criteria + tests + evidence          |
| Preparation for go-live / release| Validate applied requirements, approved exceptions, coverage and evidence       | Release checklist + attached evidence |

---

## 🔁 Re-trigger and versioning rule {#-regra-de-re-trigger-e-versionamento}

The set of applicable security requirements must be explicitly reviewed whenever there is a material change in at least one of the following axes (at L2 and L3 the review is mandatory; at L1 it is done on request, Policy 07 §10, US-02):

- classification or exposure of the application;
- architecture, trust boundaries or external integrations;
- data processed, sensitivity or specific obligations;
- technical mechanism for implementing or validating a control;
- approved exceptions that change how the requirement is satisfied or verified.

When the review takes place, the expected outcome is not merely to “verbally confirm” that the requirement still holds. There must be at least:

- an update or confirmation of the baseline of applicable requirements;
- a record of the review decision and of its *owner*;
- maintenance of the link to *Threat Modelling*, when the requirement stems from a specific risk or threat;
- maintenance of the link to validation and to the expected evidence;
- an update of exceptions and of their revalidation deadline, where they exist.

---

## 👥 Who does what {#-quem-faz-o-quê}

| Role / Function                      | Key responsibilities                                                                 |
| ----------------------------------- | ---------------------------------------------------------------------------------------- |
| Product Owner                  | Ensure integration into the backlog; ensure that relevant requirements exist as traceable work |
| Developer                           | Implement controls; apply tags; link changes to `SEC-Lx-*` and/or to the catalogue requirement; propose exceptions when necessary |
| QA                                  | Define acceptance and validation criteria; ensure test coverage and evidence     |
| Software Architects / Tech Lead / DevOps / SRE | Review requirements in critical changes; ensure technical coherence and impact on risk  |
| AppSec Engineer                     | Validate application; approve exceptions; ensure overall alignment and consistency          |
| GRC / Compliance (where applicable) | Record exceptions and decisions; support auditing and organisational traceability          |

> ✅ Traceability and verifiability are shared responsibilities;  
> **final responsibility for risk decisions and exceptions must always be explicit.**

---

## 📝 Reusable User Stories and Cards {#-user-stories-e-cartões-reutilizáveis}

### US-01 - Selection of requirements by criticality {#us-01---seleção-de-requisitos-por-criticidade}

**Context.**  
The initial selection of requirements must be proportional to the application's risk (L1–L3).

:::userstory
**Story.**  
As a **Product Owner**, I want to select the requirements applicable to the project, so that security is proportional to the risk level.

**Acceptance criteria (BDD).**
- **Given** that the application has an assigned criticality level  
  **When** the team consults the catalogues by the level column  
  **Then** the requirements applicable to the defined level are marked in the backlog and the evidence of the decision is recorded

**Checklist.**
- [ ] Criticality classification (L1–L3) assigned  
- [ ] Requirements selected by the level column in the catalogues (`SEC-Lx-...`)  
- [ ] Requirements marked in the backlog  
- [ ] Evidence documented in the project repository

:::

**Artefacts & evidence.**
- Artefact: record of the requirements selected for the application's level  
- Evidence: backlog with `SEC-Lx-*` tags and a reference to the project's Lx level

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Essential subset |
| L2 | Yes | Full catalogue applicable to L2 |
| L3 | Yes | Full catalogue applicable to L3 + reinforcements |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Start | Project kick-off | Product Owner | Before the initial backlog |

---

### US-02 - Review upon relevant change {#us-02---revisão-por-alteração-relevante}

**Context.**  
Applicable requirements must be reviewed whenever there is a material change in the technical context, exposure surface, data processed or architecture.

:::userstory
**Story.**  
As **Software Architects / Tech Lead** and **Scrum Master / Team Lead**, I want to review applicable requirements whenever a critical integration or relevant change occurs, so that the selected controls and requirements are updated, traced and validated.

**Acceptance criteria (BDD).**
- **Given** that a significant change occurs (external integration, change of data, exposure, architecture)
  **When** the team analyses the technical and risk impact
  **Then** the team updates the selection of requirements, creates/updates work in the backlog with `SEC-Lx-*` tags and, if applicable, triggers a new Threat Modelling

**Acceptance criteria (DoD).**
- [ ] Selection/matrix updated and recorded (including new applicable requirements)
- [ ] At L2/L3, if the change affects risk: Threat Modelling trigger recorded (`REQ-005`)
- [ ] Backlog cards marked with `SEC-Lx-*` and owner defined
- [ ] Evidence: PR/issue with the relevant links (e.g. requirement ↔ change ↔ risk)
- [ ] At L2/L3: notification to AppSec for validation (at L1, only for critical changes)

:::

**Artefacts & evidence.**
- Record of selected requirements updated; PR/issue; architecture wiki/diagram; decision record and notification

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | No | Review on request (Policy 07 §10) |
| L2 | Yes | Review with AppSec validation (Policy 07 §10 and §12) |
| L3 | Yes | Review with AppSec validation (Policy 07 §10 and §12) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Design/Refactor | Change of architecture, data or exposure | Software Architects + Tech Lead | Before the release |

**Useful links.**
- 🔗 [Requirements validation and review](./addon/validacao-requisitos)
- 🔗 [Traceability taxonomy](./addon/taxonomia-rastreabilidade)

---

### US-03 - Exception to a requirement, traced in the requirements matrix {#us-03---gestão-de-exceções-com-ttl-e-revalidação-obrigatória}

**Context.**  
Not all requirements are applicable. Exceptions must be documented, justified, approved and subject to revalidation, avoiding permanent exceptions.

:::userstory
**Story.**  
As a **Developer** (proposer), I want to record each requirement that I cannot apply as an exception linked to its ID in the traceability matrix, so that the matrix always shows what is met, what is under exception and until when.

**Acceptance criteria (BDD).**
- **Given** a requirement that is mandatory for the level and cannot be applied
  **When** the exception is recorded
  **Then** the traceability matrix shows the requirement with the status «Exception», with the exception ID and the expiry date
- **Given** an expired exception without re-approval
  **When** the matrix is generated
  **Then** the requirement appears as «Not met», and not as «Exception»

**Acceptance criteria (DoD).**
- [ ] Exception with ID and link to the requirement (`SEC-Lx-...` and/or requirement ID) recorded
- [ ] TTL and alert in accordance with Policy 05 §7, with the process of 14-US-01: default maximum period, extension only with reassessment
- [ ] Owner designated and alert recipients defined
- [ ] Technical approval by AppSec documented; executive approval where applicable at L3
- [ ] Automatic alerts configured (e.g. 15 days before expiry)
- [ ] Evidence of revalidation, mitigation or closure attached

:::

**Artefacts & evidence.**
- `excecoes/EXC-YYYY-N.md` (or GRC ticket); alert logs; history of decisions and approvers

**Exception in this domain.**
| Field | In this domain |
|---|---|
| Trigger | Application catalogue requirement (`AUT`, `ACC`, `LOG`, `SES`, `VAL`, `FIL`, `ERR`, `CFG`, `ENC`, `PRI`, `API`, `INT`, `REQ`, `DST`, `IDE`) that the level requires and that is not applied |
| Technical mechanism | «Exception» status in the traceability matrix, with the exception ID and the requirement's `SEC-Lx-…` tag |
| Typical compensating mitigation | Equivalent control in another layer (e.g. MFA at the IdP instead of the application; validation at the gateway) |
| Evidence | `excecoes/EXC-YYYY-N.md` or GRC ticket, linked from the matrix |
| Rules | Approval authority (§6), TTL and alert (§7) and reassessment (§8) of [Policy 05](/sbd-toe/assets/policies/policy-gestao-excecoes); process in [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Critical is not acceptable at L3. |
| More restrictive in this domain | Technical approval by AppSec at all levels, including L1 Low |

Specifics: [Exception management](./addon/gestao-excecoes).

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Simplified process, with a formal record (justification, compensation, approver and deadline) |
| L2 | Yes | Formal process |
| L3 | Yes | Formal process, with mitigation required |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Planning/Release | Identification of the exception | Developer + AppSec Engineer + GRC / Compliance | Before the release |

**Useful links.**
- 🔗 [Exception management](./addon/gestao-excecoes)

---

### US-04 - Requirements traceability {#us-04---rastreabilidade-de-requisitos}

**Context.**  
All applied requirements must be traceable in the backlog and auditable.

:::userstory
**Story.**  
As **QA**, I want to ensure that all applied requirements have traceability in the backlog, so that auditing and verification are supported.

**Acceptance criteria (BDD).**
- **Given** that the applicable requirements have been selected  
  **When** the backlog and PRs are reviewed  
  **Then** there is associated work with `SEC-Lx-*` tags and traceable references to the validations/evidence

**Checklist.**
- [ ] All relevant cards have a `SEC-Lx-DOMINIO-CODIGO` tag, with the requirement code from the [validation plan](./addon/validacao-requisitos#4-plano-de-validação-por-domínio)
- [ ] Cross-reference with the catalogue of applicable requirements
- [ ] At L2/L3: each threat-derived requirement references the threat ID (`THREAT-*`) and the test that validates it (REQ-006)
- [ ] Exportable reports (audit): mandatory at L3, recommended at L2, optional at L1 (Policy 07 §10)
- [ ] Traceability evidence archived

:::

**Artefacts & evidence.**
- Artefact: development board  
- Evidence: traceability report/export and links to validations

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Applicable requirements marked and traceable in the backlog |
| L2 | Yes | Full coverage of the selected requirements |
| L3 | Yes | Full coverage + reinforced traceability |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Grooming | Backlog review | QA | Per sprint |

**Useful links.**
- 🔗 [Traceability taxonomy](./addon/taxonomia-rastreabilidade)
- 🔗 [Threat Modelling (Ch. 03)](/sbd-toe/sbd-manual/threat-modeling/intro)

---

### US-05 - Definition of validation criteria {#us-05---definição-de-critérios-de-validação}

**Context.**  
Each selected requirement must have explicit and verifiable acceptance/validation criteria.

:::userstory
**Story.**  
As **Product Owner/QA**, I want to ensure that each requirement selected in the backlog contains clear security acceptance criteria, so that they can be validated and tested consistently.

**Acceptance criteria (BDD).**
- **Given** that a requirement is selected  
  **When** it is placed in the backlog  
  **Then** it receives formal and verifiable acceptance/validation criteria

**Checklist.**
- [ ] Criteria defined on the card  
- [ ] Alignment with the applicable catalogue
- [ ] LOG-* requirements with a verifiable criterion (event, minimum attributes, destination)
- [ ] At L2/L3: criteria of the LOG-* requirements validated by SecOps (recommended at L1)
- [ ] Validation planned in tests and/or reviews
- [ ] Evidence recorded and traceable

:::

**Artefacts & evidence.**
- Artefact: backlog  
- Evidence: cards/documents with criteria and links to validations

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | For all selected requirements (Policy 07 §7 and §10); validation of the LOG-* criteria by SecOps recommended |
| L2 | Yes | For all selected requirements; LOG-* criteria validated by SecOps |
| L3 | Yes | For all + reinforced validation; LOG-* criteria validated by SecOps |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Planning | Creation of cards | Product Owner + QA + SecOps (L2/L3, LOG-* requirements) | Before the sprint |

**Useful links.**
- 🔗 [Requirements validation](./addon/validacao-requisitos)

---

### US-06 - Validation of test coverage {#us-06---validação-de-cobertura-de-testes}

**Context.**  
Requirements must have associated validation to prevent regressions and ensure effectiveness.

:::userstory
**Story.**  
As **QA**, I want to ensure that the applicable requirements have associated validation, so that absence of control is prevented and auditable evidence is supported.

**Acceptance criteria (BDD).**
- **Given** that requirements have been applied  
  **When** the validation tests/reviews are run  
  **Then** they produce documented and traceable evidence of the result

**Checklist.**
- [ ] Automated or manual tests documented  
- [ ] Acceptance criteria defined  
- [ ] Evidence of execution per sprint/release  
- [ ] Logs/reports archived in CI/CD where applicable

:::

**Artefacts & evidence.**
- Artefact: test/validation plans  
- Evidence: logs, reports, screenshots, reviews, results

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Basic validation of critical requirements |
| L2 | Yes | Full coverage of the selected requirements |
| L3 | Yes | Full coverage + independent review |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Sprint review | Execution of validations | QA | Per sprint |

**Useful links.**
- 🔗 [Requirements validation](./addon/validacao-requisitos)

---

### US-07 - Final validation and approval {#us-07---validação-e-aprovação-final}

**Context.**  
The Security Team must validate the application of the requirements and approve exceptions, formally controlling risk decisions.

:::userstory
**Story.**  
As the **Security Team / AppSec**, I want to validate the application of the requirements and approve exceptions, so that risk decisions are controlled and documented.

**Acceptance criteria (BDD).**
- **Given** that the release is ready  
  **When** the applied requirements and exceptions are reviewed  
  **Then** the release is approved or rejected based on the risk and the available evidence

**Checklist.**
- [ ] Applicable requirements verified (evidence available)
- [ ] Exceptions approved/rejected and recorded
- [ ] Evidence of the decision documented
- [ ] Feedback recorded in the backlog/board

:::

**Artefacts & evidence.**
- Artefact: register of requirements and exceptions  
- Evidence: decision recorded in PR/issue and/or GRC tool

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Simplified review, documented and with an identified owner |
| L2 | Yes | Formal review |
| L3 | Yes | Formal review + mitigation required |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Release | Final approval | AppSec Engineer | Before go-live |

**Useful links.**
- 🔗 [Exception management](./addon/gestao-excecoes)

---

### US-08 - Project requirements catalogue (creation and maintenance) {#us-08---catálogo-de-requisitos-do-projeto-criação-e-manutenção}

**Context.**  
At project start and whenever there are changes of scope, there must be a versioned catalogue of project requirements, derived from the organisational baseline and filtered by criticality.

:::userstory
**Story.**  
As **AppSec/PO/TL**, I want to establish and maintain a catalogue of the project's security requirements, so that consistent, versioned and auditable application is ensured throughout the SDLC.

**Acceptance criteria (BDD).**
- **Given** that the application has a defined L1–L3 criticality  
  **When** the project catalogue is derived from the baseline and filtered by level  
  **Then** the catalogue is versioned, with a defined owner and a link to validation criteria

**Checklist.**
- [ ] Project requirements catalogue created/updated and versioned  
- [ ] Owner and review periodicity defined  
- [ ] Mapping to validation criteria and backlog tags  
- [ ] Persistent location and link in the repository

:::

**Artefacts & evidence.**
- Artefact: `catalogo-requisitos.md` (or `catalogo/` folder) + changelog  
- Evidence: MR/PR of creation/update and approval by AppSec

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Pre-approved essential subset |
| L2 | Yes | Full catalogue applicable to L2 |
| L3 | Yes | Catalogue applicable to L3 + relevant reinforcements |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Start | Kick-off / major release | AppSec Engineer + Product Owner + Tech Lead | Before the initial backlog / before the release |

**Useful links.**
- 🔗 [Requirements catalogue](./addon/catalogo-requisitos)  
- 🔗 [Acceptance criteria (base catalogue)](./addon/lista-requisitos-base)

---

### US-09 - Validation per requirement/domain (REQ-XXX → evidence) {#us-09---validação-por-requisitodomínio-req-xxx--evidência}

**Context.**  
Each active requirement must have associated validation and evidence.

:::userstory
**Story.**  
As **QA/AppSec/TL**, I want to validate each requirement of the catalogue according to the defined criteria, so that objective and traceable evidence of its fulfilment is ensured.

**Acceptance criteria (BDD).**
- **Given** a catalogue requirement with defined criteria  
  **When** the associated validation is run  
  **Then** the result is recorded and the evidence is attached to the requirement

**Checklist.**
- [ ] Validation method defined per requirement  
- [ ] Execution recorded per sprint/release  
- [ ] Result and evidence linked to the requirement  
- [ ] Review and approval by AppSec where applicable

:::

**Artefacts & evidence.**
- Artefact: `validacoes/REQ-XXX.md` (or equivalent)  
- Evidence: CI/CD logs, reports (SAST/DAST/IAST), reviews, screenshots

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Minimum coverage of critical requirements |
| L2 | Yes | Full coverage of the selected requirements |
| L3 | Yes | Full coverage + independent review and automatic gates |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Testing/Review | Pipelines and checkpoints | QA + AppSec Engineer + Tech Lead | Per sprint and before release |

**Useful links.**
- 🔗 [Requirements validation](./addon/validacao-requisitos)

---

### US-10 - Automatic CI/CD gates for security requirements {#us-10---gates-automáticos-em-cicd-para-requisitos-de-segurança}

**Context.**  
Pipelines must enforce automatic checks aligned with the applicable requirements, blocking merge/release when they fail.

:::userstory
**Story.**  
As a **DevOps/SRE** and **Developer**, I want the CI/CD pipeline to run security checks and enforce *gates*, so that merges and releases only happen when the security requirements are satisfied.

**Acceptance criteria (BDD).**
- **Given** a PR/MR to the main branch
  **When** the pipeline runs the security jobs
  **Then** the merge is blocked if any critical gate fails, and the reports are attached to the PR

**Acceptance criteria (DoD).**
- [ ] SAST run with configured baseline and thresholds
- [ ] SCA run; vulnerabilities above the threshold cause a failure or a blocking issue
- [ ] DAST in staging where applicable (L2/L3 and exposure changes)
- [ ] SBOM generation (CycloneDX or SPDX) attached to the artefact
- [ ] At L2/L3: artefact signing and storage of signature/provenance (DST-003; at L1, signing recommended, Policy 17 §4.2)
- [ ] `policy-check` validates `SEC-Lx-*` tags and links to the requirement in the PR
- [ ] Gate summary linked to the PR/issue

:::

**Artefacts & evidence.**
- CI logs, SAST/SCA/DAST reports, SBOM (`sbom.cdx.json`), signature (`artifact.sig`), gate report

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | SAST and SCA blocking Critical/High findings; basic SBOM per build (DST-004) |
| L2 | Yes | SAST + SCA mandatory; DAST in staging (Policy 19 §2.1); thresholds configured; SBOM and signature (or hash) mandatory (DST-003, DST-004) |
| L3 | Yes | SAST + SCA + DAST; strict gates; SBOM + signing mandatory |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Merge/Release | PR/MR targeting main/release | DevOps / SRE + AppSec Engineer | Automatic block until resolved |

**Useful links.**
- 🔗 [Security gates in CI/CD](/sbd-toe/sbd-manual/cicd-seguro/addon/politicas-gates-pipeline)  
- 🔗 [SBOM and provenance](/sbd-toe/sbd-manual/dependencias-sbom-sca/intro)

---

### US-11 - SBOM generation and signing of build artefacts {#us-11---geração-de-sbom-e-assinatura-de-artefactos-de-build}

**Context.**  
SBOMs and signatures support provenance and auditing.

:::userstory
**Story.**  
As a **Developer** and **DevOps/SRE**, I want the pipeline to generate an SBOM and sign the final artefact, so that origin, dependencies and integrity can be verified at deployment.

**Acceptance criteria (BDD).**
- **Given** that a release artefact is built
  **When** the build job completes successfully
  **Then** an SBOM is generated and, at L2/L3, the artefact is signed (at L1, signing is recommended); SBOM and signature are stored with provenance metadata

**Acceptance criteria (DoD).**
- [ ] SBOM generated (CycloneDX/SPDX) and attached to the build
- [ ] At L2/L3: artefact signed and signature stored in the registry (at L1, recommended; Policy 17 §4.2)
- [ ] Provenance metadata (who/when/how) recorded
- [ ] Signature verification job available for deploy
- [ ] At L2/L3: updates distributed to users or customers carry a published signature or hash, which the product or the installer verifies before installation (DST-003)
- [ ] Key procedures and rotation documented in an internal policy

:::

**Artefacts & evidence.**
- `sbom.cyclonedx.json`, `artifact.sig`, attestations, build metadata

> **Reference:** Specialises the SBOM and provenance process described in Ch. 05 for the requirements context. The remaining artefact distribution requirements apply in the stories of the technical chapters: authenticated and audited repositories (`DST-001`) in [US-07 of Ch. 09](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-07---governação-de-registries-com-allowlist-e-digest-only), for images, and in [US-23 of Ch. 07](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-23), for artefact custody; approval of publication to a public *registry* (`DST-002`) in US-07 of Ch. 09; access segregated by role and environment (`DST-005`) in US-23 of Ch. 07 and, for *deploy* credentials, in [US-19 of Ch. 11](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-19---credenciais-de-deploy-isoladas-por-aplicação-e-efémeras); *deploy* only through the validated pipeline (`DST-006`) in [US-01 of Ch. 11](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-01---deploy-apenas-de-artefactos-assinados) and in [US-03 of Ch. 11](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-03---gates-de-aprovação-no-deploy). The revocation of a compromised artefact (`DST-007`) is in [US-20](#us-20---revogação-de-artefacto-comprometido).

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Basic SBOM generated per build; artefact signing recommended (Policy 17 §4.2) |
| L2 | Yes | Full SBOM; artefact and SBOM signed (Policies 17 §4.2 and 11 §5.1); signature verified before promotion |
| L3 | Yes | Full, signed SBOM; artefact signed; signature verified before promotion |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Build | Release build | Developer + DevOps / SRE | Always in the release pipeline |

---

### US-12 - Validation of `SEC-Lx-*` tags and requirements in the pipeline {#us-12---validação-de-tags-sec-lx--e-requisitos-no-pipeline}

**Context.**  
Tags and references must be present to ensure traceability.

:::userstory
**Story.**  
As a **Developer** and **QA**, I want the pipeline to validate the presence and conformity of `SEC-Lx-*` tags and references to the catalogue requirement, so that traceability and the correct triggering of automatic checks are ensured.

**Acceptance criteria (BDD).**
- **Given** a PR with a functional change
  **When** the `tag-check` job runs
  **Then** the PR fails if there is not at least one valid tag and one traceable reference to the applicable requirement; the automatic comment explains what is missing

**Acceptance criteria (DoD).**
- [ ] `tag-check` job present and executable
- [ ] Format validation in accordance with the chapter's taxonomy
- [ ] Check of the reference/link to the requirement where applicable
- [ ] Automatic comment on the PR with instructions on failure

:::

**Artefacts & evidence.**
- `tag-check` logs, PR templates, examples of conformant PRs

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | No | Automatic validation not applicable (Policy 07 §10); the `SEC-Lx-*` tags in the backlog remain mandatory (US-04) |
| L2 | Yes | `tag-check` job configured in the pipeline (Policy 07 §6) |
| L3 | Yes | `tag-check` job configured in the pipeline (Policy 07 §6 and §10) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| PR/MR | PR creation | Developer + DevOps / SRE | Before merge |

---

### US-13 - Policy, Training and Operational Procedures {#us-13---política-formação-e-procedimentos-operacionais}

**Context.**  
For consistency, the organisation must publish policies, responsibilities and training.

:::userstory
**Story.**  
As **Executive Management/CISO** and **GRC/Compliance**, I want to publish the requirements application policy and provide training, so that teams know the procedures, SLAs and operation of the controls.

**Acceptance criteria (BDD).**
- **Given** that pipeline and exception management practices exist
  **When** the policy and the operational guides are published
  **Then** teams receive training and an operational checklist, and compliance is assessed within a defined period (e.g. 3 months)

**Acceptance criteria (DoD).**
- [ ] Policy published and versioned
- [ ] Operational playbooks documented
- [ ] Training sessions held and recorded
- [ ] Feedback/FAQ mechanism available
- [ ] Internal assessment/audit after the defined period

:::

**Artefacts & evidence.**
- Published policy; training materials; records; compliance checklist

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Basic form: policy published; basic onboarding and awareness training; access to training resources (Policy 37 §2) |
| L2 | Yes | Profile-based training and structured onboarding; annual review of the content (Policy 37 §2 and §7) |
| L3 | Yes | Complete training tracks with practical exercises; effectiveness KPIs tracked (Policy 37 §2) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Governance | Policy publication/change of practices | CISO + GRC / Compliance | Policy and training within a defined period |

---

### US-14 - Controlled use of automated assistants (including AI) in development {#us-14---uso-controlado-de-assistentes-automatizados-incluindo-ia-no-desenvolvimento}

**Context.**  
The use of automated assistants and AI-based tools can speed up development and neither changes nor replaces the application security requirements. All generated output must be treated as third-party code and subject to explicit governance, validation and traceability. Human review, the SAST/SCA gates, the recording of use and licence verification are in 06-US-06 (Ch. 06); this story deals with the link to the requirements.

:::userstory
**Story.**  
As a **Developer** and **Tech Lead**, I want any code, configuration or test generated with the help of automated assistants (including AI) to be linked in the PR to the applicable catalogue requirements, so that fulfilment of the security requirements is verifiable.

**Acceptance criteria (BDD).**
- **Given** that an automated assistant is used to generate code, configuration or tests  
  **When** the output is integrated into the repository  
  **Then** the PR references the catalogue requirements and the applicable `SEC-Lx-*` tags, and follows the review and gates of 06-US-06

**Acceptance criteria (DoD).**
- [ ] Catalogue requirements and `SEC-Lx-*` tags referenced in the PR/MR
- [ ] Human review and SAST/SCA gates in accordance with 06-US-06 (Ch. 06)
- [ ] Validation evidence archived (pipeline logs, reports, approvals)

:::

**Artefacts & evidence.**
- PR/MR with a reference to the requirement and `SEC-Lx-*` tags
- CI/CD logs (SAST, SCA, tests)
- Code review approval
- Security gates report

> **Reference:** Human review, the SAST/SCA gates, the recording of AI use and licence verification are in [US-06 of Ch. 06](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-06---uso-validado-de-genia), which this story follows.

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Requirements and `SEC-Lx-*` tags referenced in the PR; review and gates as per 06-US-06 |
| L2 | Yes | Same as L1 |
| L3 | Yes | Same as L1 + final security gate by AppSec Engineer before go-live |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| PR/MR | Introduction of generated code/configuration | Developer + Tech Lead | Before the merge |
| Release | Final security gate | AppSec Engineer | Before go-live |

**Useful links.**
- 🔗 [Governance of the use of automation](./addon/governanca-automatismos)
- 🔗 [Automatic gates in CI/CD](/sbd-toe/sbd-manual/cicd-seguro/addon/politicas-gates-pipeline)
- 🔗 [Requirements validation](./addon/validacao-requisitos)

---

### US-15 - Classification and recording of the AI agent *mandate* {#us-15}

**Context.**
When moving from assistants that suggest to agents that execute (creating PRs, reading secrets, *deploy*, writing to external systems), it is no longer enough to know whether it was reviewed: it is necessary to know whether it was authorised to do this, in this context and with this reach. This story operationalises that authorisation through the five-level autonomy model (A0–A4) and the *mandate* — a versioned document in VCS that records who decided, with what authority, for how long, and with what *kill-switch*.

:::userstory
**Story.**
As an **AppSec Engineer** and **Tech Lead**, I want to classify the autonomy level (A0–A4) of each AI agent in operational use and record its *mandate* versioned in VCS, so that each agent operates under explicit, auditable authorisation proportional to the risk of the context.

**Acceptance criteria (BDD).**
- **Given** that an AI agent is going to operate in the project at A1 or above
  **When** its operational activation is proposed
  **Then** there is a *mandate* recorded in VCS with `agent_id`, `agent_runtime` (with the *pinned* model), `autonomy_level`, `scope`, `tools_allowlist`, `environments`, `identity_ref`, `owner`, `approver`, `kill_switch`, `intent_audit_sink`, `review_cadence`, `effective_from` / `effective_until` and `risk_residual` ([Policy 38 §4](/sbd-toe/assets/policies/policy-mandates-agentes#4-conteúdo-mínimo-de-um-mandate))
- **Given** that the autonomy level, the *scope* or the `tools_allowlist` changes
  **When** operation is to continue
  **Then** a new Proposal → Approval cycle is run; informal *amendments* are prohibited

**Acceptance criteria (DoD).**
- [ ] *Mandate* present in VCS, validated against the minimum schema (mandatory fields) and referenced by `mandate_ref` in audit
- [ ] `autonomy_level` classified according to [levels A0–A4](./addon/governanca-automatismos#niveis-autonomia) and justified in writing
- [ ] *Approver* appropriate to the level (A1: Tech Lead; A2: Tech Lead + AppSec Engineer; A3: Tech Lead + AppSec Engineer + GRC / Compliance; A4: `CISO` with formal sign-off)
- [ ] Ephemeral *identity* configured (no reuse of human credentials)
- [ ] *Kill-switch* exercised in sandbox/staging with the timing recorded before activation
- [ ] `effective_until` defined — no *mandates* without a validity window
- [ ] *Mandate* indexed in the organisational register of active *mandates*

:::

**Artefacts & evidence.**
- *Mandate* file in VCS (Markdown or YAML) with version history
- Approval record (signed commit + identification of the *approver*)
- *Log* of the *kill-switch* exercise (initial entry + cadence)
- Organisational inventory of active *mandates*
- Audit *trail* with `mandate_ref` on each *tool invocation*

> **Reference:** The quarterly L3 review is that of the organisational register of *mandates* ([Policy 38 §6](/sbd-toe/assets/policies/policy-mandates-agentes)), which reviews the set of active *mandates*. The review of each *mandate* follows the `review_cadence` that it declares (Policy 38 §5.6), according to the autonomy level, and is in [US-16 of Ch. 04](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-16).

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | With A1+ agents: *mandate* in the short form of [Policy 38 §4](/sbd-toe/assets/policies/policy-mandates-agentes#4-conteúdo-mínimo-de-um-mandate) (`REQ-AGN-001`), approved by the Tech Lead; A2+ only outside production, unless appetite AP2 or AP3 is declared with its preparation; A4 not allowed |
| L2 | Yes | With A1+ agents: full *mandate*, approved according to autonomy level (Policy 38 §5.3); *kill-switch* exercised quarterly at A3 |
| L3 | Yes | With A1+ agents: full *mandate*, approved according to autonomy level (Policy 38 §5.3), and quarterly review of the organisational register of *mandates* (Policy 38 §6); A4 requires formal sign-off by the `CISO` |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Activation | Request to operate an agent at A1+ | *Owner* + AppSec Engineer | Before the first *tool call* |
| Periodic review | `review_cadence` of the *mandate* | *Owner* + AppSec Engineer | As per the declared cadence |
| Change-driven review | Material change to the *mandate* (*scope*, *tools_allowlist* or *autonomy_level*) | *Owner* + AppSec Engineer | Before the change takes effect, with a new Proposal → Approval cycle (Policy 38 §5.5) |
| Revocation | *Off-policy action*, *credential exposure*, *kill-switch* failure | *Owner* + AppSec Engineer | Immediate via *kill-switch* |

**Useful links.**
- 🔗 [Autonomy levels A0–A4](./addon/governanca-automatismos#niveis-autonomia)
- 🔗 [`REQ-AGN-*` catalogue](./addon/governanca-automatismos#req-agn)
- 🔗 [Policy 38 — AI Agent Mandates](/sbd-toe/assets/policies/policy-mandates-agentes)
- 🔗 [Policy 16 — Use of Support Tools (section 11)](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio)

---

### US-16 - Classification of the control type in the traceability matrix {#us-16---classificação-do-tipo-de-controlo-na-matriz-de-rastreabilidade}

**Context.** Each traced requirement must declare the nature of the control — Preventive, Detective or Corrective. The traceability matrix links risk → requirement → control → validation → evidence, but without classifying the **control type** the coverage is blind to the defensive balance: an application may accumulate preventive controls and have no detection or correction capability at all. Making the type explicit allows that balance to be audited per row of the matrix.  

:::userstory
**Story.**   
As **Software Architects / DevOps / SRE**, I want to classify each control in the traceability matrix as Preventive, Detective or Corrective, so that balanced and auditable defensive coverage per requirement is ensured.  

**Acceptance criteria (BDD).**  
- **Given** a row of the matrix linking a risk to a requirement  
  **When** the associated control is recorded  
  **Then** the `Tipo de Controlo` field takes one of `Preventivo`/`Detetivo`/`Corretivo` and is filled in on all active rows  

**Checklist.**  
- [ ] `Tipo de Controlo` column present and filled in on all rows of the matrix  
- [ ] Value restricted to the vocabulary `Preventivo`/`Detetivo`/`Corretivo`  
- [ ] Defensive balance review recorded (absence of detection/correction flagged)  
- [ ] At L3: detective controls with a signal (event or alert) and a response owner identified  

:::

**Artefacts & evidence.** Versioned traceability matrix with the `Tipo de Controlo` column filled in; defensive balance review note.  

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Type declared for critical controls |
| L2 | Yes | Type declared for all selected requirements; SecOps takes part in classifying the detective controls |
| L3 | Yes | Type declared and formal review of the balance between preventive, detective and corrective controls per release; each detective control with a signal and a response owner |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Design/Grooming | Recording of the control in the matrix | Software Architects / DevOps / SRE + SecOps (L2/L3) | Before validation of the requirement |

> **Reference:** The signal of a detective control is an event from the critical events catalogue or an alert from Ch. 12 ([12-US-02](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-02---definição-de-eventos-e-métricas-críticas), [12-US-03](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-03---alertas-com-slas-definidos)); each alert has a runbook with escalation (Policy 31 §4), and the responder is SecOps (Policy 30 §10).

**Useful links.** [Traceability model between risks, requirements and controls](./addon/rastreabilidade-controlo)

---

### US-17 - Incorporation of legal, regulatory and contractual constraints {#us-17---incorporação-de-restrições-legais-normativas-e-contratuais}

**Context.** The selection of requirements must absorb the legal, regulatory and contractual obligations applicable to the context. Proportionality to risk determines what is essential, but does not capture external obligations: legislation (e.g. data protection), sector standards and contractual clauses with clients or third parties may impose additional requirements or stricter acceptance criteria. Without an explicit incorporation step, these obligations remain unmapped until they are discovered late, in an audit.  

:::userstory
**Story.**   
As **GRC/Compliance** and **Architecture**, I want to incorporate the applicable legal, regulatory and contractual constraints into the selection of requirements, so that the project catalogue reflects external obligations and not only technical risk.  

**Acceptance criteria (BDD).**  
- **Given** that the project has identified legal, regulatory or contractual obligations  
  **When** the project requirements catalogue is established or reviewed  
  **Then** each applicable obligation is mapped to a requirement (or a recorded exception) and linked to its normative source  

**Checklist.**  
- [ ] Survey of the applicable legal/regulatory/contractual obligations documented  
- [ ] Each obligation mapped to a catalogue requirement or to a formal exception  
- [ ] Normative source referenced and compliance owner defined  

:::

**Artefacts & evidence.** Register of applicable obligations with requirement↔source mapping; updated project requirements catalogue; GRC approval.  

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Essential legal obligations identified |
| L2 | Yes | Survey documented and mapped |
| L3 | Yes | Formal survey, with GRC validation and review when the contractual context changes |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Start/Review | Kick-off or new legal/contractual obligation | GRC / Compliance + Software Architects | Before closing the project catalogue |

**Useful links.** [Requirements catalogue](./addon/catalogo-requisitos)

---

### US-18 - Intent declaration per destructive tool-call of an AI agent {#us-18---intent-declaration-por-tool-call-destrutivo-de-agente-ai}

**Context.** Before each destructive action or action with external effect, the AI agent declares an auditable intent. The *mandate* (US-15) authorises the agent and configures the *intent_audit_sink*, but does not impose per-action verification: what is missing is a Definition of Done confirming, per destructive *tool-call* (delete, write to an external system, rotate secrets, *commit/push*, *deploy*), that the A2+ agent declares **what it is going to do and why** before doing it, and that the gate audits *intent* vs. actual action after the fact. Without this per-action control, the global authorisation does not translate into a verifiable trail of each risky operation. Operationalises `REQ-AGN-004`.  

:::userstory
**Story.**   
As an **AppSec Engineer** and **Tech Lead**, I want each A2+ AI agent to declare its intent as an *audit event* before each destructive *tool-call*, so that each risky action is preceded by an auditable declaration that can be reconciled with the actual action.  

**Acceptance criteria (BDD).**  
- **Given** an A2+ AI agent operating under an active *mandate*  
  **When** it is about to invoke a destructive *tool-call* or one with external effect  
  **Then** it emits a structured *audit event* (what + why + `mandate_ref`) before execution, and the gate reconciles the declared *intent* vs. the actual action after the fact  

**Checklist.**  
- [ ] *Intent audit event* emitted before each destructive *tool-call* (delete/external write/rotate secrets/commit-push/deploy)  
- [ ] Structured event contains the intended action, the justification and `mandate_ref`  
- [ ] Reconciliation of *intent* vs. actual action executed and divergences flagged  

:::

**Artefacts & evidence.** *Audit trail* with *intent events* per *tool-call*; reconciliation report of *intent* vs. actual action; link to the agent's *mandate_ref*.  

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Recommended | A2+ only outside production; mandatory when an A2+ agent acts in production with AP2 or AP3 appetite ([invariant 3](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-invariantes)) |
| L2 | Yes | *Intent declaration* at A2+ |
| L3 | Yes | *Intent declaration* at A2+, with reconciliation audited per release |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Runtime | Destructive *tool-call* of an A2+ agent | Owner + AppSec Engineer | Before each execution; reconciliation after the fact |

> **Reference:** For an agent, the authorisation of an irreversible action follows the autonomy level of the *mandate*, and not the L1–L3 levels of [11-US-16](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-16---separação-entre-ação-automática-e-autorização-irreversível): per destructive action at A2, after the fact and within the agreed *scope* at A3, and by the *mandate* at A4 ([levels A0–A4](./addon/governanca-automatismos#niveis-autonomia)). The principle of separating the automatic action from the recorded human authorisation is the same as in 11-US-16, [07-US-18](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-18---não-repúdio-e-ownership-de-promoções-ações-irreversíveis) and [12-US-18](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-18---governação-de-automação-soar-e-kill-switch-de-alertas). The autonomy level governs the agent's actions within the *mandate*; it does not replace the release and production deploy approvals of Policies 26 §4.1 and 25 §4: an agent approves neither the *go* nor the *deploy* to production.

**Useful links.** [`REQ-AGN-*` catalogue (REQ-AGN-004)](./addon/governanca-automatismos#req-agn)

---

### US-19 - Collection and thresholds of the RQS indicators {#us-19---recolha-e-thresholds-dos-indicadores-rqs}

**Context.** The RQS indicators of coverage, traceability and validation are collected and compared against the level's thresholds. The RQS catalogue defines indicators that measure not the declaration but the evidence of effective application of the requirements. Without an explicit step of collection and comparison against the thresholds per level, the risk of declarative compliance remains: an application may list applied requirements without these being validated. Operationalising the collection makes RQS maturity visible and actionable.  

:::userstory
**Story.**   
As **GRC/Compliance** and **AppSec**, I want to collect the RQS indicators and compare them against the thresholds of the risk level, so that the coverage, traceability and effective validation of the requirements become visible and ungoverned gaps are acted upon.  

**Acceptance criteria (BDD).**  
- **Given** an application with mapped requirements and a defined risk level  
  **When** the RQS collection cycle is run (per release/half-yearly, depending on the indicator)  
  **Then** each RQS indicator is calculated, compared against the level's threshold, and the deviations (incl. RQS-K06 = 0) are recorded and acted upon  

**Checklist.**  
- [ ] Indicators RQS-K01..K06 calculated at the defined periodicity  
- [ ] Comparison against the level's threshold (L1/L2/L3) recorded  
- [ ] Ungoverned gaps (RQS-K06) handled with the SLA of a critical finding  

:::

**Artefacts & evidence.** RQS report per application with values vs. thresholds; register of deviations and remediation plan; evidence of handling of RQS-K06.  

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | `RQS-K01`, `RQS-K02` and `RQS-K06` at the L1 thresholds |
| L2 | Yes | `RQS-K01` to `RQS-K06` at the L2 thresholds |
| L3 | Yes | `RQS-K01` to `RQS-K06` at the L3 thresholds, with formal review of deviations |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Governance/Release | Collection cycle (per release/half-yearly) | GRC / Compliance + AppSec Engineer | As per the indicator's period |

**Useful links.** [KPIs and metrics — RQS indicators](./addon/kpis-metricas-requisitos)

---

### US-20 - Revocation of a compromised artefact {#us-20---revogação-de-artefacto-comprometido}

**Context.** A compromised version that remains available continues to be installed. `DST-007` is mandatory from L1: compromised versions of an artefact are removed promptly, and users and dependants are notified. The signature and the SBOM (US-11) say where an artefact comes from; they do not withdraw it from circulation when it is found to be compromised. Without a procedure, the version remains in the repository, those who consume it do not know, and the removal goes unrecorded.  

:::userstory
**Story.**   
As a **DevOps / SRE** and **AppSec Engineer**, I want to promptly remove the compromised version of an artefact and notify users and dependants, so that it is no longer installed and those who use it know that they must replace it.  

**Acceptance criteria (BDD).**  
- **Given** a published artefact version that is confirmed to be compromised  
  **When** the revocation is carried out  
  **Then** the version is removed from the repository, or made inaccessible, and the removal is recorded  
- **Given** a revoked version  
  **When** the users and dependants consuming it are identified  
  **Then** they are notified, and the notification is recorded  

**Acceptance criteria (DoD).**  
- [ ] Revocation procedure defined: who confirms the compromise, who removes and who notifies  
- [ ] Compromised version removed from the artefact repository, or made inaccessible, immediately after confirmation (DST-007)  
- [ ] Users and dependants of the version identified and notified  
- [ ] Record of the revocation (version, reason, date, owner) and evidence of the notification archived  

:::

**Artefacts & evidence.** Revocation record; evidence of the notification to users and dependants; artefact repository history showing the removal.  

> **Reference:** For base images, the revocation of a *Golden Base Image* follows [Policy 24 §8](/sbd-toe/assets/policies/policy-golden-base-images) and [US-15 of Ch. 09](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle#us-15---aprovação-depreciação-e-revogação-de-golden-base-images-catálogo-organizacional). When the compromise results from an incident, the response follows Ch. 12. When it is the signing mechanism that stops being secure, every version signed with it is called into question, and the response is that of [Policy 32 §5.1](/sbd-toe/assets/policies/policy-irp#51-mecanismo-criptográfico-comprometido).

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | `DST-007` |
| L2 | Yes | `DST-007` |
| L3 | Yes | `DST-007` |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Incident | Published artefact version confirmed as compromised | DevOps / SRE + AppSec Engineer | Removal immediately after confirmation; notification following the removal |

**Useful links.** [Base requirements list — distribution (`DST-*`)](./addon/lista-requisitos-base) · [Requirements validation](./addon/validacao-requisitos)

---

### US-21 - Governed development environment {#us-21---ambiente-de-desenvolvimento-governado}

**Context.** The environment where the code is written is also part of the supply chain. The `IDE-*` requirements cover the development environment: approved tools and IDEs (`IDE-001`), kept up to date (`IDE-002`), extensions from trusted sources (`IDE-004`) and, from L2, controlled extension permissions (`IDE-005`) and local environments under control (`IDE-006`). The review of tool-generated code (`IDE-003`) is that of US-14. An extension of unknown origin or an outdated IDE runs with the developer's access to the code and credentials. Local MCP servers and the *skills* installed in a code assistant count as extensions: they give the agent instructions and tools and often bring code that runs with the permissions of whoever installed them ([Policy 16 §5.1](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#51-servidores-mcp-e-skills-no-posto-do-programador)). The list of approved tools also covers AI tools used outside the IDE, such as chat assistants, when they are used to work with the application's code, specifications, architecture, logs or data.  

:::userstory
**Story.**   
As a **Tech Lead**, with the **AppSec Engineer**, I want the team to use only approved, up-to-date IDEs, tools and extensions from verified sources, so that the development environment is not a gateway into the project's code and credentials.  

**Acceptance criteria (BDD).**  
- **Given** a new team member or a new project  
  **When** the development environment is configured  
  **Then** it uses only IDEs, tools and extensions from the approved list, from verified sources and up to date  
- **Given** a request to use a tool, IDE or extension not on the list  
  **When** it is assessed  
  **Then** it only comes into use after being approved and recorded on the list  
- **Given** a third-party MCP server or *skill* to be installed on the developer workstation  
  **When** it is assessed  
  **Then** it comes from an accepted source, is reviewed before installation, together with the *scripts* it brings, and gets a pinned version  
- **Given** an extension to be installed, at L2/L3  
  **When** it is assessed  
  **Then** the permissions are reviewed, only the necessary ones are granted and execution is *sandboxed*  

**Acceptance criteria (DoD).**  
- [ ] List of approved tools and IDEs published and maintained by the organisation, with the approval of each one recorded (IDE-001); the list of development support tools is defined by the AppSec Engineer (Policy 16 §10)  
- [ ] IDEs and tools in use kept up to date, with update history available (IDE-002)  
- [ ] Only extensions and plugins from recognised and verified sources, with installation logs (IDE-004)  
- [ ] Third-party MCP servers and *skills* reviewed before installation, including the *scripts*, and with a pinned version (IDE-004; Policy 16 §5.1)  
- [ ] At L1, the approved-tools and extensions items do not cover generative AI assistants: using only the approved ones is recommended at L1 and mandatory at L2/L3 (Policy 16 §4)  
- [ ] At L2/L3: extension permissions reviewed, only the necessary ones granted, with *sandboxed* execution (IDE-005)  
- [ ] At L2/L3: use of local environments controlled, with network or *proxy* logs where applicable (IDE-006)  

:::

**Artefacts & evidence.** List of approved tools, IDEs and extensions, with the approval record; update history; extension installation logs; at L2/L3, review of extension permissions and the policy for the use of local environments, with the network or *proxy* logs.  

> **Reference:** For generative AI assistants, the approval of a new tool follows the assessment in [Policy 16 §5](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio), and the review of the output is that of [US-14](#us-14---uso-controlado-de-assistentes-automatizados-incluindo-ia-no-desenvolvimento).

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | `IDE-001`, `IDE-002` and `IDE-004`; the list of approved generative AI assistants is recommended (Policy 16 §4) |
| L2 | Yes | `IDE-001`, `IDE-002`, `IDE-004`, `IDE-005` and `IDE-006`, including generative AI assistants |
| L3 | Yes | `IDE-001`, `IDE-002`, `IDE-004`, `IDE-005` and `IDE-006`, including generative AI assistants |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Planning | Project start or a member joining the team | Tech Lead + AppSec Engineer | Before development starts |
| Development | Request for a tool, IDE or extension not on the list | AppSec Engineer | Before first use in the project |

**Useful links.** [Base requirements list — development environment (`IDE-*`)](./addon/lista-requisitos-base) · [Policy 16 — Use of Support Tools](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio)


---

### US-22 - Cryptographic exposure assessment {#us-22}

**Context.** Part of what the application encrypts or signs today must remain protected for many years. Whoever intercepts traffic encrypted with classical key exchange now can store it and decrypt it later, when quantum computing makes that possible. [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) applies at any level, as a matter of fact: when the application uses quantum-vulnerable key exchange or public-key signatures to protect information that must hold beyond the organisation's planning horizon (by default, the end of 2030). When the condition is met, the requirement asks for a recorded assessment and a plan, without changing the application's level. The period during which the protection must hold is not the retention period: data deleted after a year may remain sensitive for decades in the interceptor's copy ([explanatory model](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-referencia-primitivas#exposição-temporal-e-horizonte-de-planeamento)).

:::userstory
**Story.**
As an **AppSec Engineer**, with the **Software Architect**, I want to assess, with the application's own information, whether the cryptography it uses protects information beyond the planning horizon and, if it does, to record the assessment and a transition plan with an owner and a deadline, so that migration starts in time.

**Acceptance criteria (BDD).**
- **Given** the classification of the application or its review
  **When** the cryptography is assessed
  **Then** it is recorded what data or signatures the application protects, for how long they must hold and with which mechanisms, and whether the condition of `ENC-010` holds
- **Given** that the condition holds
  **When** the assessment is completed
  **Then** there is a record with the functions affected, the protection period, the estimated migration time, the external dependencies and their owners, and the decision (migrate, mitigate or accept under Policy 05), and a plan with an owner and a deadline
- **Given** that the information handled or the cryptography used changes
  **When** the change is approved
  **Then** the assessment is repeated
- **Given** an application that uses RSA or elliptic curves
  **When** the protected information does not have to hold beyond the horizon
  **Then** the application's level does not change and `ENC-010` does not apply; only the recorded observation remains

**Checklist.**
- [ ] Planning horizon known (the organisation's or, if it has not declared one, the end of 2030)
- [ ] Observation recorded, with the application's information, on whether the condition holds
- [ ] When it holds: assessment record and transition plan with an owner and a deadline
- [ ] Plan reviewed together with the review of the list of primitives (`ENC-003`)
- [ ] External dependencies involved, with their owner identified (see [Ch. 05 US-17](/sbd-toe/sbd-manual/dependencias-sbom-sca/aplicacao-lifecycle#us-17))

:::

**Artefacts & evidence.** Exposure assessment record (or record of the observation that the condition does not hold); transition plan with owner, deadline and date of the last review; link to the cryptographic inventory.

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Assessment and plan when the `ENC-010` condition holds; a simple observation when it does not |
| L2 | Yes | As at L1, with the dependencies from the CBOM |
| L3 | Yes | As at L2, and the plan is linked to the algorithm swap test ([Ch. 04 US-19](/sbd-toe/sbd-manual/arquitetura-segura/aplicacao-lifecycle#us-19)) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Initial classification | Classification of the application | AppSec Engineer + Software Architect | Before design |
| Periodic review | Review of the list of primitives, or change in the information handled or in the cryptography | AppSec Engineer | At the review or before the change goes into production |

**Useful links.** [`ENC-010`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#enc) · [Reference list of primitives](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-referencia-primitivas) · [Policy 05 — Exceptions](/sbd-toe/assets/policies/policy-gestao-excecoes)

---

### US-23 - Security specification for implementation by an agent {#us-23}

**Context.** An agent implements what it is asked to do and sometimes more than that. What it is asked to do must be written so that the result can be verified against the request. When implementation is handed to an agent, the specification is what the agent reads and what its work is verified against. Under AP3 it is also the last point at which a person reads what is going to be done before it reaches production, so the review of the specification takes the place that code review has in AP1 ([automation annex, «Appetite»](./addon/governanca-automatismos#apetite-preparacao)). The form is left to the team, because there is not yet a common format for specifications aimed at agents; the minimum content and the link to the change are required. The specification is information for the agent and gives it no authority: the agent does not widen it, and changing the acceptance criteria, the change class or the appetite of a specification already approved is a criteria change, which stays in AP1. Text that arrives from outside, in a ticket opened by a customer or generated by another system, is treated as data and not as an instruction: the agent implements the approved version of the specification, not the comments that arrive afterwards ([threat model of the factory](/sbd-toe/sbd-manual/threat-modeling/addon/metodologias-e-ferramentas#fabrica)).

:::userstory
**Story.**
As **Product Owner**, with the **Tech Lead**, I want each change handed to an agent to start from a versioned specification, with the applicable security requirements and verifiable acceptance criteria, so that the agent's work is verified against something a person approved.

**Acceptance criteria (BDD).**
- **Given** a change to be handed to an agent
  **When** the specification is written
  **Then** it identifies the applicable requirements by their catalogue identifier, the relevant abuse cases ([Ch. 03, US-13](/sbd-toe/sbd-manual/threat-modeling/aplicacao-lifecycle#us-13---derivação-de-abusemisuse-cases-para-o-backlog)), the change class and the appetite that applies to it, the acceptance criteria and what is out of scope
- **Given** that the specification is written with the help of an AI assistant
  **When** the security requirements are chosen
  **Then** the requirements come from the Manual's catalogue for the application's level and the role of whoever is writing, and the assistant does not invent requirements or identifiers
- **Given** an approved specification
  **When** the agent opens the PR
  **Then** the PR links to the version of the specification it implements
- **Given** an application with appetite AP3 for the change class
  **When** the specification is ready
  **Then** a person who did not request it reviews it before implementation and confirms that the applicable requirements are complete, that the abuse cases are there and that the class and the appetite are right (`REQ-002`)
- **Given** a specification already approved
  **When** someone, person or agent, changes the acceptance criteria, the change class or the appetite
  **Then** the change is treated as a criteria change and goes to a person, in AP1

**Checklist.**
- [ ] Specification versioned, with history, in the repository or in the *backlog* manager (`REQ-004`)
- [ ] Applicable requirements by identifier, taken from the catalogue for the application's level (`REQ-001`)
- [ ] Abuse cases, change class and appetite stated
- [ ] Verifiable acceptance criteria, each with the way to prove it
- [ ] PR linked to the version of the specification
- [ ] Under AP3: review of the specification by a person, recorded before implementation

:::

**Artefacts & evidence.** Versioned specification, with its history and the link to the PRs that implement it; under AP3, the record of the specification review, with the reviewer and the date; record of changes of criteria and of who approved them.

**Proportionality by risk.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Under AP1, the specification given to the agent identifies the applicable requirements by identifier (`REQ-001`); the rest of the specification is recommended. Under AP2, specification versioned and linked to the PR; under AP3, also reviewed by a person before implementation |
| L2 | Yes | As at L1, with the requirements linked to threats and tests (`REQ-006`) and a new threat analysis when the specification changes requirements (`REQ-005`) |
| L3 | Yes | As at L2 |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Planning | Story handed to an agent for implementation | Product Owner | Before implementation starts |
| Review | Specification ready, under AP3 | Tech Lead | Before implementation starts |

**Useful links.** [`REQ-*` requirements](./addon/lista-requisitos-base#req) · [Automation annex, appetite preparation](./addon/governanca-automatismos#apetite-preparacao) · [A sprint with agents (playbook)](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-sprint-com-agentes)

---

## ⚖️ Proportional application by risk level (L1–L2–L3) {#️-aplicação-proporcional-por-nível-de-risco-l1l2l3}

| Practice                    | L1 (low risk)               | L2 (medium risk)                          | L3 (high risk)                                      |
| -------------------------- | ------------------------------ | ----------------------------------------- | ---------------------------------------------------- |
| Requirements catalogue     | Essential subset          | Full catalogue applicable to L2          | Full catalogue applicable to L3 + relevant reinforcements |
| Traceability (tags)     | Mandatory for applicable requirements | Mandatory on the applicable requirements and on security cards | Mandatory on technical and functional cards          |
| Exceptions                   | Simplified, with formal record | Documented and approved                  | Formalised with a short TTL and mitigation                |
| Requirements validation    | Basic review/validation        | Associated tests and evidence             | Tests + evidence + independent review             |
| Reassessment upon changes | On request                        | On every critical change                   | Whenever there is a change of exposure/architecture/control |
| SBOM and artefact signing (US-11) | Basic SBOM; signing recommended | Full SBOM; artefact and SBOM signed | Full, signed SBOM; artefact signed |
| Automatic tag validation (US-12) | Not applicable | Mandatory | Mandatory |
| Policy and training (US-13) | Basic onboarding and awareness training | Profile-based training and structured onboarding | Complete training tracks with practical exercises |
| Revocation of a compromised artefact (US-20) | Mandatory | Mandatory | Mandatory |
| Cryptographic exposure assessment (US-22) | Mandatory when the condition of `ENC-010` holds | Same | Same, linked to the algorithm swap test |
| Specification for implementation by an agent (US-23) | Under AP1, applicable requirements identified by identifier (`REQ-001`), the rest recommended; versioned and linked to the PR under AP2; also reviewed by a person under AP3 | Same + traceability to threats and tests | Same |
| Governed development environment (US-21) | Approved, up-to-date tools and extensions from verified sources, including MCP servers and *skills*; approved generative AI assistants recommended | L1 + controlled extension permissions and local environments; approved generative AI assistants | As L2 |

---

## 📄 Templates and expected artefacts {#-templates-e-artefactos-esperados}

| Artefact                       | Suggested format           | Where to store / reference            |
| ------------------------------- | -------------------------- | ------------------------------------- |
| Requirements matrix by risk  | Markdown / table          | `docs/` or product Wiki            |
| Cards with `SEC-*` tags        | Board / GitHub / Jira      | Team backlog                     |
| Project requirements catalogue | Markdown / files       | `docs/req/` (or equivalent)          |
| Justification of exceptions        | Markdown / issue template  | `excecoes/` or GRC tool         |
| Traceability reports   | Board export / CSV      | Audit archive                  |
| Test plans and evidence    | YAML / Markdown / CI logs  | QA repository and/or CI/CD             |
