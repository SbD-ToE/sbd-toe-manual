---
id: gestao-findings
title: Security Findings Management
description: Process for triaging, prioritising, tracking and resolving vulnerabilities detected in security testing.
tags: [findings, gestão, vulnerabilidades, segurança, rastreabilidade]
sidebar_position: 9
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/addon/08-gestao-findings.md
  source_sha256: 8fbc1b3d43111ff61729e869cdb2978ffccf729602423d7dab3742bfb250cb14
  source_commit: 4389828ccf146ce79414025464b803f6a3e2212b
  target_sha256: 601144c00ac12534376abb8b4419912d854c3fe11f55374b4617750c005d7ad1
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, requirement_runtime, traceability, validation_evaluation]
  glossary_sha256: 475d2178ec9c5d44e45550d1944a7e6053f3efea9ba5dad02463adae95408df9
  translated_at: 2026-12-08T12:47:16Z
  stamped_at: 2026-12-08T12:47:16Z
  reviewed_by: null
---


# Security Findings Management

## Objective {#-objetivo}

To establish an effective and continuous process for managing security findings - that is, test results that indicate potential vulnerabilities or bad practices, ensuring:

- Triage by criticality, context and reproducibility;
- Integration with the backlog and development tools;
- Centralised consolidation for prioritisation and traceability;
- Validated handling by owners with organisational memory;
- Reduction of noise and redundancy between validation tools.

---

## 🔍 What security findings are {#-o-que-são-findings-de-segurança}

Findings can result from:

- SAST, DAST, IAST, fuzzing;
- Manual tests or reviews;
- SBOM/SCA tools or organisational policies;
- Runtime monitoring or production alerts.

Each finding represents a risk observation that requires a decision:

- Is it true? Is it a false positive?
- Has it been accepted, mitigated or resolved?
- Is it associated with a requirement, release, commit?
- Has it been validated or merely hidden?

Findings are concrete occurrences in the context of the application, distinct from generic CVEs, and must be treated as such.

---

## ⚙️ How to apply {#️-como-aplicar}

1. Centralise all findings in a consolidated system (e.g. DefectDojo, Jira with plugins, Vulcan, Security Hub);
2. Create objective triage criteria (e.g. CWE, OWASP Top 10, organisational risk);
3. Associate each finding with traceable metadata: commit, version, module, requirement;
4. Integrate findings in the team's backlog with a defined status and SLA;
5. Establish a formal flow: triaged → accepted → fixed → validated;
6. Consolidate data from multiple tools with correlation of duplicates and false positives.

Centralisation makes it possible to prioritise resources, give a response proportional to risk and give management visibility.

---

## ✅ Good practices {#-boas-práticas}

- Use platforms such as DefectDojo, Vulcan, Security Hub or integrated solutions for centralisation;
- Classify findings by risk (L1–L3) and adjust the process:
  - L1: findings may be triaged directly in the backlog;
  - L2–L3: must be centralised, auditable and followed up by AppSec;
- Avoid duplication between tools - establish correlation pipelines;
- Automate the export of findings to triage boards and KPIs;
- Review accepted findings every quarter;
- Integrate dashboards by release, module, team or type of flaw.

---

## 📎 Cross-references {#-referências-cruzadas}

| Document                       | Strategic relevance                        |
|--------------------------------|------------------------------------------------|
| Chapter 02 - Requirements       | Validates requirements and enables traceability to the requirement |
| Chapter 06 - Development  | Findings evidence recurring flaws or violation of secure patterns |
| Chapter 07 - Secure CI/CD     | Findings originating in continuous validation jobs |
| `01-sast.md`, `02-dast.md`     | Produce findings that must be triaged       |
| `09-feedback-equipa.md`        | Defines communication mechanisms and ownership   |
| Ch. 14 - `addon/12-processo-excecoes.md` | Findings not resolved within the TST-003 SLA require a formal exception through this process |
