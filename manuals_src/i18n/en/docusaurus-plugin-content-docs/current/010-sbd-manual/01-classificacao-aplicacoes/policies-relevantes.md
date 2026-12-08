---
id: policies-relevantes
title: Relevant policies
tags: [canon, politicas, risco, classificacao, excecao]
translation:
  source_locale: pt
  source_path: 010-sbd-manual/01-classificacao-aplicacoes/policies-relevantes.md
  source_sha256: f863b0bc7154435f24596c6f0855c04467b8b6702b898c2ef4f01b2232eec1fd
  source_commit: 256f441240c3cf9fd9940af614a2f6c31f68c120
  target_sha256: a1177a122fbbf0f0dbadc9644cf339075ae5fea382caee9dbd27a1ff1511e11a
  engine: claude-opus-5-5
  prompt_sha256: 987b643d2578acfcdb8d86c7868839f832a31c3bca4f4230b7040c9d0b897fd4
  terms_sha256: 153599a2c96a49fbaadae86b2e07971761ed2be92b9effb3351f1cbec07dcc99
  glossary_keys: [avaliacao, chapter_role, framework_source_corpus, maturity, traceability]
  glossary_sha256: bb481c6c30267d42f5a60165dfe89a2bc4e08773377a9fc0680a28ecd367c0b6
  translated_at: 2026-12-08T12:45:00Z
  stamped_at: 2026-12-08T12:45:00Z
  reviewed_by: null
---

# Organisational Policies - Risk Management

The effective adoption of Chapter 01 - Application Criticality Classification - requires the existence of formal organisational policies that frame, legitimise and sustain the application of the practices described in this chapter.

---

## 📌 Fundamental note {#-nota-fundamental}

> ⚠️ The operational practices prescribed in this chapter (classification, review, acceptance, traceability) **must be formally legitimised by approved organisational policies**.

These policies:

- Make the practice of application risk management visible and binding within the organisation;
- Allow security decisions to stop depending on individual initiative;
- Serve as the normative basis for internal and external audits.

> 🧩 This chapter **implements, in practice, what the policies define** - the policy approves, the chapter operationalises.

---

## 🧾 Recommended policies {#-políticas-recomendadas}

| Policy Name                                   | Mandatory? | Application                             | Minimum expected content                                                                                      |
|----------------------------------------------------|--------------|----------------------------------------|---------------------------------------------------------------------------------------------------------------|
| [Application Risk Classification Policy](/sbd-toe/assets/policies/policy-classificacao-risco)    | ✅ Yes       | All projects and product teams | Mandatory classification model (exposure, data, impact); moments of application; recording and tracking. |
| [Residual Risk Acceptance Policy](/sbd-toe/assets/policies/policy-aceitacao-risco)            | ✅ Yes       | Security, management, product owners    | Formal criteria for acceptance; those responsible; temporal validity; recording and traceability.               |
| [Periodic Risk Review Policy](/sbd-toe/assets/policies/policy-revisao-periodica-risco)             | ✅ Yes       | The whole organisation                     | Minimum frequency per level (12 / 6 / 3 months); mandatory triggers; evidence required.                                   |
| [Traceability and Audit Policy](/sbd-toe/assets/policies/policy-rastreabilidade) | ✅ Yes       | All projects (inventory at every level, `CLA-008`) | Versioning of classifications; link to architecture, requirements and controls.                           |

---

## 🧩 Correspondence with normative frameworks {#-correspondência-com-frameworks-normativas}

| Framework              | Requirements covered by the policies above                                       |
|------------------------|----------------------------------------------------------------------------------|
| **ISO/IEC 27005**      | Identification (8.2), Assessment (8.3), Acceptance (8.5)                            |
| **NIST SP 800-30**     | Steps 1–4 (Characterisation, Threats, Vulnerabilities, Impact)                 |
| **NIST SSDF**          | PO.1 (define security requirements), PW.1 (design software to meet the security requirements and mitigate risk, including the risk modelling of PW.1.1) |
| **ENISA Risk Management** | Sec. 2.3, 3.1 - formal definition of risk assessment and acceptance policies |
| **CIS Controls v8**    | Controls 2, 4 - policies for inventory, risk assessment and acceptance         |
| **OWASP SAMM**         | Governance > Risk Management (levels 1 and 2)                                      |


---

## 🧱 Suggested structure of each policy {#-estrutura-sugerida-de-cada-política}

Each organisational policy must contain, at a minimum:

- **Objective and scope** of the policy;
- **Scope of application**: who, where and when it applies;
- **Mandatory rules and criteria** (e.g. when to apply, how to classify, who approves);
- **Roles and responsibilities** (security, product, architecture, management);
- **Documentation and traceability requirement**;
- **Review periodicity of the policy itself** (e.g. annual).

---

## ✅ Final recommendations {#-recomendações-finais}

- These policies must be officially approved by security management and by the organisation's management;
- They must be published and accessible to all teams;
- Their existence is a precondition for guaranteeing coherence, auditability and real security-by-design maturity;
- Their application must be aligned with the practices described in this chapter.

