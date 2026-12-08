---
id: inventario-sbom
title: Dependency Inventory and SBOM
description: Generation and management of a Software Bill of Materials (SBOM) with traceability across the lifecycle
tags: [dependencias, sbom, sca, supply-chain]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/addon/01-inventario-sbom.md
  source_sha256: 1c6a75565cfa232a108a8d225c56dfc2e1fd2aa802bc03ad8179b90594e94d19
  source_commit: faeb8a1a6b24265468ba8aaad1a93acf6565cd3d
  target_sha256: e0d0f1dcb5874cc4fa042f3b22b16653c9077f3a67d7a492de91dc00f9a4ec66
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, lifecycle_phase, mapping, normative_empirical, sbdtoe_sbd, traceability, validation_evaluation]
  glossary_sha256: 69a4b2def51b53eb08e6cacb137ab42d0c397aefa2b5973db83745a5fb755c0c
  translated_at: 2026-12-08T12:45:45Z
  stamped_at: 2026-12-08T12:45:45Z
  reviewed_by: null
---

# Dependency Inventory and SBOM

## Objective {#-objetivo}

Guarantee that all applications have a **complete, traceable and versioned inventory** of the libraries and components used - known as an **SBOM (Software Bill of Materials)**, as the basis for:

- Mitigate third-party and supply chain risks;
- Accelerate the response to public vulnerabilities (e.g. CVE);
- Support compliance with standards and regulatory requirements (e.g. NIS2, CRA, EO 14028);
- Enable technical audits and impact analyses.

---

## 🧬 What an SBOM is {#-o-que-é-um-sbom}

An **SBOM** is a structured file that describes all the software components of a system, including:

- Package name and version
- Origin (repository, supplier)
- Licence
- Hashes/signatures
- Transitive dependencies
- Relationships (e.g. runtime, dev, optional)

> ⚠️ An SBOM is a formal, standardised artefact that security tools can process, distinct from the lockfile.

---

## 📘 Supported formats {#-formatos-suportados}

| Format     | Description                                           | Compatible tools                   |
|-------------|-----------------------------------------------------|-------------------------------------------|
| **CycloneDX** | Lightweight, extensible and widely supported format    | Syft, Trivy, OWASP tools, GitHub, Snyk    |
| **SPDX**     | Normative format maintained by the Linux Foundation     | SPDX tools, FOSSology, Black Duck         |

> 📌 Recommended by SbD-ToE: **CycloneDX**, in `JSON` or `XML` format, with support for multiple languages. Only CycloneDX and SPDX are accepted as the SBOM format (`DEP-001`, Policy 11 §3.1); SWID tags may exist as a complement, but do not replace the SBOM.

---

## 🛠️ How to generate SBOMs {#️-como-gerar-sboms}

| Stack / Language | Typical command                              | Notes                                       |
|-------------------|---------------------------------------------|---------------------------------------------|
| Node.js           | `syft . -o cyclonedx-json`                  | Includes `package.json` and transitive dependencies         |
| Java/Maven        | `cyclonedx-maven-plugin`                    | Output directly in the build (`target/`)          |
| Python            | `syft . -o cyclonedx-json`                  | Includes `requirements.txt`, `pipfile.lock`   |
| Docker/Containers | `syft docker:imagem:tag -o cyclonedx-json`  | Generates the SBOM of the complete image (base + app)   |
| C# (.NET)         | `cyclonedx-dotnet`                          | SBOM per `.csproj` project or `.sln`        |

> 💡 Suggestion: generate the SBOM **automatically on every build** as a versioned pipeline artefact.

---

## 📂 Where to store SBOMs {#-onde-armazenar-sboms}

- Dedicated directory in the repository: `/.sbom/`
- CI/CD artefact associated with the build (e.g. Azure Artifacts, GitHub Releases)
- SBOMs versioned in source control or external systems (Artifactory, Nexus, etc.)

---

## 🧬 Examples of fields in a CycloneDX SBOM {#-exemplos-de-campos-num-sbom-cyclonedx}

```json
{
  "bomFormat": "CycloneDX",
  "specVersion": "1.5",
  "version": 1,
  "components": [
    {
      "type": "library",
      "name": "lodash",
      "version": "4.17.21",
      "purl": "pkg:npm/lodash@4.17.21",
      "hashes": [{ "alg": "SHA-256", "content": "..." }],
      "licenses": [{ "license": { "id": "MIT" } }]
    }
  ]
}
```

> Each component may be linked to CVEs, licence and metadata that support traceability and validation.

---

## ✅ Good practices {#-boas-práticas}

- Generate an SBOM **in every build** (`DEP-001`)
- Include **transitive** dependencies, not only direct ones
- Version and retain each SBOM alongside the corresponding artefact
- Automate the comparison of SBOMs between versions (detect the introduction of risk)
- Integrate the SBOM with SCA scanners and vulnerability management systems

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                   | Relationship with the SBOM                                 |
|-----------------------------|--------------------------------------------------|
| [`02-analise-sca.md`](./analise-sca) | Uses the SBOM as input for vulnerability analysis |
| [`04-integracao-ci-cd.md`](./integracao-ci-cd) | Integration of SBOM generation into the pipeline        |
| [`08-rastreabilidade-vulnerabilidades.md`](./rastreabilidade-vulnerabilidades) | Mapping between findings and SBOM components |

