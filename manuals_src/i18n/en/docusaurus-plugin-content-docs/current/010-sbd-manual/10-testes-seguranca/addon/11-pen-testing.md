---
id: pen-testing
title: Offensive Testing (PenTesting)
description: Execution of controlled manual tests to identify vulnerabilities not detected by automated mechanisms.
tags: [pentesting, testes manuais, segurança ofensiva, grey-box, black-box]
sidebar_position: 12
translation:
  source_locale: pt
  source_path: 010-sbd-manual/10-testes-seguranca/addon/11-pen-testing.md
  source_sha256: 8e35573ff61594173036be64e1ac9653d37d579078de7e1b6587f025d6c89b50
  source_commit: 4389828ccf146ce79414025464b803f6a3e2212b
  target_sha256: 913776285ec7c7445a7d3040e6119b803a7feef083da350718c4f1fbf899ef3f
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, instrument, lifecycle_phase, practitioner_manual, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 2ecf22e8d6aef6694aa858a1827946d48f29e658312838369128f587533a8cca
  translated_at: 2026-12-08T12:47:18Z
  stamped_at: 2026-12-08T12:47:18Z
  reviewed_by: null
---


# PenTesting - Offensive Security Validation

This document establishes the technical and procedural framework for carrying out penetration testing (PenTesting), as a practice complementary to the continuous validation described in Chapter 10.

---

## Objective {#-objetivo}

To define:

- When PenTesting must be applied;
- How it must be planned and integrated into the lifecycle;
- Which types of approach are possible (black-box vs grey-box);
- How its results must be used to reinforce security;
- How Chapter 10 can serve as a basis for preparation and scope.

---

## 🔍 What PenTesting is {#-o-que-é-pentesting}

PenTesting is a manual and exploratory offensive validation, which simulates real attacks on a system with the objective of:

- Identifying vulnerabilities that escape automated validation;
- Assessing the effectiveness of implemented controls;
- Measuring the application's real exposure.

> 🎯 Whereas SAST and DAST test systematically, the PenTest simulates an adversary's reasoning, logic abuse and contextualised exploitation.

---

## ⚙️ Possible approaches {#️-abordagens-possíveis}

There are two main ways of conducting a PenTest:

### ⚫ "Black Box" approach (*Black Box*) {#-abordagem-caixa-negra-black-box}

| Characteristic           | Description |
|--------------------------|-----------|
| Prior knowledge      | None. The pentester acts as an external attacker. |
| Data provided         | Only the URL or public entry point. |
| Focus                     | External exposure, functional abuse, visible misconfiguration. |
| Limitation                | May miss critical areas that are not directly exposed. |

**Relationship with Ch. 10:**
- Allows assessing whether the protection implemented (DAST, fuzzing) is effective;
- Helps validate scanner coverage in a real context;
- Useful as independent verification of the external posture.

---

### ⚪ "Grey Box" approach (*Grey Box*) {#-abordagem-caixa-cinzenta-grey-box}

| Characteristic           | Description |
|--------------------------|-----------|
| Prior knowledge      | Partial. The pentester receives technical context. |
| Data provided         | SAST/DAST/SCA findings, SBOM, endpoints, credentials, API docs. |
| Focus                     | Targeted exploitation, validation of fixes, real gaps. |
| Benefit                | Greater effectiveness with a risk-driven scope. |

**Relationship with Ch. 10:**
- Uses the findings from continuous validation as input;
- Allows confirming the effectiveness of applied fixes and controls;
- Supports targeted regression and verification of effective mitigation.

---

## 🔁 Integration with Chapter 10 {#-integração-com-o-capítulo-10}

The PenTest complements continuous testing, without replacing it, and serves to:

- Validate the effectiveness of defences already applied;
- Confirm the coverage of automated tests;
- Identify abuses that escape systematic analysis.

### Suggested integration cycle: {#ciclo-de-integração-sugerido}

1. Before the PenTest
   - Consolidate findings from automated tests;
   - Map critical areas, recent changes, complex endpoints;
   - Share data with the PenTest team (grey-box preferred).

2. During execution
   - Follow a structured methodology (e.g. OWASP Testing Guide);
   - Document vectors, payloads, impact, bypasses and anomalies;
   - Respect the agreed rules of engagement (e.g. scope, limits, reporting).

3. After the PenTest
   - Record all findings as issues;
   - Associate each finding with a component, risk and real impact;
   - Apply the process of treatment, correction and continuous revalidation.

---

## 📋 Planning Checklist {#-checklist-de-planeamento}

| Item                                                       | Verified? |
|------------------------------------------------------------|-------------|
| Scope defined on the basis of risk classification         | ☐           |
| Endpoints, APIs and versions documented                     | ☐           |
| Secure and isolated test environment available             | ☐           |
| NDA and access agreements defined (if applicable)           | ☐           |
| Rules of engagement and reporting agreed                 | ☐           |
| Previous results of continuous validation analysed     | ☐           |
| PenTest findings recorded with full traceability| ☐           |
| Revalidation scheduled after fixes                        | ☐           |

---

## 📎 Difference between PenTest and other validations {#-diferença-entre-pentest-e-outras-validações}

| Type                   | Characteristics                               | Automated? | Performed by        |
|------------------------|-----------------------------------------------|---------------|------------------------|
| **PenTesting**         | Manual, offensive, simulative                  | ❌ No         | Internal/external offensive team |
| SAST/DAST/Fuzzing      | Continuous, rule-based                   | ✅ Yes         | CI/CD, QA, AppSec      |
| IAST                   | Runtime, execution-sensitive                  | ✅ Partial     | Dev/Test               |
| Red Team               | Persistent, objective-driven simulation  | ❌ No         | Internal/Consultants    |
| Bug Bounty             | Open, collaborative, reward per finding | ❌ Partial     | External community     |

---

## ✅ Conclusion {#-conclusão}

PenTesting is an instrument of external and independent validation, whose effectiveness depends on its integration with internal security mechanisms.

To be useful, it must:

- Rely on the data from continuous validation (Ch. 10);
- Be traceable, documented and comparable with previous findings;
- Feed improvements into the security lifecycle, architecture and requirements.
