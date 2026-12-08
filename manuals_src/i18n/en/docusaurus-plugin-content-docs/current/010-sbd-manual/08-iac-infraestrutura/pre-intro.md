---
id: pre-intro
title: Rationale
description: Why this chapter is exceptional, which sources support the IaC requirements catalogue and how to create/adapt the organisational catalogue
tags: [iac, rationale, requisitos, catálogo, segurança, pipelines, terraform, kubernetes, cloud]
sidebar_position: -1
translation:
  source_locale: pt
  source_path: 010-sbd-manual/08-iac-infraestrutura/pre-intro.md
  source_sha256: be3f5ad804fc4004229a497ae4c30743513605c7ed6fd1bc4cf9fa6e945c986e
  source_commit: 171167c28dc2ffd12b4ddeb24a7e389c440c64c1
  target_sha256: d6d88dfbbbcdfcc69036de5596f48403204bbff9aef5c7be3bfeb06651b2dc00
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, cycle_iteration, discipline, lifecycle_phase, mapping, prescriptive, provenance, requirement_runtime, sbdtoe_sbd, traceability, transversal]
  glossary_sha256: 11a94fa7f1d14a393f9ce2490f2e10b5b49eba07cf5d4f53291071d7e847de1a
  translated_at: 2026-12-08T12:46:47Z
  stamped_at: 2026-12-08T12:46:47Z
  reviewed_by: null
---

# Rationale - IaC Requirements Catalogue

## 🧠 Why this chapter is exceptional {#-porque-este-capítulo-é-excecional}

This chapter is different from the others. Ch. 02 - Security Requirements defines a common base applicable to any software; here a specialised technical catalogue is presented (the IaC requirements), covering risks and controls specific to Infrastructure as Code (IaC): state integrity, automatic validations in *plan/apply*, the composition of environments, file→resource→environment traceability and enforcement in the pipeline.

Each IaC requirement gives rise to its own user story, so that coverage is complete and auditable.

---

## 🔑 Fundamental points of the exceptionality {#-pontos-fundamentais-da-excecionalidade}

### a) Different lifecycle and teams {#a-ciclo-de-vida-e-equipas-diferentes}

IaC projects have a lifecycle distinct from application projects. Normally:

- **Architecture/Infra/Platform** maintain the IaC, defining clusters, network, permissions, storage, etc.  
- **Application Development Teams** use that infrastructure to put software into production, but do not control its base configuration.

For this reason, this chapter is aimed above all at those who build and govern the infrastructure, as well as those who develop applications.

### b) IaC is also software {#b-iac-também-é-software}

An IaC project is a software project, and must therefore comply with the cross-cutting controls already defined in SbD-ToE:

- Risk classification (Ch. 01)  
- Threat modelling (Ch. 03)  
- Secure pipelines (Ch. 07)  
- Dependency and SBOM management (Ch. 05)  
- Automatic validations (linters, SAST for IaC)  
- Governance and audit (Ch. 14)

⚠️ The difference is that an error in IaC affects all the applications that depend on that infrastructure, and not just one. For this reason, IaC must be treated with the same discipline applied to the code it serves.

---

## 📚 Technical sources underpinning the catalogue {#-fontes-técnicas-que-fundamentam-o-catálogo}

The IaC requirements catalogue results from the synthesis of normative sources and market practices, among them:

- **CIS Benchmarks** (AWS, Azure, GCP, Kubernetes, Docker, Terraform)  
- **Kubernetes** (Pod Security Standards, Network Policies, Admission Control, Audit Logging)  
- **NIST SP 800-53** and **NIST SP 800-190**  
- **Cloud Security Alliance - CCM**  
- **ISO/IEC 27001** (Annex A: change control, least privilege, segregation of duties)  
- **SSDF (NIST 800-218)** and **SLSA** (supply chain)  
- **Market practices** (Terraform, Pulumi, OPA, Sentinel, Kyverno)

---

## 🧩 Relationship with Ch. 02 - Security Requirements {#-relação-com-o-cap-02---requisitos-de-segurança}

- The IaC requirements **complement** the security requirements of Ch. 02.  
- Wherever possible, direct traceability is established:  

| IaC Requirement | Objective | Ch. 02 Mapping | Note |
|---------------|----------|--------------------|------|
| IAC-001 Remote backend with locking | State integrity | SEC-CFG-STATE | Use of S3+DynamoDB+KMS |
| IAC-003 Automatic validations | Avoid bad practices | SEC-VAL-SHIFTLEFT | `tflint`, `tfsec`, `OPA` in PR |
| IAC-007 `plan` review | Formal change control | SEC-CRL-PR | `plan` attached to PR; approval gate |
| IAC-010 Signing/Provenance | Supply chain | SEC-SUPPLY-PROV | Signing + verified provenance |

---

## 🧱 How to adapt the organisational catalogue {#-como-adaptar-o-catálogo-organizacional}

The catalogue published here (`IAC-001` to `IAC-010`) is a prescriptive baseline, which each organisation must adapt to its own reality following this methodology:

1. Inventory the *stacks* and *providers* used  
2. Classify risks (L1–L3)  
3. Select applicable requirements  
4. Define thresholds/gates (High/Critical failures block at L1 and L2; Medium or higher at L3: Policy 21 §4.2)  
5. Specify expected evidence (logs, `plan`, SBOM, signatures)  
6. Automate validations (linters, policies, provenance)  
7. Govern exceptions (register, deadline, compensations, dual approval at L3)  
8. Audit and improve continuously (scorecards, drift metrics, blocked failures)  

---

## 🧾 Why user stories per requirement {#-porquê-user-stories-por-requisito}

Unlike other chapters, this one works requirement by requirement, beyond the macro practices. Each IaC requirement becomes its own user story, because this:

- Guarantees that no requirement is forgotten  
- Allows direct integration into the backlog (reusable cards)  
- Ensures requirement → evidence → practice traceability  
- Facilitates L1–L3 proportionality requirement by requirement

---

## ⚖️ L1–L3 proportionality (principles applied to IaC) {#️-proporcionalidade-l1l3-princípios-aplicados-a-iac}

| Domain | L1 (low) | L2 (medium) | L3 (critical) |
|---------|------------|------------|--------------|
| Automatic validations | Block High/Critical (Policy 21 §4.2) | Block High/Critical | Block Medium+ |
| `plan` approval (appetite AP1; under AP2/AP3, [Policy 22 §2](/sbd-toe/assets/policies/policy-aprovacao-plan-iac#2-âmbito-e-obrigatoriedade), with a sample of plans and, in L3, rules approved by two people) | Mandatory in production; recommended in the other environments | Mandatory | Mandatory + dual approval |
| Remote backend/state | Recommended | Remote with locking | Remote + monitoring and break-glass |
| Module origin | Pinning mandatory (Policy 21 §6.1) | Pinning mandatory | Allowlist + formal review + SBOM |
| Integrity/provenance of the `plan` | Recommended | Mandatory (hash verified, `IAC-010`) | Mandatory: signature + attestation and automatic rejection |

---

## 📦 Expected evidence {#-evidências-esperadas}

- Repo structure per environment; `backend.tf`  
- Pipelines with lint/security/policies in PR and main  
- `terraform plan` attached to PR, approved before `apply`  
- Exception register with deadline and compensations  
- SBOM of modules/providers  
- Signatures + provenance (SLSA)  
- Correlated commit→pipeline→apply logs  
- Compliance and drift dashboards  

---

## 🚫 Frequent anti-patterns in IaC {#-anti-padrões-frequentes-em-iac}

The most dangerous and recurring anti-patterns are:

- **Terraform local state without locking** → concurrent corruption  
- **Direct apply to production without an approved plan** → untraceable changes  
- **External modules pinned to a branch (`main`)** → supply chain risk  
- **Absence of network policies/admission control** → expanded attack surfaces  
- **Secrets hardcoded in IaC variables** → accidental exposure  
- **Lack of SBOM/artefact signing** → untrustworthy builds and deploys  

---

## 🏛️ Governance and metrics {#️-governação-e-métricas}

The catalogue has to be governed and measured. The following is recommended:

- **Ownership**: Architecture/Platform + AppSec  
- **Periodic review**: quarterly, of the IaC requirements catalogue  
- **KPIs/KRIs**:  
  - % of PRs with `plan` approved before `apply`  
  - Scanner coverage in IaC  
  - % of pinned/validated modules  
  - No. and average age of active exceptions  
  - Drift detected and time to correction  

---

## 📌 How to read this chapter {#-como-ler-este-capítulo}

1. Read this Rationale to understand the exceptionality and methodology.  
2. Proceed to `intro.md` for the framing, roles and policies.  
3. Use `aplicacao-lifecycle.md` for practical integration into the SDLC.  
4. Consult `20-checklist-revisao.md` for operational control.  
5. Review examples and templates in the `addon/` directory.

The chain is: requirements → user stories → evidence → proportionality → audit. It is this chain that gives IaC the same rigour as any other critical software artefact.

---
