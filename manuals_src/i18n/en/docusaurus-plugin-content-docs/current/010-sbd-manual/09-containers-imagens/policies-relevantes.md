---
id: policies-relevantes
title: Policies
description: Organisational policies required to guarantee the security, traceability and governance of containers and images throughout the lifecycle.
tags: [políticas, containers, imagens, supply chain, kubernetes, devsecops, cloud]
sidebar_position: 60
translation:
  source_locale: pt
  source_path: 010-sbd-manual/09-containers-imagens/policies-relevantes.md
  source_sha256: 0d524f47a2fb83a87386e40a049cf78253bd0a11350bb969fe8b6e6a86e74dfa
  source_commit: 94f492f5fbb143d7d84cbfa5a80c47faf8e5bff0
  target_sha256: d1222b63a4a8a797192529581575cac25952ca89f6c00c3d9e1f74db65d22892
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, lifecycle_phase, maturity, provenance, segregacao_de_funcoes, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 0e943b6d3c866a30658ceddf38502008cb18eb73ace5c3e152eda2b0a6c9769c
  translated_at: 2026-12-08T12:47:07Z
  stamped_at: 2026-12-08T12:47:07Z
  reviewed_by: null
---

# Organisational Policies - Containers and Images

The effective application of Chapter 09 - Containers and Images requires formal organisational policies that frame and reinforce the practices of building, validation, signing, governance and execution of containers and images.

These policies ensure that:

- Images are built in a secure, traceable and reproducible way, with verifiable provenance;  
- The execution of containers takes place in protected, auditable and controlled environments;  
- There is clear governance over the registries and pipelines that handle containerisation artefacts.

---

## 📄 Relevant Organisational Policies {#-políticas-organizacionais-relevantes}

| Policy Name | Mandatory? | Application | Summary of the Required Content |
|------------------|--------------|------------|--------------------------------|
| [**Secure Containers Policy**](/sbd-toe/assets/policies/policy-containers-seguros) | ✅ Yes | All build pipelines and container execution environments | Base image of verified origin (digest from L2), secure Dockerfile, authenticated registries, _scanning_ with blocking by severity and level, signing and provenance verification from L2, _securityContext_, _admission control_, network isolation, secrets kept out of the image and runtime monitoring. |
| [**Golden Base Images Policy**](/sbd-toe/assets/policies/policy-golden-base-images) | ✅ Yes | Build pipelines and base image catalogue | Periodic renewal of base images at every level; formal catalogue of _golden base images_ from L2, with approval, versioning, _patching_ SLA, deprecation and revocation. |
| [**Secrets Management Policy**](/sbd-toe/assets/policies/policy-gestao-segredos) | ✅ Yes | Pipelines, images and runtime | Prohibition of secrets in the image, injection at runtime, OIDC and short TTL, rotation and revocation. |
| [**Traceability and Audit Policy**](/sbd-toe/assets/policies/policy-rastreabilidade) | ✅ Yes | Build artefacts and registries | SBOM per build, signing and provenance from L2, commit → pipeline → digest → deploy correlation, retention of evidence. |
| [**Secure CI/CD Policy**](/sbd-toe/assets/policies/policy-cicd-seguro) | ✅ Yes | Image build pipelines | Pipeline as code, security gates, dedicated pipeline identity, artefact signing (L2/L3, §4.2) and pinned pipeline dependencies (§9). Runner isolation follows the `CIC-006` (Ch. 07). |

---

## 📃 Minimum structure of each policy {#-estrutura-mínima-de-cada-política}

Each policy must contain:

- Objective and scope (artefacts, pipelines, environments covered);  
- Roles and responsibilities (DevOps, Cloud Ops, AppSec, Audit);  
- Mandatory technical controls (automatic validations, gates, segregation of duties);  
- CI/CD integration (control points and automatic blocks);  
- Evidence and metrics (_scan_ reports, logs, _attestations_, audits);  
- Review frequency and the policy update procedure.

---

## ✅ Final recommendations {#-recomendações-finais}

- All policies must be published and approved by security and engineering management, and integrated into *DevSecOps* processes.  
- Compliance must be validated periodically through _checklists_, technical audits and maturity metrics.  
- The policies must be aligned with the Dependency Management (Ch. 05) and IaC (Ch. 08) practices to ensure the coherence of the supply chain.  
- Automating compliance verification via _policy-as-code_, integrating the rules into the build and deploy _pipelines_, is recommended.  
- The application of these policies produces evidence that can be used to demonstrate alignment with _software supply chain security_ frameworks such as SSDF, SLSA and the CIS Benchmarks.
