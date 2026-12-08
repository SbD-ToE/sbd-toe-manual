---
id: risco-supply-chain
title: Supply Chain Threats
description: Types of attack via dependencies and practices for detection and mitigation
tags: [dependencias, sbom, sca, supply-chain, risks]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/addon/06-risco-supply-chain.md
  source_sha256: 910d7fddf451e503d329ed047341e5dc1de3037a3e53afef19050d9985626daf
  source_commit: 13d4cd178f2761170783f3feb75619e658a81355
  target_sha256: 38f1397b1833ee83528721887d10863c776f460d5aa79c2ea8f431cbb9f8c906
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [mirror_osf, requirement_runtime, threat, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 4cce70b5cfc2e7f0b56487f604dd279b14deef71e52f5054b07b77c12fb42bce
  translated_at: 2026-12-08T12:45:49Z
  stamped_at: 2026-12-08T12:45:49Z
  reviewed_by: null
---

# Supply Chain Threats

## Objective {#-objetivo}

Identify the main attack vectors in the software supply chain, with an emphasis on external dependencies, and establish effective technical and organisational countermeasures.

> ⚠️ Supply chain attacks exploit the **implicit trust in third-party packages** used at build time or runtime.

---

## 🔧 Common types of attack {#-tipos-comuns-de-ataque}

| Threat Type            | Description                                                        | Example (illustrative or public case) |
|----------------------------|------------------------------------------------------------------|---------------------------------|
| **Typosquatting**          | Package with a name similar to that of a well-known one                        | `lodashs` instead of `lodash` (illustrative) |
| **Dependency Confusion**  | Resolving packages from the public registry instead of the private one            | `internal-lib` published externally (illustrative) |
| **Account hijack**        | Compromised dev account publishes a malicious update             | `ua-parser-js` (2021)           |
| **Abandoned package**      | Unmaintained library used as a vector                     | `event-stream` (2018)           |
| **Code Injection**         | Malicious payload in the `postinstall` or script                    | `node-ipc` (2022)               |

---

## 🔐 Mitigation strategies {#-estratégias-de-mitigação}

### 1. **Origin verification** {#1-verificação-de-origem}

- Use internal repositories, proxies or mirrors
- Block the installation of packages from outside an approved origin

### 2. **Name monitoring** {#2-monitorização-de-nomes}

- Audit new packages added to `package.json`, `pom.xml`, etc.
- Use typosquatting alerts with tools (e.g. Socket.dev, npm-proxy-check)

### 3. **Review of embedded scripts** {#3-revisão-de-scripts-embutidos}

- Detect `postinstall`, `preinstall`, `install` with executable scripts
- Use flags such as `--ignore-scripts` where appropriate

### 4. **Approval and timeout policies** {#4-políticas-de-aprovação-e-timeout}

- Require review of new packages before use
- Apply a TTL to abandoned dependencies

### 5. **Build isolation and validation** {#5-isolamento-e-validação-de-build}

- Use clean and immutable environments for the build
- Sign artefacts and validate integrity

---

## 📖 Case studies {#-casos-de-estudo}

### `event-stream` {#event-stream}

- Popular npm package with access transferred
- An update introduced the `flatmap-stream` dependency containing malware
- Affected financial applications

### `ua-parser-js` {#ua-parser-js}

- Hijack of the maintainer's npm account
- Version published with a cryptocurrency miner
- Detected by the community via GitHub Actions

---

## ✅ Operational recommendations {#-recomendações-operacionais}

| Practice                                   | Apply in               |
|-------------------------------------------|---------------------------|
| Internal proxy with an origin allowlist  | L2 and L3 (`DEP-005`); recommended at L1 |
| Formal approval of new packages        | L2 and L3                  |
| Scan for malicious scripts in packages     | L2 and L3                  |
| TTL for dependencies that are not updated     | Recommended (L2 and L3); no requirement in the catalogue |
| Alerts for typosquatting and suspicious names| L3 (high)             |

---

## 🔗 Links to other files {#-ligações-com-outros-ficheiros}

| Document                   | Link with the supply chain                           |
|-----------------------------|---------------------------------------------------------|
| [`03-governanca-libs-terceiros.md`](./governanca-libs-terceiros) | Approval of suspicious or risky packages         |
| [`04-integracao-ci-cd.md`](./integracao-ci-cd) | Execution of validators and blocking scripts         |
| [`07-controle-registos-origem.md`](./controle-registos-origem) | Reinforcement of trusted origin and internal mirrors      |

---

> 🚫 Ignoring the supply chain means trusting code executed outside the organisation's control.
