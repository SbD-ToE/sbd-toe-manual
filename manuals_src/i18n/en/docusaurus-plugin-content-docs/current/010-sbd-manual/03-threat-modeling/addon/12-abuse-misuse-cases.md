---
id: abuse-misuse-cases
title: Abuse and Misuse Case Method
description: Method for deriving abuse and misuse cases — cross-functional workshop, adversarial user stories and integration into the requirements backlog. Adversarial elicitation technique that feeds the threat model and the security requirements; it complements structured threat modelling, it does not replace it.
tags: [abuse-case, misuse-case, threat-modeling, requisitos, user-story, backlog, OWASP, elicitacao, L2, L3]
sidebar_position: 12
translation:
  source_locale: pt
  source_path: 010-sbd-manual/03-threat-modeling/addon/12-abuse-misuse-cases.md
  source_sha256: 5b7b8cd2e1e5877eb880fbbb05b4d6e010e156d1abcce8338c4909ef82891b55
  source_commit: e69edcf81cd074f557eeaaf85eae2d925bdbc058
  target_sha256: cce94805d78e37aeae261a7a6f651c6e255215f26a3861822dcaa6ed03b65a40
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [cycle_iteration, mcp_reading_programa, practitioner_manual, programme_line, requirement_runtime, slug_threat_modeling]
  glossary_sha256: 29e5282214765554ce9bea038a3bb202041b9931bbaed1d084964d3830be5c3d
  translated_at: 2026-12-08T12:45:25Z
  stamped_at: 2026-12-08T12:45:25Z
  reviewed_by: null
---

<!--template: sbdtoe-addon -->

# Abuse and Misuse Case Method

## Scope and purpose {#âmbito-e-propósito}

This annex describes the method for producing abuse cases, which the manual refers to in several chapters.

An **abuse case** describes how an adversary uses the system in an intentionally hostile way, unlike a *use case*. Where the functional user story captures what a legitimate user wants to do, the abuse case captures what an attacker wants to achieve against the system. The **misuse case** is its formalisation (in the tradition of Sindre and Opdahl): a use case driven by a hostile actor, modelled in parallel with the legitimate use cases.

The function of the method is to make adversarial an activity that, by default, is centred on the legitimate user. Abuse cases are an **elicitation technique** that feeds the threat model and the security requirements.

Applicability: **L2 and L3**, in the requirements and threat modelling phases.

> Abuse cases are a creative and non-exhaustive technique, which complements structured threat modelling (STRIDE, LINDDUN) without replacing it. The absence of an abuse case does not prove that no abuse path exists.

---

## The method {#o-método}

1. **Cross-functional workshop.** Bring together product, development, security and QA. The diversity of perspectives is what makes abuse cases useful, because whoever knows the business rule identifies abuses that an analysis centred on a generic attacker does not reveal.
2. **Derive the adversarial reverse.** For each relevant user story or functional flow, formulate its hostile counterpart: "As an attacker, I want *&lt;objective&gt;*, exploiting *&lt;weakness&gt;*". An upload flow generates the abuse "upload a file that executes code on the server"; an authentication flow generates "enumerate valid accounts from the error messages".
3. **Prioritise by risk.** Order the abuse cases by the system's risk classification (Ch. 01) and by plausibility against the threat model (Ch. 03). Not every abuse justifies a control; proportionality applies here as it does throughout the manual.
4. **Translate into adversarial requirements and acceptance criteria.** Each prioritised abuse case becomes a security requirement with a verifiable acceptance criterion, and enters the **backlog** with the same rigour as a functional user story (Ch. 02).
5. **Feed tests and the threat model.** The prioritised abuse cases become test cases (Ch. 10) and inputs to the threat model, closing the cycle between what is feared and what is validated.

---

## Integration into the backlog {#integração-no-backlog}

An adversarial user story is a traceable requirement. It must have an owner, an acceptance criterion and a status, and be handled in the same backlog as the functional requirements, because an abuse case left outside the backlog ends up forgotten between sprints. An abuse identified in a workshop only changes the product when it turns into prioritised and tracked work.

---

## Relation to structured threat modelling {#relação-com-o-threat-modeling-estruturado}

Abuse cases and structured threat modelling answer different and complementary questions. The abuse case starts from the **function** ("how is this flow abused?"); STRIDE starts from the **security property** ("where do integrity, confidentiality and availability fail?"). Applied together, they cover what each one on its own lets slip. Abuse cases are typically the most accessible entry point for teams without a practice of formal threat modelling.

---

## Cross-references {#referências-cruzadas}

| Document | Relation |
|-----------|---------|
| [Ch. 02 — Requirements Catalogue](/sbd-toe/sbd-manual/requisitos-seguranca/addon/catalogo-requisitos) | Where the derived adversarial requirements enter as traceable items |
| [Ch. 02 — Application examples](/sbd-toe/sbd-manual/requisitos-seguranca/addon/exemplos-aplicacao) | Examples of abuses already translated into requirements and tests |
| [Ch. 03 — Methodologies and tools](/sbd-toe/sbd-manual/threat-modeling/addon/metodologias-e-ferramentas) | Structured threat modelling that the abuse cases feed |
| [Ch. 01 — Application classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro) | Basis for prioritisation by risk |
| [Ch. 10 — Testing strategy](/sbd-toe/sbd-manual/testes-seguranca/addon/estrategia-testes) | Where the prioritised abuse cases become test cases |

> **On curation:** Consolidated from OWASP (Abuse Case guidance) and the misuse case tradition (Sindre & Opdahl). Adversarial elicitation method, which complements structured threat modelling and the programme's risk analysis without replacing them.
