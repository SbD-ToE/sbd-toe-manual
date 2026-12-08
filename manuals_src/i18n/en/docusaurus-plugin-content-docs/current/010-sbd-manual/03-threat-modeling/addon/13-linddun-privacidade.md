---
id: linddun-privacidade
title: LINDDUN — Privacy Threat Modelling
description: The LINDDUN methodology for privacy threat modelling — the seven threat categories, mapping to data flow diagrams and application to any system with personal or regulated data, at all levels. It complements security threat modelling (STRIDE); it does not replace the legal compliance assessment.
tags: [LINDDUN, privacidade, threat-modeling, RGPD, DPIA, dados-pessoais, DFD, KU-Leuven, L1, L2, L3]
sidebar_position: 13
translation:
  source_locale: pt
  source_path: 010-sbd-manual/03-threat-modeling/addon/13-linddun-privacidade.md
  source_sha256: 5488bd0c6921c85e6342a994c3a7a86502286edecac4c2ce115adf9aa22a8aa9
  source_commit: e69edcf81cd074f557eeaaf85eae2d925bdbc058
  target_sha256: ce98ee7ca24f68c98102e82ae2fa2a7b69dab083d77edb7bc7bb3016cdbc4ebe
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, framework_source_corpus, instrument, layer, mapping, slug_threat_modeling, threat]
  glossary_sha256: 14aa9f157c581d37a143468016b8f4164729450e25ebba2072a4699fea9a9c56
  translated_at: 2026-12-08T12:45:26Z
  stamped_at: 2026-12-08T12:45:26Z
  reviewed_by: null
---

<!--template: sbdtoe-addon -->

# LINDDUN — Privacy Threat Modelling

## Scope and purpose {#âmbito-e-propósito}

Security threat modelling (STRIDE) protects the system against an adversary. **Privacy** threat modelling protects the person whose data the system processes, a distinct problem, with threats that STRIDE does not capture. LINDDUN, developed at KU Leuven, is the reference methodology for that problem.

This annex describes the LINDDUN method, so that it can be applied to any system; the [applied example of LINDDUN](/sbd-toe/sbd-manual/threat-modeling/exemplo-privacidade-lindunn) shows it in a concrete case.

Applicability: any system that processes **personal data**, at all levels (`THR-003`); at L2 and L3, also systems with a privacy context. At L1, in lightweight form: the seven categories worked through over the personal-data flows. At L2 and L3, as a formal analysis; at L3, with independent review by the DPO. Where there is an obligation to carry out a *Data Protection Impact Assessment* (DPIA) under the GDPR, LINDDUN is the instrument that structures its technical component.

> LINDDUN structures the **elicitation** of privacy threats. It does not replace the legal compliance assessment or the DPO's opinion: the *Non-compliance* category points to legal obligations, but does not resolve them.

---

## The seven threat categories {#as-sete-categorias-de-ameaça}

The acronym names seven types of privacy threat:

| Category | Threat |
|-----------|--------|
| **Linking** | Relating two items of interest (data or actions) that refer to the same person, without necessarily identifying them |
| **Identifying** | Identifying a specific person from a set of data |
| **Non-repudiation** | Making it impossible for the person to deny an action or claim attributed to them |
| **Detecting** | Inferring the existence of an item of interest about the person, even without accessing its content |
| **Data Disclosure** | Exposing or improperly accessing personal data |
| **Unawareness** | The person is not informed about the collection, processing or sharing of their data |
| **Non-compliance** | The system does not comply with data protection principles and obligations |

> The current nomenclature (*Linking, Identifying, Detecting, Data Disclosure*) replaces the earlier terms still found in older material (*Linkability, Identifiability, Detectability, Disclosure of information*). They are equivalent.
>
> In privacy, the *Non-repudiation* category is a threat, unlike in security, where non-repudiation is an objective. For the person, the impossibility of denying an action can be a risk (for example, exposing a political or health orientation). The inversion is deliberate and must be understood when applying the model.

---

## The method {#o-método}

1. **Model the system in a DFD.** Represent the system in a *data flow diagram* — external entities, processes, data stores and data flows. The DFD is the basis onto which the threats are mapped; without it, elicitation is diffuse.
2. **Map categories to the DFD elements.** Each element type is susceptible to a subset of the seven categories. The element–category mapping is what makes the analysis systematic rather than dependent on intuition.
3. **Elicit concrete threats.** From each (element, category) pair, derive specific threats, supported by the LINDDUN *threat trees* or, in a lighter approach, by the **LINDDUN GO** cards.
4. **Prioritise and mitigate.** Order the threats by risk to the person and by data sensitivity (Ch. 01), and derive privacy requirements and mitigation measures — minimisation, anonymisation, consent, transparency.
5. **Link to legal obligations.** Anchor the threats and mitigations to the applicable obligations (GDPR, DPIA), in coordination with the DPO. The *Non-compliance* category is the bridge to this layer.

---

## Relation to security threat modelling {#relação-com-o-threat-modeling-de-segurança}

LINDDUN and STRIDE are complementary, not interchangeable. A system can be secure and, at the same time, violate privacy, for example by collecting excessive data, retaining it without a legal basis or allowing re-identification. For that reason, systems that process personal data must apply both methods on the same DFD.

---

## Cross-references {#referências-cruzadas}

| Document | Relation |
|-----------|---------|
| [Ch. 03 — Privacy example (LINDDUN)](/sbd-toe/sbd-manual/threat-modeling/exemplo-privacidade-lindunn) | Concrete application of this method |
| [Ch. 03 — Methodologies and tools](/sbd-toe/sbd-manual/threat-modeling/addon/metodologias-e-ferramentas) | Security threat modelling (STRIDE), complementary |
| [Ch. 01 — Application classification](/sbd-toe/sbd-manual/classificacao-aplicacoes/intro) | Data sensitivity as the basis for prioritisation |

> **On curation:** Consolidated from LINDDUN (KU Leuven, linddun.org), the GDPR (DPIA and minimisation obligations) and the NIST Privacy Framework. Privacy threat elicitation methodology, which complements security threat modelling and does not replace the legal compliance assessment.
