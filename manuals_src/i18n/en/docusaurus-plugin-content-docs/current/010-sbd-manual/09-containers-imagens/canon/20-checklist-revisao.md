---
id: checklist-revisao
title: Checklist - Containers and Images
sidebar_label: Review Checklist
description: Binary and auditable checklist to assess the practical adoption of the practices prescribed in Chapter 09 - Containers and Images
tags: [checklist, containers, imagens, supply chain, kubernetes, auditoria]
sidebar_position: 20
translation:
  source_locale: pt
  source_path: 010-sbd-manual/09-containers-imagens/canon/20-checklist-revisao.md
  source_sha256: 232482ce9ea7aea1abef7226e9e4b51d66f3e74a9280fbf7d219d5faecea3ed3
  source_commit: 4c92d953839c57ebe1d33f1fb1e14fff92e0ca14
  target_sha256: ae224ee27d3945558944e27bc8d2708aaefd19ce4caff7c4b9a9a5d1dac5d174
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, avaliacao, chapter_role, cycle_iteration, instrument, lifecycle_phase, maturity, provenance, sbdtoe_sbd, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 7baa0e6e972e3388da665e6d26207b442590a76521787868ed0ef5640a407993
  translated_at: 2026-12-08T12:47:04Z
  stamped_at: 2026-12-08T12:47:04Z
  reviewed_by: null
---

# Periodic Review Checklist - Containers and Images

This checklist applies to all projects and pipelines that build, distribute or run containers and images within the scope of Chapter 09 - Containers and Images (`CNT-001` to `CNT-012`).
It serves as an instrument of binary and auditable verification of the practical adoption of the prescriptions of this chapter, enabling:

- Systematic control of security in the container build and execution chain;
- Verification per project at key moments of the lifecycle (build, deploy, operation);
- Generation of indicators of technical compliance and *supply chain security* maturity.

Its application is recommended at each significant release, or whenever there are changes to base images, pipelines, registries or *runtime* configurations.

---

## 📋 Verification Items {#-itens-de-verificação}

| Item                                                                                                           | Verified? |
|----------------------------------------------------------------------------------------------------------------|-------------|
| Do base images come from an approved and maintained list of origins, and are images from non-approved origins rejected? (`CNT-001`) | ☐           |
| Is each image referenced by an immutable SHA digest, with no floating tags? (mandatory at L2/L3, recommended at L1; Policy 23 §3.1) | ☐           |
| Are the images minimalist (without unjustified interactive binaries), with periodic rebuild according to a patching SLA? (`CNT-003`/`CNT-010`) | ☐           |
| Is there a versioned catalogue of Golden Base Images with approval, deprecation and revocation states?           | ☐           |
| Is there a registry allowlist with blocking by origin, authenticated access with retained logs and approval for publication to public registries? (`CNT-011`) | ☐           |
| Is there an active vulnerability scanner in CI/CD, and do vulnerabilities with severity equal to or above the threshold block the build or deploy? (`CNT-002`) | ☐           |
| Is an SBOM (CycloneDX or SPDX) generated and attached to each published image, accessible for audit? (`CNT-008`)    | ☐           |
| Do the containers run as a non-root user? (`CNT-004`)                                                  | ☐           |
| Are kernel capabilities restricted (`drop: ALL` + justified additions), and is there an active seccomp/AppArmor profile? (`CNT-006`) | ☐           |
| Is the root file system configured as read-only at runtime? (`CNT-005`)                          | ☐           |
| Are privileged execution and access to the Docker socket / hostPID / hostNetwork blocked, and is the effective hardening state verified against the declared one (drift)? (`CNT-006`) | ☐           |
| Are images signed (with a transparency log), and is the signature/provenance verified by an admission controller before deploy? (`CNT-007`) | ☐           |
| Is the admission controller in enforce mode, validating manifests against versioned policies (OPA/Kyverno), with admission and rejection logs? (`CNT-009`) | ☐           |
| At L2/L3, do workloads use a dedicated ServiceAccount with minimal RBAC and, at any level, no unnecessary permissions? (`ACC-001`, `ACC-002`) | ☐           |
| At L2/L3, is there a default deny-all NetworkPolicy in each namespace, with explicit ingress and controlled egress; and, at L3, micro-segmentation and critical workloads in dedicated namespaces? (`CNT-012`) | ☐           |
| Are images free of embedded credentials (verified by secret scanning at build), and do containers obtain credentials via ephemeral identity? | ☐           |
| At L3, do workloads that execute untrusted code use a dedicated kernel sandbox (RuntimeClass), and are runners/builders ephemeral, signed and resource-limited? | ☐           |
| Is there commit → pipeline → image → decision → execution traceability, with a record of the human promotion decision, retention/cleanup of obsolete images, and exceptions with a TTL and a formal object in the admission controller? (Under appetite AP3, the recorded decision is the approval of the criteria.) | ☐ |
| Do self-hosted AI inference runtimes protect the model weights (at-rest encryption with keys in the vault, integrity verification by hash, audited access), with GPU isolation and separation of sensitive workloads? | ☐           |
| Do AI inference APIs require authentication, consumption-based rate limiting and `max_tokens`/prompt/timeout limits, with auditing per principal, a restrictive network policy and a pinned runtime with SCA? | ☐           |

---

## 🔄 Practical application notes {#-notas-de-aplicação-prática}

- This checklist can be converted into an automated CI/CD stage, a digital validation form or a container compliance dashboard.
- Each item must be treated as a binary indicator (yes/no), enabling the calculation of adoption KPIs per project, pipeline or team.
- Full validation of this checklist confirms technical compliance with Chapter 09, supporting security audits and SbD-ToE maturity assessments.
- The results can be correlated with Chapter 05 - Dependencies and SBOM, to trace the supply chain end to end.
