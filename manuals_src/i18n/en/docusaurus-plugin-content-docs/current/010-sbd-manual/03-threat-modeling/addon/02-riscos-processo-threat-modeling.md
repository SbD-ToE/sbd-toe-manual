---
id: riscos-processo-threat-modeling
title: Process Risks in Threat Modelling
description: Identification and treatment of the risks inherent to the Threat Modelling process, regardless of the method used
tags: [threat-modeling, risco-processo, decisao, validacao]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/03-threat-modeling/addon/02-riscos-processo-threat-modeling.md
  source_sha256: dc92c2eccb084a5bae4ad68a45ffc8d83f19af0e264c2f0b22e1a926cdce17cb
  source_commit: 493ea79cf8d2998ff84684af84a5cb225e9d4f6e
  target_sha256: c1a98e81282f2fbef0025c1f0afa0ccb71b2f81494b804c828a3101c7a0f91d7
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, framework_source_corpus, instrument, requirement_runtime, sbdtoe_sbd, threat, validation_evaluation]
  glossary_sha256: 557603a0a0b1c8a320dacf5398ec9b1ac938fe3976a91e93a0ad8cf43b0324e6
  translated_at: 2026-12-08T16:50:46Z
  stamped_at: 2026-12-08T16:50:46Z
  reviewed_by: null
---

# Process Risks in Threat Modelling

Threat Modelling is a **structured decision process** that aims to identify, analyse and prioritise the threats relevant to a concrete system, in a given context.

Like any complex decision process, it is subject to **risks of its own**, independent of:
- the method used (STRIDE, PASTA, LINDDUN, etc.),
- the supporting tools,
- the individual experience of the participants.

Failing to identify these risks explicitly compromises the reliability of the threat model produced.

---

## 1. Structural omission of threats {#1-omissão-estrutural-de-ameaças}

Not all relevant threats are necessarily identified during a Threat Modelling session.

Omissions may result from:
- limitations of the adopted method;
- excessive focus on visible components;
- lack of knowledge of adjacent domains;
- uncritical reuse of previous models.

The absence of a threat from a model **is not evidence that the threat does not exist**.

**Relates to.** Violates `THR-003`; materialises `MT-039`.

---

## 2. Perspective bias {#2-enviesamento-de-perspetiva}

Threat Modelling inevitably reflects the perspectives, experience and assumptions of the participants.

Common risks include:
- undervaluing threats outside the immediate technical domain;
- normalising known risks (“it has always been like this”);
- overvaluing improbable scenarios at the expense of systemic failures.

This bias must be assumed as an **inherent risk**, not as an exceptional failure.

**Relates to.** No linkable requirement in the current catalogue; materialises `MT-043`.

---

## 3. Confusion between intermediate analysis and formal decision {#3-confusão-entre-análise-intermédia-e-decisão-formal}

During the process, multiple intermediate artefacts are produced:
- lists of potential threats;
- session notes;
- exploratory diagrams;
- attack hypotheses.

These artefacts **do not, by themselves, constitute** an approved threat model.

The absence of a clear distinction between:
- supporting material,
- and validated decision,

introduces ambiguity and weakens risk governance.

**Relates to.** Violates `THR-004`; no linkable threat in the current catalogue.

---

## 4. Uncritical dependence on previous models {#4-dependência-acrítica-de-modelos-prévios}

Reusing previous models is a common and legitimate practice, but it introduces risks when:
- the context has changed;
- the architecture has evolved;
- new dependencies have been introduced;
- the risk profile has been altered.

Inherited models must be treated as **starting hypotheses**, never as validated truth.

**Relates to.** Violates `THR-006`; materialises `MT-049`.

---

## 5. Uncontrolled use of sensitive information {#5-uso-não-controlado-de-informação-sensível}

The Threat Modelling process frequently involves:
- detailed architectural diagrams;
- sensitive data flows;
- critical mitigation decisions.

These artefacts are **high-value assets**, subject to confidentiality, access control and retention requirements.

**Relates to.** No linkable requirement or threat in the current catalogue.

---

## 6. Plausible but incorrect results {#6-resultados-plausíveis-mas-incorretos}

A threat model may look coherent, complete and technically well articulated and still be incorrect or incomplete. For that reason, the plausibility of a model does not dispense with validation, review and evidence.

**Relates to.** Violates `THR-007`; materialises `MT-045`.

### 6.1 When the model is made with AI assistance {#61-quando-o-modelo-é-feito-com-ajuda-de-ia}

An AI assistant helps to go through threat categories, suggest abuse cases and draft the artefact, and it is a normal instrument of the exercise. The risk is the one of this section, more pronounced: the assistant quickly produces a list that looks coherent and complete, but it does not know the system, the real flows or the decisions already taken. Therefore:
- the assistance is declared in the artefact, with the tool and the sources used, like any other source of the model;
- the flows, boundaries and assumptions are confirmed by someone who knows the system, before the review;
- a threat only enters the model when it is linked to an element or a real flow of the diagram; generic threats without that link remain as supporting material;
- the tool used is on the approved list, because the diagrams and mitigation decisions are sensitive information (section 5; [Policy 16 §9](/sbd-toe/assets/policies/policy-uso-ferramentas-apoio#9-proibição-de-envio-de-informação-confidencial)).

---

## 7. Implications for the SbD-ToE {#7-implicações-para-o-sbd-toe}

SbD-ToE treats Threat Modelling as a fallible process, whose process risks are handled systematically, with human validation, explicit decision and verifiable evidence.

The controls associated with these demands are defined in this chapter's validation and evidence file.
