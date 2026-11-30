---
id: integracao-ci-cd
title: Integration with CI/CD Pipelines
description: Automated integration of SBOM, SCA and exception control into the build and release cycle
tags: [dependencias, sbom, sca, supply-chain, ci-cd]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/addon/04-integracao-ci-cd.md
  source_sha256: caaaa87ca6e00f16949c851c11d3102f5acdfb270295f8a6b0d3e6746db01df0
  source_commit: 16831f2c52c544ae8cdfcb2f95fa54bd315e280d
  target_sha256: 49cf444b7d839650fe35264530f140adfc5a59306e5cf202a2c88696473065a0
  engine: claude-fable-5-2
  prompt_sha256: 3134ea41757912b39019e6323ca738aa93d0050d50bf12599071f40bf45d50ba
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, eu_startups, framework_source_corpus, lifecycle_phase, traceability, validation_evaluation]
  glossary_sha256: 2d42f795a94942ba531615260816e9ff3bf8dbe39759b83f021cc05fae914b3f
  translated_at: 2026-11-30T16:05:16Z
  stamped_at: 2026-11-30T16:05:16Z
  reviewed_by: null
---

# Integration with CI/CD Pipelines

## 🌟 Objective {#-objetivo}

Guarantee that SBOM, SCA and dependency governance practices are applied in an **automated and traceable** way in the applications' build, test and release pipelines.

> 🚀 Automating these practices ensures consistent application, early detection of risks and controlled blocking of releases with serious findings.

---

## 🛠️ Expected actions in CI/CD pipelines {#️-ações-esperadas-em-pipelines-cicd}

| CI/CD Phase        | Expected action                                           | Result                              |
|-------------------|---------------------------------------------------------------|----------------------------------------|
| Build             | Automatic generation of the SBOM (e.g. Syft, CycloneDX)           | Versioned `.json` or `.xml` artefact |
| Security analysis | Execution of SCA with an open source or commercial scanner       | Findings report (SARIF/JSON/HTML) |
| Validation         | Checks the severity of findings and applies policies         | Blocker or warning + record              |
| Release           | Attaches the SBOM and findings to the final artefact                     | Traceability per version            |

---

## 💡 Integration examples (pseudocode) {#-exemplos-de-integração-pseudocódigo}

```yaml
steps:
  - name: Generate SBOM
    run: syft . -o cyclonedx-json > sbom.json

  - name: Run SCA
    run: grype sbom:sbom.json -o sarif > results.sarif

  - name: Validate findings
    run: ./scripts/validate-findings.sh results.sarif
```

> Can be integrated into GitHub Actions, Azure DevOps, GitLab CI, Jenkins, etc.

---

## 🔐 Blocking policies (examples) {#-políticas-de-bloqueio-exemplos}

| Criterion                              | Action              |
|----------------------------------------|----------------------|
| CVSS >= 9.0 and not mitigated             | Blocks the pipeline    |
| Vulnerability with a known exploit | Requires formal approval |
| "Medium" finding with a patch available | Generates a warning + task  |

> The rules may be maintained in a versioned file (`policy.yaml`) or in a central system.

---

## 🔧 Integration with the backlog and traceability {#-integração-com-backlog-e-rastreabilidade}

- Findings must automatically generate:
  - A task in Jira/Azure DevOps
  - An association with the commit/PR
  - A cross-reference to the SBOM and the release artefact

> 📄 The use of formats such as SARIF is suggested, to allow automatic import by IDEs and ALM platforms.

---

## 🔒 Recommended practices by risk {#-práticas-recomendadas-por-risco}

| Application risk | Mandatory CI/CD practice                                |
|---------------------|-------------------------------------------------------------|
| L1 (low)          | SBOM generation + lightweight SCA (e.g. `npm audit`), with blocking of High/Critical findings |
| L2 (medium)          | Formal SCA + blocking of High/Critical findings            |
| L3 (high)        | Complete SBOM, automated SCA, recording and approval of exceptions |

---

## 🔗 Links to other files {#-ligações-com-outros-ficheiros}

| Document                   | Relationship with the pipeline                              |
|-----------------------------|---------------------------------------------------------|
| `01-inventario-sbom.md`     | Mandatory input source                            |
| `02-analise-sca.md`         | Integrated scanner and validation                       |
| `09-excecoes-e-aceitacao-risco.md` | Control of findings with documented justification |

---

> 🚀 Integrating SBOM and SCA into pipelines is the bridge between theory and execution. It ensures that the policies defined by the security team are effectively applied, auditable and repeatable.
