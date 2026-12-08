---
id: aplicacao-lifecycle
title: How to Do It
description: Practical integration of IaC security practices into the SDLC, with proportionality by risk, reusable user stories and auditable evidence
tags: [tipo:aplicacao, ciclo-vida, iac, infraestrutura, seguranca, pipelines]
genia: us-format-normalization
translation:
  source_locale: pt
  source_path: 010-sbd-manual/08-iac-infraestrutura/aplicacao-lifecycle.md
  source_sha256: 3f73fddee833c01691f17b300f9a329b40eb9f8dd5a3f17f1c3ed5bfed4df4e7
  source_commit: c57767ad7249408e3aa89119ec2d3f8e1a115a90
  target_sha256: 8b4d7f663db4a5ff396ed7fe67bf11a73f9724e99fd109d1c913b582c35a554b
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, avaliacao, chapter_role, como_fazer, cycle_iteration, deterministic, discipline, eu_startups, lifecycle_phase, mapping, papel_suporte, practitioner_manual, provenance, requirement_runtime, risk_level, role_tech_lead, segregacao_de_funcoes, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: c681314cc21e882175e3ec8e899671d24168b7595d049d2826ba67cab3ff61d6
  translated_at: 2026-12-08T12:46:43Z
  stamped_at: 2026-12-08T12:46:43Z
  reviewed_by: null
---

# Applying in the Lifecycle - Infrastructure as Code (IaC)

This document operationalises the practices prescribed for Infrastructure as Code (IaC). `intro.md` defines the “what” and the “why”; here the “how” is described: in which phases of the lifecycle each requirement applies, who carries it out, how it translates into reusable user stories and which evidence ensures traceability and auditability. The objective is for the prescriptions to become verifiable actions, proportional to risk and traceable.

:::caution Operational Note - IaC as an automated and assisted process
The execution of IaC typically takes place in automated pipelines, often with the support of code and configuration generation or suggestion mechanisms (templates, normalisers, generators, assistants, etc.). To keep control effective and auditable, operational invariants apply:

- **Suggestion and decision**: only approved changes may reach `apply` (formal gates and SoD when applicable).
- **Plausibility and evidence**: what counts is the effective `plan` (and the artefacts generated), and not the “intent” described in the PR.
- **Determinism**: versions, providers, modules, policies and the execution environment must allow the `plan` to be reproduced.
- **Context minimisation**: plans, logs, diffs and external integrations must not expose secrets or sensitive topology.
- **Integrity of the secure baseline**: changes to modules, providers, policies or templates must reopen the review of the hardening posture before the next `apply`.

The user stories below operationalise these principles in a verifiable way, proportional to risk (L1–L3).
:::

---

## 🧭 When to apply {#-quando-aplicar}

Security in IaC must be applied from planning through to operation, ensuring that any change to infrastructure is controlled, auditable and reversible.

| *Trigger* moment | Security objective | Main roles |
|------------------|-----------------------|------------------|
| Creation of an IaC module | Ensure trusted origin and *pinning* | DevOps / SRE, AppSec Engineer |
| Execution of `plan` | Validate changes and safe simulations | DevOps / SRE, AppSec Engineer |
| Execution of `apply` | Execute only approved and signed changes | DevOps / SRE, GRC / Compliance |
| *Drift* audits | Detect divergences between IaC and the real environment | DevOps / SRE, AppSec Engineer |
| Module updates | Review provenance and *attestations* | AppSec Engineer, Internal Auditors |
| Change to policy/provider/template | Revalidate the baseline, enforcement rules and impact on hardening | DevOps / SRE, AppSec Engineer |
| Review of exceptions | Reassess risks and compensation deadlines | GRC / Compliance, AppSec Engineer |

---

## 🔁 Baseline integrity rule {#-regra-de-integridade-do-baseline}

In IaC, besides the final resource in the cloud or on-prem, what is protected is the versioned baseline that defines how that resource is born, is validated and may be changed. For this reason, the following must be treated as mandatory review events:

- change to modules, templates or providers;
- change to blocking policies or to `plan` / `apply` criteria;
- change of target environment, segregation or naming with operational impact;
- new exceptions that reduce hardening, validation or enforcement;
- *drift detection* results that reveal divergence between the baseline and the real state.

When one of these events occurs, the team must at least:

- confirm that the approved baseline remains secure for the current context;
- review whether the automatic validations and gates still block *unsafe overrides*;
- record the review decision and the respective *owner*;
- maintain traceability between module/template, `plan`, validation evidence and applicable exceptions.

---

## 👥 Who carries out each action {#-quem-executa-cada-ação}

| Operational action | Responsible | Support | Evidence/Artefacts |
|-------------------|--------------|--------|----------------------|
| Version modules and remote backends | DevOps / SRE | AppSec Engineer | `backend.tf`, `state.tf`, locking logs |
| Validate IaC format and syntax | Developer | Quality Assurance | Automatic validation reports |
| Apply policy validation in the *pipelines* (scanner rules; the organisation's own policies at L3) | AppSec Engineer | DevOps / SRE | Policy validation reports |
| Ensure the integrity of *plans* (hash at L2; signature and *attestations* at L3) | DevOps / SRE | AppSec Engineer | Digital signatures and `attestation.json` |
| Detect and correct *drift* | DevOps / SRE | AppSec Engineer | `plan -refresh-only` reports |
| Manage exceptions and reviews | GRC / Compliance | AppSec Engineer | `excecoes-iac.json`, approval logs |

---

## 🧾 Normalised User Stories {#-user-stories-normalizadas}

Each practice is expressed as a reusable user story, with verifiable criteria, concrete artefacts and proportionality by risk level (L1–L3).

---

### US-01 - Remote backend, locking and traceability {#us-01---backend-remoto-locking-e-rastreabilidade}

**Context.**  
Infrastructure state must be centralised, protected and versioned. Without a remote backend, the risks include loss of state, concurrency conflicts and the impossibility of audit.

:::userstory
**Story.**  
As **DevOps / SRE**, I want to store state in a remote backend with locking and encryption, so that *drift*, conflicts and loss of integrity are avoided.

**Acceptance criteria (BDD).**
- **Given** a new IaC project  
  **When** it is initialised  
  **Then** it uses a **remote backend** (S3+DynamoDB, Azure Blob, GCS) with **locking** active and **KMS encryption**, mandatory from L2 and recommended at L1 (Policy 21 §5).  
- **Given** a `terraform apply` in progress  
  **When** another operator attempts to execute  
  **Then** they are blocked until the **lock is released** (locking mandatory from L2 and recommended at L1).  
- **Given** an execution plan  
  **When** it is generated  
  **Then** it is stored versioned with **metadata** (timestamp, author, PR/MR ID).

**Checklist.**
- [ ] Remote backend configured and audited; mandatory from L2, recommended at L1  
- [ ] Locking active (DynamoDB, Consul, or equivalent); mandatory from L2, recommended at L1  
- [ ] Encryption in transit and at rest; mandatory from L2, recommended at L1  
- [ ] Versioned plan history  
:::

**🧾 Artefacts & evidence.**  
`backend.tf`, locking logs, state hash, plan metadata.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Recommended | Remote backend + basic locking (Policy 21 §5; IAC-001 from L2) |
| L2 | Yes | Backend + locking + KMS encryption |
| L3 | Yes | Backend + locking + encryption + MFA + audit |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Start | Initialisation of a new IaC project | DevOps / SRE | Remote backend, locking and KMS encryption at initialisation; mandatory from L2, recommended at L1 |
| Operations | Concurrent execution attempt during an `apply` | DevOps / SRE | Blocked until the lock is released |
| Development / Review | Generation of an execution plan | DevOps / SRE | Versioned plan with metadata (timestamp, author, PR/MR ID) |

---

### US-02 - Environment segregation, tagging and minimum permissions {#us-02---segregação-de-ambientes-tagging-e-permissões-mínimas}

**Context.**  
Environments (dev, staging, prod) must be isolated, with mandatory tags and restrictive permissions by principle. The "fail securely" principle applies here: resources are created without permissions, which are added as needed.

:::userstory
**Story.**  
As **DevOps / SRE** and **Software Architects**, I want segregated environments with mandatory tagging and minimum permissions by default, so that accidental changes are avoided and traceability is ensured.

**Acceptance criteria (BDD).**
- **Given** a new IaC project  
  **When** it is initialised  
  **Then** it has segregated directories (`envs/dev/`, `envs/staging/`, `envs/prod/`) and a mandatory `variable "environment"`.  
- **Given** a created resource (e.g. S3 bucket, security group)  
  **When** it is provisioned  
  **Then** it has **mandatory tags**: Environment, Owner, Application, Criticality, ManagedBy.  
- **Given** a role or permission  
  **When** it is created  
  **Then** it has **minimum scope** (e.g. `s3:GetObject` for a single bucket only, not `s3:*`).

**Checklist.**
- [ ] Segregated environment directories  
- [ ] Mandatory tags on all resources  
- [ ] Permissions following the principle of least privilege  
- [ ] Validation of tagging and permissions by the scanner rules (at L3, also by the organisation's own policies, `IAC-009`)  
:::

**🧾 Artefacts & evidence.**  
Repository structure (`envs/`), module code with mandatory `tags`, OPA/Rego policy validating the presence of tags, `terraform plan` output showing permissions.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Minimum segregation + basic tags |
| L2 | Yes | Segregation + complete tags + validation of permissions |
| L3 | Yes | Segregation + tags + minimum permissions + enforcement in OPA |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Start | Initialisation of a new IaC project | DevOps / SRE + Software Architects | Segregated environment directories and mandatory `variable "environment"` |
| Provisioning | Provisioning of a resource | DevOps / SRE + Software Architects | Mandatory tags: Environment, Owner, Application, Criticality, ManagedBy |
| Development / Review | Creation of a role or permission | DevOps / SRE + Software Architects | Minimum scope at creation |

---

### US-03 - Integrated automatic validations {#us-03---validações-automáticas-integradas}

**Context.**  
Syntax errors, insecure configurations and policy violations must be detected before any application in a real environment.

:::userstory
**Story.**  
As **Developer** and **AppSec Engineer**, I want mandatory automatic validations in the pipeline (lint, security, policies), so that errors and dangerous configurations are blocked.

**Acceptance criteria (BDD).**
- **Given** a commit with IaC  
  **When** it is pushed  
  **Then** **linters** (`terraform fmt`, `tflint`) and **security scanners** (`tfsec`, `checkov`) run automatically.  
- **Given** a critical policy violation  
  **When** it is detected  
  **Then** the pipeline **blocks the merge** and reports it in the PR.  
- **Given** a failed `plan`  
  **When** it does not pass minimum validation  
  **Then** the `apply` is prevented.

**Checklist.**
- [ ] Linters (`terraform validate`, `tflint`) in CI/CD  
- [ ] Security scanners (`tfsec`, `checkov`)  
- [ ] Policy validation: scanner rules at L1/L2; the organisation's own versioned policies at L3 (`IAC-009`), recommended at L2  
- [ ] Mandatory pre-commit hooks  
:::

**🧾 Artefacts & evidence.**  
Lint reports, scanner outputs, pipeline logs, compliance badges.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Linters + security scanners + policy validation; failure blocks the `apply` |
| L2 | Yes | Linters + scanners + policy validation; failure blocks the `apply` |
| L3 | Yes | Linters + scanners + policies applied to all IaC files and modules in the repository |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| CI/CD | Push of a commit with IaC | Developer + AppSec Engineer | Linters and security scanners on every push |
| PR/MR | Critical policy violation detected | Developer + AppSec Engineer | Merge blocked, reported in the PR |
| Deploy / Operations | `plan` that does not pass minimum validation | Developer + AppSec Engineer | `apply` prevented |

---

### US-04 - Governance and trusted origin of modules {#us-04---governança-e-origem-confiável-de-módulos}

**Context.**  
Poorly maintained or unverified modules propagate risks through the supply chain. Origin, version, compliance and provenance must be validated before use is permitted.

:::userstory
**Story.**  
As **AppSec Engineer**, **Software Architects** and **DevOps / SRE**, I want formal module governance with verification of trusted origin, so that the propagation of bad practice is avoided and supply chain risk is reduced.

**Acceptance criteria (BDD).**

**Phase 1: Governance & Approval**
- **Given** a new external module  
  **When** it is referenced in the project  
  **Then** it must be **pinned to an exact version** (no `main`, `latest`) and, at L2/L3, be on the **allowlist** of approved modules, after the origin assessment of Policy 21 §6.1.  
- **Given** an internal module  
  **When** it is published  
  **Then** it has gone through **automated tests** and **linting** and, at L2/L3, through **explicit review** (Policy 21 §6.2).  
- **Given** a module update  
  **When** it has a reported vulnerability  
  **Then** it is flagged and a review of its use is **mandatory**.

**Phase 2: Trusted Origin & Verification**
- **Given** a new module in an L2/L3 application  
  **When** it is referenced in the repository  
  **Then** it must be on the **allowlist** and be **versioned** (no *ranges*) with a verified **digest**.  
- **Given** a module update in an L3 application  
  **When** the *pipeline* runs  
  **Then** it validates the **attestation** and refuses it if the origin does not comply with the policy.  
- **Given** a *private* module in an L3 application  
  **When** it is consumed  
  **Then** a **signature** from the internal producer and review by **AppSec** are required.

**Checklist.**
- [ ] At L2/L3: Versioned central repository of internal modules  
- [ ] At L2/L3: **Whitelist/allowlist** of external sources published (recommended at L1)  
- [ ] **Version pinning** verified in the pipeline  
- [ ] At L2/L3: Module **SBOM** on every deploy  
- [ ] At L3: **Allowlist/denylist** policy published  
- [ ] At L2/L3: **Digest/SHA256** verified in the *pipeline*  
- [ ] At L3: **Attestation** required for external sources  
:::

**🧾 Artefacts & evidence.**  
Module registry, whitelist policy, SBOM, approval records, update history, digest/attestation verification, pipeline logs with an origin gate.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Versioning + pinning + documented origin (Policy 21 §6.1; IAC-004); whitelist and central repository recommended |
| L2 | Yes | Whitelist + automatic validation + SBOM + verified digest |
| L3 | Yes | Whitelist + validation + SBOM + attestation and AppSec review; active denylist |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Governance | Reference to a new external module | AppSec Engineer + Software Architects + DevOps / SRE | Pinned to an exact version, with neither `main` nor `latest`; at L2/L3, also on the allowlist |
| Governance | Publication of an internal module | AppSec Engineer + Software Architects + DevOps / SRE | Automated tests and linting before publication; at L2/L3, also explicit review |
| Governance | Vulnerability reported in a module update | AppSec Engineer + Software Architects + DevOps / SRE | Flagging and mandatory review of use |
| CI/CD | Reference to a new module in the repository | AppSec Engineer + Software Architects + DevOps / SRE | At L2/L3: on the allowlist, versioned without ranges and with a verified digest |
| CI/CD | Pipeline execution on a module update | AppSec Engineer + Software Architects + DevOps / SRE | At L3: attestation validation; refusal if the origin does not comply with the policy |
| CI/CD | Consumption of a private module | AppSec Engineer + Software Architects + DevOps / SRE | At L3: signature from the internal producer and review by AppSec |

---

### US-05 - Traceability, versioning and naming {#us-05---rastreabilidade-versionamento-e-naming}

**Context.**  
Changes must be traceable via Git with formal conventions for commits, tagging and releases. Resource names must follow a consistent pattern.

:::userstory
**Story.**  
As **DevOps / SRE** and **GRC / Compliance**, I want a complete history of changes with naming conventions, git tags and versioned releases, so that rollback and audit are supported.

**Acceptance criteria (BDD).**
- **Given** an infrastructure change  
  **When** it is committed  
  **Then** it follows the pattern: `[IaC] Tipo de mudança em ambiente Y (issue-XXX)` and links to a ticket.  
- **Given** a release that is ready  
  **When** it is promoted to production  
  **Then** a git tag is created in semantic format (`iac-prod-v2025.07.10`, hash, timestamp).  
- **Given** a naming convention  
  **When** it is violated  
  **Then** the change is rejected by a pre-commit hook or linter.

**Checklist.**
- [ ] Naming conventions defined (`app-env-resource-counter`)  
- [ ] Pre-commit hooks validate the pattern  
- [ ] Semantic tagging on releases  
- [ ] Changelog documentation  
:::

**🧾 Artefacts & evidence.**  
`NAMING.md` file, Git logs with structured commits, tags and releases in the repository, pre-commit validation output.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Simple naming + intact Git history, semantic tags per release and release notes |
| L2 | Yes | Naming + commit conventions + tagging |
| L3 | Yes | Naming + conventions + semantic tagging + CHANGELOG |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Development / Review | Commit of an infrastructure change | DevOps / SRE + GRC / Compliance | Message pattern and link to a ticket in the commit |
| Release | Promotion of a release to production | DevOps / SRE + GRC / Compliance | Semantic git tag with hash and timestamp at promotion |
| CI/CD | Violation of a naming convention | DevOps / SRE + GRC / Compliance | Rejection by a pre-commit hook or linter |

---

### US-06 - Formal plan review before apply {#us-06---revisão-formal-de-plan-antes-de-apply}

**Context.**  
The `terraform plan` (or equivalent) must be reviewed and approved before any application. This makes it possible to validate impact, detect unexpected changes and associate the change with a change request.  
Human approval of each plan applies under appetite AP1. With declared appetite AP2 or AP3 and its preparation, a plan outside the sensitive classes that passes the policy as code is applied without per-plan approval; IAM, network, `destroy` and shared modules always stay here ([Policy 22 §2](/sbd-toe/assets/policies/policy-aprovacao-plan-iac#2-âmbito-e-obrigatoriedade); [«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)).

:::userstory
**Story.**  
As **DevOps / SRE** and **AppSec Engineer**, I want formal approval of the `terraform plan` in the PR before `apply`, so that impact is validated and associated with change control.

**Acceptance criteria (BDD).**
- **Given** a PR with an IaC change  
  **When** it is submitted  
  **Then** the pipeline runs `terraform plan` and attaches readable output in a PR comment.  
- **Given** the plan is reviewed  
  **When** there are no unexpected changes  
  **Then** it receives explicit approval from the reviewers of Policy 22 §4.2 for the environment and the level (in production: one approver other than the author, Tech Lead or DevOps / SRE, at L1; DevOps / SRE + AppSec Engineer at L2 and L3), without self-approval.  
- **Given** a scheduled `apply` in an L3 application  
  **When** it concerns a critical environment (staging/prod)  
  **Then** it requires **dual approval** (DevOps / SRE + AppSec Engineer) and, in production, a **change window** (Policy 22 §4.2 and §7).

**Checklist.**
- [ ] Pipeline runs `terraform plan` in the PR  
- [ ] Readable plan output attached  
- [ ] Approval by the reviewers of Policy 22 §4.2 for the environment and the level, without self-approval  
- [ ] Approval audit recorded  
:::

**🧾 Artefacts & evidence.**  
PR with the plan attached, approval comments, gate logs in the pipeline, approval trail.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | In production: plan attached to the PR; approval mandatory in production (one approver other than the author: Tech Lead or DevOps / SRE) and recommended in staging (Tech Lead) |
| L2 | Yes | Plan + approval by DevOps / SRE (staging) or DevOps / SRE + AppSec Engineer (production) |
| L3 | Yes | Plan + dual approval (DevOps / SRE + AppSec Engineer) + change window in production (Policy 22 §4.2 and §7) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| PR/MR | Submission of a PR with an IaC change | DevOps / SRE + AppSec Engineer | `terraform plan` executed and attached to the PR on submission |
| Development / Review | `plan` reviewed with no unexpected changes | DevOps / SRE + AppSec Engineer | Explicit approval by the reviewers of Policy 22 §4.2 for the environment and the level |
| Deploy / Operations | `apply` scheduled for a critical environment (staging/prod) | DevOps / SRE + AppSec Engineer | At L3: dual approval and, in production, a change window before the `apply` |

---

### US-07 - File → resource → environment traceability {#us-07---rastreabilidade-ficheiro--recurso--ambiente}

**Context.**  
There must be a clear mapping between changes to IaC files, resources created and environments affected. This supports accountability and impact assessment.

:::userstory
**Story.**  
As **GRC / Compliance** and **Internal Auditors**, I want a documented mapping of IaC file → resource → environment, so that impact and traceability can be validated.

**Acceptance criteria (BDD).**
- **Given** a resource in production  
  **When** its origin needs to be identified  
  **Then** the mapping `.tf` file (branch + commit) → resource (ID, name) → environment (prod) is available.  
- **Given** a compliance audit  
  **When** it is executed  
  **Then** it is possible to generate the report "resource created in environment X by whom, when, with what code".  
- **Given** metadata in code  
  **When** it is preserved (e.g. `locals { application = "..." }`, tags with the application)  
  **Then** it facilitates automatic traceability.

**Checklist.**
- [ ] Metadata in `locals` with application, owner, version  
- [ ] Tags include application and team  
- [ ] Dashboard/script that maps resource → file → commit  
- [ ] Documentation of relationships between modules  
:::

**🧾 Artefacts & evidence.**  
Metadata in code, tags on resources, traceability dashboard, mapping script, `terraform apply` logs with artefacts.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Recommended | Metadata in locals |
| L2 | Yes | Metadata + tags + documentation |
| L3 | Yes | Metadata + tags + automatic traceability dashboard |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Operations | Need to identify the origin of a resource in production | GRC / Compliance + Internal Auditors | `.tf` file (branch + commit) → resource → environment mapping available |
| Audit | Execution of a compliance audit | GRC / Compliance + Internal Auditors | Report of resource, environment, author, date and code |
| Development / Review | Preservation of metadata in code | GRC / Compliance + Internal Auditors | Metadata in `locals` and tags kept in the change |

---

### US-08 - Automatic policy enforcement {#us-08---enforcement-automático-de-políticas}

**Context.**  
Security policies must be applied automatically in the pipeline, without relying exclusively on manual review. At L1 and L2, the policy validation of `IAC-003` is done with the rules of the IaC scanners; the organisation's own versioned policies, written in a policy-as-code engine, are those of `IAC-009`, mandatory at L3 and recommended at L2.

:::userstory
**Story.**  
As **AppSec Engineer** and **DevOps / SRE**, I want automatic policy enforcement in the pipeline (blocking of broad permissions, missing tags, etc.), so that compliance is applied systematically.

**Acceptance criteria (BDD).**
- **Given** a resource with broad permissions (e.g. `s3:*`)  
  **When** it is validated by the scanner rules or by the policy-as-code engine  
  **Then** it is **rejected automatically** with a clear message.  
- **Given** a configured policy (e.g. "all S3 buckets must have versioning")  
  **When** it is executed in the pipeline  
  **Then** it blocks the `apply` if it is not met.  
- **Given** a justified exception  
  **When** it is recorded (comment `# iac-exception: <ID>` on the resource, as in US-14)  
  **Then** it is audited and counted in compliance metrics.

**Checklist.**
- [ ] Policy rules defined and versioned: those of the scanners at L1/L2; the organisation's own policies in a policy-as-code engine at L3 (`IAC-009`), recommended at L2  
- [ ] Integration into the pipeline (pre-merge, pre-apply)  
- [ ] Traceable exception mechanism  
- [ ] Compliance metrics (% blocks, active exceptions)  
:::

**🧾 Artefacts & evidence.**  
Policy rules in the repository (those of the scanners; at L3, the organisation's own policies), execution output, block logs, recorded exceptions, compliance metrics.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Scanner rules with blocking (`IAC-003`); the organisation's own policies not required |
| L2 | Yes | Scanner rules with blocking (`IAC-003`) and block logs; the organisation's own versioned policies recommended (`IAC-009` mandatory at L3) |
| L3 | Yes | The organisation's own versioned policies with enforcement (`IAC-009`) + formal exceptions + metrics + quarterly review |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| CI/CD | Resource with broad permissions validated by the policy rules | AppSec Engineer + DevOps / SRE | Automatic rejection with a clear message |
| Deploy / Operations | Execution of a policy in the pipeline | AppSec Engineer + DevOps / SRE | `apply` blocked if the policy is not met |
| Governance | Record of a justified exception | AppSec Engineer + DevOps / SRE | Audited and counted in metrics; quarterly review at L3 |

---

### US-09 - Signing and Provenance of IaC artefacts {#us-09---assinatura-e-proveniência-de-artefactos-iac}

**Context.**  
Without verifiable provenance, *plans* and *applies* can be tampered with. The integrity of the `plan` must be verified before promotion: by hash at L2 (`IAC-010`), by signature and attestation at L3 (Policy 22 §6).

:::userstory
**Story.**  
As **DevOps / SRE** and **AppSec Engineer**, I want **to ensure the integrity of *plans*** (hash at L2, signature and *pipeline* *attestation* at L3), so that end-to-end integrity is ensured up to the *apply* in a critical environment.

**Acceptance criteria (BDD).**
- **Given** a `terraform plan` generated in an L2/L3 application  
  **When** it is submitted for review  
  **Then** it has a verifiable hash (L2) or is **signed** and has a *pipeline* **attestation** (L3).  
- **Given** a promotion to `prod` in an L2/L3 application  
  **When** the *gate* validates artefacts  
  **Then** it rejects any *plan/apply* without confirmed integrity (L2) or **without a valid signature** and **attestation** (L3).
- **Given** a `plan` generated, with a hash or signature, for environment X of an L2/L3 application  
  **When** an attempt is made to apply it in another environment  
  **Then** the *gate* rejects the `apply` (IAC-010).

**Checklist.**
- [ ] At L3: signing of the `plan` and *apply logs* (recommended at L1/L2)  
- [ ] At L3: *pipeline* **attestation** (SLSA-like)  
- [ ] At L2/L3: verification gate before `prod`  
- [ ] At L2/L3: integrity of the `plan` (hash or signature) confirmed before any `apply`, in all environments (IAC-010)  
- [ ] At L2/L3: `plan` not reusable between different environments (IAC-010)  
:::

**🧾 Artefacts & evidence.**  
Signature files; `attestation.json`; *gate* *logs*; approval trail.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Recommended | Hash or signature of the `plan` |
| L2 | Yes | Hash of the `plan` verified automatically before any `apply`; `plan` not reusable between environments; signature recommended |
| L3 | Yes | Signing + **attestation** and blocking *gate* (Policy 22 §6) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Development / Review | Submission of the `terraform plan` for review | DevOps / SRE + AppSec Engineer | At L2, `plan` with a hash; at L3, `plan` signed and with a pipeline attestation |
| Deploy / Operations | Promotion to `prod` assessed by the gate | DevOps / SRE + AppSec Engineer | Rejection, before promotion, of any `plan`/`apply` without confirmed integrity (L2) or without a valid signature and attestation (L3) |
| Deploy / Operations | `apply` of a `plan` generated for another environment, or without confirmed integrity | DevOps / SRE + AppSec Engineer | At L2/L3: rejection by the gate before the `apply` |

> **Common Pattern:** Signing and provenance verification take place in multiple contexts (CI/CD, IaC, images, deploy). This story deals with the IaC modules and *plans*; see also Ch 07-US-06 (CI/CD), Ch 09-US-03 (images) and Ch 11-US-01 (deploy). All apply the same principle (sign → validate → use).

---

### US-10 - Management of secrets and identities for IaC {#us-10---gestão-de-segredos-e-identidades-para-iac}

**Context.**  
Static keys in *providers* or *runners* represent a high risk. OIDC / workload identity, minimum *scopes* and a short TTL should be preferred.

:::userstory
**Story.**  
As **DevOps / SRE** and **AppSec Engineer**, I want to issue temporary credentials via OIDC/workload identity with minimum permissions, so that long-lived keys are eliminated and abuse is reduced.

**Acceptance criteria (BDD).**
- **Given** an IaC *commit* or *pipeline*  
  **When** the automated secret scan runs  
  **Then** it detects secrets in code, in the Git history and in pipeline variables (Policy 21 §4.2; IAC-011) and a finding blocks the merge at all levels (Policies 17 §4.1 and 18 §3).  
- **Given** an IaC *pipeline* of an L2/L3 application  
  **When** it needs to access the *provider*  
  **Then** it obtains an **ephemeral token** via OIDC, with minimum *scope* and **TTL ≤ 1h**; at L2, where the platform does not support OIDC/workload identity, it uses a short-lived secret with rotation.  
- **Given** a compromised *runner* in an L2/L3 application  
  **When** the token expires  
  **Then** reuse or escalation is **not** possible.

**Checklist.**
- [ ] Automated secret scanning in the pipeline (code, Git history and pipeline variables)  
- [ ] OIDC/workload identity configured: recommended at L1; mandatory at L2 where the platform supports it (otherwise, short-lived secret with rotation); mandatory at L3  
- [ ] Minimum *scopes* and *boundaries* per environment  
- [ ] Prohibition of static keys in the repository  
:::

**🧾 Artefacts & evidence.**  
Secrets policy; OIDC configuration; issuance/expiry *logs*.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | No *hardcoding*; secrets encrypted and rotated; secret scanning in the pipeline; OIDC/workload identity recommended |
| L2 | Yes | OIDC/workload identity mandatory where the platform supports it (otherwise, short-lived secret with rotation); short TTL |
| L3 | Yes | OIDC/workload identity mandatory + *Just-In-Time* + audited *break-glass* |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| CI/CD | Commit or execution of an IaC pipeline | DevOps / SRE + AppSec Engineer | Secret scan on every execution; a finding blocks the merge |
| CI/CD | IaC pipeline that needs to access the provider | DevOps / SRE + AppSec Engineer | At L2/L3: ephemeral token via OIDC with minimum scope and TTL ≤ 1h (at L2, where the platform does not support OIDC/workload identity, short-lived secret with rotation) |
| Operations | Token expiry | DevOps / SRE + AppSec Engineer | At L2/L3: no reuse or escalation after expiry |

---

### US-11 - Detection and correction of *drift* {#us-11---deteção-e-correção-de-drift}

**Context.**  
Manual changes at *runtime* create misalignment (*drift*) with the IaC, which has to be audited and corrected in a controlled way.

:::userstory
**Story.**  
As **AppSec Engineer** and **DevOps / SRE**, I want **periodic *drift* audits and controlled correction**, so that coherence between IaC and infrastructure is maintained.

**Acceptance criteria (BDD).**
- **Given** the scheduled cycle (monthly at L1, fortnightly at L2, weekly at L3; Policy 21 §8)  
  **When** `terraform plan -refresh-only` runs  
  **Then** ***drift* reports** are generated per environment.  
- **Given** critical *drift* in `prod`  
  **When** it is confirmed  
  **Then** a correction task is created with **approval** before the *apply*.

**Checklist.**
- [ ] Scheduled *drift* job per environment  
- [ ] Versioned reports  
- [ ] Corrections via PR + review  
:::

**🧾 Artefacts & evidence.**  
*Drift* reports; correction PRs; approvals.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Recommended | Monthly audit (Policy 21 §8; IAC-012 from L2) |
| L2 | Yes | Fortnightly + alerts |
| L3 | Yes | Weekly + *gate* for critical *drift* |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Governance | Scheduled `terraform plan -refresh-only` cycle | AppSec Engineer + DevOps / SRE | Monthly (L1, recommended), fortnightly (L2), weekly (L3) |
| Operations | Critical drift confirmed in `prod` | AppSec Engineer + DevOps / SRE | Correction task with approval before the `apply` |

---

### US-12 - *Rollback* and *destroy* safeguard {#us-12---rollback-e-salvaguarda-de-destroy}

**Context.**  
Failed *applies* and accidental *destroys* have a high impact, and a *rollback* strategy and *guardrails* are therefore required.

:::userstory
**Story.**  
As **DevOps / SRE**, I want restore points, explicit confirmations for *destroy* and a ***rollback* procedure**, so that *downtime* is reduced and data loss is avoided.

**Acceptance criteria (BDD).**
- **Given** a failed *apply*  
  **When** a *rollback* is triggered  
  **Then** critical resources return to their previous state.  
- **Given** a `destroy` operation  
  **When** it runs in `prod`  
  **Then** it requires **dual confirmation** and, at L3, execution within a **change window** (Policy 22 §7).

**Checklist.**
- [ ] *Snapshots* of state/critical resources  
- [ ] Tested *rollback* procedure  
- [ ] *Kill-switch* for *destroy* in `prod`  
:::

**🧾 Artefacts & evidence.**  
`rollback.md` procedure; *snapshots*; dual confirmation *logs*.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Documented manual *rollback*, tested annually |
| L2 | Yes | Automatic *snapshots* |
| L3 | Yes | Automated *rollback* and *kill-switch* |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Operations | Rollback triggered after a failed `apply` | DevOps / SRE | Critical resources restored to their previous state |
| Deploy / Operations | `destroy` operation in `prod` | DevOps / SRE | Dual confirmation before execution; at L3, within the change window |

---

### US-13 - Change window and approvals by role {#us-13---janela-de-mudança-e-aprovações-por-papel}

**Context.**  
Changes in critical environments require a change window and multi-level approval.

:::userstory
**Story.**  
As **GRC / Compliance**, **AppSec Engineer** and **Internal Auditors**, I want defined change windows and approvals by role before the *apply* in `prod`, so that operational risk is reduced.

**Acceptance criteria (BDD).**
- **Given** a change to `prod`  
  **When** the *plan* is approved  
  **Then** the *apply* takes place only with the approvals of Policy 22 §4.2 (one approver other than the author, Tech Lead or DevOps / SRE, at L1; DevOps / SRE + AppSec Engineer at L2; the same, in dual approval, at L3).  
- **Given** an *apply* approved for `prod` in an L3 application  
  **When** it is scheduled  
  **Then** it takes place **only** within the authorised change window, communicated and recorded before execution (Policy 22 §7).

**Checklist.**
- [ ] At L3: Change windows published  
- [ ] Approval flow with the reviewers of Policy 22 §4.2 per level  
- [ ] Complete audit trail  
:::

**🧾 Artefacts & evidence.**  
Change calendar; approval records; *apply* *logs*.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | In production: approval by Tech Lead or DevOps / SRE (one approver, other than the author) |
| L2 | Yes | Approval by DevOps / SRE + AppSec Engineer |
| L3 | Yes | Dual approval by DevOps / SRE + AppSec Engineer + change window (Policy 22 §4.2 and §7) |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Deploy / Operations | `plan` approved for a change in `prod` | Tech Lead or DevOps / SRE (L1); DevOps / SRE + AppSec Engineer (L2/L3), in accordance with Policy 22 §4.2 | `apply` only with the approvals of Policy 22 §4.2; at L3, only within the authorised window |

---

### US-14 - Formal exceptions in IaC {#us-14---exceções-formais-em-iac}

**Context.**  
Not all policies can be met in all circumstances. Exceptions must be temporary, justified and have compensations (addon/09).

:::userstory
**Story.**  
As **GRC / Compliance** and **AppSec Engineer**, I want recorded exceptions with a deadline and countermeasures, so that structural debt is avoided.

**Acceptance criteria (BDD).**
- **Given** an exception request  
  **When** it is analysed  
  **Then** it is only approved with a **deadline** and **compensations**; **expired** → **revoke** and restore the policy.

**Checklist.**
- [ ] Exception record with an owner  
- [ ] Deadline and countermeasures  
- [ ] Automated periodic review  
:::

**🧾 Artefacts & evidence.**  
`excecoes-iac.json`; decisions; review and expiry *logs*.

**Exception in this domain.**
| Field | In this domain |
|---|---|
| Trigger | Policy-as-code rule (OPA, Sentinel, Rego) violated by a module, resource or pipeline (`IAC-001`…`IAC-013`) |
| Technical mechanism | YAML/JSON file in `exceptions/` read by the policy engine as assessment context, plus a `# iac-exception: <ID>` comment on the resource; expiry blocks the pipeline |
| Typical compensating mitigation | Manual post-deploy `tfsec`/`checkov`, AppSec review, restriction of the environment (staging) |
| Evidence | `excecoes-iac.json`, decision, review and expiry logs |
| Rules | Approval authority (§6), TTL and alert (§7) and reassessment (§8) of [Policy 05](/sbd-toe/assets/policies/policy-gestao-excecoes); process in [14-US-01](/sbd-toe/sbd-manual/governanca-contratacao/aplicacao-lifecycle#us-01---processo-formal-de-exceções-com-alçadas-por-nível-de-risco). Critical is not acceptable at L3. |
| More restrictive in this domain | Dual approval (AppSec + Product Owner) also at L2 Low/Medium; at L3, AppSec + GRC also for Low; *review* per sprint at L3; expiry blocks the pipeline |

Specifics: [Exceptions in IaC](/sbd-toe/sbd-manual/iac-infraestrutura/addon/gestao-excecoes).

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Exception per rule and per resource, never disabling the rule; a one-line record with owner, justification, deadline within the TTL of Policy 05 §7 (at most 90 days) and the approver from the approval authority of §6 |
| L2 | Yes | Same as L1 + dual approval (AppSec + Product Owner) from Low to High |
| L3 | Yes | Same as L2 (approval by AppSec + Product Owner) + GRC at minimum (at High, CISO) + *review* per sprint |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Governance | Exception request submitted for analysis | GRC / Compliance + AppSec Engineer | Approval only with a deadline and compensations; review per sprint at L3 |
| Exception | Expired exception | GRC / Compliance + AppSec Engineer | Revocation and restoration of the policy on expiry |

---

## 🆕 Additional User Stories (automated and assisted process) {#-user-stories-adicionais-processo-automatizado-e-assistido}

### US-15 - Segregation of duties (SoD) and control of `apply` execution {#us-15---separação-de-funções-sod-e-controlo-de-execução-de-apply}

**Context.**  
In IaC, `apply` is the action with the greatest impact: it creates, changes or destroys real resources. To reduce operational risk and prevent abuse (including by automated mechanisms), segregation of duties and explicit control over who may execute must be applied.  
With declared appetite AP2 or AP3, the approval may be that of the policy-as-code rules under which the pipeline applies (Policy 22 §2); segregation remains: whoever approves the rules is neither the author nor the executor, and an agent never approves ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-invariantes)).

:::userstory
**Story.**  
As **GRC / Compliance** and **DevOps / SRE**, I want to enforce segregation of duties and control of `apply` execution, so that no change reaches critical environments without approval and traceability.

**Acceptance criteria (BDD).**
- **Given** an `apply` to the `prod` environment in an L2/L3 application  
  **When** it is requested  
  **Then** it requires **explicit approval** from two roles (DevOps / SRE + AppSec Engineer) and, at L3, execution within a **change window** (Policy 22 §4.2 and §7).
- **Given** an `apply` to the `staging` environment in an L2/L3 application  
  **When** it is requested  
  **Then** it requires approval from a reviewer other than the author (DevOps / SRE; at L3, with AppSec Engineer).  
- **Given** a user without execution permission  
  **When** they attempt to trigger `apply`  
  **Then** they are blocked by the pipeline (RBAC / environment protection).

**Checklist.**
- [ ] Environment protection configured (RBAC + approvals)  
- [ ] Approval required before `apply` in critical environments  
- [ ] SoD documented (whoever proposes ≠ whoever executes, when applicable)  
- [ ] Execution evidence associated with approvals  
:::

**🧾 Artefacts & evidence.**  
Environment protection policies, approval logs, execution records, RBAC audit.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Recommended | Segregation of duties recommended; approval in production is mandatory under US-06 |
| L2 | Yes | Approval by DevOps / SRE + AppSec Engineer in production and by DevOps / SRE in staging + RBAC |
| L3 | Yes | SoD + dual approval + change window + reinforced audit |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| Deploy / Operations | `apply` requested for the `prod` environment | GRC / Compliance + DevOps / SRE | At L2/L3, approval from two roles; at L3, execution within a change window |
| Deploy / Operations | `apply` requested for the `staging` environment | GRC / Compliance + DevOps / SRE | At L2/L3, approval from a reviewer other than the author |
| Operations | `apply` attempt by a user without permission | GRC / Compliance + DevOps / SRE | Blocked by the pipeline (RBAC / environment protection) |

---

### US-16 - Context minimisation and protection of sensitive information in IaC {#us-16---minimização-de-contexto-e-proteção-de-informação-sensível-em-iac}

**Context.**  
Plans, pipeline logs, outputs and diffs can reveal secrets and sensitive information (IDs, naming, topologies, permissions, endpoints). This risk increases when there is assisted automation, external integrations or export of artefacts.

:::userstory
**Story.**  
As **AppSec Engineer** and **DevOps / SRE**, I want to enforce context minimisation and automatic redaction of sensitive information in IaC artefacts and logs, so that the risk of exfiltration and involuntary exposure is reduced.

**Acceptance criteria (BDD).**
- **Given** a `plan` and pipeline logs  
  **When** they are published in a PR, storage or observability systems  
  **Then** secrets and sensitive fields are **masked** (redaction) and never remain in clear text.  
- **Given** a PR that includes sensitive outputs (e.g. access keys, tokens, private endpoints)  
  **When** it is analysed by the pipeline  
  **Then** it is blocked by **secret scanning** and minimum-exposure policies.  
- **Given** integration with external systems (tickets, chatops, assistants, etc.)  
  **When** logs/plan are exported  
  **Then** only the **minimum necessary** is sent, with neither detailed topology nor secrets.

**Checklist.**
- [ ] Redaction configured for logs and artefacts  
- [ ] Secret scanning before publishing artefacts  
- [ ] “Minimum necessary” policy for external integrations  
- [ ] Traceable and temporary exceptions  
:::

**🧾 Artefacts & evidence.**  
Redaction config, secret scanning reports, evidence of blocks, exception register.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Secret scanning + good practices |
| L2 | Yes | Automatic redaction + publication policies |
| L3 | Yes | Redaction + classification of outputs + reinforced controls on integrations |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| CI/CD | Publication of the `plan` and logs in a PR, storage or observability | AppSec Engineer + DevOps / SRE | Redaction of secrets and sensitive fields on publication |
| PR/MR | PR with sensitive outputs analysed by the pipeline | AppSec Engineer + DevOps / SRE | Blocked by secret scanning and minimum-exposure policy |
| Operations | Export of logs or the `plan` to external systems | AppSec Engineer + DevOps / SRE | Only the minimum necessary, with neither detailed topology nor secrets |

---

### US-17 - Determinism and reproducibility of the `plan` {#us-17---determinismo-e-reprodutibilidade-do-plan}

**Context.**  
Without determinism, the `plan` may vary depending on provider versions, modules, the runner environment or transitive dependencies, making audit and change control fragile. In critical environments, the organisation must be able to reproduce the `plan` and explain differences.

:::userstory
**Story.**  
As **DevOps / SRE** and **AppSec Engineer**, I want to ensure determinism and reproducibility of the `plan`, so that each change can be reproduced, audited and analysed retrospectively.

**Acceptance criteria (BDD).**
- **Given** an IaC repository  
  **When** `plan` is executed in CI  
  **Then** providers and modules are **pinned** (no ranges) and the execution environment is known and versioned.  
- **Given** an approved `plan`  
  **When** it is re-executed for validation  
  **Then** the result is functionally equivalent, or the differences are justified and recorded.  
- **Given** a change of provider/module version  
  **When** it is proposed  
  **Then** it is treated as a risk change (reinforced review and additional evidence).

**Checklist.**
- [ ] Version pinning (providers and modules)  
- [ ] Versioned and traceable runner environment  
- [ ] Record of the effective versions used in the `plan`  
- [ ] Re-execution/consistency verification when applicable  
:::

**🧾 Artefacts & evidence.**  
Lockfiles, version manifests, execution logs, record of justified diffs.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---:|---|
| L1 | Yes | Basic pinning |
| L2 | Yes | Pinning + record of effective versions |
| L3 | Yes | Pinning + re-execution/verification + reinforced review of upgrades |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|---|---|---|---|
| CI/CD | Execution of the `plan` in CI | DevOps / SRE + AppSec Engineer | Providers and modules pinned; execution environment known and versioned |
| Development / Review | Re-execution of an approved `plan` for validation | DevOps / SRE + AppSec Engineer | Functionally equivalent result, or differences justified and recorded |
| PR/MR | Proposed change of provider or module version | DevOps / SRE + AppSec Engineer | Treated as a risk change: reinforced review and additional evidence |

---

### US-18 - Prohibition of manual/local `apply` outside the pipeline {#us-18---proibição-de-apply-manuallocal-fora-do-pipeline}

**Context.** Only the authorised pipeline may change real infrastructure, and the workstation is not an execution point. An `apply` executed locally or outside the pipeline bypasses blocking validations, policy enforcement, artefact signing and the approval trail. Even with SoD and RBAC defined (US-15), the risk remains that someone with provider credentials runs `terraform apply` from their workstation, leaving the real state divergent from the approved baseline and without auditable evidence. The prescription is explicit in addon/01 ("Prohibit manual local executions outside a validated context"; "Never execute `terraform apply` locally in production environments") and in checklist item `IAC-007` ("no manual `apply` outside the pipeline").  

:::userstory
**Story.**   
As **DevOps / SRE** and **AppSec Engineer**, I want to ensure that every `apply` takes place exclusively in the authorised pipeline, with technical blocking of local/manual execution, so that no change reaches real environments without going through validations, enforcement and traceable approval.  

**Acceptance criteria (BDD).**  
- **Given** the provider execution credentials/identity  
  **When** they are issued  
  **Then** they can only be obtained by the pipeline runner (OIDC/workload identity), not by users on workstations  
- **Given** an `apply` attempt outside the authorised pipeline  
  **When** it is triggered  
  **Then** it is blocked by the absence of valid credentials and/or by environment protection, and the event is recorded  
- **Given** a legitimate `apply`  
  **When** it is executed  
  **Then** it runs in the pipeline on an approved `plan`, leaving an execution log associated with the PR/approval  

**Checklist.**  
- [ ] Provider credentials for `apply` unavailable to users outside the runner (OIDC/JIT)  
- [ ] Environment protection / branch protection prevents `apply` outside the pipeline  
- [ ] Organisational policy that explicitly prohibits manual/local `apply` in real environments  
- [ ] `apply` execution logs always traceable to the pipeline and the approval  

:::

**Artefacts & evidence.** OIDC/environment protection configuration, controlled execution policy, `apply` logs with origin (pipeline run ID), evidence of blocking of attempts outside the pipeline.  

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Documented policy + `apply` via pipeline in production (`IAC-007`) |
| L2 | Yes | Technical blocking (no local credentials) in staging and production |
| L3 | Yes | Technical blocking in all environments + audit of attempts and recorded *break-glass* |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Deploy / Operations | `apply` request | DevOps / SRE | Execution only in the pipeline; immediate blocking outside it |
| Governance | Periodic audit | GRC / Compliance | Quarterly review of attempts and exceptions |

**Useful links.** [Planning and Control of the Application of IaC](/sbd-toe/sbd-manual/iac-infraestrutura/addon/planeamento-e-controle) · [Catalogue IAC-007](/sbd-toe/sbd-manual/iac-infraestrutura/addon/catalogo-requisitos-iac)

---

### US-19 - Reopening of the hardening review for baseline integrity {#us-19---reabertura-da-revisão-de-hardening-por-integridade-do-baseline}

**Context.** A change to what defines the baseline reopens the review of the security posture before the next `apply`. In IaC the object to protect is not only the final resource, but the versioned baseline that defines how that resource is born and may change. When a module, provider, blocking policy or template is changed — or when *drift detection* reveals divergence — the approved hardening posture may have been silently eroded without any per-resource validation detecting it. The prescription lives in the "Baseline integrity" principle (addon/04), in the Operational Note and in the lifecycle's own "Baseline integrity rule", and in the intro ("any material deviation must be blocked, reviewed or explicitly accepted"). What is missing is a US that makes reopening this review an operational event with a gate, an owner and a record.  

:::userstory
**Story.**   
As **AppSec Engineer** and **DevOps / SRE**, I want to treat changes to modules, providers, policies or templates (and confirmed drift) as an event that mandatorily reopens the hardening review before the next `apply`, so that silent erosion of the approved baseline is prevented.  

**Acceptance criteria (BDD).**  
- **Given** a PR that changes a module, provider, blocking policy or base template  
  **When** it is submitted  
  **Then** the pipeline flags it as a **baseline review event** and requires recorded confirmation that the hardening posture remains secure before allowing `apply`  
- **Given** a *drift detection* result that reveals divergence from the baseline  
  **When** it is confirmed  
  **Then** a review is opened with an assigned *owner*, and the reconciliation `apply` only proceeds after a recorded decision  
- **Given** a completed baseline review  
  **When** it is approved  
  **Then** traceability is maintained between the changed module/template, `plan`, validation evidence and applicable exceptions  

**Checklist.**  
- [ ] Pipeline detects changes to modules/providers/policies/templates and flags them as baseline events  
- [ ] Gate that requires a recorded hardening review before the `apply` in these events  
- [ ] *Owner* assigned and review decision recorded (incl. confirmed drift)  
- [ ] Module/template → `plan` → validation evidence → exceptions traceability  
- [ ] At L3: periodic review cycle for modules and templates defined, with a record of date, owner and findings (IAC-013)  
- [ ] At L3: obsolete modules or modules with known vulnerabilities withdrawn from service, with a record (IAC-013)  

:::

**Artefacts & evidence.** Baseline review record (date, *owner*, findings), associated `plan` output, post-change validation/policy reports, drift reports and the respective decisions, register of applicable exceptions.  

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | Manual review recorded when a module, *policy* or *template* changes |
| L2 | Yes | Pipeline gate flags baseline events + mandatory review before `apply` |
| L3 | Yes | Formal review with an *owner* + periodic review of *templates* and modules + withdrawal of obsolete or vulnerable modules (`IAC-013`) + confirmed *drift* as a blocking security failure |

**Integration into the SDLC.**  
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Development / Review | PR changes a module/provider/policy/template | AppSec Engineer | Review before the merge/`apply` |
| Operations | Confirmed drift | DevOps / SRE | Opening of a review and correction via PR |
| Governance | Periodic baseline review | GRC / Compliance | L3 cadence (weekly/quarterly according to criticality) |
| Governance | Obsolete module or module with a known vulnerability identified in the review | AppSec Engineer | At L3: withdrawal from service, with a record |

**Useful links.** [SbD principles for IaC — Baseline integrity](/sbd-toe/sbd-manual/iac-infraestrutura/addon/principios-sbd-iac) · [Catalogue IAC-013](/sbd-toe/sbd-manual/iac-infraestrutura/addon/catalogo-requisitos-iac)

---

### US-20 - Agent that applies IaC (`plan` and `apply`) {#us-20}

**Context.** An `apply` creates, changes or destroys real infrastructure, and, when it is an agent asking for it, it is necessary to know who approved the change and on what basis. An agent can write IaC, generate the `plan` and request the `apply`. The rules of the `apply` do not change because of that: the `apply` only runs in the pipeline ([US-18](#us-18---proibição-de-apply-manuallocal-fora-do-pipeline)), on the approved `plan` ([US-06](#us-06---revisão-formal-de-plan-antes-de-apply)), with segregation of duties ([US-15](#us-15---separação-de-funções-sod-e-controlo-de-execução-de-apply)). The agent can take the role of author or of requester; never that of approver. Under appetite AP1, a person approves each `plan`; at AP2 and AP3, declared with the required preparation, a `plan` outside the sensitive classes that passes the policy as code is applied without per-`plan` approval ([Policy 22 §2](/sbd-toe/assets/policies/policy-aprovacao-plan-iac#2-âmbito-e-obrigatoriedade)). `plan`s that touch identities and permissions or network, or that destroy resources, always keep human approval.

:::userstory
**Story.**
As **DevOps / SRE**, I want an agent working with IaC to be able to apply changes only through the pipeline, on a `plan` approved by a person or by the approved policy rules, with the sensitive classes always approved by a person, so that the infrastructure does not change on an agent's initiative without someone who answers for it.

**Acceptance criteria (BDD).**
- **Given** an agent with a mandate for IaC
  **When** it requests an `apply`
  **Then** it declares the intent beforehand (`REQ-AGN-004`), the `apply` runs in the pipeline and the agent's identity has no permission to execute it outside the pipeline
- **Given** a `plan` generated by an agent under appetite AP1
  **When** it is submitted
  **Then** it is approved by a person distinct from the agent and its *owner*, by the approvers of Policy 22
- **Given** a `plan` under a declared AP2 or AP3 appetite that only touches resources outside the sensitive classes
  **When** it passes all the policy as code rules
  **Then** it is applied without per-`plan` approval, and the record identifies the version of the rules and who approved them
- **Given** a `plan` that changes identities and permissions or network, or that destroys resources
  **When** it is submitted
  **Then** it requires human approval, whatever the declared appetite

**Checklist.**
- [ ] Agent mandate with the environments and the permitted IaC actions
- [ ] Agent identity without `apply` permission outside the pipeline
- [ ] Intent declaration before each `apply`; *kill-switch* that revokes the agent's credentials
- [ ] Human approval at AP1 and always for sensitive classes
- [ ] At AP2/AP3: policy as code active, versioned and approved; record of the rules version in each `apply`

:::

**Artefacts & evidence.** Agent mandate; `plan` and `apply` logs in the pipeline; approval record (person or rules version); intent events; *kill-switch* exercise.

**⚖️ Proportionality.**
| Level | Mandatory? | Adjustments |
|---|---|---|
| L1 | Yes | When an agent requests `apply`: only through the pipeline, with human approval of the `plan` in production (or policy rules at AP2/AP3) |
| L2 | Yes | Same as L1, in staging and production, with segregation of duties |
| L3 | Yes | Same as L2 + dual approval for sensitive classes + signed `plan` |

**Integration into the SDLC.**
| Phase | Trigger | Responsible | SLA |
|------|---------|-------------|-----|
| Build | Agent generates a `plan` | DevOps / SRE | Before the `apply` |
| Release | `apply` requested by an agent | DevOps / SRE + AppSec Engineer | Approval (or rules) before the `apply` |

**Useful links.** [Policy 22 — Approval of `plan` IaC](/sbd-toe/assets/policies/policy-aprovacao-plan-iac) · [Degrees of agentification (playbook)](/sbd-toe/cross-check-normativo/exemplo-playbook/exemplo-agentic-sdlc#graus-de-agentificacao)

---

## 🛡️ SbD Principles Reinforced in IaC {#️-princípios-de-sbd-reforçados-em-iac}

### Fail Securely (Failing Securely) {#fail-securely-falhar-com-segurança}

The principle of **fail securely** in IaC establishes that resources and permissions must have **secure defaults** by default, with **explicit refusal** instead of broad permission:

**Practical implementation (US-02, US-08):**
- Resources created **without permissions**; permissions are added explicitly after justification
- Example: `aws_s3_bucket` with `block_public_acls = true` as an automatic default
- The scanner rules reject any S3 bucket **without** *server-side encryption* enabled; at L3, so do the organisation's own policies (`IAC-009`)
- Example of the organisation's own policy (L3), in Rego: `deny[msg] { input.resource == "aws_s3_bucket" }` with no encryption

**Validation checklist (reinforced in US-03, US-08):**
- [ ] Validation of secure defaults by the scanner rules; at L3, by the organisation's own policies (`IAC-009`)
- [ ] Automatic rejection of resources without minimum compliance
- [ ] Documentation of exceptions to defaults (traceable and temporary)

---

### Decoupling between Modules and Environments {#desacoplamento-entre-módulos-e-ambientes}

The principle of **decoupling** prevents circular or implicit dependencies that compromise reuse and testability:

**Practical implementation (US-02, US-04):**
- IaC modules do not contain **hardcoded** outputs of other modules
- WRONG example: `security_group_id = module.network.security_group_id` hardcoded
- RIGHT example: `security_group_id = var.security_group_id` (passed as a variable)
- Segregated environments do not contain cross-references between backend states

**Validation checklist (reinforced in US-03, US-06):**
- [ ] Linter detects hardcodes and invalid interdependencies
- [ ] Modules published with documented and typed outputs
- [ ] Automated tests validate module independence

---

## 📦 Expected Artefacts & Evidence {#-artefactos--evidências-esperadas}

Each practice leaves objective evidence, which is the basis of compliance. The table below summarises the expected outputs.

| Artefact/Evidence | Origin / US | Remarks |
|---|---|---|
| `backend.tf` + locking logs | US-01 | Proof of locking and KMS encryption |
| `plan` history with metadata | US-01 | Timestamp, author, PR/MR ID, hash |
| Directory structure per environment | US-02 | `envs/dev/`, `envs/staging/`, `envs/prod/` |
| Mandatory tags on resources | US-02 | Environment, Owner, Application, Criticality, ManagedBy |
| Evidence of minimum permissions (IAM/policies) | US-02 | `plan` outputs + validations in policy-as-code |
| Lint/security reports | US-03 | `terraform validate`, `tflint`, `tfsec`, `checkov`, etc. |
| Validation configuration in CI/CD + pre-commit | US-03 | Pipeline jobs, mandatory hooks |
| Allowlist/denylist of modules and sources | US-04 | Published and versioned policy |
| Registry of internal modules + documentation | US-04 | Versioned, with tests and review |
| Module SBOM/digest/attestation (when applicable) | US-04 | Evidence of provenance and integrity |
| `NAMING.md` + pre-commit hooks | US-05 | Naming conventions |
| Git history with a commit pattern + CHANGELOG | US-05 | Change control and audit |
| Semantic git tags and releases | US-05 | E.g.: `iac-prod-v2025.07.10` |
| PR with the `terraform plan` attached | US-06 | Human review before `apply` |
| Approval trail (roles) | US-06 | Reviewers of Policy 22 §4.2, per environment and level |
| Traceability dashboard/script | US-07 | File → resource → environment maps |
| Metadata in `locals` and tags per team/application | US-07 | Support for automatic traceability |
| Versioned policy rules | US-08 | Policy validation (`IAC-003`); the organisation's own policies at L3 (`IAC-009`) |
| Block logs, metrics and exceptions | US-08 | Active exceptions, % compliance |
| Hash of the `plan` (L2); signatures + `attestation.json` (L3) | US-09 | Mandatory gate at L2/L3 |
| Provenance verification logs before `prod` | US-09 | Automatic rejection when invalid |
| OIDC/workload identity configuration | US-10 | Ephemeral tokens, short TTL |
| Drift and correction reports | US-11 | Periodic audits per environment |
| Snapshots and rollback logs | US-12 | Recovery after failure |
| Change calendar/windows + approvals | US-13 | Operational change management |
| Exception register with TTL and countermeasures | US-14 | Controlled debt, reviews |

---

## ⚖️ L1–L3 proportionality matrix {#️-matriz-de-proporcionalidade-l1l3}

Proportionality balances cost, risk and control according to the level of each application.

| Practice | L1 (low) | L2 (medium) | L3 (high/critical) |
|---|---|---|---|
| Remote backend + locking | Recommended | Mandatory | Mandatory + reinforced audit |
| Automatic validations | Blocking (lint, scanners and policy) | Blocking (lint, scanners and policy) | Full blocking + complete coverage |
| Module governance | Pinning (whitelist recommended) | Whitelist + automatic validation | Whitelist + validation + SBOM + reinforced review |
| Environment segregation + tagging | **Mandatory (minimum)** | Mandatory + complete tagging | Mandatory + tags + OPA validation |
| Traceability and naming | Mandatory (Git history + semantic tags + release notes) | Mandatory + formal conventions | Mandatory + pre-commit + CHANGELOG |
| Formal plan review | Mandatory in production; recommended in the other environments | Mandatory | Mandatory + dual approval + change window |
| File→resource traceability | Recommended | Mandatory + documentation | Mandatory + automatic dashboard |
| Policy enforcement | Scanner rules with blocking (`IAC-003`) | Scanner rules with blocking; the organisation's own policies recommended | The organisation's own versioned policies (`IAC-009`) + formal exceptions + metrics |
| Trusted origin of modules | Pinning and documented origin mandatory (IAC-004; Policy 21 §6.1); allowlist and central repository recommended | Mandatory + pinning | Mandatory + formal provenance |
| IaC secrets management | Mandatory (no *hardcoding*; vault + secret scanning); OIDC/workload identity recommended | Mandatory (OIDC/workload identity where the platform supports it; otherwise, short-lived secret with rotation) | Mandatory (OIDC/workload identity) + JIT + audit |
| Drift detection | Recommended | Mandatory (fortnightly) | Mandatory (weekly) + alerts |
| Rollback and guardrails | Mandatory (documented and tested manual *rollback*) | Mandatory (snapshots) | Mandatory + automated rollback |
| Integrity + provenance of the `plan` | Recommended | Mandatory: hash verified before the `apply` | Mandatory: signature + attestation and automatic rejection |
| Segregation of duties in the `apply` (US-15) | Recommended; approval in production under US-06 | Approval by distinct roles + RBAC | SoD + dual approval + change window |
| Context minimisation (US-16) | Secret scanning + good practices | Automatic redaction + publication policies | + classification of outputs and controls on integrations |
| Determinism of the `plan` (US-17) | Basic pinning | + record of effective versions | + re-execution/verification and review of upgrades |
| `apply` only through the pipeline (US-18) | Documented policy + `apply` via pipeline in production | Technical blocking in staging/production | Technical blocking in all environments + audit of attempts |
| Baseline integrity (US-19) | Manual review recorded when a module/policy/template changes | Pipeline gate + review before the `apply` | Formal review with an owner + periodic review + withdrawal of obsolete modules |
| Agent that applies IaC (US-20) | `apply` only through the pipeline; human approval in production (or rules at AP2/AP3) | + staging and segregation of duties | + dual approval for sensitive classes |

---

## 📌 Final recommendations {#-recomendações-finais}

IaC security is a continuous discipline, in which the controls reinforce one another:

- Standardise backends and providers to reduce drift.  
- Adopt policy-as-code, versioned and tested, at L3 (recommended at L2).  
- Sign artefacts and apply provenance as mandatory gates in critical environments.  
- Automate the plan→review→apply cycle in pipelines with formal approval.  
- Measure compliance with metrics (drift, blocks, exceptions) and report by L1–L3.  
- Review exceptions periodically, so that they do not become permanent as hidden risks.
