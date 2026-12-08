---
id: policies-relevantes
title: Policies
description: Organisational policies that support the practical application of this chapter
tags: [policy, organizacional, sbom, sca, dependencias]
sidebar_position: 60

translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/policies-relevantes.md
  source_sha256: f800fc49d9639e6e908f924664ca65e04f0001068a455f9cbba92e038da7bea5
  source_commit: faeb8a1a6b24265468ba8aaad1a93acf6565cd3d
  target_sha256: 1c21419e27e8162f07bd02cff3767451d243cacc5c012e49ca2ac49b9ec3084d
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, chapter_role, mirror_osf, traceability]
  glossary_sha256: 656930c9e8768eba46fb6513afb3e0d121748a3bec0cc6321347b3eca00477d1
  translated_at: 2026-12-08T12:45:59Z
  stamped_at: 2026-12-08T12:45:59Z
  reviewed_by: null
---

# Organisational Policies - Dependencies, SBOM and SCA

The effective adoption of Chapter 05 - Dependencies, SBOM and SCA - requires the existence of **formal organisational policies** that regulate and support the secure management of third-party libraries, software composition analysis and the use of SBOMs.

---

## 📌 Fundamental note {#-nota-fundamental}

> ⚠️ The technical practices described in this chapter (inventory, SCA analysis, SBOM integration, origin registries, exception management) **must be legitimised by approved organisational policies**.

These policies make the management of dependencies and external artefacts mandatory and auditable, ensure that decisions on updating, blocking or accepting risks follow defined and consistent criteria, and are the reference in build, CI/CD, vulnerability management and audit processes.

> 🧩 This chapter puts into practice the formal policies on dependencies and external components.

> 📎 The existence of these policies is recommended by frameworks such as NIST SSDF, OWASP SAMM and SLSA.

---

## 🧾 Recommended policies {#-políticas-recomendadas}

| Policy Name                                      | Mandatory? | Application                                   | Summary of the required content |
|-------------------------------------------------------|--------------|----------------------------------------------|-------------------------------|
| [Dependency Management Policy](/sbd-toe/assets/policies/policy-dependencias)      | ✅ Yes       | All projects with third-party code    | Rules for the use, approval, versioning, updating and blocking of dependencies. |
| [SBOM (Software Bill of Materials) Policy](/sbd-toe/assets/policies/policy-sbom)               | ✅ Yes       | Build, release and audit pipelines      | Required format (CycloneDX/SPDX), generation frequency, mandatory artefacts and retention. |
| [CVE Exceptions Policy](/sbd-toe/assets/policies/policy-excecoes-cve) | ✅ Yes       | Projects delivering to production, with approval authority by level from L1 | CVE triage, acceptance authority by level, deadlines and re-assessment of exceptions. The SCA analysis in the pipeline is in the [Dependency Management Policy, §7](/sbd-toe/assets/policies/policy-dependencias#7-sca---análise-de-composição-de-software). |
| [Dependency Management Policy, §6 — Blocking of direct external sources](/sbd-toe/assets/policies/policy-dependencias#6-bloqueio-de-fontes-externas-diretas)         | ✅ Yes (L2–L3, `DEP-005`); recommended at L1 | CI/CD, build agents, execution environments   | List of authorised registries, internal mirrors, fallback and caching policies. |
| [Security Exception Management Policy](/sbd-toe/assets/policies/policy-gestao-excecoes)  | ✅ Yes       | When a CVE is accepted without an immediate patch     | Requirements for justifying exceptions, formal approval, periodic revalidation. |
| [Automatic Dependency Update Policy](/sbd-toe/assets/policies/policy-atualizacao-automatica)      | ✅ Yes (L2–L3); recommended at L1 | All projects with dependencies managed by a *package manager* | Update frequency, use of automated tools, traceability of changes. |

---

## 📋 Suggested structure of each policy {#-estrutura-sugerida-de-cada-política}

Each organisational policy must contain, at a minimum:

- **Objective and scope** of the policy;
- **Scope of application**: who, where and when it applies;
- **Mandatory rules and criteria** (e.g. when to analyse, how to approve a dependency, SBOM format);
- **Roles and responsibilities** (security, product, dev, operations, CI/CD);
- **Requirement for documentation and traceability**;
- **Review frequency of the policy itself** (e.g. annual);
- **Requirement for traceability between policy, practice and technical evidence** (e.g. SBOM ↔ build ↔ release ↔ findings link).

---

## ✅ Final recommendations {#-recomendações-finais}

- These policies must be approved by the security and development areas;
- They must be documented, communicated and accessible to all technical teams;
- Without them, there is no formal control of the dependency chain or of build integrity;
- Their application must be automated wherever possible, integrated into pipelines and release validations.
