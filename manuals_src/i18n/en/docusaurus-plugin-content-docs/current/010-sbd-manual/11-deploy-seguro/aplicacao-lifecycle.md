---
id: aplicacao-lifecycle
title: How to Do It
description: Practical integration of secure release and deployment practices into the software lifecycle
tags: [tipo:aplicacao, ciclo-vida, deploy, release, rollback, gates, producao]
genia: us-format-normalization
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/aplicacao-lifecycle.md
  source_sha256: e63f7fd07f87b61aeac3de95d474c128e5c940971726c4603c2f1f57ae40c6b0
  source_commit: 49cc00e9ef1910f2a097a789898bb96ec7b30f99
  target_sha256: e38a6c0a54f7a8985af049dba60003e38d5a86846cf8a5e0a77d213eee98903c
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, avaliacao, chapter_role, como_fazer, cycle_iteration, eu_startups, lifecycle_phase, papel_suporte, practitioner_manual, provenance, risk_level, role_tech_lead, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: de953de3f116ceaed257ba325bbedf0d23dc02104d00098d5321c3529ffacf63
  translated_at: 2026-12-08T12:47:37Z
  stamped_at: 2026-12-08T12:47:37Z
  reviewed_by: null
---

# Applying Secure Deployment Throughout the Lifecycle

## 🧭 When to apply {#-quando-aplicar}

A secure *deployment* results from several stages, from building the artefact to the post-*release* audit, and each phase has specific risks that require their own controls and clear evidence.

The following table shows where each practice must be applied and how to prove its execution:

| SDLC Phase / Event | Action | Evidence |
|--------------------|------|-----------|
| Build | Ensure a signed and versioned artefact | Signature + SBOM |
| Pre-release | Validation in *staging* + *gates* | Validation reports |
| Deploy | Pipeline execution with *rollback* prepared | Deployment logs |
| Post-release | Health and integrity monitoring | Metrics + alerts |
| Audit | *End-to-end* traceability review | Audit reports |

---

## 👥 Who carries out each action {#-quem-executa-cada-ação}

Responsibility for a secure *deployment* is shared, and each role contributes a part of the integrity assurance, as the following table shows:

| Role | Responsibility |
|-------|------------------|
| **Developer** | Produce artefacts ready to *deploy* |
| **QA** | Validate *staging*, acceptance criteria |
| **AppSec Engineer** | Approve *gates* and manage exceptions |
| **DevOps / SRE** | Run pipelines, *rollback* and monitoring |
| **Tech Lead** | Approve the release *go* and the production *deployment*, together with the other approvers for the level (US-03) |
| **Product Owner** | Define the release acceptance criteria; residual risk is accepted by the approval authority of Policy 03 §7 |

---

## 📖 Reusable User Stories {#-user-stories-reutilizáveis}

The following stories describe typical risk scenarios in *deployment* and how they must be handled consistently.  
By formalising them in the *backlog*, the organisation is able to align roles, practices and evidence in an auditable way.

---

### US-01 - Deployment of signed artefacts only {#us-01---deploy-apenas-de-artefactos-assinados}

**Context.** The integrity of the *deployment* depends on the provenance of the artefact: a *deployment* of untrusted artefacts compromises the whole system, however rigorous the previous stages have been.

:::userstory
**Story.**  
As a **DevOps / SRE**, I want **to *deploy* only signed and versioned artefacts**, so that **integrity and traceability are assured**.

**Acceptance criteria (BDD).**  
- **Given** a *deployment* pipeline  
  **When** an artefact is not signed (from L2 onwards) or, at L1, does not have a verified *hash*  
  **Then** the *deployment* is blocked

**Checklist.**  
- [ ] Signature validated (e.g. cosign / in-toto), mandatory from L2 onwards (Policy 25 §3); at L1, *hash* verified and signature recommended  
- [ ] SBOM attached to the artefact  
- [ ] Provenance verified  
:::

**Artefacts & evidence.** Signed artefact + SBOM.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | *Hash* verified (signature recommended) + automatic rejection |
| L2 | Yes | Signature + automatic rejection |
| L3 | Yes | Signature + automatic rejection |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Build/Release | Artefact production | DevOps / SRE | Every release |

**Useful links.** [Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro) ; [Secure Deployment](/sbd-toe/sbd-manual/deploy-seguro/intro)

> **Common pattern:** signing and provenance verification occur in multiple contexts (CI/CD, IaC, *container* images, *deployment*).  
> This US focuses on the validation context at *deployment* time, where artefacts are verified before being promoted; see also the equivalent US in chapters 07, 08 and 09 (same principle: *sign → validate → use*).

---

### US-02 - Validation in *staging* before promotion {#us-02---validação-em-staging-antes-da-promoção}

**Context.** Promoting directly to production, without validation in *staging*, increases the risk of incidents, because production becomes the testing environment.

:::userstory
**Story.**  
As **QA**, I want **to validate *releases* in *staging* with a segregated environment, controlled data and functional + security tests**, so that **the *readiness* of the release is ensured without exposing real data**.

**Acceptance criteria (BDD).**  
- **Given** a *staging* environment equivalent to production (same versions and configuration)  
  **When** the validations are run (functional + DAST + SBOM verification)  
  **Then** only *releases* validated by QA and AppSec proceed to the promotion approval of US-03

- **Given** that *staging* is used to validate *releases*  
  **When** the environment and the data are prepared  
  **Then** only fictitious/masked data are used (never real data)

- **Given** that the *staging* environment contains test data and credentials  
  **When** access is granted  
  **Then** access is segregated (MFA + RBAC) and auditable

**Checklist.**  
- [ ] *Staging* environment with infrastructure equivalent to production  
- [ ] Test data (no real data; masked/fictitious)  
- [ ] Functional and regression tests executed  
- [ ] Authenticated DAST completed  
- [ ] SBOM validated (no malicious / non-compliant dependencies)  
- [ ] Segregated access (MFA, role-based permissions)  
- [ ] Validation report attached to the *release*  
- [ ] Formal validation recorded (QA + AppSec); promotion to production is approved as per US-03
:::

**Artefacts & evidence.** *Staging* reports.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | No | Optional; `DPL-007` applies from L2 onwards |
| L2 | Yes | Validation in *staging* before promotion (`DPL-007`) |
| L3 | Yes | Validation in *staging* before promotion (`DPL-007`) |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Pre-release | Preparation for production | QA/Testing | Every release |

**Useful links.** [Security Testing](/sbd-toe/sbd-manual/testes-seguranca/intro)

---

### US-03 - Approval *gates* in *deployment* {#us-03---gates-de-aprovação-no-deploy}

**Context.** *Releases* without *gates* can promote insecure code.

:::userstory
**Story.**  
As an **AppSec Engineer**, I want **to define automatic *gates* and *thresholds* in *deployment***, so that **insecure *releases* are blocked**.

**Acceptance criteria (BDD).**  
- **Given** a candidate *release*  
  **When** there are unresolved critical *findings*  
  **Then** the *deployment* is blocked until a formal decision: a fix, or an exception approved under Policy 05. At L3 there is no exception for Critical.

- **Given** a *release* that has passed the *gates*  
  **When** promotion to production is requested  
  **Then** promotion only occurs after explicit human approval, recorded with identity, *timestamp* and digest: the release *go* by the approvers of Policy 26 §4.1 and the *deployment* by those of Policy 25 §4, at all levels; with appetite AP3 declared, the human approval is that of the criteria under which the pipeline promotes ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras))

**Checklist.**  
- [ ] Automatic *gates* configured  
- [ ] *Thresholds* documented  
- [ ] Exceptions recorded and approved
- [ ] Human approval of the *go* and of the *deployment* recorded before promotion, from L1 (DPL-001); under appetite AP3, approval of the criteria and a record of each promotion with the criterion applied
:::

**Artefacts & evidence.** Pipeline configuration + exception register.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Blocking by the thresholds of the *gates* it aggregates (High/Critical in SAST, SCA and IaC; Critical in images). Approval before promotion: Tech Lead (*go* and *deployment*) |
| L2 | Yes | Blocking on High/Critical. *Go*: Tech Lead + AppSec Engineer; *deployment*: Tech Lead + DevOps / SRE |
| L3 | Yes | Blocking on Medium+. *Go*: Tech Lead + AppSec Engineer + CISO (or Security Officer by delegation from the CISO), in three-role approval (Policy 26 §4.1); *deployment*: Tech Lead + DevOps / SRE + AppSec Engineer |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Release | Request for promotion to production | Tech Lead + approvers for the level (Policies 26 §4.1 and 25 §4) | Before the *deployment* |

**Useful links.** [Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro) ; [Security Testing](/sbd-toe/sbd-manual/testes-seguranca/intro) ; [Exceptions in Deployment](/sbd-toe/sbd-manual/deploy-seguro/addon/excecoes-deploy)

---

### US-04 - Fast and tested *rollback* {#us-04---rollback-rápido-e-testado}

**Context.** Without safe *rollback*, failures in production amplify the impact, and recovery time comes to depend on fixes made under pressure.

:::userstory
**Story.**  
As a **DevOps / SRE**, I want **to have fast and periodically tested *rollback***, so that **problematic *releases* can be reverted**.

**Acceptance criteria (BDD).**  
- **Given** an incident in production  
  **When** the *rollback* is triggered  
  **Then** the previous version is restored in a controlled way and with recorded evidence

**Checklist.**  
- [ ] At L2/L3: automated *rollback* configured; at L1, documented manual *rollback*  
- [ ] *Rollback* tests annually at L1 and quarterly at L2/L3 (Policy 27 §7)  
- [ ] Date of the last *rollback* test recorded, with the measured *rollback* time; compared with the RTO of Policy 27 §6 (at L1, with the maximum time defined by the team)  
- [ ] Documented evidence
:::

**Artefacts & evidence.** *Rollback* logs + reports.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Documented manual + tested annually |
| L2 | Yes | Automated + tested quarterly |
| L3 | Yes | Automated + tested quarterly |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Production | Incident or failure | DevOps / SRE | Rollback RTO in line with Policy 27 §6 (≤ 30 min at L2, ≤ 15 min at L3; at L1, maximum time defined by the team and verified in the annual test) |

**Useful links.** [Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-05 - *End-to-end* traceability {#us-05---rastreabilidade-end-to-end}

**Context.** Without traceability from the *commit* to the *deployment*, it is not possible to audit incidents rigorously or to demonstrate governance.

:::userstory
**Story.**  
As a **Product Owner**, I want **to ensure traceability across *commit* → build → release → deploy**, so that **risk decisions can be audited and justified**.

**Acceptance criteria (BDD).**  
- **Given** a post-release incident  
  **When** the history is audited  
  **Then** it is possible to trace the origin back to the initial *commit* and the artefacts produced

**Checklist.**  
- [ ] Logs preserved and correlatable (build/release/deploy)  
- [ ] Reports attached to the *release*  
- [ ] Audit completed and recorded
:::

**Artefacts & evidence.** Traceability record, CI/CD logs.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Complete (who approved, artefact + *commit* SHA, when, environment, *gates*) |
| L2 | Yes | Complete |
| L3 | Yes | Complete + continuous audit |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Audit | Incident or periodic review | Executive Management + AppSec | Annual |

**Useful links.** [Security Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro) ; [Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro)

---

### US-06 - Post-deployment monitoring {#us-06---monitorização-pós-deploy}

**Context.** A *deployment* is only considered complete when the version is stable and visible in production. Without monitoring, an insecure *deployment* can give rise to undetected failures.

:::userstory
**Story.**  
As a **DevOps / SRE**, I want **to activate post-deployment monitoring**, so that **anomalies and regressions are detected in real time**.

**Acceptance criteria (BDD).**  
- **Given** a new version in production  
  **When** a relevant anomaly occurs (errors, latency, integrity)  
  **Then** automatic alerts are generated and routed for response

- **Given** that, at L2/L3, a new version is in the post-deployment observation window (30 min at L2; 60 min at L3, or until the first complete *rollout* cycle in a progressive deployment; Policy 28 §3)  
  **When** an anomaly occurs in that window  
  **Then** automatic *rollback* is initiated, or an urgent alert is raised to the on-call with the response SLA of Policy 28 §5 (Critical ≤ 5 min, High ≤ 15 min, Medium ≤ 60 min)

**Checklist.**  
- [ ] *Dashboards* updated  
- [ ] Alerts configured  
- [ ] Response process defined
- [ ] At L2/L3: post-deployment observation window defined per level (Policy 28 §3)  
- [ ] At L2/L3: an anomaly in the observation window triggers automatic *rollback* or an urgent alert with a response SLA per severity (Policy 28 §5 and §6)
:::

**Artefacts & evidence.** Logs + health metrics.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Recommended | Basic (`DPL-008` applies from L2 onwards) |
| L2 | Yes | Critical + automatic *rollback* within the observation window (Policy 27 §5.1, Policy 28 §6) |
| L3 | Yes | Complete + automatic response |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Post-release | Entry into production | DevOps / SRE | Active monitoring ≤ 15 min after entry into production (the Manual's choice) |

**Useful links.** [Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-07 - Execution control with *feature flags* {#us-07---controlo-de-execução-com-feature-flags}

**Context.** Enabling or disabling functionality in production without a new *deployment* makes it possible to mitigate risks and respond quickly to incidents. Without this dynamic control, every problem requires a new *deployment* or *rollback*, which amplifies the impact.

:::userstory
**Story.**  
As **DevOps/AppSec**, I want **to implement *feature flags* with metadata, *owner* and expiry**, so that **functionality can be enabled/disabled dynamically without a new *deployment* and with full traceability**.

**Acceptance criteria (BDD).**  
- **Given** that a new piece of functionality is delivered  
  **When** the *flag* is active  
  **Then** the functionality is controlled by scope rules (environment, group, geo) and recorded for audit

- **Given** that a *flag* is changed  
  **When** the change is applied  
  **Then** who changed it, when and why is recorded

- **Given** that a *flag* has a defined expiry  
  **When** the expiry is reached  
  **Then** the *flag* is automatically disabled and reported

**Checklist.**  
- [ ] *Flags* with metadata (owner, expiry, justification)  
- [ ] *Flags* versioned as code (YAML/JSON)  
- [ ] PR validation with approval for critical *flags*  
- [ ] Enable/disable logs in the audit system  
- [ ] *Kill switch* configured for sensitive functionality  
- [ ] *Fallback* tests for every critical *toggle*
:::

**Artefacts & evidence.** *Flag* configuration (versioned), audit logs, report of expired *flags*.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | No | Optional |
| L2 | Recommended | *Feature flags* for execution control |
| L3 | Recommended | One of the forms of containment that `DPL-009` admits, along with *canary* and *blue-green* |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Deploy/Production | Functionality activation | DevOps + AppSec | Immediate |

**Useful links.** [Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-08 - Secure secrets management in *deployment* {#us-08---gestão-segura-de-segredos-no-deploy}

**Context.** Secrets embedded in images or artefacts create an exposure that is hard to revoke and increase *supply chain* risk: the impact of a leak is greater and rotation becomes more complicated.

:::userstory
**Story.**  
As **DevOps/AppSec**, I want **to ensure that secrets are never embedded in *deployment* artefacts**, so that **exposure is reduced and dynamic rotation is possible without a new *deployment***.

**Acceptance criteria (BDD).**  
- **Given** a *deployment* pipeline  
  **When** the artefact is built  
  **Then** *secret scanning* blocks embedded credentials

- **Given** that a credential is required at execution time  
  **When** the application is started  
  **Then** the credential is injected only at *runtime* via a secrets vault and with audit

- **Given** that the platform supports short-lived identities  
  **When** the application or the pipeline authenticates to obtain secrets  
  **Then** OIDC / *workload identity* is used (no long-lived keys), mandatory at L3 and at L2 where the platform supports it (`DPL-006`)

**Checklist.**  
- [ ] *Secret scanning* active in CI (e.g. trivy, gitleaks, truffleHog)  
- [ ] Pipeline fails if credentials are detected  
- [ ] Secrets injected via a secure mechanism (*secrets manager*, volumes, restricted env)  
- [ ] OIDC / *workload identity* configured (no persistent keys): mandatory at L3, and at L2 where the platform supports it; recommended at L1 (`DPL-006`)
- [ ] Secret rotation documented (TTL, expiry policy)  
- [ ] Centralised audit of access to secrets
:::

**Artefacts & evidence.** *Secret scanning* logs, secret injection configuration, access audit report.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Blocking *secret scanning*, no embedded secrets; OIDC/*workload identity* recommended (`DPL-006`) |
| L2 | Yes | L1 + OIDC/*workload identity* where the platform supports it; otherwise, short-lived secrets with rotation (`DPL-006`) |
| L3 | Yes | L1 + OIDC/*workload identity* (`DPL-006`) + automatic rotation |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Build/Deploy | Artefact build | DevOps + AppSec | Every build |

**Useful links.** [Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro)

---

### US-09 - Semantic versioning and technical *changelog* {#us-09---versionamento-semântico-e-changelog-técnico}

**Context.** Clear communication of the changes in each *release* supports risk acceptance decisions and post-incident audits. Without a structured *changelog*, there is no reliable way to communicate compatibility risks or fixed vulnerabilities.

:::userstory
**Story.**  
As **Developer/Executive Management**, I want **to maintain semantic versioning with a technical and security *changelog***, so that **the changes, risks and compatibility of each *release* are clearly communicated**.

**Acceptance criteria (BDD).**  
- **Given** a new *release*  
  **When** a version *tag* is created  
  **Then** the version follows semantic versioning (MAJOR.MINOR.PATCH) and references the exact *commit*

- **Given** the publication of the *release*  
  **When** the *changelog* is updated  
  **Then** technical changes (breaking changes, dependencies, fixed CVEs) and security notes are recorded

**Checklist.**  
- [ ] Semantic versioning applied (vX.Y.Z)  
- [ ] `CHANGELOG.md` updated per *release*  
- [ ] Security section with CVEs/mitigations and severity  
- [ ] *Owner* of the *release* defined and recorded  
- [ ] *Commit* hash and date associated with the version  
- [ ] Compatibility / breaking changes document where applicable
:::

**Artefacts & evidence.** Versioned `CHANGELOG.md`, Git *tags* with metadata, breaking changes report (where applicable).

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Basic |
| L2 | Yes | Complete + security notes |
| L3 | Yes | Complete + security notes + compatibility |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Release | *Release* creation | Developer + Executive Management | Every version |

**Useful links.** [Security Requirements](/sbd-toe/sbd-manual/requisitos-seguranca/intro)

---

### US-10 - Progressive *deployment* with *canary*/*blue-green* strategies {#us-10---deploy-progressivo-com-estratégias-canaryblue-green}

**Context.** Promoting to 100% of users at once amplifies the impact of any failure and increases the likelihood of a widespread incident. A progressive *deployment* makes it possible to detect regressions with controlled risk.

:::userstory
**Story.**  
As **DevOps / SRE / Executive Management**, I want **to implement progressive *deployment* (*canary*, *blue/green*, staged rules)**, so that **risk is mitigated and fast *rollback* with minimised impact is possible**.

**Acceptance criteria (BDD).**  
- **Given** a candidate *release* with a *rollout* plan  
  **When** the *deployment* is started  
  **Then** the version is promoted gradually (e.g. 1% → 5% → 20% → 100%)

- **Given** that the *rollout* is at an intermediate stage  
  **When** the success metrics (errors, latency, security) are assessed  
  **Then** promotion to the next stage only happens if the criteria are met; otherwise, it blocks or reverts

- **Given** a triggered blocking criterion  
  **When** the *threshold* is exceeded  
  **Then** automatic *rollback* occurs or a human decision is required according to criticality

**Checklist.**  
- [ ] *Rollout* strategy documented (*canary* by percentage or *blue/green* by validation)  
- [ ] Success metrics per stage defined (baseline vs *canary*)  
- [ ] Blocking criteria parameterised (e.g. 5xx errors, latency, alerts)  
- [ ] Tests on *canary* validated before general promotion  
- [ ] Automatic *rollback* by *threshold* or manual by *owner*  
- [ ] Real-time *rollout* status *dashboard*  
- [ ] Clear decision roles (who approves promotion between stages)
:::

**Artefacts & evidence.** *Rollout* configuration, baseline vs *canary* metrics, event logs, status *dashboard*.

> **AI note:** This story also applies to a major version change of an AI model: a change of provider, a new fine-tune or a new system prompt with material impact. A change of this kind alters the behaviour of the system without the application binary changing. The practice is the same progressive deployment: a controlled fraction of traffic to the new version, during an observable window, with objective criteria for promotion or rollback; in systems with AI agents, the model canary is mandatory from L2 (DPL-011), even though, for other releases, gradual rollout with health checks is only recommended at that level. [US-18](#us-18) adds the AI-specific criteria, such as off-policy events, and refers back to this story.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Recommended | Manual, in stages |
| L2 | Recommended | Gradual *rollout* with *health checks* (a *rolling update* is sufficient); *canary*/*blue-green* recommended |
| L3 | Yes | Automated progressive deployment with metrics (*canary*/*blue-green*) + *rollback* by *threshold* (`DPL-009`) |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Deploy | Promotion to production | DevOps + QA | Per stage ≤ 30 min (the Manual's choice) |

**Useful links.** [Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-11 - Pre-deployment technical validations with conditional *gates* {#us-11---validações-técnicas-pré-deploy-com-gates-condicionais}

**Context.** Without structured validations before the *deployment*, insecure or non-functional code can reach production, which compromises integrity and raises operational risk.

:::userstory
**Story.**  
As **AppSec/QA**, I want **to run technical validations (SAST, DAST, SBOM, *findings* analysis) with risk-conditional *gates***, so that **insecure *releases* are blocked automatically**.

**Acceptance criteria (BDD).**  
- **Given** a candidate *release*  
  **When** the *deployment* pipeline starts  
  **Then** minimum validations are run (SAST, SBOM/dependency verification and, at L2/L3, DAST in *staging*) and a report is produced

- **Given** the result of the validations  
  **When** there are *findings* above the threshold defined for Lx  
  **Then** the *deployment* is blocked, unless a formal approved exception exists

**Checklist.**  
- [ ] SAST configured (e.g. SonarQube, Semgrep or equivalent)  
- [ ] Authenticated DAST in *staging* (L2/L3)  
- [ ] SBOM generated (CycloneDX/SPDX) and validated  
- [ ] Dependency analysis (CVE/licensing/policies)  
- [ ] *Findings* with a justified decision (accepted/mitigated/false positive)  
- [ ] *Gates* parameterised by risk L1–L3  
- [ ] Exceptions recorded with *owner*, justification and review/expiry date  
- [ ] Validation report attached to each *release*
:::

**Artefacts & evidence.** SAST/DAST reports, SBOM, list of *findings* with status, *gate* logs (blocks, approvals, exceptions), versioned pipeline configuration.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | SAST + blocking on High/Critical |
| L2 | Yes | SAST + DAST + blocking on High/Critical |
| L3 | Yes | SAST + DAST + blocking on Medium+ |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Pre-release | Validation before production | AppSec + DevOps | ≤ 30 min (the Manual's choice) |

**Useful links.** [Security Testing](/sbd-toe/sbd-manual/testes-seguranca/intro)

---

### US-12 - Structured *rollback* by type (binary, configuration, DB, infra) {#us-12---rollback-estruturado-por-tipo-binário-configuração-bd-infra}

**Context.** Each type of *rollback* (binary, configuration, database, infrastructure) calls for its own plan. Without one, reversal tends to be manual, slow and risky, which increases recovery time and the risk of inconsistency.

:::userstory
**Story.**  
As a **DevOps / SRE**, I want **to document and test *rollback* for each type of change (binary, configuration, DB, infrastructure)**, so that **incidents can be reverted quickly and with confidence**.

**Acceptance criteria (BDD).**  
- **Given** an incident in production  
  **When** the *rollback* is triggered  
  **Then** there is a procedure applicable to the type of change and evidence is recorded (who, when, target version)

- **Given** a DB or infrastructure change  
  **When** a rollback occurs  
  **Then** there is consistency control (reversible migrations/snapshots; known IaC state) and post-*rollback* validation

**Checklist.**  
- [ ] *Rollback* plan per type documented and reviewed  
- [ ] Binary *rollback*: previous Git *tag* identified + tested  
- [ ] Configuration *rollback*: revertible *feature flags* / variables  
- [ ] DB *rollback*: reverse migration or tested *snapshot*  
- [ ] Infra *rollback*: IaC or *deployment* tool with known state and safe procedure  
- [ ] *Rollback* of model and of *prompt*/*skill*, when the system has a *load-bearing* AI model or AI agents: previous *pinned* version identified and tested, at the cadence of the other types (L2–L3, DPL-010)  
- [ ] *Rollback* tests executed annually at L1 and quarterly at L2/L3 (evidence; Policy 27 §7)  
- [ ] Date of the last *rollback* test recorded, with the measured *rollback* time; compared with the RTO of Policy 27 §6 (at L1, with the maximum time defined by the team)  
- [ ] SLA per type defined and communicated  
- [ ] *Rollback* approval and audit process
:::

**Artefacts & evidence.** Procedures (1 per type), test logs (annual at L1, quarterly at L2/L3), evidence of DB rollback, IaC configuration with rollback, audit of executed *rollbacks*.

> **AI note:** This story also applies to systems with an AI model as a load-bearing dependency or with AI agents. In those systems, the model version and the skill files / system prompts can change behaviour without the application binary changing, and a degraded model version in production (OPS-011, OPS-013, OPS-014) must be able to be rolled back. Model and prompt/skill rollback is one more type of rollback: previous pinned version identified and, at L2 and L3, tested with the same quarterly cadence as the other types (DPL-010). [US-18](#us-18) adds that this rollback is independent of the application rollback and refers back to this story.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Documented manual + tested annually |
| L2 | Yes | Automated (binary + config) + tested quarterly |
| L3 | Yes | Automated for all types + tested quarterly |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Incident | Failure in production | DevOps / SRE | Rollback RTO in line with Policy 27 §6 (≤ 30 min at L2, ≤ 15 min at L3; at L1, maximum time defined by the team and verified in the annual test) |

**Useful links.** [Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

### US-13 - Mandatory human validation after automated deployment {#us-13---validação-humana-obrigatória-após-deploy-automatizado}

**Context.**  
A successful automated deployment is not synonymous with secure operation.
This US complements the prior gate of US-03: after a deployment approved and executed by automation, a human owner validates the security state before the release is closed.

> This human validation applies under appetite AP1. Under AP2 and AP3, declared with the required preparation, it is continuous observation with pre-approved health criteria during the window, and a human decides when a criterion fails ([Policy 28 §7](/sbd-toe/assets/policies/policy-monitorizacao-pos-deploy#7-validação-humana-pós-deploy); [«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)). At L3, these criteria are approved by the same two people as the dual approval.

:::userstory
**Story.**  
As a **DevOps / SRE** and **AppSec Engineer**, I want **to explicitly validate the security state after an automated deployment**, so that **it is ensured that there are no unexpected impacts before the release is considered complete**.

**Acceptance criteria (BDD).**  
- **Given** that a deployment to production, approved in US-03 and executed by automation, is completed  
  **When** the system enters an operational state  
  **Then** there is documented human validation before the release is closed, mandatory at L2/L3 and by sampling at L1

- **Given** that metrics or alerts indicate anomalous behaviour  
  **When** the validation takes place  
  **Then** the deployment is marked as pending or reverted until the analysis is concluded

**Checklist.**  
- [ ] At L2/L3: human validation of the security state documented (identity, *timestamp*, observed state) before the release is closed (Policy 28 §7); at L1, sample-based validation  
- [ ] Observed metrics and alerts recorded with the validation  
- [ ] Anomalous behaviour marks the deployment as pending or reverted until the analysis is concluded  
- [ ] Final decision recorded  
- [ ] At L3: validation with dual approval  
:::

**Artefacts & evidence.** Post-deployment validation record, observed metrics, final decision.

> **Reference:** Promotion to production requires human approval before the deployment, at all levels (US-03, DPL-001, Policy 25 §4). This post-deployment validation does not replace it.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Recommended | Sample-based validation |
| L2 | Yes | Validation before the release is closed |
| L3 | Yes | Validation before the release is closed, with dual approval (Policy 28 §7) |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Production | Post-deployment | DevOps / SRE + AppSec Engineer | `<`24h |

**Useful links.** [Post-Deployment Monitoring Policy §7](/sbd-toe/assets/policies/policy-monitorizacao-pos-deploy#7-validação-humana-pós-deploy) · [Post-Deployment Monitoring and Response Actions](/sbd-toe/sbd-manual/deploy-seguro/addon/monitorizacao-e-reacao)

---

### US-14 - Operational drift control and validation {#us-14---controlo-e-validação-de-drift-operacional}

**Context.**  
Continuous automation introduces the risk of silent drift between the desired and the actual state.

:::userstory
**Story.**  
As a **DevOps / SRE**, I want **to detect and validate operational drift**, so that **it is ensured that automatic or manual changes do not introduce unsafe deviations**.

**Acceptance criteria (BDD).**  
- **Given** a defined desired state  
  **When** drift occurs in production  
  **Then** the deviation is recorded, analysed and validated before automatic correction

**Checklist.**  
- [ ] Desired state defined  
- [ ] Drift in production raises an alert  
- [ ] Deviation recorded in a drift report  
- [ ] At L2/L3: deviation analysed and validated, with the human decision recorded, before automatic correction  
- [ ] At L3: blocking until the deviation is validated  
- [ ] History of corrections maintained  
:::

**Artefacts & evidence.** Drift reports, human decision, history of corrections.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Alert |
| L2 | Yes | *Drift* validation |
| L3 | Yes | Blocking until validation |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Continuous operation | Drift detection | DevOps / SRE + SecOps (consulted when the drift has a security impact) | `<48h` |

**Useful links.** [Operational Validation with Segregated Environments](/sbd-toe/sbd-manual/deploy-seguro/addon/08-segregacao-e-validacao-operacional)

---

### US-15 - Reproducibility of incidents at runtime {#us-15---reprodutibilidade-de-incidentes-em-runtime}

**Context.**  
Without reproducibility, there is neither audit nor improvement.

:::userstory
**Story.**  
As **Ops/AppSec**, I want **to ensure that incidents in production are reproducible**, so that **root causes and the effectiveness of fixes can be validated**.

**Acceptance criteria (BDD).**  
- **Given** an operational incident  
  **When** it is analysed  
  **Then** there is sufficient context to reproduce the observed behaviour

**Checklist.**  
- [ ] Logs with the minimum attributes of LOG-002 (who, when, what, where), at all levels  
- [ ] At L2/L3: `trace.id` in the logs, for correlation across systems (Policy 29 §3.2); recommended at L1  
- [ ] Minimum attributes in the logs of each new critical flow before the *merge*, and correlation IDs at L2/L3 (minimum schema of Policy 29 §3.2)  
- [ ] Versioned logs and configuration *snapshots* preserved  
- [ ] RCA report with the context used to reproduce the observed behaviour  
:::

**Artefacts & evidence.** Versioned logs, configuration snapshots, RCA report.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Basic reproducibility (`LOG-002` attributes; `trace.id` recommended) |
| L2 | Yes | Documented reproducibility (`trace.id` mandatory) |
| L3 | Yes | Complete and auditable reproducibility |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Development | New critical flow | Developer + DevOps / SRE | Minimum attributes in the logs before the *merge*; correlation IDs at L2/L3 |
| Production | Incident | Ops/AppSec | Defined SLA |

**Useful links.** [Structured Logging Policy](/sbd-toe/assets/policies/policy-logging-estruturado)

---

### US-16 - Separation between automatic action and irreversible authorisation {#us-16---separação-entre-ação-automática-e-autorização-irreversível}

**Context.**  
Tools can act, but not decide on irreversible impacts.

> This story deals with what is irreversible in fact (purge, destruction, public release) and with actions that touch sensitive classes (identities and permissions, network, security configuration), which always stay at AP1, at any level of appetite. A promotion or a *deploy* that the tested automatic *rollback* undoes is not irreversible for this purpose ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)).

:::userstory
**Story.**  
As **DevOps / SRE**, I want **to separate the automatic execution of irreversible actions from human authorisation**, so that **control and explicit accountability are ensured**.

**Acceptance criteria (BDD).**  
- **Given** that an irreversible action is proposed automatically  
  **When** it is executed  
  **Then** human authorisation has been recorded beforehand

**Checklist.**  
- [ ] No irreversible action proposed by automation is executed without human authorisation recorded beforehand  
- [ ] Authorisation recorded with the identity of the decision-maker  
- [ ] Execution logs linked to the authorisation  
- [ ] At L2/L3: formal authorisation  
- [ ] At L3: dual approval  
:::

**Artefacts & evidence.** Authorisation record, execution logs, identity of the decision-maker.

> **AI note:** The principle of this story, which separates automatic action from recorded human authorisation, also holds for the irreversible actions of AI agents, that is, for the destructive tool-calls, or those with external effect, of an A2+ agent. An agent at these levels executes actions with real effect on external systems, and a prompt injection in the agent's channel must not be enough to approve the action; that is why ARC-015 requires out-of-band human approval for actions with a destructive effect or on critical external systems. In an agent, authorisation follows the autonomy level of the mandate, and not the L1–L3 levels of this story: per destructive action at A2, post-facto and within the agreed scope at A3, and by the mandate at A4 (Ch. 02, [autonomy levels](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#niveis-autonomia)). The same principle is found in [07-US-18](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-18---não-repúdio-e-ownership-de-promoções-ações-irreversíveis) (a named human owner on each promotion) and in [12-US-18](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-18---governação-de-automação-soar-e-kill-switch-de-alertas) (irreversible SOAR actions never automatic). 02-US-18, 04-US-16 and 07-US-19 refer to this story. The autonomy level governs the agent's actions within the *mandate*; it does not replace the release and production deploy approvals of Policies 26 §4.1 and 25 §4: an agent approves neither the *go* nor the *deploy* to production.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Explicit recorded human authorisation |
| L2 | Yes | Formal authorisation |
| L3 | Yes | Dual approval |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Production | Critical action | DevOps / SRE | Before execution |

**Useful links.** [Automation annex, sensitive classes](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis) · [Execution Control Model](/sbd-toe/sbd-manual/deploy-seguro/addon/modelo-controle-execucao)

---

### US-17 - Auditable operational evidence {#us-17---evidência-operacional-auditável}

**Context.**  
Logs and metrics only have value when treated as evidence.

:::userstory
**Story.**  
As **GRC/AppSec**, I want **to treat operational evidence as an auditable artefact**, so that **effective control in operation can be demonstrated**.

**Acceptance criteria (BDD).**  
- **Given** a relevant event (deploy, rollback, incident)  
  **When** it occurs  
  **Then** the evidence is preserved, versioned and accessible for audit

**Checklist.**  
- [ ] Evidence of each deployment, rollback and incident preserved and versioned  
- [ ] Evidence accessible for audit, with an audit trail  
- [ ] Evidence logs protected from modification (Policy 29 §8)  
- [ ] Retention defined; at L1, at least the minimum retention of Policy 29 §7  
- [ ] At L3: retention reviewed periodically  
:::

**Artefacts & evidence.** Immutable logs, defined retention, audit trails.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Minimum retention defined in policy |
| L2 | Yes | Defined retention |
| L3 | Yes | Retention + periodic review |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Continuous operation | Event | Ops/GRC | Immediate |

**Useful links.** [Traceability and Audit Policy](/sbd-toe/assets/policies/policy-rastreabilidade)

---

### US-18 - Specific release gates for systems with AI agents {#us-18}

**Context.**
When the system includes **AI agents** or an **AI model as a *load-bearing* dependency**, the *release* is no longer just "new application binary → production". There are three new artefacts on the critical path that can change behaviour without the application binary changing: the **model version**, the ***skill files* / *system prompts*** that direct the agent, and the ***eval suite*** that underpins the A0–A4 autonomy classification. The *release* has to treat these three as dimensions in their own right, with *gates*, independent *rollback* and a *canary* strategy.

:::userstory
**Story.**
As a **DevOps / SRE** and **AppSec**, I want the *release* of systems with AI agents to have specific *gates* (the *eval suite* as a gate, model *rollback* independent of application *rollback* and *canary release* of the model version), so that changes affecting agentic behaviour are as controllable and reversible as code changes.

**Acceptance criteria (BDD).**
- **Given** a promotion to production that changes the model, *skill files* or *system prompts*
  **When** the *release* pipeline runs
  **Then** the *eval suite* (Ch. 10 §C5) runs as a mandatory *gate*; a *fail* blocks the promotion
- **Given** that a model version in production shows degradation ([`OPS-011`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes) *drift*, [`OPS-014`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-014) *off-policy actions* have increased, [`OPS-013`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-013) *budget overrun*)
  **When** the decision is taken to roll back
  **Then** there is a *rollback* procedure for the model version **without** reverting the application binary (and vice versa)
- **Given** a major version change of the model (provider changes, new *fine-tune*, or new *system prompt* with material impact), at L2/L3
  **When** it is promoted to production
  **Then** the strategy is *canary*: a controlled fraction of traffic directed to the new version during an observable window, with objective criteria for promotion or rollback
- **Given** an agent *mandate* (Policy 38) with a declared `autonomy_level`, at L3
  **When** the *eval suite* fails or does not confirm the intended level
  **Then** the agent is automatically demoted to the lower level (e.g. A3 → A2) until resolution; it does not operate at the requested level

**Checklist.**
- [ ] *Eval suite* registered as a mandatory *gate* in the pipeline (cross-link Ch. 07 [US-19](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-19))
- [ ] `eval_run_id` linked to the *release* and archived as evidence
- [ ] Independent model *rollback* procedure documented (revoke the model *deployment* in the *artefact registry* / *model registry*, without touching the application binary)
- [ ] Independent *system prompt* / *skill file* *rollback* procedure (reverting the *commit* of the *skill files* does not require an application redeploy if the *runtime* reads dynamically from the *registry*)
- [ ] *System prompts* and *skill files* read at *runtime* have their version (commit SHA, Policy 39 §5) and *hash* pinned in the *release*
- [ ] At L2/L3, in systems with AI agents (`DPL-011`): *canary* strategy configured for model promotions: initial fraction defined (e.g. 5–10%, the Manual's choice), promotion and automatic *rollback* criteria using the signals the level produces: at L2, error rate, latency, evaluation results and *user satisfaction* when available; at L3, also *off-policy events* (`OPS-014`, `DPL-011`)
- [ ] At L3: automatic *gate* that lowers the `autonomy_level` when the *eval suite* does not confirm the intended level (cross-link [Policy 38](/sbd-toe/assets/policies/policy-mandates-agentes))
- [ ] *Release notes* include model version, *skill files* version, *eval suite* version, `mandate_ref`

:::

**🧾 Artefacts & evidence.**
- *Pipeline manifest* with *eval gate* configured
- `eval_run_id` per *release* archived and correlated with `mandate_ref`
- *Model rollback* *runbook* (separate from application *rollback*)
- *Prompt/skill rollback* *runbook*
- *Canary release plan* per major model version change, with objective criteria
- *Logs* of automatic *autonomy demotion* when the *eval* fails
- Extended *release notes* with agentic versions

> **Reference:** The test of model and *prompt*/*skill* *rollback* is that of [US-12](#us-12---rollback-estruturado-por-tipo-binário-configuração-bd-infra), where it is one more type of *rollback*, with the same test cadence; the model *canary* is the progressive deployment of [US-10](#us-10---deploy-progressivo-com-estratégias-canaryblue-green). This story adds independence from the application *rollback* and the AI-specific criteria, such as *off-policy events*.

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Recommended | Simple *eval gate*; model *rollback* may share the pipeline with the application |
| L2 | Yes | With an A1+ agent or a *load-bearing* AI model (`DPL-010`): full *eval gate* and independent model *rollback* documented and tested ([US-12](#us-12---rollback-estruturado-por-tipo-binário-configuração-bd-infra)). With AI agents (`DPL-011`): *canary* mandatory on major version change ([US-10](#us-10---deploy-progressivo-com-estratégias-canaryblue-green)) |
| L3 | Yes | Same as L2, with audit of the `eval_run_id` (`DPL-010`). With AI agents (`DPL-011`): also an automatic autonomy demotion *gate* |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Pre-promotion | *Eval gate* fails | DevOps + AppSec | Immediate block |
| Promotion | Major model / prompt version change | DevOps + AppSec + agent *owner* (Policy 38) | Declared *canary* window |
| Degradation in production | `OPS-011/013/014` fires | Ops + AppSec | *Rollback* according to severity level |
| Audit | `review_cadence` of the *mandate* | AppSec | According to cadence |

**Useful links.**
- 🔗 [Ch. 07 US-19 — Agents in the pipeline](/sbd-toe/sbd-manual/cicd-seguro/aplicacao-lifecycle#us-19)
- 🔗 [Ch. 10 §C5 — Eval suites](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites)
- 🔗 [Ch. 12 — `OPS-011..014`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes)
- 🔗 [Ch. 12 US-13 — Agentic telemetry](/sbd-toe/sbd-manual/monitorizacao-operacoes/aplicacao-lifecycle#us-13)
- 🔗 [Policy 38 §5.4 — Mandate activation](/sbd-toe/assets/policies/policy-mandates-agentes)
- 🔗 [Policy 39 §5 — Version pinning](/sbd-toe/assets/policies/policy-ai-bom-supply-chain)
- 🔗 Canonical grounding: [`DPL-010` / `DPL-011`](./addon/catalogo-requisitos-deploy)

---

### US-19 - Per-application, ephemeral *deployment* credentials {#us-19---credenciais-de-deploy-isoladas-por-aplicação-e-efémeras}

**Context.** The credentials used at *deployment* time combine privileged access to production environments with unsupervised automation. When they are permanent or shared between applications, a single exfiltrated *token* gives lateral movement across the whole portfolio and makes it impossible to attribute misuse to a specific application. US-08 covers *application* secrets injected at *runtime*; this US addresses the credentials *of the deployment pipeline* — minimum scope, short life and isolation per application (`DPL-006`).  

:::userstory
**Story.**   
As a **DevOps / SRE**, I want **each application to use its own *deployment* credentials, with minimum scope and short duration, never shared between applications**, so that **the blast radius of a compromised credential is contained and usage is attributable and auditable**.  

**Acceptance criteria (BDD).**  
- **Given** an application's *deployment* pipeline  
  **When** the pipeline authenticates to promote to production  
  **Then** it uses an ephemeral identity per run (OIDC / *workload identity*), with no persistent keys: mandatory at L3, at L2 where the platform supports it, recommended at L1 (`DPL-006`)  
- **Given** the set of *deployment* credentials of the portfolio  
  **When** their scope is audited  
  **Then** no *deployment* credential is shared between applications and each one has only the permissions needed for its target  
- **Given** a promotion to production  
  **When** the credential is used  
  **Then** the usage is recorded (identity, application, timestamp, environment) and correlatable with the *deployment*  

**Checklist.**  
- [ ] OIDC / *workload identity* configured (no long-lived keys in *deployment*): mandatory at L3, at L2 where the platform supports it, recommended at L1 (`DPL-006`)  
- [ ] Distinct *deployment* credentials per application (no sharing between apps)  
- [ ] Minimum scope per credential (permissions limited to the target)  
- [ ] Credential usage logs centralised and correlatable with the *deployment*  

:::

**Artefacts & evidence.** *Workload identity*/OIDC configuration per pipeline, inventory of *deployment* credentials per application, credential usage logs.  

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Minimum scope and duration documented; no sharing between apps; usage logs available; OIDC/*workload identity* recommended |
| L2 | Yes | OIDC/*workload identity* where the platform supports it (otherwise, a short-lived secret with rotation); isolation per app |
| L3 | Yes | OIDC/*workload identity* + periodic audit of scope and usage logs |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Build/Deploy | Pipeline authentication | DevOps / SRE | Every deployment |

**Useful links.** [DPL-006 catalogue](/sbd-toe/sbd-manual/deploy-seguro/addon/catalogo-requisitos-deploy) · [Secure CI/CD](/sbd-toe/sbd-manual/cicd-seguro/intro)

---

### US-20 - *Feature flags* evaluated in the *backend* as the trust boundary {#us-20---feature-flags-avaliadas-no-backend-como-fronteira-de-confiança}

**Context.** *Feature flags* that decide the exposure of sensitive functionality have to be evaluated in the *backend*. *Client-side* evaluation can be manipulated through the UI and allows trivial *bypass*; and a *toggle* never replaces access control. US-07 covers the *flag* lifecycle (metadata, *owner*, expiry, versioning as code); this US addresses the security property of the evaluation — where the decision is taken and how the *fallback* is validated.  

:::userstory
**Story.**   
As **Dev/AppSec**, I want **toggles that control sensitive logic to be evaluated in the *backend*, never only in the *frontend*, and never as a substitute for access control**, so that **UI-manipulation *bypass* is prevented and the server is guaranteed to be the trust boundary**.  

**Acceptance criteria (BDD).**  
- **Given** a *toggle* that controls sensitive functionality or a sensitive flow  
  **When** the functionality is requested  
  **Then** the activation decision is evaluated and enforced in the *backend* (the UI is not the decision boundary)  
- **Given** a *toggle* manipulated on the client (UI/parameter)  
  **When** the request reaches the server  
  **Then** the *backend* enforces the correct state and the *bypass* has no effect  
- **Given** a critical *toggle*  
  **When** it is on and when it is off  
  **Then** both logical paths (with and without the *toggle*) are testable and have a defined *fallback*  

**Checklist.**  
- [ ] Sensitive-logic *toggles* evaluated in the *backend* (not only in the *frontend*)  
- [ ] *Toggle* not used as a substitute for access control (independent authorisation)  
- [ ] Paths with and without the *toggle* testable, with a defined *fallback*  
- [ ] *Toggle* evaluation/change recorded in logs (not silent)  

:::

**Artefacts & evidence.** Evidence of *server-side* evaluation (code/configuration), tests of the paths with and without the *toggle*, *toggle* evaluation logs.  

**⚖️ Proportionality.**  
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | *Backend* for sensitive *toggles*; documented *fallback* |
| L2 | Yes | *Backend* for all logic *toggles*; both paths tested |
| L3 | Yes | *Backend* + independent authorisation + auditable evaluation logs |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Development/Deploy | Introduction or change of a sensitive *toggle* | Dev + AppSec | Every *toggle* PR |

**Useful links.** [Feature Flags and Toggles](/sbd-toe/sbd-manual/deploy-seguro/addon/03-feature-flags-e-toggle) · [Monitoring and Operations](/sbd-toe/sbd-manual/monitorizacao-operacoes/intro)

---

## 📦 Expected artefacts {#-artefactos-esperados}

Every practice must leave a verifiable trail. The following artefacts constitute the objective evidence for audits and compliance:

| Artefact | Evidence |
|-----------|-----------|
| Signed artefact + SBOM | Validated provenance |
| *Staging* reports | Functional tests + DAST + data segregation |
| *Gate* configuration | Versioned pipeline |
| *Rollback* logs | Evidence of rollback |
| *End-to-end* traceability | *Commit* → *release* → *deploy* |
| Post-deployment monitoring | *Dashboards* + alerts |
| *Feature flag* configuration | Versioned (YAML/JSON) + audit logs |
| *Secret scanning* logs | Blocks in CI + clean artefacts |
| `CHANGELOG.md` and Git *tags* | Versioning + *release* metadata |
| Progressive *rollout* configuration | Configuration + metrics per stage |
| Pre-deployment technical validations | Reports + *findings* decisions + evidence |
| *Rollback* procedures per type | Documents + periodic tests (annual at L1, quarterly at L2/L3) |
| Post-deployment human validation | Validation record, observed metrics and final decision |
| Operational *drift* control | *Drift* reports and validation decisions |
| Incident reproducibility | Logs with minimum attributes, configuration *snapshots*, RCA report |
| Authorisation of irreversible actions | Record of human authorisation per action |
| Operational evidence | Evidence retained in line with policy, with periodic review |
| *Release gates* for AI agents | `eval_run_id` per *release*, model and *prompt*/*skill* *rollback* *runbooks*, *canary* plan |
| *Deployment* credentials | OIDC/*workload identity* configuration per application, usage logs |
| *Feature flags* in the *backend* | Evaluation configuration in the *backend*, tests of both paths, evaluation logs |

---

## ⚖️ L1–L3 proportionality matrix {#️-matriz-de-proporcionalidade-l1l3}

The rigour of the controls follows the risk level of the application:

| Practice | L1 | L2 | L3 |
|---------|----|----|----|
| Deployment of signed artefacts | Verified *hash* mandatory (signature recommended) + automatic rejection | Signature mandatory + automatic rejection | Signature mandatory + automatic rejection |
| Validation in *staging* | Optional | Mandatory | Mandatory |
| Approval *gates* | Blocking by the thresholds of the *gates* it aggregates (High/Critical in SAST, SCA and IaC; Critical in images) | Blocking on High/Critical | Blocking on Medium+ |
| *Rollback* | Manual + tested annually | Automated + tested quarterly | Automated + tested quarterly |
| Traceability | Complete | Complete | Complete + audit |
| Monitoring | Basic | Critical + automatic *rollback* within the observation window | Complete + automatic response |
| Feature flags and toggles | Optional | Recommended | Recommended (one of the forms of containment of `DPL-009`) |
| Secrets management (OIDC/Workload Identity) | Mandatory (no embedded secrets; OIDC recommended) | Mandatory (no embedded secrets); OIDC where the platform supports it, otherwise short-lived credentials with rotation (`DPL-006`) | Mandatory (OIDC) + automatic rotation |
| Semantic versioning and changelog | Basic | Complete + security | Complete + security + compatibility |
| Progressive deployment (Canary/Blue-Green) | Recommended (manual) | Recommended: gradual *rollout* with *health checks* (a *rolling update* is sufficient); *canary*/*blue-green* |Progressive, automated with metrics + threshold-triggered rollback |
| Pre-deployment technical validations | SAST + block on High/Critical | SAST + DAST + blocking on High/Critical | SAST + DAST + blocking on Medium+ |
| Rollback by type (binary, config, DB, infra; model and *prompt*/*skill* with AI) | Documented manual + tested annually | Automated (binary + config) + tested quarterly; model and *prompt*/*skill* tested (DPL-010) | Automated for all types + tested quarterly |
| Post-deployment human validation (rule of appetite AP1; under AP2/AP3, pre-approved health criteria, Policy 28 §7, in L3 by dual approval) | Sample-based (recommended) | Mandatory before the release is closed | Mandatory + dual approval |
| Operational drift | Alert | Mandatory validation | Blocking until validation |
| Incident reproducibility | Basic (LOG-002 attributes; `trace.id` recommended) | Documented (`trace.id` mandatory) | Complete and auditable |
| Authorisation of irreversible actions | Explicit recorded human authorisation | Formal authorisation | Dual approval |
| Operational evidence | Minimum retention defined in policy | Defined retention | Retention + periodic review |
| *Release gates* for AI agents (US-18; *eval gate* and *rollback* with an A1+ agent or a *load-bearing* AI model; *canary* and demotion with AI agents) | Recommended | *Eval gate* + independent model *rollback* + *canary* on major version (with AI agents) | Same as L2 + automatic autonomy demotion (with AI agents) |
| *Deployment* credentials (US-19) | Minimum scope and duration documented; no sharing between apps | OIDC/*workload identity* where the platform supports it; isolation per app | OIDC mandatory + periodic audit |
| *Feature flags* in the *backend* (US-20) | *Backend* for sensitive *toggles* | *Backend* for all logic *toggles* | *Backend* + independent authorisation + auditable logs |

---

## Final recommendations {#-recomendações-finais}

- At L2/L3, nothing is promoted to production without validation in staging (DPL-007, US-02); at L1, that validation is optional.  
- *Deployments* must be automated, traced and reversible.  
- *Rollback* must be tested regularly.  
- Post-deployment monitoring must be integrated with incident response (Ch. 12).
