---
id: policy-gestao-segredos
title: Secrets Management Policy
description: Organisational policy that defines the requirements for the storage, injection, rotation, audit and revocation of secrets (keys, tokens, credentials, certificates) in applications, CI/CD pipelines, containers and infrastructure, proportional to the criticality level (L1, L2, L3).
tags: [policy, segredos, secrets, vault, OIDC, rotação, pipeline, container, infraestrutura, cap07, cap09, cap11, L1, L2, L3, governance, credenciais]
grupo: pipeline-entrega
sidebar_position: 18
translation:
  source_locale: pt
  source_path: 020-assets/policies/18_policy-gestao-segredos.md
  source_sha256: bf815a211c1c6dec7c9fb0a0da8a4c4d5f63a8b65bfa5004269eaf2c7f30425b
  source_commit: e3f4c09a936478942dae5016870d3b556dbde0b4
  target_sha256: e5cc170d503f8545dff553d0815e4e34d7bdf489dcb5ad30116939bb1af5716b
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [ai_service_vendor, audit_trail, cycle_iteration, eu_ai_deployer, eu_ai_high_risk_system, eu_ai_system, eu_startups, framework_source_corpus, gdpr_pseudonymisation, lifecycle_phase, practitioner_manual, requirement_runtime, role_juridico, role_tech_lead, sbdtoe_sbd, traceability]
  glossary_sha256: 3e452a1bf8bcb32b32ac8d4a58ad3fe7c3693012f360ba00164e6089450ac9fc
  translated_at: 2026-12-08T12:48:56Z
  stamped_at: 2026-12-08T12:48:56Z
  reviewed_by: null
---

# Secrets Management Policy

## 1. Objective {#1-objetivo}

This policy defines the requirements for **managing the complete lifecycle of secrets**: API keys, access tokens, passwords, certificates, database credentials and any other values that, if exposed, allow unauthorised access to systems, data or infrastructure.

A secret exposed in a repository, a log, a container image or a pipeline gives direct access to the systems it protects and, until it is rotated, the exposure remains. For this reason, secrets management is treated as a security control whose failure can compromise the organisation's entire security posture.

The objective of this policy is to ensure that:

- No secret is stored in code repositories, logs, images or build artefacts
- Secrets are managed centrally in secrets vaults with controlled and audited access
- Secrets in pipelines are injected ephemerally, preferably via OIDC/workload identity (mandatory status by level in section 5.2)
- Rotation is automated or scheduled, with TTLs defined by type and criticality level
- Revocation in the event of exposure is immediate and verifiable

---

## 2. Scope {#2-âmbito}

This policy covers all secrets used in the development, pipeline, runtime and infrastructure contexts, regardless of type:

- Access credentials for databases, caches, queues and messaging systems
- API keys for external services
- Access tokens for cloud systems, image registries and artefact repositories
- CI/CD tokens (pipeline tokens, deploy keys)
- TLS/mTLS certificates and their associated private keys
- Encryption keys for data at rest or in transit
- Service account passwords

---

## 3. Absolute prohibitions {#3-proibições-absolutas}

The following practices are prohibited, regardless of criticality level or context:

| Prohibited practice | Justification |
|---|---|
| Hardcoding secrets in source code | Propagation through version history; impossible to rotate without changing code |
| Secrets in versioned configuration files (e.g. committed `.env`, `application.yml` with passwords) | Exposure to everyone with read access to the repository |
| Secrets in environment variables that are not masked in pipeline logs | Exposure in logs, often stored without adequate access control |
| Secrets embedded in container images | Impossible to rotate without a rebuild; exposure in the image layers |
| Secrets in build artefacts (JARs, wheels, binaries) | Uncontrolled distribution of the secret along with the artefact |
| Use of "global secrets" shared across multiple pipelines or environments | Violation of the principle of least privilege; compromising one pipeline compromises all of them |
| Production secrets accessible in development environments | Unnecessary exposure; risk of leakage through a less controlled environment |

:::warning
Detection of hardcoded secrets in code or configuration must be automated in the pipeline (secret detection). Any finding blocks the merge at all levels (Policy 17 §4.1), regardless of the severity of the other gates.
:::

---

## 4. Centralised storage {#4-armazenamento-centralizado}

All secrets must be stored in a centralised secrets vault, with controlled and audited access:

| Requirement | L1 | L2 | L3 |
|---|---|---|---|
| Centralised secrets vault in use | Recommended | Mandatory | Mandatory |
| Vault access controlled by RBAC with least privilege | Recommended | Mandatory | Mandatory |
| Vault access audited and log retained | Recommended | Mandatory | Mandatory |
| Production secrets segregated from the other environments | Recommended | Mandatory | Mandatory |
| Vault with high availability and backup | Recommended | Mandatory | Mandatory |

Reference tools: HashiCorp Vault, AWS Secrets Manager, Azure Key Vault, GCP Secret Manager.

---

## 5. Runtime injection {#5-injeção-em-runtime}

Secrets must be injected into applications and pipelines exclusively at execution time, and never persisted permanently in the file system or in environment variables:

### 5.1 Applications {#51-aplicações}

- [ ] Secrets injected via environment variable at runtime (not at build time)
- [ ] Environment variables holding secrets not exposed in diagnostic endpoints or health checks
- [ ] Preferred alternative at L2/L3: direct access to the vault via SDK at runtime, using the workload's identity

### 5.2 CI/CD pipelines {#52-pipelines-cicd}

- [ ] Secrets referenced via the CI system's native mechanism (`secrets.*`, `CI/CD Variables masked`, `Variable Groups`)
- [ ] Output of commands that access secrets masked in the logs
- [ ] Cloud credentials via OIDC/workload identity (ephemeral token, TTL ≤ 1h), which eliminates long-lived static keys. L1: recommended; L2: mandatory where the platform supports it (otherwise, short-lived secret with rotation); L3: mandatory

### 5.3 Containers {#53-containers}

- [ ] Secrets mounted as orchestrator secret volumes (e.g. Kubernetes Secrets, with encryption at rest)
- [ ] Preferred alternative at L3: access via the vault with workload identity (e.g. Vault Agent, AWS IRSA, GCP Workload Identity)
- [ ] Secrets never passed as a Docker ARG during the build

---

## 6. TTL, rotation and revocation {#6-ttl-rotação-e-revogação}

### 6.1 TTL by secret type {#61-ttl-por-tipo-de-segredo}

| Secret type | Recommended maximum TTL | L3 (mandatory maximum TTL) |
|---|---|---|
| Pipeline tokens (ephemeral OIDC) | ≤ 1 hour | ≤ 1 hour |
| API access tokens (short-lived) | ≤ 24 hours | ≤ 8 hours |
| Database credentials (automatic rotation) | 30 days | 15 days |
| API keys for external services | 90 days | 30 days |
| TLS certificates (application) | 1 year | 90 days |
| Data encryption keys | 1 year (with envelope rotation) | 90 days |

The values in the «Recommended maximum TTL» column apply to L1 and L2 as a recommendation, and are mandatory at L2 for the credentials used by pipelines (`CIC-009`); at L3 the right-hand column applies, and it is mandatory. The periods in this table are the Manual's choice. The 1-hour TTL of OIDC tokens and of agent identities (§9) applies at any level, whenever that mechanism is used.

### 6.2 Rotation {#62-rotação}

- [ ] Automated rotation wherever the issuing system supports it (e.g. Vault dynamic secrets, AWS IAM roles, OIDC)
- [ ] Scheduled manual rotation for secrets without automatic rotation support, with alerts before expiry
- [ ] Rotation verifiable without code changes or image rebuilds
- [ ] Auditable rotation history

### 6.3 Revocation on suspected exposure {#63-revogação-por-exposição-suspeita}

When the exposure of a secret is suspected or confirmed:

1. Revoke the secret immediately (do not wait for the TTL)
2. Issue a new secret and distribute it to the systems that depend on it
3. Review the vault access logs to assess misuse during the exposure period
4. Record the incident and notify in accordance with the Traceability Policy and the IRP process

When what failed is not a secret but the cryptographic mechanism itself (broken algorithm, library flaw, weak random value generator), every key that depends on it is affected. The response is that of [Policy 32 §5.1](/sbd-toe/assets/policies/policy-irp#51-mecanismo-criptográfico-comprometido).

### 6.4 Key lifecycle and certificate inventory {#64-ciclo-de-vida-das-chaves-e-inventário-de-certificados}

The application's cryptographic keys (data encryption, signing, TLS) follow a lifecycle defined per key type (`ENC-007`). This section is mandatory at L2 and L3 and recommended at L1:

| Phase | What is required |
|---|---|
| Generation | In a vault or HSM, with an approved random generator and the algorithm and size from the list of primitives (`ENC-003`) |
| Distribution | Only over an encrypted and authenticated channel, to the systems that use it |
| Storage | In a vault or HSM; never in code, images or versioned configuration files |
| Backup and archiving | Encrypted, with restricted access and kept separate from the backups of the data the key protects |
| Recovery | Documented and tested procedure, recording who recovered the key |
| Rotation and retirement | Within the periods of §6.1; a retired key is kept only to decrypt existing data |
| Change of algorithm | When the new key uses a different algorithm, there is a plan for the data that the old key protects, with an owner and a deadline: re-encrypt, re-wrap the data key, or keep the data decryptable until the end of retention (L2 and L3) |
| Revocation | Immediate in case of exposure (§6.3) |
| Destruction | When no data depend on the key any longer, with a record |

**Certificate inventory.** The application keeps an inventory of all its certificates (TLS, signing, mTLS clients), with owner, issuer, validity and where the private key is kept (vault, HSM, device). There is an alert before expiry (at least 30 days; 90 days at L3; the Manual's choice) and automated renewal where the issuer allows it. The organisation's public key infrastructure is out of scope for this Manual.

---

## 7. Third-party secrets and integrations {#7-segredos-de-terceiros-e-integrações}

Secrets received from third parties (e.g. supplier API keys) must be:

- [ ] Stored in the centralised vault, not in shared files or ticketing systems
- [ ] With minimum scope and permissions negotiated with the supplier
- [ ] With a known validity period and a renewal alert
- [ ] Revoked immediately when the integration is terminated

---

## 8. Responsibilities {#8-responsabilidades}

| Role | Responsibility |
|---|---|
| Developer | Never write secrets into the code (*hardcoded*); use approved injection mechanisms; report accidentally exposed secrets |
| DevOps / SRE | Manage the secrets vault; configure rotation; implement OIDC/workload identity; monitor access |
| AppSec Engineer | Define TTLs and the rotation policy; configure secret detection in the pipeline; audit vault access |
| Tech Lead | Ensure the team knows and follows this policy; do not approve PRs with hardcoded secrets |
| GRC / Compliance | Audit compliance; verify that production secrets are segregated; verify access logs |

---

## 9. AI agents as non-human *principals* {#9-agentes-ai-como-principals-não-humanos}

The previous sections deal with the secrets of traditional CI identities (*runners*, *workloads*). When an AI agent operates the organisation's pipeline or resources (a code assistant executing *tool calls*, an agent acting on PRs, in-house agents via SDK), that agent is **one more non-human *principal*** subject to the same principles as this policy, with three specialisations.

### 9.1 Dedicated identity per agent and per environment {#91-identidade-dedicada-por-agente-e-por-ambiente}

- Each AI agent has a distinct **ephemeral *workload* identity** (OIDC), with no reuse of human credentials, nor across environments (dev / staging / prod), nor across agents.
- TTL ≤ 1h (the same rule as for the other *workload identities*).
- The identity is declared in the agent's *mandate* (field `identity_ref` — see [Policy 38 — AI Agent Mandates](./policy-mandates-agentes)).

### 9.2 Per-tool *scoping* {#92-scoping-per-tool}

The agent's identity receives **only the *scopes* needed for the *tools* declared in the `tools_allowlist`** of the *mandate*, and never the maximum *scopes* supported by the runtime. Practical examples:

- Agent that opens PRs: `gh:pr:write`, `gh:repo:read`, and not `gh:repo:write` or `gh:repo:delete`.
- Agent that applies Kubernetes manifests in *staging*: `k8s:deploy:staging:apply`, and not `cluster-admin`.
- Agent that publishes packages: `npm:publish:scoped-package`, and not `npm:publish:*`.

Changing the `tools_allowlist` or the *scopes* is a change structurally equivalent to changing an IAM policy and requires a new *mandate* approval cycle (see Policy 38 §5).

### 9.3 Operational *kill-switch* {#93-kill-switch-operacional}

For agents at level A2+, the **immediate revocation** procedure ([`REQ-AGN-003`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) must be exercised periodically:

| Autonomy level | Minimum exercise cadence |
|---|---|
| A2 | Annual (in sandbox/staging) |
| A3 | Quarterly (in sandbox/staging) |
| A4 | Monthly (in sandbox/staging) |

The exercise measures the total time between triggering and effective revocation (OIDC revocation + runtime termination + namespace isolation). The result is recorded; a failed exercise is treated as operational degradation and blocks new activations of A3/A4 agents until it is resolved.

### 9.4 Specific prohibitions {#94-proibições-específicas}

- ❌ **Reusing human credentials** to authenticate the agent, which violates the fundamental principle of this policy as applied to AI *principals*.
- ❌ **A *long-lived* token (>1h)** in any AI agent identity, the same rule that applies to CI runners.
- ❌ **A `scope` that exceeds the `tools_allowlist`** of the *mandate*: excess privilege is treated as an operational incident.
- ❌ **Sharing an identity** between two agents or between an agent and a human, because it breaks the *audit trail*.
- ❌ **Operating at A3/A4 without a *kill-switch* exercised** within the required cadence.

> The rest of this policy (absolute prohibitions §3, centralised storage §4, runtime injection §5, TTL/rotation §6) applies without rewording to the case of AI agents.

---

## 10. PII and sensitive data in *prompts* (cross-link GDPR) {#10-pii-e-dados-sensíveis-em-prompts-cross-link-rgpd}

The previous sections cover classic secrets (*tokens*, keys, credentials). When an AI agent receives user input (chat, *document upload*, *form*), **personal data** enter the *prompt* and, by extension, may travel all the way to the model AI service vendor. The problem is similar, because sensitive information is flowing through an uncontrolled channel, but the applicable legal regime is the **GDPR**. This section explicitly links the two so that operational coherence is not lost at the boundary.

### 10.1 Minimisation principle {#101-princípio-de-minimização}

- The *prompt* sent to the model must contain **only the personal data strictly necessary** for the task. The GDPR minimisation principle of Art. 5(1)(c) applies directly.
- **Redaction / pseudonymisation before sending**, where feasible: replace names, e-mails and IDs with *placeholders* (`<USER_X>`, `<EMAIL_REDACTED>`) and remap them in the output.
- Where redaction is not feasible (e.g. tasks that require the literal content), the decision is recorded and reviewed at the *mandate*'s cadence (Policy 38).

### 10.2 Explicit legal basis {#102-base-legal-explícita}

Each operational use in which the agent sees PII has a **declared GDPR legal basis**: Art. 6 (consent, contract, legal obligation, legitimate interest, etc.) and, for special categories (Art. 9), a reinforced legal basis. The legal basis is recorded in the project's processing record, to which the agent's *mandate* refers, and it is revisited in the periodic reviews.

### 10.3 Processors {#103-sub-processadores}

The model AI service vendor is a **processor** when it processes personal data on behalf of the organisation (GDPR, Art. 28); if the organisation is itself a processor, the AI service vendor is «another processor» (Art. 28(2) and (4)). The contractual clause set out in [Policy 33 §10](./policy-contratacao-segura) applies:

- Contract with the processor (GDPR, Article 28(3)) with explicit clauses (retention, *training opt-out*, audit rights).
- Processing location documented; *Standard Contractual Clauses* (SCCs) or another valid mechanism for international transfers (GDPR Arts. 44–49) when the AI service vendor processes outside the EEA.
- **No PII to AI service vendors outside the approved list** ([`DEP-014`](/sbd-toe/sbd-manual/dependencias-sbom-sca/addon/catalogo-requisitos-dependencias#dep-014)) at L2 and L3; at L1, no PII to tools other than those approved by the `IDE-001`.

### 10.4 Mandatory *training opt-out* for PII {#104-training-opt-out-obrigatório-para-pii}

When the content of the *prompt* includes personal data, the AI service vendor is contractually required **not to use that content for future training of the model**. **Zero retention** is preferred for PII; where the AI service vendor keeps operational logs, retention is minimised and its purpose declared.

### 10.5 Telemetry under the control of the deployer {#105-telemetria-sob-controlo-do-deployer}

Inference logs under the organisation's control (AI Act, Article 19(1), for the provider, and Article 26(6), for the deployer / GDPR Art. 5) comply with [`OPS-003`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes) (retention: at least six months for high-risk AI systems, AI Act, Articles 19(1) and 26(6)) and [`OPS-012`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-012) (audit per *tool invocation*) with **PII redaction in the `args`** — the *audit trail* preserves enough to answer an audit without replicating the personal data.

### 10.6 Data subject rights {#106-direitos-do-titular-dos-dados}

When the user's interaction with the agent generates personal data, the GDPR rights apply (access Art. 15, rectification Art. 16, erasure Art. 17, objection Art. 21). In particular:

- **Erasure of the *audit events*** under the *deployer*'s control when the data subject exercises the right to be forgotten (subject to competing legal retention obligations).
- **Non-retention by the AI service vendor**, verified contractually. Where retention by the AI service vendor exists, the data subject must be able to exercise the right there too.

### 10.7 Proportionality {#107-proporcionalidade}

| Requirement | L1 | L2 | L3 |
|---|:--:|:--:|:--:|
| Minimisation / redaction before sending | Recommended | Mandatory where feasible | Mandatory (special categories always redacted) |
| Declared legal basis | Recommended | Mandatory | Mandatory (GRC review) |
| Processor with Article 28 clauses | Mandatory (whenever there is PII) | Mandatory | Mandatory + Legal review |
| Contracted *training opt-out* | Mandatory (whenever there is PII) | Mandatory | Mandatory |
| EEA location / SCCs where applicable | Mandatory (when there is PII and processing outside the EEA) | Mandatory | Mandatory (preference for processing in the EEA) |
| Redaction of PII in the `audit events` ([`OPS-012`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-012)) | Recommended | Mandatory | Mandatory |
| Procedure for data subject rights | Recommended | Mandatory | Mandatory (incl. erasure under the *deployer*'s control) |

### 10.8 Anti-patterns {#108-anti-padrões}

- ❌ Sending PII to an AI service vendor outside the approved list, which constitutes *shadow AI* with GDPR risk.
- ❌ Logging *prompts* with PII without redaction in [`OPS-012`](/sbd-toe/sbd-manual/monitorizacao-operacoes/addon/catalogo-requisitos-operacoes#ops-012), which makes the `audit trail` itself a repository of personal data with no specific legal basis.
- ❌ Trusting that the AI service vendor "does not use it for training" without a contractual clause, because operational statements do not replace Art. 28.
- ❌ Ignoring special categories (Art. 9 GDPR) in the prompt (health, biometric data for the purpose of uniquely identifying a natural person, racial or ethnic origin, etc.) or children's data (Art. 8), which require reinforced conditions that many chatbot use cases do not meet.
- ❌ Treating redaction as sufficient obfuscation: under the GDPR definition, pseudonymised data remain personal data.

### 10.9 Crossover with the GDPR cross-check {#109-cruzamento-com-cross-check-rgpd}

For detailed alignment with the regulation, see the [GDPR cross-check](/sbd-toe/cross-check-normativo/gdpr/intro). This section maintains operational coherence at the AppSec ↔ GDPR boundary; the cross-check deals with the legal obligations in detail.

---

## 11. Review and audit of this policy {#11-revisão-e-auditoria-desta-política}

This policy must be reviewed annually or after any of the following events:

- An incident originating from an exposed or unrotated secret
- Adoption of a new secrets vault or cloud platform
- A change of supplier with an impact on integration keys

---

## 12. Normative and technical references {#12-referências-normativas-e-técnicas}

| Reference | Relevance |
|---|---|
| SbD-ToE Ch. 07 - Secure CI/CD | Secrets management and injection in the pipeline; **US-19 — AI agents as principals in the pipeline** |
| SbD-ToE Ch. 09 - Containers and Images | Secrets kept out of images; workload identity |
| SbD-ToE Ch. 11 - Secure Deployment | Secrets in the deploy runtime |
| SbD-ToE Ch. 04 — Secure Architecture ([`ARC-015`](/sbd-toe/sbd-manual/arquitetura-segura/addon/catalogo-requisitos-arquitetura#arc-015)) | Agent as an isolated *principal*; least privilege per tool |
| Secure CI/CD Policy (`17_policy-cicd-seguro.md`) | Secret detection in the pipeline; log masking |
| Policy 38 — AI Agent Mandates | Operationalises [`REQ-AGN-001`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn): mandate, ownership, kill-switch |
| Policy 16 — Use of Support Tools | A2+ operational rules for agents |
| NIST SP 800-207 — Zero Trust Architecture | Principles applied to non-human *principals* (including AI agents) |
| OWASP Secrets Management Cheat Sheet | Reference for good secrets management practices |
| HashiCorp Vault Documentation | Reference vault; dynamic secrets; OIDC |
| NIST SP 800-57 | Key Management Guidelines |
| CIS Benchmark - Secrets Management | Reference controls |
| SSDF PO.5 | Implement and maintain secure environments for software development |
