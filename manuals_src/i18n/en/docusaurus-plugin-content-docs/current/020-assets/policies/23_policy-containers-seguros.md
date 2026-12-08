---
id: policy-containers-seguros
title: Secure Containers Policy
description: Organisational policy that defines the security requirements for the building, scanning, signing, runtime configuration and management of container images, including securityContext hardening, admission policies in Kubernetes, network isolation and runtime monitoring, proportional to the criticality level (L1, L2, L3).
tags: [policy, containers, Docker, Kubernetes, imagens, scanning, runtime, securityContext, OPA, Kyverno, assinatura, cap09, L1, L2, L3, governance]
grupo: infraestrutura
sidebar_position: 23
translation:
  source_locale: pt
  source_path: 020-assets/policies/23_policy-containers-seguros.md
  source_sha256: c28ceedc710bd59a8ccb3519b5b12999723dc95220ddfc62f200579936fa67bb
  source_commit: 49cc00e9ef1910f2a097a789898bb96ec7b30f99
  target_sha256: 39358c40dd2ee1f6f5764c76d136faa71ced21f5045183ff9750167f2f12874a
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, framework_source_corpus, lifecycle_phase, practitioner_manual, provenance, requirement_runtime, sbdtoe_sbd, verificacao_check, verification_taxonomy]
  glossary_sha256: a1af4d0c335e000a84c2065b4d0d828538c450a156ace5090ccdb1350be3591f
  translated_at: 2026-12-08T12:49:01Z
  stamped_at: 2026-12-08T12:49:01Z
  reviewed_by: null
---

# Secure Containers Policy

## 1. Objective {#1-objetivo}

This policy defines the security requirements for the **full lifecycle of containers**: from the choice of base image, through building, scanning and signing, to runtime configuration and monitoring in production.

Containers offer logical isolation, which by default is not security isolation. A container without execution restrictions (running as root, with excessive capabilities, without a read-only filesystem, without a NetworkPolicy) can affect the host node and other workloads, which cancels out the isolation the technology could offer. Security in containers results from deliberate configuration and systematic verification.

The objective of this policy is to ensure that:

- Images are built from trusted, minimal bases with the version pinned by digest
- Vulnerabilities in images are detected and blocked before production
- Images in production are signed and their integrity is verified before deploy
- Runtime configurations follow the principle of least privilege and are enforced by policy
- Secrets are never embedded in images

---

## 2. Scope {#2-âmbito}

This policy applies to all containers used in development, integration, staging and production environments, including application containers, sidecar containers and infrastructure containers (e.g. proxies, service mesh).

---

## 3. Image building {#3-construção-de-imagens}

### 3.1 Base image {#31-imagem-base}

| Requirement | L1 | L2 | L3 |
|---|---|---|---|
| Base image from a verified origin (official repository or internal catalogue) | Mandatory | Mandatory | Mandatory |
| Version pinned by SHA256 digest (not by floating tag) | Recommended | Mandatory | Mandatory |
| Minimal base image (distroless, alpine, slim) wherever possible (`CNT-003`) | Mandatory | Mandatory | Mandatory |
| No unnecessary debug tools in the final image (curl, bash, wget) | Mandatory | Mandatory | Mandatory |

### 3.2 Secure Dockerfile {#32-dockerfile-seguro}

The Dockerfile must follow these mandatory practices:

- [ ] Multi-stage build where applicable: separation between build environment and runtime image
- [ ] `USER` set to a non-root user in the final instruction before `CMD`/`ENTRYPOINT`
- [ ] No `ADD` with remote URLs (`COPY` from the local context is used)
- [ ] No `--privileged` or `--cap-add` in build instructions
- [ ] No secrets in `ARG`, `ENV` or `RUN` (including exported variables)
- [ ] Dockerfile linter (`hadolint` or equivalent) with no blocking findings

### 3.3 Image registries {#33-registos-de-imagens}

At every level:

- [ ] Allowlist of authorised external registries (for base images), with rejection in the pipeline of images of unapproved origin (`CNT-001`)
- [ ] Access to the registry controlled by authentication, with no anonymous access (`CNT-011`)

At L2/L3, images must be produced and stored in controlled internal registries:

- [ ] Internal registry as the source of images in production (no direct pulls from public registries)

---

## 4. Image scanning {#4-scanning-de-imagens}

The pipeline must include vulnerability scanning of the image produced:

| Gate | L1 | L2 | L3 |
|---|---|---|---|
| Image scanner (Trivy, Grype, Clair) | Blocks Critical | Blocks High/Critical | Blocks Medium+ |
| SBOM generated per image | Mandatory (basic) when the delivered artefact is the image | Mandatory | Mandatory |
| Scan of Dockerfile configurations (hadolint) | Recommended | Mandatory | Mandatory |
| Scan for secrets embedded in layers | Mandatory | Mandatory | Mandatory |

The scanning report must be archived as a pipeline artefact, associated with the image digest.

---

## 5. Signing and provenance {#5-assinatura-e-proveniência}

| Requirement | L1 | L2 | L3 |
|---|---|---|---|
| Image signed after build (Cosign or equivalent) | Recommended | Mandatory | Mandatory |
| Signature verified before deploy | Recommended | Mandatory | Mandatory |
| Provenance attestation (SLSA-like) | Not applicable | Recommended | Mandatory |
| Deploy blocked if the signature is missing or invalid | Not applicable | Mandatory | Mandatory |

At L2 and L3, only images signed by the organisation's pipeline must be admitted to production (`CNT-007`). Unsigned images, or images with a signature of unknown origin, must be rejected by the admission controller.

---

## 6. Runtime configuration (hardening) {#6-configuração-de-runtime-hardening}

### 6.1 Mandatory securityContext {#61-securitycontext-obrigatório}

All running containers must have the following `securityContext` configured (Kubernetes) or equivalent:

| Configuration | L1 | L2 | L3 |
|---|---|---|---|
| `runAsNonRoot: true` | Mandatory | Mandatory | Mandatory |
| `allowPrivilegeEscalation: false` | Mandatory | Mandatory | Mandatory |
| `readOnlyRootFilesystem: true` | Recommended | Mandatory | Mandatory |
| `capabilities: drop: ["ALL"]` | Recommended | Mandatory | Mandatory |
| `privileged: false` | Mandatory | Mandatory | Mandatory |
| `seccompProfile: RuntimeDefault` (or more restrictive) | Recommended | Mandatory | Mandatory |

### 6.2 Volumes and mounts {#62-volumes-e-montagens}

- [ ] No mounting of `/var/run/docker.sock` (container access to the Docker socket)
- [ ] Volumes mounted in read-only mode whenever possible
- [ ] No sharing of host namespaces (`hostNetwork`, `hostPID`, `hostIPC`) without formal justification

### 6.3 Admission policies (Kubernetes) {#63-policies-de-admissão-kubernetes}

At L1, the `runAsNonRoot` is verified in the pipeline or at admission, and the verification blocks the image or workload that violates it (`CNT-004`). At L2/L3 with Kubernetes, admission policies must be enforced by an admission controller (OPA/Gatekeeper, Kyverno, or PSA):

- [ ] Policies that enforce a minimum `securityContext` in all production namespaces
- [ ] Violations blocked and audited with timestamp, actor and pod details
- [ ] Policies versioned and approved by the AppSec Engineer

### 6.4 Dedicated kernel sandbox {#64-sandbox-de-kernel-dedicada}

At L3, workloads that run untrusted code (for example, code submitted by users or generated by agents) run in a dedicated kernel sandbox (for example, gVisor or Kata Containers). At L2, the sandbox is recommended for those workloads, and it is also recommended for the remaining L3 workloads.

---

## 7. Network isolation {#7-isolamento-de-rede}

| Control | L1 | L2 | L3 |
|---|---|---|---|
| Deny-all NetworkPolicy by default in each namespace, with explicit ingress ([`CNT-012`](/sbd-toe/sbd-manual/containers-imagens/addon/catalogo-requisitos-containers)) | Recommended | Mandatory | Mandatory |
| Micro-segmentation by workload and dedicated namespaces per application | Recommended | Recommended | Mandatory |
| Controlled egress to the required external services (list of permitted destinations) | Recommended | Recommended | Mandatory |

In a shared cluster, lateral movement between workloads is the main risk, and a deny-all policy per namespace stops it at little cost. That is why it is mandatory from L2.

---

## 8. Secrets management in containers {#8-gestão-de-segredos-em-containers}

Secrets must not be included in container images under any circumstances:

- [ ] No secrets in `ENV` variables in the Dockerfile
- [ ] No secrets in build `ARG` (they persist in the image layers)
- [ ] Secrets injected at runtime via Kubernetes Secrets (with encryption at rest) or an external vault (Vault, AWS Secrets Manager, etc.)
- [ ] Preferred alternative at L3: workload identity (for example, IRSA, GKE Workload Identity, Vault Agent), with no persisted secrets

---

## 9. Runtime monitoring {#9-monitorização-de-runtime}

| Requirement | L1 | L2 | L3 |
|---|---|---|---|
| Logging of runtime events (start, stop, errors) | Mandatory (basic) | Mandatory | Mandatory |
| Runtime anomaly detection (Falco, eBPF-based) | Not applicable | Recommended | Mandatory |
| Alerts in the event of a runtime policy violation | Not applicable | Mandatory | Mandatory |
| Automatic response to critical anomalies (kill container) | Not applicable | Recommended | Recommended, with guardrails (limited scope, logging and manual reversal) |

---

## 10. Expected artefacts {#10-artefactos-esperados}

| Artefact | Description | Retention |
|---|---|---|
| Image scan report (Trivy/Grype) | Vulnerabilities per build | 90 days (L2), 1 year (L3) |
| Image SBOM | Inventory per build | See SBOM Policy |
| Image signature | Per build, in the image registry | While the image is in use |
| Provenance attestation | Per build | 1 year (L2), 2 years (L3) |
| Admission logs | Policy violations in the cluster | 1 year (L2), 2 years (L3) |

---

## 11. Responsibilities {#11-responsabilidades}

| Role | Responsibility |
|---|---|
| Developer | Write secure Dockerfiles; do not include secrets; use approved base images |
| DevOps / SRE | Configure the build and scanning pipeline; manage the image registry; configure runtime policies |
| AppSec Engineer | Define scanning thresholds; approve admission policies; review securityContext configurations |
| GRC / Compliance | Audit scanning reports; verify the compliance of runtime policies; validate retention |

---

## 12. Review and audit of this policy {#12-revisão-e-auditoria-desta-política}

This policy must be reviewed annually or after any of the following events:

- Incident originating in an image vulnerability or a runtime misconfiguration
- Change of the container orchestrator or of the admission controller
- Publication of a new version of the CIS Docker or Kubernetes benchmarks

---

## 13. Normative and technical references {#13-referências-normativas-e-técnicas}

| Reference | Relevance |
|---|---|
| SbD-ToE Ch. 09 - Containers and Images | Building, scanning, runtime, SBOM, signing |
| Golden Base Images Policy (`24_policy-golden-base-images.md`) | Catalogue of approved base images |
| SBOM Policy (`11_policy-sbom.md`) | SBOM per image |
| Secrets Management Policy (`18_policy-gestao-segredos.md`) | Secrets in containers |
| CIS Docker Benchmark (current version; v1.9.0 in November 2026) | Reference controls for Docker |
| CIS Kubernetes Benchmark | Reference controls for Kubernetes |
| NIST SP 800-190 | Application Container Security Guide |
| ENISA Cloud Baseline | Security in containers - European baseline |
| Cosign / Sigstore | Image signing and verification |
| Falco | Runtime security for containers |
| OPA Gatekeeper / Kyverno | Admission controllers for Kubernetes |
