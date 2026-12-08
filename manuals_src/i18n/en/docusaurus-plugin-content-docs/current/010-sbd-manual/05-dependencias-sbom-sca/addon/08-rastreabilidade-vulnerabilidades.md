---
id: rastreabilidade-vulnerabilidades
title: Traceability between Vulnerabilities, Components and Actions
description: Model linking SCA findings, SBOM, backlog and releases
tags: [dependencias, sbom, sca, supply-chain, rastreabilidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/addon/08-rastreabilidade-vulnerabilidades.md
  source_sha256: ca9fccefa641b568077dba852259a200fbd82805c14ed94d106b4692f71a6c2d
  source_commit: faeb8a1a6b24265468ba8aaad1a93acf6565cd3d
  target_sha256: 5ae65e60b581879b476de7096b298cdc197e53c68daa98719fcb706dd74f23ed
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [framework_source_corpus, traceability, validation_evaluation]
  glossary_sha256: 99a5f07ee3c4654e260f32075393a9d83a7dc4abca2fba2838a1946298f77229
  translated_at: 2026-12-08T12:45:51Z
  stamped_at: 2026-12-08T12:45:51Z
  reviewed_by: null
---

# Traceability between Vulnerabilities, Components and Actions

## Objective {#-objetivo}

Ensure that each vulnerability identified in third-party components has **complete traceability** from its origin (SBOM + SCA), through analysis, to remediation or documented acceptance.

> ✅ This traceability makes it possible to demonstrate compliance, mitigate risks in a justified way, and maintain control over the real security state of the dependencies.

---

## 🔢 Elements of traceability {#-elementos-da-rastreabilidade}

| Element                 | Example                                      |
|--------------------------|----------------------------------------------|
| **Component**           | `org.apache.logging.log4j:log4j-core@2.14.1`  |
| **SBOM identifier**   | `pkg:maven/org.apache.logging.log4j/log4j-core@2.14.1` |
| **Finding / CVE**        | `CVE-2021-44228`                             |
| **Scanner / Report**  | `grype`, `snyk`, `OWASP DC`, etc.            |
| **Affected artefact**    | `app-backend-1.2.5.jar`                      |
| **Origin commit**     | `abc123` (pull request where the dep was used) |
| **Associated task**     | `EX-SEC-456` (issue, PR or remediation task)  |
| **Final state**         | Fixed / Accepted with justification         |

*Illustrative identifiers (`EX-…`); they do not correspond to the Requirements Catalogue of Ch. 02.*

---

## 📄 Record template {#-template-de-registo}

```yaml
# Identificadores ilustrativos (EX-…); não correspondem ao Catálogo de Requisitos do Cap. 02.
- cve: CVE-2021-44228
  componente: log4j-core@2.14.1
  purl: pkg:maven/log4j/log4j-core@2.14.1
  artefacto: app-v1.2.5.jar
  introduzido_por: commit abc123
  tarefa: EX-SEC-456
  decisao: corrigido
  evidencias:
    - commit: def789
    - release: v1.2.6
    - scanner: grype-scan-2024-06-02.json
```

> 📁 It is suggested that this record be kept in a versioned file (`vulns.yaml`) or in a database integrated with Jira or GitHub Projects.

---

## 🛠️ Integration with ALM / backlog {#️-integração-com-alm--backlog}

- SCA findings must **automatically create remediation tasks** (via API or webhook)
- Tickets must contain:
  - Link to the CVE (NVD, GH Advisory)
  - Affected components
  - SBOM + affected pipeline
  - Acceptance criterion (validated fix or approved exception)

> 🔗 Use normalised labels: `cve`, `sca`, `seguranca`, `sbom`, `rastreabilidade`

---

## ✅ Finding closure criteria {#-critérios-de-conclusão-de-finding}

| Final state        | Mandatory requirements                                  |
|---------------------|-------------------------------------------------------------|
| **Fixed**       | PR with the update, new release validated by SCA                |
| **Accepted**          | Technical justification + AppSec/documented approval        |
| **Mitigated**        | Compensating control + technical validation + defined deadline  |
| **Obsolete**        | Package no longer in use (excluded from the current SBOM)         |

---

## 🔗 Links to other files {#-ligações-com-outros-ficheiros}

| Document                   | Role in traceability                          |
|-----------------------------|---------------------------------------------------------|
| [`01-inventario-sbom.md`](./inventario-sbom) | Source of components by version                        |
| [`02-analise-sca.md`](./analise-sca) | Generates findings with references to CVEs                   |
| [`04-integracao-ci-cd.md`](./integracao-ci-cd) | Connects findings to the artefact and release                 |
| [`09-excecoes-e-aceitacao-risco.md`](./excecoes-e-aceitacao-risco) | Formalises acceptance of findings if they are not fixed |

---

> 🔒 To serve audits, incident response and security governance, traceability must be systematised, versioned and accessible.
