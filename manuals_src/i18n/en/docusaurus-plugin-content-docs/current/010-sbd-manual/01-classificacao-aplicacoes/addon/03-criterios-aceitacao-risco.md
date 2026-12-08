---
id: criterios-aceitacao-risco
title: Risk Acceptance Criteria
sidebar_position: 3
tags: [tipo:criterios, aceitacao, excecao, rastreabilidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/01-classificacao-aplicacoes/addon/03-criterios-aceitacao-risco.md
  source_sha256: fd1ac50bb2cc8e88276a005b4388b24bc738dd31cc9fbe5e4bc376df148cf6e8
  source_commit: 3caea5e32cb0122b43f53b5456db7b3a8a46ee47
  target_sha256: 17f9c1e54164320c30d58fb3fea855a702154fbbbc2e45365e88c4754e52eb4d
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [alcada, avaliacao, deterministic, evidenciabilidade, maturity, sbdtoe_sbd, validation_evaluation]
  glossary_sha256: 0dffef96a50718ff56c391b29a67b0e865f1560cdd6248315f52d80f829c7ec8
  translated_at: 2026-12-08T12:44:44Z
  stamped_at: 2026-12-08T12:44:44Z
  reviewed_by: null
---

<!--template: sbdtoe-core -->

# Risk Acceptance Criteria

Formal risk acceptance is a fundamental step in the risk management process and must be supported by clear, objective and documented criteria.

In *Security by Design – Theory of Everything (SbD-ToE)*, accepting a risk means explicitly assuming that, under the current conditions, the residual risk is tolerable for the application's criticality level.

This file defines the minimum criteria for risk acceptance, aligned with the SbD-ToE model and with the L1–L3 application levels.

---

## 🧠 Fundamental principle {#-princípio-fundamental}

A risk may only be accepted when:

- its attributes are understood;
- the applied controls are known and verifiable;
- there is sufficient evidence of their effectiveness;
- the residual impact is compatible with the application's level.

Whenever these assumptions do not hold, risk acceptance is not valid, regardless of urgency, cost or the team's maturity.

---

## 📌 Assessment parameters {#-parâmetros-para-avaliação}

The risk acceptance decision must consider, at a minimum:

- **Residual value of the risk** (after applying controls);
- **Criticality level of the application** (L1, L2 or L3);
- **Type of associated impact** (business, legal, operational, reputational);
- **Confidence in the existing controls**, including their verifiability;
- **Reversibility of the impact** or rollback capability;
- **Availability of contingency plans**;
- **Objective evidence** supporting the assessment carried out.

---

## ⚖️ Acceptance thresholds by level {#️-limiares-de-aceitação-por-nível}

Residual risk is measured on the severity scale of [Policy 03 §5](/sbd-toe/assets/policies/policy-aceitacao-risco#5-limiares-de-aceitação-por-nível) (Low, Medium, High, Critical), the same scale on which §7 sets the approval authorities.

| Application level         | Maximum severity of acceptable residual risk | Notes |
| -------------------------- | --------------------------------------------- | ----------- |
| **L1** (low criticality) | High, with justification and compensation | Simplified record, approved by the approval authority of Policy 03 §7 |
| **L2** (medium criticality) | Medium; High through the approval authority of Policy 03 §7 | Formal validation and recording |
| **L3** (high criticality)  | Medium and High through the approval authority of Policy 03 §7; Critical is not acceptable | Formal validation, recording and approval by the approval authority (High: CISO) |

A Critical residual risk follows the specific rule of Policy 03 §5: only with an active remediation plan and, at L1 and L2, as a last-resort exception approved by the CISO, with formal recording and a maximum deadline of 7 days.

> 📌 These thresholds assume **effective control and adequate evidence**.  
> Absence of evidence automatically invalidates the acceptance.

---

## 🧩 Additional conditions in automation and decision-support contexts {#-condições-adicionais-em-contextos-de-automação-e-apoio-à-decisão}

The use of automation or decision support (including AI) does not by itself invalidate risk acceptance.

However, acceptance becomes conditional when such mechanisms change relevant attributes of the risk, namely when they:

- **reduce the detectability** of errors or failures;
- **diminish the evidentiability** of decisions;
- **introduce relevant non-determinism**;
- **carry out actions with real impact** without mandatory human validation or the preparation of the declared appetite.

### ❌ Situations in which risk acceptance **is not permitted** {#-situações-em-que-a-aceitação-de-risco-não-é-permitida}

It is not acceptable to accept risk when:

- automated decisions or actions with real impact are applied without effective human review;
- the results are not reproducible or cannot be validated independently;
- there is no clear evidence that the controls work correctly;
- the potential impact is significant in legal, regulatory or reputational terms;
- the risk falls within an L3 application and depends exclusively on implicit trust in the automated mechanism.

Effective human review is review of the act (AP1 appetite) or human review of the criteria and of the sample with the preparation of the declared appetite verified (AP2, AP3), as defined in the [automation annex](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-registo). An application with declared appetite and preparation does not, for that reason alone, fall under this prohibition; risk acceptance always remains a human decision.

---

## 🧾 Examples of valid formal acceptance criteria {#-exemplos-de-critérios-formais-de-aceitação-válidos}

Acceptance may be considered when, cumulatively:

- the residual risk is assessed as low by at least two independent profiles (e.g. AppSec + Product Owner);
- compensating controls are active and monitored;
- the impact is strictly internal and operational and a validated recovery plan exists;
- the automation is assistive, with mandatory human validation before any real effect;
- the decision is documented, with an identified responsible person and a defined review date.

---

## 🏡 Recommended acceptance process {#-processo-recomendado-de-aceitação}

1. **Clear identification** of the risk and its relevant attributes.
2. Validation of the applied controls and the available evidence.
3. Assessment of the residual risk against the L1–L3 thresholds.
4. Formal decision to accept, reject or further mitigate.
5. Recording of the decision, including rationale, responsible person and review date.
6. Mandatory reassessment whenever relevant changes occur.

---

## 📌 Final recommendations {#-recomendações-finais}

- Formalise an application risk acceptance policy, with defined roles and responsibilities.
- Integrate acceptance decisions into the release and governance artefacts.
- Record accepted risks in a repository with GRC visibility.
- Never accept risk without sufficient evidence, regardless of the application's level.

> Risk acceptance is not an abdication of responsibility,  
> but a **conscious, informed and traceable decision**.
