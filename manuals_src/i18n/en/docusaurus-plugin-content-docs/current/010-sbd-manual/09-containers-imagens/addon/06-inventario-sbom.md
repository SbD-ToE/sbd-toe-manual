---
id: sbom-containers
title: Container SBOM and Runtime Traceability
description: Generation, versioning and use of SBOMs as evidence of composition, not as proof of security
tags: [sbom, containers, rastreabilidade, supply-chain, assinatura]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/09-containers-imagens/addon/06-inventario-sbom.md
  source_sha256: 977c28387e75010e2a2d602693908183b5b8ca9265e572dd0d98b3c5bb6ba23a
  source_commit: 4c92d953839c57ebe1d33f1fb1e14fff92e0ca14
  target_sha256: 67b40b3328c1e3e0fb4f121a4476031faefcee8dc2fcd811e5ad864995fc867d
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, cycle_iteration, lifecycle_phase, provenance, sbdtoe_sbd, traceability]
  glossary_sha256: 74a49a8374a9c3c2f040ca1e28fa36c91fac6383b352d7f0e3c72aa4ab324799
  translated_at: 2026-12-08T12:46:53Z
  stamped_at: 2026-12-08T12:46:53Z
  reviewed_by: null
---

# Container SBOM and Runtime Traceability

## Objective {#-objetivo}

Ensure that container images have an SBOM (Software Bill of Materials) generated from the real artefact in each build (`DEP-001`, all levels), versioned and traceable, and that from L2 that SBOM is attached to each image published in the registry (`CNT-008`), enabling:

- Objective visibility of components, libraries and layers;
- Vulnerability analysis based on the actual content of the image;
- Comparison between versions and detection of unexpected changes;
- Support for regulatory requirements (e.g. SLSA, SSDF, EO 14028).

In the SbD-ToE model, the SBOM is treated as evidence of composition, not as a guarantee of security nor as a substitute for risk analysis.

---

## 🧬 What a container SBOM is {#-o-que-é-um-sbom-de-container}

A container SBOM represents the effective state of the image after the build, including:

- Installed packages (e.g. `apk`, `apt`, `npm`, `pip`);
- Transitive dependencies;
- Origin and licensing information;
- Hashes, locations and metadata;
- Known links to CVEs.

Unlike a `Dockerfile`, a lockfile or a declarative manifest, the SBOM describes what is actually present in the image, including the side effects of the build process.

---

## ⚠️ Complete SBOM and risk {#️-sbom-completo--ausência-de-risco}

An SBOM makes the composition visible, but its existence does not make the image secure, and an SBOM without CVEs does not mean the absence of risk.

Typical limitations include:
- undetected dependencies;
- static binaries;
- manually embedded components;
- differences between build environments.

For that reason, the SBOM must be used as a technical input for analysis, not as a conclusion.

---

## 📘 Recommended formats and tools {#-formatos-e-ferramentas-recomendadas}

| Format         | Example tools                   | Technical observations                   |
|-----------------|--------------------------------------------|----------------------------------------|
| **CycloneDX**   | Syft, Trivy, Docker SBOM, GitHub          | Lightweight, extensible, suited to pipelines |
| **SPDX**        | SPDX tools, FOSSology                      | Common in formal audits        |
| **Syft JSON**   | Syft (`syft image:tag -o json`)            | Useful for custom validations      |

The SbD-ToE recommends CycloneDX JSON as the base format for container image SBOMs.

---

## 🛠️ How to generate container SBOMs {#️-como-gerar-sboms-de-containers}

| Stage                | Technical example                                   | Operational notes                     |
|----------------------|--------------------------------------------------|----------------------------------------|
| Post-build generation    | `syft docker:app:tag -o cyclonedx-json`          | Must reflect the final image           |
| Alternative generation  | `trivy image --format cyclonedx image:tag`       | May enrich with CVEs               |
| CI/CD integration     | Mandatory step after build                      | Automatic execution                    |
| Versioning        | Artefact associated with the image digest          | Unambiguous correlation                  |

Automatic generation does not eliminate the need for human interpretation of the results.

---

## 📂 Storage, versioning and correlation {#-armazenamento-versionamento-e-correlação}

To ensure real traceability:

- Store the SBOM as a versioned artefact;
- Explicitly associate:
  - image (digest),
  - build,
  - pipeline;
- Reference the SBOM via labels or OCI metadata;
- Optionally sign the SBOM or link it to the image signature.

The absence of this correlation reduces the SBOM to an informational file with no auditable value.

---

## 🔍 Correct use of the SBOM {#-utilização-correta-do-sbom}

In SbD-ToE, the SBOM must be used to:

- Feed SCA scanners and analysis processes;
- Detect unexpected changes between builds;
- Support incident response;
- Justify acceptance or mitigation decisions.

It must not be used as:
- a seal of approval;
- a substitute for contextual analysis;
- proof of the absence of vulnerabilities.

---

## ✅ Good practices {#-boas-práticas}

- Generate the SBOM automatically after each build;
- Treat the SBOM as a versioned artefact;
- Review the SBOM after base image changes;
- Correlate the SBOM with signature and provenance;
- Use the SBOM as input to documented human decision;
- Review analysis criteria after relevant incidents.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                         | Relation to container SBOM              |
|----------------------------------|---------------------------------------------|
| `01-imagens-base.md`             | Approved images must have an associated SBOM  |
| `03-assinatura-cadeia-trust.md` | Link between integrity and composition      |
| `07-vulnerabilidades-imagens.md`| SCA analysis based on the SBOM                 |
| [`09-risco-processo-imagens.md`](/sbd-toe/sbd-manual/containers-imagens/addon/riscos-processo-imagens) | SBOM as evidence, not decision            |
| [`aplicacao-lifecycle.md`](/sbd-toe/sbd-manual/containers-imagens/aplicacao-lifecycle) | Operational integration into the lifecycle     |
