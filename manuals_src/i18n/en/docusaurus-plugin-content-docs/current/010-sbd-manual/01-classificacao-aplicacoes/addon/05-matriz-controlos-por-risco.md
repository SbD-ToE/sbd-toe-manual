---
id: matriz-controlos-por-risco
title: Minimum Controls by Risk Level
sidebar_position: 5
tags: [tipo:matriz, risco, controlos, proporcionalidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/01-classificacao-aplicacoes/addon/05-matriz-controlos-por-risco.md
  source_sha256: 6c618cf12c37189b9c3706aaaa91054c99fcbe14ca5f49c1b39241e80df2d49e
  source_commit: 3caea5e32cb0122b43f53b5456db7b3a8a46ee47
  target_sha256: 710031372b168976cec8ae547026aa23cb9389af84a1e02b7fb9dabf9a189f16
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, deterministic, evidenciabilidade, lifecycle_phase, mapping, normative_empirical, piso_limiar, requirement_runtime, risk_level, sbdtoe_sbd, verificacao_check, verification_taxonomy]
  glossary_sha256: e214441de9a0f07771cada7031a76160211624437595704683cd1f5631591ae4
  translated_at: 2026-12-08T12:55:42Z
  stamped_at: 2026-12-08T12:55:42Z
  reviewed_by: null
---

<!--template: sbdtoe-core -->

# Minimum Controls by Risk Level

The application's risk level (L1–L3), determined in this chapter, sets the minimum baseline of security controls. That baseline lies in the requirements catalogues: each requirement has its own mandatory status at L1, L2 and L3, in the [base requirements list](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base) of Chapter 02 and in the catalogues of each technical chapter. The [catalogue mapping](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#mapeamento-de-catalogos) indicates, by technical domain, the prefix and chapter of each catalogue.

Requirements marked as mandatory at a level are the minimum required, not an upper limit of application. This page explains how that baseline is read together with the risk attributes and when it should be reinforced.

---

## 🧠 Normative framing {#-enquadramento-normativo}

In *Security by Design – Theory of Everything (SbD-ToE)*, the application's risk level determines the minimum degree of rigour expected in the application of security controls.

However:

- the L1–L3 level results from a simplified projection of the risk (E/D/I model);
- the attributes of the risk (detectability, evidentiability, reproducibility, delegation, real impact) may require additional reinforcement;
- the absence of adequate evidence invalidates the effective application of the control, even if it is “planned”.

The minimum controls of the level must therefore be applied together with:
- the risk classification model;
- the acceptance criteria;
- the residual risk analysis;
- and the risk lifecycle.

---

## 🛠️ Controls by risk level {#️-matriz-de-controlos-por-nível-de-risco}

The controls required at each level are not repeated here in a table of their own, so that they do not diverge from the catalogues. To find out what an application of a given level must meet in a domain, one consults that domain's catalogue (through the [catalogue mapping](/sbd-toe/sbd-manual/requisitos-seguranca/addon/lista-requisitos-base#mapeamento-de-catalogos)) and reads the column for the level: «✔» is mandatory, «rec.» is recommended and «-» is not required at that level. When a regulation applies, its regulatory floor raises that minimum.

---

## ⚠️ Mandatory control step-up rule {#️-regra-de-reforço-obrigatório-de-controlos}

> ⚠️ **Essential normative note**

Whenever the attributes of the risk indicate:
- low detectability;
- low evidentiability;
- non-deterministic behaviour;
- high delegation or automatic execution with real impact  
  (including advanced automation or decision support),

controls equivalent to the next level up must be applied,  
regardless of the L1–L3 classification initially assigned.

This rule applies to any technology or development practice and does not depend on the explicit presence of AI.

Automatic execution with real impact does not trigger the reinforcement when the application has declared appetite AP2 or AP3 with the required preparation ([automation annex, «Appetite»](/sbd-toe/sbd-manual/requisitos-seguranca/addon/governanca-automatismos#apetite-preparacao)): that preparation (independent verification, pre-approved criteria, limited blast radius, continuous observation, *kill-switch*) is the control the reinforcement would ask for. If the preparation fails, the application returns to AP1 and the rule applies. The levels do not change, and the other attributes still trigger the reinforcement.

---

## 🔄 Application {#-atualização-e-manutenção-da-matriz}

Reading the catalogues by level does not dispense with contextual analysis, the production of evidence or the formal recording of the decisions taken.

---

## 🔗 Useful links {#-ligações-úteis}

- [Chapter 01 – Application Criticality Classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro)
- [Classification Model by Axes (E/D/I)](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/modelo-classificacao-eixos)
- [Risk Acceptance Criteria](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/criterios-aceitacao-risco)
- [Residual Risk Analysis](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/risco-residual)
