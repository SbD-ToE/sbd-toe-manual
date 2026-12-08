---
id: policy-iac-seguro
title: Secure IaC Policy
description: Organisational policy that defines the security requirements for the definition, validation, execution and maintenance of Infrastructure as Code (IaC), including configuration scanning, policy-as-code, environment separation, drift control, approved modules and plan signing, proportional to the criticality level (L1, L2, L3).
tags: [policy, IaC, Terraform, Pulumi, tfsec, checkov, OPA, policy-as-code, drift, módulos, assinatura, cap08, L1, L2, L3, governance, infraestrutura]
grupo: infraestrutura
sidebar_position: 21
translation:
  source_locale: pt
  source_path: 020-assets/policies/21_policy-iac-seguro.md
  source_sha256: bf0ca19fa5a8f1794313c0feddb0a93b3875e8eb27d5c182362f2ae7f98a9db7
  source_commit: 76b41b458ff18814915b56b482c37af2ae6465b7
  target_sha256: fa1fd9cea53a4657ee2cc6fba4df5c6678489a5bee16d29d0f41030f1236438f
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, cycle_iteration, framework_source_corpus, lifecycle_phase, practitioner_manual, requirement_runtime, sbdtoe_sbd, traceability, validation_evaluation]
  glossary_sha256: ecd53498f823c203ba2d1f1bbc6d567b9d66ef95eca0b82734cae6f66172431d
  translated_at: 2026-12-08T12:48:59Z
  stamped_at: 2026-12-08T12:48:59Z
  reviewed_by: null
---

# Secure IaC Policy

## 1. Objective {#1-objetivo}

This policy defines the security requirements applicable to the **design, validation, execution and maintenance of Infrastructure as Code (IaC)** in all environments managed by the organisation.

IaC defines the foundation on which software runs, and a configuration error in IaC is an infrastructure vulnerability with potential impact on every system that shares it. Permissive security groups, IAM roles with excessive access, public buckets and disabled encryption are recurring errors in unreviewed IaC.

The objective of this policy is to ensure that:

- IaC is treated as critical software: reviewed, tested, signed and audited
- Insecure configurations are detected automatically before any apply
- Policy-as-code enforces guardrails that do not depend on individual human review
- Manual changes to the real state of the infrastructure (drift) are detected and corrected
- External IaC modules are assessed, versioned and approved before adoption

---

## 2. Scope {#2-âmbito}

This policy applies to all infrastructure defined as code, regardless of the tool used (Terraform, OpenTofu, Pulumi, CloudFormation, Bicep, Ansible, etc.) and of the environment (public, private or hybrid cloud, Kubernetes, etc.).

---

## 3. Principles of secure IaC {#3-princípios-de-iac-seguro}

| Principle | Practical application |
|---|---|
| **IaC as code** | Versioned, reviewed, tested and audited with the same rigour as application code |
| **Principle of least privilege** | IAM roles and policies with the minimum permissions for the function; no wildcards in prod |
| **Environment separation** | Segregated environments, with separate state and distinct credentials; no cross-references between backends |
| **Infrastructure immutability** | Changes via pipeline - not manual; manual changes are drift and must be reverted |
| **Fail secure** | Default configurations are the most restrictive; explicit permissions for what is needed |
| **No hardcodes** | Secrets, IPs and sensitive references never hardcoded; passed as variables or via a vault |

---

## 4. Mandatory automated validation {#4-validação-automática-obrigatória}

### 4.1 Linting and syntax validation {#41-linting-e-validação-de-sintaxe}

Run on every PR with IaC changes, before any plan or apply:

- [ ] Formatting checked (`terraform fmt`, or the equivalent for each tool)
- [ ] Syntax validated (`terraform validate`, or equivalent)
- [ ] Best-practice linter (`tflint`, or equivalent)

### 4.2 Security scanning {#42-scanning-de-segurança}

| Gate | L1 | L2 | L3 |
|---|---|---|---|
| IaC configuration scanner (tfsec, checkov, kics, terrascan) | Blocks High/Critical | Blocks High/Critical | Blocks Medium+ |
| Own versioned policies (policy-as-code, §4.3) | Recommended | Recommended | Mandatory (`IAC-009`) |
| Validation of minimum IAM permissions | Recommended | Mandatory | Mandatory |
| Detection of hardcoded secrets | Mandatory | Mandatory | Mandatory |

### 4.3 Policy-as-code {#43-policy-as-code}

At L1 and L2, the policy validation that `IAC-003` requires is done with the rules of the configuration scanners (§4.2), which already cover the most common cases. At L3, the organisation codifies its own infrastructure security policies as versioned, automatically verifiable rules (`IAC-009`); at L2, this is recommended. Where they exist, these policies meet the following:

- [ ] Policies covered include (examples): no public buckets, mandatory encryption at rest, security groups without unrestricted 0.0.0.0/0 access, mandatory tags on all resources
- [ ] Policies versioned and approved by an AppSec Engineer
- [ ] A policy failure blocks the apply regardless of human review
- [ ] Compliance reports exported per environment

---

## 5. Environment separation {#5-separação-de-ambientes}

| Requirement | L1 | L2 | L3 |
|---|---|---|---|
| Environments in separate directories/workspaces | Mandatory (`IAC-002`) | Mandatory | Mandatory |
| Separate remote state per environment (no state shared between dev/prod) | Mandatory for production; recommended for the others | Mandatory | Mandatory |
| Distinct credentials per environment | Mandatory for production (Policy 25 §6); recommended for the others | Mandatory | Mandatory |
| No cross-references between backends of different environments | Recommended | Mandatory | Mandatory |
| State encrypted at rest | Recommended | Mandatory | Mandatory |
| State locking for concurrent operations | Recommended | Mandatory | Mandatory |

---

## 6. External modules and internal catalogue {#6-módulos-externos-e-catálogo-interno}

### 6.1 Assessment of external modules {#61-avaliação-de-módulos-externos}

IaC modules from external sources (e.g. Terraform Registry, public GitHub) must be assessed before adoption:

- [ ] Origin verified (recognised maintainer, active repository)
- [ ] No known vulnerabilities in the version to be adopted
- [ ] Compatible licence
- [ ] Version fixed (pinning), with no `latest` or ranges in production

### 6.2 Internal catalogue of approved modules {#62-catálogo-interno-de-módulos-aprovados}

At L2/L3, the organisation must maintain a catalogue of approved internal IaC modules:

- [ ] Modules versioned with a changelog
- [ ] Modules with documented and typed outputs
- [ ] Formal approval before publication (AppSec Engineer + DevOps/SRE); publishing a version of a shared module is a sensitive class and always stays under appetite AP1 ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis))
- [ ] New or changed modules subject to review and scanning before publication
- [ ] Projects reference modules from the internal catalogue, not local copies
- [ ] At L3, formal periodic review of modules and templates, with date, owner and findings, and withdrawal of obsolete or vulnerable modules (`IAC-013`)

---

## 7. Plan review and approval {#7-revisão-e-aprovação-de-plan}

Before any apply in staging or production environments:

| Requirement | L1 | L2 | L3 |
|---|---|---|---|
| Plan generated in the pipeline (not locally) | Mandatory in production; recommended in staging | Mandatory | Mandatory |
| Readable plan output attached to the PR | Mandatory in production; recommended in staging | Mandatory | Mandatory |
| Plan reviewed before apply by the reviewers of Policy 22 §4.2 | Mandatory in production; recommended in staging | Mandatory | Mandatory |
| Plan reviewed by an AppSec Engineer (security impact) | Not applicable | Mandatory in production; recommended in staging (Policy 22 §4.2) | Mandatory |
| Plan integrity verified before apply and plan not reusable across environments (`IAC-010`) | Not applicable | Mandatory (hash) | Mandatory (signed plan) |
| Apply blocked without explicit approval in staging/prod | Mandatory in production; recommended in staging (Policy 22 §2) | Mandatory | Mandatory (dual approval) |

The plan review must validate:
- [ ] No resources being unexpectedly destroyed
- [ ] No unplanned changes to security groups, IAM roles or policies
- [ ] Changes confined to the scope of the PR

---

## 8. Drift detection and correction {#8-deteção-e-correção-de-drift}

Manual changes to the real infrastructure create a divergence (drift) from the state defined in IaC. This state is unacceptable at L2/L3:

| Requirement | L1 | L2 | L3 |
|---|---|---|---|
| Scheduled drift detection job | Recommended (monthly) | Mandatory (fortnightly) | Mandatory (weekly; drift resolved within ≤ 7 days, KPI `IAC-K02`) |
| Drift report per environment generated and archived | Recommended | Mandatory | Mandatory |
| Critical drift in production triggers an immediate alert | Recommended | Mandatory | Mandatory |
| Drift correction via PR with approval (never manual) | Recommended | Mandatory | Mandatory |

:::warning
Direct manual changes to production infrastructure, outside the IaC pipeline, are treated as non-compliance at L2/L3 and must be recorded as an incident. The resulting drift must be corrected by the pipeline, not legitimised retroactively.
:::

---

## 9. Mandatory resource tagging {#9-tagging-obrigatório-de-recursos}

All resources created by IaC must carry mandatory tags that enable traceability:

| Tag | Description |
|---|---|
| `Environment` | dev / staging / prod |
| `Owner` | Responsible team or product |
| `Application` | Application identifier |
| `Criticality` | L1 / L2 / L3 |
| `ManagedBy` | terraform / pulumi / etc. |

Tagging compliance must be verified automatically at L2/L3, by scanner rules or by policy-as-code.

At L2 and L3, for any provisioned resource it must be possible to identify the source IaC file, the environment and the pipeline that created it, with evidence available for audit (`IAC-008`).

---

## 10. Expected artefacts {#10-artefactos-esperados}

| Artefact | Description | Retention |
|---|---|---|
| `backend.tf` + locking logs | Remote state configuration and locking evidence | While active |
| Lint and scanning reports | Output of tfsec, checkov, etc., per PR | 30 days (L1), 90 days (L2), 1 year (L3) (Policy 06 §10) |
| Policy-as-code reports | Policy compliance per environment | 30 days (L1), 90 days (L2), 1 year (L3) (Policy 06 §10) |
| Plan history with metadata | Timestamp, author, PR/MR ID | 1 year (L2/L3; the Manual's choice) |
| Drift reports | Per environment, per audit cycle | 1 year (L2/L3; the Manual's choice) |
| Catalogue of approved modules | Active version + changelog | History |

---

## 11. Responsibilities {#11-responsabilidades}

| Role | Responsibility |
|---|---|
| Developer / DevOps | Write IaC and submit it for review; fix scanning findings; reference modules from the catalogue |
| DevOps / SRE | Manage state backends; configure the IaC pipeline; run drift detection; manage the module catalogue |
| AppSec Engineer | Define policy-as-code policies; approve modules; review plans with security impact; manage exceptions |
| GRC / Compliance | Audit compliance reports; verify drift; validate artefact retention |

---

## 12. Review and audit of this policy {#12-revisão-e-auditoria-desta-política}

This policy must be reviewed annually or after any of the following events:

- An incident originating from an insecure IaC configuration or undetected drift
- Adoption of a new IaC tool or a new cloud provider
- A change to the scanning or policy-as-code tools

---

## 13. Normative and technical references {#13-referências-normativas-e-técnicas}

| Reference | Relevance |
|---|---|
| SbD-ToE Ch. 08 - IaC and Infrastructure | Principles, user stories, artefacts, lifecycle |
| IaC Plan Approval Policy (`22_policy-aprovacao-plan-iac.md`) | Detailed plan review and approval process |
| Secure CI/CD Policy (`17_policy-cicd-seguro.md`) | IaC validation pipeline |
| Secrets Management Policy (`18_policy-gestao-segredos.md`) | Secrets in IaC and providers |
| tfsec / checkov / kics | IaC scanning tools |
| OPA / Rego / Sentinel / Conftest | Policy-as-code tools |
| CIS Benchmarks (AWS, Azure, GCP) | Reference controls for cloud infrastructure |
| NIST SP 800-190 | Application Container Security Guide (applicable to container IaC) |
| SLSA Framework | Build integrity - applicable to IaC artefacts |
