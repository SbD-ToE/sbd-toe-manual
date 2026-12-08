---
id: validacao-arquitetura
title: Integrating Threat Modelling into Architecture Validation
description: How to integrate threat modelling practices into technical architecture artefacts and approval processes
tags: [arquitetura, threat modeling, validação, revisão técnica, rastreabilidade]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/03-threat-modeling/addon/09-validacao-arquitetura.md
  source_sha256: 8e2ecd7cc26ddfe60002cea7f456124354f6f579db099e7bc91fee02cbabea87
  source_commit: e69edcf81cd074f557eeaaf85eae2d925bdbc058
  target_sha256: 70b910d70ace9f244b696fda06bce594036fefd904ae98ad33920f2e197416b8
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [chapter_role, cycle_iteration, framework_source_corpus, lifecycle_phase, requirement_runtime, threat, traceability, validation_evaluation, verificacao_check, verification_taxonomy]
  glossary_sha256: 45af1aacf13739f9b2935cf681851ac5eb76f97924f8d9b847f183f07eaa8397
  translated_at: 2026-12-08T12:45:23Z
  stamped_at: 2026-12-08T12:45:23Z
  reviewed_by: null
---

# Integrating Threat Modelling into Architecture Validation

## Objective {#-objetivo}

To define how to incorporate *threat modelling* in a structured way into the **technical review and architecture validation** process, ensuring that:

- Threat analysis is a mandatory step in technical validation;
- Architecture artefacts include the results of threat modelling;
- There is traceability between architecture, threats and security requirements (Ch. 2).

---

## 📁 Artefacts to validate {#-artefactos-a-validar}

This process is aligned with the prescriptions of **Chapter 4 - Secure Architecture**, which defines the minimum artefacts required for technical validation:

| Architecture artefact     | Must contain…                                    | Validated by…               |
| ---------------------------- | ----------------------------------------------- | --------------------------- |
| Component Diagram      | Trust boundaries, sensitive flows              | Architect + Security       |
| Technical Solution Document | Summary of threats + mitigation or justification  | AppSec / PO / Dev team    |
| Release Sheet             | Confirmation of the control implemented per threat | Technical owner + QA          |
| Exceptions Sheet            | Formal justifications for unmitigated risks   | Security + Risk Management |

---

## ✅ Acceptance criteria for technical validation {#-critérios-de-aceitação-para-validação-técnica}

| Mandatory item                           | Source                                | Verified? |
| ------------------------------------------ | ------------------------------------ | ----------- |
| Complete threat model                  | DFD, STRIDE, LINDDUN or PASTA        | ☐           |
| Threats mapped to Ch. 2 requirements    | `threats.yaml` file or IriusRisk | ☐           |
| Mitigations defined and tested            | `mitigations.md`, backlog, tests    | ☐           |
| Accepted risks justified and documented | `decisions.md` or IriusRisk          | ☐           |
| Security participation in the validation     | Attendance / review record        | ☐           |

---

## 🧭 When to apply {#-quando-aplicar}

| Situation                                  | Validation requirement with threat modelling   |
| ----------------------------------------- | -------------------------------------------- |
| New critical application                    | ✅ Mandatory                                |
| Change to an existing architecture        | ✅ Mandatory                                |
| Integration with external systems          | ✅ Mandatory                                |
| Technical refactoring without functional impact | ⚠️ Recommended (if it affects sensitive flows) |

---

## 🔄 Integration with the lifecycle {#-integração-com-o-ciclo-de-vida}

This process must be articulated with **Chapter 6 - Secure Development**, ensuring that:

- Architecture validation takes place before development starts (technical gate);
- The threat model is available for review and included as a project deliverable;
- Changes to the system require updating the model and revalidation (automatic trigger);
- The validation status can be made visible in the backlog or in the project management tool.

---

## ✅ Good practices {#-boas-práticas}

- Make the threat model a mandatory deliverable in critical projects;
- Use tools that integrate threat modelling and technical documentation;
- Ensure that exception decisions are formalised with a justification, an owner and a deadline;
- Include security reviewers in the architecture stages (design review);
- Automate artefact verification and minimum validation as part of CI/CD.

---

> In critical contexts, threat modelling is a mandatory part of architecture validation, because informed technical decision-making and security traceability depend on it.
