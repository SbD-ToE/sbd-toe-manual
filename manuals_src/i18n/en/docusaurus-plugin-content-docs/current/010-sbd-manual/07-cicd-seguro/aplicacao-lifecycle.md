---
id: aplicacao-lifecycle
title: How to Do It
description: How to apply secure CI/CD practices throughout the application lifecycle, with proportionality by risk, normalised user stories and auditable evidence
tags: [tipo:aplicacao, ciclo-vida, cicd, devsecops, pipelines, seguranca, rastreabilidade]
genia: us-format-normalization
translation:
  source_locale: pt
  source_path: 010-sbd-manual/07-cicd-seguro/aplicacao-lifecycle.md
  source_sha256: bb4233205d7adb65c431d7394bf96f8c7f9494a94790f5206b0cfab584e087bf
  source_commit: a78f091735173a02f4cb47b1a3f6648993e899af
  target_sha256: ebccff2b478c35aa9eaca77078894875be1cb0906afd24610dcab6331c512804
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, avaliacao, como_fazer, cycle_iteration, deterministic, eu_startups, framework_source_corpus, lifecycle_phase, practitioner_manual, provenance, requirement_runtime, risk_level, segregacao_de_funcoes, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: c0d53d398b68de4364bfded685ae5bd266620b5607771d4eaa0e3319911d71de
  translated_at: 2026-12-08T12:46:29Z
  stamped_at: 2026-12-08T12:46:29Z
  reviewed_by: null
---

# Applying in the Lifecycle - Secure CI/CD

While `intro.md` explains why pipelines are critical and which practices must be applied, this document shows how those prescriptions translate into concrete actions throughout the development and delivery lifecycle.

The guiding principle is that the pipeline may automate execution and produce signals, and security comes from assigned human decision, empirical validation and auditable evidence.

More sophisticated automation brings additional process risks: non-determinism, “implicit approval” through outputs, plausible evidence without real execution, context leakage and dilution of responsibility. This document treats them as engineering and pipeline governance controls, independent of the technology used.

---

## 🧭 When to apply {#-quando-aplicar}

Pipeline security applies from the first commit, and not only when something goes wrong. Whenever a pipeline is created, changed, executed or promoted, there are *triggers* that require specific controls:

| *Trigger* moment                                                   | Security objective                                                                 | Main roles                               |
|--------------------------------------------------------------------|----------------------------------------------------------------------------------------|------------------------------------------------|
| Creation or refactoring of the pipeline                                    | Introduce baseline controls, ensure auditability and avoid changes “outside the PR”    | Developer, DevOps / SRE                       |
| Change to decision rules (gates/thresholds)                  | Ensure separation between automatic signal and decision; avoid implicit bypass           | AppSec Engineer, DevOps / SRE, GRC / Compliance |
| Change to tooling/infra (runners, permissions, secrets)         | Review isolation, secrets injection, blast radius and non-repudiation                      | DevOps / SRE, AppSec Engineer                 |
| Introduction/update of validators (scanners, tests, policies) | Increase coverage and gates proportional to risk; ensure evidence of real execution | Developer, AppSec Engineer, DevOps / SRE     |
| Integration of external services into the pipeline                        | Treat as a dependency; minimise context; mitigate exfiltration risk              | DevOps / SRE, AppSec Engineer, GRC / Compliance |
| Release preparation / promotion to production                        | Validate signature, provenance, traceability and human responsibility            | DevOps / SRE, AppSec Engineer                 |
| Exception record (gate *bypass*)                              | Formal approval, deadlines, compensations and automatic reversal                            | GRC / Compliance, Internal Auditors, AppSec Engineer |
| Audit or periodic review                                     | Demonstrate end-to-end traceability and reproducibility                            | GRC / Compliance, Internal Auditors, DevOps / SRE |

---

## 👥 Who carries out each action {#-quem-executa-cada-ação}

Responsibility in CI/CD is shared: the Developer submits code with active validations, DevOps / SRE hardens runners and secrets, and GRC / Compliance controls exceptions and evidences governance.

| Operational action                                                                 | Responsible                 | Support                                  | Evidence/Artefacts |
|----------------------------------------------------------------------------------|-----------------------------|----------------------------------------|----------------------|
| Define/change a versioned pipeline via PR                                        | Developer                  | DevOps / SRE                           | `ci-pipeline.yml`, review history |
| Define explicit, binary decision rules (gates/thresholds) by risk      | AppSec Engineer            | DevOps / SRE, GRC / Compliance         | Gate rules, published criteria, change records |
| Harden runners (ephemeral, non-privileged, segregated)                     | DevOps / SRE                | AppSec Engineer                       | Runner configuration, base images, evidence of isolation |
| Integrate validators (SAST, secrets, IaC, containers, SBOM, DAST when applicable)| Developer                  | AppSec Engineer, DevOps / SRE         | Reports + execution logs + *exit codes* |
| Secure secrets injection (OIDC, short TTL, masked logs)                         | DevOps / SRE                | AppSec Engineer                       | Secrets policies, access logs, evidence of rotation/TTL |
| Sign artefacts and generate provenance                                           | DevOps / SRE                | AppSec Engineer                       | Signatures, provenance, verification logs before promotion |
| Approve promotion/deploy (irreversible actions) with an explicit owner                 | DevOps / SRE                | AppSec Engineer (L2/L3), GRC (L3)     | Named approval record, context and associated evidence |
| Record exceptions and route them to the approval authority of Policy 05 §6 (with deadline and compensations) | GRC / Compliance | AppSec Engineer                   | Formal record of exceptions and approvals, TTL, compensating plan |
| Ensure commit→pipeline→release traceability                                  | DevOps / SRE                | GRC / Compliance, Internal Auditors   | Correlated logs, IDs, immutable export (when applicable) |
| Ensure log/output hygiene (minimisation of sensitive context)               | DevOps / SRE                | AppSec Engineer                       | Logging policy, evidence of masking/redaction, periodic review |

---

## 🧾 Normalised User Stories {#-user-stories-normalizadas}

Each practice is expressed as a reusable user story, with verifiable criteria, concrete artefacts and proportionality by risk level.

> Editorial note: in these user stories, well-presented output does not count as evidence, and a suggestion is not the same as a decision. Whenever there are automatic signals (scores, recommendations, flags), they are treated as *inputs* to a formal human decision. With declared appetite AP3, a signal only decides when it is a deterministic criterion pre-approved by an identified person (`CIC-011`; [«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).

---

### US-01 - Secure source code management {#us-01---gestão-segura-de-código-fonte}

**Context.**  
Without control over the repository, any pipeline is vulnerable.

:::userstory
**Story.**  
As a **Developer**, I want all changes to the repository to be protected by PR and mandatory review, so that integrity is ensured.

**Acceptance criteria (BDD).**
- **Given** that a protected repository exists  
  **When** a Developer submits a PR to `main`  
  **Then** the PR is only accepted after mandatory review and all *checks* completed successfully.  
- **Given** that a *merge* occurs  
  **When** conflicts or relevant changes to the attack surface are detected  
  **Then** a new review and automatic re-execution of the defined validators are required.  

**Checklist.**
- [ ] Branch protection active  
- [ ] Mandatory reviewer  
- [ ] Status checks configured  
- [ ] `force push` prohibited
:::

**🧾 Artefacts & evidence.**  
Branch protection policies; review logs; Git history; merge audit.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|-------|---------------|----------|
| L1 | Yes | Simple review and mandatory *build check* |
| L2 | Yes | Technical reviewer + active security validation |
| L3 | Yes | Two reviewers (code owner included); AppSec for sensitive classes and for changes to the pipeline (Policy 15 §2); blocking on Medium+ failures (Policy 17 §4.1) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| PR/MR | PR submission to `main` | Developer | Before the *merge* |
| Change-driven review | Conflict or relevant change to the attack surface in a *merge* | Developer | Before the *merge* |

---

### US-02 - Secure pipeline design (versioning, determinism and review) {#us-02---design-seguro-dos-pipelines-versionamento-determinismo-e-revisão}

**Context.**  
An insecure pipeline is a prime target for attack, and a non-reproducible pipeline prevents audit.

:::userstory
**Story.**  
As **DevOps / SRE**, I want pipelines that are versioned and approved via PR, with deterministic behaviour, so that unaudited changes and non-reproducible results are avoided.

**Acceptance criteria (BDD).**
- **Given** that a DevOps / SRE changes the pipeline definition  
  **When** they submit the PR  
  **Then** the PR is only accepted after review by DevOps, with AppSec at L3 (Policy 15 §2).  
- **Given** that the pipeline depends on configuration or parameters  
  **When** it is executed  
  **Then** the effective configuration used is recorded as evidence (without sensitive data).  
- **Given** that there is a change to tools, stages or execution rules  
  **When** the pipeline is modified  
  **Then** a new traceable and auditable version is created (commit/hash + changelog in the PR).  
- **Given** a PR coming from an external fork  
  **When** the pipeline would be triggered  
  **Then** it does not run, or runs only after a recorded manual approval.  

**Checklist.**
- [ ] `ci-pipeline.yml` versioned  
- [ ] Mandatory PR  
- [ ] Explicit triggers  
- [ ] Runs originating from external forks disabled or mediated by a recorded manual approval (CIC-002)  
- [ ] Effective configuration recorded (without secrets)  
- [ ] Version history maintained
:::

**🧾 Artefacts & evidence.**  
Commit history; `ci-pipeline.yml` file; PR approval; review logs; record of effective configuration.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Pipeline versioned in the repository; changes only via PR with review |
| L2 | Yes | Versioning and mandatory review |
| L3 | Yes | Signed change control and reinforced provenance validation |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Creation/refactoring | Change to the pipeline definition submitted in a PR | DevOps / SRE | In the PR |
| CI/CD | Pipeline execution with configuration or parameters | DevOps / SRE | On every execution (effective configuration recorded) |
| Change-driven review | Change to tools, stages or execution rules | DevOps / SRE | In the PR (commit/hash + *changelog*) |

---

### US-03 - Integrated scanners (mandatory empirical validation) {#us-03---scanners-integrados-validação-empírica-obrigatória}

**Context.**  
Detecting early is cheaper and more effective, provided that the validation actually executes.

:::userstory
**Story.**  
As a **Developer**, I want the pipeline to run security validators with observable execution, so that serious failures in production are prevented.

**Acceptance criteria (BDD).**
- **Given** that a Developer submits code  
  **When** the pipeline runs  
  **Then** the mandatory validators are executed and produce traceable logs/artefacts.  
- **Given** that there are critical failures  
  **When** the results are assessed  
  **Then** the merge/promotion is blocked in accordance with the defined gates.  
- **Given** that a new type of artefact is introduced  
  **When** the current validation set does not cover it  
  **Then** AppSec defines an additional rule and the change is versioned and approved.

**Checklist.**
- [ ] SAST active  
- [ ] Secrets scanning active  
- [ ] IaC scanning (when applicable)  
- [ ] Execution logs/artefacts retained  
- [ ] High/Critical failures block merge (L1–L3); at L3, Medium too (Policy 17 §4.1)
:::

**🧾 Artefacts & evidence.**  
Scanner reports; CI/CD logs; *exit codes*; blocking records; vulnerability dashboards.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Blocking baseline validation (SAST, SCA, secrets) + SBOM per build; image scanning where containers exist |
| L2 | Yes | L1 baseline + inclusion of IaC |
| L3 | Yes | Full validation including containers and SBOM |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| CI/CD | Code submission and pipeline execution | Developer | On every pipeline execution |
| Pre-promotion | Assessment of results with critical failures | Developer | Blocking of the *merge*/promotion at the *gate* |
| Change-driven review | New type of artefact not covered by current validation | AppSec | On approval of the additional versioned rule |

---

### US-04 - Secrets management {#us-04---gestão-de-segredos}

**Context.**  
Static secrets expose the organisation, and careless logs become a leakage channel.

:::userstory
**Story.**  
As **DevOps / SRE**, I want secrets injected via OIDC with a short TTL and masked outputs, so that the risk of abuse and indirect exposure is reduced.

**Acceptance criteria (BDD).**
- **Given** that the pipeline starts  
  **When** credentials are needed  
  **Then** they are issued *just-in-time*, with a short TTL and without exposure in logs.  
- **Given** that the token expires  
  **When** new access is needed  
  **Then** a new temporary token is generated without reuse.  

**Checklist.**
- [ ] OIDC/workload identity configured: recommended at L1; mandatory at L2 where the platform supports it (otherwise, short-lived secret with rotation); mandatory at L3  
- [ ] Short TTL  
- [ ] Masked variables  
- [ ] Logging reviewed so as not to expose sensitive context
- [ ] No credentials shared between pipelines of different applications, at every level (`CIC-003`; Policy 18 §3)
- [ ] At L2/L3: defined and evidenced rotation for credentials that are not OIDC, within the TTLs of Policy 18 §6.1 (CIC-009)
:::

**🧾 Artefacts & evidence.**  
Secrets policies; access logs; OIDC configuration; evidence of TTL/rotation.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Secrets in a vault or protected platform variables + masking; OIDC/workload identity recommended |
| L2 | Yes | OIDC/workload identity mandatory where the platform supports it (otherwise, short-lived secret with rotation); controlled TTL |
| L3 | Yes | OIDC/workload identity mandatory; automatic ephemeral tokens and frequent rotation |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| CI/CD | Pipeline start requiring credentials | DevOps / SRE | *Just-in-time*, at *job* start |
| Operations | Token expiry and need for new access | DevOps / SRE | On expiry, without reuse |

---

### US-05 - Runner isolation {#us-05---isolamento-de-runners}

**Context.**  
Insecure runners compromise the entire ecosystem.

:::userstory
**Story.**  
As **DevOps / SRE**, I want ephemeral, segregated runners, so that post-compromise persistence is reduced and the blast radius is limited.

**Acceptance criteria (BDD).**
- **Given** that a job finishes on an L3 application  
  **When** the runner shuts down  
  **Then** it is destroyed without retaining state.  
- **Given** that there are parallel pipelines  
  **When** they are executed  
  **Then** they are isolated by permissions, namespace and network segmentation.  

**Checklist.**
- [ ] At L3: ephemeral runners  
- [ ] No excessive privileges  
- [ ] Network segmentation  
- [ ] No persistent state between jobs
:::

**🧾 Artefacts & evidence.**  
Runner configuration; execution logs; isolation records; provisioning scripts.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Recommended | Shared runners with limits and hardening |
| L2 | Yes | Runner segregation per project |
| L3 | Yes | Ephemeral runners + isolated network + automatic destruction |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Provisioning | Execution of parallel *pipelines* | DevOps / SRE | On every execution |
| Operations | End of the *job* and shutdown of the *runner* | DevOps / SRE | At *job* shutdown |

---

### US-06 - Signature and provenance {#us-06---assinatura-e-proveniência}

**Context.**  
Without a signature, the legitimacy of an artefact cannot be verified, and without provenance the audit is weakened.

:::userstory
**Story.**  
As **DevOps / SRE**, I want all artefacts to be signed (from L2; at L1, with a verified hash) and to have validated provenance, so that trust is ensured and independent verification is possible.

**Acceptance criteria (BDD).**
- **Given** that an artefact is produced  
  **When** it is promoted  
  **Then** the signature (from L2) or the hash (at L1) and the provenance are verified before promotion.  
- **Given** that verification fails  
  **When** the signature, the hash or the provenance is not valid  
  **Then** the artefact is rejected and an alert is issued.

**Checklist.**
- [ ] Automatic signing (mandatory from L2; at L1, verifiable hash generated at build and signing recommended)  
- [ ] Provenance generated  
- [ ] Verification before release  
- [ ] Automatic rejection on failure (L1–L3)
:::

**🧾 Artefacts & evidence.**  
Digital signatures; provenance files; promotion logs; build audit.

> **Reference:** This US complements the principle of generating an SBOM per build, integrating signature and provenance as build artefacts.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Verifiable hash generated at build + verification before promotion, with rejection on failure (signing recommended) |
| L2 | Yes | Automatic signing + mandatory verification |
| L3 | Yes | Automatic blocking + reinforced provenance validations |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Build/Promotion | Artefact production and promotion request | DevOps / SRE | Verification before promotion |
| Promotion | Invalid signature or provenance | DevOps / SRE | Rejection and alert on verification |

---

### US-07 - Gates by risk (signal/decision separation) {#us-07---gates-por-risco-separação-sinaldecisão}

**Context.**  
Rigour varies with the application's risk level, and at no level does a “signal” replace the decision.

:::userstory
**Story.**  
As an **AppSec Engineer**, I want distinct, explicitly binary gates per L1–L3, so that proportional security is applied and implicit bypass is avoided.

**Acceptance criteria (BDD).**
- **Given** that an application is L3  
  **When** there is a Medium, High or Critical failure  
  **Then** the gate blocks promotion and requires a formal human decision for any exception.  
- **Given** that an application is L1  
  **When** there is a Medium failure  
  **Then** an alert is recorded without blocking, but with traceability and a remediation backlog.  
- **Given** that an automatic output (score/recommendation) exists  
  **When** it is presented  
  **Then** it is treated only as an input, never as approval.

**Checklist.**
- [ ] Policy published  
- [ ] Gates configured  
- [ ] Thresholds defined  
- [ ] Separation between signal and decision documented
:::

**🧾 Artefacts & evidence.**  
Gate policies; blocking logs; records of threshold changes; evidence of decision on exceptions.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Blocking on High/Critical |
| L2 | Yes | High/Critical blocking + exceptions by the approval authority of Policy 05 §6 |
| L3 | Yes | Automatic blocking of Medium+ + reinforced governance (exceptions by the approval authority of Policy 05 §6) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Pre-promotion | Medium, High or Critical failure in an L3 application | AppSec Engineer | Blocking at the *gate*, before promotion |
| Pre-promotion | Medium failure in an L1 application | AppSec Engineer | Alert at the *gate*, without blocking |
| Promotion | Presentation of an automatic *score*/recommendation | AppSec Engineer | At the promotion decision |

---

### US-08 - Extended coverage (containers and SBOM) {#us-08---cobertura-ampliada-containers-e-sbom}

**Context.**  
Limited coverage creates blind spots and weakens the supply chain.

:::userstory
**Story.**  
As an **AppSec Engineer**, I want validation of containers and SBOM in pipelines, so that the supply chain is covered and component traceability is possible.

**Acceptance criteria (BDD).**
- **Given** that an image is built  
  **When** the pipeline runs  
  **Then** the SBOM is generated and attached to the artefact.  
- **Given** that a base image changes  
  **When** a vulnerability is detected  
  **Then** a mitigation task is opened and the risk is traceable to the affected release.

**Checklist.**
- [ ] Container scanning active, with blocking of Critical findings from L1 (Policy 23 §4)  
- [ ] SBOM generated  
- [ ] Base images validated  
- [ ] Execution evidence retained
:::

**🧾 Artefacts & evidence.**  
Scanning reports; SBOM; image audit; build logs.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Image scanning in the pipeline (Critical blocks) + SBOM per build |
| L2 | Yes | Mandatory SBOM + validation of base images |
| L3 | Yes | Continuous scans + CVE correlation + blocking on critical risk |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Build | Image build | AppSec Engineer | On every *build*, with the SBOM attached to the artefact |
| Operations | Vulnerability detected in a base image in use | AppSec Engineer + SecOps (patch triggering) + DevOps / SRE (execution) | On detection, with tracing to the affected *release* |

---

### US-09 - End-to-end traceability (commit→pipeline→release) {#us-09---rastreabilidade-ponta-a-ponta-commitpipelinerelease}

**Context.**  
Without tracing, audit is not possible and incident investigation remains speculative.

:::userstory
**Story.**  
As **GRC / Compliance**, I want to trace commit→pipeline→release, so that audits and incident investigation are supported.

**Acceptance criteria (BDD).**
- **Given** that an incident occurs  
  **When** the team analyses a release  
  **Then** it can trace its origin back to the commit and the pipeline execution.  
- **Given** that an auditor requests evidence  
  **When** the query is run  
  **Then** the system exports correlated, verifiable logs (without sensitive data).

**Checklist.**
- [ ] Correlation IDs  
- [ ] Pipeline logs retained for the period of the level (Policy 06 §10)  
- [ ] Immutable export (when applicable)  
- [ ] Explicit link between artefacts and execution
:::

**🧾 Artefacts & evidence.**  
Pipeline logs; dashboards; audit records; exports (immutable when required).

> **Reference:** The periods in this story (30 days, 90 days, ≥ 1 year) are those for CI/CD pipeline logs and for per-run security reports in [Policy 06 §10](/sbd-toe/assets/policies/policy-rastreabilidade#10-prazos-de-retenção-mínimos). The validation evidence package of each *release* has its own period (1, 2 and 3 years, in the same table) and is archived under [US-11 of Ch. 06](/sbd-toe/sbd-manual/desenvolvimento-seguro/aplicacao-lifecycle#us-11---arquivo-central-de-evidências-de-validação).

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Basic logs stored for 30 days |
| L2 | Yes | 90-day retention + commit-build correlation |
| L3 | Yes | Retention ≥1 year + immutable export + reinforced audit |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Incident | Analysis of a *release* following an incident | GRC / Compliance | Within retention: 30 days (L1), 90 days (L2), ≥1 year (L3) |
| Audit | Request for evidence by an auditor | GRC / Compliance | Correlated export within the level's retention |

---

### US-10 - Exception management (controlled bypass) {#us-10---gestão-de-exceções-bypass-controlado}

**Context.**  
Poorly managed exceptions become structural risk and normalise bypass.

:::userstory
**Story.**  
As **GRC / Compliance**, I want exceptions to be recorded, approved and temporary, so that accumulation of debt is avoided and governance is maintained.

**Acceptance criteria (BDD).**
- **Given** that an exception is requested  
  **When** it is analysed  
  **Then** it is only approved with a deadline, owner and compensations defined.  
- **Given** that the deadline expires  
  **When** there is no formal renewal  
  **Then** the exception is removed and the pipeline returns to its normal control mode.

**Checklist.**
- [ ] Owner recorded  
- [ ] Deadline defined  
- [ ] Approval according to the approval authority of Policy 05 §6 (at L3 High, CISO)  
- [ ] Record of compensations  
- [ ] Automatic reversal at the end of the deadline
:::

**🧾 Artefacts & evidence.**  
Exception register; approval logs; review reports; automatic deadlines in the GRC system.

**Exception in this domain.**
| Field | In this domain |
|---|---|
| Trigger | Security gate bypass, validation tool unavailable, unsupported legacy application, pipeline migration window |
| Technical mechanism | Explicit signal in the pipeline, linked to the exception ID: label `bypass-security-gate` (GitHub Actions), `exception.yaml` in the MR (GitLab CI), override linked to a Work Item (Azure DevOps); automatic reversion on expiry |
| Typical compensating mitigation | Manual post-merge execution of the tool, AppSec review of the diff, alternative gate |
| Evidence | Exception register, approval and execution logs showing the active exception |
| Rules | Approval authority (§6), TTL and alert (§7) and reassessment (§8) of [Policy 05](/sbd-toe/assets/policies/policy-gestao-excecoes); process in [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Critical is not acceptable at L3. |
| More restrictive in this domain | Automatic reversion at the end of the period; an exception that is invisible in the pipeline counts as an uncontrolled bypass |

Specifics: [Exceptions and visibility](/sbd-toe/sbd-manual/cicd-seguro/addon/controle-excecoes-visibilidade).

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Exception flagged in the pipeline (label or file), with a one-line record (owner, justification, deadline within the TTL of Policy 05 §7, at most 90 days, and approver from the approval authority of §6) |
| L2 | Yes | Exception flagged in the pipeline + automatic reversion on expiry |
| L3 | Yes | Same as L2 + frequent review + mandatory audit |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Exception | Exception request submitted for analysis | GRC / Compliance | Approval only with deadline, *owner* and compensations, by the approval authority and within the TTL of Policy 05 |
| Exception | Deadline expiry without formal renewal | GRC / Compliance | Automatic reversal at the end of the deadline |

---

### US-11 - Dynamic security testing (DAST) {#us-11---testes-de-segurança-dinâmicos-dast}

**Context.**  
Static tests provide only partial coverage; DAST in staging validates real behaviour.

:::userstory
**Story.**  
As an **AppSec Engineer**, I want to run DAST in staging after deployment, so that behavioural vulnerabilities are validated before production.

**Acceptance criteria (BDD).**
- **Given** that a build is promoted to staging  
  **When** the DAST pipeline starts  
  **Then** relevant analyses are executed and the results are traceable to the commit/release.  
- **Given** that, on an L2/L3 application, DAST finds a High or Critical failure  
  **When** the result is made available  
  **Then** it blocks promotion to production until a validated fix.

**Checklist.**
- [ ] DAST integrated into the pipeline  
- [ ] Segregated test credentials  
- [ ] Report correlated with the commit  
- [ ] At L2/L3: automatic blocking of promotion to production on High/Critical (Policy 19 §3)
:::

**🧾 Artefacts & evidence.**  
DAST reports; execution logs; evidence of fixes; traceability.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Recommended | Periodic manual DAST |
| L2 | Yes | DAST in pre-release staging; High/Critical block promotion to production (Policy 19 §3) |
| L3 | Yes | Continuous DAST + automatic blocking + post-fix revalidation |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Staging | Promotion of a *build* to *staging* | AppSec Engineer | On every promotion to *staging* |
| Pre-promotion | High/Critical failure reported by DAST (L2/L3) | AppSec Engineer | Blocking of promotion to production until a validated fix |

---

### US-12 - Organisational metrics and compliance {#us-12---métricas-e-conformidade-organizacional}

**Context.**  
Without centralised visibility, risk accumulates unseen.

:::userstory
**Story.**  
As **Executive Management / CISO**, I want to view CI/CD metrics (coverage, gates, exceptions, blocks, MTTR), so that decisions are informed and corrective action is taken.

**Acceptance criteria (BDD).**
- **Given** that the pipeline executes  
  **When** events occur (merge, block, exception, promotion)  
  **Then** they are recorded with timestamp, context and actors.  
- **Given** that Executive Management consults the dashboard  
  **When** it filters by project, period or risk  
  **Then** the dashboard shows actionable and auditable indicators.

**Checklist.**
- [ ] Centralised events  
- [ ] Dashboard with KPIs (coverage, MTTR, compliance rate)  
- [ ] Alerts on anomalies  
- [ ] Periodic reports for GRC
:::

**🧾 Artefacts & evidence.**  
Dashboard; centralised logs; reports; alerts; evidence of retention.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Recommended | Periodic manual reports |
| L2 | Yes | Dashboard with main KPIs, updated daily |
| L3 | Yes | Near-real-time dashboard + automatic alerts |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Operations | Event in the pipeline (*merge*, block, exception, promotion) | Executive Management / CISO | Record with *timestamp*, context and actors at the time of the event |
| Audit | Query of the *dashboard* by project, period or risk | Executive Management / CISO | Daily update (L2); near real time (L3) |

---

### US-13 - Integrity validation of base images {#us-13---validação-de-integridade-de-imagens-base}

**Context.**  
A compromised base image propagates risk to every image derived from it.

:::userstory
**Story.**  
As **DevOps / SRE**, I want to validate the integrity of base images (hash/signature/drift) and correlate it with vulnerabilities, so that a compromised supply chain is avoided.

**Acceptance criteria (BDD).**
- **Given** that a base image is used  
  **When** the pipeline starts  
  **Then** the expected identifier is validated against a trusted source.  
- **Given** that a relevant vulnerability emerges  
  **When** it affects images in use  
  **Then** an alert is created and a mitigation action traceable to the release is opened.

**Checklist.**
- [ ] Hash/signature of base images recorded  
- [ ] Automatic validation on pull  
- [ ] Rejection on mismatch (L2/L3)  
- [ ] Continuous correlation with vulnerabilities
:::

**🧾 Artefacts & evidence.**  
Records of hashes/signatures; validation logs; drift reports; mitigation actions.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Recommended | Periodic manual validation |
| L2 | Yes | Automatic validation on pull with logs |
| L3 | Yes | Validation + signature + automatic alerts on drift/vulnerability |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| CI/CD | Pipeline start with a base image | DevOps / SRE | Validation on *pull*, before the *build* |
| Operations | Relevant vulnerability affecting images in use | AppSec Engineer (triage) + SecOps (patch triggering) + DevOps / SRE (execution) | Alert and mitigation action on detection |

---

## 🆕 Additional User Stories (process risks of modern CI/CD) {#-user-stories-adicionais-riscos-de-processo-do-cicd-moderno}

The following user stories make explicit the process concerns that most degrade security as automation increases: non-determinism, confusion between signal and decision, weak evidence, context leakage and dilution of responsibility.

---

### US-14 - Pipeline reproducibility and determinism {#us-14---reprodutibilidade-e-determinismo-do-pipeline}

**Context.**  
Without reproducibility, audit and incident investigation have no basis.

:::userstory
**Story.**  
As **DevOps / SRE**, I want pipeline executions to be reproducible and deterministic (as far as possible), so that independent verification and audit are possible.

**Acceptance criteria (BDD).**
- **Given** that a build is executed  
  **When** the same pipeline is re-run on the same commit  
  **Then** the results are equivalent, or the divergences are justified and recorded.  
- **Given** that parameters/configuration exist  
  **When** the pipeline runs  
  **Then** the effective configuration used is recorded as evidence (without secrets).  

**Checklist.**
- [ ] Pipeline definition versioned  
- [ ] Relevant dependencies and versions stabilised/identified  
- [ ] Effective configuration recorded  
- [ ] Divergences documented when unavoidable
:::

**🧾 Artefacts & evidence.**  
Traceable execution (logs + effective config); link to commit; divergence records; artefacts produced.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | “Good-faith” reproducibility with sufficient logging |
| L2 | Yes | Reproducibility as a requirement; periodic validation |
| L3 | Yes | Mandatory reproducibility + reinforced audit and extended retention |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| CI/CD | Re-execution of the same pipeline on the same *commit* | DevOps / SRE | Equivalent result, or justified and recorded divergence |
| CI/CD | Execution with parameters or configuration | DevOps / SRE | Effective configuration recorded on every execution |

---

### US-15 - Formal separation between automatic signal and promotion decision {#us-15---separação-formal-entre-sinal-automático-e-decisão-de-promoção}

**Context.**  
A “green score” is a signal; the decision requires an owner and evidence.

:::userstory
**Story.**  
As an **AppSec Engineer**, I want any recommendation/score/flag to be formally classified as a *signal*, and promotion to require an explicit human decision, so that implicit approval is avoided.

**Acceptance criteria (BDD).**
- **Given** that the pipeline produces signals (scores/recommendations)  
  **When** promotion is considered  
  **Then** the decision is recorded with a human owner and associated evidence.  
- **Given** that someone attempts to promote without a formal decision  
  **When** the pipeline assesses the action  
  **Then** it blocks and requires a named approval record.
- **Given** an L2/L3 application whose pipeline promotes automatically between non-production environments  
  **When** the promotion is executed  
  **Then** it follows deterministic, versioned criteria pre-approved by an identified person, and the record identifies that person, the criterion applied and the evidence assessed.

**Checklist.**
- [ ] “Signal” vs “decision” distinction documented  
- [ ] Promotion requires named approval  
- [ ] Record includes referenced evidence  
- [ ] Automatic blocking of “ownerless” promotions
- [ ] At L2/L3: automatic promotion only to development and, when the gates pass and staging holds no production data, to staging (Policy 25 §4.1); promotion to production always requires a named human decision (Policy 26 §3), which under appetite AP3 is the named approval of the criteria
- [ ] At L2/L3: automatic promotion criteria deterministic, versioned and pre-approved by an identified person; the output of a probabilistic model is not a criterion; when an agent executes the promotion, the autonomy level is declared (CIC-011)
:::

**🧾 Artefacts & evidence.**  
Approval record; associated evidence; blocking logs; published policy.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Named approval for production |
| L2 | Yes | Named approval + segregation of duties rule |
| L3 | Yes | Named approval + reinforced audit + verification of the integrity of the approval control |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Promotion | Promotion considered on the basis of signals (*scores*, recommendations) | AppSec Engineer | Named decision recorded before promotion |
| Promotion | Promotion attempt without a formal decision | AppSec Engineer | Blocking until a named approval is recorded |

---

### US-16 - Mandatory empirical evidence (anti-“reports without execution”) {#us-16---evidência-empírica-obrigatória-anti-relatórios-sem-execução}

**Context.**  
A plausible result only counts as evidence when there is real execution to support it.

:::userstory
**Story.**  
As **GRC / Compliance**, I want any evidence of control in CI/CD to be based on observable execution (logs, *exit codes*, artefacts), so that apparent compliance without real validation is prevented.

**Acceptance criteria (BDD).**
- **Given** that a validation report exists  
  **When** it is used as evidence  
  **Then** it contains a verifiable reference to the execution (job/run id, logs, artefacts).  
- **Given** that there is no observable execution  
  **When** someone attempts to record a result as evidence  
  **Then** it is rejected as “not verifiable”.

**Checklist.**
- [ ] Evidence links to a real execution  
- [ ] Logs and *exit codes* available  
- [ ] Artefacts preserved in accordance with retention  
- [ ] Rejection of non-verifiable evidence
:::

**🧾 Artefacts & evidence.**  
Run IDs; logs; *exit codes*; artefacts; evidence policy.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Minimum evidence per execution |
| L2 | Yes | Mandatory evidence + reinforced retention |
| L3 | Yes | Mandatory evidence + immutable export and audit |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Audit | Use of a validation report as evidence | GRC / Compliance | Verifiable reference to the execution (*run id*, logs, artefacts) in the record |
| Audit | Recording of a result without observable execution | GRC / Compliance | Immediate rejection as «not verifiable» |

---

### US-17 - Context containment and log/output hygiene {#us-17---contenção-de-contexto-e-higiene-de-logsoutputs}

**Context.**  
The pipeline has access to almost everything, and that is why it is where context leakage is most likely.

:::userstory
**Story.**  
As **DevOps / SRE**, I want pipeline logs and outputs to be minimised and sanitised, so that exposure of secrets, sensitive data or intellectual property is prevented.

**Acceptance criteria (BDD).**
- **Given** that the pipeline executes  
  **When** it generates logs  
  **Then** secrets and sensitive identifiers are masked/redacted by default.  
- **Given** that debugging is needed  
  **When** it is temporarily enabled  
  **Then** it requires approval, is time-limited and produces evidence of deactivation.

**Checklist.**
- [ ] Logging policy published  
- [ ] Masking/redaction active by default  
- [ ] Temporary debugging controlled and auditable  
- [ ] Periodic review of logs and configurations
:::

**🧾 Artefacts & evidence.**  
Logging configuration; evidence of masking; records of debug activation/deactivation; review reports.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Basic masking + ad hoc review |
| L2 | Yes | Masking + formal debug control |
| L3 | Yes | Formal control + audit + retention and export as required |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| CI/CD | Log generation by the pipeline | DevOps / SRE | *Masking*/redaction by default, on every execution |
| Operations | Temporary activation of *debug* | DevOps / SRE | Prior approval, time-limited window and evidence of deactivation |

---

### US-18 - Non-repudiation and ownership of promotions (irreversible actions) {#us-18---não-repúdio-e-ownership-de-promoções-ações-irreversíveis}

**Context.**  
A promotion without an identified owner leaves the next incident with nobody to answer for it.

:::userstory
**Story.**  
As **DevOps / SRE**, I want any promotion to production to have an explicit human owner and a decision record, so that non-repudiation and accountability are ensured.

> With declared appetite AP3, the human *owner* of the promotion is whoever approved the criteria under which the pipeline promotes, as in the note on `CIC-011`; the record of each promotion identifies that person. A promotion with no one to whom it can be imputed remains blocked ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).

**Acceptance criteria (BDD).**
- **Given** that a promotion to production is requested  
  **When** it is executed  
  **Then** there is a named approval record and decision context (referenced evidence).  
- **Given** that no owner exists  
  **When** someone attempts to promote  
  **Then** the pipeline blocks the action.

**Checklist.**
- [ ] Promotion requires a human owner  
- [ ] Named record and timestamp  
- [ ] Referenced evidence (runs, artefacts, reports)  
- [ ] Blocking of promotions without a record
:::

**🧾 Artefacts & evidence.**  
Approval record; pipeline logs; associated evidence; audit trail.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Named approval for production |
| L2 | Yes | Named approval + segregation of duties |
| L3 | Yes | Named approval + reinforced audit and extended retention |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Production | Promotion to production executed | DevOps / SRE | Named record and *timestamp* at the moment of promotion |
| Production | Promotion attempt without a human *owner* | DevOps / SRE | Immediate blocking of the action |

---

### US-19 - AI agents as *principals* in the pipeline {#us-19}

**Context.**
US-04 establishes the pattern for secrets in the pipeline: OIDC, short TTL, no *long-lived* credentials. When the pipeline is operated by AI agents (code assistants creating PRs and triggering *workflows* or performing *merges*, in-house agents built on SDKs executing *deploys*), those agents are non-human *principals* with access to sensitive resources. The principle is the same as in US-04, but the *principal* is no longer a traditional CI *runner*, and the audit and *scoping* requirements adjust to that case.

:::userstory
**Story.**
As **DevOps / SRE** and **AppSec**, I want the AI agents that operate the pipeline to receive credentials via ephemeral *workload identity* (OIDC) with per-tool *scopes* and TTL ≤ 1h, and each *tool invocation* to generate a structured *audit event*, so that auditability, revocability and *least privilege* equivalent to classic CI runners are ensured.

**Acceptance criteria (BDD).**
- **Given** that an AI agent is going to operate in the pipeline at level A1+
  **When** it authenticates to invoke a *tool* (e.g. `gh pr create`, `kubectl apply`, `npm publish`)
  **Then** it receives credentials via OIDC with the minimum `scope` declared in the *mandate* ([`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)), TTL ≤ 1h, without reuse of human identity
- **Given** that the agent invokes a destructive *tool* (`destructive`/`external` in the *allowlist*)
  **When** it operates at level A2+
  **Then** it emits an *intent event* ([`REQ-AGN-004`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) before the invocation, and the *tool call* generates a complete *audit event*
- **Given** that the *kill-switch* ([`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) is triggered
  **When** credential revocation occurs
  **Then** the agent's credentials become invalid within seconds and the session is terminated
- **Given** that there is a divergence between the declared `intent` and the actual action
  **When** the divergence is detected
  **Then** the signal lands as an IR incident (Ch. 12) and the *mandate* is reviewed

**Checklist.**
- [ ] Dedicated *workload* identity per agent and per environment (no reuse of human credentials and no cross-env)
- [ ] *Scopes* declared in the *mandate* applied in the infra (not only in the document) — e.g. `gh:pr:write` but not `gh:repo:delete`
- [ ] Credential TTL ≤ 1h; no *long-lived* keys (cross-link with US-04)
- [ ] *Audit event* per *tool invocation* with `timestamp`, `agent_id`, `session_id`, `mandate_ref`, `autonomy_level`, `tool`, `tool_version`, `args` (PII redacted), `intent_event_ref`, `outcome`, `external_effect`
- [ ] Operational *kill-switch*: credential revocation + runtime termination + namespace isolation + on-call alert
- [ ] *Kill-switch* exercised in sandbox/staging at a cadence according to autonomy level (quarterly A3, monthly A4)
- [ ] *Secret scanning* + *diff review* of the *skill files* / *agent files* / *rules* that direct the agent (cross-link Policy 15 §2)

:::

**🧾 Artefacts & evidence.**
- OIDC / *workload identity* configuration (IaC) per agent and environment
- Record of `mandate_ref` in the audit *trail* of each *tool invocation*
- Structured *logs* of *intent events* + *tool invocation audit events*
- *Log* of the *kill-switch* exercise (timestamp + stopwatch + outcome)
- Evidence of *secret scanning* of prompts/skills (cross-link Policy 15)

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | OIDC mandatory; A2/A3 not in production, unless appetite AP2/AP3 is declared with its preparation; A4 not permitted (Policy 38 §8) |
| L2 | Yes | OIDC + full audit + *intent events* at A2+; *kill-switch* exercised quarterly at A3 |
| L3 | Yes | OIDC + full audit + *intent events* at A2+ + *kill-switch* exercised monthly at A4; independent review by the AppSec Engineer |

The story applies to applications with AI agents at autonomy level A1 or above in the pipeline.

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Agent onboarding | Activation of the *mandate* (Policy 38) | DevOps / SRE + AppSec Engineer | Before the first *tool call* |
| Operations | Each *tool invocation* | Agent (with automatic audit) | *Real-time* |
| Periodic review | `review_cadence` of the *mandate* | AppSec Engineer | According to cadence |

> **Reference:** In an agent, the authorisation of an irreversible action follows the autonomy level of the *mandate*, and not levels L1–L3 of [11-US-16](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-16---separação-entre-ação-automática-e-autorização-irreversível): per destructive action at A2, after the fact and within the agreed *scope* at A3, and by the *mandate* at A4 ([levels A0–A4](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia)). The principle of separating automatic action from recorded human authorisation is the same as in 11-US-16, [07-US-18](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-18---não-repúdio-e-ownership-de-promoções-ações-irreversíveis) and [12-US-18](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-18---governação-de-automação-soar-e-kill-switch-de-alertas). The autonomy level governs the agent's actions within the *mandate*; it does not replace the release and production deploy approvals of Policies 26 §4.1 and 25 §4: an agent approves neither the *go* nor the *deploy* to production.

**Useful links.**
- 🔗 [`REQ-AGN-*` catalogue (Ch. 02)](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)
- 🔗 [`ARC-015` — agent as *principal* (Ch. 04)](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015)
- 🔗 [US-04 — Secrets management (inherited pattern)](#us-04---gestão-de-segredos)
- 🔗 [Policy 18 — Secrets Management (agents annex)](/sbd-toe/assets/policies/policy-gestao-segredos)
- 🔗 [Policy 38 — AI Agent Mandates](/sbd-toe/assets/policies/policy-mandates-agentes)

---

### US-20 - Enterprise identity in the SCM and signing of commits/tags {#us-20}

**Context.** Whoever writes to the repository has to be identifiable, authorised and non-repudiable. `CIC-001` requires pipelines as code subject to review and `CIC-002` restricts *triggers* to authorised sources (protected *branches*, signed *tags*, approved *merges*). Without granular write access anchored in enterprise identity (SSO/RBAC) and without cryptographic signing of *commits*/*tags*, the *branch* protection of US-01 protects the flow but does not guarantee who originated it — and *trigger* authorisation by *tag* loses value if the *tag* is not verifiable.  

:::userstory
**Story.**   
As **DevOps / SRE** and **AppSec Engineer**, I want write access to the SCM to be granular per *branch*/project through enterprise identity (SSO/RBAC) and L3 applications to require a verified signature on release *tags* (and, as recommended, on *commits*), so that minimum authorisation and non-repudiation are ensured at the origin of the pipeline.  

**Acceptance criteria (BDD).**  
- **Given** that a collaborator needs to write to a protected *branch*  
  **When** access is granted  
  **Then** it is mediated by SSO/RBAC with minimum scope per *branch*/project, without shared accounts or excessive inherited permissions.  
- **Given** that an application is L3  
  **When** a release *tag* enters the promotion flow  
  **Then** the signature is verified and, on failure, the *trigger* is refused and recorded.  
- **Given** that, on an L3 application, a *trigger* is fired by a *tag*  
  **When** the *tag* is not signed by an authorised identity  
  **Then** the execution is blocked as an untrusted source.  

**Checklist.**  
- [ ] Granular write access per *branch*/project via SSO/RBAC  
- [ ] No shared accounts or *long-lived* personal *tokens* for writing  
- [ ] At L3: signature of release *tags* verified; signing of *commits* recommended  
- [ ] At L3: signature failure refuses the *trigger* and generates a record  

:::

**🧾 Artefacts & evidence.** SCM RBAC matrix; SSO configuration; *branch protection* policy; signature verification records; logs of refused *triggers*.  

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Enterprise identity in the SCM; basic RBAC per project |
| L2 | Yes | Granular RBAC per *branch*; *tag* signing recommended |
| L3 | Yes | Granular RBAC + signing of release *tags* mandatory and verified in the pipeline; *commit* signing recommended ([Secure Source Code Management](/sbd-toe/sbd-manual/cicd-seguro/addon/gestao-codigo-fonte)) |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Onboarding/offboarding | Granting or revocation of SCM access | DevOps / SRE + AppSec Engineer | On access change |
| Promotion | Each *trigger* by *commit*/*tag* | Pipeline (automatic verification) | *Real-time* |
| Periodic review | Periodic access audit | GRC / Compliance | Half-yearly |

**Useful links.**  
- 🔗 [`CIC-001`/`CIC-002` catalogue (Ch. 07)](/sbd-toe/sbd-manual/cicd-seguro/addon/catalogo-requisitos-cicd)  
- 🔗 [Secure Pipeline Design](/sbd-toe/sbd-manual/cicd-seguro/addon/design-seguro-pipelines)  
- 🔗 [US-01 — Secure source code management](#us-01---gestão-segura-de-código-fonte)

---

### US-21 - CI/CD separation, build/test/deploy and versioned templates {#us-21}

**Context.** Each pipeline phase has its own privileges, and crossing them opens the way to escalation. `CIC-008` requires distinct *jobs* for *build*, *test* and *deploy*, without cross-permissions and with credential scope per *stage*. The checklist adds the functional separation between CI and CD and the reuse of versioned pipeline templates. US-02 ensures the pipeline as versioned code, but does not impose the privilege boundary between phases — a *test* *job* with *deploy* credentials cancels the separation in practice.  

:::userstory
**Story.**   
As **DevOps / SRE**, I want pipelines with CI and CD separated by function, *build*/*test*/*deploy* phases in distinct *jobs* without cross-permissions, and reusable versioned *templates*, so that the *blast radius* of each phase is limited and the effective configuration is auditable.  

**Acceptance criteria (BDD).**  
- **Given** that a *build* or *test* *job* is executed  
  **When** it requires credentials  
  **Then** it receives only the scope of its phase, without access to *deploy*/production credentials.  
- **Given** that the pipeline reuses common logic  
  **When** that logic is changed  
  **Then** it lives in a versioned *template* under PR, and the effective configuration of the execution is recorded as evidence.  
- **Given** that there is a promotion phase (CD)  
  **When** it is triggered  
  **Then** it is separated from the integration flow (CI) by function and identity, without inherited permissions between the two.  

**Checklist.**  
- [ ] CI and CD separated by function and identity  
- [ ] Distinct *jobs* for *build*, *test* and *deploy*  
- [ ] Credential scope per *stage* documented and *enforced*  
- [ ] Reusable pipeline *templates* versioned under PR  

:::

**🧾 Artefacts & evidence.** Pipeline definition with separate *stages*; versioned *templates*; credential matrix per *stage*; record of the effective configuration; execution logs per phase.  

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Recommended | Logically distinct phases; versioned *templates* (`CIC-008` mandatory from L2) |
| L2 | Yes | Separate CI/CD + credential scope per *stage* |
| L3 | Yes | Reinforced separation with dedicated identities per *stage* and verified absence of cross-permissions |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Creation/refactoring | Change to the pipeline structure | DevOps / SRE | In the PR |
| Change-driven review | Change to *templates* or *stage* credentials | AppSec Engineer + DevOps / SRE | In the PR |
| Audit | Periodic review of permissions per *stage* | GRC / Compliance | Half-yearly |

**Useful links.**  
- 🔗 [`CIC-008` catalogue (Ch. 07)](/sbd-toe/sbd-manual/cicd-seguro/addon/catalogo-requisitos-cicd)  
- 🔗 [Secure Pipeline Design](/sbd-toe/sbd-manual/cicd-seguro/addon/design-seguro-pipelines)  
- 🔗 [US-02 — Secure pipeline design](#us-02---design-seguro-dos-pipelines-versionamento-determinismo-e-revisão)

---

### US-22 - Protection against privilege escalation in runners {#us-22}

**Context.** A *job* with access to the Docker socket has effective control of the *host*. `CIC-010` (L3) requires strong *runner* isolation — ephemeral *containers* or disposable VMs — without access to the Docker socket by non-privileged *jobs*, without privilege-escalation capabilities and with logs of blocked attempts. US-05 (*runner* isolation) covers ephemerality and segmentation, but does not make explicit the prohibition of *privesc* or the evidence of blocking, which the checklist treats as a control in its own right.  

:::userstory
**Story.**   
As **DevOps / SRE**, I want *runners* not to expose the Docker socket to non-privileged *jobs* nor to allow privilege escalation, with blocked attempts recorded, so that compromise of the *host* from a pipeline *job* is prevented.  

**Acceptance criteria (BDD).**  
- **Given** that a non-privileged *job* is executed on a *runner* of an L3 application  
  **When** it attempts to access the Docker socket or privileged capabilities  
  **Then** access is denied and the attempt is recorded.  
- **Given** that an application is L3  
  **When** the *runner* is provisioned  
  **Then** it runs in strong isolation (ephemeral *container* or disposable VM) without *privesc* capabilities.  
- **Given** that an escalation attempt occurs  
  **When** it is detected  
  **Then** it generates auditable evidence and an alert for response.  

**Checklist.**  
- [ ] No access to the Docker socket by non-privileged *jobs* (L3; recommended at L2)  
- [ ] No privilege-escalation capabilities on the *runners*  
- [ ] Strong isolation (ephemeral/disposable) at L3  
- [ ] Logs of blocked attempts available  

:::

**🧾 Artefacts & evidence.** *Runner* configuration (no exposed socket); capability/`securityContext` policies; logs of blocked attempts; evidence of ephemerality.  

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Recommended | Base *hardening*; no unnecessary privileges |
| L2 | Yes | Segregated *runners* (`CIC-006`); socket not exposed to non-privileged *jobs* recommended |
| L3 | Yes | Strong isolation (ephemeral/disposable) + prohibition of *privesc* + verified blocking logs (`CIC-010`) |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Provisioning | Creation/change of *runners* | DevOps / SRE | In the infra PR |
| Operations | Privileged access attempt | *Runner* (automatic detection) | *Real-time* |
| Periodic review | *Runner* configuration audit | AppSec Engineer | Half-yearly |

**Useful links.**  
- 🔗 [`CIC-006`/`CIC-010` catalogue (Ch. 07)](/sbd-toe/sbd-manual/cicd-seguro/addon/catalogo-requisitos-cicd)  
- 🔗 [Runner Isolation and Protection](/sbd-toe/sbd-manual/cicd-seguro/addon/isolamento-runners)  
- 🔗 [US-05 — Runner isolation](#us-05---isolamento-de-runners)

---

### US-23 - Artefact custody, exception visibility and external integrations {#us-23}

**Context.** The stored artefacts, the channels they travel through and the systems connected to the pipeline are part of the attack surface. Three prescriptions converge at the pipeline boundary: `CIC-007` requires secure storage and transport of artefacts with verifiable provenance and tamper detection; the checklist requires exceptions to controls to be flagged visibly in the pipeline (not only recorded — US-10); and `intro` treats any external system (scanners, *registries*, services) as a supply chain dependency and a potential exfiltration channel. US-06 covers signing/provenance, but not secure custody nor minimised external integration.  

:::userstory
**Story.**   
As **DevOps / SRE** and **AppSec Engineer**, I want artefacts stored and transported securely with tamper detection, exceptions flagged visibly in the pipeline, and external integrations treated as supply chain dependencies with minimised context, so that integrity is preserved along the delivery chain and silent exfiltration is prevented.  

**Acceptance criteria (BDD).**  
- **Given** that a signed artefact is stored or transported  
  **When** it is consumed downstream  
  **Then** integrity is verified and tampering is detected before promotion.  
- **Given** that a *gate* is subject to an exception (bypass)  
  **When** the pipeline executes  
  **Then** the exception is visibly flagged in the execution, in addition to being formally recorded.  
- **Given** that the pipeline integrates an external service  
  **When** it is configured  
  **Then** it is treated as a dependency (provenance/trust assessed) and receives only the minimum context necessary.  

**Checklist.**  
- [ ] Secure artefact storage/transport with tamper detection  
- [ ] Integrity/provenance verification before promotion  
- [ ] Exceptions to *gates* visibly flagged in the pipeline execution  
- [ ] External integrations treated as dependencies with minimum context  

:::

**🧾 Artefacts & evidence.** *Artifact store* configuration (access/transport control); integrity verification records; exception flagging in the execution logs/UI; inventory of external integrations and their respective context scope.  

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Controlled storage; exception recorded |
| L2 | Yes | Secure transport + tamper detection + exception flagged at execution |
| L3 | Yes | Reinforced custody + mandatory downstream verification + audited external integrations and minimised context |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Build/Promotion | Production and consumption of artefacts | DevOps / SRE | On every promotion |
| Operations | Recording/application of an exception to a *gate* | AppSec Engineer + GRC / Compliance | On the exception request |
| Integration | Addition/change of an external service | DevOps / SRE + AppSec Engineer | In the integration PR |

**Useful links.**  
- 🔗 [`CIC-007` catalogue (Ch. 07)](/sbd-toe/sbd-manual/cicd-seguro/addon/catalogo-requisitos-cicd)  
- 🔗 [Artefact Integrity and Provenance](/sbd-toe/sbd-manual/cicd-seguro/addon/integridade-proveniencia)  
- 🔗 [Exceptions and Visibility in CI/CD](/sbd-toe/sbd-manual/cicd-seguro/addon/controle-excecoes-visibilidade)  
- 🔗 [US-06 — Signature and provenance](#us-06---assinatura-e-proveniência)  
- 🔗 [US-10 — Exception management (controlled bypass)](#us-10---gestão-de-exceções-bypass-controlado)

---

### US-24 - Agent that changes the pipeline or its own *guardrails* {#us-24}

**Context.** An agent with permission to change the pipeline can change the gates that verify it and, by that route, give itself more autonomy. The pipeline, the gate configuration, the policy-as-code rules, the agent and *skills* files, `tools_allowlist` and the mandates are the criteria and the *guardrails* under which agents work. `CIC-001` calls for the pipeline as code; [Policy 15 §2](/sbd-toe/assets/policies/policy-revisao-codigo#2-âmbito-e-obrigatoriedade) calls for review of changes to the pipeline, to the agent files and to `tools_allowlist`. These changes are a sensitive class of the appetite: they always stay under human review, at any degree, and an agent never approves changes to its own criteria, gates, pipeline, mandate or *guardrails* ([invariant 7](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-invariantes)). An agent may propose these changes, but does not apply them on its own.

:::userstory
**Story.**
As **DevOps / SRE**, with the **AppSec Engineer**, I want any change by an agent to the pipeline, the gates, the policy rules, the agent files, the `tools_allowlist` or the mandates to go through independent human review and never be applied by the agent itself, so that no agent can widen its own autonomy.

**Acceptance criteria (BDD).**
- **Given** a PR from an agent that changes the pipeline definition, the configuration of a gate, a policy as code rule, an agent or *skills* file, the `tools_allowlist` or a mandate
  **When** it is submitted
  **Then** it requires human review by a designated owner of those paths, distinct from the agent and its *owner*, whatever the declared appetite
- **Given** an agent's identity
  **When** it tries to write directly to those paths, or to change the gate configuration outside the repository
  **Then** it has no permission, and the attempt is recorded
- **Given** a change to the gates or the rules applied without that review
  **When** it is detected (comparison of the configuration in force with the versioned one)
  **Then** it is treated as an agent incident (Policy 16 §11.4) and the application returns to AP1 appetite until the configuration is restored

**Checklist.**
- [ ] Paths of the pipeline, the gates, the rules, the agent files, the `tools_allowlist` and the mandates with designated owners (for example, *code owners*)
- [ ] The agents' identity does not write to those paths or to the gate configuration
- [ ] Human review independent of the agent and its *owner*
- [ ] Gate configuration in force compared with the versioned one; drift treated as an incident
- [ ] Changes to the mandate approved as Policy 38 requires

:::

**Artefacts & evidence.** Owners file for the protected paths; permissions of the agents' identity; PRs with the designated owner's review; record of the gate configuration comparison; agent incident log.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | When an agent can change these paths: human review and an agent identity without direct write permission |
| L2 | Yes | Same as L1 + designated owners per path + periodic comparison of the gate configuration |
| L3 | Yes | Same as L2 + review with AppSec + continuous comparison in the pipeline |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Build | Agent proposes a change to the pipeline, the gates or the *guardrails* | DevOps / SRE + AppSec Engineer | Before the *merge* |
| Operations | Drift between the gate configuration in force and the versioned one | DevOps / SRE | Handling as an incident |

**Useful links.**
- 🔗 [`CIC-001` catalogue (Ch. 07)](/sbd-toe/sbd-manual/cicd-seguro/addon/catalogo-requisitos-cicd)
- 🔗 [US-19 — AI agents as *principals* in the pipeline](#us-19)
- 🔗 [Policy 38 — AI Agent Mandates](/sbd-toe/assets/policies/policy-mandates-agentes)

---

## 📦 Expected Artefacts {#-artefactos-esperados}

Each practice leaves technical artefacts, which are the proof of compliance:

| Artefact / Evidence                              | Owner                         | Notes |
|---------------------------------------------------|------------------------------|------------|
| `ci-pipeline.yml`                                 | Developer                   | Versioned via PR (US-01, US-02) |
| Record of effective configuration (without secrets)     | DevOps / SRE                 | Supports reproducibility (US-02, US-14) |
| Published gate/threshold rules              | AppSec Engineer             | Signal/decision separation (US-07, US-15) |
| Logs + *exit codes* + execution artefacts       | DevOps / SRE                 | Empirical evidence (US-03, US-16) |
| Signatures + provenance                         | DevOps / SRE                 | Verification before promotion (US-06) |
| Validator reports (SAST, secrets, etc.)    | Developer / AppSec Engineer| Always linked to real execution (US-03, US-16) |
| SBOM per build                                     | AppSec Engineer             | Attached to the artefact (US-08) |
| Exception register (TTL, compensations, approvals) | GRC / Compliance             | Bypass governance (US-10) |
| Correlated commit→pipeline→release logs        | DevOps / SRE                 | Auditable traceability (US-09) |
| Log hygiene policy and evidence            | DevOps / SRE                 | Context minimisation (US-17) |
| Named promotion/deploy records               | DevOps / SRE                 | Non-repudiation (US-18) |
| Metrics and events dashboard                     | Executive Management / CISO      | Organisational visibility (US-12) |

---

## ⚖️ L1–L3 proportionality matrix {#️-matriz-de-proporcionalidade-l1l3}

The matrix adjusts effort to the risk of each application. At every level, human decision, empirical evidence and traceability are maintained.

| Category           | L1 (low)                        | L2 (medium)                                 | L3 (critical) |
|--------------------|-----------------------------------|--------------------------------------------|--------------|
| Branches/PR         | 1 reviewer + build check          | Reviewer + security validation           | ≥2 reviewers + code owners; AppSec for sensitive classes and for changes to the pipeline (Policy 15 §2) |
| Determinism        | Sufficient logging                 | Reproducibility as a requirement            | Reproducibility + reinforced audit |
| Signal vs decision    | Named approval for production    | Named approval + segregation of duties    | Named approval + reinforced control + audit |
| Empirical evidence  | Basic logs + key artefacts    | Logs + *exit codes* + reinforced retention    | Full evidence + immutable export (when required) |
| Scanners            | SAST + SCA + secrets + SBOM (+ images, if any) | + IaC                                        | + extended coverage; Medium+ blocking (Policy 17 §4.1) |
| Secrets            | Masking + secure storage; OIDC/workload identity recommended | OIDC/workload identity mandatory where the platform supports it (otherwise, short-lived secret with rotation) + controlled TTL | OIDC/workload identity mandatory + short TTL + frequent rotation |
| Runners             | Shared with hardening          | Segregated per project                       | Ephemeral + network segmentation + automatic destruction |
| Artefacts          | Hash verified before promotion + rejection on failure; signing recommended | Signing + mandatory verification        | Automatic blocking on failure + reinforced provenance |
| Exceptions            | Simple record, by the approval authority of Policy 05 §6 | Approval authority and TTL of Policy 05 (§6–§7)           | Approval authority and TTL of Policy 05 (§6–§7) + frequent review + audit |
| Traceability     | Logs 30 days                       | Logs 90 days + commit-build correlation        | ≥1 year + immutable export + dashboards |
| DAST                | Periodic manual                   | In pre-release staging + High/Critical blocking | Continuous + automatic blocking |
| Metrics            | Manual reports                 | Daily dashboard                              | Near real time + alerts |
| Agents as *principals* (US-19) | OIDC; A2/A3 in production only with appetite AP2/AP3 declared and prepared; A4 not permitted | + full audit and *intent events* at A2+; *kill-switch* exercised at A3 | + *kill-switch* exercised at A4; independent review by the AppSec Engineer |
| Identity and signing in the SCM (US-20) | Enterprise identity; basic RBAC | RBAC per *branch*; *tag* signing recommended | Signature of release *tags* verified in the pipeline; signed *commits* recommended |
| Separation of phases (US-21) | Distinct phases; versioned *templates* | Separate CI/CD; credentials per *stage* | Dedicated identities per *stage* |
| Privileges in runners (US-22) | Base *hardening* | Segregated *runners*; socket not exposed recommended | Strong isolation; prohibition of *privesc* and of the Docker socket |
| Custody of artefacts and integrations (US-23) | Controlled storage; exception recorded | Secure transport; tamper detection; exception flagged | Reinforced custody; downstream verification; audited integrations |
| Agent and *guardrails* (US-24) | Human review; agent without direct write access | + owners per path; periodic comparison of the gates | + AppSec; continuous comparison |

---

## 📌 Final recommendations {#-recomendações-finais}

- The pipeline must be versioned and reviewed as code, with enough determinism for audit.
- Gates must be binary and governable, and automatic signals do not replace decisions.
- Evidence must be empirical: logs, *exit codes* and artefacts, as well as reports.
- Secrets must be protected and context minimised, because the pipeline is a privileged point of exfiltration.
- Irreversible actions must have an assigned owner; a promotion without an owner is a structural risk.
- Exceptions must be controlled with a TTL and compensating measures; a bypass is only acceptable when it is governed.
