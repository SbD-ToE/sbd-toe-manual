---
id: adopcao-drp-bia
title: Alternative - adopting DRP, BIA or other Existing Classifications
sidebar_position: 7
tags: [tipo:ligacao, tema:drp, bia, classificacao, risco]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/01-classificacao-aplicacoes/addon/07-adopcao-drp-bia.md
  source_sha256: 1a89c04060ba8c09ae2b79e705453e0f3974824f289dc3321530c701e2e4bc51
  source_commit: 256f441240c3cf9fd9940af614a2f6c31f68c120
  target_sha256: a1a1a45c220127ca4295cf1f6779911d40194cd21da40e8f1f8adfbe1cce9e29
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, mapping, sbdtoe_sbd, validation_evaluation]
  glossary_sha256: 149a3a0686d5b61fa7858d9067e3348cc0f1e6ae1f97261e172c4dacca1fd7db
  translated_at: 2026-12-08T12:44:48Z
  stamped_at: 2026-12-08T12:44:48Z
  reviewed_by: null
---
<!--template: sbdtoe-addon -->

# Alternative model via Adoption of Existing Classifications (e.g. DRP/BIA)


## 🎯 Objective {#-objetivo}

To guide the reuse of existing classifications - namely DRP (Disaster Recovery Plan) and BIA (Business Impact Analysis) - as a basis for application risk classification, avoiding duplicated effort and promoting consistency in the assessment of criticality.

---

## 📘 Context {#-contexto}

Many organisations already carry out an impact classification based on business continuity, within processes such as DRP or BIA, among others. These classifications generally include attributes such as:

- RTO (Recovery Time Objective)
- RPO (Recovery Point Objective)
- Financial, reputational or operational impact
- Recovery priority

Although they do not focus directly on security, these data are strongly correlatable with application risk and can be used as initial input or justification for the risk classification prescribed in SbD-ToE.

---

## 🔁 Practical mapping between DRP/BIA and security risk {#-mapeamento-prático-entre-drpbia-e-risco-de-segurança}

| DRP/BIA classification     | Interpretation in the SbD-ToE context |
|---------------------------|------------------------------------|
| **Critical**               | High Risk                     |
| **Important / Medium**    | Medium Risk                       |
| **Non-essential / Low** | Low Risk                       |

> ⚠️ This mapping must be **confirmed by security analysis**, considering the nature of the data and the exposure of the application.

---

## 📝 Practical example {#-exemplo-prático}

A system classified as Critical in the DRP, with the following parameters:

- **RTO:** < 4h  
- **RPO:** < 1h  
- Personal and billing data  
- Integration with third parties  
- Exposed to the internet

→ The mapping indicates High Risk, which must be confirmed by security analysis; once confirmed, it requires:

- Formal threat modelling  
- Complete security requirements  
- Continuous automated testing  
- Active monitoring

---

## 📌 Recommendations {#-recomendações}

- Validate that the DRP/BIA classification is up to date and corresponds to the scope of the current application
- Attach or reference the impact classification in the repository where the risk classification is documented
- If the application is composed of multiple modules, consider classification per component, not only globally
- In case of divergence between the DRP classification and the one observed in security, record both rationales and discuss with the teams involved

---

## 🧩 Operational integration {#-integração-operacional}

In practice, these classifications can be reused in three ways:

1. **Direct import of the data** into the risk register (e.g. file, wiki, tool)
2. **Cross-linking** between artefacts (e.g. link to the DRP record in the risk register)
3. **Single template** that includes business impact and security risk fields

> A good practice is to include this validation as one of the criteria in the classification *checklist*.

---
