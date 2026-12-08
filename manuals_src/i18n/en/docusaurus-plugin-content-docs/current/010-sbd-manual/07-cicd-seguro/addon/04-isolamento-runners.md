---
id: isolamento-runners
title: Runner Isolation and Protection
sidebar_position: 4
description: Measures to segregate runners by application, avoid persistence and ensure ephemeral, controlled execution environments.
tags: [cicd, runners, isolamento, segurança, execução, infraestrutura]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/07-cicd-seguro/addon/04-isolamento-runners.md
  source_sha256: ab0fdc00fd8b2e4893ec71abe9c5d20b44169261211c8af821a336e28452926e
  source_commit: 7e2b1ec9109dd2e63c0d02942af5d107d73504b1
  target_sha256: 763393d851f5aeb13e41ad42865159421b2e90c374e6130b03ed8ce8cbf86758
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [risk_level, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 5f251afd6358e31e47ce90ea3103d7d434e7a1ebdaff23c1dca310bc3dc46bfd
  translated_at: 2026-12-08T12:46:21Z
  stamped_at: 2026-12-08T12:46:21Z
  reviewed_by: null
---

# Runner isolation and protection

Runners (or execution agents) are the environments where CI/CD pipelines are actually processed. If a runner is compromised, the entire build and delivery chain can be manipulated - from the introduction of backdoors to the exfiltration of secrets or the sabotage of artefacts.

> Runner security determines how far automated execution can be trusted.

---

## 🎯 Objectives {#-objetivos}

- Ensure that pipelines are executed in secure, controlled and ephemeral environments;
- Prevent malicious code from compromising the runner or escaping the pipeline context;
- Reduce the attack surface associated with shared, persistent or misconfigured runners.

---

## 🛠️ Practices {#️-práticas}

1. **Execution on ephemeral or re-imageable runners**  
   - Each job must run in an isolated environment (e.g. VM, container);
   - Runners must be destroyed, restored or validated after each execution.

2. **Segregation by risk level and by project**  
   - L2 and L3 applications must not share runners with external or less critical projects;
   - Production runners must be dedicated and isolated from development environments.

3. **Hardening of execution environments**  
   - Runners must be minimal, up to date and have the smallest possible attack surface;
   - The base system must have strict control over binaries, permissions and active services.

4. **Integrity verification of agents and base images**  
   - Images must be signed and of validated origin;
   - The binaries and scripts used must be verified by hash or digital signature.

5. **Prohibition of privileged execution**  
   - Pipeline jobs must not run as `root` nor with elevated permissions;
   - Execution of commands such as `sudo`, `setcap`, or direct access to `docker` must be blocked.

---

## ⚖️ Proportional application by risk level {#️-aplicação-proporcional-por-nível-de-risco}

| Level | Mandatory requirements                                   | Enhanced requirements                                       |
|-------|------------------------------------------------------------|--------------------------------------------------------------|
| **L1** | Up-to-date runners                                        | Basic isolation per job (`CIC-006` mandatory from L2) |
| **L2** | Dedicated runners per project; hardened image             | Periodic integrity verification                         |
| **L3** | Ephemeral runners, segregated by criticality; signed images | Formal hardening; no root; continuous auditing         |

---

## 📝 Practical examples {#-exemplos-práticos}

- **GitHub Actions**  
  - Use of dedicated `self-hosted runners` per project or critical application;  
  - Validation of images with `act`, `cosign` or `sigstore`.

- **GitLab Runners**  
  - `autoscaling runners` (on Kubernetes, EC2 spot) for per-job isolation;  
  - Execution via `docker+machine` or `k8s` with automatic destruction.

- **Azure DevOps**  
  - Dedicated pools per project; use of minimal images with pre-applied hardening;  
  - Blocking of access to local resources and disabling of elevated privileges.

- **Jenkins**  
  - Agents controlled by labels and node restriction (logical isolation);  
  - Pipelines with `agent { docker { image: "signed" } }` and prior hardening.

---

## 📉 Mitigated risks {#-riscos-mitigados}

- Persistence of malware between executions (OSC&R: CI0009);
- Exfiltration of secrets via contaminated runners (OSC&R: CI0003, CI0016);
- Privilege escalation via excessive permissions (OSC&R: SC0006);
- Compromise of the build through manipulation of the environment (OSC&R: CI0005).

---
