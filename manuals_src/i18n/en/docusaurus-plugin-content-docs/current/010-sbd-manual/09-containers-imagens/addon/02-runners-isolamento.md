---
id: runners-isolamento
title: Runners, Isolated Execution and Controlled Environments
description: Assurance of secure and controlled execution of containers in pipelines and shared environments
tags: [runners, isolamento, pipelines, execucao, seguranca, cicd]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/09-containers-imagens/addon/02-runners-isolamento.md
  source_sha256: 13d6c440a038064e99c0233443a84fc1aaa738b5483ad5a8601c82a63cd805dc
  source_commit: 94f492f5fbb143d7d84cbfa5a80c47faf8e5bff0
  target_sha256: 1238ac8795c8d49645edcad5c1190ee31d303fb97eb9230607a78d910e155619
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, cycle_iteration, lifecycle_phase]
  glossary_sha256: 540a567690bfaae3ed63f8daa0b0c330aa13d74eb75447cdd7313723f8fa76c2
  translated_at: 2026-12-08T12:46:50Z
  stamped_at: 2026-12-08T12:46:50Z
  reviewed_by: null
---

# Runners, Isolated Execution and Controlled Environments

## Objective {#-objetivo}

Ensure that all containers are executed in isolated, controlled and auditable environments, especially in the context of CI/CD pipelines and automated execution, mitigating process risks and technical compromise risks, namely:

- Compromise of the host or of other jobs;
- Privilege escalation;
- Undue persistence of sensitive data between executions;
- Execution of unassessed artefacts in shared environments;
- Implicit acceptance of risk by way of automation.

In a modern SSDLC, runners are not merely infrastructure:  
they are points where trust materialises, where artefacts move from “built” to “executed”.

---

## 🧬 What runners and execution environments are {#-o-que-são-runners-e-ambientes-de-execução}

Runners are execution agents responsible for running CI/CD tasks or container workloads, typically on platforms such as:

- GitHub Actions (`runners`)
- GitLab CI (`runners`)
- Azure DevOps (`agents`)
- Jenkins (`executors`)
- Kubernetes Jobs, CronJobs or temporary pods

Regardless of the platform, a runner always represents an environment where implicit decisions occur:  
which image is executed, with which permissions, in which context and with what impact.

An isolated execution environment must ensure, at a minimum:

- Separation of namespaces (process, network, filesystem);
- No persistence between executions;
- Execution with a non-root user and minimal permissions;
- Explicit limitation of resources (CPU, memory, storage);
- Inability to affect parallel or future executions.

Shared and generic runners are critical points of process risk, because a successful execution may be interpreted, wrongly, as implicit authorisation.

---

## 📘 Types of runners and risk levels {#-tipos-de-runners-e-níveis-de-risco}

| Type                     | Examples                               | Associated risk                       | Operational notes                                  |
|--------------------------|----------------------------------------|---------------------------------------|-----------------------------------------------------|
| Shared (multi-tenant)| GitHub hosted, GitLab shared            | High – common surface            | Avoid in L2/L3 pipelines                           |
| Self-managed               | Azure DevOps agent, on-prem runners     | Moderate – depends on hardening       | Acceptable if isolated and auditable                    |
| Ephemeral and dedicated       | K8s Jobs, temporary runners           | Low – strong isolation              | Preferred: recreated per execution                 |

The choice of runner type is a risk decision, not merely one of operational convenience.

---

## 🛠️ How to apply isolated execution {#️-como-aplicar-execução-isolada}

Secure execution requires that the runner does not introduce implicit trust nor amplify upstream errors:

1. Avoid shared runners in L2/L3 pipelines (`CIC-006`), and do not use them in critical or regulated projects (L3);
2. Run containers in isolated environments with no persistent state between jobs (mandatory at L2/L3, `CIC-006`); ephemeral, destroyed after each execution, at L3 (`CIC-010`), and recommended at L1/L2;
3. Prohibit privileged execution (`--privileged`, `--cap-add`, access to `/var/run/docker.sock`);
4. Apply explicit resource limits (CPU, RAM, storage);
5. Ensure that the execution user has no administrative permissions;
6. Apply additional sandboxing (e.g. gVisor, Kata Containers) when the risk justifies it;
7. Restrict the images allowed on the runner (see `01-imagens-base.md`);
8. Control and justify any access to the network or external storage;
9. Record and monitor executions, including isolation failures and evasion attempts.

These controls do not replace human decision, but they reduce the impact of wrong or implicit decisions.

---

## 📂 Where and how to configure {#-onde-e-como-configurar}

| Platform       | Recommended isolation practice                                  |
|------------------|---------------------------------------------------------------------|
| GitHub Actions   | Self-hosted runners in ephemeral environments (e.g. Kubernetes)         |
| Azure DevOps     | Agents in dedicated containers; no access to the host                 |
| GitLab CI        | Docker/Kubernetes runners with a strict isolation policy         |
| Jenkins          | Execution in ephemeral containers with a read-only filesystem            |
| Kubernetes       | Temporary pods with `securityContext`, PSA and quotas                |

Regardless of the platform, at L2/L3 the runner must not share persistent state between jobs (`CIC-006`), and at L3 it must not outlive the execution (`CIC-010`); at the other levels, the ephemeral runner is recommended.

---

## 🔍 Runners as a point of implicit decision {#-runners-como-ponto-de-decisão-implícita}

Whenever a runner executes a container:

- an image has been implicitly accepted;
- a permissions context has been implicitly authorised;
- a potential impact has been implicitly assumed.

Therefore:
- the execution must be traceable;
- the context must be reproducible;
- the decision must be justifiable a posteriori.

Without these elements, automation turns into systemic risk.

---

## ✅ Good practices {#-boas-práticas}

- Isolate runners by project, domain or namespace;
- Recreate runners on each execution (no persistent cache);
- Monitor resource usage and execution anomalies;
- Prohibit access to the internal network by default;
- Use labels and restrictions to enforce secure execution;
- Integrate technical enforcement (OPA/Kyverno) without replacing governance.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                         | Relation to runners and execution                  |
|----------------------------------|-------------------------------------------------|
| `01-imagens-base.md`             | Images allowed in execution environments    |
| `05-policies-runtime-opa.md`    | Technical enforcement of policies                |
| `06-inventario-sbom.md`         | Inventory of the execution environment              |
| [`09-risco-processo-imagens.md`](/sbd-toe/sbd-manual/containers-imagens/addon/riscos-processo-imagens) | Separation between automatic execution and decision   |
| [`aplicacao-lifecycle.md`](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle) | Operational application in the lifecycle          |
