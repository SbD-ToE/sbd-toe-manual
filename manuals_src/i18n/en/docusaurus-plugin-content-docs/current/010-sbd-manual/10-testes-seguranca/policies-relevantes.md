---
id: policies-relevantes
title: Policies
description: Formal policies required to legitimise and operationalise the continuous validation of application security.
tags: [policy, organizacional, testes, segurança, validação, dsoom, ssdf, samm]
sidebar_position: 60
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/policies-relevantes.md
  source_sha256: eb43f9e709f75f2d5bf793c02742da58311c03b19d6f80b7b37a6572aea19ba5
  source_commit: 4389828ccf146ce79414025464b803f6a3e2212b
  target_sha256: e77638e392f3346709b004c96d0751cb904c7a31b84f4f4d9cec275e98b1e185
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, chapter_role, cycle_iteration, lifecycle_phase, practitioner_manual, traceability, validation_evaluation]
  glossary_sha256: e6b77b673bc8302b2203f9d5fee5e76d78f16b697ce6c1c46a59698527b93aac
  translated_at: 2026-12-08T12:47:27Z
  stamped_at: 2026-12-08T12:47:27Z
  reviewed_by: null
---


# Organisational Policies - Security Testing

The effective application of Chapter 10 - Security Testing requires formal organisational policies that define:

- what to test, when to test and how to validate application security;
- the minimum levels of coverage and the proportionality by criticality (L1–L3);
- the management of findings, exceptions, revalidations and traceability mechanisms;
- the periodic execution of offensive testing (PenTesting), which complements the automated mechanisms.

---

## 📌 Fundamental note {#-nota-fundamental}

Beyond the tools, security validation needs clear policies that establish criteria, responsibilities and continuous control.

These policies:

- formalise the minimum validation requirements by application type and risk;
- define security-based release approval and rejection criteria;
- require traceability between findings, exceptions, decisions and releases;
- establish the use of manual offensive validation (PenTesting) where applicable;
- facilitate external audits, regulatory compliance and continuous improvement.

This chapter puts into practice the organisational policies on continuous validation and security testing.

---

## 🧾 Recommended policies {#-políticas-recomendadas}

| Policy Name                                       | Mandatory? | Application                                 | Summary of required content |
|--------------------------------------------------------|--------------|--------------------------------------------|-------------------------------|
| [Security Testing Strategy Policy](/sbd-toe/assets/policies/policy-estrategia-testes)       | ✅ Yes       | All applications   | Testing techniques required by level (§2), *gates* by level (§3), centralised findings management with triage and SLA by severity (§4), evidence per release (§5), false positives (§6) and *eval suites* for agents (§7). |
| [Security Exception Management Policy](/sbd-toe/assets/policies/policy-gestao-excecoes)  | ✅ Yes       | When a finding is not fixed within the SLA or a *gate* is overridden          | Technical justification, approver by approval authority, validity period, periodic review, compensating mitigation. |
| [DAST and Fuzzing Policy](/sbd-toe/assets/policies/policy-dast-fuzzing) | ✅ Yes (DAST from L2; fuzzing mandatory at L3, recommended at L2) | L2/L3 applications, public APIs | Authenticated DAST in staging, fuzzing on critical endpoints, management of dynamic findings. |
| [Offensive PenTesting Policy](/sbd-toe/assets/policies/policy-pentesting)            | ✅ Yes (L2 and L3)  | L2/L3 applications, external APIs, critical products | Defined frequency (annual at L2/L3, with the triggers in §9), scope, methodology, objectives (black-box/grey-box), reporting and mandatory follow-up. |
| [Secure Release Policy](/sbd-toe/assets/policies/policy-release-seguro) | ✅ Yes | All applications with continuous delivery | Release checklist, security-based go/no-go, documented risk acceptance. |

---

## 📋 Suggested structure of each policy {#-estrutura-sugerida-de-cada-política}

Each policy must include, at least:

- objective and scope (e.g. security validation by application type or context);
- mandatory criteria by criticality level (L1–L3);
- technical requirements by test type (e.g. permitted tools, formats, thresholds, scopes);
- roles and responsibilities (e.g. QA, AppSec, product, Dev team, Red Team or external team);
- format of the required evidence (e.g. reports, logs, dashboards, issues, SBOM);
- exception, follow-up and periodic revalidation processes;
- policy review and improvement cycle.

---

## ✅ Final recommendations {#-recomendações-finais}

- These policies must be approved jointly by the Security, Quality and Development areas;
- They must be documented, accessible and integrated into the software lifecycle;
- Their application must be auditable, based on objective evidence and aligned with the automated pipelines and the planned offensive tests.
