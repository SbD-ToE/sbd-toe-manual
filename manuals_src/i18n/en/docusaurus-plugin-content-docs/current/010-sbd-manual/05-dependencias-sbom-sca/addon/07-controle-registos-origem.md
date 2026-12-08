---
id: controle-registos-origem
title: Control of Registries and Package Origin
description: Policies for internal repositories, proxies, mirrors and provenance validation
tags: [dependencias, sbom, sca, supply-chai, invetario]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/addon/07-controle-registos-origem.md
  source_sha256: 3c2ec29c8775ec8caa6eb2db2dc0363c2b042b2632341fc4d0230de032a49afc
  source_commit: faeb8a1a6b24265468ba8aaad1a93acf6565cd3d
  target_sha256: 0ff6530a269716bd818a9a8444252606275c297a881304791514bc727b160aa5
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [framework_source_corpus, mirror_osf, provenance, validation_evaluation]
  glossary_sha256: b909cd447626667c96fedf18d490eef8e68ff128ac40800b9116804a557a9bf3
  translated_at: 2026-12-08T12:45:50Z
  stamped_at: 2026-12-08T12:45:50Z
  reviewed_by: null
---

# Control of Registries and Package Origin

## Objective {#-objetivo}

Ensure that all third-party dependencies are obtained from **controlled, audited and trusted origins**, minimising the risk of attacks via public registries or unverified sources.

> ⚠️ Installing a package from a public repository may execute malicious code without any alert, and that is the risk this control addresses.

---

## 🔢 Concept of a trusted repository {#-conceito-de-repositório-confiável}

A repository is considered trusted when it:

- Is **internal or proxied**, controlled by the organisation
- Allows **auditing the history** of the packages used
- Implements **replication, caching and quarantine policies**
- Prevents direct access to external sources without validation

---

## 🏠 Technical options for an internal registry {#-opções-técnicas-para-registo-interno}

| Technology         | Languages / Formats       | Main characteristics                         |
|--------------------|------------------------------|-----------------------------------------------------|
| **Verdaccio**      | npm / Yarn (Node.js)         | Docker-ready, simple, caching + controlled fallback |
| **Sonatype Nexus** | Maven, npm, PyPI, Docker     | Enterprise-ready, RBAC, auditing and CI integration    |
| **JFrog Artifactory** | Multiple ecosystems     | Scalable, retention policies and replicators        |
| **GitHub Packages**| npm, Maven, Container        | Integration with GitHub Actions                      |

---

## 🚀 Controlled fallback strategy {#-estratégia-de-fallback-controlado}

1. The repository tries to obtain the package **locally**.
2. If it does not exist, it tries an external source **under policy validation** (domain whitelist or GPG keys).
3. The package is **cached locally** for future builds.
4. All accesses are **audited and tracked**.

> This approach reduces exposure to compromised packages, because no package enters the build without going through the controlled source.

---

## 📝 Configuration recommendations {#-recomendações-de-configuração}

- Disable external `--registry` by default
- Provide `.npmrc`, `.pip.conf`, `settings.xml` with a predefined origin
- Prohibit installation with `latest` or without fixed versioning
- Validate package hashes or signatures (where supported)

---

## ✅ Additional benefits {#-benefícios-adicionais}

- Reproducibility of builds
- Less dependence on external availability (resilience)
- Faster build time with local caching
- Compliance with audit requirements (CRA, NIS2, ISO 27001)

---

## 🔗 Links to other files {#-ligações-com-outros-ficheiros}

| Document                   | Link to origin registries                      |
|-----------------------------|-----------------------------------------------------------|
| [`06-risco-supply-chain.md`](./risco-supply-chain) | Mitigates typosquatting and downloads of unknown origin  |
| [`04-integracao-ci-cd.md`](./integracao-ci-cd) | Pipelines must use trusted registries only           |
| [`03-governanca-libs-terceiros.md`](./governanca-libs-terceiros) | Defines who approves packages and which ones may be replicated |

---

> 🔒 The use of internal repositories with controlled fallback is mandatory from L2 (`DEP-005`) and recommended at L1.
