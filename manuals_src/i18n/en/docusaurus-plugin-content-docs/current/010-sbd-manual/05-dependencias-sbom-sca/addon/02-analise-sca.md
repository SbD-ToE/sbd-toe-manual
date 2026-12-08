---
id: analise-sca
title: Vulnerability Analysis of Dependencies (SCA)
description: Software Composition Analysis practices to detect, prioritise and mitigate known vulnerabilities
tags: [dependencias, sbom, sca, supply-chain]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/addon/02-analise-sca.md
  source_sha256: 0ee55d5e44d99fbccf7e677a0c8d9341369e4a70e687acda1f999b4e663b9c2b
  source_commit: faeb8a1a6b24265468ba8aaad1a93acf6565cd3d
  target_sha256: 8616dc3139ecf0e6ee16accfa6bb9130187257ad96728d68b1249f0e78cf2161
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, framework_source_corpus, lifecycle_phase, sbdtoe_sbd, traceability, verificacao_check, verification_taxonomy]
  glossary_sha256: 4f783b58351228abe406e014b9135874758d03a9346fe70bd3fbdebcb8f4f27d
  translated_at: 2026-12-08T12:45:46Z
  stamped_at: 2026-12-08T12:45:46Z
  reviewed_by: null
---

# Vulnerability Analysis of Dependencies (SCA)

## Objective {#-objetivo}

Ensure that all external dependencies (direct and transitive) are analysed automatically and on a recurring basis for **known vulnerabilities**, with traceability between:

- Component identified in the SBOM
- Associated vulnerability (CVE)
- Affected artefact and version
- Remediation task, exception or mitigation

---

## 🚀 How the SCA process works {#-como-funciona-o-processo-de-sca}

1. The generated SBOM is used as input for the scanner.
2. Each component is compared against vulnerability databases (NVD, GitHub Advisories, OSV, etc.).
3. For each CVE found, the following are identified:
   - Severity (CVSS base score or equivalent)
   - Exploitation vector (local, remote, etc.)
   - Patch / fix status
4. A **processable report** is generated (e.g. JSON, HTML, SARIF) and, where applicable, the pipeline is blocked.

---

## 🤖 Recommended open source tools {#-ferramentas-open-source-recomendadas}

| Tool     | Languages / Support           | Remarks                             |
|----------------|-------------------------------|--------------------------------------------|
| **Syft**       | Multi-stack (Node, Java, etc.) | Generates the SBOM + integrates with Grype              |
| **Grype**      | Multi-stack                    | Vulnerability scanner with OSV/NVD    |
| **Trivy**      | Apps, containers, IaC          | SCA + SAST + secret scanning               |
| **OWASP DC**   | Java/Maven/Gradle              | OWASP Dependency-Check, well supported      |
| **OSV-Scanner**| Node, Go, Rust, Python         | Uses the OSV.dev database, integrates with GitHub       |

---

## 💳 Commercial tools with broader coverage {#-ferramentas-comerciais-com-cobertura-alargada}

| Tool       | Highlights relevant to SbD-ToE                               |
|------------------|--------------------------------------------------------------------|
| **Snyk**          | SCA, IaC scanning, CI/CD integration, policy enforcement          |
| **GitHub Advanced Security** | CodeQL + SCA + Secret scanning integrated into the repository     |
| **Jfrog Xray**    | Repositories, SCA, container scanning, centralised SBOM           |
| **WhiteSource (Mend)** | Licences, risks, policies, centralised alerts                |
| **Checkmarx One** | SAST, SCA, IaC, API Security with integration per language and pipeline |

> These tools may be justified in regulated environments or where there are large volumes of projects.

---

## 🌐 Integration into the lifecycle {#-integração-no-ciclo-de-vida}

| Moment                          | Expected action                            | Result                           |
|----------------------------------|--------------------------------------|-------------------------------------|
| 📁 Build                  | SCA scanner run with the SBOM as input | Report + build status         |
| 📑 Pull Request           | Alerts visible and findings triaged        | Conditional approval or blocking |
| ✅ Release                     | Verification of pending findings         | Go/no-go                            |
| 🚨 Vuln. disclosed       | Notification, triage and associated fix   | Issue/ticket with traceability    |

---

## ⚠️ Prioritising findings {#️-priorizando-findings}

Findings must be triaged on the basis of:

- **Severity**: scale of [Policy 19 §4.3](/sbd-toe/assets/policies/policy-estrategia-testes#43-slas-de-triagem-e-resolução): Critical = CVSS ≥ 9.0; High = CVSS 7.0–8.9; Medium = 4.0–6.9
- **Exposure**: Is the application public? Is the affected function reachable?
- **Impact**: Are sensitive data or critical actions involved?
- **Alternative mitigation**: Is there a documented compensating control?
- **Fix available?**: Does a fixed version exist?

> A finding with no plausible exploitation is classified as "accepted", on the basis of a justified risk, and is recorded.

---

## 🔗 Link to the backlog and traceability {#-ligação-com-backlog-e-rastreabilidade}

| Element                     | Recommended form                            |
|-----------------------------|-----------------------------------------------|
| Finding (e.g. CVE-2023-1234) | Create an issue with a reference to the SBOM/component |
| Status                      | "Pending", "Fixed", "Accepted w/ justification" |
| Tags                        | `sca`, `vuln`, `sbom`, `seguranca`, `cve`     |
| Evidence of the fix         | PR, commit, release, updated artefact     |

> 💡 A dashboard per project is suggested, with the status of active findings + a link to the associated task.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                   | Link with SCA                                |
|-----------------------------|-----------------------------------------------|
| [`01-inventario-sbom.md`](./inventario-sbom) | Source of the components to analyse               |
| [`04-integracao-ci-cd.md`](./integracao-ci-cd) | Automated execution in the pipeline              |
| [`08-rastreabilidade-vulnerabilidades.md`](./rastreabilidade-vulnerabilidades) | Mapping between finding, action and release |

