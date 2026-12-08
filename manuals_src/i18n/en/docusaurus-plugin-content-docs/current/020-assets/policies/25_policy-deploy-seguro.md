---
id: policy-deploy-seguro
title: Secure Deployment Policy
description: Organisational policy that defines the security requirements for the process of deploying software to production, including verification of signed artefacts, separation of environments, progressive rollout strategies, separation between automation and human authorisation, and end-to-end traceability, proportional to the criticality level (L1, L2, L3).
tags: [policy, deploy, deploy seguro, rollout, canary, blue-green, artefactos assinados, rollback, rastreabilidade, cap11, L1, L2, L3, governance]
grupo: pipeline-entrega
sidebar_position: 25
translation:
  source_locale: pt
  source_path: 020-assets/policies/25_policy-deploy-seguro.md
  source_sha256: 79b1a2e1eaf079e8ac8627a502ffafb284dd05edf2475e218f06945eac0b2a7b
  source_commit: e3f4c09a936478942dae5016870d3b556dbde0b4
  target_sha256: d50888c737cd94804012be14ff935530394207356c01b598047ef877b09c73b0
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [framework_source_corpus, practitioner_manual, provenance, role_tech_lead, sbdtoe_sbd, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 4a2a7b0692910162a880f92df27cb308ba85deaadfe00adee7f96599f0985bdd
  translated_at: 2026-12-08T12:49:03Z
  stamped_at: 2026-12-08T12:49:03Z
  reviewed_by: null
---

# Secure Deployment Policy

## 1. Objective {#1-objetivo}

This policy defines the security requirements for the **process of deploying software to production environments**, covering everything from verification of the artefact's integrity to post-deploy monitoring and rollback capability.

Deploy is the moment at which the risk accumulated during development reaches the environment where it has real impact. A deploy without verification of the artefact's integrity, without formal approval, without a controlled rollout strategy or without rapid rollback capability turns a potentially contained incident into an unavailability or compromise event that is difficult to recover from.

The objective of this policy is to ensure that:

- Only signed artefacts, or artefacts with a verified hash (§3), are promoted to production
- Deploy is a deliberate act, with recorded approval
- Progressive rollout strategies reduce the blast radius of undetected regressions
- Rollback is automated or can be executed in minimal time
- Commit→pipeline→artefact→deploy traceability is verifiable in audit

---

## 2. Scope and applicability {#2-âmbito-e-obrigatoriedade}

| Level | Applicability |
|---|---|
| L1 | Mandatory: recorded approval of the deploy to production (§4) and rollback defined and tested (Policy 27); deploy via pipeline recommended |
| L2 | Mandatory; signed artefact; formal approval; complete traceability; post-deploy monitoring (Policy 28) |
| L3 | Mandatory; three-role approval; progressive rollout; active post-deploy monitoring |

---

## 3. Verification of the artefact before deploy {#3-verificação-do-artefacto-antes-do-deploy}

Before starting any deploy to staging or production, the pipeline must verify:

| Verification | L1 | L2 | L3 |
|---|---|---|---|
| Artefact identified by SHA256 digest (not by floating tag) | Mandatory | Mandatory | Mandatory |
| Valid artefact signature (Cosign or equivalent) | Mandatory: verified artefact hash (signing recommended) + automatic rejection | Mandatory + automatic rejection | Mandatory + automatic rejection |
| SBOM associated with the artefact present and accessible | Mandatory (basic) | Mandatory | Mandatory |
| Artefact is the same one that passed the security gates (no rebuild) | Recommended | Mandatory | Mandatory |
| Pre-release security gate with an APPROVED result | Mandatory | Mandatory | Mandatory |

:::warning
An artefact rebuilt from the same code is not equivalent to the artefact that passed the tests, because dependencies may have changed and build environment variables may differ. The deploy always identifies the artefact by its digest; at L2 and L3 it must use the original tested artefact, and at L1 this is recommended (table above).
:::

---

## 4. Formal deployment approval {#4-aprovação-formal-de-deploy}

Deploy to production requires explicit human approval, recorded with identity and timestamp:

| Level | Minimum approver | Record format |
|---|---|---|
| L1 | Tech Lead | Comment or approval on the deploy PR |
| L2 | Tech Lead + DevOps/SRE | Formal approval in the pipeline or release system |
| L3 | Tech Lead + DevOps/SRE + AppSec Engineer (three-role approval) | Formal record with identity, timestamp, approved digest |

The approval must reference:
- [ ] Version and digest of the approved artefact
- [ ] Result of the pre-release security gate
- [ ] Target environment

The deploy approval in this section is distinct from the release approval (the *go*, [Policy 26 §4.1](/sbd-toe/assets/policies/policy-aprovacao-release#41-aprovação-de-go)): the release approval decides whether the version may go to production, and the deploy approval authorises the operation in a specific environment. The approvers therefore differ, as in [11-US-03](/sbd-toe/sbd-manual/deploy-seguro/aplicacao-lifecycle#us-03---gates-de-aprovação-no-deploy).

Per-deploy approval applies under appetite AP1. At AP2, the approval is that of the release, at a release gate. At AP3, declared with the required preparation, the pipeline promotes under pre-approved criteria, and the recorded human approval is that of those criteria, with the version, the digest and the gate results in the record of each promotion ([automation annex, «Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-regras)). Actions that are irreversible in fact (§4.1) are excluded: they are a sensitive class and follow this section.

### 4.1 Separation between automation and irreversible authorisation {#41-separação-entre-automação-e-autorização-irreversível}

Automation tools may execute deploys, but may not authorise irreversible actions without prior recorded human approval:

- The pipeline executes what has been approved and does not take the decision
- Approval must always precede execution in production; in staging, it is waived only under the conditions of the next point
- Automatic deploys without human approval are permitted in development environments and, when the gates pass and staging holds no production data, in staging as well
- A deploy that a tested automatic *rollback* undoes is not irreversible for this purpose; under appetite AP3, it follows §4 ([«Appetite», sensitive classes](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-classes-sensiveis))

---

## 5. Progressive rollout strategies {#5-estratégias-de-rollout-progressivo-l2l3}

Gradual deployment limits the blast radius of regressions not detected in testing. At L3, automated progressive rollout with metrics, by canary or blue-green, is mandatory (`DPL-009`). At L2, gradual rollout with health checks at each stage is recommended, and a rolling update is the simplest way to do it:

| Strategy | Description | Application |
|---|---|---|
| **Canary** | Increasing percentage of traffic (e.g. 1% → 5% → 20% → 100%) with metrics analysis between stages | L2 (recommended); L3 (mandatory: canary or blue-green) |
| **Blue-Green** | Two equivalent environments; routing switch after validation | L2 (recommended); L3 (mandatory: canary or blue-green) |
| **Rolling update** | Gradual replacement of instances/pods, with health checks at each stage | L1 and L2 (recommended); L3 (does not replace canary or blue-green) |

### 5.1 Promotion criteria between stages {#51-critérios-de-promoção-entre-etapas}

Promotion from one rollout stage to the next must be conditional on:

- [ ] HTTP error rate below the defined threshold (e.g. < 0.1% of 5xx)
- [ ] Response latency within normal limits (e.g. P99 < 500ms)
- [ ] Absence of active security alerts
- [ ] Absence of crash loops or unexpected restarts

These promotion thresholds are tighter than the alert thresholds of [Policy 28 §4](/sbd-toe/assets/policies/policy-monitorizacao-pos-deploy#4-métricas-de-saúde-mínimas) (for example, 0.1% of 5xx to promote a stage and 1% to raise an alert in production): promotion asks for evidence of health before widening traffic, and the alert signals a degradation already under way. Both are calibrated per service.

### 5.2 Automatic rollback on criterion failure {#52-rollback-automático-por-falha-de-critério}

If a promotion criterion fails during the rollout:

- [ ] Rollback to the previous version is started automatically
- [ ] The rollout is paused and the alert is generated
- [ ] The decision to attempt a new promotion or to abort is human

---

## 6. Separation of environments and data {#6-separação-de-ambientes-e-dados}

The production environment must be strictly separated from the test and staging environments:

- [ ] Production credentials distinct from those of staging, with no sharing of service accounts
- [ ] Production data never copied to staging without anonymisation
- [ ] Functional tests in staging with synthetic or anonymised data
- [ ] No write access to the production environment from test jobs

---

## 7. Secrets management in deploy {#7-gestão-de-segredos-no-deploy}

The secrets needed at runtime are injected exclusively at the moment of deploy, not embedded in the artefact:

- [ ] Secrets obtained from the centralised vault via workload identity (OIDC) or via Kubernetes Secrets
- [ ] No secret present in the deploy artefact (image, JAR, wheel)
- [ ] Secret scanning run before deploy as an additional gate (all levels)

---

## 8. Deployment traceability {#8-rastreabilidade-do-deploy}

Each deploy operation must produce a traceable record that allows the complete chain to be reconstructed:

```
commit SHA → pipeline run → artefacto (digest) → gate pré-release → aprovação → deploy → ambiente
```

Evidence artefacts:

| Artefact | Description | Retention |
|---|---|---|
| Deploy execution log | Complete output of the deploy pipeline | 30 days (L1), 90 days (L2), 1 year (L3) |
| Approval record | Identity, timestamp, approved digest | 1 year (L1), 2 years (L2), 3 years (L3) |
| Rollout configuration | Strategy and promotion criteria | Active version |
| CHANGELOG and Git tags | Versioning and release metadata | History |
| End-to-end traceability | Commit→artefact→deploy cross-reference | As per the Traceability Policy |

---

## 9. Feature flags and dark launches {#9-feature-flags-e-dark-launches}

At L2/L3, risky functionality may be activated in a controlled manner via feature flags:

- [ ] Feature flags versioned in configuration (YAML/JSON) and not hardcoded
- [ ] Activation and deactivation of feature flags audited (who, when, which flag)
- [ ] Security feature flags (e.g. new authentication logic) tested with limited traffic before global activation
- [ ] No feature flags dependent on unmanaged secrets

---

## 10. Responsibilities {#10-responsabilidades}

| Role | Responsibility |
|---|---|
| Developer | Ensure that the artefact is the same one that passed the tests (mandatory at L2/L3; recommended at L1); do not carry out a manual deploy outside the pipeline (L2/L3) |
| DevOps / SRE | Configure the deploy pipeline; implement the rollout strategy; configure post-deploy monitoring |
| AppSec Engineer | Verify security gates before approval; define rollout thresholds; review deploy configurations |
| Tech Lead | Approve the deploy at all levels (§4); coordinate rollback if necessary |
| GRC / Compliance | Audit approval records; verify traceability; validate log retention |

---

## 11. Review and audit of this policy {#11-revisão-e-auditoria-desta-política}

This policy must be reviewed annually or after any of the following events:

- Incident caused by the deploy of an unverified artefact or one without formal approval
- Change of the orchestration platform or of the rollout strategy
- Incident of secrets exposure during the deploy process

---

## 12. Normative and technical references {#12-referências-normativas-e-técnicas}

| Reference | Relevance |
|---|---|
| SbD-ToE Ch. 11 - Secure Deployment | Signed artefacts, gates, rollout, rollback, traceability |
| Secure Release Policy (`20_policy-release-seguro.md`) | Pre-release gate and security checklist |
| Release Approval Policy (`26_policy-aprovacao-release.md`) | Formal approval process |
| Rollback Policy (`27_policy-rollback.md`) | Rollback criteria and process |
| Secrets Management Policy (`18_policy-gestao-segredos.md`) | Injection of secrets at runtime |
| SLSA Framework | Integrity of artefacts and provenance |
| NIST SP 800-218 (SSDF) | PS.2 (verify release integrity) and RV.1 (identify and confirm vulnerabilities on an ongoing basis) |
| CIS Software Supply Chain Security | Secure deploy controls |
