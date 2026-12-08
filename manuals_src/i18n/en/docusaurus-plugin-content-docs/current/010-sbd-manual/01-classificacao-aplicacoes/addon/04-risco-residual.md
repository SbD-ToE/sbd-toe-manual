---
id: risco-residual
title: Residual Risk Analysis and Acceptance Decision
sidebar_position: 4
tags: [tipo:analise, risco-residual, aceitacao, excecao]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/01-classificacao-aplicacoes/addon/04-risco-residual.md
  source_sha256: 218d3b60d670beffed8c7d932392d0141d19ecb0a7a67461760a42359dc9ab19
  source_commit: 256f441240c3cf9fd9940af614a2f6c31f68c120
  target_sha256: a59830ea8f61dffd38ce52ad67e6cf1f68b5fe2afe6f614a44379b1650e4883f
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, audit_trail, avaliacao, chapter_role, cycle_iteration, deterministic, evidenciabilidade, lifecycle_phase, normative_empirical, papel_suporte, sbdtoe_sbd, validation_evaluation]
  glossary_sha256: fcfc7bed8827dfa41c25c2e27d0057909c2f7c02657e6f5815d8386fa7bc1041
  translated_at: 2026-12-08T12:44:45Z
  stamped_at: 2026-12-08T12:44:45Z
  reviewed_by: null
---

<!--template: sbdtoe-core -->

# Residual Risk Analysis

Residual risk is the risk that remains after the effective application of the defined controls, and it is the factual basis for any conscious decision to accept, further mitigate or reject.

In *Security by Design – Theory of Everything (SbD-ToE)*, residual risk is the result of a contextual assessment that considers:
- the criticality level of the application (L1–L3),
- the attributes of the risk,
- the actual effectiveness of the controls,
- and the available evidence.

This file complements the risk classification and acceptance model by introducing the logic of “before and after controls”, in an operational and auditable way.

---

## 🔢 Fundamental definitions {#-definições-fundamentais}

- **Gross (inherent) Risk**  
  Risk identified before the application of controls, resulting from the combination of exposure, data and impact.

- **Residual Risk**  
  Risk remaining after the effective application of controls, considering:
  - actual reduction of impact,
  - increase in detectability,
  - improvement in evidentiability,
  - and limitation of reach or surface.

- **Acceptable Risk**  
  Maximum limit of residual risk tolerated by the organisation, depending on the application's level (L1–L3).

> 📌 In SbD-ToE, residual risk **does not result from a simple mathematical subtraction**, but from a **conscious reassessment of the attributes of the risk after control**.

---

## 🧠 Relationship with the E/D/I model {#-relação-com-o-modelo-edi}

Residual risk analysis must always be consistent with the application's E/D/I classification:

- controls do not retroactively change the exposure or the data processed;
- controls may:
  - reduce impact,
  - limit the likelihood of exploitation,
  - increase detection,
  - and improve evidence.

Whenever the application of controls does not materially change the relevant attributes of the risk, the residual risk remains high, even if “theoretical” controls exist.

---

## 🧩 Practical assessment of residual risk {#-avaliação-prática-do-risco-residual}

The assessment of residual risk must explicitly answer the following questions:

- Are the controls implemented and active?
- Is their effectiveness verifiable and evidentiable?
- Is there effective human validation, where applicable?
- Is the residual behaviour deterministic and reproducible?
- Is the residual impact compatible with the application's level?

The absence of a positive answer to any of these questions prevents valid acceptance of the risk.

---

## 📝 Illustrative example (non-normative) {#-exemplo-ilustrativo-não-normativo}

**Scenario:** Exposed API with strong authentication

| Dimension assessed            | Before controls | After effective controls                  |
|-----------------------------|---------------------|------------------------------------------|
| Exposure (E)               | 3                   | 3 (remains exposed)                    |
| Data Type (D)           | 2                   | 2                                        |
| Impact (I)                 | 3                   | 2 (abuse limitation, rate limiting)    |
| Detectability              | Low               | High (alerts, logging)                  |
| Evidentiability           | Limited            | High (logs, metrics)                 |

Controls reduce the residual risk without eliminating it, and its acceptance depends on the application's level and on the available evidence.

---

## ⚖️ Role of residual risk in the decision {#️-papel-do-risco-residual-na-decisão}

Residual risk must be compared with the acceptance thresholds defined by application level:

| Application Level         | Maximum severity of acceptable residual risk ([Policy 03 §5](/sbd-toe/assets/policies/policy-aceitacao-risco#5-limiares-de-aceitação-por-nível)) |
|---------------------------|----------------------------------|
| **L1** (low criticality) | High, with justification and compensation |
| **L2** (medium criticality) | Medium; High through the approval authority of Policy 03 §7 |
| **L3** (high criticality)  | Medium and High through the approval authority of Policy 03 §7; Critical is not acceptable |

> 📌 These values **assume adequate evidence and effective control**.  
> Without sufficient evidence, residual risk **cannot be considered low**, regardless of the estimated value.

---

## ❌ Situations in which residual risk **is not acceptable** {#-situações-em-que-o-risco-residual-não-é-aceitável}

It is not acceptable to consider residual risk tolerable when:

- the controls are not demonstrably active;
- the decision depends exclusively on implicit trust in automation or tooling;
- the results are not reproducible or verifiable;
- there is significant legal, regulatory or reputational impact;
- the application is L3 and the residual risk depends on non-deterministic validation.

---

## 🔄 Integration with the lifecycle and with GRC {#-integração-com-o-ciclo-de-vida-e-com-grc}

- Residual risk must be reassessed whenever a relevant change occurs in:
  - architecture,
  - data,
  - exposure,
  - automation or process.
- It must integrate:
  - release gates,
  - security review artefacts,
  - and GRC systems with explicit thresholds.
- Residual risk is not permanent: it has a deadline, a context and responsible persons.

---

## 📌 Final recommendation {#-recomendação-final}

Every residual risk acceptance decision must be:

- **formally recorded**;
- **justified with technical evidence**;
- **compatible with the application's level**;
- **time-limited and subject to reassessment**.

> Residual risk is not an “inevitable remainder”,  
> it is a **conscious decision about what the organisation is willing to take on, here and now**.
