---
id: 02-praticas-release-management
title: Release Management Practices
description: Strategies for the secure management of releases and the segregation of functionality during continuous delivery.
tags: [tipo:anexo, grupo:execucao, tema:release, segurança, staging]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/11-deploy-seguro/addon/02-praticas-release-management.md
  source_sha256: d1e45c84a454ee7392c0b376d3525ce8b34a02f50d6eac1f0590ca11f08b84cd
  source_commit: a2de38796b67661f6be927d90b10c956dfcd1227
  target_sha256: d8b73671adc1d36fecedeb3d139a9afd87968a63ef9f54d7967f717cf2daec80
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, provenance, requirement_runtime, risk_level, traceability, validation_evaluation]
  glossary_sha256: 609bf2407bd8070b8387762399b1e46a13b08a19057cb77c5202c2f2ba7164b1
  translated_at: 2026-12-08T12:47:30Z
  stamped_at: 2026-12-08T12:47:30Z
  reviewed_by: null
---


# Security-Focused Release Management Practices

## Objective {#-objetivo}

To describe and systematise secure practices for version, release and software distribution management, with a focus on:

- Reducing risk and impact in production;
- Formal validation and traceability of the decision;
- Reversibility and rapid recovery;
- Alignment with normative frameworks (SSDF, SLSA, SAMM).

---

## 🧬 What Secure Release Management is {#-o-que-é-release-management-seguro}

Release Management is the process of preparing, approving, distributing and monitoring a new software version. A secure release must:

- Be predictable, validated and reversible;
- Have defined ownership and approval criteria;
- Be accompanied by technical and security documentation;
- Include formal rollback mechanisms.

---

## 🛠️ How to apply {#️-como-aplicar}

### 🗂️ Essential elements of a secure release {#️-elementos-essenciais-de-uma-release-segura}

| Element                       | Description                                                                 |
|--------------------------------|---------------------------------------------------------------------------|
| **Technical changelog**          | List of relevant changes, including security patches           |
| **Security changelog**     | Highlight of fixed CVEs, changed dependencies or critical features |
| **Release owner**           | Person or team responsible for the release                                |
| **Approval checklist**     | Minimum criteria before production (e.g. findings resolved)            |
| **Rollback plan**          | Clear and tested strategy for returning to the previous version              |
| **Integrated validations**      | Automated tests, reviews, SBOM scan, alerts                    |
| **Activation criteria**      | Toggle conditions, scope and approval of functionality                |

---

### 🧪 Recommended validations by risk level {#-validações-recomendadas-por-nível-de-risco}

| Risk level | Minimum validations before production                                            |
|----------------|---------------------------------------------------------------------------------|
| **L1 (low)** | Formal approval before production (`DPL-001`), manual checklists, basic functional validation |
| **L2 (medium)** | Approval by the roles of Policy 26 §4.1 (US-03), AppSec review, dependency scan |
| **L3 (high)**| Approval by the three roles of Policy 26 §4.1, formal validation, fuzzing, impact analysis, rollback validated in staging |

---

### ✅ Example of a release checklist (recommended minimum) {#-exemplo-de-checklist-de-release-mínimo-recomendado}

- [ ] All tests passed in CI/CD
- [ ] Critical findings resolved or justified
- [ ] SBOM updated and signed
- [ ] Rollback plan defined and validated
- [ ] Toggles and feature flags documented
- [ ] Logs and metrics defined for observation
- [ ] Approval by the functional owner and a technical reviewer
- [ ] Release recorded with hash, version and date

> 💡 This checklist can be used as a *gate* in the production pipeline.

---

## 🔁 Versioning and Reversibility {#-versionamento-e-reversibilidade}

### 📁 Secure versioning {#-versionamento-seguro}

- Use semantic versioning (`MAJOR.MINOR.PATCH`) with documented conventions;
- Associate with each release:
  - Commit or build hash;
  - Date and time;
  - Owner / responsible team;
  - Justification (e.g. urgent fix, new feature, refactor).

### 📉 Rollback {#-rollback}

- Must be planned as part of every release;
- Must make it possible to:
  - Restore the previous version without loss of state;
  - Deactivate toggles of critical functionality;
  - Reverse database migrations (where feasible);
- Include rollback tests as part of pre-production validation.

---

## 📊 Risk indicators per release {#-indicadores-de-risco-por-release}

- No. of active toggles;
- No. of open findings;
- No. of manual changes (vs automatic);
- Test coverage score;
- Confidence level defined by the owner (`alta / média / experimental`).

---

## 🧰 Supporting tools {#-ferramentas-de-suporte}

| Category        | Example tools                           |
|------------------|---------------------------------------------------|
| Versioning    | Git tags, GitHub Releases                         |
| Approval        | Azure DevOps, Jira workflows                      |
| Declarative releases | Argo CD, Flux, Spinnaker                    |
| Observability  | Dashboards with metrics per release (e.g. Grafana) |

---

## ✅ Good practices {#-boas-práticas}

- Integrate security into the release process (shift-left + shift-right);
- Require explicit approval for releases to production; under appetite AP3, the approval is that of the promotion criteria ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras));
- Avoid manual releases outside the documented process;
- Document every step, change and decision;
- Ensure rollback and fallback tests before go-live;
- Automate the generation of SBOMs and their association with the release;
- Track each release with versioned artefacts.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document / Chapter         | Relation to this topic                       |
|------------------------------|---------------------------------------------|
| Ch. 07 - Secure CI/CD       | Automated process and controls per stage |
| Ch. 05 - Dependencies and SBOM| SBOM as a requirement for release            |
| Ch. 10 - Security Testing| Validation before deployment                   |
| Ch. 12 - Monitoring and Operations      | Post-release observation                      |
| SLSA (Build L1–L3)           | Release provenance                     |
