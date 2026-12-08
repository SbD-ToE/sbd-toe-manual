---
id: intro
title: Security Testing
description: Strategies and practices for continuously validating application security through automated, manual and offensive testing
tags: [testes, segurança, validação contínua, SAST, DAST, fuzzing, pentesting, DSOMM, SAMM, SSDF, SLSA]
sidebar_position: 0
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/intro.md
  source_sha256: ceafee2e1f5d3df4232b60a1ff1c7d66551c11d18f2de219e58ddda34ace8bee
  source_commit: 90fcfb3d9068dcd36ee0e1b9cb15c9c2baae5136
  target_sha256: 79673392b8543159731f1c36708263d9dbd75ed955066a834d6a6f19a1a424b5
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, basilar, chapter_role, como_fazer, cycle_iteration, deterministic, lifecycle_phase, mapping, oracle, papel_suporte, practitioner_manual, role_tech_lead, sbdtoe_sbd, transversal, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 1e25835c163ba2bc8105b67961f5542654d97121d3f755599bb4c0ecf4ec432b
  translated_at: 2026-12-08T12:47:26Z
  stamped_at: 2026-12-08T12:47:26Z
  reviewed_by: null
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="operacional" title="Capítulo Operacional">

This chapter is considered **operational** in the *Security by Design – Theory of Everything (SbD-ToE)* model.
Its function is to **apply, automate and validate** the practices defined in the foundational chapters, ensuring their continuous and measurable execution.

The operational chapters implement the SbD-ToE in specific technical contexts, translating foundational prescriptions into practices of **verifiable execution**, with **objective, traceable and auditable evidence**.

</ChapterTypeCallout>

# Security Testing

Security testing verifies in practice what the previous chapters prescribe. Well-defined requirements and well-designed controls are only shown to be effective through continuous and verifiable testing, against real code, complex integrations and evolving threats.

This chapter provides objective and auditable evidence: it confirms whether the measures prescribed in the previous chapters are effective and whether they withstand the pressure of use in production.  
It includes automated techniques (SAST, DAST, fuzzing, IAST) and manual and offensive validations (PenTesting), which complement each other.

Security testing works as a continuous validation mechanism, which underpins *go/no-go* decisions at every commit, build and release.

---

## ⚖️ Canonical principles applicable to security testing {#️-princípios-canónicos-aplicáveis-a-testes-de-segurança}

In the context of security testing, the SbD-ToE explicitly assumes that:

- Tools may detect, prioritise and correlate, but the final decisions are not theirs.
- Automated results do not, on their own, constitute sufficient evidence.
- The *pass/fail* decision, the decision to accept exceptions or residual risk is always human, assigned to an explicit role. With declared appetite AP2 or AP3, the *pass/fail* of a deterministic gate is a criterion pre-approved by that role, and a failing gate goes to a human; accepting exceptions and residual risk always remains human ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)).
- A test only counts when it produces verifiable, reproducible and auditable evidence.
- The testing process itself introduces risks (e.g. exposure of data, credentials, telemetry) that must be explicitly controlled.

The prescriptive rules that operationalise these principles are defined in the file  
`addon/10-evidencia-reprodutibilidade.md`.

---

## 🧪 Practical prescription {#-prescrição-prática}

Practical application is a continuous cycle, organised as follows:

- **What to do:**  
  Define a clear strategy, automate whatever is possible, test at different layers (code, runtime, integrations) and complete with offensive validation in critical applications.

- **How to do it (proportional to risk):**  
  - **L1**: essential tests (SAST + manual checklist).  
  - **L2**: integrated automated tests (DAST, regressions, *gates*) and annual PenTesting.  
  - **L3**: advanced tests (systematic fuzzing, IAST) and annual PenTesting, before the first release to production and at every major release.

- **When to apply:**  
  - Start of each project (formal strategy).  
  - Each commit/PR (SAST).  
  - CI/CD builds (SCA, IAST).  
  - Staging before *go-live* (DAST, fuzzing).  
  - Each release (*gates* + formal risk acceptance).  
  - Audit and independent validation cycles (annual PenTesting at L2/L3, plus the triggers of Policy 36 §9).

- **Why:**  
  Because only validation shows that security controls work. Tests underpin critical decisions and reduce the time of exposure to vulnerabilities.

:::note[Testing and analysis — a distinction that decides where each control lives]
Not every security verification is a *test*. A test confronts observed behaviour with expected behaviour: it has a **behavioural oracle** — this is the case of SAST, DAST, IAST, fuzzing and PenTesting, which live in this chapter. *Composition analysis* (SCA, Ch. 05), the *scanning* of secrets, IaC and container images (Chs. 06 to 09) and the *functional validation of security requirements* (Ch. 02) operate on a **lookup or policy oracle**: they confront an inventory with a CVE database, with a rule or with an acceptance criterion. The distinction is not academic — it is what justifies SCA living in the dependencies chapter, and not here. This chapter covers the behavioural oracle; the complete verification of the system is distributed across the respective chapters and consolidated in the [cross-cutting verification matrix](./addon/matriz-verificacao-transversal).
:::

---

## 👥 Roles involved {#-papéis-envolvidos}

Responsibility for testing is collective, and each role has explicit responsibilities:

- **Developer** → fixes findings and creates verifiable automated regressions.  
- **QA** → runs DAST, fuzzing and validates acceptance criteria.  
- **AppSec Engineer** → defines the strategy, tunes rules and manages exceptions and evidence.  
- **DevOps / SRE** → integrates scanners, *gates* and artefact preservation in the CI/CD.  
- **Product Owner** → defines the release acceptance criteria; the *go/no-go* is approved by the roles of Policy 26 §4.1 and the residual risk by the approval authority of Policy 03 §7.  
- **AppSec Engineer (Pentest)** → conducts offensive validations and provides independent technical evidence.

These responsibilities are operationalised by the user stories in `aplicacao-lifecycle.md`.

---

## 📜 Relevant Organisational Policies {#-políticas-organizacionais-relevantes}

| Policy | Mandatory? | Application | Minimum content |
|--------|--------------|-----------|-----------------|
| [Security Testing Strategy Policy](/sbd-toe/assets/policies/policy-estrategia-testes) | Yes | AppSec Engineer, Developer + DevOps / SRE | Versioned strategy with Ch. 2 ⇄ tests mapping; SAST on every PR and *gates* per level (L1–L3) |
| [DAST and Fuzzing Policy](/sbd-toe/assets/policies/policy-dast-fuzzing) | Yes (DAST from L2 onwards; fuzzing mandatory at L3, recommended at L2) | QA | Authenticated DAST, fuzzing on critical endpoints |
| [Secure CI/CD Policy](/sbd-toe/assets/policies/policy-cicd-seguro) | Yes | DevOps / SRE + AppSec Engineer | Formal criteria, preserved logs, recorded exceptions |
| [Secure Release Policy](/sbd-toe/assets/policies/policy-release-seguro) | Yes | Tech Lead + AppSec Engineer (approval); Product Owner (criteria) | Release checklist and documented risk acceptance |
| [Offensive PenTesting Policy](/sbd-toe/assets/policies/policy-pentesting) | Yes (L2 and L3, annual, plus the triggers of §9) | AppSec Engineer (Pentest) | Risk-based scope, technical reports and retests |

In the printed version, consult the **Manual's Organisational Policies Annex**.

---

## Conclusion {#-conclusão}

Tests confirm whether requirements have been implemented, whether *gates* work and whether the application withstands credible attacks. In the SbD-ToE they are a continuous process of auditable validation, throughout the entire lifecycle.

---
