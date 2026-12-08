---
id: intro
title: Secure CI/CD
description: Security practices for continuous integration and delivery pipelines, with a focus on automation, traceability and control proportional to risk
tags: [cicd, segurança, pipelines, automação, proveniência, devsecops, risco]
sidebar_position: 0
translation:
  source_locale: pt
  source_path: 010-sbd-manual/07-cicd-seguro/intro.md
  source_sha256: 3af1c5cb069580f414195af5f571bf6a1243530071275a06dd17553fde0e9e7f
  source_commit: a78f091735173a02f4cb47b1a3f6648993e899af
  target_sha256: 501b553a2736f27bb89e6feecdc046258f4aca853a3f335c0b10a3789ba22bab
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, basilar, chapter_role, cycle_iteration, deterministic, discipline, framework_source_corpus, lifecycle_phase, mapping, papel_suporte, practitioner_manual, prescriptive, provenance, risk_level, sbdtoe_sbd, traceability]
  glossary_sha256: 696dac422b4b3f4fe553cf74977a3ca9cbdcdb6428662052ab8badee77548c6b
  translated_at: 2026-12-08T12:46:31Z
  stamped_at: 2026-12-08T12:46:31Z
  reviewed_by: null
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="operacional" title="Capítulo Operacional">

This chapter is considered **operational** in the *Security by Design - Theory of Everything (SbD-ToE)* model.
Its function is to **apply, automate and validate** the practices defined in the foundational chapters, guaranteeing their continuous and measurable execution.

The operational chapters implement SbD-ToE in specific technical contexts. These chapters translate the foundational prescriptions into practices of **verifiable execution**, promoting the **continuous integration of security** throughout the software lifecycle.

</ChapterTypeCallout>

# Secure CI/CD

Continuous integration and delivery (CI/CD) pipelines are the path the code travels through, where artefacts are built and validations are applied, and through which versions are promoted to production. If a pipeline is compromised, all the applications and services that depend on it inherit that risk.

For that reason, pipeline security is part of product security: protecting the source code and the application runtime is not enough, because it is the pipeline that takes everything else to production, and it has to do so in an intact and auditable way.

SbD-ToE establishes here a prescriptive body for pipelines: how they must be designed, governed and audited to resist attacks and prevent failures.

> **Canonical note.**  
> A pipeline may automate execution and produce signals (results, scores, recommendations), but it does not replace human decision in irreversible actions (promotion, deploy, gate bypass). With AP3 appetite declared and its preparation in place, the human decision in a promotion or a deploy that the tested automatic *rollback* undoes is the approval of the criteria under which the pipeline promotes; gate bypass and what is irreversible in fact always stay human ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite)).  
> Likewise, a plausible output is not empirical evidence: evidence means observable execution (logs, *run ids*, *exit codes*, artefacts) and verifiable traceability.

---

## 🧭 What it covers technically {#-o-que-cobre-tecnicamente}

CI/CD security spans technical and organisational domains:

- **Definition and versioning of pipelines** (YAML, scripts, templates)  
- **Execution environments**: runners, agents and build containers  
- **Management of secrets and credentials** used in jobs  
- **Integration of security scanners** (SAST, IaC, secrets, containers, SBOM)  
- **Artefact signing and provenance** to guarantee integrity  
- **Promotion policies and gates proportional to risk**  
- **End-to-end traceability** commit → pipeline → release  
- **Reproducibility and operational determinism** sufficient for audit and incident investigation (including recording of the effective configuration used in the execution, without exposing sensitive data)

---

## 📌 What must be done {#-o-que-deve-ser-feito}

For CI/CD pipelines to be trustworthy and auditable, the organisation must:

1. **Harden and isolate runners** per project, application or risk level.  
2. **Integrate automatic scanners** in phases proportional to the expected impact, ensuring that the results correspond to real and observable execution.  
3. **Prohibit static secrets** in the code and in the pipeline, with injection from a vault or from protected platform variables (`CIC-003`) and masked logs; OIDC and short-lived tokens by level, in accordance with Policy 18.  
4. **Verify integrity and record provenance** of artefacts and releases before promotion: hash verified at L1, signature mandatory from L2 (Policy 17 §4.2).  
5. **Enforce promotion gates** configured by risk classification (L1, L2, L3), keeping an explicit separation between *automatic signal* and *promotion decision*.  
6. **Record exceptions** in a formal, temporary and auditable way, with a defined owner, deadline and compensations.  
7. **Guarantee complete traceability** to support audits and incident response (commit → pipeline execution → artefact → release).  
8. **Minimise context exposure** in logs, intermediate artefacts and external integrations, treating any system outside the organisation's direct control as a dependency and a potential exfiltration channel.

---

## ⚙️ How it must be done {#️-como-deve-ser-feito}

The technical mechanisms that make it possible to implement these practices include:

- Versioning of pipelines in Git repositories with review through PR  
- Use of ephemeral, unprivileged and segregated runners  
- Integration of scanners for code, dependencies, IaC and containers, and of artefact signing tools  
- Configuration of OIDC and short TTL for secrets, eliminating *long-lived* keys  
- Automatic signing of artefacts and provenance in accordance with SLSA  
- Structured retention of logs, metadata and commit→pipeline→release correlations  
- Controlled recording of the effective execution configuration (without sensitive data), supporting reproducibility and audit  
- Control of logging and *debug* (temporary and auditable activation), preventing exposure of secrets, sensitive data or intellectual property

---

## 📆 When to apply {#-quando-aplicar}

The discipline of Secure CI/CD accompanies the whole life of the project and must be applied:

- **From the start of a new pipeline**, even in MVPs  
- **Whenever releases are promoted** to higher environments (in particular when the action is irreversible)  
- **When runners, tooling, gates or secrets are changed**  
- **When any external dependency is integrated** into the pipeline (scanners, services, repos, registries, etc.)  
- **In regular audits**, to ensure traceability, reproducibility and compliance  

---

## 👥 Who is involved {#-quem-está-envolvido}

CI/CD security depends on complementary roles:

| Role/Function              | Main contribution |
|---------------------------|----------------------|
| **Developer**             | Develop pipelines, react to findings and maintain code quality |
| **DevOps / SRE**          | Harden runners, manage automation and apply operational controls |
| **AppSec Engineer**       | Define policies, scanner thresholds and gates by risk |
| **GRC / Compliance** + **Auditors** | Verify traceability, exceptions and organisational compliance |

---

## 🎯 What for {#-para-quê}

- **Prevent supply chain attacks** exploiting insecure pipelines or runners  
- **Protect critical artefacts**, ensuring that only trustworthy code is promoted  
- **Provide organisational trust**, demonstrating traceability to managers, auditors and regulators  
- **Enable fast and secure releases**, without compromising integrity or compliance  

---

## 📜 Relevant Organisational Policies {#-políticas-organizacionais-relevantes}

| Organisational policy         | Mandatory | Application | Minimum content |
|---------------------------------|-------------|-----------|-----------------|
| [Secure CI/CD Policy](/sbd-toe/assets/policies/policy-cicd-seguro)        | Yes         | All projects | Review through PR, secure runners, mandatory scanners, secrets management, signing/provenance |
| [Secrets Management Policy](/sbd-toe/assets/policies/policy-gestao-segredos)  | Yes         | DevOps / SRE, AppSec Engineer | OIDC/short TTL, prohibition of static secrets, periodic rotation |
| [Traceability and Audit Policy](/sbd-toe/assets/policies/policy-rastreabilidade)     | Yes         | GRC / Compliance, Auditors | Correlated commit→pipeline→release logs, minimum retention, immutable export |
| [Security Exception Management Policy](/sbd-toe/assets/policies/policy-gestao-excecoes)      | Yes         | AppSec Engineer, GRC / Compliance | Formal record, approvals, deadline and compensations |
| [Application Risk Classification Policy](/sbd-toe/assets/policies/policy-classificacao-risco) | Yes         | All classified applications (`CLA-001`) | Mapping between risk level and minimum controls required in the pipeline |

The relevant organisational policies are described in the Manual's Policies Annex, including: Secure CI/CD, Secrets Management, Traceability and Exceptions.

---
