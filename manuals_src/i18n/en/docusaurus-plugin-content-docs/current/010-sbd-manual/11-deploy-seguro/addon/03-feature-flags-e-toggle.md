---
id: 03-feature-flags-e-toggle
title: Feature Control with Feature Flags
description: Use of feature toggles with security, traceability and the capacity for reversal in production.
tags: [tipo:anexo, grupo:execucao, tema:feature-flags, toggles, deploy, rastreabilidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/addon/03-feature-flags-e-toggle.md
  source_sha256: fecb07b22ae2134420ec71b968b163ec7177176dd66b46d74625c1d4feae2f7c
  source_commit: fa24962dcc95222de19014372a11fc4d0a11beeb
  target_sha256: 8ed82aef3f2c5fd1f380d65942b99199147f5f577df35435b8d4975ba85fe830
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, traceability, validation_evaluation]
  glossary_sha256: 791b3374202cc3ed2b0d68b998cd9c76f1fd67a2b25943ac66107af214830d65
  translated_at: 2026-12-08T12:47:31Z
  stamped_at: 2026-12-08T12:47:31Z
  reviewed_by: null
---


# Secure Use of Feature Flags and Toggles

## Objective {#-objetivo}

To establish good practices for the secure use of feature flags (or toggles), with a focus on:

- Minimising the risk of failures in production;
- Enabling progressive and reversible deliveries;
- Reinforcing traceability, governance and formal validation;
- Preventing abuse or uncontrolled behaviour at runtime.

---

## 🧬 What Feature Flags are {#-o-que-são-feature-flags}

Feature flags are mechanisms that make it possible to activate or deactivate functionality without a new deployment, based on configuration rules. They are used for:

- Progressive delivery;
- Canary releases;
- A/B testing;
- Failure containment;
- Operational management of critical functionality.

### Common types of toggles {#tipos-comuns-de-toggles}

| Type                    | Description                                                    | Practical example                                  |
|-------------------------|--------------------------------------------------------------|--------------------------------------------------|
| **Release Toggle**      | Controls functionality under development                  | New API visible only to the internal team        |
| **Ops Toggle**          | Switches technical flows or sensitive integrations on/off        | Temporarily deactivating the sending of emails        |
| **Permission Toggle**   | Defines who can access a functionality                 | Only admins access internal dashboards           |
| **Experiment Toggle**   | Supports experiments and optimisations by user group | Showing a new layout to 50% of users       |
| **Kill Switch**         | Deactivates functionality immediately                   | Interrupting notifications after an incident          |

---

## 🛠️ How to apply {#️-como-aplicar}

### 🔐 Security and isolation {#-segurança-e-isolamento}

- Never use toggles as a substitute for access control;
- Evaluate toggles in the backend, and not only in the frontend;
- Avoid client-side toggles for sensitive logic;
- Ensure that all the associated logical paths are testable.

### 🛡️ Traceability and metadata {#️-rastreabilidade-e-metadata}

Each toggle must have:

- A unique and descriptive name;
- An owner (responsible team or person);
- A scope (environment, group, tenant, region...);
- An activation condition and an expiry condition;
- A functional and security justification.

### 📜 Management as code {#-gestão-como-código}

- Manage toggles as infrastructure (e.g. Feature Flags as Code);
- Version the configuration (YAML, JSON, etc.);
- Apply via PRs, with review and formal approval.

---

## 🧪 Example of toggle metadata {#-exemplo-de-metadata-de-toggle}

```yaml
toggle: enable_enhanced_logging
description: Ativa logging estendido para debugging
owner: equipa-devsecops
enabled_by_default: false
scope: ["staging", "grupo-beta"]
expires_after: 2027-03-01
justification: Necessário para investigação de comportamento anómalo
```

---

## ⚠️ Risks and bad practices {#️-riscos-e-más-práticas}

| Anti-pattern                        | Consequence                                      |
|----------------------------------|---------------------------------------------------|
| Toggle without an owner                 | Nobody knows who controls it                      |
| No expiry                    | Accumulated technical debt                          |
| Evaluation only in the frontend     | Bypass possible through UI manipulation             |
| Silent toggle (no logs)     | Difficulty in debugging and auditing              |
| No defined fallback            | Unpredictable behaviour if switched off           |

---

## ✅ Good practices {#-boas-práticas}

- Define a periodic review SLA (e.g. all toggles reviewed monthly);
- Alert on toggles active for more than 60 days;
- Block merges of code with toggles without metadata;
- Validate the alternative paths (with and without the toggle active);
- Include toggles in the release approval process.

---

## 🧰 Supporting tools {#-ferramentas-de-suporte}

| Example tool | Type               | Notes                                     |
|--------------------|-----------------------|-------------------------------------------|
| **LaunchDarkly**   | SaaS                  | Dashboards, multi-language SDKs          |
| **Unleash**        | Open Source / SaaS    | Self-hosted, rollout strategy        |
| **Flagsmith**      | SaaS / Open Source    | Integration with GitOps and RBAC              |
| **FeatureHub**     | Open Source           | Focus on multiple teams, multi-tenancy  |

---

## 📎 Cross-references {#-referências-cruzadas}

| Document / Chapter              | Relation to this topic                             |
|-----------------------------------|---------------------------------------------------|
| Ch. 01 - Application Criticality Classification | Risk assessment associated with toggles            |
| Ch. 06 - Secure Development  | Testability of conditional paths            |
| Ch. 10 - Security Testing     | A/B tests, induced failures and fallback           |
| Ch. 11 - Secure Deployment           | Toggles as an execution control mechanism    |
| Ch. 12 - Monitoring and Operations           | Active observation of behaviour with toggles    |

---

Toggles must be treated as critical runtime assets, because they have direct implications for security and operational risk.
