---
id: case-study-anexo-tecnico
title: Technical Annex - Applying SbD-ToE to the CI/CD Pipeline
sidebar_position: 9
description: Formal rules for allowing exceptions in the pipeline, with registration, approval, expiry date and visibility by function.
tags: [exceções, visibilidade, cicd, governação, auditoria, segurança]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/07-cicd-seguro/addon/12-case-study-anexo-tecnico.md
  source_sha256: 6ae5b102444a7cb19c322c8c5f72f1deb19d0defe29a877e1c11a4e23eae22a2
  source_commit: 7e2b1ec9109dd2e63c0d02942af5d107d73504b1
  target_sha256: 2172ea3144fa3adf7188cf17452835eeed288f30bfab1218017d52a84b93411d
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, eu_startups, framework_source_corpus, lifecycle_phase, practitioner_manual, provenance, sbdtoe_sbd, traceability, validation_evaluation]
  glossary_sha256: 5fbc119e72e36614e908750ba0b1bb600c8186b3b64b43591f624fd4cd6fcdae
  translated_at: 2026-12-08T12:46:27Z
  stamped_at: 2026-12-08T12:46:27Z
  reviewed_by: null
---


# Technical Annex - Applying SbD-ToE to the CI/CD Pipeline

This annex complements the case study on applying the SbD-ToE manual to the CI/CD pipeline as an L3 project, providing reusable technical and operational artefacts for engineering, security and governance teams.

---

## ✅ Validation Checkpoints by Phase {#-checkpoints-de-validação-por-fase}

| Phase          | Validation                           | Suggested tool         | SbD-ToE chapter         |
| ------------- | ----------------------------------- | --------------------------- | ------------------------ |
| Planning   | Documented threat modelling         | IriusRisk, Excel            | Ch. 03 - Threat Model   |
| Design        | L3 requirements assigned to the project | Catalogue of Ch. 02, 07     | Ch. 02, 07 - Requirements |
| Implementation | Linters, mandatory review        | Semgrep, ESLint, PRs        | Ch. 06 - Secure Dev     |
| Build         | SBOM generated for the pipeline         | `syft`, `cyclonedx`         | Ch. 05, 07              |
| Tests        | Security validations of the pipeline | `trivy`, `semgrep`, CI      | Ch. 07, Ch. 10         |
| Deploy        | Provenance and signing           | `cosign`, `slsa-provenance` | Ch. 07, 09              |
| Operations     | Logging, traceability, alerts   | AuditLogs, Kibana           | Ch. 12 - Monitoring and Operations  |

---

## 🧩 Relevant User Stories {#-user-stories-relevantes}

```markdown
**Como engenheiro de DevOps**,  

Quero que o pipeline da plataforma gere um SBOM próprio,  
Para garantir que todas as tasks, containers e SDKs usados estão inventariados e rastreados.

**Como responsável de segurança**,  

Quero aplicar threat modeling formal ao pipeline CI/CD,  
Para identificar vetores de ataque e definir controlos preventivos.

**Como gestor de conhecimento**,  

Quero que o processo de onboarding inclua formação sobre segurança do pipeline,  
Para garantir que todos os contribuidores compreendem o impacto da infraestrutura de entrega.

**Como auditor de segurança**,  

Quero validar se os runners utilizados estão isolados e corretamente configurados,  
Para mitigar riscos de execução maliciosa ou persistência de agentes externos.
```

---

## 📜 Applicable Requirements {#-requisitos-aplicáveis}

| ID         | Description                                                           | Applicable | Source       |
| ---------- | ------------------------------------------------------------------- | --------- | ----------- |
| EX-REQ-L3-001 | The pipeline must have a versioned SBOM per build                       | ✔         | Ch. 05, 07 |
| EX-REQ-L3-014 | The runner used must be segregated by function                        | ✔         | Ch. 07     |
| EX-REQ-L3-019 | The pipeline tasks must be analysed for vulnerabilities | ✔         | Ch. 05, 07 |
| EX-REQ-L3-027 | Every change to the pipeline must go through review                  | ✔         | Ch. 07     |
| EX-REQ-L3-038 | The pipeline must be subject to explicit threat modelling             | ✔         | Ch. 03, 07 |
| EX-REQ-L3-045 | The pipeline must undergo automated security testing        | ✔         | Ch. 07, 10 |
| EX-REQ-L3-048 | There must be logging and traceability of runs                 | ✔         | Ch. 12     |
| EX-REQ-L3-052 | Training of teams on CI/CD security                        | ✔         | Ch. 13     |

The `EX-REQ-L3-*` identifiers are illustrative of this case and do not correspond to requirements in the Manual's catalogues; the equivalent canonical requirements are, for example, `CIC-006` (runner segregation) and `CIC-001` (review of changes to the pipeline).

---

## 📋 Operational Checklist {#-checklist-operacional}

| Item                                                              | Yes/No |
| ----------------------------------------------------------------- | ------- |
| Has the pipeline been formally classified as an L3 asset?            |         |
| Is there a documented threat model, reviewed periodically?         |         |
| Are the runners used segregated and controlled?                   |         |
| Does the pipeline itself have a generated and signed SBOM?                    |         |
| Are the tasks used (e.g. GitHub Actions, SDKs) inventoried?     |         |
| Are the pipeline dependencies subject to SCA analysis?           |         |
| Is the `ci-pipeline.yml` versioned and subject to mandatory review?       |         |
| Have secure development practices been applied to the pipeline?   |         |
| Is there a formal exception and review process for bypasses?        |         |
| Has training on secure CI/CD been delivered to the relevant teams? |         |
| Have security tests been applied to the pipeline?                  |         |
| Is end-to-end traceability ensured (build → deploy)?   |         |

---

## ✅ Final Considerations {#-considerações-finais}

This annex translates the case study into concrete and auditable technical elements, so that SbD-ToE is applied in a traceable way to the lifecycle of the pipelines themselves.

> 📌 The pipeline is a critical asset, and its lifecycle must be managed like that of any other L3 product.
