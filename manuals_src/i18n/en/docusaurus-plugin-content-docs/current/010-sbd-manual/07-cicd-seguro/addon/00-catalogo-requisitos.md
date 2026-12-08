---
id: catalogo-requisitos-cicd
title: Secure CI/CD Requirements Catalogue
description: Canonical catalogue of security requirements for continuous integration and delivery pipelines (CIC-001 to CIC-010), with applicability by risk level and acceptance criteria for pipeline design, secrets management, runner isolation, artefact integrity and security gates.
requirement_class: dominio
tags: [tipo:catalogo, classe:dominio, tema:cicd, CIC, pipeline, rastreabilidade, L1, L2, L3, runners, segredos, proveniencia, gates, auditoria]
sidebar_position: 0
translation:
  source_locale: pt
  source_path: 010-sbd-manual/07-cicd-seguro/addon/00-catalogo-requisitos.md
  source_sha256: 08557a5219b1ea95b33601c119541837324b8c72e026b90f1b3f942ccfe0e0d0
  source_commit: 775b4a65bc25d3f5dabfc736d92adaddd96bda9b
  target_sha256: 8687d5b0e34ee619bcd59a8edf4738eb5c82393dbbc8b4677743cd4ce0daea1f
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, cycle_iteration, framework_source_corpus, mapping, papel_suporte, practitioner_manual, provenance, requirement_runtime, risk_level, sbdtoe_sbd, traceability, validation_evaluation]
  glossary_sha256: c4d217b90b5dd9c05539bbf81517a6d6632ba8595dc4e5f1b3e090488d282f67
  translated_at: 2026-12-08T12:46:17Z
  stamped_at: 2026-12-08T12:46:17Z
  reviewed_by: null
---

<!--template: sbdtoe-addon -->

# Secure CI/CD Requirements Catalogue

## Scope: the pipeline as an engineering product with its own risk {#âmbito-o-pipeline-como-produto-de-engenharia-com-risco-próprio}

This catalogue covers **security requirements that apply to the design, operation and audit of CI/CD pipelines** - treating the pipeline as a critical engineering product that, if compromised, compromises all the software that passes through it.

Pipelines are today the frontier where code, credentials, artefacts and promotion decisions converge. An insecure pipeline is not merely a process risk: it is an attack vector against the whole delivery chain. These requirements establish the minimum controls for the pipeline to be **sound, traceable, auditable and resistant to tampering**.

For the complete mapping of all SbD-ToE requirements catalogues by technical domain, canonical prefix and owner, see [Ch. 02 - Catalogue Mapping](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#mapeamento-de-catalogos).

> **On curation:** Consolidated from OSC&R (CI/CD Attack Framework), the CISA Top 10 CI/CD Security Risks, SLSA (Supply Chain Levels for Software Artefacts), NIST SSDF (PW.5, PW.6), the OWASP Top 10 CI/CD Security Risks and established practices for GitHub Actions, GitLab CI, Azure DevOps and Jenkins. It must be adapted to the CI/CD platform in use and reviewed with each pipeline architecture cycle.

For project instantiation and the operational nomenclature (`SEC-Lx-CIC-CODIGO`), see [Taxonomy and Traceability](/sbd-toe/sbd-manual/requisitos-seguranca/addon/taxonomia-rastreabilidade).

---

## Conventions {#convenções}

| Symbol | Meaning |
|---------|-------------|
| ✔ | Mandatory requirement at this level |
| - | Not applicable or not mandatory at this level |

The levels are cumulative: L3 includes all L1 and L2 requirements; L2 includes all L1 requirements.

---

## CIC Catalogue - Secure CI/CD {#catálogo-cic---cicd-seguro}

Requirements that guarantee that the integration and delivery pipeline is designed, operated and audited with controls proportional to the risk of the software it processes.

| ID | Name | L1 | L2 | L3 | Acceptance criterion |
|----|------|:--:|:--:|:--:|----------------------|
| CIC-001 | Pipelines as code, versioned and subject to review | ✔ | ✔ | ✔ | Pipeline definition in versioned files in the repository (YAML, HCL, etc.); changes subject to a pull request with review; no pipelines managed manually outside version control. |
| CIC-002 | Triggers controlled and restricted to authorised sources | ✔ | ✔ | ✔ | Runs triggered only by events from authorised sources (protected branches, signed tags, approved merges); runs originating in external forks disabled or mediated by manual approval. |
| CIC-003 | Secure management of secrets in the pipeline | ✔ | ✔ | ✔ | Secrets injected via a vault or environment variables protected by the platform; no secrets in pipeline YAML, logs or versioned files; masking of sensitive values active in logs; no credentials shared between pipelines of different applications: each pipeline uses its own credentials. |
| CIC-004 | Mandatory security gates before promotion between environments | ✔ | ✔ | ✔ | Security validation stages (SAST, SCA, lint, secrets scan) configured as blocking; promotion of artefacts between environments requires explicit human approval for irreversible actions; no automated bypass. Under appetite AP3, a promotion that the tested automatic *rollback* undoes is not irreversible and follows the pre-approved criteria of `CIC-011`; actions that are irreversible in fact always stay at AP1 ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)). |
| CIC-005 | Complete traceability of each pipeline run | ✔ | ✔ | ✔ | Each run identifiable by a unique ID; logs retained for the period defined in policy; possible to reconstruct what ran, when, with which inputs, with which result and who approved. |
| CIC-006 | Isolation of runners and execution environments | - | ✔ | ✔ | Runners without direct access to production data or credentials; execution in ephemeral or isolated environments; no sharing of persistent state between jobs from different repositories. |
| CIC-007 | Verifiable integrity and provenance of the artefacts produced | - | ✔ | ✔ | Artefacts digitally signed or with a verifiable hash generated at build time; provenance (commit SHA, pipeline run ID, build environment) associated with the artefact and verifiable before promotion. |
| CIC-008 | Separation of responsibilities between build, test and deploy | - | ✔ | ✔ | Distinct jobs for the build, test and deploy phases; no unnecessary cross-permissions between stages; identity and scope of credentials per stage documented and enforced. |
| CIC-009 | Pipeline credentials with minimum scope and defined rotation | - | ✔ | ✔ | Tokens and credentials used by the pipeline with the minimum necessary scope; periodic rotation defined and evidenced. The prohibition on credentials shared between pipelines of different applications applies at every level and is in `CIC-003`. |
| CIC-010 | Protection against execution of unauthorised code on runners | - | - | ✔ | Runners with strong isolation (ephemeral containers, disposable VMs); no access to the Docker socket by non-privileged jobs; no privilege escalation capabilities; logs of blocked attempts available. |
| CIC-011 | Promotion between environments attributable to an identified owner | - | ✔ | ✔ | Each promotion between environments is attributable to an identified person: whoever decided it or, when it promotes automatically, whoever approved the criteria under which it promotes. The record identifies the person (not merely a role or service account), the criterion applied and the evidence assessed. Automatic promotion requires **deterministic, versioned and pre-approved** criteria, and the level of autonomy declared when the promotion is executed by an agent; the output of a probabilistic model does not constitute a promotion criterion. |

---

## Explanatory notes {#notas-explicativas}

- **CIC-001**: Pipeline as code is a necessary condition for traceability and review - a pipeline that can only be edited in the platform UI is unauditable by definition.
- **CIC-002**: The risk of pipeline poisoning via forks (e.g. GitHub Actions pull_request_target) is an established vector; triggers from pull requests of external forks must be treated as untrusted by default.
- **CIC-003**: The confidentiality of secrets must be preserved even when the pipeline fails or aborts; secrets must never appear in debug outputs or in generated artefacts.
- **CIC-004**: "Human approval for irreversible actions" includes: promotion to production, deploy, publication to a public registry, and any operations that modify external state and cannot be reverted automatically. Under appetite AP3, the promotion and the deploy that the tested automatic *rollback* undoes follow the rule of `CIC-011`; publication to a public registry and non-revertible operations stay at AP1.
- **CIC-003 and CIC-009**: Not sharing credentials between pipelines of different applications costs little and prevents the compromise of one pipeline from giving access to the others; that is why it is mandatory from L1, in `CIC-003`, as Policy 18 §3 already requires. `CIC-009` adds, from L2, minimum scope and evidenced rotation, which carry an operational cost.
- **CIC-007**: Reference tools: Sigstore/Cosign for signing, SLSA Provenance Generator, GitHub Artifact Attestations, in-toto framework. Provenance must be verified downstream, not only generated. At L1, where `CIC-007` does not apply, the integrity of the artefact before promotion to production is verified by hash, through [`DPL-002`](/sbd-toe/sbd-manual/deploy-seguro/addon/catalogo-requisitos-deploy) (Ch. 11) and through Policy 17 §4.2.
- **CIC-010**: Access to the Docker socket by pipeline jobs is a frequently underestimated privilege escalation vector - a job with access to the socket has effective control of the host.
- **CIC-011**: requires each promotion to be attributable, without requiring human presence at each one. A pipeline that promotes on its own under deterministic, versioned and pre-approved criteria meets the requirement: it answers who approved the criteria, and the autonomy level (A0–A4) declares the risk appetite. The requirement excludes promotion with no one to whom it can be imputed and decision by probabilistic output, which is not a criterion. It complements `CIC-004`: `004` requires the gate and human approval for irreversible actions, `011` requires that it be recorded to whom it is imputable, and extends this to reversible promotions; for production, the same follows from `DPL-001`. At L1, the run traceability of `CIC-005` is considered sufficient. When the promotion is executed by an agent, the A0–A4 scale and `REQ-AGN-002` also apply to it; a deterministic pipeline without an agent has no autonomy level to declare and complies by way of the criteria. The complete model (appetite levels, required preparation, sensitive classes and invariants) is in the [automation annex](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite).

---

> For secure pipeline design and trigger control, see [Secure Pipeline Design](./design-seguro-pipelines).
> For secure management and injection of secrets, see [Secrets Management in the Pipeline](./gestao-segredos-pipeline).
> For runner isolation, see [Runner Isolation](./isolamento-runners).
> For artefact integrity and provenance, see [Integrity and Provenance](./integridade-proveniencia).
> For pipeline policies and gates, see [Policies and Gates](./politicas-gates-pipeline).
