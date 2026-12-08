---
id: intro
title: Dependencies, SBOM and SCA
description: Principles, practices and controls to guarantee secure dependency management, SBOM generation and automated software composition analysis
tags: [dependencias, sbom, sca, supply-chain, oss, cicd, governance]
sidebar_position: 0
translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/intro.md
  source_sha256: 912b13136cad50d2b03ea8908b286747c226be244a226d50a5d03f73d70980d3
  source_commit: faeb8a1a6b24265468ba8aaad1a93acf6565cd3d
  target_sha256: 906e356a78538dc40d6fca50ce0795c647146b47d0db52316f61a1ecb0f9ff1c
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, avaliacao, basilar, chapter_role, cycle_iteration, framework_source_corpus, lifecycle_phase, papel_suporte, practitioner_manual, provenance, sbdtoe_sbd, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: b7093a6c31423053984ebf3ae18860b3020e764fd6be5987b95f266bfc4eccb8
  translated_at: 2026-12-08T12:45:56Z
  stamped_at: 2026-12-08T12:45:56Z
  reviewed_by: null
---

import ChapterTypeCallout from '@site/src/components/ChapterTypeCallout';

<ChapterTypeCallout kind="operacional" title="Capítulo Operacional">

This chapter is considered **operational** in the *Security by Design - Theory of Everything (SbD-ToE)* model.
Its function is to **apply, automate and validate** the practices defined in the foundational chapters, guaranteeing their continuous and measurable execution.

The operational chapters implement SbD-ToE in specific technical contexts. These chapters translate the foundational prescriptions into practices of **verifiable execution**, promoting the **continuous integration of security** throughout the software lifecycle.

</ChapterTypeCallout>

# Dependencies, SBOM and SCA

The use of **Open Source Software (OSS)** and third-party libraries is common and recommended, because it accelerates delivery and avoids rewriting what already exists. Without governance, however, material risks arise: abandoned components, known CVEs, malicious packages and a lack of visibility over the **supply chain**.

This chapter establishes the operational foundations for secure, traceable and auditable dependency management, including:
- SBOM updated per build,
- SCA integrated into CI/CD with *gates*,
- governance of exceptions,
- prohibition of libraries copied manually into the repository, and
- update automation with impact assessment (bots that open PRs when the change is safe and request human intervention when there is impact on the code).

The requirements described here apply to any stack or language and ensure that:
- every dependency is known, approved and traceable,
- every build produces a complete SBOM,
- vulnerabilities are detected and triaged,
- updates are automated with impact analysis (semver, *release notes*, *changelogs*, tests and *static call graphs*),  
- no library enters “by manual copy” outside the *package manager*.

> ⚠️ **Normative note - Limits of the dependency inventory**  
> The SBOM is the best possible approximation of a system's composition at a given moment, and not a complete picture of it.  
> Dependencies may be introduced indirectly or emergently (e.g. tooling, pipelines, code generation, runtime loading).  
> This chapter prescribes explicit practices to define inventory boundaries, detect deviations and govern unintended dependencies, ensuring effective control of the software supply chain.

Links to other chapters:
- **Ch. 02 - Security Requirements** (base catalogue; the `DEP-*` requirements belong to this chapter),
- **Ch. 07 - Secure CI/CD** (pipelines and gates),
- **Ch. 09 - Containers** (images as supply chain artefacts),
- **Ch. 14 - Governance** (requirements placed on suppliers).

---

## 🧭 What it covers technically {#-o-que-cobre-tecnicamente}

- Secure management of dependencies (OSS, commercial, internal).
- Generation and maintenance of **SBOM** (CycloneDX/SPDX).
- Integration of automated **SCA** into CI/CD.
- Formal process for **exceptions** and risk acceptance.
- **Internal repositories** as the single source of trust.
- **Prohibition of locally copied dependencies** (JS, PHP, DLLs, JARs, etc.).
- **Update automation with impact assessment** (Renovate/Dependabot/similar):
  - automatic PRs when the impact is nil/low (compatible semver *patch*/*minor*, green tests),
  - *handoff* to human intervention when there is impact (major/breaking, changed APIs); with appetite AP2 or AP3 declared, under the terms of Policy 13 §4.

---

## 🧪 Governance pillars {#pilares-de-governação}

1. **Approved internal repositories** as the single source.  
2. **Dependency policy** with approval criteria and *pinning*.  
3. **SBOM per build**, versioned and accessible.  
4. **Automatic SCA with gates** by severity and criticality (L1–L3).  
5. **Formal exceptions** with a deadline and compensating mitigation.  
6. **Periodic audits** to prevent manually copied libraries.  
7. **Update automation with impact assessment** and integration into tests/gates.

---

## ⚙️ How it must be done {#️-como-deve-ser-feito}

- Configure *package managers* to use **only** internal repositories.  
- Generate an **SBOM** on every build (CycloneDX/SPDX); archive it.  
- Integrate **SCA** with automatic blocking for CVEs of critical and high severity at every level, and also medium at L3 (`DEP-002`).  
- Formalise **exceptions** (e.g. `excecoes.yaml`) and review them periodically.  
- Enable **update bots** with:
  - analysis of *semver*, *release notes* and *diffs*,
  - execution of tests and validations (CI),
  - **PRs with *auto-merge*** conditional on proven *no-impact*, only for *patch* and security updates at L2; at L3, with the default appetite (AP1), expedited human review before the *merge*; with appetite AP2 or AP3 declared, under the terms of Policy 13 §4 (*major* always keeps human review),
  - a “requires-human” label when there is impact on the code (*breaking*).  
- Remove manually copied libraries and replace them with declared dependencies.

---

## 📆 When to apply {#-quando-aplicar}

- **Start**: policy and configuration of internal repositories.  
- **New dependency**: review of origin/licence/maintenance/CVEs.  
- **Build**: generate SBOM + run SCA.  
- **Release**: validate findings and exceptions.  
- **Regular cycle**: update dependencies (bots) and review findings.  
- **Critical CVE**: assess impact and remediate affected versions.

---

## 👥 Who is involved {#-quem-está-envolvido}

| Role/Function       | Main contribution |
|--------------------|----------------------|
| **Developer / Lead** | Adding dependencies, initial triage, *pinning*, fixes |
| **AppSec Engineer**           | Policies, *tuning*, *gates*, exceptions and risk review |
| **DevOps / CI/CD**   | SBOM, SCA, internal repositories, update bots |
| **QA** | Evidence, regression tests, validation of bot PRs |
| **Product Owner**    | Release acceptance criteria in the face of findings/residual risk; the *go/no-go* is approved in accordance with Policy 26 §4.1 |
| **GRC / Management**     | Audit, compliance, evidence retention |

---

## 🎯 What for {#-para-quê}

- Reduce the risk of vulnerable/abandoned components.  
- Guarantee traceability and a rapid response to CVEs.  
- Accelerate *time‑to‑fix* with bots that assess impact, automate safe PRs and request human intervention when necessary.  
- Avoid hidden risks (manually copied libraries).  
- Comply with SSDF, SLSA and NIS2.

---

## 🧮 Proportional application L1–L3 {#-aplicação-proporcional-l1l3}

| Practice                       | L1 (low)                 | L2 (medium)                                 | L3 (high/crit.)                                  |
|-------------------------------|----------------------------|--------------------------------------------|--------------------------------------------------|
| SBOM                          | Basic per build           | Complete per release, signed (Policy 11 §5.1) | Signed + integrity verification            |
| SCA                           | Blocking High/Critical     | Blocking High/Critical                      | Blocking Medium+                                 |
| Pinning                       | Mandatory                | Mandatory                                 | Mandatory + verified provenance            |
| Exceptions                      | Simple record: owner, deadline ≤ 90 days, approver under Policy 05 §6 | Formal + periodic review                 | Formal + executive validation                    |
| Internal repository           | Recommended                | Mandatory                                 | Mandatory + signature/verification              |
| Locally copied libraries   | Prohibited (policy)       | Periodic audit                         | Enforcement in CI/CD                              |
| **Update bots**       | Recommended                | Active with auto‑PR and *auto-merge* of *no‑impact* *patch*/security updates | Active + *impact analysis* + *canary* + *gates*; no *auto-merge* under AP1 (expedited human review) |

---

## 📜 Relevant Organisational Policies {#-políticas-organizacionais-relevantes}

| Policy                          | Mandatory | Application              | Minimum expected content                                  |
|----------------------------------|-------------|------------------------|-----------------------------------------------------------|
| [Dependency Management Policy](/sbd-toe/assets/policies/policy-dependencias)         | Yes         | All projects      | Approval criteria, *pinning*, external blocking       |
| [SBOM Policy](/sbd-toe/assets/policies/policy-sbom)                 | Yes         | All builds        | CycloneDX/SPDX, versioning, retention                   |
| [CVE Exceptions Policy](/sbd-toe/assets/policies/policy-excecoes-cve)      | Yes         | All projects, with approval authority by level from L1 | Justification, deadline, compensating mitigation              |
| [Dependency Management Policy, §5 — Prohibition of local libraries](/sbd-toe/assets/policies/policy-dependencias#5-proibição-de-bibliotecas-locais)   | Yes         | All repositories  | Prohibition of local JS/PHP/DLL/JAR outside a *package manager* |
| [Automatic Dependency Update Policy](/sbd-toe/assets/policies/policy-atualizacao-automatica) | Yes   | L2–L3                   | Active bots, *impact analysis*, *auto‑merge* criteria, human *handoff* |
| [Security Exception Management Policy](/sbd-toe/assets/policies/policy-gestao-excecoes) | Yes | All projects, whenever there is an exception | Formal process for exceptions to supply chain requirements: justification, deadline and approval |

In the printed version, consult the **Manual's Policies Annex**, where these policies are consolidated across the board.
