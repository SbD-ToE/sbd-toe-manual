---
id: policies-relevantes
title: Policies
description: Organisational policies needed to frame and reinforce governance and security in the use of Infrastructure as Code (IaC)
tags: [políticas, infraestrutura como código, cloud, devsecops, pipelines, configuração segura]
sidebar_position: 60
translation:
  source_locale: pt
  source_path: 010-sbd-manual/08-iac-infraestrutura/policies-relevantes.md
  source_sha256: c0e7a47591e3b9a0e1d1389ccb78a55e3a26fc8b84ad4e38686c03b3f3ea16ad
  source_commit: 171167c28dc2ffd12b4ddeb24a7e389c440c64c1
  target_sha256: 1f7435019c52fc7622bbe563a96a7234b136311b902342c4346134af278f88cc
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, chapter_role, framework_source_corpus, maturity, practitioner_manual, segregacao_de_funcoes, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 7b5d631281c43fb8a57bcd1156c67093fdc8430d660507991e50d93b0d17aaa5
  translated_at: 2026-12-08T12:46:46Z
  stamped_at: 2026-12-08T12:46:46Z
  reviewed_by: null
---

# Organisational Policies - IaC and Infrastructure as Code

The effective application of Chapter 08 - IaC and Infrastructure as Code requires the existence of formal organisational policies that frame, reinforce and legitimise the practices of technical governance, security and validation associated with the automation of infrastructure.

These policies ensure that:

- Infrastructure is treated as a software artefact, subject to the same rules of control, quality and traceability as source code;
- The management of environments and resources is deterministic, auditable and reversible;
- Security and compliance are validated before the application of any infrastructure change.

---

## 📄 Relevant Organisational Policies {#-políticas-organizacionais-relevantes}

| Policy Name | Mandatory? | Application | Summary of the Required Content |
|------------------|--------------|------------|--------------------------------|
| [**Secure IaC Policy**](/sbd-toe/assets/policies/policy-iac-seguro) | ✅ Yes | All repositories and pipelines that define or apply infrastructure | Principles, roles and responsibilities; *code review*, segregation of environments, access control and approval before *apply*; *IaC scanning* and validations before *merge* and *deploy*, with *policy-as-code* by level; minimum configuration controls (IAM, network, storage, logging), with baselines (CIS, ENISA Cloud), and *drift* detection; management of modules with trusted origin and pinned version (`IAC-004`); recording of changes with *commit ID*, *pipeline run* and approval evidence. |
| [**Secrets Management Policy**](/sbd-toe/assets/policies/policy-gestao-segredos) | ✅ Yes | IaC repositories, pipelines and orchestration tools | Prohibits the inclusion of secrets in code; mandates the use of secret vaults; establishes rotation, minimum scopes and monitoring of access. |
| [**Rollback Policy**](/sbd-toe/assets/policies/policy-rollback) | ✅ Yes | Production environments | Reversal mechanisms and periodic tests of configuration and state restoration, proportional to the level (US-12). |
| [**IaC Plan Approval Policy**](/sbd-toe/assets/policies/policy-aprovacao-plan-iac) | ✅ Yes | DevOps, AppSec | Mandatory human review before *apply*; impact criteria; segregation of duties and SoD |

---

## 📃 Minimum structure of each policy {#-estrutura-mínima-de-cada-política}

Each policy must contain, at a minimum:

- **Objective and scope** (technologies, environments, teams covered);  
- **Roles and responsibilities** (DevOps, Cloud Engineer, AppSec, Audit);  
- **Mandatory criteria and technical controls** (automatic validations, *gates*, segregation);  
- **CI/CD integration** (verification points, *policy-as-code*, approval);  
- **Traceable evidence** (logs, reports, *pull requests*);  
- **Frequency of review and compliance audit.**

---

## ✅ Final recommendations {#-recomendações-finais}

- The policies must be published and managed centrally in the organisation's technical policy repository.  
- They must be integrated into the CI/CD pipelines as automatic compliance mechanisms (*policy enforcement*).  
- Their application must be assessed in the chapter's per-project review checklists and in security audits.  
- Continuous alignment with CIS/ENISA benchmarks and with the practices of the *cloud providers* is recommended.  
- Compliance with these policies is a formal maturity criterion in infrastructure security and DevSecOps.

> 📁 The policies referred to are published in the «Organisational Policies» section of the Manual and serve as the basis for the version adapted by each organisation.
