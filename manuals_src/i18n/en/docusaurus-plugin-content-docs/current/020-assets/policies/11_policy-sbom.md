---
id: policy-sbom
title: SBOM (Software Bill of Materials) Policy
description: Organisational policy that defines the requirements for the generation, format, signing, provenance, archiving and retention of SBOMs (Software Bill of Materials) in software, container and IaC builds, proportional to the application's criticality level (L1, L2, L3).
tags: [policy, SBOM, CycloneDX, SPDX, proveniência, assinatura, supply chain, cap05, cap07, cap09, L1, L2, L3, governance, rastreabilidade]
grupo: supply-chain
sidebar_position: 11
translation:
  source_locale: pt
  source_path: 020-assets/policies/11_policy-sbom.md
  source_sha256: 2e1496c1ec651499f56efaef1ab92a493b6eebcb19953e33fd2af2c7d920ddce
  source_commit: e3f4c09a936478942dae5016870d3b556dbde0b4
  target_sha256: 08a8fbf23a4afc434892bccbc50eff5a67995b8fb51a23a60ba0aa069667bcc8
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [ai_service_vendor, avaliacao, cra_pde, cra_support_period, discipline, esquema_regime, eu_market_surveillance_authority, eu_placing_on_market, framework_source_corpus, layer, mcp, mcp_reading_programa, practitioner_manual, programme_line, provenance, requirement_runtime, sbdtoe_sbd, schema, traceability, verificacao_check, verification_taxonomy]
  glossary_sha256: 6c22dc148e2fe2dd5aa62f054591e0f418cfdcfe6a6e087361520e05d8550b93
  translated_at: 2026-12-08T12:48:49Z
  stamped_at: 2026-12-08T12:48:49Z
  reviewed_by: null
---

# SBOM (Software Bill of Materials) Policy

## 1. Objective {#1-objetivo}

This policy defines the requirements for the **generation, signing, archiving and retention of Software Bills of Materials (SBOM)** in all software builds produced or operated by the organisation.

An SBOM is the complete and verifiable inventory of the components that make up a software artefact: direct and transitive dependencies, versions, licences and hashes. Without an SBOM, responding to a CVE requires manual research, supply chain auditing is speculative and the demonstration of regulatory compliance is left without evidence.

The objective of this policy is to ensure that:

- Each build produces a complete SBOM, in a standardised format, signed and traceable
- The SBOM is associated with the artefact it inventories and is verifiable before the deploy
- The inventory of components in production can be correlated with build SBOMs
- SBOMs are retained according to the defined periods and are accessible for audit

---

## 2. Scope {#2-âmbito}

This policy applies to all builds that produce artefacts intended for test, pre-production or production environments, including:

- Software artefacts (binaries, packages, JARs, wheels, npm packages, etc.)
- Container images (Docker/OCI)
- IaC artefacts when they include third-party dependencies (Terraform modules, Helm charts, etc.)

---

## 3. Format and minimum content {#3-formato-e-conteúdo-mínimo}

### 3.1 Accepted formats {#31-formatos-aceites}

| Format | Minimum version | Notes |
|---|---|---|
| **CycloneDX** | 1.4 (1.6 when the document includes the CBOM, §12, or the AI BOM, §11) | Preferred format; native support in Trivy, Syft, cdxgen |
| **SPDX** | 2.3 | Accepted; interoperable with audit tools |

SBOMs must be produced in JSON or XML format. Proprietary formats are not accepted as substitutes.

### 3.2 Mandatory minimum content {#32-conteúdo-mínimo-obrigatório}

- [ ] Artefact metadata: name, version, build hash (SHA-256 or stronger)
- [ ] Reference to the commit SHA that gave rise to the build
- [ ] Complete list of direct and transitive components with name, version and hash
- [ ] Licence of each component (when available)
- [ ] Dependency relationships between components
- [ ] Generation timestamp and pipeline identifier

### 3.3 Additional mandatory content at L3 {#33-conteúdo-adicional-obrigatório-em-l3}

- [ ] Complete provenance: who built it, when, from which commit, in which pipeline
- [ ] Cryptographic signature of the SBOM (mandatory from L2; see section 5)
- [ ] Pipeline attestation (SLSA-like) associated with the SBOM

---

## 4. Mandatory generation {#4-obrigatoriedade-de-geração}

| Requirement | L1 | L2 | L3 |
|---|---|---|---|
| SBOM generated in every build | Mandatory (basic) | Mandatory (complete + signed) | Mandatory (complete + signed) |
| SBOM includes transitive dependencies | Mandatory | Mandatory | Mandatory |
| SBOM associated with the release artefact | Mandatory | Mandatory | Mandatory |
| SBOM for container images | Mandatory (basic) when the delivered artefact is the image | Mandatory | Mandatory |
| SBOM archived as a pipeline artefact | Mandatory | Mandatory | Mandatory |

Generation of the SBOM must be automated in the pipeline, and manual or ad hoc generation is not accepted as a substitute for the build SBOM.

---

## 5. Signing and integrity verification {#5-assinatura-e-verificação-de-integridade}

### 5.1 Signing of the SBOM {#51-assinatura-do-sbom}

At L2 and L3, the SBOM must be signed with a centrally managed key:

- [ ] SBOM signed with a private key managed by DevOps/SRE (e.g. Cosign, GPG)
- [ ] Public verification key published and accessible
- [ ] Key rotation procedure documented and executed periodically
- [ ] Signature stored alongside the SBOM or in the artefact registry

### 5.2 Verification before the deploy {#52-verificação-antes-do-deploy}

At L2 and L3, the deploy pipeline must verify the signature of the SBOM and of the artefact before proceeding with promotion:

- [ ] Signature verification job executed before the deploy
- [ ] Deploy blocked if the signature is missing or invalid (L2 and L3)
- [ ] Verification result recorded in the pipeline log

---

## 6. Provenance {#6-proveniência}

The SBOM must be accompanied by provenance metadata that make it possible to answer:

- **Who built it**: identity of the CI system (not of an individual person)
- **When**: timestamp to the second, in UTC
- **From what**: commit SHA, repository, release branch/tag
- **How**: pipeline, job and version of the build tools used

At L3, provenance must be recorded in `attestation-<build>.json` in SLSA format or equivalent, signed and archived with the SBOM.

---

## 7. Inventory in production {#7-inventário-em-produção}

The build SBOM is not sufficient to ensure complete visibility in production. An **inventory of the components actually deployed** per service and environment must be maintained:

- [ ] `inventario-runtime-<servico>-<ambiente>.json` generated and updated with each deploy
- [ ] Correlation between the build SBOM and the runtime inventory for drift detection
- [ ] Alerts configured when a published CVE affects a component present in the runtime inventory

The runtime inventory is the basis for correlating post-deploy CVE alerts (see the Dependency Management Policy and the CVE Exceptions Policy).

| Control | L1 | L2 | L3 |
|---|---|---|---|
| Runtime inventory per service and environment | Mandatory (basic form: the SBOM of the deployed artefact, recorded per environment at each deploy) | Mandatory | Mandatory |
| Alert when a published CVE affects a component in the inventory | Mandatory (via vulnerability feed) | Mandatory | Mandatory |
| Correlation of build SBOM × runtime inventory for drift detection | Recommended | Mandatory | Mandatory |

At L1, the inventory reuses the SBOM that `DEP-001` and `DST-004` already require to be generated; what requires its own infrastructure is drift detection, which is left to L2/L3.

---

## 8. Archiving and retention {#8-arquivamento-e-retenção}

### 8.1 Location {#81-localização}

SBOMs must be archived as CI/CD pipeline artefacts or in a dedicated evidence repository, with appropriate access control:

- They must not be stored only locally on the build machine
- They must be accessible for audit without depending on ephemeral environments

### 8.2 Minimum retention periods {#82-prazos-de-retenção-mínimos}

| Artefact | L1 | L2 | L3 |
|---|---|---|---|
| SBOM per build | Per release | 1 year | 2 years |
| SBOM of the version in production (active) | While in production | While in production | While in production |
| Provenance attestation | Per release | 1 year | 2 years |

At L1, "per release" means that the SBOM and the attestation of each release are retained while that release is in production or in support (the Manual's choice).

:::note
The periods in this table are the minimum recommended by the Manual (the Manual's choice); the most demanding applicable regime prevails — see the [precedence clause of Policy 29 §7](/sbd-toe/assets/policies/policy-logging-estruturado#7-retenção-de-logs). For products with digital elements within the scope of the CRA, the SBOM forms part of the technical documentation (Annex VII), which the manufacturer keeps at the disposal of the market surveillance authorities «for at least 10 years after the product with digital elements has been placed on the market or for the support period, whichever is longer» (CRA, Article 13(13)); that period prevails over the level. Where records contain personal data, they are kept for no longer than is necessary for the purpose (GDPR, Article 5(1), point (e)).
:::

---

## 9. Reference tools {#9-ferramentas-de-referência}

| Tool | Main use |
|---|---|
| **Syft** | SBOM generation from images, file systems, packages |
| **Trivy** | SBOM generation + integrated SCA |
| **cdxgen** | CycloneDX SBOM generation per ecosystem |
| **Cosign** | Signing and verification of images and SBOMs |
| **SLSA** | Build provenance and integrity framework |
| **Grype** | SCA analysis over an existing SBOM |

The organisation may adopt alternative tools provided they support the CycloneDX or SPDX formats and allow verifiable signing.

---

## 10. Responsibilities {#10-responsabilidades}

| Role | Responsibility |
|---|---|
| Developer | Ensure that the dependency manifest is up to date and complete before the build |
| DevOps / SRE | Integrate SBOM generation into the pipeline; manage signing keys; configure archiving and retention |
| AppSec Engineer | Define content and format requirements; verify completeness in audits; calibrate CVE alerts |
| GRC / Compliance | Verify compliance with retention periods; make SBOMs available in audits |

---

## 11. Annex — AI BOM (Bill of Materials for AI components) {#11-anexo--ai-bom-bill-of-materials-para-componentes-ai}

When the system includes AI components (models, datasets, MCP servers/tools, embedded prompts), an **AI BOM** is generated per *build* in a standardised format, linked to the main SBOM. The AI BOM is an extension of the main SBOM, with its own fields for the opaque components of the AI supply chain.

### 11.1 Preferred format {#111-formato-preferido}

**CycloneDX v1.6 or later, with the ML-BOM components** (ML-BOM has been part of the CycloneDX schema since v1.5, in 2023). Recognised alternatives: SPDX 3.0 AI Profile; the AI service vendor's proprietary formats when they can be consumed by the organisation's governance *pipeline*.

### 11.2 Minimum content {#112-conteúdo-mínimo}

In addition to the fields common to all components:

- **Models**: `model_id`, `version` (fixed), `sha256`, `provider`, `capabilities`, `license`, `provenance`
- **Datasets**: `dataset_id`, `version`, `source`, `hash`, `curation_process`
- **MCP servers/tools**: `server_id`, `version`, `scopes`, `source`, `audit_log_sink`
- **Embedded prompts**: `prompt_id`, `version` (commit SHA), `owner`, type (`system|rag|skill`)
- **AI service vendors**: list with `name`, `risk_classification`, `contract_ref`, critical clauses

### 11.3 Applicability {#113-obrigatoriedade}

| Level | AI BOM generation | Notes |
|---|---|---|
| L1 | Mandatory when there are AI components | Declared list of models, vendors and MCP servers, with version, in a free format (`DEP-011`, `DEP-012`) |
| L2 | Mandatory | Standard format per *build* (CycloneDX 1.6 `ml-bom` preferred), with embedded prompts, *hash* and dataset curation |
| L3 | Mandatory + GRC review | Contractual clauses detailed in the `providers` field; cross-link with the AI Act cross-check where applicable |

### 11.4 Detailed operation {#114-operação-detalhada}

The complete operation of the AI BOM (generation, *pinning*, list of approved AI service vendors and response to *upstream* incidents) is in [Policy 39 — AI BOM and Supply Chain](./policy-ai-bom-supply-chain). This policy is the reference for the SBOM discipline in general, and Policy 39 deals with the particular characteristics of AI components.

> The SBOM covers what comes from the *package manager*, and the AI BOM what comes from *model registries*, *dataset hubs* and MCP servers, with equivalent discipline and a compatible format.

---

## 12. Annex — CBOM (cryptographic inventory) {#12-cbom-inventário-criptográfico}

The CBOM (*Cryptography Bill of Materials*) is the inventory of an application's cryptographic assets: algorithms, protocols, certificates and related cryptographic material, with the place where each one is used. It answers a question that the SBOM does not: the SBOM says that the cryptographic library is present, and the CBOM says which algorithm the application uses, what for and where. It is the inventory that `ENC-003` requires at L2 and L3 and the basis of the exposure assessment of `ENC-010`.

Like the AI BOM, the CBOM is linked to the SBOM of the same version and accompanies it, without forming a parallel inventory.

### 12.1 Format {#121-formato}

CycloneDX 1.6 or later, with components of type `cryptographic-asset`. Other formats are accepted if they cover the same fields and can be consumed by the organisation's governance *pipeline*. At L1, where the CBOM is recommended, a simple list linked to the version is acceptable.

### 12.2 Surfaces to inventory {#122-superfícies-a-inventariar}

| Surface | What is recorded |
|---|---|
| Own code | Calls to cryptographic APIs: algorithm, mode, key size, purpose |
| Libraries, *runtime* and image | Cryptographic libraries and providers present (from the SBOM), cryptographic configuration of the *runtime* and of the image |
| Configuration | TLS versions and ciphers, *token* algorithms (JWS/JWE), *trust stores*, parameters chosen by configuration |
| External interfaces and services | Key management, HSM, identity provider, certificate authority, SaaS: interface used and owner of the service |
| Stored data | Which mechanism and which key protect each data set, including backups |
| Supply chain | Algorithm and root of trust of the signatures on artefacts, images and updates |

The cryptography of the *build* environment (*pipeline* signing, CI credentials) is recorded separately from the cryptography of the delivered application.

### 12.3 Minimum attributes {#123-atributos-mínimos}

For each asset: identification (algorithm, protocol or certificate, with parameters), component and location, purpose, owner, source of the evidence (code analysis, image analysis, configuration, supplier declaration), status (declared, observed, inferred or **unknown**) and date.

"Unknown" is a legitimate value and preferable to an assumption, because an inventory that does not declare what it has not seen gives a false sense of completeness.

The inventory contains no secrets: it records where each key is kept and never includes the key. The CBOM itself is sensitive information, because it shows where the application is weakest, and it is stored with the restricted access of the SBOM.

### 12.4 Discovery boundary {#124-fronteira-de-descoberta}

Today's tools cover some languages and libraries well, others poorly, and they do not see what exists only at *runtime*: negotiated parameters, external services, algorithms chosen by configuration, data encrypted before the inventory existed. For that reason the CBOM declares its boundary: which surfaces it covered, with which technique, and what was left out. The CBOM also distinguishes presence from use, because a library that offers a weak algorithm does not mean that the application uses it.

The tool-generated inventory is completed by hand where the tool does not reach. This policy does not mandate any tool.

### 12.5 Applicability {#125-obrigatoriedade}

| Level | CBOM | Notes |
|---|---|---|
| L1 | Recommended | Simple list. At L1, the `ENC-003` already requires the cryptographic libraries and services to be identified |
| L2 | Mandatory | Linked to the version, with the discovery boundary declared; updated when the cryptographic code, a dependency, the configuration, an external service or the list of primitives changes |
| L3 | Mandatory, generated in the *pipeline* | Generated per *build* where the language allows and compared with that of the previous version; the difference is reviewed. Only what the `ENC-003` prohibits is blocked; an incomplete inventory is recorded, not blocked |

### 12.6 What the CBOM serves beyond the team {#126-o-que-o-cbom-serve-fora-da-equipa}

The CBOM and the `ENC-010` assessment are the application's contribution to the organisation's cryptographic migration programme. The EU coordinated roadmap recommends a standardised format such as the CBOM for cryptographic inventories. The organisation's cryptographic policy, its PKI and its HSMs are outside the scope of this Manual: the application identifies what it depends on and who the owner is, and does not take on the management of that infrastructure.

---

## 13. Review and audit of this policy {#13-revisão-e-auditoria-desta-política}

This policy must be reviewed annually or after any of the following events:

- Publication of a new major version of the CycloneDX or SPDX format
- Publication of a new version of the CycloneDX `ml-bom` specification or the SPDX AI Profile
- Publication of a new version of the cryptographic inventory (CBOM) specifications
- A regulatory change that imposes additional SBOM requirements (e.g. CRA, Annex I, Part II, point (1); implementing acts under Article 13(24) of the CRA)
- Incident originating in a component that was not inventoried (SBOM or AI BOM)

---

## 14. Normative and technical references {#14-referências-normativas-e-técnicas}

| Reference | Relevance |
|---|---|
| SbD-ToE Ch. 05 - Dependencies, SBOM and SCA | Generation, correlation with SCA, runtime inventory; **DEP-012 AI BOM**; **US-14** |
| SbD-ToE Ch. 02 - Security Requirements | **ENC-003** (cryptographic inventory and list of primitives); **ENC-010** (cryptographic exposure) |
| SbD-ToE Ch. 07 - Secure CI/CD | SBOM integration into the build and release pipeline |
| SbD-ToE Ch. 09 - Containers and Images | SBOM per image layer |
| Dependency Management Policy (`10_policy-dependencias.md`) | Approval and traceability of components; AI service vendors annex |
| AI BOM Policy (`39_policy-ai-bom-supply-chain.md`) | Specific handling of models, datasets, MCP, prompts |
| Traceability Policy (`06_policy-rastreabilidade.md`) | Archiving and retention of build artefacts |
| CycloneDX v1.6 or later, with ML-BOM (introduced in v1.5, 2023) | Preferred format for AI BOM |
| SPDX 3.0 AI Profile | Alternative format for AI BOM |
| CycloneDX 1.6 or later, cryptographic assets (CBOM) | Preferred format for the CBOM |
| NIS Cooperation Group, *A Coordinated Implementation Roadmap for the Transition to Post-Quantum Cryptography* (2025) | Cryptographic inventories and the CBOM as the first step of the transition |
| CycloneDX Specification | Preferred SBOM format |
| SPDX Specification (SPDX 2.3) | Accepted alternative SBOM format |
| SLSA Framework | Build provenance and integrity |
| NIST SP 800-161 | Supply Chain Risk Management |
| EU Cyber Resilience Act | SBOM requirements for products with digital elements |
| SSDF PS.3 | Archive and protect each software release |
