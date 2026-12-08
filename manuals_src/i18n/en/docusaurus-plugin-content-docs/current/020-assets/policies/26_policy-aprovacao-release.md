---
id: policy-aprovacao-release
title: Release Approval Policy
description: Organisational policy that defines the formal go/no-go decision process for software releases, including approval authorities by criticality level, separation between automatic signal and human decision, formal acceptance of residual risk and recording of evidence, proportional to the criticality level (L1, L2, L3).
tags: [policy, release, aprovação, go/no-go, risco residual, sign-off, alçadas, cap10, cap11, L1, L2, L3, governance]
grupo: pipeline-entrega
sidebar_position: 26
translation:
  source_locale: pt
  source_path: 020-assets/policies/26_policy-aprovacao-release.md
  source_sha256: 2694cfb3cd3f24c4be9a6eb2b9f774477313b67b55fa9c4685095aa827e91710
  source_commit: 55bf92594d7de870c826a6afceefa34e7cfd6074
  target_sha256: 776260ff452a10640aeebd698fc345b63151c28488883d7f4a707f1577a01560
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, avaliacao, framework_source_corpus, risk_level, role_tech_lead, sbdtoe_sbd, traceability]
  glossary_sha256: 6ce9fcad1522a0807988d7b11d9ea74fbf7ed818e7f8c968ae0a033f3d4c7036
  translated_at: 2026-12-08T12:49:04Z
  stamped_at: 2026-12-08T12:49:04Z
  reviewed_by: null
---

# Release Approval Policy

## 1. Objective {#1-objetivo}

This policy defines the formal **go/no-go decision process for software releases**, clarifying the approval authorities, the acceptance criteria, the separation between automatic signal and human decision, and the recording of evidence.

The approval of a release is a risk decision. The result of the automatic gates (SAST, DAST, SCA) is a signal that informs the decision without replacing it. The decision requires an identified human owner, who explicitly accepts the residual risk and the operational risk of promoting the version, on the basis of the available evidence.

The objective of this policy is to ensure that:

- The go/no-go decision is taken by a person with an approval authority appropriate to the risk level of the application
- The decision is recorded with verifiable evidence (who, when, on what basis)
- Residual risk is accepted explicitly, never by omission
- The distinction between automatic signal and human decision is clear and auditable

---

## 2. Scope and applicability {#2-âmbito-e-obrigatoriedade}

| Level | Applicability |
|---|---|
| L1 | Mandatory; explicit approval by the Tech Lead, recorded with the approver's date and identity |
| L2 | Mandatory; formal recorded approval; explicit acceptance of residual risk if applicable |
| L3 | Mandatory; three-role approval; immutable record; acceptance of residual risk with CISO approval authority |

---

## 3. Distinction between automatic signal and human decision {#3-distinção-entre-sinal-automático-e-decisão-humana}

The pipeline produces **signals**, that is, results of automatic gates that inform the security state of the release. These signals are not decisions:

| Signal (automatic) | What it indicates | Does not decide |
|---|---|---|
| Pre-release gate APPROVED | Minimum criteria met | That the release is ready for production |
| Pre-release gate REJECTED | Minimum criteria not met | Automatic block, but the decision to resolve/grant an exception is human |
| Quality score (e.g. SonarQube quality gate) | Code quality level | Approval of the release |

Promotion to production always requires a human decision recorded by name, even when the automatic gate returns APPROVED, and a "green score" does not count as an approval.

The per-release decision applies under appetites AP1 and AP2. Under AP3, declared with the required preparation ([automation annex, «Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)), the nominally recorded human decision is the approval of the criteria under which the pipeline promotes, under the terms of the note on [`CIC-011`](/sbd-toe/sbd-manual/cicd-seguro/addon/catalogo-requisitos-cicd#catálogo-cic---cicd-seguro). A green score that is not a pre-approved criterion is not an approval. For entities subject to DORA, the maximum appetite without a documented compliance assessment is AP2 ([«Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-dora)). Acceptance of residual risk and emergency releases (§7) are always human decisions.

---

## 4. Approval authorities by level {#4-alçadas-de-aprovação-por-nível}

### 4.1 Go approval {#41-aprovação-de-go}

| Level | Minimum approver(s) | Condition |
|---|---|---|
| L1 | Tech Lead | Automatic gate APPROVED + checklist review |
| L2 | Tech Lead + AppSec Engineer | Automatic gate APPROVED + checklist verified + residual risk assessed |
| L3 | Tech Lead + AppSec Engineer + CISO (or Security Officer by delegation from the CISO), three-role approval | Automatic gate APPROVED + checklist verified + formal acceptance of residual risk |

### 4.2 No-go approval with exception {#42-aprovação-de-no-go-com-exceção}

When the automatic gate returns REJECTED but there is a business justification for proceeding (e.g. urgent production fix, regulatory deadline), the no-go can only be overridden by a formal exception (Policy 05). The approval authority is that of [Policy 05 §6](/sbd-toe/assets/policies/policy-gestao-excecoes#6-alçadas-de-aprovação-por-nível-e-severidade), according to the severity of the finding that caused the rejection; at L3, a Critical finding admits no exception.

| Level | Additional requirements |
|---|---|
| L1 | Documented justification; exception in simple form (Policy 05 §5.2); remediation plan with a deadline |
| L2 | Technical justification; formal exception approved; remediation plan |
| L3 | Technical and business justification; formal exception; remediation plan with a date; notification to GRC |

:::warning
Overriding a rejected gate postpones the resolution of the risk, which remains present. Every approval with override must be treated as an acceptance of residual risk with a maximum TTL equal to the deadline of the remediation plan.
:::

---

## 5. Formal acceptance of residual risk {#5-aceitação-formal-de-risco-residual}

When a release is approved with open findings (with formal exceptions), the approver must explicitly record the acceptance of residual risk:

- [ ] Identification of the open findings and reference to the approved exceptions
- [ ] Assessment of the potential impact if the risk is exploited
- [ ] Business justification for proceeding with residual risk
- [ ] Active compensating controls that reduce the risk of exploitation
- [ ] Resolution deadline with a defined owner
- [ ] Identity of the approver and timestamp

The acceptance of residual risk is a formal and mandatory declaration, recorded separately from the checklist.

---

## 6. Approval record {#6-registo-de-aprovação}

Each go/no-go decision must be recorded with the following minimum fields:

| Field | Description |
|---|---|
| Release / version | Semantic tag or release identifier |
| Target environment | staging / production |
| Decision | GO / NO-GO / GO with override / GO with residual risk |
| Approver(s) | Identity(ies) with individual timestamp |
| Reference to the gate report | Link or identifier of the pre-release gate report |
| Reference to the artefact | SHA256 digest of the approved artefact |
| Residual risk accepted | Yes / No; reference to the exceptions if yes |
| Notes | Any additional context relevant to the decision |

At L3, the record must be immutable (WORM or equivalent) and retained in accordance with the Traceability Policy.

---

## 7. Emergency releases {#7-releases-de-emergência}

Situations of an active incident in production may require an urgent fix release outside the normal process. In these cases:

- [ ] Emergency approval obtained before the deploy, which may be given by a single approver through the emergency channel, even an informal one (it must be formalised a posteriori within a maximum of 24h; measured by the `DPL-K02` KPI of Ch. 11)
- [ ] Security gates executed even in accelerated mode, with no complete bypass of SAST and secret detection
- [ ] The emergency release is marked as such in the record with justification
- [ ] Post-mortem carried out after resolution, with an analysis of the process and preventive measures

---

## 8. Responsibilities {#8-responsabilidades}

| Role | Responsibility |
|---|---|
| Tech Lead | Coordinate the release process; verify the checklist; approve at every level (§4.1) |
| AppSec Engineer | Verify the status of findings and exceptions; approve at L2/L3; validate residual risk |
| CISO (or Security Officer by delegation from the CISO) | Accept the residual risk of L3 releases; be notified of overrides |
| Product Owner | Define the security acceptance criteria of the release; present the business justification when there is a conflict between deadline and security |
| DevOps / SRE | Execute the deploy after recorded approval; do not start a deploy without approval |
| GRC / Compliance | Audit approval records; verify traceability; compliance reports |

---

## 9. Review and audit of this policy {#9-revisão-e-auditoria-desta-política}

This policy must be reviewed annually or after any of the following events:

- Incident originating in a release approved with undocumented residual risk
- Change to the organisation's governance approval authorities
- Regulatory change that imposes additional formal approval requirements

---

## 10. Normative and technical references {#10-referências-normativas-e-técnicas}

| Reference | Relevance |
|---|---|
| SbD-ToE Ch. 10 - Security Testing | Go/no-go criteria and acceptance of residual risk |
| SbD-ToE Ch. 11 - Secure Deployment | Deployment approval gates |
| SbD-ToE Ch. 07 - Secure CI/CD | Separation between automatic signal and human decision |
| Secure Release Policy (`20_policy-release-seguro.md`) | Pre-release gate and security checklist |
| Secure Deployment Policy (`25_policy-deploy-seguro.md`) | Execution of the deploy after approval |
| Exception Management Policy (`05_policy-gestao-excecoes.md`) | Active exceptions referenced in the acceptance of residual risk |
| ISO/IEC 27001:2022 - A.8.19 | Installation of software on operational systems |
| ITIL Release Management | Release management framework |
