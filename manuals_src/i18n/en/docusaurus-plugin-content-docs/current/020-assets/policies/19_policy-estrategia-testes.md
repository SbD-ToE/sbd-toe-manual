---
id: policy-estrategia-testes
title: Security Testing Strategy Policy
description: Organisational policy that defines the requirements for the security testing strategy throughout the application lifecycle, including SAST, DAST, SCA, IAST, fuzzing and manual testing, with mandatory gates, finding triage SLAs and centralised management of results, proportional to the criticality level (L1, L2, L3).
tags: [policy, testes de segurança, SAST, DAST, IAST, SCA, fuzzing, gates, findings, triagem, SLA, cap10, L1, L2, L3, governance, DevSecOps]
grupo: testes
sidebar_position: 19
translation:
  source_locale: pt
  source_path: 020-assets/policies/19_policy-estrategia-testes.md
  source_sha256: c2b2f35f0b71794f91385ed3e4ec48aaf3256a6b7a9f45cc42fc3866d1981b97
  source_commit: e3f4c09a936478942dae5016870d3b556dbde0b4
  target_sha256: bc6fa8b8284af11e8c398242ee09404cba1d991cfd193e20f0369ce484e6b17f
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, avaliacao, cycle_iteration, framework_source_corpus, lifecycle_phase, llm, practitioner_manual, requirement_runtime, role_tech_lead, sbdtoe_sbd, traceability, validation_evaluation]
  glossary_sha256: 7a08859ff281cb78e4ed86b9e613e8f6afed6c097da231b702d872b5713f9376
  translated_at: 2026-12-08T12:48:57Z
  stamped_at: 2026-12-08T12:48:57Z
  reviewed_by: null
---

# Security Testing Strategy Policy

## 1. Objective {#1-objetivo}

This policy defines the requirements for the **security testing strategy** throughout the lifecycle of applications classified as L1, L2 or L3.

Security testing comprises complementary practices that must be integrated into every stage of the SDLC, from code review to validation in production. Each technique has a distinct scope and distinct limitations: SAST finds patterns in static code but does not see runtime behaviour; DAST validates the running application but does not cover every code path; fuzzing uncovers unexpected conditions that neither of the others finds systematically. Effective coverage requires a composite strategy, proportional to risk.

The objective of this policy is to ensure that:

- Security test coverage is proportional to the application's criticality level
- Automated gates block serious regressions before promotion to production
- Findings are managed centrally, with formal triage and a defined SLA
- Test reports are archived as auditable evidence per release

---

## 2. Testing techniques and applicability {#2-técnicas-de-teste-e-obrigatoriedade}

### 2.1 Applicability matrix by level {#21-matriz-de-obrigatoriedade-por-nível}

| Technique | L1 | L2 | L3 |
|---|---|---|---|
| **SAST** (static analysis) | Mandatory | Mandatory | Mandatory |
| **Secret detection** | Mandatory | Mandatory | Mandatory |
| **SCA** (software composition) | Mandatory (gate) | Mandatory (gate) | Mandatory (gate) |
| **DAST** (dynamic analysis) | Recommended | Mandatory in staging | Mandatory in staging + coverage criteria |
| **IAST** (runtime instrumentation) | Optional | Recommended | Mandatory in staging |
| **Fuzzing** | Optional | Recommended (critical endpoints) | Mandatory (public endpoints + parsing) |
| **Manual security testing** | Not mandatory | Recommended per release | Mandatory per major release |
| **PenTesting** | Not mandatory | Mandatory annually (see PenTesting Policy) | Mandatory (see PenTesting Policy) |

### 2.2 SAST {#22-sast}

- Run on every PR and every integration build
- Configured with rulesets derived from the development guidelines for each stack
- Findings classified by severity (Critical, High, Medium, Low, Informational)
- Inline suppressions require a justification comment and are reported as a metric

### 2.3 DAST {#23-dast}

- Run in the staging environment after each successful promotion
- Requires an environment with authentication configured so that protected endpoints are covered
- Scope defined to avoid testing against real external systems (mocks or sandbox for integrations)
- Minimum endpoint coverage per release documented and measured

### 2.4 Fuzzing {#24-fuzzing}

- Focused on input parsers, upload endpoints and APIs that accept complex structures
- Run as a nightly job or per release, not necessarily on every PR
- Findings classified and integrated into the centralised management system

---

## 3. Security gates by level {#3-gates-de-segurança-por-nível}

Blocking thresholds must be documented and versioned in `gates-config.yaml` or equivalent:

| Gate | L1 | L2 | L3 |
|---|---|---|---|
| SAST Critical/High | Blocks merge | Blocks merge | Blocks merge |
| SAST Medium | Not applicable | Alert | Blocks merge |
| Secret detection (any finding) | Blocks | Blocks | Blocks |
| SCA High/Critical CVE without exception | Blocks promotion | Blocks promotion | Blocks promotion |
| SCA Medium CVE without exception | Does not block (SLA in §4.3) | Does not block (SLA in §4.3) | Blocks promotion |
| DAST High/Critical in staging | Not applicable | Blocks promotion to production | Blocks promotion to production |
| DAST coverage below threshold | Not applicable | Alert | Blocks (threshold: 80% of endpoints, the Manual's choice) |
| Fuzzing with a confirmed crash | Not applicable | Alert (mandatory triage) | Blocks release |

:::warning
A gate configured in alert-only mode at a level where this table requires blocking must be recorded as a formal exception with an expiry date. Exceptions to security gates that have expired without reassessment are treated as non-compliance.
:::

---

## 4. Centralised management of findings {#4-gestão-centralizada-de-findings}

### 4.1 Unified platform {#41-plataforma-unificada}

All SAST, DAST, IAST, SCA and fuzzing findings must be consolidated in a centralised platform (for example, DefectDojo, SonarQube Security Dashboard, GitHub Security or GitLab Security Dashboard), with:

- [ ] Deduplication of findings with the same origin across multiple tools
- [ ] Unified metadata: CVE/CWE, severity, tool, commit, module, status
- [ ] Status history (open, in progress, resolved, accepted, suppressed)
- [ ] Traceability between the finding and the resolving PR/commit

### 4.2 Formal triage {#42-triagem-formal}

Each blocking finding must be triaged with a documented decision:

| Decision | Condition | Requirement |
|---|---|---|
| **FIX** | Valid and exploitable finding | Resolution estimate; ticket created |
| **ACCEPT** | Risk assessed and explicitly accepted | Formal exception in accordance with the Exception Policy |
| **SUPPRESS (FP)** | False positive demonstrated | Technical evidence; AppSec approval for High/Critical (§6) |
| **DEFER** | Resolution postponed with justification | Deadline defined; temporary risk acceptance |

### 4.3 Triage and resolution SLAs {#43-slas-de-triagem-e-resolução}

| Severity | Triage SLA (all levels) | Resolution SLA (L1) | Resolution SLA (L2) | Resolution SLA (L3) |
|---|---|---|---|---|
| Critical (CVSS ≥ 9.0) | 24 hours | 30 days | 7 days | 3 days |
| High (CVSS 7.0–8.9) | 48 hours | 90 days | 30 days | 15 days |
| Medium (CVSS 4.0–6.9) | 5 working days | 180 days | 90 days | 45 days |
| Low (CVSS < 4.0) | 10 working days | 365 days (or the next maintenance cycle, if earlier) | 180 days | 90 days |

:::note
This is the Manual's single remediation ladder, for all findings (testing, SCA, images, pipeline, pentest), and the KPIs measure compliance with it. The time limits are the minimum recommended by the Manual (the Manual's choice), not regulatory time limits: the CRA requires vulnerabilities to be addressed and remediated «without delay» (Annex I, Part II, point (2)), and NIS2 (Article 21(2)(e)) and DORA (Article 24(5)) require handling and remediation processes, without setting a number of days. With an indication of active exploitation (for example, KEV) or for products within the scope of the CRA, the level time limit is a ceiling: these signals only bring it forward. The most demanding of law, supervisors, sector and contracts prevails — see the [precedence clause of Policy 29 §7](/sbd-toe/assets/policies/policy-logging-estruturado#7-retenção-de-logs).
:::

---

## 5. Traceability and evidence per release {#5-rastreabilidade-e-evidência-por-release}

For each release, there must be evidence of the tests performed:

- [ ] SAST, DAST, SCA and fuzzing reports (where applicable) archived as pipeline artefacts
- [ ] Release checklist completed with the status of each gate
- [ ] Critical findings with documented status (fixed, approved exceptions)
- [ ] DAST coverage measured and recorded
- [ ] Formal release approval with reference to the reports (see Secure Release Policy)

---

## 6. Handling false positives {#6-tratamento-de-falsos-positivos}

False positives (FP) are inevitable in any static or dynamic analysis tool. The process for suppressing a finding as an FP must be formal:

- [ ] Technical evidence of non-exploitability documented (code path analysis, failed proof of concept)
- [ ] Approval by an AppSec Engineer for High/Critical findings
- [ ] Record of the suppression in the centralised platform with reason, responsible person and date
- [ ] Inline suppressions in the code (e.g. `# nosec`, `// noqa`) linked to the identifier of the suppressed finding and subject to periodic review

FP metrics per tool must be tracked in order to calibrate the scanners' configurations.

---

## 7. *Eval suites* for AI agents {#eval-suites-agentes}

When the system includes an AI agent in operation (or when an agent is part of the testing process, for example an automated PR auditor), **eval suites** are among the mandatory testing techniques. They complement SAST, DAST and SCA, and cover the agent's behaviour, which those tools do not analyse.

### 7.1 Minimum composition {#71-composição-mínima}

For each AI agent at level A1+ in the project:

| Component | A1 | A2 | A3 | A4 |
|---|:--:|:--:|:--:|:--:|
| **Prompt / skill regression tests** | Recommended | Mandatory | Mandatory | Mandatory |
| **Abuse / red-team corpus** (*prompt injection*, *jailbreak*) | — | Recommended | Mandatory | Mandatory |
| **Drift detection** between model / prompt versions | — | Recommended | Mandatory | Mandatory (short window) |
| **A/B testing** before promoting a skill / system prompt | — | Recommended | Mandatory | Mandatory |
| **Test telemetry** correlated with real signals in production (Ch. 12) | — | — | Recommended | Mandatory |

### 7.2 Operation {#72-operação}

- *Eval suite* versioned in VCS, with the `eval_run_id` archived at each release and linked to the `mandate_ref` (Policy 38).
- Adding cases to the *eval suite* is unrestricted. Changing or removing existing cases, or relaxing a case's declared tolerance, is a criteria change, which stays at AP1 at any appetite level and is never approved by the agent being assessed ([automation annex, sensitive classes](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis)).
- Runs in CI before the *merge* of changes to *system prompts* / *skill files* / *agent files*, and after a *bump* of the model version; the gate before the *merge* is that of [10-US-21](/sbd-toe/sbd-manual/testes-seguranca/aplicacao-lifecycle#us-21---governação-do-uso-de-ia-em-testes-e-eval-suites-para-agentes) and the release gate that of [11-US-18](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-18), and prompts are treated as code in accordance with [Ch. 06](/sbd-toe/sbd-manual/desenvolvimento-seguro/addon/genia-e-seguranca#prompts-como-codigo).
- An *eval failure* blocks the *merge* or forces a drop in autonomy level until it is resolved.
- Coverage must be proportional to the declared autonomy level, and raising the level without a matching suite is prohibited.

### 7.3 Anti-patterns {#73-anti-padrões}

- ❌ Validation only by informal impression (*vibe checks*).
- ❌ A suite that never fails, a sign that adversarial coverage is missing.
- ❌ Aggregated metrics without inspection of the critical cases.
- ❌ A suite in a repository separate from the skill/prompt, which lets it drift without anyone noticing.

> The operational detail is in [Ch. 10 — AI in testing §C5](/sbd-toe/sbd-manual/testes-seguranca/addon/ia-nos-testes#c5-eval-suites).

---

## 8. Responsibilities {#8-responsabilidades}

| Role | Responsibility |
|---|---|
| Developer | Run local analysis before submitting a PR; triage SAST findings in PRs; do not suppress without a record |
| AppSec Engineer | Define and calibrate thresholds; manage the centralised findings platform; approve High/Critical FP suppressions; define the DAST strategy |
| DevOps / SRE | Integrate tools into the pipeline; configure DAST jobs in staging; archive reports |
| Tech Lead | Ensure findings are resolved within SLA; escalate conflicts between timeline and gates |
| Product Owner | Participate in risk acceptance for findings that cannot be resolved before the release, under the approval authority of Policy 03 §7 |

---

## 9. Review and audit of this policy {#9-revisão-e-auditoria-desta-política}

This policy must be reviewed annually or after any of the following events:

- A vulnerability introduced into production that should have been detected by one of the techniques covered
- Adoption of a new testing technique or tool with an impact on the strategy
- A change of thresholds with a material impact on the build blocking rate

---

## 10. Normative and technical references {#10-referências-normativas-e-técnicas}

| Reference | Relevance |
|---|---|
| SbD-ToE Ch. 10 - Security Testing | Strategy, gates, findings, triage, SLA; **C5 — eval suites for agents** |
| SbD-ToE Ch. 07 - Secure CI/CD | SAST, DAST and SCA integrated into the pipeline; US-19 eval gates |
| SbD-ToE Ch. 02 — Requirements ([`REQ-AGN-002`](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#req-agn)) | Justification of the autonomy level evidenced by an eval suite |
| DAST and Fuzzing Policy (`01_policy-dast-fuzzing.md`) | Specific DAST and Fuzzing requirements |
| Secure Release Policy (`20_policy-release-seguro.md`) | Release checklist and approval based on the tests |
| Policy 38 — AI Agent Mandates | Eval suite linked to `mandate_ref` |
| OWASP Testing Guide (v4.2) | Reference methodology for security testing |
| OWASP DAST Guide | Good practices for dynamic analysis |
| OWASP Top 10 for LLM Applications (2025) | LLM01 prompt injection; LLM06 excessive agency — red-team corpus |
| NIST SP 800-115 | Technical Guide to Information Security Testing |
| NIST AI RMF 1.0 (MEASURE-2.x) | Continuous assessment of AI systems in production |
| SSDF PW.8 | Test executable code to identify vulnerabilities and verify compliance with security requirements |
| Vulnerability management platforms (for example, DefectDojo) | Centralised management of findings |
