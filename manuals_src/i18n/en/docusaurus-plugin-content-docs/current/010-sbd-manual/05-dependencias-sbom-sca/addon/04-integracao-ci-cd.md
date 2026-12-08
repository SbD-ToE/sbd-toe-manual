---
id: integracao-ci-cd
title: Integration with CI/CD Pipelines
description: Automated integration of SBOM, SCA and exception control into the build and release cycle
tags: [dependencias, sbom, sca, supply-chain, ci-cd]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/05-dependencias-sbom-sca/addon/04-integracao-ci-cd.md
  source_sha256: cbd38907620b73face9838a0184140d1427ddfe9a13cbe8aebfde60dbf7b300e
  source_commit: faeb8a1a6b24265468ba8aaad1a93acf6565cd3d
  target_sha256: 3645d4f615eb4ca1896429a64ce5dd1026abf65395c63ab3bbd639de362a892c
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [audit_trail, cycle_iteration, eu_startups, framework_source_corpus, lifecycle_phase, traceability, validation_evaluation]
  glossary_sha256: 10dde323994a75af65aeee2fa25927e5d65d2a4d547596d8bb4fcbeda084586f
  translated_at: 2026-12-08T12:45:47Z
  stamped_at: 2026-12-08T12:45:47Z
  reviewed_by: null
---

# Integration with CI/CD Pipelines

## Objective {#-objetivo}

Guarantee that SBOM, SCA and dependency governance practices are applied in an automated and traceable way in the applications' build, test and release pipelines.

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
| Critical or high severity (CVSS ≥ 7.0) not mitigated, at any level | Blocks the pipeline (`DEP-002`) |
| Medium severity (CVSS 4.0–6.9) not mitigated, at L3 | Blocks the pipeline (`DEP-002`) |
| Vulnerability with a known exploit | Requires formal approval |
| "Medium" finding with a patch available, at L1/L2 | Generates a warning + task  |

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
| L3 (high)        | Complete SBOM, automated SCA blocking Medium/High/Critical findings, recording and approval of exceptions |

---

## 🔗 Links to other files {#-ligações-com-outros-ficheiros}

| Document                   | Relationship with the pipeline                              |
|-----------------------------|---------------------------------------------------------|
| [`01-inventario-sbom.md`](./inventario-sbom) | Mandatory input source                            |
| [`02-analise-sca.md`](./analise-sca) | Integrated scanner and validation                       |
| [`09-excecoes-e-aceitacao-risco.md`](./excecoes-e-aceitacao-risco) | Control of findings with documented justification |

---

> 🚀 With SBOM and SCA integrated into the pipelines, the policies defined by the security team are applied in a repeatable and auditable way.
