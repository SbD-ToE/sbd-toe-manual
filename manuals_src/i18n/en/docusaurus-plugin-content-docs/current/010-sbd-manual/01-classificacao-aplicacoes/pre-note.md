---

id: pre-note
title: ℹ️ Rationale
description: Why — determining the criticality of applications in order to apply proportionality in security controls
tags: [base, classificacao, risco, proporcionalidade, ciclo-vida]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/01-classificacao-aplicacoes/pre-note.md
  source_sha256: 7c0e9b57440a1942d336b64d12bc5bc1e80ed28984b04e50159603c2431037a2
  source_commit: 3caea5e32cb0122b43f53b5456db7b3a8a46ee47
  target_sha256: 170d2bfa7136e311ce222a40168bc724839864cb7a5d683ff718e7c6dea76fa7
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, empirico_generico, gap_family, normative_empirical, practitioner_manual, risk_level]
  glossary_sha256: f2d08f6ab648e1679b580851573de88ba2079f87de1b8ada1256efe0d72cc2b4
  translated_at: 2026-12-08T12:45:01Z
  stamped_at: 2026-12-08T12:45:01Z
  reviewed_by: null
---

# Application Criticality Classification

The application criticality classification proposed in this chapter follows a pragmatic and iterative approach, suited to agile contexts and continuous lifecycles. It is especially useful in organisations where:

- There is a gap in formal risk management, or  
- The traditional GRC approach does not fit the reality of the application portfolio.

The level of detail required by GRC does not always match the practical nature of software systems under development. In many cases, the organisational risk model is too generic or too complex to support agile decisions in the context of development teams.

> This proposal is compatible with the concept of *risk categorisation* and aligns with OWASP SAMM, DSOMM, SSDF (PW.1), ISO 27005 and SLSA.

This approach does not replace formal methods of risk analysis (such as ISO 27005, NIST 800-30 or FAIR). It serves to ensure that every application receives, from the outset, a clear and justifiable decision about its risk level, avoiding two frequent scenarios:

- **Under-engineering**: exposed applications without minimum controls;
- **Over-engineering**: excessive, unnecessary control, with wasted effort.

With this initial classification, security practices are applied proportionally and traceably.

Where previously defined organisational artefacts exist - such as a BIA (Business Impact Analysis), a DRP (Disaster Recovery Plan), a BCP (Business Continuity Plan) or other forms of categorisation - they should be used as the factual basis for the classification. Even if they are not exact, they offer a valid and sufficient reference, as described in [Alternative - adoption of DRP, BIA or other Existing Classifications](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/adopcao-drp-bia).

## 🎯 Proposed model: simple, participatory and pragmatic {#-modelo-proposto-simples-participativo-e-pragmático}

The manual proposes an empirical and simplified classification model, inspired by the OWASP Risk Rating and adapted to contexts in which the decision has to be fast. The model rests on three main axes:

- **E (Exposure)**: external accessibility and attack vectors;
- **D (Data Type)**: sensitivity, privacy and regulatory framing;
- **I (Potential Impact)**: technical, operational and reputational consequences in the event of failure or breach.

This model is influenced by widely recognised approaches:

- **OWASP SAMM** - *Threat Assessment* domain, especially activity A.2 (Assess Risk);
- **OWASP Risk Rating Methodology** - based on impact and likelihood;
- **NIST 800-30** and **ISO 27005** - which underpin formal risk analysis methodologies.

The approach is more accessible and favours:

- Speed of application;
- Direct participation of technical and business stakeholders;
- Empirical, iterative decisions that are easy to review over time.

> ⚠️ This classification serves only as a starting point. Whenever possible, there must be a **formal link to the organisational risk management process**.  
> Where that process does not exist or is not suited to the application context, this approach serves as an alternative.

As detailed in [Classification Model](/sbd-toe/sbd-manual/classificacao-aplicacoes/addon/modelo-classificacao-eixos), classification per application is done by assigning values between 1 and 3 on each axis, based on the informed perception of the main stakeholders.

**How accessible is the application or system, given its network and interface context?**

|   |                                                    |
| - | -------------------------------------------------- |
| ☐ | Only accessible internally (no external access) |
| ☐ | Accessible externally, but with authentication       |
| ☐ | Public (open or unauthenticated access)         |

---

**How is the nature and criticality of the information processed classified?**

|   |                                                                        |
| - | ---------------------------------------------------------------------- |
| ☐ | Public data, with no sensitivity or legal impact                     |
| ☐ | Personal, identifiable or internally confidential data              |
| ☐ | Regulated or highly sensitive data (banking, health, location) |

---

**What impact would a breach have, in an extreme case, on the organisation?**

|   |                                                                        |
| - | ---------------------------------------------------------------------- |
| ☐ | Nil or irrelevant impact                                            |
| ☐ | Limited, reversible or narrow-reaching impact                      |
| ☐ | High impact: significant reputational, regulatory or financial consequences |

---
The Criticality value is determined by the sum of the empirical "qualitative quantification" of the 3 axes:
```md
Criticidade Total (C) = E + D + I
```

The arithmetic sum defines the application's criticality level:

| Sum | Classification | Risk Level |
| ---- | ------------- | -------------- |
| 3–4  | L1            | Low          |
| 5–6  | L2            | Medium          |
| 7–9  | L3            | High        |

> The classification must be reviewed by security, architecture or GRC, considering:
>
> * Regulatory cases;
> * External integrations;
> * Relevant technical contexts.

---
